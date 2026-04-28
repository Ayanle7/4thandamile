from django.db import models
from django.db.models import Q, F
from apps.teams.models import Team


class Game(models.Model):

    season = models.PositiveIntegerField()
    week = models.PositiveIntegerField()

    home_team = models.ForeignKey(
        Team, related_name="home_games", on_delete=models.CASCADE
    )
    away_team = models.ForeignKey(
        Team, related_name="away_games", on_delete=models.CASCADE
    )

    stadium = models.CharField(max_length=100)

    home_score = models.PositiveIntegerField(default=0)
    away_score = models.PositiveIntegerField(default=0)

    kickoff = models.DateTimeField()

    class Meta:
        db_table = "nfl_game"

        constraints = [
            models.UniqueConstraint(
                fields=['season', 'week', 'home_team', 'away_team'],
                name='unique_game'
            ),
            models.CheckConstraint(
                check=~Q(home_team=F('away_team')),
                name='prevent_same_team_game'
            )
        ]

        indexes = [
            models.Index(fields=['season', 'week']),
        ]

    def __str__(self):
        return f"{self.season} Week {self.week}: {self.away_team} @ {self.home_team}"