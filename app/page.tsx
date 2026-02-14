import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import ContentSection from "@/components/ContentSection";
import RecommendedProducts from "@/components/RecommendedProducts";
import CollectionsSection from "@/components/CollectionsSection";
import Testimonials from "@/components/Testimonials";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <section>
        <div style={{ position: "relative" }}>
          <HeroSlider />
          <ContentSection />
        </div>

        <div>
          <RecommendedProducts />
        </div>

        <CollectionsSection />
        <Testimonials />
        <ServicesSection />
      </section>
      <Footer />
    </>
  );
}
