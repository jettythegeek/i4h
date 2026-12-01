import Header from "./Header";
import { getSiteSettings } from "@/lib/sanity";

export default async function SiteHeader() {
  const settings = await getSiteSettings();
  return <Header settings={settings} />;
}
