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

        OL = "OL", "Offensive Line"
        DL = "DL", "Defensive Line"
    
        LB = "LB", "Linebacker"
        DB = "DB", "Defensive Back"

        K = "K", "Kicker"
        P = "P", "Punter"
        LS = "LS", "Long Snapper"
        KR = "KR","Kick Returner"

    class RosterStatus(models.TextChoices):
        ACTIVE = "ACT", "Active Roster"
        INACTIVE = "INA", "Inactive"
        RESERVE = "RES", "Injured Reserve"
        PUP = "PUP", "Physically Unable to Perform"

    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    nfl_player_id = models.CharField( max_length=50, unique=True, null=True, blank=True
    )
    position = models.CharField(max_length=10, choices=Position.choices)
    team = models.ForeignKey(
    Team,
    on_delete=models.SET_NULL,
    null=True,
    blank=True,
    related_name="players"
    )
    jersey_number = models.PositiveSmallIntegerField(null=True, blank=True)
    headshot_url = models.URLField(blank=True, null=True)
    local_headshot = models.ImageField(
        upload_to="player_headshots/",
        blank=True,
        null=True,
    )
    headshot_blob_url = models.URLField(
    blank=True,
    null=True,
    )   
    height = models.PositiveSmallIntegerField(blank=True, null=True)
    college = models.CharField(max_length=255, blank=True, null=True)
    birth_date = models.DateField(blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    roster_status = models.CharField(
    max_length=10,
    choices=RosterStatus.choices,
    default=RosterStatus.ACTIVE,
    )

   

    class Meta: 
        db_table = 'nfl_players'
        ordering = ['last_name', 'first_name']
        constraints = [
            models.CheckConstraint(
            check=Q(jersey_number__gte=0) & Q(jersey_number__lte=99),
            name= "valid_jersey_number"
        ),
        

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

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.position})"