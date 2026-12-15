import { Suspense } from "react";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { InnerPage } from "@/components/inner-page";
import { getAllActivitiesPhotos } from "@/lib/all-activities-gallery";

export default function Page() {
  return (
    <InnerPage
      title="ECA &amp; CCA"
      eyebrow="Beyond Academics"
      mainClassName="beyond-academics-page"
      intro={
        <p className="beyond-academics-intro">
          Our extracurricular and co-curricular activities give children time to practise yoga, learn languages and perform together.
        </p>
      }
    >
      <Suspense fallback={<div className="activity-gallery-loading" aria-label="Loading activities gallery" />}>
        <AllActivitiesGalleryContent />
      </Suspense>
    </InnerPage>
  );
}

async function AllActivitiesGalleryContent() {
  const photos = await getAllActivitiesPhotos();

  return (
    <section className="activity-gallery-section">
      <div className="container">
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
