import { forwardRef } from "react";
import { Plus, Sparkles, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AIRecommendationCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  vitamins: { name: string; percentage: number }[];
  mealType: string;
  tags: string[];
  onAddToPlan: (id: string) => void;
  isAIRecommended?: boolean;
}

export const AIRecommendationCard = forwardRef<HTMLDivElement, AIRecommendationCardProps>(({
  id,
  name,
  description,
  image,
  calories,
  protein,
  carbs,
  fat,
  vitamins,
  mealType,
  tags,
  onAddToPlan,
  isAIRecommended = true,
}, ref) => {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        {isAIRecommended && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-sm gap-1">
              <Sparkles className="w-3 h-3" />
              AI Pick
            </Badge>
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <Badge variant="secondary" className="backdrop-blur-sm">
            {mealType}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h4 className="mb-1">{name}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>

        {/* Nutrition Info */}
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-xs text-muted-foreground">Calories</div>
            <div className="text-sm text-foreground">{calories}</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-xs text-muted-foreground">Protein</div>
            <div className="text-sm text-foreground">{protein}g</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-xs text-muted-foreground">Carbs</div>
            <div className="text-sm text-foreground">{carbs}g</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-2">
            <div className="text-xs text-muted-foreground">Fat</div>
            <div className="text-sm text-foreground">{fat}g</div>
          </div>
        </div>

        {/* Vitamins */}
        {vitamins.length > 0 && (
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Key Vitamins</div>
            <div className="flex flex-wrap gap-1">
              {vitamins.slice(0, 3).map((vitamin, index) => (
                <span
                  key={index}
                  className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-md"
                >
                  {vitamin.name}: {vitamin.percentage}%
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Add Button */}
        <Button
          onClick={() => onAddToPlan(id)}
          className="w-full rounded-lg gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Add to Plan
        </Button>
      </div>
    </motion.div>
  );
});

AIRecommendationCard.displayName = "AIRecommendationCard";