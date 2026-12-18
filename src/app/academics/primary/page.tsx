import { film as footage } from "@/lib/films";
import { InnerPage } from "@/components/inner-page";
import Link from "next/link";
import { Film } from "@/components/motion";
export const metadata = {
  title: "Primary education",
  description:
    "Reading, writing and everyday mathematics give primary pupils the tools to explore the world around them.",
};
export default function Page() {
  return (
    <InnerPage
      title="Primary education"
      eyebrow="Classes I to V"
      intro={
        <p>
          Reading, writing and everyday mathematics give primary pupils the
          tools to explore the world around them.
        </p>
      }
    >
      <section className="container chapter duo">
        <Film {...footage("study")} />
        <div>
          <h2>Finding a voice</h2>
          <p>
            From reading aloud to explaining how they solved a sum, children
            practise putting their thoughts into words. Language activities,
            sport and performances give them more ways to share what they know.
          </p>
          <Link className="pill" href="/admissions">
            Ask about admission ↗
          </Link>
        </div>
      </section>
    </InnerPage>
  );
}
