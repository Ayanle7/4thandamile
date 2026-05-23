from django.db import models
from django.db.models import Q, F
from apps.teams.models import Team


class Game(models.Model):

    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Scheduled"
        LIVE = "live", "Live"
        FINAL = "final", "Final"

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

    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.SCHEDULED
    )

    created = models.DateTimeField(auto_now_add=True, null=True, blank=True)
    updated = models.DateTimeField(auto_now=True)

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
            ),
            models.CheckConstraint(
                check=Q(week__gte=1) & Q(week__lte=18),
                name="valid_week_range"
            ),
            models.CheckConstraint(
                check=Q(season__gte=1900) & Q(season__lte=2100),
                name="valid_season_range"
            )
        ]

        indexes = [
            models.Index(fields=['season', 'week']),
            models.Index(fields=['home_team']),
            models.Index(fields=['away_team']),
        ]

        ordering = ['-season', '-week', 'kickoff']

    def __str__(self):
        return f"{self.season} Week {self.week}: {self.away_team} @ {self.home_team}"