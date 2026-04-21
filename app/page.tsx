import { Header } from "@/components/electrician/header";
import { Hero } from "@/components/electrician/hero";
import { Services } from "@/components/electrician/services";
import { WhyChooseUs } from "@/components/electrician/why-choose-us";
import { Process } from "@/components/electrician/process";
import { Testimonials } from "@/components/electrician/testimonials";
import { ContactForm } from "@/components/electrician/contact-form";
import { ServiceAreas } from "@/components/electrician/service-areas";
import { Footer } from "@/components/electrician/footer";
import { StickyCTA } from "@/components/electrician/sticky-cta";

export default function ElectricianLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <section id="process">
          <Process />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <ContactForm />
        <ServiceAreas />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
