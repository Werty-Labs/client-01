import Link from "next/link";
import { islandPath, mapHeight, mapPlaces, mapWidth } from "./sri-lanka-map-data";

const route = mapPlaces
  .filter((place) => place.stop !== null)
  .sort((a, b) => a.stop! - b.stop!);

const otherPlaces = mapPlaces.filter((place) => place.stop === null);

const stopNotes: Record<string, string> = {
  colombo: "Fly in to Bandaranaike airport and see the capital, or head straight to Sigiriya.",
  sigiriya: "Climb the rock fortress and use it as a base for the Cultural Triangle.",
  kandy: "Visit the Temple of the Tooth before moving into the hills.",
  ella: "Walk to Little Adam's Peak and the Nine Arches Bridge.",
  yala: "Take a jeep safari to look for leopards and elephants.",
  mirissa: "Finish on the south coast beaches, with whale watching in season.",
};

export function SriLankaRouteMap() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      <h2 className="font-display1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B24]">
        Sri Lanka Travel Map &amp; Route Planner
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-[#667085]">
        The numbered line shows a common first-time route: Colombo, Sigiriya,
        Kandy, Ella, Yala and Mirissa. Pick any place on the map to read about
        it, then <Link href="/contact" className="font-semibold underline underline-offset-4">tell us your dates</Link>{" "}
        and we will adjust the route.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
        <svg
          viewBox={`0 0 ${mapWidth} ${mapHeight}`}
          className="mx-auto h-auto w-full max-w-md"
          role="group"
          aria-label="Map of Sri Lanka with destinations and a suggested route"
        >
          <path d={islandPath} fill="#E8F0E9" stroke="#0B3B24" strokeWidth="1.2" strokeLinejoin="round" />
          <polyline
            points={route.map((place) => `${place.x},${place.y}`).join(" ")}
            fill="none"
            stroke="#1A6B6B"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          {mapPlaces.map((place) => (
            <Link key={place.slug} href={`/destinations/${place.slug}`} className="group">
              <circle
                cx={place.x}
                cy={place.y}
                r={place.stop ? 7 : 3.5}
                fill={place.stop ? "#0B3B24" : "#F5A623"}
              />
              {place.stop && (
                <text x={place.x} y={place.y + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
                  {place.stop}
                </text>
              )}
              <text
                x={place.x + place.dx}
                y={place.y + place.dy}
                textAnchor={place.anchor}
                fontSize="11"
                fontWeight={place.stop ? 700 : 500}
                fill="#0B3B24"
                className="group-hover:underline"
              >
                {place.name}
              </text>
            </Link>
          ))}
        </svg>

        <div>
          <h3 className="font-display text-xl font-semibold text-[#0B3B24]">Suggested route</h3>
          <ol className="mt-4 space-y-4">
            {route.map((place) => (
              <li key={place.slug} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#0B3B24] text-xs font-bold text-white">
                  {place.stop}
                </span>
                <p className="text-sm leading-relaxed text-[#667085]">
                  <Link href={`/destinations/${place.slug}`} className="font-semibold text-[#0B3B24] underline underline-offset-4">
                    {place.name}
                  </Link>
                  . {stopNotes[place.slug]}
                </p>
              </li>
            ))}
          </ol>

          <h3 className="mt-8 font-display text-xl font-semibold text-[#0B3B24]">Easy to add</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#667085]">
            {otherPlaces.map((place, index) => (
              <span key={place.slug}>
                <Link href={`/destinations/${place.slug}`} className="font-semibold text-[#0B3B24] underline underline-offset-4">
                  {place.name}
                </Link>
                {index < otherPlaces.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
