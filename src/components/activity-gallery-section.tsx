import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { activityCategories, getAllActivityGalleries } from "@/lib/activity-galleries";

export function ActivityGalleryFallback() {
  return (
    <section className="section celebrations" aria-labelledby="celebrations-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">School Activities &amp; Celebrations</p>
            <h2 id="celebrations-title">ECA &amp; CCA Activities</h2>
          </div>
        </div>
        <div className="celebration-grid" aria-hidden="true">
          {activityCategories.map((category) => (
            <div className="celebration-card celebration-card-loading" key={category.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

export async function ActivityGallerySection() {
  const galleries = await getAllActivityGalleries();

  return (
    <section className="section celebrations" aria-labelledby="celebrations-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">School Activities &amp; Celebrations</p>
            <h2 id="celebrations-title">ECA &amp; CCA Activities</h2>
          </div>
          <p className="celebrations-intro">
            Special moments, shared together and remembered for years to come.
          </p>
        </div>

        <div className="celebration-grid">
          {galleries.map((gallery) => {
            const preview = gallery.photos[0];

            return (
              <Link
                className="celebration-card"
                href={`/activities/${gallery.slug}`}
                key={gallery.slug}
              >
                <div className="celebration-image">
                  {preview ? (
                    <Image
                      src={preview.src}
                      alt={`${gallery.title} at King’s Park`}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="celebration-empty" aria-label="Photos coming soon">
                      <ImageIcon size={32} strokeWidth={1.4} />
                      <span>Photos coming soon</span>
                    </div>
                  )}
                  <span className="celebration-count">
                    {gallery.photos.length > 0
                      ? `${gallery.photos.length} ${gallery.photos.length === 1 ? "photo" : "photos"}`
                      : "Gallery"}
                  </span>
                </div>
                <div className="celebration-card-copy">
                  <div>
                    <h3>{gallery.title}</h3>
                    <p>{gallery.description}</p>
                  </div>
                  <span className="celebration-arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
