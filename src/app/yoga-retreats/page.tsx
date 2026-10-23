import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/PageHero";
import { Testimonials } from "@/components/blocks/Testimonials";
import { FaqSection } from "@/components/blocks/FaqSection";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Button } from "@/components/ui/Button";
import { CompareRetreats, Nearby, Villas, Workshops } from "@/components/retreats/RetreatSections";
import { retreatTestimonials } from "@/content/testimonials";
import { retreatFaqs } from "@/content/faqs";
import { contact, links } from "@/content/site";

export const metadata: Metadata = {
  title: "Bali Yoga Retreats in Ubud",
  description:
    "All-inclusive 4 & 7 day yoga retreats in Ubud, Bali from US$350. Beginner-friendly, max 16 guests, riverside jungle villas.",
};

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        image="/images/yoga-retreat-in-bali.jpg"
        title="Bali Yoga Retreats in Ubud"
        pillars={["Asana", "Breathwork", "Meditation"]}
        facts={[
          { value: "4 & 7", label: "Days" },
          { value: "16", label: "Guests max" },
          { value: "$350", label: "From, all-in" },
        ]}
        actions={
          <>
            <Button href="#retreats">Find Your Retreat</Button>
            <Button href={contact.whatsappHref} variant="glass">
              Message Us
            </Button>
          </>
        }
      />
      <CompareRetreats />
      <Workshops />
      <Nearby />
      <Villas />
      <Testimonials items={retreatTestimonials} image="/images/training-beginners.jpg" />
      <FaqSection items={retreatFaqs} />
      <CtaBand
        title="Your Retreat Awaits"
        text="4-day retreats start every Sunday & Wednesday. 7-day retreats every Sunday."
        image="/images/yoga-resort-ubud.jpg"
        actions={
          <>
            <Button href={links.retreatBook}>Book Now</Button>
            <Button href={contact.messengerHref} variant="glass">
              Messenger
            </Button>
          </>
        }
      />
    </>
  );
}
