from django.db import models
from apps.players.models import Player
from apps.teams.models import Team
from apps.games.models import Game
from django.db.models import Q, F


class PlayerStats(models.Model):

    player = models.ForeignKey(
        Player, 
        on_delete=models.PROTECT, related_name="player_stats"
    )

    team = models.ForeignKey(
    Team,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="player_stats"
    )
    
    game = models.ForeignKey(
    Game, 
    on_delete=models.PROTECT,
    related_name="player_stats")

    pass_completions = models.PositiveSmallIntegerField(default=0)
    pass_attempts = models.PositiveSmallIntegerField(default=0)
    passing_yards = models.PositiveSmallIntegerField(default=0)
    passing_touchdown = models.PositiveSmallIntegerField(default=0)
    interceptions_thrown = models.PositiveSmallIntegerField(default=0)

    targets =  models.PositiveSmallIntegerField(default=0)
    receptions =  models.PositiveSmallIntegerField(default=0)
    receiving_yards = models.PositiveSmallIntegerField(default=0)
    receiving_touchdown = models.PositiveSmallIntegerField(default=0)

    rushing_attempts = models.PositiveSmallIntegerField(default=0) 
    rushing_yards = models.PositiveSmallIntegerField(default=0) 
    rushing_touchdowns = models.PositiveSmallIntegerField(default=0) 
    fumbles = models.PositiveSmallIntegerField(default=0) 

    tackles = models.PositiveSmallIntegerField(default=0)
    assisted_tackles = models.PositiveSmallIntegerField(default=0)
    sacks = models.PositiveSmallIntegerField(default=0)
    interceptions = models.PositiveSmallIntegerField(default=0)
    forced_fumbles = models.PositiveSmallIntegerField(default=0)
    fumbles_recovered = models.PositiveSmallIntegerField(default=0)
    passes_defended = models.PositiveSmallIntegerField(default=0)
    defensive_touchdown = models.PositiveSmallIntegerField(default=0)

    field_goals_made =  models.PositiveSmallIntegerField(default=0)
    field_goals_attempted =  models.PositiveSmallIntegerField(default=0)
    extra_points_made =  models.PositiveSmallIntegerField(default=0)
    extra_points_attempted =  models.PositiveSmallIntegerField(default=0)
    punts = models.PositiveSmallIntegerField(default=0)
    punt_yards =  models.PositiveSmallIntegerField(default=0)

    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "nfl_player_stats"

        ordering = ['-game__season', '-game__week']

        constraints = [
            models.UniqueConstraint(
                fields=['player', 'game'],
                name='unique_player_game_stat'
            ),

            models.CheckConstraint(
                check=Q(pass_completions__lte=F('pass_attempts')),
                name="completions_cannot_exceed_attempts"

            ),

            models.CheckConstraint(
                check = Q(receptions__lte=F('targets')),
                name="reception_cannot_exceed_targets"

            ),

            models.CheckConstraint(
                check = Q(field_goals_made__lte=F('field_goals_attempted')),
                name="field_goal_cannot_exceed_attempts"

            ),

            models.CheckConstraint(
                check = Q(extra_points_made__lte=F('extra_points_attempted')),
                name="extra_points_cannot_exceed_attempts"
            ),


        ]

        indexes = [
            models.Index(fields=['game']),
            models.Index(fields=['player']),
            models.Index(fields=['team']),
            models.Index(fields=['team', 'game']),
            models.Index(fields=['player', 'game']),
        ]
    
    
    def __str__(self):
        return f"{self.player} {self.game}"
