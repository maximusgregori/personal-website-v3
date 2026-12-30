import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";

const Footer24 = () => (
  <footer id="contact" className="border-t pt-16 pb-10 md:pt-24">
    <BlurFade inView className="page-container">
      <h2 className="text-sm font-medium text-primary">Contact</h2>
      <p className="mt-3 text-xl">Email me or message me on LinkedIn.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <a href={`mailto:${EMAIL}`}>Email</a>
        </Button>
        <Button asChild variant="outline">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </Button>
      </div>
      <p className="mt-16 border-t pt-8 font-serif text-[clamp(3rem,16vw,12.5rem)] leading-none tracking-tight whitespace-nowrap md:mt-24">
        Max Gregori
      </p>
    </BlurFade>
  </footer>
);

export { Footer24 };
