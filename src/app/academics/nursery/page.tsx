import { film as footage } from "@/lib/films";
import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import { Film } from "@/components/motion";
export const metadata = {
  title: "Nursery education",
  description:
    "Stories, songs and play help young children settle into school and make their first friends.",
};
export default function Page() {
  return (
    <InnerPage
      title="Nursery education"
      eyebrow="First steps"
      intro={
        <p>
          Stories, songs and play help young children settle into school and
          make their first friends.
        </p>
      }
    >
      <section className="container chapter duo">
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
          <Link className="pill" href="/admissions">
            Ask about admission ↗
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
