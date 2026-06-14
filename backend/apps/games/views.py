from rest_framework import viewsets
from django.db.models import Q
from apps.games.models import Game
from apps.games.serializer import GameSerializer
from rest_framework.decorators import action
from rest_framework.response import Response
from apps.games.service import finalize_game
from rest_framework import status
from django.core.exceptions import ValidationError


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
    
    @action(detail=True, methods=["post"])
    def finalize(self, request, pk=None):
        game = self.get_object()

        home_score = request.data.get("home_score")
        away_score = request.data.get("away_score")

        if home_score is None or away_score is None:
            return Response(
                {"detail": "home_score and away_score are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            home_score = int(home_score)
            away_score = int(away_score)
        except (ValueError, TypeError):
            return Response(
                {"detail": "home_score and away_score must be valid integers."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            game = finalize_game(
                game_id=game.id,
                home_score=home_score,
                away_score=away_score,
            )
        except ValidationError as e:
            return Response(
                {"detail": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(GameSerializer(game).data)