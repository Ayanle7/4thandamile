from datetime import timedelta

def get_time_of_possession(pbp, game_id, team_abbreviation):
    game_pbp = pbp[pbp["game_id"] == game_id]

    team_drives = (
        game_pbp[
            (game_pbp["posteam"] == team_abbreviation)
            & (game_pbp["drive_time_of_possession"].notna())
        ][
            [
                "drive",
                "drive_time_of_possession",
            ]
        ]
        .drop_duplicates(subset=["drive"])
    )

    total_seconds = 0

    for time in team_drives["drive_time_of_possession"]:
        minutes, seconds = map(int, time.split(":"))
        total_seconds += (minutes * 60) + seconds

    return timedelta(seconds=total_seconds)


def get_red_zone_stats(pbp, game_id, team_abbreviation):
    game_pbp = pbp[pbp["game_id"] == game_id]

    red_zone_drives = (
        game_pbp[
            (game_pbp["posteam"] == team_abbreviation)
            & (game_pbp["drive_inside20"] == 1)
        ][
            ["drive"]
        ]
        .drop_duplicates(subset=["drive"])
    )

    red_zone_attempts = len(red_zone_drives)

    red_zone_conversions = 0

    for drive in red_zone_drives["drive"]:
        drive_pbp = game_pbp[
            (game_pbp["drive"] == drive)
            & (game_pbp["td_team"] == team_abbreviation)
        ]

        if len(drive_pbp) > 0:
            red_zone_conversions += 1

    return {
        "red_zone_attempts": red_zone_attempts,
        "red_zone_conversions": red_zone_conversions,
    }

def get_advanced_team_stats(pbp, game_id, team_abbreviation):
    game_pbp = pbp[pbp["game_id"] == game_id]

    team_pbp = game_pbp[
        game_pbp["posteam"] == team_abbreviation
    ]

    third_down_plays = team_pbp[
        (team_pbp["down"] == 3)
        & (
            team_pbp["third_down_converted"].notna()
            | team_pbp["third_down_failed"].notna()
        )
    ]

    fourth_down_plays = team_pbp[
        (team_pbp["down"] == 4)
        & (
            team_pbp["fourth_down_converted"].notna()
            | team_pbp["fourth_down_failed"].notna()
        )
    ]

    time_of_possession = get_time_of_possession(
        pbp,
        game_id,
        team_abbreviation,
    )
    red_zone_stats = get_red_zone_stats(
    pbp,
    game_id,
    team_abbreviation,
    )

    return {
        "third_down_attempts": len(third_down_plays),
        "third_down_conversions": int(
            third_down_plays["third_down_converted"].sum()
        ),
        "fourth_down_attempts": len(fourth_down_plays),
        "fourth_down_conversions": int(
            fourth_down_plays["fourth_down_converted"].sum()
        ),
        "time_of_possession": time_of_possession,
        "red_zone_attempts": red_zone_stats["red_zone_attempts"],
        "red_zone_conversions": red_zone_stats["red_zone_conversions"],
    }
