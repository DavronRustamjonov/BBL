import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Sparkles, 
  Utensils, 
  Clock, 
  Flame, 
  Heart,
  Activity,
  Apple,
  ChefHat,
  Filter as FilterIcon
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Slider } from "./ui/slider";
import { ScrollArea } from "./ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "./ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export interface FilterPanelFilters {
  goals: string[];
  conditions: string[];
  vitamins: string[];
  preferences: string[];
  cuisine: string[];
  time: string;
  calories: [number, number];
}

interface FilterPanelProps {
  variant?: "desktop" | "mobile" | "expanded" | "collapsed";
  filters: FilterPanelFilters;
  onFiltersChange: (filters: FilterPanelFilters) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
  resultCount?: number;
  showResultCount?: boolean;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const filterOptions = {
  goals: {
    label: "Health Goals",
    icon: Heart,
    options: [
      "Lose Weight",
      "Gain Muscle",
      "Maintain Weight",
      "Boost Energy",
      "Detox",
      "Heart Health",
      "Brain Health",
    ],
  },
  conditions: {
    label: "Health Conditions",
    icon: Activity,
    options: [
      "Heart Disease",
      "Diabetes",
      "Hypertension",
      "High Cholesterol",
      "Liver Disease",
      "Stomach Issues",
      "Cancer Prevention",
    ],
  },
  vitamins: {
    label: "Key Vitamins & Nutrients",
    icon: Apple,
    options: [
      "Vitamin A",
      "Vitamin B Complex",
      "Vitamin C",
      "Vitamin D",
      "Vitamin E",
      "Vitamin K",
      "Omega-3",
      "Iron",
      "Calcium",
      "Magnesium",
    ],
  },
  preferences: {
    label: "Dietary Preferences",
    icon: Utensils,
    options: [
      "Halal",
      "Vegetarian",
      "Vegan",
      "Gluten-Free",
      "Dairy-Free",
      "Low-Fat",
      "Low-Carb",
      "High-Protein",
      "Keto",
      "Paleo",
    ],
  },
  cuisine: {
    label: "Cuisine Type",
    icon: ChefHat,
    options: [
      "Mediterranean",
      "Asian",
      "Middle Eastern",
      "Indian",
      "Mexican",
      "Italian",
      "American",
      "African",
    ],
  },
  time: {
    label: "Preparation Time",
    icon: Clock,
    options: ["Under 15 min", "15-30 min", "30-60 min", "Over 60 min"],
  },
};

function FilterChipGroup({
  label,
  icon: Icon,
  options,
  selected,
  onToggle,
}: {
  label: string;
  icon: any;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="bg-primary/10 p-1.5 rounded-lg">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <Label className="text-foreground">{label}</Label>
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <motion.button
              key={option}
              onClick={() => onToggle(option)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                px-3 py-1.5 rounded-lg text-sm transition-all border
                ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card border-border text-foreground hover:border-primary/50 hover:bg-primary/5"
                }
              `}
            >
              {option}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function CalorieSlider({
  value,
  onChange,
}: {
  value: [number, number];
  onChange: (value: [number, number]) => void;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="bg-primary/10 p-1.5 rounded-lg">
          <Flame className="w-4 h-4 text-primary" />
        </div>
        <Label className="text-foreground">Calorie Range (per meal)</Label>
      </div>
      <div className="space-y-4">
        <Slider
          min={0}
          max={1000}
          step={50}
          value={value}
          onValueChange={(val) => onChange(val as [number, number])}
          className="w-full"
        />
        <div className="flex items-center justify-between text-sm">
          <div className="px-3 py-1.5 bg-muted rounded-lg">
            <span className="text-muted-foreground">Min: </span>
            <span className="text-foreground">{value[0]} cal</span>
          </div>
          <div className="px-3 py-1.5 bg-muted rounded-lg">
            <span className="text-muted-foreground">Max: </span>
            <span className="text-foreground">{value[1]} cal</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterPanelContent({
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearFilters,
  resultCount,
  showResultCount,
}: Omit<FilterPanelProps, "variant" | "isOpen" | "onOpenChange">) {
  const totalFiltersCount =
    filters.goals.length +
    filters.conditions.length +
    filters.vitamins.length +
    filters.preferences.length +
    filters.cuisine.length +
    (filters.time ? 1 : 0) +
    (filters.calories[0] > 0 || filters.calories[1] < 1000 ? 1 : 0);

  const hasActiveFilters = totalFiltersCount > 0;

  const toggleFilter = (category: keyof FilterPanelFilters, value: string) => {
    const currentArray = filters[category];
    if (Array.isArray(currentArray)) {
      if (currentArray.includes(value)) {
        onFiltersChange({
          ...filters,
          [category]: currentArray.filter((item) => item !== value),
        });
      } else {
        onFiltersChange({
          ...filters,
          [category]: [...currentArray, value],
        });
      }
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="space-y-4 pb-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <FilterIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-foreground">Filters</h3>
              {totalFiltersCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {totalFiltersCount} filter{totalFiltersCount !== 1 ? "s" : ""} selected
                </p>
              )}
            </div>
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-destructive hover:text-destructive gap-2"
            >
              <X className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>

        {/* Active Filter Pills */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {Object.entries(filters).map(([category, values]) => {
                if (category === "calories") {
                  const [min, max] = values as [number, number];
                  if (min > 0 || max < 1000) {
                    return (
                      <motion.div
                        key="calories"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Badge variant="secondary" className="gap-1 pr-1">
                          {min}-{max} cal
                          <button
                            onClick={() =>
                              onFiltersChange({
                                ...filters,
                                calories: [0, 1000],
                              })
                            }
                            className="ml-1 hover:text-destructive transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      </motion.div>
                    );
                  }
                } else if (category === "time" && values) {
                  return (
                    <motion.div
                      key="time"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Badge variant="secondary" className="gap-1 pr-1">
                        {values}
                        <button
                          onClick={() =>
                            onFiltersChange({
                              ...filters,
                              time: "",
                            })
                          }
                          className="ml-1 hover:text-destructive transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    </motion.div>
                  );
                } else if (Array.isArray(values)) {
                  return values.map((value) => (
                    <motion.div
                      key={`${category}-${value}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                    >
                      <Badge variant="secondary" className="gap-1 pr-1">
                        {value}
                        <button
                          onClick={() =>
                            toggleFilter(category as keyof FilterPanelFilters, value)
                          }
                          className="ml-1 hover:text-destructive transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    </motion.div>
                  ));
                }
                return null;
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Filter Groups */}
      <ScrollArea className="flex-1 py-6">
        <div className="space-y-6 pr-4">
          {/* Goals */}
          <FilterChipGroup
            label={filterOptions.goals.label}
            icon={filterOptions.goals.icon}
            options={filterOptions.goals.options}
            selected={filters.goals}
            onToggle={(value) => toggleFilter("goals", value)}
          />

          <Separator />

          {/* Conditions */}
          <FilterChipGroup
            label={filterOptions.conditions.label}
            icon={filterOptions.conditions.icon}
            options={filterOptions.conditions.options}
            selected={filters.conditions}
            onToggle={(value) => toggleFilter("conditions", value)}
          />

          <Separator />

          {/* Vitamins */}
          <FilterChipGroup
            label={filterOptions.vitamins.label}
            icon={filterOptions.vitamins.icon}
            options={filterOptions.vitamins.options}
            selected={filters.vitamins}
            onToggle={(value) => toggleFilter("vitamins", value)}
          />

          <Separator />

          {/* Preferences */}
          <FilterChipGroup
            label={filterOptions.preferences.label}
            icon={filterOptions.preferences.icon}
            options={filterOptions.preferences.options}
            selected={filters.preferences}
            onToggle={(value) => toggleFilter("preferences", value)}
          />

          <Separator />

          {/* Cuisine */}
          <FilterChipGroup
            label={filterOptions.cuisine.label}
            icon={filterOptions.cuisine.icon}
            options={filterOptions.cuisine.options}
            selected={filters.cuisine}
            onToggle={(value) => toggleFilter("cuisine", value)}
          />

          <Separator />

          {/* Time */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-1.5 rounded-lg">
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <Label className="text-foreground">{filterOptions.time.label}</Label>
            </div>
            <Select
              value={filters.time}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, time: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select preparation time" />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.time.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Calories */}
          <CalorieSlider
            value={filters.calories}
            onChange={(value) =>
              onFiltersChange({ ...filters, calories: value })
            }
          />
        </div>
      </ScrollArea>

      {/* Apply Button */}
      <div className="pt-4 border-t border-border space-y-3">
        {showResultCount && resultCount !== undefined && (
          <div className="text-center text-sm text-muted-foreground">
            {resultCount} meal{resultCount !== 1 ? "s" : ""} found
          </div>
        )}
        <Button
          onClick={onApplyFilters}
          disabled={!hasActiveFilters}
          className="w-full h-12 gap-2 shadow-lg hover:shadow-xl transition-shadow"
          size="lg"
        >
          <Sparkles className="w-5 h-5" />
          {hasActiveFilters ? "Generate Recommended Meals" : "Select Filters to Continue"}
        </Button>
        {!hasActiveFilters && (
          <p className="text-xs text-muted-foreground text-center">
            Choose at least one filter to get personalized recommendations
          </p>
        )}
      </div>
    </div>
  );
}

export function FilterPanel(props: FilterPanelProps) {
  const { variant = "desktop", isOpen, onOpenChange } = props;

  // Desktop/Expanded view
  if (variant === "desktop" || variant === "expanded") {
    return (
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm h-fit sticky top-24">
        <FilterPanelContent {...props} />
      </div>
    );
  }

  // Mobile drawer view
  if (variant === "mobile") {
    return (
      <Sheet open={isOpen} onOpenChange={onOpenChange}>
        <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl p-0">
          <div className="h-full flex flex-col p-6">
            <SheetHeader className="pb-4">
              <SheetTitle>Filter Meals</SheetTitle>
              <SheetDescription>
                Customize your meal recommendations based on your preferences
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 -mx-6 px-6">
              <FilterPanelContent {...props} />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  // Collapsed view (for future use)
  return null;
}
