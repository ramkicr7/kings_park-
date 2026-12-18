import { InstagramIcon, instagramUrl } from "./instagram";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <Image
              className="footer-logo"
              src="/kings-park-logo.jpeg"
              alt=""
              width={62}
              height={62}
            />
            <div>
              <strong>KING&apos;S PARK</strong>
              <span>NURSERY AND PRIMARY SCHOOL</span>
            </div>
          </div>
          <p>
            Established in 2004, serving young learners through quality
            education, dedicated teaching and genuine care.
          </p>
          <div className="socials">
            <a href={instagramUrl} aria-label="King’s Park on Instagram">
              <InstagramIcon size={23} />
            </a>
            <a
              href="https://www.facebook.com/search/pages/?q=Kings%20Park%20Nursery%20Primary%20School%20Ennore"
              aria-label="Find King’s Park on Facebook"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M14 22V13h3l.5-3.5H14V7.2c0-1 .3-1.7 1.8-1.7H18V2.3C17.5 2.2 16.3 2 15 2c-3.1 0-5 1.9-5 5.2v2.3H7V13h3v9z" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/about">About Us</Link>
          <Link href="/academics">Academics</Link>
          <Link href="/activities">ECA &amp; CCA</Link>
          <Link href="/school-life">School Life</Link>
          <Link href="/gallery">Photo Gallery</Link>
        </div>
        <div>
          <h3>Information</h3>
          <Link href="/admissions">Admissions</Link>

          <Link href="/parent-corner">Parent Corner</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div>
          <h3>Visit Us</h3>
          <p>
            <MapPin size={16} /> 8th Street, Ulaganathapuram, Ennore, Chennai -
            600057
          </p>
          <a href="tel:+918270661421">
            <Phone size={16} /> +91 8270661421
          </a>
          <a aria-label="Email the school" href="mailto:kpsennore@gmail.com">
            <Mail size={16} /> <span>kpsennore@gmail.com</span>
          </a>
          <p>
            Monday to Saturday
            <br />9 AM to 4 PM
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © 2026 King&apos;s Park Nursery and Primary School. All rights
            reserved.
          </span>
          <span>Designed &amp; Developed by The Ant Media</span>
        </div>
      </div>
    </footer>
  );
}
