import { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { OriginalServicePage } from "@/components/site/OriginalServicePage";
import content from "@/components/site/original-services/ceiling-work.json";

export const metadata: Metadata = generatePageMetadata({
  title: "False Ceiling Contractor Singapore | Plasterboard & Acoustic Ceilings",
  description: "Expert false ceiling contractor in Singapore. BSM Engineering installs plaster ceilings, acoustic ceiling boards, gypsum board false ceilings, and L-box lighting pelmets for offices and homes.",
  path: "/ceiling-work",
  image: content.images[0]?.url || "/assets/svc-ceiling.jpg",
  keywords: [
    "false ceiling contractor Singapore",
    "plaster ceiling repair",
    "gypsum board false ceiling Singapore",
    "acoustic ceiling contractor",
    "L box ceiling installation",
    "office false ceiling Singapore",
  ],
});

export default function CeilingWorkPage() {
  return <OriginalServicePage content={content} />;
}
