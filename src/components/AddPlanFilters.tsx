import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FilterCategory {
  label: string;
  options: string[];
}

interface AddPlanFiltersProps {
  filters: {
    goals: FilterCategory;
    conditions: FilterCategory;
    vitamins: FilterCategory;
    mealTypes: FilterCategory;
    preferences: FilterCategory;
  };
  activeFilters: {
    goals: string[];
    conditions: string[];
    vitamins: string[];
    mealTypes: string[];
    preferences: string[];
  };
  onFilterChange: (category: string, value: string) => void;
  onClearFilters: () => void;
}

export function AddPlanFilters({
  filters,
  activeFilters,
  onFilterChange,
  onClearFilters,
}: AddPlanFiltersProps) {
  const hasActiveFilters = Object.values(activeFilters).some(
    (arr) => arr.length > 0
  );

  const categories = [
    { key: "goals", ...filters.goals },
    { key: "conditions", ...filters.conditions },
    { key: "vitamins", ...filters.vitamins },
    { key: "mealTypes", ...filters.mealTypes },
    { key: "preferences", ...filters.preferences },
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3>Filters</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-destructive hover:text-destructive"
          >
            Clear All
          </Button>
        )}
      </div>

      <Separator />

      {/* Filter Categories */}
      <ScrollArea className="h-[600px] pr-4">
        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category.key} className="space-y-3">
              <h4 className="text-muted-foreground">{category.label}</h4>
              <div className="space-y-2">
                {category.options.map((option) => {
                  const isActive = activeFilters[
                    category.key as keyof typeof activeFilters
                  ].includes(option);

                  return (
                    <motion.div
                      key={option}
                      layout
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={`${category.key}-${option}`}
                        checked={isActive}
                        onCheckedChange={() =>
                          onFilterChange(category.key, option)
                        }
                      />
                      <Label
                        htmlFor={`${category.key}-${option}`}
                        className="cursor-pointer flex-1"
                      >
                        {option}
                      </Label>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="space-y-2 pt-2 border-t border-border">
          <h4 className="text-sm text-muted-foreground">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {Object.entries(activeFilters).map(([category, values]) =>
                values.map((value) => (
                  <motion.div
                    key={`${category}-${value}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Badge
                      variant="secondary"
                      className="gap-1 pr-1"
                    >
                      {value}
                      <button
                        onClick={() => onFilterChange(category, value)}
                        className="ml-1 hover:text-destructive transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
