import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { programs } from "@/data/site";
import { getProgram } from "@/lib/sanity";

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = await getProgram(slug) || programs.find((item) => item.slug === slug);
  return program ? { title: program.title, description: program.text } : {};
}

export default async function Program({ params }) {
  const { slug } = await params;
  const program = await getProgram(slug) || programs.find((item) => item.slug === slug);
  if (!program) notFound();
  const details = [
    ["Program objectives", program.objectives],
    ["What participants learn", program.coverage],
    ["How training is delivered", program.features],
    ["Pathways after training", program.outcomes],
  ].filter(([, items]) => items?.length);

  return <><Header/><main className="internal-main">
    <section className="page-hero program-detail-hero">
      <Image src={program.image} alt={program.imageAlt || `${program.title} participants at Christ’s Hands Centre`} fill priority className="cover"/>
      <div className="page-hero-shade"/><div className="wrap page-hero-copy"><span className="eyebrow">Operating since {program.since}</span><h1>{program.title}</h1><p>{program.text}</p></div>
    </section>
    <section className="section paper program-detail-intro"><div className="wrap"><span className="eyebrow">About the program</span><h2>{program.kicker}</h2><p>{program.introduction || `${program.text} Training combines practical competence with entrepreneurship and business skills so participants can pursue employment, self-employment, or a micro-enterprise.`}</p></div></section>
    <section className="section sand"><div className="wrap program-detail-grid">{details.map(([title,items],index)=><article className="program-detail-card" key={title}><span>{String(index+1).padStart(2,"0")}</span><h2>{title}</h2><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="section brand white-text program-detail-cta"><div className="wrap"><div><span className="eyebrow">Sponsor a learner</span><h2>Help turn practical training into lasting income.</h2></div><div><p>CA$25 a month helps one mother complete a vocational training program with the materials, meals, childcare, and support she needs.</p><Link className="button light" href="/donate#give">Donate now <ArrowUpRight size={15} weight="bold"/></Link></div></div></section>
  </main><Footer/></>;
}
