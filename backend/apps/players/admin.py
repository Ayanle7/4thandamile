from django.contrib import admin
from apps.players.models import Player


@admin.register(Player)
class PlayerAdmin(admin.ModelAdmin):
    list_display = ('id', "last_name", 'first_name', 'position', 'team', 'jersey_number', 'is_active')
    list_filter = ('position', 'team', 'is_active')
    search_fields = ('first_name', 'last_name')
    ordering = ('team', 'jersey_number')