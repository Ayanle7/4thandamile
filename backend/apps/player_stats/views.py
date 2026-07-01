from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.filters import SearchFilter, OrderingFilter
from apps.player_stats.models import PlayerStats
from apps.player_stats.serializer import PlayerStatSerializer

class PlayerStatsViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly]
    queryset = PlayerStats.objects.select_related("player", "team", "game")
    serializer_class = PlayerStatSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['player', 'team', 'game']
    search_fields = ['player__first_name', 'player__last_name', 'team__name']
    ordering_fields = ['player__last_name', 'team__name', 'game__season', 'game__week']
    ordering = ['-game__season', '-game__week', 'player__last_name']