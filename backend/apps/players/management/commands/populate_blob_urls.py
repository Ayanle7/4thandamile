import os

from django.core.management.base import BaseCommand
from apps.players.models import Player


class Command(BaseCommand):
    help = "Populates Vercel Blob URLs for player headshots."

    def handle(self, *args, **options):
        blob_base_url = os.getenv("BLOB_PUBLIC_URL")

        if not blob_base_url:
            self.stdout.write(
                self.style.ERROR(
                    "BLOB_PUBLIC_URL environment variable is not set."
                )
            )
            return

        blob_base_url = blob_base_url.rstrip("/")

        players = Player.objects.filter(
            nfl_player_id__isnull=False
        ).exclude(
            nfl_player_id=""
        )

        updated = 0
        skipped = 0

        for player in players:
            blob_url = (
                f"{blob_base_url}/"
                f"{player.nfl_player_id}.webp"
            )

            if player.headshot_blob_url == blob_url:
                skipped += 1
                continue

            player.headshot_blob_url = blob_url
            player.save(
                update_fields=["headshot_blob_url"]
            )

            updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Complete. "
                f"Updated: {updated}, "
                f"Skipped: {skipped}"
            )
        )