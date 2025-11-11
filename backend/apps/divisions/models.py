from django.db import models

class Division(models.Model):
    conference = models.CharField(max_length=50)
    region = models.CharField(max_length=50)

    class Meta:
        db_table = "nfl_divisions"
        unique_together = ("conference", "region") # Enforce uniqueness on the pair
        
    def __str__(self):
        return f"{self.conference}, {self.region}"