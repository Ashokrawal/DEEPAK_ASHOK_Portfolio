import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import MissionBanner from "@/components/MissionBanner";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import { ContactForm, ConnectSection } from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pb-4">
        <div className="bg-white rounded-[32px] p-8 md:p-14 shadow-sm mb-4">
          <Hero />
          <MissionBanner />
          <Services />
          <Projects />
          <Experience />
          <ContactForm />
          <ConnectSection />
        </div>
      </main>
      <div className="max-w-5xl mx-auto px-4">
        <Footer />
      </div>
    </>
  );
}
