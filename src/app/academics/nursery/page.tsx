import Image from "next/image";
import { AcademicHero } from "../academic-hero";
import { film as footage } from "@/lib/films";
import { InnerPage } from "@/components/inner-page";
import { AdmissionEnquiryForm } from "@/components/admission-enquiry-form";
import { Film } from "@/components/motion";
import styles from "../admission.module.css";

export const metadata = {
  title: "Nursery education",
  description:
    "Stories, songs and play help young children settle into school and make their first friends.",
};
export default function Page() {
  return (
    <InnerPage
      hero={<AcademicHero stage="nursery" description={metadata.description} />}
    >
      <section id="learning" className="container chapter duo">
        <Film {...footage("play")} />
        <div>
          <h2>Learning through play</h2>
          <p>
            Building a tower gives children a chance to count blocks, compare
            sizes and share. Picture books invite them to name what they see and
            tell a story of their own.
          </p>
          <p>
            Small routines help children feel at home. Putting away toys,
            choosing colours and joining a rhyme give them opportunities to make
            decisions and listen to one another.
          </p>
          <p>
            At home, try asking your child to count the steps to the door or
            find something that starts with a familiar sound.
          </p>
        </div>
      </section>
      <section
        className={`container chapter ${styles.admission}`}
        aria-label="Admission form"
      >
        <AdmissionEnquiryForm programme="Nursery" />
        <div className={styles.overview}>
          <Image
            src="/images/cca%20and%20eca%20ativities%20bg.jpeg"
            alt="Children playing with colourful shapes around a classroom table"
            width={736}
            height={1097}
            sizes="(max-width: 900px) 94vw, (max-width: 1240px) 46vw, 550px"
          />
          <h3>A Joyful Beginning to Learning</h3>
          <p>
            Every child deserves a happy beginning. At King&apos;s Park, we create
            a nurturing and playful environment where little learners explore,
            discover, build confidence and develop essential early learning skills.
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
