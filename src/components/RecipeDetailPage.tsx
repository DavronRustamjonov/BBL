import { useState } from "react";
import { 
  Clock, Users, Flame, Heart, Share2, Plus, ChefHat, 
  Star, Timer, CheckCircle2, Printer, X, Calendar,
  ArrowLeft, TrendingUp, MessageCircle, BookmarkPlus
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Checkbox } from "./ui/checkbox";
import { Separator } from "./ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner@2.0.3";

export interface Recipe {
  id: string;
  name: string;
  image: string;
  calories: number;
  prepTime: number;
  cookTime?: number;
  servings?: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  cuisine?: string;
  rating?: number;
  reviews?: number;
  vitamins: string[];
  description: string;
  tags: string[];
  author?: string;
  ingredients?: Array<{
    item: string;
    amount: string;
    category?: string;
  }>;
  instructions?: Array<{
    step: number;
    text: string;
    time?: number;
    tip?: string;
  }>;
  nutrition?: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
  };
  vitaminBreakdown?: Array<{
    vitamin: string;
    percentage: number;
    amount: string;
  }>;
  tips?: string[];
  variations?: string[];
}

interface RecipeDetailPageProps {
  recipe: Recipe;
  onBack: () => void;
  onAddToPlan?: (recipeId: string, day: string, mealTime: string) => void;
  similarRecipes?: Recipe[];
}

