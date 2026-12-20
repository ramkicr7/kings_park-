import { ActivityGallerySection } from "@/components/activity-gallery-section";
import { PhotoMotion } from "./photo-motion";
import { ArrowDown, Trophy } from "lucide-react";
import hero from "../academics/hero.module.css";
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

export default function Page() {
  return (
    <InnerPage
      mainClassName="beyond-academics-page"
      hero={
        <section
          className={`${hero.hero} ${styles.activities}`}
          aria-labelledby="activities-title"
        >
          <video
            className="eca-cca-hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source src="/vedios/eca%20and%20cca.mp4" type="video/mp4" />
          </video>
          <div className={hero.copy}>
            <p className={hero.label}>
              <Trophy size={20} aria-hidden="true" />
              Beyond the classroom
            </p>
            <h1 id="activities-title">
              ECA <em>&amp;</em> CCA
            </h1>
            <p className={hero.description}>
              From yoga on the lawn to silambam and stage performances, explore
              what children do at King’s Park.
            </p>
            <div className={hero.actions}>
              <a href="#clubs">
                Clubs and classes <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#celebrations-title">
                School celebrations <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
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
        <ActivityGallerySection compact />
      </Suspense>
    </InnerPage>
  );
}

async function AllActivitiesGalleryContent() {
  const photos = await getAllActivitiesPhotos();

  return (
    <section id="clubs" className="activity-gallery-section">
      <div className="container">
        <h2 className="album">Clubs and classes</h2>
        <PhotoMotion />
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
