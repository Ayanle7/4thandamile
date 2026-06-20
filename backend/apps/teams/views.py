from rest_framework import viewsets
from apps.teams.models import Team
from apps.teams.serializer import TeamSerializer
from rest_framework.permissions import IsAuthenticatedOrReadOnly


class TeamViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly]  # at production: IsAdminOrReadOnly

    queryset = Team.objects.select_related('division')
    serializer_class = TeamSerializer

    def get_queryset(self):

        queryset = super().get_queryset().order_by('city', 'name')

        division = self.request.query_params.get('division')
        conference = self.request.query_params.get('conference')
        region = self.request.query_params.get('region')


        if division:
            queryset = queryset.filter(division_id=division)

        if conference:
            queryset = queryset.filter(division__conference= conference)
        
        if region:
            queryset = queryset.filter(division__region = region)
       

        return queryset
    

