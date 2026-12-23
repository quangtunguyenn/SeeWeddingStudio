import { getHomeContent } from "@/lib/content";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Hero } from "@/components/sections/Hero";
import { Welcome } from "@/components/sections/Welcome";
import { Services } from "@/components/sections/Services";
import { Concepts } from "@/components/sections/Concepts";
import { Statement } from "@/components/sections/Statement";
import { DressCollection } from "@/components/sections/DressCollection";
import { Process } from "@/components/sections/Process";
import { Moments } from "@/components/sections/Moments";
import { Faq } from "@/components/sections/Faq";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";

export default async function HomePage() {
  const content = await getHomeContent();

  return (
    <SmoothScroll>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Welcome />
        <Services services={content.services} audiences={content.audiences} />
        <Concepts concepts={content.concepts} />
        <Statement />
        <DressCollection dresses={content.dresses} />
        <Process steps={content.processSteps} />
        <Moments images={content.momentImages} />
        <Faq faqs={content.faqs} />
        <Booking services={content.services} concepts={content.concepts} dresses={content.dresses} />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </SmoothScroll>
  );
}
