"use client";

import { InstagramIcon, instagramUrl } from "./instagram";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";

import { useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    menu: [
      { label: "Nursery Education", href: "/academics/nursery" },
      { label: "Primary Education", href: "/academics/primary" },
    ],
  },
  { label: "ECA & CCA", href: "/activities" },
  { label: "Admissions", href: "/admissions" },

  { label: "Contact Us", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  const currentValue = (href: string) =>
    pathname === href ? "page" : isActive(href) ? "location" : undefined;

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-items">
            <span>
              <MapPin size={14} /> 8th Street, Ennore
            </span>
            <a href="tel:+918270661421">
              <Phone size={14} /> +91 8270661421
            </a>
            <a aria-label="Email the school" href="mailto:academykingspark@gmail.com">
              <Mail size={14} /> <span>academykingspark@gmail.com</span>
            </a>
            <span className="topbar-hours">
              <Clock size={14} /> Mon-Sat, 9 AM-4 PM
            </span>
            <a
              className="topbar-instagram"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow King's Park Academy on Instagram"
            >
              <InstagramIcon size={19} />
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="King's Park home">
            <Image
              className="brand-logo"
              src="/images/King%E2%80%99s%20Park%20Gold%20Crest%20Logo.png"
              alt=""
              width={72}
              height={72}
              priority
            />
            <div className="brand-copy">
              <strong>KING&apos;S PARK</strong>
              <span>NURSERY AND PRIMARY SCHOOL</span>
            </div>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <div
                className="nav-item"
                key={item.label}
                data-active={isActive(item.href) || undefined}
              >
                <Link href={item.href} aria-current={currentValue(item.href)}>
                  {item.label}
                  {item.menu && <ChevronDown size={13} />}
                </Link>
                {item.menu && (
                  <div className="dropdown">
                    {item.menu.map((sub) => (
                      <Link
                        href={sub.href}
                        key={sub.label}
                        aria-current={pathname === sub.href ? "page" : undefined}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <Link className="header-cta" href="/admissions">
            Enquire now <ArrowUpRight size={17} />
          </Link>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.menu ? (
                  <>
                    <button
                      type="button"
                      aria-current={currentValue(item.href)}
                      onClick={() =>
                        setMobileMenu(
                          mobileMenu === item.label ? null : item.label,
                        )
                      }
                    >
                      {item.label}
                      <ChevronDown size={16} />
                    </button>
                    {mobileMenu === item.label && (
                      <div className="mobile-submenu">
                        {item.menu.map((sub) => (
                          <Link
                            href={sub.href}
                            key={sub.label}
                            aria-current={pathname === sub.href ? "page" : undefined}
                            onClick={() => setOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={currentValue(item.href)}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              className="mobile-cta"
              href="/admissions"
              onClick={() => setOpen(false)}
            >
              Apply for Admission
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
