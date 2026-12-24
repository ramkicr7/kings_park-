import { ActivityGallerySection } from "@/components/activity-gallery-section";
import { ArrowDown, Trophy } from "lucide-react";
import { PageHero, HeroVideo } from "@/components/hero";
import styles from "./activities.module.css";
import "./photos.css";
export const metadata = {
  title: "ECA & CCA in Ennore",
  description:
    "Explore karate, yoga, language lessons and school celebrations at King's Park in Chennai.",
};
import { Suspense } from "react";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import { InnerPage } from "@/components/inner-page";
import { getAllActivitiesPhotos } from "@/lib/all-activities-gallery";
import { VideoShowcase } from "@/components/videos/VideoShowcase";

export default function Page() {
  return (
    <InnerPage
      mainClassName={`beyond-academics-page ${styles.galleryPage}`}
      hero={
        <PageHero
          id="activities-title"
          label={
            <>
              <Trophy size={18} aria-hidden="true" />
              Beyond the classroom
            </>
          }
          title="ECA &"
          accent="CCA"
          media={<HeroVideo src="/vedios/eca%20and%20cca.mp4" poster="sport" />}
          intro={
            <p>
              From yoga on the lawn to silambam and stage performances, explore
              what children do at King’s Park.
            </p>
          }
          actions={
            <>
              <a className="pill" href="#celebrations-title">
                Celebrations <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#clubs">
                Clubs <ArrowDown size={17} aria-hidden="true" />
              </a>
            </>
          }
        />
      }
    >
      <Suspense fallback={null}>
        <ActivityGallerySection compact />
      </Suspense>
      <VideoShowcase
        category="activity"
        eyebrow="BEYOND ACADEMICS"
        title="Our activities in action"
        description="Watch our students develop confidence, creativity and teamwork through exciting school activities."
      />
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
    </InnerPage>
  );
}

async function AllActivitiesGalleryContent() {
  const photos = await getAllActivitiesPhotos();

  return (
    <section
      id="clubs"
      className="activity-gallery-section"
      aria-labelledby="clubs-title"
    >
      <div className="container">
        <div className={styles.clubsHeading}>
          <h2 className="album" id="clubs-title">
            Clubs and classes
          </h2>
        </div>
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
