import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import GivingDetailPage from "@/components/GivingDetailPage";
import { getGivingPage } from "@/lib/sanity";

export const metadata = {title:"Donor Advised Funds",description:"Give to Christ’s Hands Centre Society through your donor advised fund."};

export default async function DonorAdvisedFundsPage(){const content=await getGivingPage("daf");return <><Header/><GivingDetailPage type="daf" content={content}/><Footer/></>}
