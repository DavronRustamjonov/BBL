import { useState } from "react";
import { AddPlanPage } from "./components/AddPlanPage";
import { YourPlanPage } from "./components/YourPlanPage";
import { DesignSystemPage } from "./components/DesignSystemPage";
import { LoginPage, SignupPage, ForgotPasswordPage } from "./components/AuthPages";
import { ThemeProvider } from "./components/ThemeProvider";
import { LanguageProvider } from "./contexts/LanguageContext";
import { PersonalizedMealResults } from "./components/PersonalizedMealResults";
import { Filter, Search } from "lucide-react";
import { Button } from "./components/ui/button";
import { Header } from "./components/Header";
import { FixedNavbar } from "./components/FixedNavbar";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { HowItWorksPage } from "./components/HowItWorksPage";
import { RecipesPage } from "./components/RecipesPage";
import { RecipePageEnhanced } from "./components/RecipePageEnhanced";
import { BlogPage } from "./components/BlogPage";
import { BlogDetailPage } from "./components/BlogDetailPage";
import { ContactPage } from "./components/ContactPage";
import { ResourcesPage } from "./components/ResourcesPage";
import { UserProfile } from "./components/UserProfile";
import { AINutritionPage } from "./components/AINutritionPage";
import { Footer } from "./components/Footer";
import { MultiStepForm } from "./components/MultiStepForm";
import { MealCard } from "./components/MealCard";
import { FilterSidebar } from "./components/FilterSidebar";
import { Toaster } from "./components/ui/sonner";

// Mock meal data
const mockMeals = [
  {
    id: "1",
    name: "Mediterranean Quinoa Bowl",
    image:
      "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWlub2ElMjBzYWxhZHxlbnwxfHx8fDE3NjMzNzMyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 420,
    prepTime: 25,
    vitamins: ["Vitamin C", "Protein", "Fiber", "Iron"],
    description:
      "A nutritious bowl packed with quinoa, fresh vegetables, and Mediterranean flavors.",
    tags: ["Vegetarian", "Gluten-Free", "Heart Healthy"],
  },
  {
    id: "2",
    name: "Grilled Salmon with Vegetables",
    image:
      "https://images.unsplash.com/photo-1633524792246-f25f5b0d66dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjM0NDc2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 380,
    prepTime: 30,
    vitamins: ["Omega-3", "Vitamin D", "Protein", "Vitamin B"],
    description:
      "Perfectly grilled salmon fillet served with roasted seasonal vegetables.",
    tags: ["High-Protein", "Omega-3 Rich", "Keto"],
  },
  {
    id: "3",
    name: "Berry Protein Smoothie Bowl",
    image:
      "https://images.unsplash.com/photo-1602234382521-610b2abf9029?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHN8ZW58MXx8fHwxNzYzNDAzMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 320,
    prepTime: 10,
    vitamins: ["Vitamin C", "Antioxidants", "Protein", "Fiber"],
    description:
      "A refreshing smoothie bowl topped with fresh berries and granola.",
    tags: ["Vegetarian", "Quick", "Post-Workout"],
  },
  {
    id: "4",
    name: "Grilled Chicken Salad",
    image:
      "https://images.unsplash.com/photo-1729719930735-facc270d42a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc2FsYWQlMjBoZWFsdGh5fGVufDF8fHx8MTc2MzQ2MzY3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 350,
    prepTime: 20,
    vitamins: ["Protein", "Vitamin A", "Vitamin C", "Fiber"],
    description:
      "Fresh mixed greens with grilled chicken breast and light vinaigrette.",
    tags: ["High-Protein", "Low-Carb", "Halal"],
  },
  {
    id: "5",
    name: "Berry Oatmeal Bowl",
    image:
      "https://images.unsplash.com/photo-1602682822546-09bc5623461e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYXRtZWFsJTIwYnJlYWtmYXN0JTIwYmVycmllc3xlbnwxfHx8fDE3NjM0NjM2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 280,
    prepTime: 15,
    vitamins: ["Fiber", "Iron", "Vitamin C", "Antioxidants"],
    description:
      "Warm oatmeal topped with fresh berries, nuts, and a drizzle of honey.",
    tags: ["Vegetarian", "Heart Healthy", "Energy Boost"],
  },
  {
    id: "6",
    name: "Vegetable Stir Fry",
    image:
      "https://images.unsplash.com/photo-1464500650248-1a4b45debb9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFibGUlMjBzdGlyJTIwZnJ5fGVufDF8fHx8MTc2MzM4ODA4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 220,
    prepTime: 20,
    vitamins: ["Vitamin A", "Vitamin C", "Fiber", "Iron"],
    description:
      "Colorful mix of crisp vegetables stir-fried with Asian-inspired sauce.",
    tags: ["Vegan", "Low-Calorie", "Quick"],
  },
  {
    id: "7",
    name: "Healthy Buddha Bowl",
    image:
      "https://images.unsplash.com/photo-1621156970483-cc0960ec7f0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMGJvd2x8ZW58MXx8fHwxNzYzNDYwODI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 450,
    prepTime: 30,
    vitamins: ["Protein", "Fiber", "Vitamin K", "Iron"],
    description:
      "A complete meal bowl with grains, protein, and fresh vegetables.",
    tags: ["Vegetarian", "Balanced", "Halal"],
  },
  {
    id: "8",
    name: "Avocado Toast Deluxe",
    image:
      "https://images.unsplash.com/photo-1551888645-5ec881101c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3QlMjBoZWFsdGh5fGVufDF8fHx8MTc2MzM4MjU3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 340,
    prepTime: 10,
    vitamins: ["Vitamin E", "Fiber", "Protein", "Omega-3"],
    description:
      "Whole grain toast topped with creamy avocado and poached eggs.",
    tags: ["Vegetarian", "Quick", "Brain Food"],
  },
];

