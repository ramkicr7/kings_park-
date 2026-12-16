import { ActivityGallerySection } from "@/components/activity-gallery-section";
export const metadata = {
  title: "ECA & CCA in Ennore",
  description:
    "Explore karate, yoga, language lessons and school celebrations at King's Park in Chennai.",
};
import { Suspense } from "react";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { InnerPage } from "@/components/inner-page";
import { getAllActivitiesPhotos } from "@/lib/all-activities-gallery";

export default function Page() {
  return (
    <InnerPage
      title="ECA &amp; CCA"
      eyebrow="Beyond Academics"
      cover="/images/all activities/aa5.jpeg"
      mainClassName="beyond-academics-page"
      intro={
        <p>
          Our extracurricular and co-curricular activities give children time to
          practise yoga, learn languages and perform together.
        </p>
      }
    >
      <Suspense
        fallback={
          <div
            className="activity-gallery-loading"
            aria-label="Loading activities gallery"
          />
        }
      >
        <AllActivitiesGalleryContent />
      </Suspense>
      <Suspense fallback={null}>
        <ActivityGallerySection />
      </Suspense>
    </InnerPage>
  );
}

async function AllActivitiesGalleryContent() {
  const photos = await getAllActivitiesPhotos();

  return (
    <section className="activity-gallery-section">
      <div className="container">
        <h2 className="album">Clubs and classes</h2>
        <ActivityPhotoGallery
          title="All Activities"
          photos={photos}
          emptyMessage="Activity photographs are coming soon."
          folderPath="public/images/all activities/"
        />
      </div>
    </section>
  );
}
