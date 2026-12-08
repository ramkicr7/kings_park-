import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";
export const metadata: Metadata = { title: "Academics" };
export default function Page() { return <InnerPage title="Academic Programmes" eyebrow="Learn With Purpose" />; }
