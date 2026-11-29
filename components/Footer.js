import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-body wrap">
        <div className="footer-brand">
          <Image src="/images/chs/logo.png" alt="Christ’s Hands Centre" width={420} height={180} />
          <h2>Our Mission</h2>
          <p>To empower vulnerable women, single mothers, and youth in Uganda through vocational skills training, education, nutrition, childcare, and psychosocial support, enabling families to achieve self-reliance and long-term stability.</p>
          <small>Charity registration No: 79734 2367 RR0001</small>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h2>Quick Links</h2>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/what-we-do">What We Do</Link></li>
            <li><Link href="/programs">Programs</Link></li>
            <li><Link href="/impact">Impact</Link></li>
            <li><Link href="/partner">Partner With Us</Link></li>
            <li><Link href="/donate">Donate</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </nav>
        <div className="footer-contact">
          <div className="contact-head">
            <h2>Contact Info</h2>
            <a href="mailto:info@christshandscentre.org">info@christshandscentre.org</a>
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
          <p>© Copyright 2026 Christ’s Hands Centre Society. All Rights Reserved.</p>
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
