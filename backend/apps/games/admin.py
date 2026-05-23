from django.contrib import admin
from apps.games.models import Game

@admin.register(Game)
class GameAdmin(admin.ModelAdmin):
    list_display = ('id', 'week', 'home_team', 'away_team', 'stadium', 'kickoff')
    list_filter = ('week', 'home_team', 'away_team', 'kickoff')

    search_fields = [ 'home_team__name', 'away_team__name', 'season', 'week'

    ]

    fieldsets = (
        (None, {"fields": ("week", "home_team", "away_team")}),
        ("Location and kickoff time", {"fields": ("stadium", "kickoff")}),
    )

    # Remove if Game doesn't have a `user` field
    def save_model(self, request, obj, form, change):
        if not change:
            obj.user = request.user
        return super().save_model(request, obj, form, change)