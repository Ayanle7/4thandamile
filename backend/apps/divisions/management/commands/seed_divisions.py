from django.core.management.base import BaseCommand
from apps.divisions.models import Division


class Command(BaseCommand):
    def handle(self, *args, **kwargs):

        if Division.objects.exists():
            return

        Division.objects.bulk_create([
            Division(region="North", conference="AFC"),
            Division(region="East", conference="AFC"),
            Division(region="South", conference="AFC"),
            Division(region="West", conference="AFC"),

            Division(region="North", conference="NFC"),
            Division(region="East", conference="NFC"),
            Division(region="South", conference="NFC"),
            Division(region="West", conference="NFC"),
        ])

        self.stdout.write(self.style.SUCCESS("Divisions seeded"))