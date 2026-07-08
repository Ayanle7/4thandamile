from django.db import models
from apps.teams.models import Team

class Standings(models.Model):
    
    team = models.ForeignKey(
        Team, 
        on_delete=models.SET_NULL,
        null= True
        blank= = True
        related_name="standings"
    )
    