from django.db import models
from apps.teams.models import Team  

class Coach(models.Model):
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="coaches")

    name = models.CharField(max_length=100, unique=True)
    head_coach = models.CharField(max_length=100, unique=True)
    offensive_coordinator = models.CharField(max_length=100, unique=True)
    defensive_coordinator = models.CharField(max_length=100, unique=True)

    class Meta: 
        db_table = "nfl_coach"

    def __str__(self):
        return self.name