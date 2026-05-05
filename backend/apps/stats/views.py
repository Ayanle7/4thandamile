from apps.stats.models import Stat
from apps.stats.serializer import StatSerializer
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.filters import OrderingFilter

class StatViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly]
    queryset = Stat.objects.all()
    serializer = StatSerializer
    

    filter_backends = [OrderingFilter]
    ordering_fields = [
        'passing_yards',
        'receiving_yards',
        'rushing_yards',
        'game__season',
        'game__week'
    ]

    ordering = ['-game__season', '-game__week']


    def get_queryset(self):
        queryset = super().get_queryset().select_related(
            'player', 'game', 'player__team'
        )

        player = self.request.query_params.get('player')
        game = self.request.query_params.get('game')
        team = self.request.query_params.get('team')
        season = self.request.query_params.get('season')
        week = self.request.query_params.get('week')

       
        

        if player:
            queryset = queryset.filter(player_id=player)

        if game:
            queryset = queryset.filter(game_id=game)

        if team:
            queryset = queryset.filter(player__team_id=team)

        if season:
            queryset = queryset.filter(game__season=season)

        if week:
            queryset = queryset.filter(game__week=week)

    
    
        
        

        return queryset