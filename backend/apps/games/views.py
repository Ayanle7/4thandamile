from rest_framework import viewsets
from django.db.models import Q

from apps.games.models import Game
from apps.games.serializer import GameSerializer


class GameViewSet(viewsets.ModelViewSet):
    queryset = Game.objects.select_related('home_team', 'away_team').all()
    serializer_class = GameSerializer
    

    def get_queryset(self):
        queryset = super().get_queryset().order_by('-season', '-week', 'kickoff')

        season = self.request.query_params.get('season')
        week = self.request.query_params.get('week')
        team = self.request.query_params.get('team')

        if season:
            queryset = queryset.filter(season=season)

        if week:
            queryset = queryset.filter(week=week)

        if team:
            queryset = queryset.filter(
                Q(home_team_id=team) | Q(away_team_id=team)
            )

        return queryset