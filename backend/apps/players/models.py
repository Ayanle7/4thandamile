from django.db import models
from apps.teams.models import Team
from django.db.models import Q 

class Player(models.Model):
    class Position(models.TextChoices):
        QB = "QB", "Quarterback"
        RB = "RB", "Running Back"
        FB = "FB", "Fullback"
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
        K = "K", "Kicker"
        P = "P", "Punter"
        LS = "LS", "Long Snapper"

    first_name = models.CharField(max_length=30)
    last_name = models.CharField(max_length=30)
    position = models.CharField(max_length=10, choices=Position.choices)
    team = models.ForeignKey(
    Team,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="players"
    )
    jersey_number = models.PositiveSmallIntegerField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    class Meta: 
        db_table = 'nfl_players'
        ordering = ['last_name', 'first_name']
        constraints = [
            models.CheckConstraint(
            check=Q(jersey_number__gte=0) & Q(jersey_number__lte=99),
            name= "valid_jersey_number"
        ),

        models.UniqueConstraint(
            fields=["team", "jersey_number"],
            name="unique_jersey_number_per_team"
        )
        

        ]
        indexes =[
            models.Index(fields=['last_name', 'first_name']),
            models.Index(fields=['team', 'last_name']),
            models.Index(fields=['team', 'position']),
            models.Index(fields=['team', 'is_active']),
        ]
    
    def save(self, *args, **kwargs):
        self.first_name = self.first_name.strip()
        self.last_name = self.last_name.strip()
        super().save(*args, **kwargs)

    @property
    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.position})"