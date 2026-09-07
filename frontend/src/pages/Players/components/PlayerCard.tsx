import { useState } from "react"
import { Link } from "react-router-dom"

import { Player } from "@/types/player"
import { getTeamLogo } from "@/assets/teamLogos"

interface PlayerCardProps {
  player: Player
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <Link
      to={`/players/${player.id}`}
      className="
        group
        block
        w-full
        max-w-sm
        cursor-pointer
      "
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-md
          transition-all
          duration-300
          ease-out
          group-hover:-translate-y-3
          group-hover:shadow-xl
        "
      >

        {/* Position badge */}
        <div className="absolute left-4 top-4 z-10">
          <div
            className="
              flex
              h-10
              min-w-10
              items-center
              justify-center
              rounded-lg
              bg-gray-900
              px-3
              text-xs
              font-bold
              text-white
              shadow-md
            "
          >
            {player.position}
          </div>
        </div>

        {/* Team logo */}
        {player.team && (
          <div className="absolute right-4 top-4 z-10">
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                bg-white
                shadow-md
                transition-transform
                duration-300
                group-hover:scale-110
              "
            >
              <img
                src={getTeamLogo(player.team.name)}
                alt={player.team.name}
                className="h-7 w-7 object-contain"
              />
            </div>
          </div>
        )}

        {/* Player headshot */}
        <div
          className="
            relative
            flex
            h-64
            items-end
            justify-center
            bg-gray-100
            pt-10
          "
        >
          {/* Loading state */}
          {!imageLoaded && player.local_headshot && (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">
              Loading...
            </div>
          )}

          {player.local_headshotl ? (
            <img
              src={player.local_headshot}
              alt={`${player.first_name} ${player.last_name}`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              className={`
                h-full
                max-w-full
                object-contain
                transition-opacity
                duration-300
                ${imageLoaded ? "opacity-100" : "opacity-0"}
                group-hover:scale-105
              `}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-400">
              No headshot
            </div>
          )}
        </div>

        {/* Player information */}
        <div className="px-5 py-4">

          {/* Player name */}
          <h2 className="text-xl font-bold">
            {player.first_name} {player.last_name}
          </h2>

          {/* Jersey number */}
          {player.jersey_number !== null && (
            <p className="mt-1 text-sm text-gray-500">
              #{player.jersey_number}
            </p>
          )}

          {/* Additional information */}
          <div className="mt-3 space-y-1 text-sm text-gray-600">

            {/* College */}
            {player.college && (
              <p>
                <span className="font-medium">
                  College:
                </span>{" "}
                {player.college}
              </p>
            )}

          </div>
        </div>

      </div>
    </Link>
  )
}