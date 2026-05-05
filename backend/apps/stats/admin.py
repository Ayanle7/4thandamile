from django.contrib import admin
from apps.stats.models import Stat


@admin.register(Stat)
class StatAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'player',
        'game',
        'passing_yards',
        'rushing_yards',
        'receiving_yards',
        'interceptions',
        'sacks',
        'created',
    )

    list_filter = (
        'game__season',
        'game__week',
        'player__team',
        'player__position',
    )

    search_fields = (
        'player__first_name',
        'player__last_name',
    )

    autocomplete_fields = ('player', 'game')

    ordering = ('-game__season', '-game__week')