import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/PageHero";
import { Testimonials } from "@/components/blocks/Testimonials";
import { FaqSection } from "@/components/blocks/FaqSection";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Button } from "@/components/ui/Button";
import {
  Curriculum,
  Dates,
  Films,
  Pricing,
  Rooms,
  Schedule,
  Teachers,
  yttHeroActions,
} from "@/components/ytt/YttSections";
import { yttTestimonials } from "@/content/testimonials";
import { yttFaqs } from "@/content/faqs";
import { contact, links } from "@/content/site";

export const metadata: Metadata = {
  title: "225-Hour Yoga Teacher Training in Bali",
  description:
    "Yoga Alliance certified 200-hr yoga + 25-hr meditation teacher training in Ubud, Bali. All-inclusive from US$2,490, max 18 students, free lifetime re-attendance.",
};

export default function YttPage() {
  return (
    <>
      <PageHero
        image="/images/yoga-teacher-training-bali-5.jpg"
        title="Yoga & Meditation Teacher Training"
        pillars={["Transform Your Life", "Teach With Presence", "Be The Light"]}
        facts={[
          { value: "225", label: "Hours" },
          { value: "21–23", label: "Days" },
          { value: "$2,490", label: "From, all-in" },
        ]}
        actions={yttHeroActions}
      />
      <Dates />
      <Pricing />
      <Schedule />
      <Curriculum />
      <Teachers />
      <Rooms />
      <Films />
      <Testimonials items={yttTestimonials} image="/images/vinyasa-ytt.jpg" />
      <FaqSection items={yttFaqs} image="/images/yoga-teacher.jpg" />
      <CtaBand
        title="Begin Your Teaching Journey"
        text="Reserve your place with a US$500 deposit — or ask us anything first."
        image="/images/yogaretreats.jpg"
        actions={
          <>
            <Button href={links.register}>Register Now</Button>
            <Button href={contact.teacherWhatsappHref} variant="glass">
              Speak to a Teacher
            </Button>
          </>
        }
      />
    </>
  );
}
