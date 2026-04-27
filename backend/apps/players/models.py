from django.db import models
from apps.teams.models import Team
from django.core.validators import MinValueValidator, MaxValueValidator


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

    # 🔹 Fields

    first_name = models.CharField(max_length=100)

    last_name = models.CharField(max_length=100)

    position = models.CharField(

        max_length=10,

        choices=Position.choices

    )

    team = models.ForeignKey(

        Team,

        on_delete=models.CASCADE,

        related_name="players"

    )

    number = models.IntegerField(

        validators=[MinValueValidator(0), MaxValueValidator(99)]

    )

    is_active = models.BooleanField(default=True)

    # Timestamps

    created = models.DateTimeField(auto_now_add=True)

    updated = models.DateTimeField(auto_now=True)

    # Constraints + Indexes

    class Meta:

        constraints = [ 
            models.UniqueConstraint(fields=['team', 'number'], name='unique_team_number')
            ]

        indexes = [

            models.Index(fields=['position']),

        ]

        ordering = ['team', 'number']
    
    def save(self, *args, **kwargs):
        self.first_name = self.first_name.strip()
        self.last_name = self.last_name.strip()
        super().save(*args, **kwargs)

    # String representation

    def __str__(self):

        return f"{self.first_name} {self.last_name} ({self.position})"

    # Computed property

    @property

    def full_name(self):

        return f"{self.first_name} {self.last_name}"
