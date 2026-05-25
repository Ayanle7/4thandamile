from django.db import models
from django.db.models import Q

class Division(models.Model):

    class Conference(models.TextChoices):
        AFC = "AFC", "AFC"
        NFC = "NFC", "NFC"

    class Region(models.TextChoices):
        NORTH = "North", "North"
        SOUTH = "South", "South"
        EAST = "East", "East"
        WEST = "West", "West"

    conference = models.CharField(
        max_length=3,
        choices=Conference.choices
    )

    region = models.CharField(
        max_length=10,
        choices=Region.choices
    )

    class Meta:
        db_table = "nfl_divisions"

        constraints = [
            models.UniqueConstraint(
                fields=["conference", "region"],
                name="unique_conference_region"
            ),
            models.CheckConstraint(
                check=Q(conference__in=["AFC", "NFC"]),
                name="valid_conference"
            ),
            models.CheckConstraint(
                check=Q(region__in=["North", "South", "East", "West"]),
                name="valid_region"
            ),
        ]

        indexes = [
            models.Index(fields=["conference", "region"]),
        ]

        ordering = ["conference", "region"]

    def __str__(self):
        return f"{self.conference} {self.region}"