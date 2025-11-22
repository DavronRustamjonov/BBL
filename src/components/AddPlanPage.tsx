import { useState } from "react";
import { ArrowLeft, Save, Search, Filter, Sparkles, Info, Calendar, CalendarDays, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { TouchBackend } from "react-dnd-touch-backend";
import { toast } from "sonner@2.0.3";
import { FilterPanel, FilterPanelFilters } from "./FilterPanel";
import { NutritionProgress } from "./NutritionProgress";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { AIRecommendationCard } from "./AIRecommendationCard";
import { PlanItemCard } from "./PlanItemCard";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { Toaster } from "./ui/sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface AddPlanPageProps {
  onNavigateHome: () => void;
  onNavigateToResults?: () => void;
}

type ViewMode = "daily" | "weekly";

// Mock AI recommendations data
const mockRecommendations = [
  {
    id: "r1",
    name: "Avocado Toast with Poached Eggs",
    description: "Protein-rich breakfast with healthy fats and fiber",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800",
    calories: 420,
    protein: 18,
    carbs: 35,
    fat: 24,
    vitamins: [
      { name: "Vitamin E", percentage: 15 },
      { name: "Vitamin K", percentage: 20 },
      { name: "Vitamin B12", percentage: 10 },
    ],
    mealType: "Breakfast",
    tags: ["High-Protein", "Heart Healthy", "Quick"],
  },
  {
    id: "r2",
    name: "Grilled Chicken Quinoa Bowl",
    description: "Complete protein with complex carbs and vegetables",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    calories: 520,
    protein: 42,
    carbs: 48,
    fat: 16,
    vitamins: [
      { name: "Vitamin B6", percentage: 25 },
      { name: "Iron", percentage: 18 },
      { name: "Magnesium", percentage: 22 },
    ],
    mealType: "Lunch",
    tags: ["High-Protein", "Halal", "Balanced"],
  },
  {
    id: "r3",
    name: "Mediterranean Salmon",
    description: "Omega-3 rich fish with roasted vegetables",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    calories: 480,
    protein: 38,
    carbs: 28,
    fat: 24,
    vitamins: [
      { name: "Omega-3", percentage: 90 },
      { name: "Vitamin D", percentage: 60 },
      { name: "Vitamin B12", percentage: 45 },
    ],
    mealType: "Dinner",
    tags: ["Heart Healthy", "Omega-3 Rich", "Low-Carb"],
  },
  {
    id: "r4",
    name: "Berry Protein Smoothie",
    description: "Antioxidant-rich smoothie with plant protein",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800",
    calories: 280,
    protein: 25,
    carbs: 32,
    fat: 8,
    vitamins: [
      { name: "Vitamin C", percentage: 85 },
      { name: "Vitamin A", percentage: 12 },
      { name: "Calcium", percentage: 30 },
    ],
    mealType: "Snack",
    tags: ["Quick", "Energy Boost", "Affordable"],
  },
  {
    id: "r5",
    name: "Lentil Vegetable Curry",
    description: "Plant-based protein with aromatic spices",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
    calories: 380,
    protein: 18,
    carbs: 52,
    fat: 12,
    vitamins: [
      { name: "Iron", percentage: 35 },
      { name: "Folate", percentage: 40 },
      { name: "Fiber", percentage: 45 },
    ],
    mealType: "Dinner",
    tags: ["Vegan", "Low-Fat", "Affordable"],
  },
  {
    id: "r6",
    name: "Greek Yogurt Parfait",
    description: "Probiotic-rich breakfast with fresh fruits",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
    calories: 320,
    protein: 20,
    carbs: 42,
    fat: 8,
    vitamins: [
      { name: "Calcium", percentage: 35 },
      { name: "Vitamin C", percentage: 25 },
      { name: "Probiotics", percentage: 40 },
    ],
    mealType: "Breakfast",
    tags: ["Quick", "Tasty", "Energy Boost"],
  },
];

