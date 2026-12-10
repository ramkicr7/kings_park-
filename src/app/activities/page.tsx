import { Suspense } from "react";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { InnerPage } from "@/components/inner-page";
import { getAllActivitiesPhotos } from "@/lib/all-activities-gallery";

export default function Page() {
  return (
    <InnerPage title="Activities Gallery" eyebrow="Beyond Academics">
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
        <p className="activity-gallery-intro">
          Explore the many ways our students learn, move and express themselves.
        </p>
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
