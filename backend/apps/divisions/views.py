from rest_framework import viewsets
from apps.users.permissions import IsAdminOrReadOnly
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from apps.divisions.models import Division
from apps.divisions.serializer import DivisionSerializer
from datetime import datetime
from rest_framework.decorators import action
from apps.games.service import get_team_record
from rest_framework.response import Response
from apps.teams.models import Team
from apps.divisions.service import sort_division_standings



class DivisionViewSet(viewsets.ModelViewSet):
    queryset = Division.objects.all().prefetch_related("teams")
    serializer_class = DivisionSerializer
    permission_classes = [IsAdminOrReadOnly]

    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]

    filterset_fields = ["conference"]

    search_fields = ["region", "conference"]

    ordering_fields = ["region", "conference"]
    ordering = ["region"]  



    @action(detail=True, methods=['get'], url_path='standings')
    def standings(self, request, pk=None):

        division = self.get_object()

        season = int(request.query_params.get("season", datetime.now().year))

        teams = Team.objects.filter(division=division)

        standings = []

        for team in teams:
            record = get_team_record(team, season)

            standings.append({
                "team": team.name,
                "abbreviation": team.abbreviation,
                **record
            })


        standings = sort_division_standings(
            teams=teams,
            standings=standings,
            season=season
        )

        return Response({
            "conference": division.conference,
            "region": division.region,
            "season": season,
            "standings": standings
        })