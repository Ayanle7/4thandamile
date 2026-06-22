from apps.players.models import Player
from apps.players.serializer import PlayerSerializer
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly


class PlayerViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticatedOrReadOnly] # at production: IsAdminOrReadOnly
    queryset = Player.objects.all()
    serializer_class = PlayerSerializer

    def get_queryset(self):
        queryset = super().get_queryset()

        team = self.request.query_params.get('team')
        position = self.request.query_params.get('position')

        if team and team.isdigit():
            queryset = queryset.filter(team_id=team)

        if position:
            queryset = queryset.filter(position__iexact=position)

        return queryset
    