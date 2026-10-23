import { LiteYouTube } from "@/components/ui/LiteYouTube";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Film() {
  return (
    <section id="film" className="bg-jungle text-ivory section-y">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.8fr_1.3fr] lg:gap-14">
        <Reveal>
          <h2 className="h2">Experience Oneness</h2>
          <p className="lead mt-4 max-w-[36ch] text-white/75">
            A journey into the essence of Blooming Lotus Yoga — the practice, the people, the place.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Button href="/yoga-teacher-training">Explore Your Path to Teaching</Button>
            <Button href="/yoga-retreats" variant="glass">
              Discover Your Next Retreat
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <LiteYouTube id="u7wAg0IAd3Y" title="Experience Oneness — A Journey Into the Essence of Blooming Lotus Yoga" />
        </Reveal>
      </div>
    </section>
  );
}
