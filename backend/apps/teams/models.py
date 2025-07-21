from django.db import models
from apps.divisions.models import Division

class Team(models.Model):

    name = models.CharField(max_length=100, unique=True)
    abbreviation = models.CharField(max_length=10, unique=True)
    city = models.CharField(max_length=100)
    division = models.ForeignKey(Division, on_delete=models.CASCADE, null=True, blank=True)

    class Meta: 
        db_table = "nfl_team"

    def __str__(self):
        return f"{self.city} {self.name}" 

