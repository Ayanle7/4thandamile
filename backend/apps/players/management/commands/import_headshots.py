from io import BytesIO
from pathlib import Path

import requests
from PIL import Image
from django.conf import settings
from django.core.management.base import BaseCommand
from apps.players.models import Player


class Command(BaseCommand):
    help = "Downloads and optimizes player headshots."

    def add_arguments(self, parser):
        parser.add_argument(
            "--limit",
            type=int,
            help="Limit the number of players processed.",
        )

        parser.add_argument(
            "--force",
            action="store_true",
            help="Re-download and regenerate existing headshots.",
        )

    def handle(self, *args, **options):
        limit = options.get("limit")
        force = options.get("force")

        players = Player.objects.filter(
            headshot_url__isnull=False
        ).exclude(
            headshot_url=""
        )

        if limit:
            players = players[:limit]

        output_dir = Path(settings.MEDIA_ROOT) / "player_headshots"
        output_dir.mkdir(parents=True, exist_ok=True)

        downloaded = 0
        skipped = 0
        failed = 0

        for player in players:

            if not player.nfl_player_id:
                self.stdout.write(
                    self.style.WARNING(
                        f"Skipping {player}: no NFL player ID"
                    )
                )
                skipped += 1
                continue

            filename = f"{player.nfl_player_id}.webp"
            output_path = output_dir / filename

            # Skip existing files unless --force was used
            if output_path.exists() and not force:
                skipped += 1

                if not player.headshot_blob_url:
                    player.headshot_blob_url.name = (
                        f"player_headshots/{filename}"
                    )
                    player.save(update_fields=["local_headshot"])

                continue

            try:
                self.stdout.write(
                    f"Downloading "
                    f"{player.first_name} {player.last_name}..."
                )

                response = requests.get(
                    player.headshot_url,
                    timeout=(10, 60),
                )
                response.raise_for_status()

                image = Image.open(BytesIO(response.content))

                # Handle images with transparency
                if image.mode in ("RGBA", "LA"):
                    image = image.convert("RGBA")
                  
                # Preserve the original aspect ratio.
                
                image.thumbnail(
                    (768, 768),
                    Image.Resampling.LANCZOS,
                )

                image.save(
                    output_path,
                    "WEBP",
                    quality=85,
                    method=6,
                )

                player.headshot_blob_url.name = (
                    f"player_headshots/{filename}"
                )

                player.save(
                    update_fields=["headshot_blob_url"]
                )

                downloaded += 1

            except requests.RequestException as error:
                self.stdout.write(
                    self.style.ERROR(
                        f"Failed "
                        f"{player.first_name} {player.last_name}: "
                        f"{error}"
                    )
                )
                failed += 1

            except Exception as error:
                self.stdout.write(
                    self.style.ERROR(
                        f"Failed "
                        f"{player.first_name} {player.last_name}: "
                        f"{error}"
                    )
                )
                failed += 1

        self.stdout.write("")

        self.stdout.write(
            self.style.SUCCESS(
                f"Complete. "
                f"Downloaded: {downloaded}, "
                f"Skipped: {skipped}, "
                f"Failed: {failed}"
            )
        )