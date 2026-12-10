
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Manrope,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Sans_Tamil,
} from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const tamil = Noto_Sans_Tamil({
  variable: "--font-tamil",
  subsets: ["tamil"],
});

export const metadata: Metadata = {
  title: {
    default: "King's Park Nursery and Primary School | Ennore, Chennai",
    template: "%s | King's Park School",
  },
  description:
    "Nurturing young minds with quality education, dedicated teaching and genuine care in Ennore, Chennai.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} ${tamil.variable} h-full antialiased`}
    >
      <body
        className={`${manrope.variable} min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
