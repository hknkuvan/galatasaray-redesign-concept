import TopUtilityBar from "@/components/TopUtilityBar";
import MainHeader from "@/components/MainHeader";
import HeroSlider from "@/components/HeroSlider";
import QuickAccessBar from "@/components/QuickAccessBar";
import MatchCenter from "@/components/MatchCenter";
import NewsSection from "@/components/NewsSection";
import CampaignSection from "@/components/CampaignSection";
import BranchesSection from "@/components/BranchesSection";
import GSTVSection from "@/components/GSTVSection";
import GSPlusSection from "@/components/GSPlusSection";
import GSStoreSection from "@/components/GSStoreSection";
import HeritageSection from "@/components/HeritageSection";
import SearchSection from "@/components/SearchSection";
import SponsorsSection from "@/components/SponsorsSection";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";

export default function HomePage() {
  return (
    <>
      {/* Skip to main content (accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[100] focus:bg-gs-gold focus:text-gs-black focus:px-4 focus:py-2 focus:font-bold focus:text-sm"
      >
        Ana içeriğe geç
      </a>

      {/* 1. Top Utility Bar */}
      <TopUtilityBar />

      {/* 2. Main Header (sticky) */}
      <MainHeader />

      {/* 3. Main content */}
      <main id="main-content">
        {/* 4. Cinematic Hero Slider */}
        <HeroSlider />

        {/* 5. Quick Access Gold Bar */}
        <QuickAccessBar />

        {/* 6. Match Center */}
        <MatchCenter />

        {/* 7. Latest News */}
        <NewsSection />

        {/* 8. Campaign / GSPara */}
        <CampaignSection />

        {/* 9. Sports Branches */}
        <BranchesSection />

        {/* 10. GSTV / Videolar */}
        <GSTVSection />

        {/* 11. GSPlus Premium */}
        <GSPlusSection />

        {/* 12. GSStore Preview */}
        <GSStoreSection />

        {/* 13. Heritage / Tarihçe */}
        <HeritageSection />

        {/* 14. News Search */}
        <SearchSection />

        {/* 15. Sponsors */}
        <SponsorsSection />
      </main>

      {/* 16. Footer */}
      <Footer />

      {/* 17. Mobile Bottom Navigation */}
      <MobileBottomNav />
    </>
  );
}
