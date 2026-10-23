import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/PageHero";
import { Testimonials } from "@/components/blocks/Testimonials";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Button } from "@/components/ui/Button";
import { Commitment, Formats, Practices } from "@/components/meditation/MeditationSections";
import { meditationTestimonials } from "@/content/testimonials";
import { contact, links } from "@/content/site";

export const metadata: Metadata = {
  title: "Meditation Retreats in Ubud, Bali",
  description:
    "7-day Learn to Meditate retreats and advanced silent retreats in Ubud, Bali. Teachings offered freely — food and accommodation only.",
};

export default function MeditationPage() {
  return (
    <>
      <PageHero
        image="/images/meditation-retreat-bali.jpg"
        title="Meditation Retreats in Ubud"
        pillars={["Master Your Body & Mind", "Expand Your Awareness", "Develop Greater Insight"]}
        facts={[
          { value: "7", label: "Days" },
          { value: "5", label: "Days silence" },
          { value: "Free", label: "Teachings" },
        ]}
        actions={
          <>
            <Button href="#formats">Explore Retreats</Button>
            <Button href={links.meditationApply} variant="glass">
              Apply Now
            </Button>
          </>
        }
      />
      <Formats />
      <Practices />
      <Commitment />
      <Testimonials items={meditationTestimonials} image="/images/yoga-meditation-training.jpg" />
      <CtaBand
        title="Dive Deeper Into Meditation"
        text="Quiet the mind, heal emotions and unlock your highest potential."
        image="/images/lighting-the-lamp.jpg"
        actions={
          <>
            <Button href={links.meditationApply}>Apply Now</Button>
            <Button href={contact.whatsappHref} variant="glass">
              Message Us
            </Button>
          </>
        }
      />
    </>
  );
}
