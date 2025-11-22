import { useState } from "react";
import { Menu, X, Utensils } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../hooks/useLanguage";

interface HeaderProps {
  currentPage?: string;
  onNavigate?: (page: "home" | "about" | "howItWorks" | "recipes" | "recipesEnhanced" | "blog" | "contact" | "resources" | "profile" | "aiNutrition" | "addPlan" | "yourPlan" | "designSystem" | "login" | "signup" | "forgotPassword") => void;
  onGetRecommendations: () => void;
  onNavigateToResources?: () => void;
}

export function Header({ currentPage = "home", onNavigate, onGetRecommendations, onNavigateToResources }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { label: t.header.home, page: "home" as const },
    { label: t.header.about, page: "about" as const },
    { label: t.header.howItWorks, page: "howItWorks" as const },
    { label: t.header.recipes, page: "recipesEnhanced" as const },
    { label: t.header.blog, page: "blog" as const },
    { label: t.header.contact, page: "contact" as const },
    { label: t.header.yourPlan, page: "yourPlan" as const },
    { label: t.header.addPlan, page: "addPlan" as const },
    { label: t.header.resources, page: "resources" as const },
    { label: t.header.profile, page: "profile" as const },
    { label: t.header.aiNutrition, page: "aiNutrition" as const },
    { label: t.header.designSystem, page: "designSystem" as const },
  ];

  const handleNavClick = (page: typeof navItems[number]["page"]) => {
    if (onNavigate) {
      onNavigate(page);
    } else if (page === "resources" && onNavigateToResources) {
      onNavigateToResources();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo and Tagline */}
          <button 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 lg:gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="bg-gradient-to-br from-primary to-[#66BB6A] p-2 rounded-xl">
              <Utensils className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <h1 className="text-primary">{t.header.brandName}</h1>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.page)}
                className={`transition-colors ${
                  currentPage === item.page
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <Button onClick={onGetRecommendations} className="rounded-full">
              {t.header.getRecommendations}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card overflow-hidden"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.page)}
                  className={`py-2 text-left transition-colors ${
                    currentPage === item.page
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center justify-between py-2 border-t border-border mt-2 pt-4">
                <span className="text-sm text-muted-foreground">{t.header.theme}</span>
                <div className="flex items-center gap-2">
                  <LanguageSwitcher />
                  <ThemeSwitcher />
                </div>
              </div>
              <Button
                onClick={() => {
                  onGetRecommendations();
                  setMobileMenuOpen(false);
                }}
                className="w-full rounded-full"
              >
                {t.header.getRecommendations}
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}