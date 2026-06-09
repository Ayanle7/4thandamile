from django.contrib import admin
from apps.divisions.models import Division

@admin.register(Division)
class DivisionAdmin(admin.ModelAdmin):
    list_display = ('id', 'conference', 'region')
    search_fields = ('conference', 'region')
    list_filter = ('region',)
    ordering = ('region',)

    fieldsets = (
        (None, {"fields": ("conference",)}),
        ("Location Info", {"fields": ("region",)}),
    )