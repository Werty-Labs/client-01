import { JsonLd } from "@/components/site/json-ld";
import { getDestinations } from "@/lib/api";
import { buildMetadata } from "@/lib/metadata";
import { images } from "@/lib/site-data";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/structured-data";
import { AnimatedDestinations } from "@/components/animations/AnimatedDestinations";
import { SriLankaRouteMap } from "@/components/destinations/SriLankaRouteMap";

export const metadata = buildMetadata({
  title: "Where to Visit in Sri Lanka — Best Places & Destinations",
  description:
    "Discover the best places to visit in Sri Lanka — from the ancient Cultural Triangle to Yala wildlife safaris and golden southern beaches. Explore our Sri Lanka travel guide.",
  path: "/destinations",
  image: images.sigiriya2,
});

export const dynamic = "force-static";

async function DestinationsContent() {
  const destinations = await getDestinations();
  return <AnimatedDestinations destinations={destinations} />;
}


export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <>
      <JsonLd
        data={[
          collectionPageJsonLd("Destinations", "/destinations", destinations),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/destinations" },
          ]),
        ]}
      />
      <DestinationsContent />
      <SriLankaRouteMap />
    </>
  );
}
