import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/bus-duct-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Bus Duct Installation & Maintenance Singapore | Power Distribution Systems",
  description: "High and low voltage bus duct installation in Singapore. BSM Engineering supplies, installs, tests, and commissions industrial busway power distribution systems for factories and data centres.",
  path: "/bus-duct-work",
  image: content.images[0]?.url || "/assets/svc-electrical.jpg",
  keywords: [
    "bus duct installation Singapore",
    "busway power distribution",
    "sandwich bus duct contractor",
    "substation bus duct Singapore",
    "industrial electrical contractor",
  ],
});

export default function BusDuctWorkPage() {
  return <OriginalServicePage content={content} />;
}
