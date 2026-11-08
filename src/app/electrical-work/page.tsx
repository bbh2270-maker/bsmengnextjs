import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/electrical-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Electrical Contractor Singapore | Commercial & Industrial Electrical Works",
  description: "Licensed EMA electrical contractor in Singapore. BSM Engineering provides electrical troubleshooting, power distribution, lighting wiring, and maintenance for commercial & residential buildings.",
  path: "/electrical-work",
  image: content.images[0]?.url || "/assets/svc-electrical.jpg",
  keywords: [
    "electrical contractor Singapore",
    "commercial electrical wiring",
    "licensed electrical worker Singapore",
    "electrical troubleshooting Singapore",
    "lighting fixture installation",
    "EMA licensed contractor",
  ],
});

export default function ElectricalWorkPage() {
  return <OriginalServicePage content={content} />;
}
