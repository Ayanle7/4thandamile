from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.filters import SearchFilter, OrderingFilter
from apps.game_stats.models import GameStats
from apps.game_stats.serializer import GameStatSerializer

class GameStatsViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly]
    queryset = GameStats.objects.select_related('game', 'team')
    serializer_class = GameStatSerializer

    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['game', 'team']
    ordering_fields = ['game__season', 'game__week']
    ordering = ['-game__season', '-game__week']




