import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/painting-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Professional Painting Contractor Singapore | Commercial & Reinstatement Painting",
  description: "Experienced painting contractor in Singapore. BSM Engineering handles commercial, office, residential, exterior facade, and tenancy reinstatement painting with quality Nippon/Dulux coatings.",
  path: "/painting-work",
  image: content.images[0]?.url || "/assets/hero-3.jpg",
  keywords: [
    "painting contractor Singapore",
    "commercial painting services",
    "office reinstatement painting",
    "interior and exterior painting Singapore",
    "wall repainting contractor",
  ],
});

export default function PaintingWorkPage() {
  return <OriginalServicePage content={content} />;
}
