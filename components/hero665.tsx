import Image from "next/image";

import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";

const Hero665 = () => (
  <section className="pt-8 pb-16 md:py-20 lg:py-24">
    <BlurFade inView className="page-container">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_17rem] md:items-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-20">
        <div>
          <p className="text-[0.9375rem] leading-snug font-medium tracking-wide text-primary md:text-lg md:leading-snug [font-variant-caps:small-caps]">
            <span className="block">Founder and CEO, Protea</span>
            <span className="block">
              Director of Business Development, Integrity
            </span>
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.12] tracking-tight text-pretty lg:mt-6 lg:text-[3.5rem] lg:leading-[1.08]">
            {
              "I find a company's next source of revenue, build the business around it, and scale it with AI."
            }
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#experience">View experience</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </div>
        <figure className="w-full max-w-[480px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
            {/* A plain 4:5 crop at 86% 30% still shows the next panelist's arm.
                Zooming 1.2x about that same point takes him out of frame. */}
            <Image
              src="/images/max-panel.webp"
              alt="Max Gregori speaking on a conference panel"
              fill
              preload
              fetchPriority="high"
              className="origin-[86%_30%] scale-[1.2] object-cover object-[86%_30%]"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Speaking at the ASC Investment &amp; Operations Conference.
          </figcaption>
        </figure>
      </div>
    </BlurFade>
  </section>
);

export { Hero665 };
