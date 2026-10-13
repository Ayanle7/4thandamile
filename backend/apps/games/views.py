from rest_framework import viewsets
from django.db.models import Q
from apps.games.models import Game
from apps.games.serializer import GameSerializer
from rest_framework.response import Response
from apps.games.service import finalize_game, validate_game_is_final
from django.core.exceptions import ValidationError
from rest_framework.decorators import action
from apps.player_stats.models import PlayerStats
from apps.player_stats.serializer import PlayerStatSerializer
from rest_framework import status
from apps.game_stats.models import GameStats
from apps.game_stats.serializer import GameStatSerializer
from apps.users.permissions import IsAdminOrReadOnly
from django.db.models import Count, Q
from django.utils import timezone

class GameViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAdminOrReadOnly]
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
    
    @action(detail=True, methods=['get'], url_path='boxscore')
    def boxscore(self, request, pk=None):
        game = self.get_object()
        
        try:
            validate_game_is_final(game)
        except ValidationError as e:
            return Response({"detail": str(e)}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            home_team_stats = GameStats.objects.get(game=game, team=game.home_team)
        except GameStats.DoesNotExist:
            home_team_stats = None
        
        try:
            away_team_stats = GameStats.objects.get(game=game, team=game.away_team)
        except GameStats.DoesNotExist:
            away_team_stats = None

        player_stats = PlayerStats.objects.filter(game=game).select_related('player', 'team')

        home_players = player_stats.filter(team=game.home_team)

        away_players = player_stats.filter(team=game.away_team)

        home_team_data = GameStatSerializer(home_team_stats).data if home_team_stats else None

        away_team_data = GameStatSerializer(away_team_stats).data if away_team_stats else None

        home_player_data = PlayerStatSerializer(home_players, many=True).data
        away_player_data = PlayerStatSerializer(away_players, many=True).data

        return Response({
            "game": {
                "id": game.id,
                "week": game.week,
                "season": game.season,
            },
            "home_team": {
                "team": game.home_team.abbreviation,
                "stats": home_team_data,
                "players": home_player_data,
            },
            "away_team": {
                "team": game.away_team.abbreviation,
                "stats": away_team_data,
                "players": away_player_data,
            },
        })

    @action(detail=False, methods=["get"], url_path="current-week")
    def current_week(self, request):
        today = timezone.localdate()

        season = today.year - 1 if today.month <= 2 else today.year

        weeks = (
            Game.objects.filter(
                season=season,
                game_type=Game.GameType.REGULAR_SEASON,
            )
            .values("week")
            .annotate(
                total_games=Count("id"),
                unfinished_games=Count(
                    "id",
                    filter=~Q(status=Game.Status.FINAL),
                ),
            )
            .order_by("week")
        )

        for week_data in weeks:
            if week_data["unfinished_games"] > 0:
                return Response({
                    "season": season,
                    "week": week_data["week"],
                })

        return Response({
            "season": season + 1,
            "week": 1,
        })