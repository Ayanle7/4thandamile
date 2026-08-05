
import django_filters
from apps.players.models import Player

class PlayerFilter(django_filters.FilterSet):   
    team = django_filters.CharFilter(
        field_name="team__abbreviation",
        lookup_expr="iexact"
    )
    

    height = django_filters.NumberFilter()
    birth_date = django_filters.DateFilter()
        
    class Meta:
        model = Player
        fields = ["position", "team", "is_active", "height", "birth_date", "jersey_number"]



       