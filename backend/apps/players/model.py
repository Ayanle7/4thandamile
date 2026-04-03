from django.db import models
from apps.teams.models import Team

class Player(models.Model):
    firstName = models.CharField(max_length=100)
    lastName = models.CharField(max_length=100)
    position = models.CharField(max_length=100)
    team = models.ForeignKey(Team, on_delete=models.CASCADE, related_name="players")
    number = models.IntegerField()
    is_active = models.BooleanField(default=True)


class Position(models.TextChoices):
    QB = "QB", "Quarterback"
    RB = "RB", "Running Back"
    WR = "WR", "Wide Receiver"
    TE = "TE", "Tight End"
    OT = "OT", "Offensive Tackle"
    OG = "OG", "Offensive Guard" 
    C = "C", "Center"
    EDGE = "EDGE", "Edge Rusher"
    DT = "DT", "Defensive Tackle"
    LB = "LB", "Linebacker"
    CB = "CB", "Cornerback"
    S = "S", "Safety"

position = models.CharField(max_length=10, choices=Position.choices)