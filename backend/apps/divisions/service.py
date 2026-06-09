from django.db import transaction
from django.core.exceptions import ValidationError
from apps.divisions.models import Division


@transaction.atomic
def add_team_to_division(division_id, team):
    try:
        division = Division.objects.select_for_update().get(id=division_id)
    except Division.DoesNotExist:
        raise ValidationError("Division does not exist")

    if division.teams.select_for_update().count() >= 4:
        raise ValidationError("Division already has 4 teams")

    if team.division_id == division.id:
        return team

    team.division = division
    team.save(update_fields=["division"])

    return team