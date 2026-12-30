import { Awards12 } from "@/components/awards12";
import { Experience2 } from "@/components/experience2";
import { Footer24 } from "@/components/footer24";
import { Hero665 } from "@/components/hero665";
import { Maps3 } from "@/components/maps3";
import { Navbar37 } from "@/components/navbar37";
import { Stats23 } from "@/components/stats23";
import { Testimonial4 } from "@/components/testimonial4";

export default function Home() {
  return (
    <>
      <Navbar37 />
      <main id="top">
        <Hero665 />
        <Stats23 />
        <Experience2 />
        <Testimonial4 />
        <Maps3 />
        <Awards12 />
      </main>
      <Footer24 />
    </>
  );
}
