"use client";

import Link from "next/link";
import { ChevronDown, Mail, MapPin, Menu, Phone, Clock, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about", menu: [{ label: "Our Story", href: "/about" }, { label: "Founders & Mission", href: "/about#vision" }] },
  { label: "Academics", href: "/academics", menu: [{ label: "Nursery Education", href: "/academics/nursery" }, { label: "Primary Education", href: "/academics/primary" }] },
  { label: "School Life", href: "/school-life", menu: [{ label: "Activities", href: "/activities" }, { label: "Gallery", href: "/gallery" }, { label: "News & Events", href: "/news" }] },
  { label: "Admissions", href: "/admissions" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-items">
            <span><MapPin size={14} /> 8th Street, Ennore</span>
            <a href="tel:+918270661421"><Phone size={14} /> +91 8270661421</a>
            <a href="mailto:kpsennore@gmail.com"><Mail size={14} /> kpsennore@gmail.com</a>
            <span className="topbar-hours"><Clock size={14} /> Mon-Sat, 9 AM-4 PM</span>
          </div>
          <span className="language">EN | தமிழ்</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="King's Park home">
            <div className="brand-seal" aria-hidden="true">
              <span className="crown">♛</span>
              <strong>KP</strong>
            </div>
            <div className="brand-copy">
              <strong>KING&apos;S PARK</strong>
              <span>NURSERY AND PRIMARY SCHOOL</span>
              <small>Est. 2004</small>
            </div>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <div className="nav-item" key={item.label}>
                <Link href={item.href}>{item.label}{item.menu && <ChevronDown size={13} />}</Link>
                {item.menu && (
                  <div className="dropdown">
                    {item.menu.map((sub) => <Link href={sub.href} key={sub.label}>{sub.label}</Link>)}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link className="header-cta" href="/admissions">Apply for Admission</Link>
          <button className="menu-button" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.menu ? (
                  <>
                    <button type="button" onClick={() => setMobileMenu(mobileMenu === item.label ? null : item.label)}>
                      {item.label}<ChevronDown size={16} />
                    </button>
                    {mobileMenu === item.label && <div className="mobile-submenu">{item.menu.map((sub) => <Link href={sub.href} key={sub.label} onClick={() => setOpen(false)}>{sub.label}</Link>)}</div>}
                  </>
                ) : <Link href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>}
              </div>
            ))}
            <Link className="mobile-cta" href="/admissions" onClick={() => setOpen(false)}>Apply for Admission</Link>
          </nav>
        )}
      </header>
    </>
  );
}
