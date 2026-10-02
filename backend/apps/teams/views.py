from rest_framework import viewsets
from apps.teams.models import Team
from apps.teams.serializer import TeamSerializer
from apps.users.permissions import IsAdminOrReadOnly
from rest_framework.filters import OrderingFilter

class TeamViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly] 

    queryset = Team.objects.select_related('division')
    serializer_class = TeamSerializer
    filter_backends = [OrderingFilter]
    ordering_fields = ['name', 'city']
    ordering = ['city', 'name'] 

    def get_queryset(self):

        queryset = super().get_queryset()

        division = self.request.query_params.get('division')
        conference = self.request.query_params.get('conference')
        region = self.request.query_params.get('region')
  
        if division:
            queryset = queryset.filter(division_id=division)

        if conference:
            queryset = queryset.filter(division__conference__iexact= conference)
        
        if region:
            queryset = queryset.filter(division__region__iexact= region)
       

        return queryset
    

