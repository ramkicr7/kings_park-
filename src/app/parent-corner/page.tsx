import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import Image from "next/image";
export const metadata = {
  title: "Parent corner",
  description:
    "Find school office hours, admission guidance and ways to stay connected with your child’s class.",
};
export default function Page() {
  return (
    <InnerPage
      cover="/film-posters/join.jpg"
      title="Parent corner"
      eyebrow="Family guide"
      intro={
        <p>
          Find school office hours, admission guidance and ways to stay
          connected with your child’s class.
        </p>
      }
    >
      <section className="container chapter duo">
        <div className="campus">
          <Image
            src="/images/school life/sl 5.jpeg"
            alt="Our classroom rules project"
            fill
            sizes="(max-width:800px) 95vw, 560px"
          />
        </div>
        <div>
          <h2>Planning the school week</h2>
          <p>
            For class timings, holidays or a meeting with your child’s teacher,
            call the office between 9 am and 4 pm, Monday to Saturday. For
            admission questions, share your child’s age and the class you’re
            considering.{" "}
          </p>
          <Link className="pill" href="tel:+918270661421">
            Call the office ↗
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
