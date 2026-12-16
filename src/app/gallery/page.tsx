import { Exhibit } from "@/components/exhibit";
import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import { Suspense } from "react";
import { ActivityGallerySection } from "@/components/activity-gallery-section";
export const metadata = {
  title: "Photo gallery",
  description:
    "Explore photographs of school celebrations, student projects and activities in Ennore.",
};
export default function Page() {
  return (
    <InnerPage
      title="Photo gallery"
      eyebrow="Inside King’s Park"
      intro={
        <p>
          Explore photographs of school celebrations, student projects and
          activities in Ennore.
        </p>
      }
    >
      <div className="container flex gap-4 flex-wrap pt-10">
        <Link className="pill" href="/school-life">
          School life
        </Link>
        <Link className="pill" href="/activities">
          ECA &amp; CCA
        </Link>
      </div>
      <Exhibit />
      <Suspense fallback={null}>
        <ActivityGallerySection />
      </Suspense>
    </InnerPage>
  );
}
