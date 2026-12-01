import { notFound } from "next/navigation";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import InternalPage, { slugs } from "@/components/InternalPage";
import { getStandardPage } from "@/lib/sanity";

export function generateStaticParams(){return [...slugs].map(slug=>({slug}))}
export async function generateMetadata({params}){const {slug}=await params;if(!slugs.has(slug))return{};return{title:slug.split("-").map(x=>x[0].toUpperCase()+x.slice(1)).join(" ")}}
export default async function Page({params,searchParams}){const [{slug},query]=await Promise.all([params,searchParams]);if(!slugs.has(slug))notFound();const [report,page]=await Promise.all([Promise.resolve(typeof query?.report==="string"?query.report:null),getStandardPage(slug)]);return <><Header/><InternalPage slug={slug} initialReportId={report} content={page}/><Footer/></>}
