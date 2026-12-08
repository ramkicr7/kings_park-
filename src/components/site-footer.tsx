import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">
            <div className="brand-seal footer-seal" aria-hidden="true"><span className="crown">♛</span><strong>KP</strong></div>
            <div><strong>KING&apos;S PARK</strong><span>NURSERY AND PRIMARY SCHOOL</span></div>
          </div>
          <p>Established in 2004, serving young learners through quality education, dedicated teaching and genuine care.</p>
        </div>
        <div><h3>Explore</h3><Link href="/about">About Us</Link><Link href="/academics">Academics</Link><Link href="/school-life">School Life</Link><Link href="/news">News & Events</Link></div>
        <div><h3>Information</h3><Link href="/admissions">Admissions</Link><Link href="/careers">Careers</Link><Link href="/parent-corner">Parent Corner</Link><Link href="/contact">Contact Us</Link></div>
        <div><h3>Visit Us</h3><p><MapPin size={16} /> 8th Street, Ulaganathapuram, Ennore, Chennai - 600057</p><a href="tel:+918270661421"><Phone size={16} /> +91 8270661421</a><a href="mailto:kpsennore@gmail.com"><Mail size={16} /> kpsennore@gmail.com</a><p>Monday to Saturday<br />9 AM to 4 PM</p></div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 King&apos;s Park Nursery and Primary School. All rights reserved.</span>
          <span>Designed &amp; Developed by The Ant Media</span>
        </div>
      </div>
    </footer>
  );
}
