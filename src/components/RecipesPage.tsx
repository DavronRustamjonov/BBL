import { useState } from "react";
import { Search, Filter, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { MealCard } from "./MealCard";
import { FilterSidebar } from "./FilterSidebar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface RecipesPageProps {
  onGetStarted: () => void;
}

// Extended mock recipes data
const allRecipes = [
  {
    id: "1",
    name: "Mediterranean Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWlub2ElMjBzYWxhZHxlbnwxfHx8fDE3NjMzNzMyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 420,
    prepTime: 25,
    vitamins: ["Vitamin C", "Protein", "Fiber", "Iron"],
    description: "A nutritious bowl packed with quinoa, fresh vegetables, and Mediterranean flavors.",
    tags: ["Vegetarian", "Gluten-Free", "Heart Healthy"],
  },
  {
    id: "2",
    name: "Grilled Salmon with Vegetables",
    image: "https://images.unsplash.com/photo-1633524792246-f25f5b0d66dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjM0NDc2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 380,
    prepTime: 30,
    vitamins: ["Omega-3", "Vitamin D", "Protein", "Vitamin B"],
    description: "Perfectly grilled salmon fillet served with roasted seasonal vegetables.",
    tags: ["High-Protein", "Omega-3 Rich", "Keto"],
  },
  {
    id: "3",
    name: "Berry Protein Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1602234382521-610b2abf9029?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHN8ZW58MXx8fHwxNzYzNDAzMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 320,
    prepTime: 10,
    vitamins: ["Vitamin C", "Antioxidants", "Protein", "Fiber"],
    description: "A refreshing smoothie bowl topped with fresh berries and granola.",
    tags: ["Vegetarian", "Quick", "Post-Workout"],
  },
  {
    id: "4",
    name: "Grilled Chicken Salad",
    image: "https://images.unsplash.com/photo-1729719930735-facc270d42a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwc2FsYWQlMjBoZWFsdGh5fGVufDF8fHx8MTc2MzQ2MzY3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 350,
    prepTime: 20,
    vitamins: ["Protein", "Vitamin A", "Vitamin C", "Fiber"],
    description: "Fresh mixed greens with grilled chicken breast and light vinaigrette.",
    tags: ["High-Protein", "Low-Carb", "Halal"],
  },
  {
    id: "5",
    name: "Berry Oatmeal Bowl",
    image: "https://images.unsplash.com/photo-1602682822546-09bc5623461e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYXRtZWFsJTIwYnJlYWtmYXN0JTIwYmVycmllc3xlbnwxfHx8fDE3NjM0NjM2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 280,
    prepTime: 15,
    vitamins: ["Fiber", "Iron", "Vitamin C", "Antioxidants"],
    description: "Warm oatmeal topped with fresh berries, nuts, and a drizzle of honey.",
    tags: ["Vegetarian", "Heart Healthy", "Energy Boost"],
  },
  {
    id: "6",
    name: "Vegetable Stir Fry",
    image: "https://images.unsplash.com/photo-1464500650248-1a4b45debb9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFibGUlMjBzdGlyJTIwZnJ5fGVufDF8fHx8MTc2MzM4ODA4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 220,
    prepTime: 20,
    vitamins: ["Vitamin A", "Vitamin C", "Fiber", "Iron"],
    description: "Colorful mix of crisp vegetables stir-fried with Asian-inspired sauce.",
    tags: ["Vegan", "Low-Calorie", "Quick"],
  },
  {
    id: "7",
    name: "Healthy Buddha Bowl",
    image: "https://images.unsplash.com/photo-1621156970483-cc0960ec7f0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMGJvd2x8ZW58MXx8fHwxNzYzNDYwODI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 450,
    prepTime: 30,
    vitamins: ["Protein", "Fiber", "Vitamin K", "Iron"],
    description: "A complete meal bowl with grains, protein, and fresh vegetables.",
    tags: ["Vegetarian", "Balanced", "Halal"],
  },
  {
    id: "8",
    name: "Avocado Toast Deluxe",
    image: "https://images.unsplash.com/photo-1551888645-5ec881101c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3QlMjBoZWFsdGh5fGVufDF8fHx8MTc2MzM4MjU3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    calories: 340,
    prepTime: 10,
    vitamins: ["Vitamin E", "Fiber", "Protein", "Omega-3"],
    description: "Whole grain toast topped with creamy avocado and poached eggs.",
    tags: ["Vegetarian", "Quick", "Brain Food"],
  },
  {
    id: "9",
    name: "Lentil Curry Bowl",
    image: "https://images.unsplash.com/photo-1588566565463-180a5b2090d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 390,
    prepTime: 35,
    vitamins: ["Protein", "Fiber", "Iron", "Vitamin A"],
    description: "Hearty lentil curry with aromatic spices and fresh herbs.",
    tags: ["Vegan", "High-Fiber", "Halal"],
  },
  {
    id: "10",
    name: "Greek Yogurt Parfait",
    image: "https://images.unsplash.com/photo-1603301480571-51f1838a4b5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 250,
    prepTime: 5,
    vitamins: ["Protein", "Calcium", "Vitamin D", "Probiotics"],
    description: "Layered Greek yogurt with granola, berries, and honey.",
    tags: ["Vegetarian", "Quick", "Probiotic"],
  },
  {
    id: "11",
    name: "Tuna Poke Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 410,
    prepTime: 20,
    vitamins: ["Omega-3", "Protein", "Vitamin B", "Iron"],
    description: "Fresh tuna with rice, avocado, and sesame soy dressing.",
    tags: ["High-Protein", "Omega-3 Rich", "Low-Carb"],
  },
  {
    id: "12",
    name: "Cauliflower Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    calories: 310,
    prepTime: 40,
    vitamins: ["Vitamin C", "Fiber", "Calcium", "Protein"],
    description: "Low-carb cauliflower crust pizza with fresh toppings.",
    tags: ["Vegetarian", "Low-Carb", "Gluten-Free"],
  }
];

