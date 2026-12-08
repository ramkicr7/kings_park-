import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";

export const metadata: Metadata = { title: "About Us", description: "Learn about King's Park Nursery and Primary School, its founders, vision and mission." };
export default function Page() { return <InnerPage title="Our Story" eyebrow="About King's Park" />; }
