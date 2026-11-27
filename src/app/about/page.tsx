import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { PhotoSlot } from "@/components/PhotoSlot";
import { artistPortrait, studioPortrait, studioShots, timeline } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ogunnaike Azeezat (Azeezat Arts) is a Nigerian painter exploring identity, beauty and emotion through figurative work and portraiture. Biography and practice.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About the artist"
        title="Painting identity, beauty and emotion."
        size="medium"
      />

      <section className="shell py-[clamp(60px,8vw,120px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] items-start gap-[clamp(34px,5vw,90px)]">
          <Reveal className="flex flex-col gap-3.5">
            <PhotoSlot
              {...studioPortrait}
              label="Azeezat in the studio"
              sizes="(max-width: 1000px) 100vw, 46vw"
            />
            <PhotoSlot
              {...artistPortrait}
              label="At the easel"
              sizes="(max-width: 1000px) 100vw, 46vw"
            />
          </Reveal>

          <Reveal delay={0.12}>
            <p className="m-0 font-display text-[clamp(20px,2.2vw,29px)] leading-[1.45]">
              Ogunnaike Azeezat, professionally known as Azeezat Arts, is a
              Nigerian visual artist born on 12 March 2006 in Ijebu-Ode, Ogun
              State.
            </p>
            <p className="mt-7 text-[15px] font-light leading-[1.9] text-ink-soft">
              Her artistic journey is driven by a passion for visual expression
              and an interest in exploring the relationship between art,
              identity, culture and human experience.
            </p>
            <p className="mt-5 text-[15px] font-light leading-[1.9] text-ink-soft">
              She studied at Tai Solarin Federal University of Education
              (TASUED) from 2022 to 2026, earning a Bachelor&rsquo;s degree in
              Education, specialising in Creative Arts. Her academic background,
              combined with independent artistic exploration and engagement with
              fellow artists, has shaped her creative practice and understanding
              of visual art.
            </p>
            <p className="mt-5 text-[15px] font-light leading-[1.9] text-ink-soft">
              Working primarily in painting, Azeezat explores figurative
              representation, portraiture, colour, form and composition. Her
              practice is particularly concerned with the representation of
              human identity, beauty, emotion and everyday experience. She is
              drawn to the expressive possibilities of the human figure,
              especially the richness and complexity of dark skin tones, which
              she explores through colour relationships, tonal variation and
              visual interpretation.
            </p>
            <p className="mt-5 text-[15px] font-light leading-[1.9] text-ink-soft">
              Her work seeks to communicate beyond physical appearance, inviting
              viewers to engage with the emotional and cultural dimensions of
              the people she portrays. Through her paintings, she aims to create
              meaningful visual experiences that celebrate individuality, invite
              reflection and foster a deeper appreciation of human expression.
            </p>
            <p className="mt-5 text-[15px] font-light leading-[1.9] text-ink-soft">
              Selected works include <em>Sienna</em>, <em>Serenity</em>,{" "}
              <em>Companion</em> and <em>Beauty in Black</em>, among others,
              reflecting her evolving interests and continued exploration of
              painting as a means of storytelling and expression.
            </p>

            <div className="mt-11 border-t border-line pt-7">
              <span className="eyebrow text-accent">Philosophy</span>
              <p className="mt-4 font-display text-[clamp(19px,2vw,26px)] italic leading-[1.5]">
                “I am not painting what a place looked like. I am painting what it
                was like to be there and then to leave.”
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="band py-[clamp(60px,8vw,120px)]">
        <div className="shell grid grid-cols-2 gap-3.5 md:grid-cols-4">
          {studioShots.map((shot, i) => (
            <Reveal key={shot.label} delay={i * 0.08}>
              <PhotoSlot {...shot} sizes="(max-width: 700px) 50vw, 24vw" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-[clamp(70px,9vw,140px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[clamp(30px,4vw,80px)]">
          <div>
            <h2 className="m-0 font-display text-[clamp(28px,3.4vw,48px)] tracking-[-0.01em]">
              Exhibitions
              <br />
              &amp; journey
            </h2>
            <p className="mt-5 max-w-[26em] text-[14px] font-light leading-[1.8] text-muted">
              Selected solo and group presentations, residencies and awards.
            </p>
          </div>

          <ol className="m-0 list-none p-0">
            {timeline.map((entry, i) => (
              <Reveal as="li" key={`${entry.year}-${entry.title}`} delay={i * 0.05}>
                <div className="grid grid-cols-[72px_1fr] gap-6 border-b border-line py-7 sm:grid-cols-[88px_1fr]">
                  <span className="font-mono text-[12px] text-accent">
                    {entry.year}
                  </span>
                  <div>
                    <h3 className="m-0 font-display text-[clamp(18px,1.8vw,24px)] leading-tight">
                      {entry.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] tracking-[0.04em] text-muted">
                      {entry.place}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
