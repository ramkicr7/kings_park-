import { Exhibit } from "@/components/exhibit";
import { InnerPage } from "@/components/inner-page";
import { Suspense } from "react";
import { ActivityGallerySection } from "@/components/activity-gallery-section";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { getSchoolGalleryPhotos } from "@/lib/school-gallery-photos";
export const metadata = {
  title: "Photo gallery",
  description:
    "Explore photographs of school celebrations, student projects and activities in Ennore.",
};
export default function Page() {
  return (
    <InnerPage
      cover="/film-posters/art.jpg"
      title="Photo gallery"
      eyebrow="Inside King’s Park"
      intro={
        <p>
          Explore photographs of school celebrations, student projects and
          activities in Ennore.
        </p>
      }
    >
      <Exhibit />
      <Suspense
        fallback={
          <div
            className="activity-gallery-loading"
            aria-label="Loading school photo gallery"
          />
        }
      >
        <AllSchoolGalleryContent />
      </Suspense>
      <Suspense fallback={null}>
        <ActivityGallerySection />
      </Suspense>
    </InnerPage>
  );
}

async function AllSchoolGalleryContent() {
  const photos = await getSchoolGalleryPhotos();

  return (
    <section
      className="activity-gallery-section"
      aria-labelledby="all-school-photos"
    >
      <div className="container">
        <h2 className="album" id="all-school-photos">
          All school photographs
        </h2>
        <p className="activity-gallery-intro">
          Classroom learning, school events, celebrations and everyday moments
          at King&apos;s Park.
        </p>
        <ActivityPhotoGallery title="King&apos;s Park" photos={photos} />
      </div>
    </section>
  );
}
