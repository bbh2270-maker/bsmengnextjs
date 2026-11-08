import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/plumbing-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Plumbing Contractor Singapore | Commercial & Sanitary Piping Works",
  description: "PUB licensed plumbing contractor in Singapore. BSM Engineering delivers commercial plumbing repairs, sanitary pipe installation, pipe replacement, chokes clearing, and water heater services.",
  path: "/plumbing-work",
  image: content.images[0]?.url || "/assets/svc-plumbing.jpg",
  keywords: [
    "plumbing contractor Singapore",
    "commercial plumbing Singapore",
    "sanitary pipe installation",
    "PUB licensed plumber Singapore",
    "pipe leakage repair Singapore",
    "water pipe replacement",
  ],
});

export default function PlumbingWorkPage() {
  return <OriginalServicePage content={content} />;
}
