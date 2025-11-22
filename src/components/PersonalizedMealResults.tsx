import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Sparkles,
  Heart,
  Save,
  Share2,
  Filter,
  ChevronDown,
  Clock,
  Flame,
  TrendingUp,
  Info,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { AIRecommendationCard } from "./AIRecommendationCard";
import { FilterPanel, FilterPanelFilters } from "./FilterPanel";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Input } from "./ui/input";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./ui/sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface PersonalizedMealResultsProps {
  onNavigateHome: () => void;
  onNavigateBack: () => void;
  initialFilters?: FilterPanelFilters;
}

// Enhanced mock data with more variety
const mockMealResults = [
  {
    id: "m1",
    name: "Mediterranean Grilled Salmon Bowl",
    description: "Omega-3 rich salmon with quinoa, roasted vegetables, and tahini dressing",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    calories: 485,
    protein: 42,
    carbs: 38,
    fat: 18,
    prepTime: "25 min",
    vitamins: [
      { name: "Omega-3", percentage: 95 },
      { name: "Vitamin D", percentage: 68 },
      { name: "Vitamin B12", percentage: 52 },
    ],
    mealType: "Lunch",
    tags: ["Heart Healthy", "High-Protein", "Mediterranean"],
    matchScore: 98,
  },
  {
    id: "m2",
    name: "Quinoa Buddha Bowl with Tahini",
    description: "Plant-based protein bowl with roasted chickpeas, sweet potato, and greens",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    calories: 420,
    protein: 18,
    carbs: 58,
    fat: 14,
    prepTime: "30 min",
    vitamins: [
      { name: "Vitamin A", percentage: 85 },
      { name: "Iron", percentage: 42 },
      { name: "Fiber", percentage: 68 },
    ],
    mealType: "Dinner",
    tags: ["Vegan", "High-Fiber", "Mediterranean"],
    matchScore: 95,
  },
  {
    id: "m3",
    name: "Avocado Toast with Poached Eggs",
    description: "Whole grain toast topped with mashed avocado and perfectly poached eggs",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800",
    calories: 385,
    protein: 16,
    carbs: 32,
    fat: 22,
    prepTime: "12 min",
    vitamins: [
      { name: "Vitamin E", percentage: 18 },
      { name: "Vitamin K", percentage: 25 },
      { name: "Folate", percentage: 32 },
    ],
    mealType: "Breakfast",
    tags: ["Quick", "Heart Healthy", "High-Protein"],
    matchScore: 92,
  },
  {
    id: "m4",
    name: "Greek Lentil Soup",
    description: "Hearty Mediterranean soup packed with protein and vegetables",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
    calories: 320,
    protein: 22,
    carbs: 48,
    fat: 6,
    prepTime: "45 min",
    vitamins: [
      { name: "Iron", percentage: 45 },
      { name: "Folate", percentage: 52 },
      { name: "Fiber", percentage: 58 },
    ],
    mealType: "Lunch",
    tags: ["Vegan", "Low-Fat", "Mediterranean"],
    matchScore: 90,
  },
  {
    id: "m5",
    name: "Chicken Shawarma Bowl",
    description: "Middle Eastern spiced chicken with hummus, pickles, and tahini sauce",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800",
    calories: 520,
    protein: 45,
    carbs: 42,
    fat: 18,
    prepTime: "35 min",
    vitamins: [
      { name: "Vitamin B6", percentage: 38 },
      { name: "Iron", percentage: 28 },
      { name: "Zinc", percentage: 35 },
    ],
    mealType: "Dinner",
    tags: ["Halal", "High-Protein", "Middle Eastern"],
    matchScore: 88,
  },
  {
    id: "m6",
    name: "Berry Protein Smoothie Bowl",
    description: "Antioxidant-rich smoothie bowl topped with granola, nuts, and fresh berries",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800",
    calories: 340,
    protein: 24,
    carbs: 45,
    fat: 10,
    prepTime: "10 min",
    vitamins: [
      { name: "Vitamin C", percentage: 95 },
      { name: "Vitamin A", percentage: 15 },
      { name: "Calcium", percentage: 35 },
    ],
    mealType: "Breakfast",
    tags: ["Quick", "High-Protein", "Gluten-Free"],
    matchScore: 86,
  },
  {
    id: "m7",
    name: "Spinach and Feta Stuffed Chicken",
    description: "Lean chicken breast stuffed with spinach, feta, and sun-dried tomatoes",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800",
    calories: 425,
    protein: 48,
    carbs: 12,
    fat: 20,
    prepTime: "40 min",
    vitamins: [
      { name: "Vitamin A", percentage: 45 },
      { name: "Calcium", percentage: 28 },
      { name: "Iron", percentage: 22 },
    ],
    mealType: "Dinner",
    tags: ["Low-Carb", "High-Protein", "Mediterranean"],
    matchScore: 84,
  },
  {
    id: "m8",
    name: "Moroccan Chickpea Tagine",
    description: "Aromatic vegetable and chickpea stew with warming spices",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
    calories: 365,
    protein: 16,
    carbs: 52,
    fat: 11,
    prepTime: "50 min",
    vitamins: [
      { name: "Vitamin C", percentage: 48 },
      { name: "Iron", percentage: 38 },
      { name: "Fiber", percentage: 62 },
    ],
    mealType: "Dinner",
    tags: ["Vegan", "African", "Low-Fat"],
    matchScore: 82,
  },
];

