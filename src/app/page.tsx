import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import HoursAndLocation from "@/components/HoursAndLocation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";
import {
  getGalleryImages,
  getServices,
  getSiteSettings,
  getTeamMembers,
  getTestimonials,
} from "@/sanity/lib/fetch";

export default async function Home() {
  const [settings, services, team, testimonials, gallery] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getTeamMembers(),
    getTestimonials(),
    getGalleryImages(),
  ]);

  return (
    <>
      <Header settings={settings} />
      <main className="flex-1 pb-16 md:pb-0">
        <Hero settings={settings} />
        <Services services={services} />
        <Team team={team} />
        <Gallery images={gallery} />
        <Testimonials testimonials={testimonials} settings={settings} />
        <HoursAndLocation settings={settings} />
        <Contact settings={settings} />
      </main>
      <Footer settings={settings} />
      <StickyMobileCta settings={settings} />
    </>
  );
}
