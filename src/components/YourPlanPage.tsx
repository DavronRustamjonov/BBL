import { useState } from "react";
import { ArrowLeft, Save, Share2, Search, Calendar, CalendarDays, Info, Sparkles, Plus, ChevronLeft, ChevronRight, Download, Trash2, Copy } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { toast } from "sonner@2.0.3";
import { motion, AnimatePresence, Reorder } from "motion/react";
import { AIRecommendationCard } from "./AIRecommendationCard";
import { NutritionProgress } from "./NutritionProgress";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Footer } from "./Footer";
import { Badge } from "./ui/badge";
import { Toaster } from "./ui/sonner";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { WeekDaySelector } from "./WeekDaySelector";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface YourPlanPageProps {
  onNavigateHome: () => void;
}

type ViewMode = "daily" | "weekly";
type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

interface PlanItem {
  id: string;
  name: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  vitamins: { name: string; percentage: number }[];
  mealType: string;
  isAIRecommended: boolean;
}

// Mock AI recommendations
const mockRecommendations = [
  {
    id: "r1",
    name: "Overnight Oats with Berries",
    description: "High-fiber breakfast with antioxidants",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=800",
    calories: 350,
    protein: 12,
    carbs: 58,
    fat: 8,
    vitamins: [
      { name: "Vitamin C", percentage: 35 },
      { name: "Fiber", percentage: 28 },
      { name: "Iron", percentage: 15 },
    ],
    mealType: "Breakfast",
    tags: ["Quick", "High-Fiber", "Heart Healthy"],
  },
  {
    id: "r2",
    name: "Grilled Chicken Buddha Bowl",
    description: "Balanced meal with lean protein and vegetables",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    calories: 480,
    protein: 38,
    carbs: 42,
    fat: 18,
    vitamins: [
      { name: "Vitamin A", percentage: 45 },
      { name: "Vitamin K", percentage: 52 },
      { name: "Protein", percentage: 76 },
    ],
    mealType: "Lunch",
    tags: ["High-Protein", "Balanced", "Halal"],
  },
  {
    id: "r3",
    name: "Baked Salmon with Asparagus",
    description: "Omega-3 rich dinner with green vegetables",
    image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=800",
    calories: 420,
    protein: 36,
    carbs: 18,
    fat: 22,
    vitamins: [
      { name: "Omega-3", percentage: 95 },
      { name: "Vitamin D", percentage: 68 },
      { name: "Vitamin B12", percentage: 48 },
    ],
    mealType: "Dinner",
    tags: ["Heart Healthy", "Low-Carb", "Omega-3 Rich"],
  },
  {
    id: "r4",
    name: "Green Protein Smoothie",
    description: "Nutrient-packed snack with spinach and banana",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800",
    calories: 220,
    protein: 18,
    carbs: 28,
    fat: 6,
    vitamins: [
      { name: "Vitamin K", percentage: 85 },
      { name: "Vitamin C", percentage: 42 },
      { name: "Iron", percentage: 25 },
    ],
    mealType: "Snack",
    tags: ["Quick", "Energy Boost", "Detox"],
  },
];

// Mock existing plan
const initialPlanItems: PlanItem[] = [
  {
    id: "p1",
    name: "Avocado Toast with Eggs",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800",
    calories: 420,
    protein: 18,
    carbs: 35,
    fat: 24,
    vitamins: [
      { name: "Vitamin E", percentage: 15 },
      { name: "Vitamin K", percentage: 20 },
    ],
    mealType: "Breakfast",
    isAIRecommended: true,
  },
  {
    id: "p2",
    name: "Quinoa Salad Bowl",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=800",
    calories: 380,
    protein: 14,
    carbs: 52,
    fat: 12,
    vitamins: [
      { name: "Vitamin C", percentage: 35 },
      { name: "Fiber", percentage: 40 },
    ],
    mealType: "Lunch",
    isAIRecommended: true,
  },
];

