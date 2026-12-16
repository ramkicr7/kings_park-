import { InnerPage } from "@/components/inner-page";
import { Programmes } from "@/components/programmes";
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
      <Programmes />
    </InnerPage>
  );
}
