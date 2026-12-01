import "./globals.css";
import "./header-overrides.css";
import "./content-fixes.css";
import "./about-design.css";
import "./blog-design.css";
import "./donate-design.css";
import "./giving-detail.css";
import "./review-updates.css";
import "./contact-design.css";
import { draftMode } from "next/headers";
import { SanityLive } from "@/sanity/live";
import VisualEditingBridge from "@/components/VisualEditingBridge";

export const metadata = {
  metadataBase: new URL("https://christshandsskill.org"),
  title: {
    default: "Christ’s Hands Centre",
    template: "%s | Christ’s Hands Centre",
  },
  description:
    "To empower vulnerable women, single mothers, and youth in Uganda through vocational skills training, education, nutrition, childcare, and psychosocial support, enabling families to achieve self-reliance and long-term stability.",
};

export default async function RootLayout({ children }) {
  const { isEnabled } = await draftMode();
  return (
    <html lang="en-CA">
      <body>
        {children}
        <SanityLive includeDrafts={isEnabled} />
        {isEnabled && <VisualEditingBridge />}
      </body>
    </html>
  );
}
