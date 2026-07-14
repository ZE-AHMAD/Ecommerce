import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedCollection from "@/components/sections/FeaturedCollection";
import ProductShowcase from "@/components/sections/ProductShowcase";
import Story from "@/components/sections/Story";
import BestSeller from "@/components/sections/BestSeller";
import EditorialCampaign from "@/components/sections/EditorialCampaign";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
    <div className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <FeaturedCollection />
      <ProductShowcase/>
      <Story/>
      <BestSeller/>
        <EditorialCampaign />
        <Footer/>
    </div>
    </>
  );
}










