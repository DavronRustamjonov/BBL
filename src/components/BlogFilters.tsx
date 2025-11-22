import { useState } from "react";
import { 
  BookOpen, 
  Activity, 
  Heart, 
  Pill, 
  Brain, 
  ChefHat, 
  Lightbulb,
  ChevronDown,
  Calendar,
  TrendingUp,
  X
} from "lucide-react";
import { Button } from "./ui/button";

interface BlogFiltersProps {
  selectedCategories: string[];
  selectedTags: string[];
  selectedSort: string;
  onCategoriesChange: (categories: string[]) => void;
  onTagsChange: (tags: string[]) => void;
  onSortChange: (sort: string) => void;
  onReset: () => void;
}

export function BlogFilters({
  selectedCategories,
  selectedTags,
  selectedSort,
  onCategoriesChange,
  onTagsChange,
  onSortChange,
  onReset,
}: BlogFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "categories",
    "tags",
    "sort",
  ]);

  const categories = [
    { name: "Nutrition", icon: BookOpen },
    { name: "Fitness", icon: Activity },
    { name: "Health", icon: Heart },
    { name: "Supplements", icon: Pill },
    { name: "AI in Food", icon: Brain },
    { name: "Recipes", icon: ChefHat },
    { name: "Tips", icon: Lightbulb },
  ];

  const tags = [
    "Halal",
    "Low-carb",
    "High-protein",
    "Gluten-free",
    "Vegan",
    "Energy Boost",
    "Weight Loss",
    "Muscle Gain",
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First", icon: Calendar },
    { value: "popular", label: "Most Popular", icon: TrendingUp },
    { value: "trending", label: "Trending", icon: TrendingUp },
    { value: "recommended", label: "Recommended", icon: Heart },
  ];

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoriesChange([...selectedCategories, category]);
    }
  };

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  const totalFilters = selectedCategories.length + selectedTags.length + (selectedSort !== "newest" ? 1 : 0);

  return (
    <div className="w-full lg:w-60 bg-white dark:bg-[#0F1724] rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-[#F3F4F6] dark:bg-[#0F1724]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-foreground">Filters</h3>
          {totalFilters > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary/20 dark:bg-primary/30 text-primary text-xs">
              {totalFilters}
            </span>
          )}
        </div>
        {totalFilters > 0 && (
          <Button
            onClick={onReset}
            variant="ghost"
            size="sm"
            className="w-full justify-center text-sm text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4 mr-1" />
            Reset All
          </Button>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Categories */}
        <div>
          <button
            onClick={() => toggleSection("categories")}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span className="font-medium">Categories</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.includes("categories") ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedSections.includes("categories") && (
            <div className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                const isSelected = selectedCategories.includes(category.name);
                return (
                  <label
                    key={category.name}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                      isSelected
                        ? "bg-primary/10 dark:bg-primary/20"
                        : "hover:bg-muted dark:hover:bg-[#1F2937]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleCategoryToggle(category.name)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <Icon className={`w-4 h-4 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                      {category.name}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <button
            onClick={() => toggleSection("tags")}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span className="font-medium">Popular Tags</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.includes("tags") ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedSections.includes("tags") && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => handleTagToggle(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      isSelected
                        ? "bg-[#16A34A]/20 dark:bg-[#16A34A]/30 text-[#16A34A] border border-[#16A34A]/40"
                        : "bg-muted dark:bg-[#1F2937] text-muted-foreground hover:bg-muted-hover border border-transparent"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sort By */}
        <div>
          <button
            onClick={() => toggleSection("sort")}
            className="flex items-center justify-between w-full mb-3 text-foreground hover:text-primary transition-colors"
          >
            <span className="font-medium">Sort By</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.includes("sort") ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedSections.includes("sort") && (
            <div className="space-y-1">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedSort === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => onSortChange(option.value)}
                    className={`flex items-center gap-2 w-full p-2 rounded-lg text-left transition-all ${
                      isSelected
                        ? "bg-primary/10 dark:bg-primary/20 text-primary"
                        : "text-foreground hover:bg-muted dark:hover:bg-[#1F2937]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
