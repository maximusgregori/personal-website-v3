import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";

const results: { value?: number; text: string; description: string }[] = [
  {
    value: 3,
    text: "x",
    description:
      "Built a healthcare IT staffing firm into a nationwide provider of end-to-end healthcare IT services, tripling revenue in the lower millions.",
  },
  {
    value: 20,
    text: "+",
    description:
      "Led the US market entry for a leading European medical software company, taking it from no US presence to 20+ outpatient cardiovascular centers.",
  },
  {
    text: "Pre-seed",
    description:
      "Founded a healthcare software company and raised an institutional pre-seed round from healthcare-focused venture capital.",
  },
  {
    value: 250,
    text: "+",
    description:
      "Directed 250+ enterprise IT projects for UnitedHealth Group's surgery-center business.",
  },
];

const Stats23 = () => (
  <section className="bg-primary py-16 text-primary-foreground md:py-24">
    <BlurFade inView className="page-container">
      <h2 className="text-sm font-medium">Leadership results</h2>
      <ul className="mt-6 divide-y divide-white/25 border-y border-white/25">
        {results.map(({ value, text, description }) => (
          <li
            key={description}
            className="grid gap-3 py-7 md:grid-cols-[17rem_minmax(0,1fr)] md:items-center md:gap-8 lg:grid-cols-[24rem_minmax(0,1fr)] lg:py-9"
          >
            <p className="font-serif text-6xl leading-none tracking-tight lg:text-7xl">
              {value === undefined ? (
                text
              ) : (
                <>
                  <span className="sr-only">{`${value}${text}`}</span>
                  <span aria-hidden>
                    <NumberTicker value={value} />
                    {text}
                  </span>
                </>
              )}
            </p>
            <p className="max-w-2xl text-lg leading-relaxed">{description}</p>
          </li>
        ))}
      </ul>
    </BlurFade>
  </section>
);

export { Stats23 };
