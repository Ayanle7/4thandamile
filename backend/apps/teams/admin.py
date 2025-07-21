from django.contrib import admin
from .models import Team

@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'abbreviation', 'city', 'division',)  
    search_fields = ('name', 'abbreviation', 'city', 'conference', 'region',)        
    list_filter = ('city',)                                 
    ordering = ('name',)

    fieldsets = (
        (None, {"fields": ("name", "abbreviation")}),
        ("Location Info", {"fields": ("city",)}),
    )


    def save_model(self, request, obj, form, change):
        if not change:
            # only set this if Team had a `user = models.ForeignKey(...)`
            obj.user = request.user
        super().save_model(request, obj, form, change)