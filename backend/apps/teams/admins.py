from django.contrib import admin
from .models import Team

@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'abbreviation', 'city')  
    search_fields = ('name', 'abbreviation', 'city')        
    list_filter = ('city',)                                 
    ordering = ('name',)                                    