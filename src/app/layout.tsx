import type { Metadata } from "next";
import { type ReactNode } from "react";
import "@fontsource-variable/nunito/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./school.css";
import "pannellum/build/pannellum.css";
import "./cinema.css";
import "./red.css";
import "./videos.css";
import { SchoolBackdrop } from "@/components/school-backdrop";

export const metadata: Metadata = {
  title: {
    default: "King's Park Nursery and Primary School | Ennore, Chennai",
    template: "%s | King's Park School",
  },
  description:
    "Nurturing young minds with quality education, dedicated teaching and genuine care in Ennore, Chennai.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Writing extensions add attributes to both root elements before hydration.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ElementarySchool",
              name: "King's Park Nursery and Primary School",
              foundingDate: "2004",
              telephone: "+918270661421",
              email: "academykingspark@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "8th Street, Ulaganathapuram, Ennore",
                addressLocality: "Chennai",
                postalCode: "600057",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <SchoolBackdrop />
        {children}
      </body>
    </html>
  );
}
