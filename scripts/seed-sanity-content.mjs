import { createClient } from "@sanity/client";
import { readFile } from "node:fs/promises";

const token = process.env.SANITY_API_READ_TOKEN;
if (!token) throw new Error("SANITY_API_READ_TOKEN is missing from .env.local");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "wtvhoiox",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-10-10",
  token,
  useCdn: false,
});

const key = value => ({ _key: crypto.randomUUID().replaceAll("-", ""), ...value });
const block = text => key({ _type: "block", style: "normal", markDefs: [], children: [key({ _type: "span", marks: [], text })] });

const siteSettings = {
  _id: "siteSettings",
  _type: "siteSettings",
  siteTitle: "Christ’s Hands Centre",
  defaultDescription: "To empower vulnerable women, single mothers, and youth in Uganda through vocational skills training, education, nutrition, childcare, and psychosocial support, enabling families to achieve self-reliance and long-term stability.",
  navigation: [
    ["Home", "/"], ["About Us", "/about"], ["What We Do", "/what-we-do"],
    ["Programs", "/programs"], ["Impact", "/impact"], ["Support Our Mission", "/donate"],
    ["Contact", "/contact"], ["Blog", "/blog"],
  ].map(([label, href]) => key({ _type: "siteLink", label, href })),
  donateLink: { _type: "siteLink", label: "Donate", href: "/donate" },
  missionTitle: "Our Mission",
  mission: "To empower vulnerable women, single mothers, and youth in Uganda through vocational skills training, education, nutrition, childcare, and psychosocial support, enabling families to achieve self-reliance and long-term stability.",
  charityNumber: "79734 2367 RR0001",
  email: "info@christshandscentre.org",
  addresses: [
    key({ _type: "address", heading: "Canada", lines: ["Internet for Humanity", "11353 Peregrine Place", "Sidney, BC V8L 5S3 CANADA"], phones: ["1-250-655-6590", "1-306-891-0003"] }),
    key({ _type: "address", heading: "Uganda", lines: ["Miiro Plaza 3rd floor", "Kampala Gayaza Road"], phones: ["+256 706 501 032"] }),
  ],
  footerLinks: [
    ["About Us", "/about"], ["What We Do", "/what-we-do"], ["Programs", "/programs"],
    ["Impact", "/impact"], ["Partner With Us", "/partner"], ["Donate", "/donate"], ["Contact Us", "/contact"],
  ].map(([label, href]) => key({ _type: "siteLink", label, href })),
  copyright: "© Copyright 2026 Christ’s Hands Centre Society. All Rights Reserved.",
};

const homePage = {
  _id: "homePage",
  _type: "homePage",
  seo: { _type: "seo", title: "Christ’s Hands Centre", description: siteSettings.defaultDescription },
  heroTitle: "The Poverty, Skills, Care, and Mental Health Crisis Facing Vulnerable Families in Uganda",
  heroText: "Christ’s Hands Centre exists to restore dignity, stability, and opportunity by addressing these challenges together - skills, food, care, and emotional support - not in isolation.",
  heroCardTitle: "Sponsor a mother",
  heroCardText: "CA$25/month helps one mother to complete a vocational training program.",
  heroCardLink: { _type: "siteLink", label: "DONATE", href: "/donate" },
  impactTitle: "Impact to date",
  stats: [
    ["342", "students currently enrolled", "240 adults and 102 children"],
    ["782", "graduates who completed training", ""],
    ["98%", "of expenditure invested directly in programs", ""],
    ["100%", "of programs free of charge and volunteer-driven", ""],
  ].map(([value, title, detail]) => key({ _type: "stat", value, title, detail })),
  approachTitle: "An integrated approach to building healthier, more resilient communities",
  approachText: "CHC prioritizes whole-family empowerment. By addressing the interconnected realities of hunger, childcare, skills, and emotional wellbeing, CHC creates pathways for vulnerable women and children to move beyond crisis toward stable, self-reliant lives.",
  approachItems: [
    ["An Integrated Approach", "By supporting both caregivers and children simultaneously, the initiative addresses intergenerational vulnerability and creates an enabling environment for lifelong learning, resilience, and social mobility."],
    ["Improved Learner Outcomes", "By addressing the full set of economic, social, and psychosocial barriers affecting participation- particularly for vulnerable women and youth - completion, and post-training outcomes are better assured."],
    ["Locally Relevant", "Training is designed around locally relevant trades enabling learners to deploy skills to meet local demand immediately after completion"],
  ].map(([title, text]) => key({ _type: "approachItem", title, text })),
  whoTitle: "Who we are",
  whoBody: [
    block("Christ’s Hands Centre Society is an international Canadian charity founded in 2024 in response to the tragic suffering (and death by suicide) among women and children in Kasangati, rural Uganda – vulnerable families facing extreme poverty, hunger, lack of childcare, and limited opportunities for education or employment."),
    block("What began as a grassroots effort to support vulnerable women, particularly single mothers, has evolved into a community-owned technical and vocational education training (TVET) centre that integrates training with essential wraparound supports, including childcare and preschool education, nutrition support, psychosocial services, and sanitary hygiene to strengthen the stability and resilience of some of the most vulnerable households in the community."),
  ],
  whoLink: { _type: "siteLink", label: "Learn more about Christ’s Hands Centre Society", href: "/about" },
  workTitle: "Learn more about our work",
  workBody: [block("CHC delivers an integrated, community-embedded TVET program in Kasangati and surrounding communities that combines vocational skills training with essential family supports. Programs emphasize practical competence and immediate usability, supported by entrepreneurship and financial literacy. To remove participation barriers, CHC integrates daily meals, childcare and early education, psychosocial support, and sanitary supplies for women.")],
  workLink: { _type: "siteLink", label: "LEARN MORE ABOUT OUR PROGRAMS", href: "/programs" },
  fundingEyebrow: "Sponsor ten mothers",
  fundingTitle: "CA$3,000. CA$300 per mother",
  fundingText: "Will enable 10 mothers to complete vocational training programs of their choice and help to break the cycle of intergenerational poverty across rural communities in Uganda.",
  fundingLink: { _type: "siteLink", label: "DONATE", href: "/donate" },
  accountabilityTitle: "Impact and Accountability",
  accountabilityText: "Christ’s Hands Centre publishes annual and impact reports to share our progress, document our stewardship of donor funds, and hold ourselves accountable to the communities we serve. We are committed to transparency in all that we do.",
  accountabilityLink: { _type: "siteLink", label: "READ OUR IMPACT AND ANNUAL REPORTS", href: "/impact" },
  storiesTitle: "Success Stories",
  storiesLink: { _type: "siteLink", label: "Read all success stories", href: "/success-stories" },
};

