import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { getSiteSettings } from "@/lib/sanity";

export default async function Footer() {
  const settings = await getSiteSettings();
  return (
    <footer className="site-footer">
      <div className="footer-body wrap">
        <div className="footer-brand">
          <Image src={settings?.logo || "/images/chs/logo.png"} alt={settings?.siteTitle || "Christ’s Hands Centre"} width={420} height={180} />
          <h2>{settings?.missionTitle || "Our Mission"}</h2>
          <p>{settings?.mission || "To empower vulnerable women, single mothers, and youth in Uganda through vocational skills training, education, nutrition, childcare, and psychosocial support, enabling families to achieve self-reliance and long-term stability."}</p>
          <small>Charity registration No: {settings?.charityNumber || "79734 2367 RR0001"}</small>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h2>Quick Links</h2>
          <ul>{(settings?.footerLinks || [
            { label: "About Us", href: "/about" }, { label: "What We Do", href: "/what-we-do" },
            { label: "Programs", href: "/programs" }, { label: "Impact", href: "/impact" },
            { label: "Partner With Us", href: "/partner" }, { label: "Donate", href: "/donate" },
            { label: "Contact Us", href: "/contact" },
          ]).map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}</ul>
        </nav>
        <div className="footer-contact">
          <div className="contact-head">
            <h2>Contact Info</h2>
            <a href={`mailto:${settings?.email || "info@christshandscentre.org"}`}>{settings?.email || "info@christshandscentre.org"}</a>
          </div>
          <div className="contact-grid">
            <div>
              <h3>Canada</h3>
              <address>
                <p>Internet for Humanity</p>
                <p>11353 Peregrine Place</p>
                <p>Sidney, BC V8L 5S3 CANADA</p>
                <p className="address-label">Phone/fax Canada/USA</p>
                <a className="phone" href="tel:+12506556590">Telephone/fax: 1-250-655-6590</a>
                <a className="phone" href="tel:+13068910003">Mobile: 1-306-891-0003</a>
              </address>
            </div>
            <div>
              <h3>Uganda</h3>
              <address>
                <p>Miiro Plaza 3rd floor</p>
                <p>Kampala Gayaza Road</p>
                <a className="phone" href="tel:+256706501032">+256 706 501 032</a>
              </address>
            </div>
          </div>
          <NewsletterForm />
        </div>
      </div>
      <div className="legal">
        <div className="wrap">
          <p>{settings?.copyright || "© Copyright 2026 Christ’s Hands Centre Society. All Rights Reserved."}</p>
          <nav aria-label="Legal">
            <Link href="/privacy-policy">Privacy notice</Link>
            <Link href="/terms-of-service">Terms of use</Link>
            <button>Cookie settings</button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
