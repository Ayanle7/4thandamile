from django.db import models

class Team(models.Model):

    name = models.CharField(max_length=100, unique=True)
    abbreviation = models.CharField(max_length=10, unique=True)
    city = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.city} {self.name}" 


class Game(models.Model):

    week = models.PositiveIntegerField()
    home_team = models.ForeignKey(Team, related_name="home_games", on_delete=models.CASCADE) 
    away_team = models.ForeignKey(Team, related_name="away_games", on_delete=models.CASCADE)
    stadium = models.CharField(max_length=100)
    
    kickoff = models.DateTimeField()

    def __str__(self):
        return f"Week{self.week}: {self.away_team} @ {self.home_team}"