export function RecipeDetailPage({ 
  recipe, 
  onBack, 
  onAddToPlan,
  similarRecipes = []
}: RecipeDetailPageProps) {
  const [savedItems, setSavedItems] = useState(new Set<string>());
  const [checkedIngredients, setCheckedIngredients] = useState(new Set<number>());
  const [servings, setServings] = useState(recipe.servings || 4);
  const [showAddToPlanModal, setShowAddToPlanModal] = useState(false);
  const [showTimerModal, setShowTimerModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedMealTime, setSelectedMealTime] = useState("");
  const [timerMinutes, setTimerMinutes] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const handleSave = () => {
    if (savedItems.has(recipe.id)) {
      setSavedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(recipe.id);
        return newSet;
      });
      toast.success("Recipe removed from saved items");
    } else {
      setSavedItems(prev => new Set(prev).add(recipe.id));
      toast.success("Recipe saved successfully!");
    }
  };

  const handleShare = () => {
    toast.success("Link copied to clipboard!");
  };

  const handlePrint = () => {
    window.print();
    toast.success("Opening print dialog...");
  };

  const toggleIngredient = (index: number) => {
    setCheckedIngredients(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const handleAddToPlanSubmit = () => {
    if (onAddToPlan && selectedDay && selectedMealTime) {
      onAddToPlan(recipe.id, selectedDay, selectedMealTime);
      setShowAddToPlanModal(false);
      toast.success(`${recipe.name} added to your ${selectedMealTime} plan for ${selectedDay}!`);
    }
  };

  const handleStartTimer = (minutes: number) => {
    setTimerMinutes(minutes);
    setShowTimerModal(true);
    setTimerActive(true);
    toast.success(`Timer started for ${minutes} minutes`);
  };

  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);

  // Default values if not provided
  const ingredients = recipe.ingredients || [
    { item: "Main ingredient 1", amount: "2 cups", category: "Base" },
    { item: "Main ingredient 2", amount: "1 lb", category: "Protein" },
    { item: "Seasoning", amount: "to taste", category: "Spices" },
  ];

  const instructions = recipe.instructions || [
    { step: 1, text: "Prepare all ingredients", time: 5 },
    { step: 2, text: "Cook according to recipe", time: recipe.prepTime || 20 },
    { step: 3, text: "Serve and enjoy", time: 2 },
  ];

  const nutrition = recipe.nutrition || {
    protein: 25,
    carbs: 45,
    fat: 15,
    fiber: 8,
    sugar: 5
  };

  const vitaminBreakdown = recipe.vitaminBreakdown || recipe.vitamins.map((vitamin, idx) => ({
    vitamin,
    percentage: 75 - idx * 10,
    amount: `${(75 - idx * 10) / 10}mg`
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Navbar Space */}
      <div className="h-16 lg:h-20" />

      {/* Hero Section */}
      <div className="relative w-full h-[400px] lg:h-[500px]">
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Back Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/90 dark:bg-card hover:bg-white dark:hover:bg-card/90 text-foreground rounded-full shadow-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSave}
            className={`bg-white/90 dark:bg-card hover:bg-white dark:hover:bg-card/90 rounded-full shadow-lg ${
              savedItems.has(recipe.id) ? "text-destructive" : "text-foreground"
            }`}
          >
            <Heart className={`w-5 h-5 ${savedItems.has(recipe.id) ? "fill-current" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="bg-white/90 dark:bg-card hover:bg-white dark:hover:bg-card/90 text-foreground rounded-full shadow-lg"
          >
            <Share2 className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrint}
            className="bg-white/90 dark:bg-card hover:bg-white dark:hover:bg-card/90 text-foreground rounded-full shadow-lg"
          >
            <Printer className="w-5 h-5" />
          </Button>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-wrap gap-2 mb-3">
              {recipe.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-white/90 dark:bg-card text-foreground">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-white mb-3">{recipe.name}</h1>
            
            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 lg:gap-6 text-white/90">
              {recipe.rating && (
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-warning text-warning" />
                  <span>{recipe.rating}</span>
                  {recipe.reviews && (
                    <span className="text-sm text-white/70">({recipe.reviews} reviews)</span>
                  )}
                </div>
              )}
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{totalTime} min</span>
              </div>
              {recipe.servings && (
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{recipe.servings} servings</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5" />
                <span>{recipe.calories} cal</span>
              </div>
              {recipe.difficulty && (
                <div className="flex items-center gap-2">
                  <ChefHat className="w-5 h-5" />
                  <span>{recipe.difficulty}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-6xl px-4 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <p className="text-muted-foreground">{recipe.description}</p>
              {recipe.author && (
                <p className="text-sm text-muted-foreground mt-3">
                  Recipe by <span className="text-primary">{recipe.author}</span>
                </p>
              )}
            </section>

            {/* Ingredients */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3>Ingredients</h3>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">Servings:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setServings(Math.max(1, servings - 1))}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{servings}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setServings(servings + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {ingredients.map((ingredient, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <Checkbox
                      id={`ingredient-${idx}`}
                      checked={checkedIngredients.has(idx)}
                      onCheckedChange={() => toggleIngredient(idx)}
                      className="mt-1"
                    />
                    <label
                      htmlFor={`ingredient-${idx}`}
                      className={`flex-1 cursor-pointer transition-opacity ${
                        checkedIngredients.has(idx) ? "opacity-50 line-through" : ""
                      }`}
                    >
                      <span className="block">{ingredient.item}</span>
                      <span className="text-sm text-muted-foreground">{ingredient.amount}</span>
                    </label>
                  </div>
                ))}
              </div>
            </section>

            {/* Instructions */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h3 className="mb-6">Step-by-Step Instructions</h3>
              <div className="space-y-6">
                {instructions.map((instruction) => (
                  <div key={instruction.step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      {instruction.step}
                    </div>
                    <div className="flex-1">
                      <p>{instruction.text}</p>
                      {instruction.time && (
                        <div className="flex items-center gap-2 mt-2">
                          <Timer className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{instruction.time} min</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleStartTimer(instruction.time!)}
                            className="ml-2 h-auto py-1"
                          >
                            Start Timer
                          </Button>
                        </div>
                      )}
                      {instruction.tip && (
                        <div className="mt-2 p-3 bg-accent/50 dark:bg-accent/20 rounded-lg text-sm">
                          <span className="text-primary">💡 Tip:</span> {instruction.tip}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Nutrition Information */}
            <section className="bg-card border border-border rounded-2xl p-6">
              <h3 className="mb-6">Nutrition Information</h3>
              <div className="text-sm text-muted-foreground mb-4">Per serving</div>
              
              {/* Macros */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
                <div className="bg-accent/20 dark:bg-accent/10 rounded-lg p-4 text-center">
                  <div className="text-2xl text-primary">{recipe.calories}</div>
                  <div className="text-sm text-muted-foreground">Calories</div>
                </div>
                <div className="bg-accent/20 dark:bg-accent/10 rounded-lg p-4 text-center">
                  <div className="text-2xl text-primary">{nutrition.protein}g</div>
                  <div className="text-sm text-muted-foreground">Protein</div>
                </div>
                <div className="bg-accent/20 dark:bg-accent/10 rounded-lg p-4 text-center">
                  <div className="text-2xl text-primary">{nutrition.carbs}g</div>
                  <div className="text-sm text-muted-foreground">Carbs</div>
                </div>
                <div className="bg-accent/20 dark:bg-accent/10 rounded-lg p-4 text-center">
                  <div className="text-2xl text-primary">{nutrition.fat}g</div>
                  <div className="text-sm text-muted-foreground">Fat</div>
                </div>
                <div className="bg-accent/20 dark:bg-accent/10 rounded-lg p-4 text-center">
                  <div className="text-2xl text-primary">{nutrition.fiber}g</div>
                  <div className="text-sm text-muted-foreground">Fiber</div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Vitamin Breakdown */}
              <h4 className="mb-4">Vitamin & Mineral Content</h4>
              <div className="space-y-4">
                {vitaminBreakdown.map((vitamin) => (
                  <div key={vitamin.vitamin}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span>{vitamin.vitamin}</span>
                      <span className="text-muted-foreground">{vitamin.percentage}% • {vitamin.amount}</span>
                    </div>
                    <Progress value={vitamin.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </section>

            {/* Tips & Variations */}
            {(recipe.tips || recipe.variations) && (
              <section className="bg-card border border-border rounded-2xl p-6">
                {recipe.tips && (
                  <div className="mb-6">
                    <h4 className="mb-4">Chef's Tips</h4>
                    <ul className="space-y-2">
                      {recipe.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {recipe.variations && recipe.tips && <Separator className="my-6" />}
                {recipe.variations && (
                  <div>
                    <h4 className="mb-4">Variations</h4>
                    <ul className="space-y-2">
                      {recipe.variations.map((variation, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <TrendingUp className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                          <span>{variation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* CTA Card */}
              <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setShowAddToPlanModal(true)}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add to Plan
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full"
                  onClick={() => setShowTimerModal(true)}
                >
                  <Timer className="w-5 h-5 mr-2" />
                  Cooking Timer
                </Button>
              </div>

              {/* Similar Recipes */}
              {similarRecipes.length > 0 && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h4 className="mb-4">Similar Recipes</h4>
                  <div className="space-y-4">
                    {similarRecipes.slice(0, 3).map((similar) => (
                      <button
                        key={similar.id}
                        className="w-full flex gap-3 hover:bg-accent/50 dark:hover:bg-accent/20 p-2 rounded-lg transition-colors"
                      >
                        <img 
                          src={similar.image} 
                          alt={similar.name}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1 text-left">
                          <p className="line-clamp-2 mb-1">{similar.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{similar.prepTime} min</span>
                            <Flame className="w-3 h-3 ml-2" />
                            <span>{similar.calories} cal</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews Section */}
              {recipe.reviews && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4>Reviews</h4>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-warning text-warning" />
                      <span>{recipe.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Based on {recipe.reviews} reviews
                  </p>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Read Reviews
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-2xl z-50">
        <div className="flex gap-3">
          <Button
            size="lg"
            className="flex-1"
            onClick={() => setShowAddToPlanModal(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add to Plan
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => setShowTimerModal(true)}
          >
            <Timer className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Add to Plan Modal */}
      <Dialog open={showAddToPlanModal} onOpenChange={setShowAddToPlanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add to Your Meal Plan</DialogTitle>
            <DialogDescription>
              Choose when you'd like to have this meal
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label className="text-sm mb-2 block">Day</label>
              <Select value={selectedDay} onValueChange={setSelectedDay}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a day" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Monday">Monday</SelectItem>
                  <SelectItem value="Tuesday">Tuesday</SelectItem>
                  <SelectItem value="Wednesday">Wednesday</SelectItem>
                  <SelectItem value="Thursday">Thursday</SelectItem>
                  <SelectItem value="Friday">Friday</SelectItem>
                  <SelectItem value="Saturday">Saturday</SelectItem>
                  <SelectItem value="Sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm mb-2 block">Meal Time</label>
              <Select value={selectedMealTime} onValueChange={setSelectedMealTime}>
                <SelectTrigger>
                  <SelectValue placeholder="Select meal time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Breakfast">Breakfast</SelectItem>
                  <SelectItem value="Lunch">Lunch</SelectItem>
                  <SelectItem value="Dinner">Dinner</SelectItem>
                  <SelectItem value="Snack">Snack</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              className="w-full" 
              onClick={handleAddToPlanSubmit}
              disabled={!selectedDay || !selectedMealTime}
            >
              <Calendar className="w-4 h-4 mr-2" />
              Add to Plan
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Timer Modal */}
      <Dialog open={showTimerModal} onOpenChange={setShowTimerModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cooking Timer</DialogTitle>
            <DialogDescription>
              Set a timer to keep track of your cooking
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="grid grid-cols-3 gap-3">
              <Button variant="outline" onClick={() => setTimerMinutes(5)}>5 min</Button>
              <Button variant="outline" onClick={() => setTimerMinutes(10)}>10 min</Button>
              <Button variant="outline" onClick={() => setTimerMinutes(15)}>15 min</Button>
              <Button variant="outline" onClick={() => setTimerMinutes(20)}>20 min</Button>
              <Button variant="outline" onClick={() => setTimerMinutes(30)}>30 min</Button>
              <Button variant="outline" onClick={() => setTimerMinutes(45)}>45 min</Button>
            </div>
            <Button className="w-full" onClick={() => {
              if (timerMinutes > 0) {
                setTimerActive(true);
                toast.success(`Timer set for ${timerMinutes} minutes`);
                setShowTimerModal(false);
              }
            }}>
              <Timer className="w-4 h-4 mr-2" />
              Start Timer ({timerMinutes} min)
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
