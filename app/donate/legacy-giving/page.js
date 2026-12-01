import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import GivingDetailPage from "@/components/GivingDetailPage";
import { getGivingPage } from "@/lib/sanity";

export const metadata = {title:"Legacy Giving",description:"Create a lasting legacy with Christ’s Hands Centre Society."};

export default async function LegacyGivingPage(){const content=await getGivingPage("legacy");return <><Header/><GivingDetailPage type="legacy" content={content}/><Footer/></>}