const filterOptions = {
  goals: [
    "Weight Loss",
    "Weight Gain",
    "Muscle Building",
    "Energy Boost",
    "Heart Health",
    "Brain Function",
    "Skin Health",
  ],
  conditions: [
    "Diabetes",
    "Heart Disease",
    "High Blood Pressure",
    "Digestive Issues",
    "None",
  ],
  vitamins: [
    "Vitamin A",
    "Vitamin C",
    "Vitamin D",
    "Vitamin E",
    "Vitamin K",
    "Protein",
    "Fiber",
    "Omega-3",
    "Iron",
    "Calcium",
  ],
  prepTime: ["Any", "Under 15 min", "Under 30 min", "Under 60 min"],
  cuisines: [
    "Mediterranean",
    "Asian",
    "American",
    "Italian",
    "Mexican",
    "Middle Eastern",
  ],
  dietary: [
    "Vegetarian",
    "Vegan",
    "Halal",
    "Gluten-Free",
    "Dairy-Free",
    "Keto",
    "Low-Carb",
    "High-Protein",
  ],
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "about" | "howItWorks" | "recipes" | "recipesEnhanced" | "blog" | "blogDetail" | "contact" | "resources" | "profile" | "aiNutrition" | "addPlan" | "yourPlan" | "designSystem" | "login" | "signup" | "forgotPassword" | "mealResults">("home");
  const [showForm, setShowForm] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentBlogPostId, setCurrentBlogPostId] = useState("");
  const [activeFilters, setActiveFilters] = useState({
    goals: [] as string[],
    conditions: [] as string[],
    vitamins: [] as string[],
    prepTime: "Any",
    cuisines: [] as string[],
    dietary: [] as string[],
  });

  const handleGetRecommendations = () => {
    setCurrentPage("home");
    setShowForm(true);
    setTimeout(() => {
      document.getElementById("form-section")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const handleFormComplete = (data: any) => {
    console.log("Form data:", data);
    setShowResults(true);
    setTimeout(() => {
      document.getElementById("results-section")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const handleFilterChange = (category: string, value: string) => {
    setActiveFilters((prev) => {
      if (category === "prepTime") {
        return { ...prev, prepTime: value };
      }

      const currentArray = prev[category as keyof typeof prev] as string[];
      if (currentArray.includes(value)) {
        return {
          ...prev,
          [category]: currentArray.filter((item) => item !== value),
        };
      } else {
        return {
          ...prev,
          [category]: [...currentArray, value],
        };
      }
    });
  };

  const handleClearFilters = () => {
    setActiveFilters({
      goals: [],
      conditions: [],
      vitamins: [],
      prepTime: "Any",
      cuisines: [],
      dietary: [],
    });
  };

  const handleAddToPlan = (id: string) => {
    console.log("Added meal to plan:", id);
    // In a real app, this would add to a saved meal plan
  };

  // Page routing
  if (currentPage === "about") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <AboutPage onGetStarted={handleGetRecommendations} />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "howItWorks") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <HowItWorksPage onGetStarted={handleGetRecommendations} />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "recipes") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <RecipesPage onGetStarted={handleGetRecommendations} />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "recipesEnhanced") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <RecipePageEnhanced onGetStarted={handleGetRecommendations} />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "blog") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <BlogPage 
            onNavigateToBlogDetail={(postId) => {
              setCurrentBlogPostId(postId);
              setCurrentPage("blogDetail");
            }} 
          />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "blogDetail") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <BlogDetailPage 
            postId={currentBlogPostId}
            onNavigateBack={() => setCurrentPage("blog")}
            onNavigateToBlogDetail={(postId) => {
              setCurrentBlogPostId(postId);
              // Already on blog detail, just scroll to top
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  if (currentPage === "contact") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />
          <ContactPage onNavigateToResources={() => setCurrentPage("resources")} />
          <Footer onNavigate={setCurrentPage} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Resources Page
  if (currentPage === "resources") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <ResourcesPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show User Profile Page
  if (currentPage === "profile") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <UserProfile onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show AI Nutrition Page
  if (currentPage === "aiNutrition") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <AINutritionPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Add Plan Page
  if (currentPage === "addPlan") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <AddPlanPage 
            onNavigateHome={() => setCurrentPage("home")} 
            onNavigateToResults={() => setCurrentPage("mealResults")}
          />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Your Plan Page
  if (currentPage === "yourPlan") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <YourPlanPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Design System Page
  if (currentPage === "designSystem") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <DesignSystemPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Login Page
  if (currentPage === "login") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <LoginPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Signup Page
  if (currentPage === "signup") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <SignupPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Forgot Password Page
  if (currentPage === "forgotPassword") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <ForgotPasswordPage onNavigateHome={() => setCurrentPage("home")} />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  // Show Meal Results Page
  if (currentPage === "mealResults") {
    return (
      <LanguageProvider>
        <ThemeProvider>
          <PersonalizedMealResults 
            onNavigateHome={() => setCurrentPage("home")} 
            onNavigateBack={() => setCurrentPage("addPlan")}
          />
        </ThemeProvider>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-background">
          <Header 
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onGetRecommendations={handleGetRecommendations}
          />

          <main>
            <HomePage 
              onGetStarted={handleGetRecommendations}
              onNavigateToAI={() => setCurrentPage("aiNutrition")}
            />

            {/* Form Section */}
            {showForm && (
              <section id="form-section" className="py-12 lg:py-20">
                <div className="container mx-auto px-4 lg:px-8">
                  <div className="text-center mb-12">
                    <h2 className="mb-4">Let's Personalize Your Meal Plan</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Answer a few quick questions to get meal recommendations
                      tailored to your unique needs and preferences.
                    </p>
                  </div>
                  <MultiStepForm onComplete={handleFormComplete} />
                </div>
              </section>
            )}

            {/* Results Section */}
            {showResults && (
              <section
                id="results-section"
                className="py-12 lg:py-20 bg-muted/30"
              >
                <div className="container mx-auto px-4 lg:px-8">
                  <div className="text-center mb-8">
                    <h2 className="mb-4">Your Personalized Meal Recommendations</h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                      Based on your preferences, here are meals that match your
                      health goals and dietary needs.
                    </p>
                  </div>

                  {/* Search and Filter Toggle for Mobile */}
                  <div className="mb-8 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Search meals..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-card focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <Button
                      variant="outline"
                      className="lg:hidden rounded-xl"
                      onClick={() => setMobileFiltersOpen(true)}
                    >
                      <Filter className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                  </div>

                  {/* Main Content Grid */}
                  <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar - Desktop */}
                    <div className="hidden lg:block">
                      <FilterSidebar
                        filters={filterOptions}
                        activeFilters={activeFilters}
                        onFilterChange={handleFilterChange}
                        onClearFilters={handleClearFilters}
                      />
                    </div>

                    {/* Sidebar - Mobile */}
                    <FilterSidebar
                      filters={filterOptions}
                      activeFilters={activeFilters}
                      onFilterChange={handleFilterChange}
                      onClearFilters={handleClearFilters}
                      isMobile={true}
                      isOpen={mobileFiltersOpen}
                      onClose={() => setMobileFiltersOpen(false)}
                    />

                    {/* Meal Cards Grid */}
                    <div className="lg:col-span-3">
                      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {mockMeals.map((meal) => (
                          <MealCard
                            key={meal.id}
                            {...meal}
                            onAddToPlan={handleAddToPlan}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </main>

          <Footer onNavigate={setCurrentPage} />
        </div>
        <Toaster position="bottom-right" richColors />
      </ThemeProvider>
    </LanguageProvider>
  );
}