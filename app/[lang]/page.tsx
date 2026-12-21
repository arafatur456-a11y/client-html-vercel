import { HomeProvider } from "@/components/HomeContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import Stats from "@/components/Stats";
import ProjectMap from "@/components/ProjectMap";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import AppPromo from "@/components/AppPromo";
import Testimonials from "@/components/Testimonials";
import Articles from "@/components/Articles";
import LeadBanner from "@/components/LeadBanner";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { Lang } from "@/lib/data";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <HomeProvider lang={lang}>
      <Navbar />
      <main id="top">
        <Hero />
        <SearchBar />
        <Stats />
        <ProjectMap />
        <About />
        <Projects />
        <Process />
        <AppPromo />
        <Testimonials />
        <Articles />
        <LeadBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </HomeProvider>
  );
}
