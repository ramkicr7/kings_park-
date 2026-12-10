
import type { Metadata } from "next";
import { InnerPage } from "@/components/inner-page";
import { TeacherCarousel } from "@/components/teacher-carousel";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about King's Park Nursery and Primary School, its founders, vision, mission and teachers.",
};

export default function Page() {
  return (
    <InnerPage title="Our Story" eyebrow="About King's Park">
      <section className="teachers-section">
        <div className="teachers-container">
          <p className="section-kicker">
            The People Behind Every Success
          </p>

          <h2>Meet Our Teachers</h2>

          <p className="teachers-intro">
            Dedicated educators who guide, encourage and inspire every child
            to learn and grow.
          </p>

          <TeacherCarousel />
        </div>
      </section>
    </InnerPage>
  );
}
