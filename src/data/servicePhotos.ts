import restoration1 from "@/assets/service-gallery/restoration-1.webp.asset.json";
import restoration2 from "@/assets/service-gallery/restoration-2.webp.asset.json";
import restoration3 from "@/assets/service-gallery/restoration-3.webp.asset.json";
import painting1 from "@/assets/service-gallery/painting-1.webp.asset.json";
import painting2 from "@/assets/service-gallery/painting-2.webp.asset.json";
import painting3 from "@/assets/service-gallery/painting-3.webp.asset.json";
import concrete1 from "@/assets/service-gallery/concrete-1.webp.asset.json";
import concrete2 from "@/assets/service-gallery/concrete-2.webp.asset.json";
import concrete3 from "@/assets/service-gallery/concrete-3.webp.asset.json";
import drywall1 from "@/assets/service-gallery/drywall-1.webp.asset.json";
import drywall2 from "@/assets/service-gallery/drywall-2.webp.asset.json";
import drywall3 from "@/assets/service-gallery/drywall-3.webp.asset.json";
import flooring1 from "@/assets/service-gallery/flooring-1.webp.asset.json";
import flooring2 from "@/assets/service-gallery/flooring-2.webp.asset.json";
import flooring3 from "@/assets/service-gallery/flooring-3.webp.asset.json";
import renovations1 from "@/assets/service-gallery/renovations-1.webp.asset.json";
import renovations2 from "@/assets/service-gallery/renovations-2.webp.asset.json";
import renovations3 from "@/assets/service-gallery/renovations-3.webp.asset.json";
import demolition1 from "@/assets/service-gallery/demolition-1.webp.asset.json";
import demolition2 from "@/assets/service-gallery/demolition-2.webp.asset.json";
import demolition3 from "@/assets/service-gallery/demolition-3.webp.asset.json";
import carpentry1 from "@/assets/service-gallery/carpentry-1.webp.asset.json";
import carpentry2 from "@/assets/service-gallery/carpentry-2.webp.asset.json";
import carpentry3 from "@/assets/service-gallery/carpentry-3.webp.asset.json";
import doorsWindows1 from "@/assets/service-gallery/doors-windows-1.webp.asset.json";
import doorsWindows2 from "@/assets/service-gallery/doors-windows-2.webp.asset.json";
import doorsWindows3 from "@/assets/service-gallery/doors-windows-3.webp.asset.json";
import siding1 from "@/assets/service-gallery/siding-1.webp.asset.json";
import siding2 from "@/assets/service-gallery/siding-2.webp.asset.json";
import siding3 from "@/assets/service-gallery/siding-3.webp.asset.json";
import decksFences1 from "@/assets/service-gallery/decks-fences-1.webp.asset.json";
import decksFences2 from "@/assets/service-gallery/decks-fences-2.webp.asset.json";
import decksFences3 from "@/assets/service-gallery/decks-fences-3.webp.asset.json";
import cleaning1 from "@/assets/service-gallery/cleaning-1.webp.asset.json";
import cleaning2 from "@/assets/service-gallery/cleaning-2.webp.asset.json";
import cleaning3 from "@/assets/service-gallery/cleaning-3.webp.asset.json";
import snowRemoval1 from "@/assets/service-gallery/snow-removal-1.webp.asset.json";
import snowRemoval2 from "@/assets/service-gallery/snow-removal-2.webp.asset.json";
import snowRemoval3 from "@/assets/service-gallery/snow-removal-3.webp.asset.json";

export interface ServicePhoto {
  src: string;
  alt: string;
}

export const serviceGalleries: Record<string, ServicePhoto[]> = {
  restoration: [
    { src: restoration1.url, alt: "Drywall repair during a property restoration project" },
    { src: restoration2.url, alt: "Protective equipment used for detailed property cleanup" },
    { src: restoration3.url, alt: "Professional pump and hose equipment for water-related work" },
  ],
  painting: [
    { src: painting1.url, alt: "Professional spray painting during an interior renovation" },
    { src: painting2.url, alt: "Painter preparing walls for a smooth interior finish" },
    { src: painting3.url, alt: "Exterior house painting with a roller" },
  ],
  concrete: [
    { src: concrete1.url, alt: "Crew pouring a new residential concrete driveway" },
    { src: concrete2.url, alt: "Worker installing outdoor paving stones" },
    { src: concrete3.url, alt: "Power trowel finishing a fresh concrete surface" },
  ],
  drywall: [
    { src: drywall1.url, alt: "Drywall finishing during a home renovation" },
    { src: drywall2.url, alt: "New drywall installation on interior framing" },
    { src: drywall3.url, alt: "Sanding drywall for a smooth paint-ready finish" },
  ],
  flooring: [
    { src: flooring1.url, alt: "Installer fitting wood flooring planks" },
    { src: flooring2.url, alt: "Crew constructing a wood floor" },
    { src: flooring3.url, alt: "Measuring and cutting flooring panels" },
  ],
  renovations: [
    { src: renovations1.url, alt: "Bright renovated kitchen with new cabinetry and flooring" },
    { src: renovations2.url, alt: "Renovated bathroom with a new vanity and fixtures" },
    { src: renovations3.url, alt: "Drywall work during a bathroom renovation" },
  ],
  demolition: [
    { src: demolition1.url, alt: "Controlled interior demolition at a renovation site" },
    { src: demolition2.url, alt: "Workers removing an old wall with safety equipment" },
    { src: demolition3.url, alt: "Drilling an interior wall during renovation preparation" },
  ],
  carpentry: [
    { src: carpentry1.url, alt: "Carpenters building a custom interior staircase" },
    { src: carpentry2.url, alt: "Crown moulding profiles for finish carpentry" },
    { src: carpentry3.url, alt: "Applying a protective finish to detailed woodwork" },
  ],
  "doors-windows": [
    { src: doorsWindows1.url, alt: "Installer fitting a new window inside a home" },
    { src: doorsWindows2.url, alt: "Adjusting window hardware during installation" },
    { src: doorsWindows3.url, alt: "Securing a window frame with professional tools" },
  ],
  siding: [
    { src: siding1.url, alt: "Completed vinyl siding on a two-storey home" },
    { src: siding2.url, alt: "Exterior renovation work around a residential foundation" },
    { src: siding3.url, alt: "Worker repairing an exterior wall from a ladder" },
  ],
  "decks-fences": [
    { src: decksFences1.url, alt: "Wood deck boards and framing during construction" },
    { src: decksFences2.url, alt: "Repairing a wood fence in a backyard" },
    { src: decksFences3.url, alt: "Carpenter preparing timber for an outdoor structure" },
  ],
  cleaning: [
    { src: cleaning1.url, alt: "Professional cleaners vacuuming a living space" },
    { src: cleaning2.url, alt: "Cleaning team with professional equipment" },
    { src: cleaning3.url, alt: "Cleaner mopping a hard floor" },
  ],
  "snow-removal": [
    { src: snowRemoval1.url, alt: "Snow blower clearing a snow-covered residential street" },
    { src: snowRemoval2.url, alt: "Clearing deep snow from a residential driveway" },
    { src: snowRemoval3.url, alt: "Snow removal around a parked vehicle and driveway" },
  ],
};

export const servicePrimaryPhotos = Object.fromEntries(
  Object.entries(serviceGalleries).map(([slug, photos]) => [slug, photos[0].src]),
) as Record<string, string>;
