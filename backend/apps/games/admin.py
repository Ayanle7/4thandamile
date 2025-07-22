from django.contrib import admin
from .models import Game

admin.register(Game)
class GameAdmin(admin.ModelAdmin):
    list_display = ('id', 'week', 'home_team', 'away_team', 'stadium', 'kickoff', 'name', 'abbreviation' )

    list_filter = ('week', 'home_team', 'away_team', 'kickoff' )

    fieldsets = (
        (None, {"fields": ("home_team", "away_team")}),
        ("Location and kickoff time", {"fields": ("stadium", "kickoff")})
    
    )

    def save_model(self, request, obj, form, change):
        if not change:
            obj.user = request.user
        return super().save_model(request, obj, form, change)