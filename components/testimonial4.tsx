"use client";

import { useEffect, useState } from "react";
import { cn } from "cn";

import { BlurFade } from "@/components/ui/blur-fade";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const featured = {
  quote: "Max doesn't just identify opportunities, but creates them.",
  name: "Dale Calvin",
  title: "Chief Executive Officer, Integrity Healthcare IT Solutions",
};

const supporting = [
  {
    quote:
      "Able to understand and navigate complex deals with little outside input.",
    name: "Euan Rellie",
    title: "Managing Partner, BDA Partners",
  },
  {
    quote:
      "His positive impact to our company's product roadmap and client engagement procedures are still being felt today.",
    name: "Terry Guo",
    title: "President and Chief Product Officer, LotusFlare",
  },
  {
    quote:
      "Built solid relationships with US clients through clear communication, patience and calm.",
    name: "Frederic Darguesse",
    title: "General Manager, MediReport",
  },
];

const Testimonial4 = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  const goTo = (index: number) =>
    api?.scrollTo(
      index,
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

  return (
    <section id="references" className="border-t py-16 md:py-24">
      <BlurFade inView className="page-container">
        <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
          References
        </h2>
        <figure className="mt-8 md:mt-12">
          <blockquote className="max-w-4xl font-serif text-4xl leading-tight tracking-tight text-pretty md:text-5xl md:leading-tight">
            <q>{featured.quote}</q>
          </blockquote>
          <figcaption className="mt-6">
            <span className="block font-semibold">{featured.name}</span>
            <span className="block text-muted-foreground">
              {featured.title}
            </span>
          </figcaption>
        </figure>

        {/* Swipeable on phones; from 768px the same three sit in a row. */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            breakpoints: { "(min-width: 768px)": { active: false } },
          }}
          aria-label="More references"
          className="mt-12 -mr-5 md:mt-16 md:mr-0"
        >
          <CarouselContent className="md:ml-0 md:grid md:grid-cols-3 md:gap-8">
            {supporting.map((item) => (
              <CarouselItem
                key={item.name}
                className="basis-[86%] md:basis-auto md:pl-0"
              >
                <figure className="border-t pt-5">
                  <blockquote className="font-serif text-xl leading-snug text-pretty">
                    <q>{item.quote}</q>
                  </blockquote>
                  <figcaption className="mt-5">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-muted-foreground">
                      {item.title}
                    </span>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="mt-4 -ml-[18px] flex md:hidden">
          {supporting.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show reference ${index + 1} of ${supporting.length}`}
              aria-current={index === current}
              className="grid size-11 place-items-center"
            >
              <span
                className={cn(
                  "size-2 rounded-full border border-primary",
                  index === current && "bg-primary",
                )}
              />
            </button>
          ))}
        </div>
      </BlurFade>
    </section>
  );
};

export { Testimonial4 };
