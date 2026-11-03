
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import ExclusiveDeals from "@/components/home/ExclusiveDeals";
import BestSellers from "@/components/home/BestSellers";
import NewArrivals from "@/components/home/NewArrivals";
import SmartHomeCollection from "@/components/home/SmartHomeCollection";
import LifestyleCollection from "@/components/home/LifestyleCollection";
import RecommendedForYou from "@/components/home/RecommendedForYou";
import TrustService from "@/components/home/TrustService";
import NewsletterFooter from "@/components/home/NewsletterFooter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCategories />
      <ExclusiveDeals />
      <BestSellers />
      <NewArrivals />
      <SmartHomeCollection />
      <LifestyleCollection />
      <RecommendedForYou />
      <TrustService />
      <NewsletterFooter />
    </>
  );
}
