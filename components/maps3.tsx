import { BlurFade } from "@/components/ui/blur-fade";
import WorldMap from "@/components/ui/world-map";

const places = [
  { city: "Hamburg", country: "Germany", lat: 53.55, lng: 9.99, note: "Born" },
  { city: "Düsseldorf", country: "Germany", lat: 51.23, lng: 6.78 },
  { city: "Cape Town", country: "South Africa", lat: -33.92, lng: 18.42 },
  { city: "New York City", country: "United States", lat: 40.71, lng: -74.01 },
  { city: "Boca Raton", country: "United States", lat: 26.36, lng: -80.08 },
  { city: "Austin", country: "United States", lat: 30.27, lng: -97.74 },
  {
    city: "Dallas",
    country: "United States",
    lat: 32.78,
    lng: -96.8,
    note: "Today",
  },
];

const Maps3 = () => (
  <section className="border-t py-16 md:py-24">
    <BlurFade inView className="page-container">
      <div className="grid gap-8 md:grid-cols-[18rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-10 lg:gap-x-16">
        <div>
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
            {"Places I've lived"}
          </h2>
          <p className="mt-3 text-muted-foreground">
            Fluent in German and English. US and German citizen.
          </p>
        </div>
        <div className="max-md:-mx-5 md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
          <WorldMap
            route={places}
            label="World map with a route through Hamburg, Düsseldorf, Cape Town, New York City, Boca Raton, Austin and Dallas"
          />
        </div>
        <ol>
          {places.map(({ city, country, note }, index) => (
            <li
              key={city}
              className="relative flex gap-3 pb-5 pl-6 last:pb-0 before:absolute before:top-3 before:-bottom-3 before:left-[4px] before:w-px before:bg-primary last:before:hidden"
            >
              <span
                aria-hidden
                className="absolute top-2 left-0 size-[9px] rounded-full bg-primary"
              />
              <span className="text-muted-foreground tabular-nums">
                {index + 1}
              </span>
              <span>
                <span className="font-medium">{city}</span>
                <span className="text-muted-foreground">, {country}</span>
              </span>
              {note ? (
                <span className="ml-auto font-medium text-primary">{note}</span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </BlurFade>
  </section>
);

export { Maps3 };
