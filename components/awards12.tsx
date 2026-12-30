import { BlurFade } from "@/components/ui/blur-fade";

const credentials = [
  {
    title: "Project Management Professional (PMP)",
    detail: "Project Management Institute, 2025",
  },
  {
    title: "Panelist, ASC Investment & Operations Conference",
    detail: "ASC News, 2025",
  },
  {
    title: "Co-founder, Icarus Labs",
    detail: "A marketing agency with 30+ clients",
  },
];

const Awards12 = () => (
  <section className="border-t py-16 md:py-24">
    <BlurFade inView className="page-container">
      <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
        Credentials
      </h2>
      <ul className="mt-6 divide-y border-y md:mt-10">
        {credentials.map(({ title, detail }) => (
          <li
            key={title}
            className="py-5 md:flex md:items-baseline md:justify-between md:gap-8 md:py-6"
          >
            <h3 className="font-serif text-xl leading-snug lg:text-2xl">
              {title}
            </h3>
            <p className="mt-1 text-muted-foreground md:mt-0 md:shrink-0 md:text-right">
              {detail}
            </p>
          </li>
        ))}
      </ul>
    </BlurFade>
  </section>
);

export { Awards12 };
