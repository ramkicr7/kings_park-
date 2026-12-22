export const metadata = {
  title: "School life in Ennore",
  description:
    "Visit the King's Park photo gallery of student art, classroom projects and Children's Day celebrations.",
};
import { Suspense } from "react";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { InnerPage } from "@/components/inner-page";
import { getSchoolLifePhotos } from "@/lib/school-life-gallery";

export default function Page() {
  return (
    <InnerPage
      title="School Life Gallery"
      eyebrow="Learning Beyond Classrooms"
      intro={<p>{metadata.description}</p>}
      cover="/images/school life/sl 7.jpeg"
    >
      <Suspense
        fallback={
          <div
            className="activity-gallery-loading"
            aria-label="Loading school life gallery"
          />
        }
      >
        <SchoolLifeGalleryContent />
      </Suspense>
    </InnerPage>
  );
}

async function SchoolLifeGalleryContent() {
  const photos = await getSchoolLifePhotos();

  return (
    <section className="activity-gallery-section school-life-gallery">
      <div className="container">
        <p className="activity-gallery-intro">
          A glimpse of the learning, celebrations and everyday moments that make
          our school community special.
        </p>
        <ActivityPhotoGallery
          title="School Life"
          photos={photos}
          emptyMessage="School life photographs are coming soon."
          folderPath="public/images/school-life/"
        />
      </div>
    </section>
  );
}
