import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/waterproofing-works.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Waterproofing Specialist Singapore | Roof, Basement & Wall Leakage Repair",
  description: "Specialist waterproofing contractor in Singapore. BSM Engineering offers guaranteed roof leak repair, RC flat roof waterproofing, toilet & bathroom waterproofing, and basement sealant injection.",
  path: "/waterproofing-works",
  image: content.images[0]?.url || "/assets/svc-waterproof.jpg",
  keywords: [
    "waterproofing specialist Singapore",
    "roof leak repair Singapore",
    "toilet waterproofing contractor",
    "RC roof waterproofing",
    "PU injection waterproofing Singapore",
    "water leakage specialist",
  ],
});

export default function WaterproofingPage() {
  return <OriginalServicePage content={content} />;
}
