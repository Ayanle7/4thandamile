from django.db import models
from django.db.models import Q, F
from apps.teams.models import Team


class Game(models.Model):

    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Scheduled"
        FINAL = "final", "Final"
    
    class GameType(models.TextChoices):
        REGULAR_SEASON = "regular_season", "Regular Season" # "regular_season" stored in DB "Regular Season" shown in admin/API
        WILDCARD_WEEKEND = "wildcard_weekend",  "Wildcard Weekend"
        DIVISIONAL_ROUND = "divisional_round", "Divisional Round"
        CONFERENCE_CHAMPIONSHIP = "conference_championship", "Conference Championship"
        SUPER_BOWL = "super_bowl", "Super Bowl"
    

    season = models.PositiveIntegerField()
    week = models.PositiveIntegerField()

    home_team = models.ForeignKey(
        Team, related_name="home_games", on_delete=models.SET_NULL, null=True,
    )
    away_team = models.ForeignKey(
        Team, related_name="away_games", on_delete=models.SET_NULL, null=True,
    )

    stadium = models.CharField(max_length=100)

    home_score = models.PositiveIntegerField(null=True, blank=True)
    away_score = models.PositiveIntegerField(null=True, blank=True)

    kickoff = models.DateTimeField(null=True, blank=True)
    

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.SCHEDULED
    )

    game_type = models.CharField( 
    max_length=30,
    choices=GameType.choices,
    default=GameType.REGULAR_SEASON)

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
                # season__gte  where season is greater than or equal to
                check=Q(week__gte=1) & Q(week__lte=22), # week__lte → where week is less than or equal to
                name="valid_week_range"
            ),
            models.CheckConstraint(
                check=Q(season__gte=1900) & Q(season__lte=2100),
                name="valid_season_range"
            ),
            models.CheckConstraint(
                # game_type__in → where game_type is in this list
                check=Q(game_type__in=["regular_season", "wildcard_weekend", "divisional_round", "conference_championship", "super_bowl"]),
                name="valid_seasonal_games"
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