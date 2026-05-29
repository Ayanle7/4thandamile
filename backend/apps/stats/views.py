from apps.stats.models import Stat
from apps.stats.serializer import StatSerializer
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.filters import OrderingFilter
from django.db.models import Q

class StatViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly]
    queryset = Stat.objects.all()
    serializer_class = StatSerializer
    

    filter_backends = [OrderingFilter]
    ordering_fields = [
        'passing_yards',
        'receiving_yards',
        'rushing_yards',
        'passing_touchdown',
        'rushing_touchdown',
        'receiving_touchdown',
        'defensive_touchdown',
        'interceptions',
        'sacks',
        'game__season',
        'game__week',
    ]

    ordering = ['-game__season', '-game__week']

    http_method_names = [
    'get',
    'post',
    'patch',
    'delete'
    ]

    


    def get_queryset(self):
        queryset = super().get_queryset().select_related(
            'player', 'game', 'player__team'
        )

        player = self.request.query_params.get('player')
        game = self.request.query_params.get('game')
        team = self.request.query_params.get('team')
        season = self.request.query_params.get('season')
        week = self.request.query_params.get('week')
        position = self.request.query_params.get('position')
        min_passing_yards = self.request.query_params.get('min_passing_yards')
        player_name = self.request.query_params.get('player_name')

       
        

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
        
        if position:

            queryset = queryset.filter(

                player__position__iexact=position

            )
        
        if min_passing_yards:
            queryset = queryset.filter(
                passing_yards__gte=min_passing_yards
            )
        
        if player_name:

            queryset = queryset.filter(

                Q(player__first_name__icontains=player_name) |

                Q(player__last_name__icontains=player_name)

            )
                    
    
    


        return queryset