import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/drywall-partition-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "Drywall Partition Contractor Singapore | Gypsum Wall & Acoustic Dividers",
  description: "Professional drywall partition contractor in Singapore. BSM Engineering installs soundproof acoustic partitions, gypsum board room dividers, and office wall partitions with fast turnaround.",
  path: "/drywall-partition-work",
  image: content.images[0]?.url || "/assets/hero-1.jpg",
  keywords: [
    "drywall partition contractor Singapore",
    "office partition walls",
    "gypsum partition Singapore",
    "acoustic drywall installation",
    "room divider partition Singapore",
    "fire rated drywall Singapore",
  ],
});

export default function DrywallPartitionPage() {
  return <OriginalServicePage content={content} />;
}
