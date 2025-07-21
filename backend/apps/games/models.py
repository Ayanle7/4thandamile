from django.db import models
from apps.teams.models import Team



class Game(models.Model):

    week = models.PositiveIntegerField()
    home_team = models.ForeignKey(Team, related_name="home_games", on_delete=models.CASCADE) 
    away_team = models.ForeignKey(Team, related_name="away_games", on_delete=models.CASCADE)
    stadium = models.CharField(max_length=100)
    
    kickoff = models.DateTimeField()

    class Meta:
        db_table = "nfl_game"

    def __str__(self):
        return f"Week{self.week}: {self.away_team} @ {self.home_team}"