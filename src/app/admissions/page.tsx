import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";
export const metadata: Metadata = { title: "Admissions", description: "Begin your child's learning journey at King's Park Nursery and Primary School in Ennore." };
export default function Page() { return <InnerPage title="Begin Your Child's Learning Journey" eyebrow="Admissions" />; }
