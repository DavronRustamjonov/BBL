import { useState, useEffect } from "react";
import { 
  Search, Filter, X, SlidersHorizontal, ChevronDown, 
  Sparkles, TrendingUp, Clock, Flame
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { MealCard } from "./MealCard";
import { RecipeDetailPage, Recipe } from "./RecipeDetailPage";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner@2.0.3";

// Extended recipe data with full details
const fullRecipeData: Recipe[] = [
  {
    id: "1",
    name: "Mediterranean Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 420,
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    rating: 4.8,
    reviews: 234,
    vitamins: ["Vitamin C", "Protein", "Fiber", "Iron"],
    description: "A nutritious bowl packed with quinoa, fresh vegetables, and Mediterranean flavors. Perfect for a healthy lunch or dinner.",
    tags: ["Vegetarian", "Gluten-Free", "Heart Healthy"],
    author: "Chef Maria Rodriguez",
    ingredients: [
      { item: "Quinoa", amount: "1 cup", category: "Grains" },
      { item: "Cherry tomatoes", amount: "2 cups", category: "Vegetables" },
      { item: "Cucumber", amount: "1 large", category: "Vegetables" },
      { item: "Feta cheese", amount: "1/2 cup", category: "Dairy" },
      { item: "Kalamata olives", amount: "1/2 cup", category: "Toppings" },
      { item: "Extra virgin olive oil", amount: "3 tbsp", category: "Oil" },
      { item: "Lemon juice", amount: "2 tbsp", category: "Seasoning" },
      { item: "Fresh parsley", amount: "1/4 cup", category: "Herbs" },
    ],
    instructions: [
      { step: 1, text: "Rinse quinoa thoroughly and cook according to package directions. Let cool.", time: 20, tip: "Rinse quinoa to remove bitter coating" },
      { step: 2, text: "Chop all vegetables into bite-sized pieces. Halve cherry tomatoes and dice cucumber.", time: 10 },
      { step: 3, text: "In a large bowl, combine cooled quinoa, vegetables, olives, and feta cheese.", time: 5 },
      { step: 4, text: "Whisk together olive oil, lemon juice, salt, and pepper. Drizzle over salad.", time: 3 },
      { step: 5, text: "Toss gently to combine. Garnish with fresh parsley and serve.", time: 2 },
    ],
    nutrition: {
      protein: 12,
      carbs: 52,
      fat: 18,
      fiber: 8,
      sugar: 4
    },
    vitaminBreakdown: [
      { vitamin: "Vitamin C", percentage: 85, amount: "68mg" },
      { vitamin: "Protein", percentage: 75, amount: "12g" },
      { vitamin: "Fiber", percentage: 70, amount: "8g" },
      { vitamin: "Iron", percentage: 60, amount: "4.8mg" },
    ],
    tips: [
      "Make quinoa ahead of time and store in the fridge for quick assembly",
      "Add grilled chicken for extra protein",
      "Toast nuts for added crunch and flavor"
    ],
    variations: [
      "Replace feta with goat cheese for a tangier flavor",
      "Add roasted chickpeas for extra protein and crunch",
      "Try using couscous instead of quinoa for variation"
    ]
  },
  {
    id: "2",
    name: "Grilled Salmon with Vegetables",
    image: "https://images.unsplash.com/photo-1633524792246-f25f5b0d66dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 380,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Medium",
    cuisine: "American",
    rating: 4.9,
    reviews: 189,
    vitamins: ["Omega-3", "Vitamin D", "Protein", "Vitamin B"],
    description: "Perfectly grilled salmon fillet served with roasted seasonal vegetables. A heart-healthy meal rich in omega-3 fatty acids.",
    tags: ["High-Protein", "Omega-3 Rich", "Keto"],
    author: "Chef James Anderson",
    ingredients: [
      { item: "Salmon fillets", amount: "2 (6 oz each)", category: "Protein" },
      { item: "Asparagus", amount: "1 bunch", category: "Vegetables" },
      { item: "Bell peppers", amount: "2 mixed colors", category: "Vegetables" },
      { item: "Zucchini", amount: "1 large", category: "Vegetables" },
      { item: "Olive oil", amount: "3 tbsp", category: "Oil" },
      { item: "Garlic powder", amount: "1 tsp", category: "Spices" },
      { item: "Lemon", amount: "1", category: "Citrus" },
      { item: "Fresh dill", amount: "2 tbsp", category: "Herbs" },
    ],
    instructions: [
      { step: 1, text: "Preheat grill to medium-high heat. Pat salmon dry and season with salt, pepper, and garlic powder.", time: 5 },
      { step: 2, text: "Prepare vegetables: trim asparagus, slice peppers and zucchini. Toss with olive oil and seasonings.", time: 10 },
      { step: 3, text: "Place salmon skin-side down on grill. Cook for 4-5 minutes without moving.", time: 5, tip: "Don't flip too early - let it develop a good crust" },
      { step: 4, text: "Flip salmon carefully and cook for another 3-4 minutes until just cooked through.", time: 4 },
      { step: 5, text: "Meanwhile, grill vegetables in a basket or on foil, turning occasionally, until tender and charred.", time: 10 },
      { step: 6, text: "Serve salmon with grilled vegetables. Squeeze fresh lemon juice over top and garnish with dill.", time: 2 },
    ],
    nutrition: {
      protein: 38,
      carbs: 12,
      fat: 22,
      fiber: 4,
      sugar: 6
    },
    vitaminBreakdown: [
      { vitamin: "Omega-3", percentage: 95, amount: "2.5g" },
      { vitamin: "Vitamin D", percentage: 90, amount: "450 IU" },
      { vitamin: "Protein", percentage: 85, amount: "38g" },
      { vitamin: "Vitamin B12", percentage: 80, amount: "4.8mcg" },
    ],
    tips: [
      "Let salmon come to room temperature before grilling for even cooking",
      "Use a fish spatula for easier flipping",
      "Check doneness - salmon should flake easily but still be moist"
    ],
    variations: [
      "Try with a honey-mustard glaze for a sweet-savory combination",
      "Substitute with halibut or sea bass",
      "Add a creamy dill sauce on the side"
    ]
  },
  // Add more recipes...
];

interface RecipePageEnhancedProps {
  onGetStarted?: () => void;
}

export function RecipePageEnhanced({ onGetStarted }: RecipePageEnhancedProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  
  // Filter states
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedCalories, setSelectedCalories] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFilterToggle = (category: string, value: string) => {
    switch(category) {
      case "difficulty":
        setSelectedDifficulty(prev => 
          prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
        );
        break;
      case "cuisine":
        setSelectedCuisines(prev => 
          prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
        );
        break;
      case "dietary":
        setSelectedDietary(prev => 
          prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
        );
        break;
    }
  };

  const clearAllFilters = () => {
    setSelectedDifficulty([]);
    setSelectedCuisines([]);
    setSelectedDietary([]);
    setSelectedTime("");
    setSelectedCalories("");
    toast.success("All filters cleared");
  };

  const activeFilterCount = 
    selectedDifficulty.length + 
    selectedCuisines.length + 
    selectedDietary.length +
    (selectedTime ? 1 : 0) +
    (selectedCalories ? 1 : 0);

  const applyFilters = () => {
    setMobileFiltersOpen(false);
    toast.success(`Filters applied - ${fullRecipeData.length} recipes found`);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Difficulty */}
      <div>
        <h4 className="mb-3">Difficulty</h4>
        <div className="space-y-2">
          {["Easy", "Medium", "Hard"].map((difficulty) => (
            <div key={difficulty} className="flex items-center">
              <Checkbox
                id={`difficulty-${difficulty}`}
                checked={selectedDifficulty.includes(difficulty)}
                onCheckedChange={() => handleFilterToggle("difficulty", difficulty)}
              />
              <Label htmlFor={`difficulty-${difficulty}`} className="ml-2 cursor-pointer">
                {difficulty}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Cuisine */}
      <div>
        <h4 className="mb-3">Cuisine</h4>
        <div className="space-y-2">
          {["Mediterranean", "Asian", "American", "Italian", "Mexican"].map((cuisine) => (
            <div key={cuisine} className="flex items-center">
              <Checkbox
                id={`cuisine-${cuisine}`}
                checked={selectedCuisines.includes(cuisine)}
                onCheckedChange={() => handleFilterToggle("cuisine", cuisine)}
              />
              <Label htmlFor={`cuisine-${cuisine}`} className="ml-2 cursor-pointer">
                {cuisine}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Dietary Preferences */}
      <div>
        <h4 className="mb-3">Dietary Preferences</h4>
        <div className="space-y-2">
          {["Vegetarian", "Vegan", "Halal", "Gluten-Free", "Keto", "Low-Carb"].map((dietary) => (
            <div key={dietary} className="flex items-center">
              <Checkbox
                id={`dietary-${dietary}`}
                checked={selectedDietary.includes(dietary)}
                onCheckedChange={() => handleFilterToggle("dietary", dietary)}
              />
              <Label htmlFor={`dietary-${dietary}`} className="ml-2 cursor-pointer">
                {dietary}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Prep Time */}
      <div>
        <h4 className="mb-3">Prep Time</h4>
        <div className="space-y-2">
          {["Under 15 min", "Under 30 min", "Under 60 min", "Any"].map((time) => (
            <div key={time} className="flex items-center">
              <Checkbox
                id={`time-${time}`}
                checked={selectedTime === time}
                onCheckedChange={() => setSelectedTime(selectedTime === time ? "" : time)}
              />
              <Label htmlFor={`time-${time}`} className="ml-2 cursor-pointer">
                {time}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Calories */}
      <div>
        <h4 className="mb-3">Calories</h4>
        <div className="space-y-2">
          {["Under 300", "300-500", "500-700", "700+"].map((calories) => (
            <div key={calories} className="flex items-center">
              <Checkbox
                id={`calories-${calories}`}
                checked={selectedCalories === calories}
                onCheckedChange={() => setSelectedCalories(selectedCalories === calories ? "" : calories)}
              />
              <Label htmlFor={`calories-${calories}`} className="ml-2 cursor-pointer">
                {calories} cal
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (selectedRecipe) {
    return (
      <RecipeDetailPage
        recipe={selectedRecipe}
        onBack={() => setSelectedRecipe(null)}
        onAddToPlan={(id, day, mealTime) => {
          console.log("Added to plan:", id, day, mealTime);
        }}
        similarRecipes={fullRecipeData.filter(r => r.id !== selectedRecipe.id).slice(0, 3)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed space for navbar */}
      <div className="h-16 lg:h-20" />

      {/* Search Card - Fixed below navbar */}
      <div 
        className={`fixed top-16 lg:top-20 left-0 right-0 bg-card/95 dark:bg-card/80 backdrop-blur-md border-b border-border transition-all duration-300 ${
          scrolled ? "shadow-lg" : "shadow-sm"
        }`}
        style={{ zIndex: 'var(--z-sticky)' }}
      >
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search recipes by name, ingredient, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 h-12 rounded-xl border-border bg-background dark:bg-muted/20"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Button - Desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <Button
                variant="outline"
                className="h-12 rounded-xl px-6"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="ml-2" variant="secondary">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Filter Button - Mobile */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="sm:hidden h-12 rounded-xl">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="ml-2" variant="secondary">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh]">
                <SheetHeader>
                  <SheetTitle>Filter Recipes</SheetTitle>
                </SheetHeader>
                <div className="mt-6 overflow-y-auto h-[calc(100%-120px)]">
                  <FilterContent />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-card flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={clearAllFilters}>
                    Clear All
                  </Button>
                  <Button className="flex-1" onClick={applyFilters}>
                    Apply Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
            <Button variant="outline" size="sm" className="rounded-full whitespace-nowrap">
              <Sparkles className="w-3 h-3 mr-1" />
              Popular
            </Button>
            <Button variant="outline" size="sm" className="rounded-full whitespace-nowrap">
              <TrendingUp className="w-3 h-3 mr-1" />
              Trending
            </Button>
            <Button variant="outline" size="sm" className="rounded-full whitespace-nowrap">
              <Clock className="w-3 h-3 mr-1" />
              Quick
            </Button>
            <Button variant="outline" size="sm" className="rounded-full whitespace-nowrap">
              <Flame className="w-3 h-3 mr-1" />
              Low Cal
            </Button>
          </div>
        </div>
      </div>

      {/* Content - with proper spacing */}
      <div className="pt-32 lg:pt-36">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Desktop Filters Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-48 bg-card border border-border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3>Filters</h3>
                  {activeFilterCount > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={clearAllFilters}
                      className="text-primary hover:text-primary-hover"
                    >
                      Clear All
                    </Button>
                  )}
                </div>
                <FilterContent />
              </div>
            </aside>

            {/* Recipe Grid */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="mb-1">Recipe Library</h2>
                  <p className="text-muted-foreground">
                    Showing {fullRecipeData.length} delicious recipes
                  </p>
                </div>
                <button className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  Sort by: Popular
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Recipe Cards Grid */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {fullRecipeData.map((recipe) => (
                  <motion.div
                    key={recipe.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      onClick={() => setSelectedRecipe(recipe)}
                      className="w-full"
                    >
                      <MealCard
                        {...recipe}
                        onAddToPlan={(id) => console.log("Add to plan:", id)}
                      />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spacing for mobile */}
      <div className="h-24" />
    </div>
  );
}