from django.db import models
from apps.divisions.models import Division

class Team(models.Model):

    name = models.CharField(max_length=100, unique=True)
    abbreviation = models.CharField(max_length=10, unique=True)
    city = models.CharField(max_length=100)

    division = models.ForeignKey(
        Division,
        on_delete=models.CASCADE,
        null=False,
        related_name='teams'
    )

    logo = models.URLField(blank=True)

    primary_color = models.CharField(max_length=7, default="#FFFFFF")

    class Meta:
        db_table = "nfl_team"
        ordering = ['city', 'name']

        constraints = [
            models.UniqueConstraint(
                fields=['city', 'name'],
                name='unique_city_team'
            )
        ]

    def __str__(self):
        return f"{self.city} {self.name}"

