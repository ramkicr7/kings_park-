import Image from "next/image";
import { InnerPage } from "@/components/inner-page";
import { Programmes } from "@/components/programmes";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { Film } from "@/components/motion";
export const metadata = {
  title: "Academic programmes",
  description:
    "Explore play-based nursery learning and primary education at King’s Park in Ennore, Chennai.",
};
export default function Page() {
  return (
    <InnerPage
      title="Academic programmes"
      eyebrow="Nursery to Class V"
      intro={
        <p>
          Explore play-based nursery learning and primary education at King’s
          Park in Ennore, Chennai.
        </p>
      }
    >
      <Programmes academic />
      <section className="dress">
        <div className="container chapter">
          <p className="tag">Creative expression</p>
          <h2>Fancy dress at King&apos;s Park</h2>
          <p>
            Choosing a character and speaking in front of friends gives children
            a playful way to practise new words.
          </p>
          <div className="costumes">
            {[1, 2, 3].map((n) => (
              <Image
                key={n}
                src={`/images/activities/fancy dress/fancy dress ${n}.jpeg`}
                alt={`King’s Park fancy dress performance ${n}`}
                width={420}
                height={420}
              />
            ))}
          </div>
        </div>
      </section>
      <section
        className="admission-enquiry-section academics-admission"
        aria-label="Admission enquiry"
      >
        <div className="container">
          <div className="academics-admission-layout">
            <div className="academics-admission-video">
              <Film src="/courtyard.mp4" poster="/film-posters/school.jpg" />
            </div>
            <div className="academics-admission-form">
              <AdmissionEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
