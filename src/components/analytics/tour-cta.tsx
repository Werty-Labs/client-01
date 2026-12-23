"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAnalytics } from "@/hooks/use-analytics";
import { siteConfig } from "@/lib/site-config";

type TourRef = { tourTitle: string; tourSlug: string };

export function CustomiseTripButton({
  tourTitle,
  tourSlug,
  location,
  className,
}: TourRef & { location: string; className?: string }) {
  const { track } = useAnalytics();
  const message = `Hi, I'm interested in the "${tourTitle}" tour and would like to customise it.`;

  return (
    <Button asChild variant="outline" className={className}>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_clicked", { location, tour: tourSlug })}
      >
        Customise on WhatsApp
      </a>
    </Button>
  );
}

export function TourCTA({ tourTitle, tourSlug }: TourRef) {
  const { track } = useAnalytics();

  return (
    <>
      <Button asChild className="w-full rounded-md" onClick={() => track("tour_enquiry_clicked")}>
        <Link href="/contact" prefetch>
          Enquire About This Journey
        </Link>
      </Button>

      <div className="mt-5 border-t border-border/40 pt-5 text-center">
        <p className="font-display text-base font-semibold">Want to change this trip?</p>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          Add days, drop a stop or start from scratch. Tell us what you have in
          mind and we&apos;ll plan around it.
        </p>
        <CustomiseTripButton
          tourTitle={tourTitle}
          tourSlug={tourSlug}
          location="tour_custom_cta"
          className="mt-3 w-full rounded-md"
        />
      </div>
    </>
  );
}
