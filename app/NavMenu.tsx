"use client";

import { useState } from "react";
import Link from "next/link";

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return <>
    <button
      className="nav-toggle"
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls="main-navigation"
      onClick={() => setOpen(!open)}
    >
      <span />
      <span />
      <span className="sr-only">Menu</span>
    </button>
    <nav id="main-navigation" className={`navlinks${open ? " is-open" : ""}`} aria-label="Main navigation">
      <Link href="/" onClick={closeMenu}>Home</Link>
      <Link href="/services" onClick={closeMenu}>Services &amp; Pricing</Link>
      <Link href="/projects" onClick={closeMenu}>Projects</Link>
      <Link href="/about" onClick={closeMenu}>About</Link>
      <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact Us</a>
    </nav>
  </>;
}
