from django.contrib import admin
from apps.players.models import Player


@admin.register(Player)
class PlayerAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'position', 'team', 'number', 'is_active')
    list_filter = ('position', 'team', 'is_active')
    search_fields = ('first_name', 'last_name')
    ordering = ('team', 'number')