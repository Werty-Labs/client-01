import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { JsonLd } from "@/components/site/json-ld";
import { CustomTourCTA } from "@/components/tours/CustomTourCTA";
import { Card } from "@/components/ui/card";
import { getTours } from "@/lib/api";
import { buildMetadata } from "@/lib/metadata";
import { images } from "@/lib/site-data";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/structured-data";

export const metadata = buildMetadata({
  title: "Bespoke Sri Lanka Tour Packages — Tailor-Made Holidays",
  description:
    "Private Sri Lanka tour packages you can reshape: culture, wildlife safaris, beaches and hill country, plus a Sri Lanka and Maldives holiday. Price on request.",
  path: "/tours",
  image: images.arugamWebp,
});

export const dynamic = "force-static";

async function ToursContent() {
  const tours = await getTours();

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <header className="mb-12 text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-primary font-semibold">
          Our journeys
        </p>
        <h1 className="mt-4 font-display1 text-4xl sm:text-5xl font-bold tracking-tight text-[#0B3B24]">Bespoke Sri Lanka Tour Packages</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#667085] sm:text-lg">
          Each tour below is a starting point. We change the number of days, the
          stops and the pace to fit your trip, and you travel privately with your
          own driver. Tell us your dates and group size for a price. If you want
          to finish on a Maldives beach, see our{" "}
          <Link href="/tours/sri-lanka-maldives" className="font-semibold underline underline-offset-4">
            Sri Lanka and Maldives holiday
          </Link>
          .
        </p>
      </header>

      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {tours.map((tour) => (
          <Link
            key={tour.slug}
            href={`/tours/${tour.slug}`}
            className="group block"
            prefetch
          >
            <div className="relative aspect-[16/12] overflow-hidden rounded-[26px] bg-white shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
              <Image
                src={tour.image}
                alt={tour.title}
                fill
                className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                  tour.slug === "yala-wildlife-safari" ? "object-[20%_35%]" : ""
                }`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 z-10 flex items-start opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="mx-4 mt-4 flex w-full items-center justify-between rounded-full bg-white/95 px-4 py-3 text-[#101828] shadow-[0_14px_30px_rgba(15,23,42,0.12)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_36px_rgba(15,23,42,0.18)] sm:mx-6 sm:mt-6">
                  <span className="flex items-center gap-2 text-sm font-medium text-[#667085] sm:text-base">
                    <Clock className="size-4 text-[#344054]" />
                    {tour.duration}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#101828] sm:text-base">
                    Explore Now
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-5 px-1">
              <h3 className="font-semibold text-[1.45rem] leading-tight text-[#0B3B24] transition-colors duration-300 group-hover:text-green-600 sm:text-[1.45rem]">
                {tour.title}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-base text-[#667085] sm:text-lg">
                <MapPin className="size-4 shrink-0 text-[#344054] sm:size-4" />
                <span>{tour.location}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <CustomTourCTA />
    </div>
  );
}

export default async function ToursPage() {
  const tours = await getTours();

  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd("Tours", "/tours", tours),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tours", path: "/tours" },
          ]),
        ]}
      />
      <ToursContent />
    </>
  );
}
