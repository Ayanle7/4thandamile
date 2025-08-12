from django.contrib import admin
from .models import Coach

@admin.register(Coach)
class CoachAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'head_coach', 'offensive_coordinator', 'defensive_coordinator')

    list_filter = ('name',)


    fieldsets = (
        (None, {"fields":( "name",)}),
        ("Coaching postition", {"fields": ("head_coach", "offensive_coordinator", "defensive_coordinator")})
    )
