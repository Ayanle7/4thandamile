from django.db import models
from apps.games.models import Game
from apps.players.models import Player


class Stat(models.Model):

    player = models.ForeignKey(
        Player, on_delete=models.CASCADE, related_name="stats"
    )

    game = models.ForeignKey(
        Game, on_delete=models.CASCADE, related_name="stats"
    )

    # 🔹 Core stats
    passing_yards = models.PositiveIntegerField(default=0)
    receiving_yards = models.PositiveIntegerField(default=0)
    rushing_yards = models.PositiveIntegerField(default=0)

    passing_touchdown = models.PositiveIntegerField(default=0)
    rushing_touchdown = models.PositiveIntegerField(default=0)
    receiving_touchdown = models.PositiveIntegerField(default=0)

    defensive_touchdown = models.PositiveIntegerField(default=0)

    interceptions = models.PositiveIntegerField(default=0)
    sacks = models.PositiveIntegerField(default=0)

    # 🔹 Timestamps
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "nfl_stat"

        constraints = [
            models.UniqueConstraint(
                fields=['player', 'game'],
                name='unique_player_game_stat'
            )
        ]

        indexes = [
            models.Index(fields=['player']),
            models.Index(fields=['game']),
            models.Index(fields=['player', 'game']),
        ]

        ordering = ['-game__season', '-game__week']