export function PersonalizedMealResults({
  onNavigateHome,
  onNavigateBack,
  initialFilters,
}: PersonalizedMealResultsProps) {
  const [filters, setFilters] = useState<FilterPanelFilters>(
    initialFilters || {
      goals: [],
      conditions: [],
      vitamins: [],
      preferences: [],
      cuisine: [],
      time: "",
      calories: [0, 1000],
    }
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState<"match" | "calories" | "protein" | "time">("match");
  const [savedMeals, setSavedMeals] = useState<string[]>([]);

  // Sort results based on selection
  const sortedResults = [...mockMealResults].sort((a, b) => {
    switch (sortBy) {
      case "match":
        return b.matchScore - a.matchScore;
      case "calories":
        return a.calories - b.calories;
      case "protein":
        return b.protein - a.protein;
      case "time":
        return parseInt(a.prepTime) - parseInt(b.prepTime);
      default:
        return 0;
    }
  });

  const handleApplyFilters = () => {
    toast.success("Filters applied!", {
      description: "Your meal recommendations have been updated.",
    });
    setMobileFiltersOpen(false);
  };

  const handleClearFilters = () => {
    setFilters({
      goals: [],
      conditions: [],
      vitamins: [],
      preferences: [],
      cuisine: [],
      time: "",
      calories: [0, 1000],
    });
  };

  const handleSaveMeal = (id: string) => {
    if (savedMeals.includes(id)) {
      setSavedMeals(savedMeals.filter((mealId) => mealId !== id));
      toast.info("Removed from saved meals");
    } else {
      setSavedMeals([...savedMeals, id]);
      toast.success("Saved to your meals!");
    }
  };

  const handleAddToPlan = (id: string) => {
    toast.success("Added to your plan!", {
      description: "This meal has been added to your weekly plan.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onNavigateBack}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
              <div>
                <div className="flex items-center gap-2">
                  <div className="bg-primary/10 p-1.5 rounded-lg">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="text-foreground">Personalized Meal Results</h2>
                </div>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  AI-powered recommendations tailored to your preferences
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Desktop Filter Panel */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-3">
            <FilterPanel
              variant="desktop"
              filters={filters}
              onFiltersChange={setFilters}
              onApplyFilters={handleApplyFilters}
              onClearFilters={handleClearFilters}
              resultCount={sortedResults.length}
              showResultCount={true}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Results Header */}
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h3 className="text-foreground">
                      {sortedResults.length} Meals Found
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Sorted by best match for your profile
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Mobile Filter Button */}
                  <Button
                    variant="outline"
                    className="gap-2 lg:hidden"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                  </Button>

                  {/* Sort Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        Sort by
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSortBy("match")}>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Best Match
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("calories")}>
                        <Flame className="w-4 h-4 mr-2" />
                        Calories (Low to High)
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("protein")}>
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Protein (High to Low)
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setSortBy("time")}>
                        <Clock className="w-4 h-4 mr-2" />
                        Prep Time
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Active Filters Summary */}
              {(filters.goals.length > 0 ||
                filters.conditions.length > 0 ||
                filters.vitamins.length > 0 ||
                filters.preferences.length > 0 ||
                filters.cuisine.length > 0 ||
                filters.time ||
                filters.calories[0] > 0 ||
                filters.calories[1] < 1000) && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-2">Active Filters:</p>
                  <div className="flex flex-wrap gap-2">
                    {[...filters.goals, ...filters.conditions, ...filters.vitamins, ...filters.preferences, ...filters.cuisine].map((filter) => (
                      <Badge key={filter} variant="secondary">
                        {filter}
                      </Badge>
                    ))}
                    {filters.time && (
                      <Badge variant="secondary">
                        <Clock className="w-3 h-3 mr-1" />
                        {filters.time}
                      </Badge>
                    )}
                    {(filters.calories[0] > 0 || filters.calories[1] < 1000) && (
                      <Badge variant="secondary">
                        <Flame className="w-3 h-3 mr-1" />
                        {filters.calories[0]}-{filters.calories[1]} cal
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Meal Cards Grid */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {sortedResults.map((meal, index) => (
                  <motion.div
                    key={meal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative"
                  >
                    {/* Match Score Badge */}
                    <div className="absolute top-3 right-3 z-10">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Badge
                              variant="default"
                              className="gap-1 bg-primary/90 backdrop-blur-sm shadow-lg"
                            >
                              <Sparkles className="w-3 h-3" />
                              {meal.matchScore}% Match
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs">
                              This meal matches {meal.matchScore}% of your preferences and health goals
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>

                    <AIRecommendationCard
                      {...meal}
                      onAddToPlan={handleAddToPlan}
                    />

                    {/* Additional Actions */}
                    <div className="mt-3 flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2"
                        onClick={() => handleSaveMeal(meal.id)}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            savedMeals.includes(meal.id) ? "fill-current text-red-500" : ""
                          }`}
                        />
                        {savedMeals.includes(meal.id) ? "Saved" : "Save"}
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Empty State */}
            {sortedResults.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="bg-muted/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Info className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-foreground mb-2">No meals found</h3>
                <p className="text-muted-foreground max-w-md mx-auto mb-4">
                  Try adjusting your filters to see more results
                </p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear All Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Panel */}
      <FilterPanel
        variant="mobile"
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
        resultCount={sortedResults.length}
        showResultCount={true}
        isOpen={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
      />

      <Footer onNavigate={onNavigateHome} />
    </div>
  );
}
