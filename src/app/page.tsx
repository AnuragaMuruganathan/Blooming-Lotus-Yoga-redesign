import { Hero } from "@/components/home/Hero";
import { Glance } from "@/components/home/Glance";
import { Programs } from "@/components/home/Programs";
import { Welcome } from "@/components/home/Welcome";
import { Location } from "@/components/home/Location";
import { Film } from "@/components/home/Film";
import { Credentials } from "@/components/home/Credentials";
import { OnlineGiving } from "@/components/home/OnlineGiving";
import { Testimonials } from "@/components/blocks/Testimonials";
import { FaqSection } from "@/components/blocks/FaqSection";
import { CtaBand } from "@/components/blocks/CtaBand";
import { Button } from "@/components/ui/Button";
import { homeTestimonials } from "@/content/testimonials";
import { homeFaqs } from "@/content/faqs";
import { contact } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Glance />
      <Programs />
      <Welcome />
      <Location />
      <Testimonials items={homeTestimonials} />
      <Film />
      <Credentials />
      <OnlineGiving />
      <FaqSection items={homeFaqs} />
      <CtaBand
        title="Begin Your Journey"
        text="Reconnect within, deepen your practice and join a lifelong community."
        actions={
          <>
            <Button href="/yoga-teacher-training">Teacher Training</Button>
            <Button href="/yoga-retreats" variant="glass">
              Yoga Retreats
            </Button>
            <Button href={contact.whatsappHref} variant="glass">
              Message Us
            </Button>
          </>
        }
      />
    </>
  );
}
