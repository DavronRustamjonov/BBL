import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ResourcesSidebar } from "./ResourcesSidebar";
import { HelpCenterSection } from "./HelpCenterSection";
import { FAQSection } from "./FAQSection";
import { PolicySection } from "./PolicySection";
import { CommunitySection } from "./CommunitySection";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Search, Menu } from "lucide-react";
import { Button } from "./ui/button";

interface ResourcesPageProps {
  onNavigateHome?: () => void;
}

export function ResourcesPage({ onNavigateHome }: ResourcesPageProps) {
  const [activeSection, setActiveSection] = useState("help-center");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const sectionTitles: Record<string, string> = {
    "help-center": "Help Center",
    faq: "FAQ",
    "privacy-policy": "Privacy Policy",
    "terms-of-service": "Terms of Service",
    "cookie-policy": "Cookie Policy",
    community: "Community",
  };

  const renderSection = () => {
    switch (activeSection) {
      case "help-center":
        return <HelpCenterSection />;
      case "faq":
        return <FAQSection />;
      case "privacy-policy":
        return <PolicySection type="privacy" />;
      case "terms-of-service":
        return <PolicySection type="terms" />;
      case "cookie-policy":
        return <PolicySection type="cookie" />;
      case "community":
        return <CommunitySection />;
      default:
        return <HelpCenterSection />;
    }
  };

  const handleGetRecommendations = () => {
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onGetRecommendations={handleGetRecommendations} />

      <main className="py-8 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigateHome) onNavigateHome();
                  }}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Resources
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{sectionTitles[activeSection]}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="mb-4 text-foreground">Resources & Support</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Access help articles, FAQs, policies, and join our community to get
              the most out of Rizq AI.
            </p>
          </div>

          {/* Global Search Bar */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resources, articles, and topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
              />
            </div>
            <Button
              variant="outline"
              className="lg:hidden rounded-xl"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu className="w-4 h-4 mr-2" />
              Menu
            </Button>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block">
              <ResourcesSidebar
                activeSection={activeSection}
                onSectionChange={setActiveSection}
              />
            </div>

            {/* Sidebar - Mobile */}
            <ResourcesSidebar
              activeSection={activeSection}
              onSectionChange={setActiveSection}
              isMobile={true}
              isOpen={mobileSidebarOpen}
              onClose={() => setMobileSidebarOpen(false)}
            />

            {/* Content Area */}
            <div className="lg:col-span-3">
              <div className="animate-fadeIn">{renderSection()}</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
