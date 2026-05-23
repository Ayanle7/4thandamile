from rest_framework import viewsets
from apps.teams.models import Team
from apps.teams.serializer import TeamSerializer

class TeamViewSet(viewsets.ModelViewSet):

    queryset = Team.objects.select_related('division')
    serializer_class = TeamSerializer

    def get_queryset(self):

        queryset = super().get_queryset().order_by('city', 'name')

        name = self.request.query_params.get('name')
        city = self.request.query_params.get('city')
        division = self.request.query_params.get('division')
        abbreviation = self.request.query_params.get('abbreviation')

        if name:
            queryset = queryset.filter(name__icontains=name)

        if city:
            queryset = queryset.filter(city__icontains=city)

        if division:
            queryset = queryset.filter(division_id=division)

        if abbreviation:
            queryset = queryset.filter(
                abbreviation__iexact=abbreviation
            )

        return queryset
    

