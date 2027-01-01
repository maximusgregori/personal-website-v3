import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BlurFade } from "@/components/ui/blur-fade";
import { Safari } from "@/components/ui/safari";

const productScreen = {
  url: "proteahq.com",
  imageSrc: "/images/protea-product.webp",
  imageAlt: "Protea product screen showing a list of technology projects",
};

const ProductVisual = () => (
  <>
    {/* Phone: the top-left of the screenshot at 4:3, enlarged so its text reads. */}
    <Safari
      {...productScreen}
      width={360}
      screenHeight={268.5}
      imageClassName="h-auto w-[340%] max-w-none"
      className="md:hidden"
    />
    <Safari
      {...productScreen}
      width={800}
      screenHeight={500}
      imageClassName="h-full w-full object-cover object-top"
      className="max-md:hidden"
    />
  </>
);

const services = [
  { label: "Staffing", launched: false },
  { label: "AI Implementation", launched: true },
  { label: "On-site Support", launched: true },
  { label: "Managed IT", launched: true },
];

const ServicesVisual = () => (
  <>
    <ul className="flex flex-wrap gap-2">
      {services.map(({ label, launched }) => (
        <li
          key={label}
          className={
            launched
              ? "rounded-lg border border-primary bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground"
              : "rounded-lg border border-muted-foreground px-3 py-1.5 text-sm font-medium text-muted-foreground"
          }
        >
          {label}
        </li>
      ))}
    </ul>
    <p className="mt-3 text-sm text-muted-foreground">
      {"Integrity's four services. I launched the three in navy."}
    </p>
  </>
);

const entries = [
  {
    role: "Founder and CEO",
    company: "Protea",
    description: "Venture-backed software for healthcare technology delivery",
    headline: "Founded a venture-backed healthcare software company",
    detail:
      "I founded Protea to fix how healthcare organizations roll out technology, a process that takes six to twelve months and runs on disconnected tools. I built the first product demo, signed eight design partners, and raised an institutional pre-seed round from healthcare-focused venture capital. I then recruited a CTO with more than 25 years of experience and a US engineering team.",
    visual: <ProductVisual />,
  },
  {
    role: "Director of Business Development",
    company: "Integrity Healthcare IT Solutions",
    description: "Nationwide IT services for outpatient healthcare",
    headline: "Built a staffing firm into a full-service healthcare IT company",
    detail:
      "Integrity was founded in 2020 as an IT staffing firm for healthcare companies. I joined in 2023, identified where the business could grow, and launched three new service lines: AI implementation, on-site support, and managed IT. Integrity now sells four services nationwide, and revenue tripled in the lower millions. I also built the AI agents that run the company's client intake, scheduling, and invoicing.",
    visual: <ServicesVisual />,
  },
  {
    role: "US Market Entry Lead",
    company: "MediReport",
    description: "Leading European cardiovascular software company",
    headline:
      "Launched a leading European software company in the United States",
    detail:
      "MediReport is a leading cardiovascular software company in Europe that had no US presence. I led its US market entry, adapted the product for US healthcare standards, landed the first customer, and directed every implementation. MediReport now runs in 20+ outpatient cardiovascular centers across the US, on the rollout playbook I wrote.",
  },
  {
    role: "Technical Project Manager",
    company: "SCA Health",
    description: "UnitedHealth Group's surgery-center business",
    headline:
      "Directed enterprise IT for the second-largest surgery-center chain in the US",
    detail:
      "I directed more than 250 enterprise IT projects across SCA Health's network and led the rollout of a clinical software system at every one of its gastroenterology centers.",
  },
];

const Experience2 = () => (
  <section id="experience" className="py-16 md:py-24">
    <BlurFade inView className="page-container">
      <div className="grid gap-4 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <h2 className="h-fit font-serif text-3xl tracking-tight md:text-4xl lg:sticky lg:top-28">
          Experience
        </h2>
        <ul className="divide-y">
          {entries.map((entry) => (
            <li key={entry.company} className="py-9 last:pb-0 lg:py-14 lg:first:pt-1">
              <h3 className="text-lg font-semibold">{entry.role}</h3>
              <p className="mt-0.5 font-medium">{entry.company}</p>
              <p className="mt-0.5 text-muted-foreground">
                {entry.description}
              </p>
              <p className="mt-5 font-serif text-2xl leading-snug tracking-tight text-pretty md:text-3xl md:leading-snug">
                {entry.headline}
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground max-md:hidden">
                {entry.detail}
              </p>
              <Accordion type="single" collapsible className="mt-2 md:hidden">
                <AccordionItem value="details">
                  <AccordionTrigger>Details</AccordionTrigger>
                  <AccordionContent>{entry.detail}</AccordionContent>
                </AccordionItem>
              </Accordion>
              {entry.visual ? (
                <div className="mt-4 md:mt-8">{entry.visual}</div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </BlurFade>
  </section>
);

export { Experience2 };
