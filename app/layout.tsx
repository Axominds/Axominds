import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Axominds | Websites and software that work for you",
  description: "Axominds builds websites, CMS websites, and custom web applications for businesses in Nepal and abroad.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="btn light skip" href="#main">Skip to content</a>
    <header><div className="wrap nav">
      <Link className="brand" href="/"><span className="brand-logo-frame"><img src="/logo.jpeg" alt=""/></span><span>Axominds</span></Link>
      <nav className="navlinks" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/services">Services &amp; Pricing</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link><a className="nav-contact" href="#contact">Contact Us</a></nav>
    </div></header>
    <main id="main">{children}</main>
    <footer id="contact"><div className="wrap footer-wrap">
      <div className="footer-main">
        <div className="footer-identity"><Link className="brand footer-brand" href="/"><span className="brand-logo-frame"><img src="/logo.jpeg" alt=""/></span><span>Axominds</span></Link><p>Websites and software that work for you.</p></div>
        <nav className="footer-nav" aria-label="Footer navigation"><h2>Explore</h2><Link href="/services">Services &amp; Pricing</Link><Link href="/projects">Projects</Link><Link href="/about">About</Link></nav>
        <div className="footer-reach"><h2>Get in touch</h2><a className="footer-email" href="mailto:info@axominds.com">info@axominds.com</a><a href="tel:+9779843529785">+977-9843529785</a><a href="tel:+9779860080002">+977-9860080002</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Axominds. All rights reserved.</span><a href="mailto:info@axominds.com?subject=Project%20inquiry">Request a quotation</a></div>
    </div></footer>
  </body></html>;
}
