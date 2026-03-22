import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { useScrollRevealAll } from "@/hooks/useScrollReveal";
import SideNav from "@/components/SideNav";
import HeroSection from "@/components/sections/HeroSection";
import OrganizationGoalSection from "@/components/sections/OrganizationGoalSection";
import DefinitionSection from "@/components/sections/DefinitionSection";
import OrganizationFunctionsSection from "@/components/sections/OrganizationFunctionsSection";
import ThreeLayersSection from "@/components/sections/ThreeLayersSection";
import SixModulesSection from "@/components/sections/SixModulesSection";
import LinkageSection from "@/components/sections/LinkageSection";
import ResultsSection from "@/components/sections/ResultsSection";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-8 right-8 z-50 w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="回到顶部"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}

export default function Home() {
  useScrollRevealAll();

  return (
    <div className="min-h-screen bg-background">
      <SideNav />
      <ScrollToTop />
      <main>
        <HeroSection />
        <OrganizationGoalSection />
        <DefinitionSection />
        <OrganizationFunctionsSection />
        <ThreeLayersSection />
        <SixModulesSection />
        <LinkageSection />
        <ResultsSection />

        {/* Footer */}
        <footer className="py-8 bg-muted/30 border-t border-border">
          <div className="container mx-auto text-center">
            <p className="text-xs text-muted-foreground/50">
              组织全景图 — 企业组织认知框架 · 适用于内部培训与管理共识建立
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
