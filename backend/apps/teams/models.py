from django.db import models

class Team(models.Model):

    name = models.CharField(max_length=100, unique=True)
    abbreviation = models.CharField(max_length=10, unique=True)
    city = models.CharField(max_length=100)

    class Meta: 
        db_table = "nfl_team"

    def __str__(self):
        return f"{self.city} {self.name}" 

