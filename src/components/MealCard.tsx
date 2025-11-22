import { Clock, Flame, Plus, Apple, Heart, Leaf, Moon } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MealCardProps {
  id: string;
  name: string;
  image: string;
  calories: number;
  prepTime: number;
  vitamins: string[];
  description: string;
  tags: string[];
  onAddToPlan: (id: string) => void;
}

const vitaminIcons: Record<string, any> = {
  "Vitamin A": Apple,
  "Vitamin C": Apple,
  "Vitamin D": Apple,
  "Vitamin E": Apple,
  "Vitamin K": Leaf,
  Protein: Heart,
  Fiber: Leaf,
  Iron: Heart,
  Calcium: Heart,
  "Omega-3": Heart,
};

export function MealCard({
  id,
  name,
  image,
  calories,
  prepTime,
  vitamins,
  description,
  tags,
  onAddToPlan,
}: MealCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-border"
    >
      {/* Image */}
      <div className="relative h-48 lg:h-56 overflow-hidden bg-muted">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-card/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
          <Flame className="w-4 h-4 text-secondary" />
          <span className="text-sm">{calories} kcal</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 lg:p-5">
        <h3 className="mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        {/* Vitamins */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">Rich in:</p>
          <div className="flex flex-wrap gap-2">
            {vitamins.slice(0, 4).map((vitamin) => {
              const Icon = vitaminIcons[vitamin] || Apple;
              return (
                <div
                  key={vitamin}
                  className="flex items-center gap-1 bg-primary/5 text-primary px-2 py-1 rounded-lg text-xs"
                >
                  <Icon className="w-3 h-3" />
                  <span>{vitamin}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            <span>{prepTime} min</span>
          </div>
          {tags.slice(0, 2).map((tag) => (
            <div
              key={tag}
              className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full"
            >
              {tag}
            </div>
          ))}
        </div>

        {/* Add Button */}
        <Button
          onClick={() => onAddToPlan(id)}
          className="w-full rounded-xl"
          variant="outline"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add to Plan
        </Button>
      </div>
    </motion.div>
  );
}