const pageSeeds = [
  ["about", "About us", "About us", "The Poverty, Skills, and Care Crisis Facing Vulnerable Families in Uganda", "Christ’s Hands Centre exists to restore dignity, stability, and opportunity by addressing these challenges together - skills, food, care, and emotional support - not in isolation.", "/images/chs/about-cover.jpeg"],
  ["what-we-do", "What we do", "What we do", "Where we work and who we serve", "Christ’s Hands Centre works in Kasangati and surrounding communities in Uganda, serving families facing the highest levels of vulnerability and limited access to social services - regardless of religion, ethnicity, gender, or sexual orientation.", "/images/chs/where-we-work.jpeg"],
  ["programs", "Programs", "Programs", "TVET-WRAP", "TVET-WRAP (Whole-Family Resilience & Advancement Program) is a community-owned vocational training program in Kasangati and surrounding communities in central Uganda.", "/images/chs/programs-cover.jpeg"],
  ["impact", "Impact", "Impact", "Impact and accountability", "With 782 graduates from 2025, 342 students currently enrolled, and 98% of spending going to programs, CHC is transforming the lives of vulnerable women and youth in rural Uganda.", "/images/chs/impact.jpeg"],
  ["partner", "Partner with us", "Support our mission", "Public · Private · Strategic partners", "Partnerships make whole-family empowerment possible. We collaborate with corporations, foundations, government agencies, and development partners.", "/images/chs/partnerships-cover.jpeg"],
  ["donate", "Donate", "Donate", "Help provide skills training for vulnerable families in Uganda", "Your support provides skills, meals, childcare, and emotional support to women, single mothers, youth, and children in Kasangati, Uganda. Every contribution helps families move from daily survival toward self-reliance.", "/images/chs/donate-cover.jpeg"],
  ["success-stories", "Success stories", "Success stories", "Success Stories", "", "/images/chs/home-accountability.jpeg"],
  ["blog", "Blog", "Blog & news", "Latest News Update", "", "/images/chs/home-work.jpeg"],
  ["contact", "Contact", "Canada and Uganda", "We’d love to hear from you.", "Whether you’re interested in supporting our work, partnering with us, or learning more about our programs, please get in touch.", "/images/chs/public-private.jpeg"],
  ["privacy-policy", "Privacy notice", "Legal", "Privacy notice", "Christ’s Hands Centre Society", "/images/chs/about-mission.jpg"],
  ["terms-of-service", "Terms of use", "Legal", "Terms of use", "Christ’s Hands Centre Society", "/images/chs/about-mission.jpg"],
];
const standardPages = pageSeeds.map(([slug, title, eyebrow, heroTitle, heroText, legacyImageUrl]) => ({
  _id: `page-${slug}`,
  _type: "standardPage",
  title,
  slug: { _type: "slug", current: slug },
  eyebrow,
  heroTitle,
  heroText,
  legacyImageUrl,
  seo: { _type: "seo", title, description: heroText },
}));