const filterOptions = {
  goals: {
    label: "Health Goals",
    options: ["Lose Weight", "Gain Muscle", "Maintain Weight", "Boost Energy", "Detox"],
  },
  conditions: {
    label: "Health Conditions",
    options: ["Heart", "Liver", "Stomach", "Diabetes", "Cancer"],
  },
  vitamins: {
    label: "Key Vitamins",
    options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D", "Vitamin E", "Vitamin K"],
  },
  mealTypes: {
    label: "Meal Type",
    options: ["Breakfast", "Lunch", "Dinner", "Snack"],
  },
  preferences: {
    label: "Preferences",
    options: ["Halal", "Low-Fat", "Affordable", "Tasty", "Quick"],
  },
};

// Detect if touch device
const isTouchDevice = () => {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

export function AddPlanPage({ onNavigateHome, onNavigateToResults }: AddPlanPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("daily");
  const [currentDay, setCurrentDay] = useState("Monday");
  const [planItems, setPlanItems] = useState<any[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<FilterPanelFilters>({
    goals: [],
    conditions: [],
    vitamins: [],
    preferences: [],
    cuisine: [],
    time: "",
    calories: [0, 1000],
  });

  // Calculate nutrition totals
  const nutritionTotals = planItems.reduce(
    (acc, item) => ({
      protein: acc.protein + (item.protein || 0),
      carbs: acc.carbs + (item.carbs || 0),
      fat: acc.fat + (item.fat || 0),
      calories: acc.calories + (item.calories || 0),
    }),
    { protein: 0, carbs: 0, fat: 0, calories: 0 }
  );

  // Calculate percentages (based on typical daily values)
  const proteinPercentage = Math.min((nutritionTotals.protein / 50) * 100, 100);
  const carbsPercentage = Math.min((nutritionTotals.carbs / 275) * 100, 100);
  const fatPercentage = Math.min((nutritionTotals.fat / 78) * 100, 100);
  const vitaminsPercentage = Math.min((planItems.length / 6) * 100, 100);

  const handleAddToPlan = (id: string) => {
    const recommendation = mockRecommendations.find((r) => r.id === id);
    if (recommendation) {
      setPlanItems([...planItems, { ...recommendation, planId: Date.now().toString() }]);
      toast.success("Added to your plan!", {
        description: `${recommendation.name} has been added to your ${viewMode} plan.`,
      });
    }
  };

  const handleRemoveFromPlan = (planId: string) => {
    setPlanItems(planItems.filter((item) => item.planId !== planId));
    toast.info("Removed from plan");
  };

  const handleEditPlan = (planId: string) => {
    toast.info("Edit functionality coming soon!");
  };

  const handleSavePlan = () => {
    toast.success("Plan saved successfully!", {
      description: `Your ${viewMode} meal plan has been saved.`,
    });
  };

  const handleSharePlan = () => {
    toast.success("Share link copied!", {
      description: "Your meal plan link has been copied to clipboard.",
    });
  };

  const handleFilterChange = (category: string, value: string) => {
    setFilters((prev) => {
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

  // Filter recommendations based on active filters and search
  const filteredRecommendations = mockRecommendations.filter((rec) => {
    // Search filter
    if (searchQuery && !rec.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Preferences filter (tags)
    if (filters.preferences.length > 0) {
      const hasMatchingTag = rec.tags.some((tag) => filters.preferences.includes(tag));
      if (!hasMatchingTag) return false;
    }

    // Calorie filter
    if (rec.calories < filters.calories[0] || rec.calories > filters.calories[1]) {
      return false;
    }

    return true;
  });

  const handleApplyFilters = () => {
    if (onNavigateToResults) {
      onNavigateToResults();
    }
  };

  const backend = isTouchDevice() ? TouchBackend : HTML5Backend;

  return (
    <DndProvider backend={backend}>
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
                  onClick={onNavigateHome}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back</span>
                </Button>
                <div>
                  <h2>Add Your Plan</h2>
                  <p className="text-sm text-muted-foreground hidden sm:block">
                    Create and customize your personalized meal plan
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeSwitcher />
                <Button
                  onClick={handleSavePlan}
                  className="gap-2"
                  disabled={planItems.length === 0}
                >
                  <Save className="w-4 h-4" />
                  <span className="hidden sm:inline">Save Plan</span>
                </Button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search AI-recommended foods and recipes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                className="gap-2 lg:hidden"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <Filter className="w-4 h-4" />
                Filters
              </Button>
            </div>
          </div>
        </header>

        {/* Mobile Filter Panel */}
        <FilterPanel
          variant="mobile"
          filters={filters}
          onFiltersChange={setFilters}
          onApplyFilters={handleApplyFilters}
          onClearFilters={handleClearFilters}
          resultCount={filteredRecommendations.length}
          showResultCount={true}
          isOpen={mobileFiltersOpen}
          onOpenChange={setMobileFiltersOpen}
        />

        {/* Main Content */}
        <main className="container mx-auto px-4 lg:px-8 py-8">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Panel: AI Recommendations */}
            <div className="lg:col-span-7 space-y-6">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3>AI Recommendations</h3>
                    <p className="text-sm text-muted-foreground">
                      Personalized suggestions based on your profile
                    </p>
                  </div>
                </div>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Info className="w-4 h-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        These recommendations are personalized based on your health goals,
                        dietary restrictions, and nutritional needs.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              {/* Desktop Filters */}
              <div className="hidden lg:block">
                <FilterPanel
                  variant="desktop"
                  filters={filters}
                  onFiltersChange={setFilters}
                  onApplyFilters={handleApplyFilters}
                  onClearFilters={handleClearFilters}
                  resultCount={filteredRecommendations.length}
                  showResultCount={true}
                />
              </div>

              {/* Recommendations Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredRecommendations.map((rec) => (
                    <AIRecommendationCard
                      key={rec.id}
                      {...rec}
                      onAddToPlan={handleAddToPlan}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {filteredRecommendations.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <p className="text-muted-foreground">
                    No recommendations match your filters. Try adjusting your filters.
                  </p>
                </motion.div>
              )}
            </div>

            {/* Right Panel: Plan Overview */}
            <div className="lg:col-span-5 space-y-6">
              {/* View Toggle */}
              <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3>Your Plan</h3>
                  <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
                    <TabsList>
                      <TabsTrigger value="daily" className="gap-2">
                        <Calendar className="w-4 h-4" />
                        Daily
                      </TabsTrigger>
                      <TabsTrigger value="weekly" className="gap-2">
                        <CalendarDays className="w-4 h-4" />
                        Weekly
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                {/* Day Selector for Daily View */}
                {viewMode === "daily" && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                      <Button
                        key={day}
                        variant={currentDay === day ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentDay(day)}
                        className="min-w-[60px]"
                      >
                        {day}
                      </Button>
                    ))}
                  </div>
                )}

                {/* Nutrition Progress */}
                {planItems.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    <NutritionProgress
                      protein={proteinPercentage}
                      carbs={carbsPercentage}
                      fat={fatPercentage}
                      vitamins={vitaminsPercentage}
                    />
                    <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Calories</span>
                        <span className="text-foreground">{nutritionTotals.calories} kcal</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Plan Items */}
              <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4>
                    Meals ({planItems.length})
                  </h4>
                  {planItems.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSharePlan}
                      className="gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </Button>
                  )}
                </div>

                {/* Empty State */}
                {planItems.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="bg-muted/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                      <Calendar className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="mb-2">Your plan is empty</h4>
                      <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Start adding AI-recommended meals from the left panel to build your
                        personalized meal plan.
                      </p>
                    </div>
                    <Badge variant="secondary" className="gap-2">
                      <Sparkles className="w-4 h-4" />
                      AI will suggest the best options for you
                    </Badge>
                  </motion.div>
                )}

                {/* Plan Items List */}
                <AnimatePresence>
                  <div className="space-y-3">
                    {planItems.map((item) => (
                      <PlanItemCard
                        key={item.planId}
                        id={item.planId}
                        name={item.name}
                        image={item.image}
                        calories={item.calories}
                        protein={item.protein}
                        carbs={item.carbs}
                        fat={item.fat}
                        vitamins={item.vitamins}
                        isAIRecommended={true}
                        onEdit={handleEditPlan}
                        onRemove={handleRemoveFromPlan}
                      />
                    ))}
                  </div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>

        <Footer onNavigate={onNavigateHome} />
      </div>
    </DndProvider>
  );
}