export function YourPlanPage({ onNavigateHome }: YourPlanPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("daily");
  const [currentDay, setCurrentDay] = useState<DayOfWeek>("Monday");
  const [planItems, setPlanItems] = useState<PlanItem[]>(initialPlanItems);
  const [showAISidebar, setShowAISidebar] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const daysOfWeek: DayOfWeek[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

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

  const proteinPercentage = Math.min((nutritionTotals.protein / 50) * 100, 100);
  const carbsPercentage = Math.min((nutritionTotals.carbs / 275) * 100, 100);
  const fatPercentage = Math.min((nutritionTotals.fat / 78) * 100, 100);
  const vitaminsPercentage = Math.min((planItems.length / 5) * 100, 100);

  const handleAddToPlan = (id: string) => {
    const recommendation = mockRecommendations.find((r) => r.id === id);
    if (recommendation) {
      const newItem: PlanItem = {
        id: `p${Date.now()}`,
        name: recommendation.name,
        image: recommendation.image,
        calories: recommendation.calories,
        protein: recommendation.protein,
        carbs: recommendation.carbs,
        fat: recommendation.fat,
        vitamins: recommendation.vitamins,
        mealType: recommendation.mealType,
        isAIRecommended: true,
      };
      setPlanItems([...planItems, newItem]);
      toast.success("Added to your plan!", {
        description: `${recommendation.name} has been added to ${currentDay}'s ${viewMode} plan.`,
      });
    }
  };

  const handleRemoveFromPlan = (id: string) => {
    setItemToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      setPlanItems(planItems.filter((item) => item.id !== itemToDelete));
      toast.success("Removed from plan");
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  const handleSavePlan = () => {
    toast.success("Plan saved successfully!", {
      description: `Your ${currentDay} meal plan has been saved.`,
    });
  };

  const handleSharePlan = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Share link copied!", {
      description: "Your meal plan link has been copied to clipboard.",
    });
  };

  const handleExportPlan = () => {
    toast.success("Plan exported!", {
      description: "Your meal plan has been downloaded as PDF.",
    });
  };

  const handleDuplicateDay = () => {
    toast.success("Day duplicated!", {
      description: `${currentDay}'s plan has been copied.`,
    });
  };

  const handleClearDay = () => {
    setPlanItems([]);
    toast.info("Plan cleared");
  };

  const handlePreviousDay = () => {
    const currentIndex = daysOfWeek.indexOf(currentDay);
    const previousIndex = currentIndex === 0 ? daysOfWeek.length - 1 : currentIndex - 1;
    setCurrentDay(daysOfWeek[previousIndex]);
  };

  const handleNextDay = () => {
    const currentIndex = daysOfWeek.indexOf(currentDay);
    const nextIndex = (currentIndex + 1) % daysOfWeek.length;
    setCurrentDay(daysOfWeek[nextIndex]);
  };

  const filteredRecommendations = mockRecommendations.filter((rec) => {
    if (searchQuery && !rec.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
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
              <Separator orientation="vertical" className="h-8 hidden sm:block" />
              <div>
                <h2>Your Meal Plan</h2>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  {currentDay}, {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeSwitcher />
              
              {/* User Profile */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <span className="hidden lg:inline">John Doe</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>My Profile</DropdownMenuItem>
                  <DropdownMenuItem>Saved Plans</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                onClick={handleSavePlan}
                className="gap-2"
              >
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline">Save</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Panel: Plan Overview */}
          <div className={`${showAISidebar ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-6`}>
            {/* View Controls */}
            <Card>
              <CardContent className="p-4 lg:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)} className="w-full sm:w-auto">
                    <TabsList className="grid grid-cols-2 w-full sm:w-auto">
                      <TabsTrigger value="daily" className="gap-2">
                        <Calendar className="w-4 h-4" />
                        Daily Plan
                      </TabsTrigger>
                      <TabsTrigger value="weekly" className="gap-2">
                        <CalendarDays className="w-4 h-4" />
                        Weekly Plan
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSharePlan}
                      className="gap-2 flex-1 sm:flex-initial"
                    >
                      <Share2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Share</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExportPlan}
                      className="gap-2 flex-1 sm:flex-initial"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">Export</span>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">•••</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={handleDuplicateDay}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate Day
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleClearDay} className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Clear Day
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Day Selector */}
                {viewMode === "daily" && (
                  <div className="mt-4">
                    <WeekDaySelector
                      currentDay={currentDay}
                      onDayChange={setCurrentDay}
                      onPreviousDay={handlePreviousDay}
                      onNextDay={handleNextDay}
                      language="en"
                      showNavigationButtons={true}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Nutrition Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Nutrition Summary
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="w-4 h-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">
                          Based on recommended daily values for a 2000 calorie diet
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </CardTitle>
                <CardDescription>
                  Total: {nutritionTotals.calories} calories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NutritionProgress
                  protein={proteinPercentage}
                  carbs={carbsPercentage}
                  fat={fatPercentage}
                  vitamins={vitaminsPercentage}
                />
              </CardContent>
            </Card>

            {/* Plan Items */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Meals ({planItems.length})</CardTitle>
                    <CardDescription>Drag to reorder your meals</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAISidebar(!showAISidebar)}
                    className="gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    AI Suggestions
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {planItems.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="bg-muted/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                      <Calendar className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="mb-2">No meals planned yet</h4>
                      <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Start adding meals from AI recommendations or search for recipes
                      </p>
                    </div>
                    <Button onClick={() => setShowAISidebar(true)} className="gap-2">
                      <Sparkles className="w-4 h-4" />
                      Browse AI Recommendations
                    </Button>
                  </motion.div>
                ) : (
                  <Reorder.Group axis="y" values={planItems} onReorder={setPlanItems} className="space-y-3">
                    {planItems.map((item) => (
                      <Reorder.Item key={item.id} value={item}>
                        <motion.div
                          layout
                          whileHover={{ scale: 1.01 }}
                          className="bg-card border border-border rounded-xl p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                        >
                          <div className="flex gap-4">
                            <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden">
                              <ImageWithFallback
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="truncate">{item.name}</h4>
                                    {item.isAIRecommended && (
                                      <Badge variant="secondary" className="gap-1 text-xs flex-shrink-0">
                                        <Sparkles className="w-3 h-3" />
                                        AI
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Badge variant="outline" className="text-xs">{item.mealType}</Badge>
                                    <span>•</span>
                                    <span>{item.calories} cal</span>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRemoveFromPlan(item.id)}
                                  className="h-8 w-8 p-0 text-destructive hover:text-destructive flex-shrink-0"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                              <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="bg-muted/30 rounded px-2 py-1">
                                  <div className="text-xs text-muted-foreground">Protein</div>
                                  <div className="text-sm text-foreground">{item.protein}g</div>
                                </div>
                                <div className="bg-muted/30 rounded px-2 py-1">
                                  <div className="text-xs text-muted-foreground">Carbs</div>
                                  <div className="text-sm text-foreground">{item.carbs}g</div>
                                </div>
                                <div className="bg-muted/30 rounded px-2 py-1">
                                  <div className="text-xs text-muted-foreground">Fat</div>
                                  <div className="text-sm text-foreground">{item.fat}g</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Panel: AI Recommendations */}
          {showAISidebar && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="lg:col-span-5 space-y-6"
            >
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    AI Recommendations
                  </CardTitle>
                  <CardDescription>
                    Personalized suggestions based on your goals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Search */}
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search foods and recipes..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* AI Tips */}
                  <div className="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex gap-2">
                      <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-foreground mb-1">AI Tip</p>
                        <p className="text-xs text-muted-foreground">
                          You're 45g away from your protein goal. Try adding a high-protein snack!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <ScrollArea className="h-[calc(100vh-28rem)]">
                    <div className="space-y-4 pr-4">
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
                  </ScrollArea>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove from plan?</AlertDialogTitle>
            <AlertDialogDescription>
              This meal will be removed from your plan. You can always add it back later.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Footer onNavigate={onNavigateHome} />
    </div>
  );
}