const filterOptions = {
  goals: ["Weight Loss", "Weight Gain", "Muscle Building", "Energy Boost", "Heart Health"],
  conditions: ["Diabetes", "Heart Disease", "High Blood Pressure", "Digestive Issues", "None"],
  vitamins: ["Vitamin A", "Vitamin C", "Vitamin D", "Protein", "Fiber", "Omega-3", "Iron"],
  prepTime: ["Any", "Under 15 min", "Under 30 min", "Under 60 min"],
  cuisines: ["Mediterranean", "Asian", "American", "Italian", "Mexican", "Middle Eastern"],
  dietary: ["Vegetarian", "Vegan", "Halal", "Gluten-Free", "Keto", "Low-Carb", "High-Protein"],
};

export function RecipesPage({ onGetStarted }: RecipesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    goals: [] as string[],
    conditions: [] as string[],
    vitamins: [] as string[],
    prepTime: "Any",
    cuisines: [] as string[],
    dietary: [] as string[],
  });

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
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-primary">Recipe Library</span>
            </div>
            <h1 className="mb-6">Discover Healthy & Delicious Recipes</h1>
            <p className="text-muted-foreground mb-8">
              Browse our curated collection of nutritious meals tailored to your health goals, 
              dietary preferences, and nutritional needs.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 lg:py-12 bg-white border-b border-border sticky top-16 lg:top-20 z-40">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search recipes by name, ingredient, or tag..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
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
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block">
              <div className="sticky top-48">
                <FilterSidebar
                  filters={filterOptions}
                  activeFilters={activeFilters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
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

            {/* Recipe Grid */}
            <div className="lg:col-span-3">
              {/* Category Tabs */}
              <Tabs defaultValue="all" className="mb-8">
                <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
                  <TabsTrigger value="all">All Recipes</TabsTrigger>
                  <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
                  <TabsTrigger value="lunch">Lunch</TabsTrigger>
                  <TabsTrigger value="dinner">Dinner</TabsTrigger>
                  <TabsTrigger value="snacks">Snacks</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-6">
                  <div className="mb-6 flex items-center justify-between">
                    <p className="text-muted-foreground">
                      Showing {allRecipes.length} recipes
                    </p>
                    <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      Sort by: Popular
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {allRecipes.map((recipe) => (
                      <MealCard
                        key={recipe.id}
                        {...recipe}
                        onAddToPlan={handleAddToPlan}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="breakfast" className="mt-6">
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {allRecipes.slice(2, 5).map((recipe) => (
                      <MealCard
                        key={recipe.id}
                        {...recipe}
                        onAddToPlan={handleAddToPlan}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="lunch" className="mt-6">
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {allRecipes.slice(0, 4).map((recipe) => (
                      <MealCard
                        key={recipe.id}
                        {...recipe}
                        onAddToPlan={handleAddToPlan}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="dinner" className="mt-6">
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {allRecipes.slice(1, 7).map((recipe) => (
                      <MealCard
                        key={recipe.id}
                        {...recipe}
                        onAddToPlan={handleAddToPlan}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="snacks" className="mt-6">
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {allRecipes.slice(2, 6).map((recipe) => (
                      <MealCard
                        key={recipe.id}
                        {...recipe}
                        onAddToPlan={handleAddToPlan}
                      />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/20 rounded-3xl p-8 lg:p-16 text-center">
            <h2 className="mb-4">Want Personalized Recommendations?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let our AI create a custom meal plan based on your unique health profile and preferences
            </p>
            <Button onClick={onGetStarted} size="lg" className="rounded-full">
              Get Personalized Plan
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
