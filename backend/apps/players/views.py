from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.filters import SearchFilter, OrderingFilter
from apps.players.player_filter import PlayerFilter
from apps.players.models import Player
from apps.players.serializer import PlayerSerializer


class PlayerViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly] # at production: IsAdminOrReadOnly
    queryset = Player.objects.select_related("team")
    serializer_class = PlayerSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = PlayerFilter

    search_fields = ["first_name", "last_name", 'college', 'height', 'birth_date']
    ordering_fields = ["last_name", "jersey_number", "position",]
    ordering = ["last_name", "first_name"]