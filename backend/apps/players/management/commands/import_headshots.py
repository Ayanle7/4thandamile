from io import BytesIO
from pathlib import Path

import requests
from PIL import Image, ImageOps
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

    def handle(self, *args, **options):
        limit = options.get("limit")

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
        missing = 0
        failed = 0

        for player in players:
            if not player.nfl_player_id:
                self.stdout.write(
                    self.style.WARNING(
                        f"Skipping {player.first_name} {player.last_name}: "
                        "no NFL player ID."
                    )
                )
                skipped += 1
                continue

            filename = f"{player.nfl_player_id}.webp"
            output_path = output_dir / filename

            # Prevent duplicate downloads
            if output_path.exists():
                self.stdout.write(
                    f"Skipping {player.first_name} {player.last_name}: "
                    "image already exists."
                )
                skipped += 1

                # Make sure the database points to the local image
                if not player.local_headshot:
                    player.local_headshot.name = f"player_headshots/{filename}"
                    player.save(update_fields=["local_headshot"])

                continue

            try:
                self.stdout.write(
                    f"Downloading {player.first_name} {player.last_name}..."
                )

                response = requests.get(
                    player.headshot_url,
                    timeout=20,
                )
                response.raise_for_status()

                image = Image.open(BytesIO(response.content))

                # Handle images with transparency correctly.
                image = image.convert("RGB")

                # Crop to a square while preserving the player.
                image = ImageOps.fit(
                    image,
                    (256, 256),
                    method=Image.Resampling.LANCZOS,
                    centering=(0.5, 0.35),
                )

                # Save as optimized WebP.
                image.save(
                    output_path,
                    "WEBP",
                    quality=85,
                    method=6,
                )

                player.local_headshot.name = (
                    f"player_headshots/{filename}"
                )
                player.save(update_fields=["local_headshot"])

                size_kb = output_path.stat().st_size / 1024

                self.stdout.write(
                    self.style.SUCCESS(
                        f"Saved {filename} ({size_kb:.1f} KB)"
                    )
                )

                downloaded += 1

            except requests.RequestException as error:
                self.stdout.write(
                    self.style.ERROR(
                        f"Failed to download "
                        f"{player.first_name} {player.last_name}: {error}"
                    )
                )
                failed += 1

            except Exception as error:
                self.stdout.write(
                    self.style.ERROR(
                        f"Failed to process "
                        f"{player.first_name} {player.last_name}: {error}"
                    )
                )
                failed += 1

        self.stdout.write("")
        self.stdout.write("=" * 40)
        self.stdout.write(f"Downloaded: {downloaded}")
        self.stdout.write(f"Skipped:    {skipped}")
        self.stdout.write(f"Failed:     {failed}")
        self.stdout.write("=" * 40)