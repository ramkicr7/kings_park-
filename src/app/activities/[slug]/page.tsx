import { Suspense } from "react";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/inner-page";
import { ActivityPhotoGallery } from "@/components/activity-photo-gallery";
import {
  activityCategories,
  getActivityCategory,
  getActivityGallery,
} from "@/lib/activity-galleries";

export default function ActivityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div
          className="activity-gallery-loading"
          aria-label="Loading gallery"
        />
      }
    >
      <ActivityPageContent params={params} />
    </Suspense>
  );
}

async function ActivityPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getActivityCategory(slug);
  if (!category) notFound();

  const gallery = await getActivityGallery(category);

  return (
    <InnerPage
      title={gallery.title}
      cover={gallery.photos[0]?.src}
      eyebrow="School Activities & Celebrations"
    >
      <section className="activity-gallery-section">
        <div className="container">
          <p className="activity-gallery-intro">{gallery.description}</p>
          <ActivityPhotoGallery title={gallery.title} photos={gallery.photos} />
        </div>
      </section>
    </InnerPage>
  );
}

export function generateStaticParams() {
  return activityCategories.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = getActivityCategory((await params).slug);
  if (!item) notFound();
  return {
    title: item.title,
    description:
      item.description +
      " View the " +
      item.title +
      " photographs from King's Park, Ennore.",
  };
}
