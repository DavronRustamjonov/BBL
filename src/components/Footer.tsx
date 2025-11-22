import { Utensils, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

interface FooterProps {
  onNavigate?: (page: "home" | "about" | "howItWorks" | "recipes" | "blog" | "contact" | "resources" | "designSystem" | "login" | "signup") => void;
  onNavigateToResources?: () => void;
}

export function Footer({ onNavigate, onNavigateToResources }: FooterProps = {}) {
  const quickLinks = [
    { label: "Home", page: "home" as const },
    { label: "About Us", page: "about" as const },
    { label: "How It Works", page: "howItWorks" as const },
    { label: "Recipes", page: "recipes" as const },
    { label: "Blog", page: "blog" as const },
    { label: "Contact", page: "contact" as const },
  ];

  const resourceLinks = [
    { label: "Design System", page: "designSystem" as const },
    { label: "Help Center", page: "resources" as const },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ];

  const accountLinks = [
    { label: "Sign In", page: "login" as const },
    { label: "Sign Up", page: "signup" as const },
  ];

  const handleNavClick = (page: "home" | "about" | "howItWorks" | "recipes" | "blog" | "contact" | "resources" | "designSystem" | "login" | "signup") => {
    if (onNavigate) {
      onNavigate(page);
    } else if (page === "resources" && onNavigateToResources) {
      onNavigateToResources();
    }
  };
  return (
    <footer className="bg-gradient-to-br from-muted to-background border-t border-border mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-primary to-[#66BB6A] p-2 rounded-xl">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-primary">Rizq AI</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Personalized meal recommendations powered by AI to help you achieve
              your health and wellness goals.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4">Resources</h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.page)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter for healthy recipes and nutrition tips.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 border border-border rounded-xl bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
              <Button className="rounded-xl">
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © 2025 Rizq AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleNavClick("resources")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy
            </button>
            <button
              onClick={() => handleNavClick("resources")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Terms
            </button>
            <button
              onClick={() => handleNavClick("resources")}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}