const siteDataSource = await readFile(new URL("../data/site.js", import.meta.url), "utf8");
const pageCopySource = JSON.parse(await readFile(new URL("../data/page-copy.json", import.meta.url), "utf8"));
const programsLiteral = siteDataSource.match(/export const programs=(\[[\s\S]*?\]);\s*\n\s*export const posts=/)?.[1];
if (!programsLiteral) throw new Error("Could not read programs from data/site.js");
const localPrograms = Function(`"use strict"; return (${programsLiteral});`)();
const programs = localPrograms.map(program => ({
  _id: `program-${program.slug}`,
  _type: "program",
  title: program.title,
  slug: { _type: "slug", current: program.slug },
  legacyImageUrl: program.image,
  operatingSince: program.since,
  summary: program.text,
  kicker: program.kicker,
  introduction: `${program.text} Training combines practical competence with entrepreneurship and business skills so participants can pursue employment, self-employment, or a micro-enterprise.`,
  objectives: program.objectives,
  coverage: program.coverage,
  features: program.features,
  outcomes: program.outcomes || [],
  seo: { _type: "seo", title: program.title, description: program.text },
}));

const givingPages = [
  {
    _id: "giving-page-daf", _type: "givingPage", key: "daf", kicker: "DONOR ADVISED FUND", title: "Give Through Your DAF",
    seo: { _type: "seo", title: "Donor Advised Funds", description: "Give to Christ’s Hands Centre Society through your donor advised fund." },
    points: ["Recommend a grant — no processing fee", "One-time or recurring annual disbursements", "CRA Charity #79734 2367 RR0001"],
    cards: [["Trusted Stewardship", "CHCS is a CRA-registered Canadian charity. Every dollar is directed to skills training, nutrition, childcare, and community support with full transparency and accountability."], ["Seamless Process", "Our team works directly with your DAF sponsor to make the grant process as smooth as possible. Most grants can be completed in just a few steps."], ["Lasting Impact", "Your grant empowers women and youth with marketable skills, meals, and hope — creating self-reliance that extends across generations and communities."]].map(([title, text]) => key({ _type: "givingCard", title, text })),
    backLabel: "Back to donation options", contactLabel: "READY TO GIVE?", contactTitle: "Let’s make your lasting impact possible.", contactButton: { _type: "siteLink", label: "CONTACT US", href: "mailto:info@christshandscentre.org" },
  },
  {
    _id: "giving-page-legacy", _type: "givingPage", key: "legacy", kicker: "LEGACY GIVING", title: "A Gift That Endures Beyond Your Lifetime",
    seo: { _type: "seo", title: "Legacy Giving", description: "Create a lasting legacy with Christ’s Hands Centre Society." },
    points: ["Leave a bequest in your will to empower women & youth", "Name CHCS as beneficiary of your RRSP, RRIF, or life insurance", "CRA Charity #79734 2367 RR0001"],
    cards: [["Eternal Impact", "A gift in your will plants seeds of hope that grow long after your lifetime — empowering generations of women and youth in Kasangati, Uganda."], ["Tax-Wise Giving", "Gifts through your estate — including RRSPs, RRIFs, and life insurance — can significantly reduce the tax burden on your estate while maximizing your charitable impact."], ["Your Wishes Honoured", "CHCS works with your family and advisors to ensure your gift is directed exactly as you intend — with full transparency and grateful stewardship."]].map(([title, text]) => key({ _type: "givingCard", title, text })),
    backLabel: "Back to donation options", contactLabel: "READY TO GIVE?", contactTitle: "Let’s make your lasting impact possible.", contactButton: { _type: "siteLink", label: "CONTACT US", href: "mailto:info@christshandscentre.org" },
  },
];

const documents = [siteSettings, homePage, ...standardPages, ...programs, ...givingPages];
let transaction = client.transaction();
for (const document of documents) transaction = transaction.createIfNotExists(document);
await transaction.commit();

const { _id: homeId, _type: homeType, ...homeFields } = homePage;
await client.patch(homeId).setIfMissing(homeFields).commit();

const unmigratedPages = await client.fetch(`*[_type == "standardPage" && !defined(_seedVersion)]._id`);
if (unmigratedPages.length) {
  let pageTransaction = client.transaction();
  for (const page of standardPages.filter(item => unmigratedPages.includes(item._id))) {
    const { _id, _type, ...fields } = page;
    pageTransaction = pageTransaction.patch(_id, patch => patch.set({ ...fields, _seedVersion: 1 }));
  }
  await pageTransaction.commit();
}

const pagesWithoutCopy = await client.fetch(`*[_type == "standardPage" && coalesce(_copySeedVersion, 0) < 4]{_id, pageCopy}`);
if (pagesWithoutCopy.length) {
  let copyTransaction = client.transaction();
  for (const [slug, items] of Object.entries(pageCopySource)) {
    const id = `page-${slug}`;
    const existingPage = pagesWithoutCopy.find(page => page._id === id);
    if (!existingPage) continue;
    const existingByKey = new Map((existingPage.pageCopy || []).map(item => [item.key, item]));
    const pageCopy = items.map(item => existingByKey.get(item.key) || key({ _type: "copyField", ...item }));
    copyTransaction = copyTransaction.patch(id, patch => patch.set({ pageCopy, _copySeedVersion: 4 }));
  }
  await copyTransaction.commit();
}

console.log(`Sanity access verified; ${documents.length} initial documents are available.`);
