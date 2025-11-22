import { useState, useEffect } from "react";
import { Menu, X, Utensils, Search, Globe } from "lucide-react";
import { Button } from "./ui/button";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { motion, AnimatePresence } from "motion/react";

interface FixedNavbarProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
  onGetRecommendations?: () => void;
}

export function FixedNavbar({ 
  currentPage = "home", 
  onNavigate, 
  onGetRecommendations 
}: FixedNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", page: "home" },
    { label: "Recipes", page: "recipes" },
    { label: "Your Plan", page: "yourPlan" },
    { label: "Add Plan", page: "addPlan" },
    { label: "AI Nutrition", page: "aiNutrition" },
  ];

  const handleNavClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Fixed Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
          scrolled 
            ? "h-14 lg:h-16 bg-white/96 dark:bg-card/80 shadow-lg" 
            : "h-16 lg:h-20 bg-white/96 dark:bg-card/80 shadow-sm"
        }`}
        style={{ 
          zIndex: 'var(--z-navbar)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)'
        }}
      >
        <div className="container mx-auto px-4 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick("home")}
              className={`flex items-center gap-2 lg:gap-3 hover:opacity-80 transition-all ${\n                scrolled ? "scale-90" : "scale-100"\n              }`}
            >
              <div className={`bg-gradient-to-br from-primary to-primary-hover rounded-xl transition-all ${\n                scrolled ? "p-1.5" : "p-2"\n              }`}>
                <Utensils className={`text-white transition-all ${\n                  scrolled ? "w-4 h-4 lg:w-5 lg:h-5" : "w-5 h-5 lg:w-6 lg:h-6"\n                }`} />
              </div>
              <h1 className={`text-primary transition-all ${\n                scrolled ? "text-lg lg:text-xl" : "text-xl lg:text-2xl"\n              }`}>
                Rizq AI
              </h1>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.page)}
                  className={`transition-colors text-sm ${
                    currentPage === item.page
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Icon */}
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* Language Switcher */}
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
              >
                <Globe className="w-5 h-5" />
              </Button>

              {/* Theme Switcher */}
              <ThemeSwitcher />

              {/* CTA Button */}
              <Button 
                onClick={onGetRecommendations}
                className={`rounded-full transition-all ${
                  scrolled ? "px-4 py-2 text-sm" : "px-6 py-2"
                }`}
              >
                Get Recommendations
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeSwitcher />
              <button
                className="p-2 text-foreground"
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
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 lg:hidden"
              style={{ zIndex: 'var(--z-navbar)' }}
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-card border-l border-border shadow-2xl lg:hidden overflow-y-auto"
              style={{ zIndex: 'calc(var(--z-navbar) + 1)' }}
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="text-primary">Menu</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-accent rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Menu Items */}
              <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.page)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      currentPage === item.page
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-accent"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Mobile Actions */}
              <div className="p-4 space-y-3 border-t border-border">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Search Recipes
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Language: English
                </Button>
                <Button
                  onClick={() => {
                    if (onGetRecommendations) onGetRecommendations();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full"
                >
                  Get Recommendations
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}