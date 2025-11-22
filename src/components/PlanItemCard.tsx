import { forwardRef } from "react";
import { GripVertical, Pencil, Trash2, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PlanItemCardProps {
  id: string;
  name: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  vitamins: { name: string; percentage: number }[];
  isAIRecommended?: boolean;
  onEdit: (id: string) => void;
  onRemove: (id: string) => void;
  isDragging?: boolean;
}

export const PlanItemCard = forwardRef<HTMLDivElement, PlanItemCardProps>(({
  id,
  name,
  image,
  calories,
  protein,
  carbs,
  fat,
  vitamins,
  isAIRecommended = false,
  onEdit,
  onRemove,
  isDragging = false,
}, ref) => {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`bg-card border border-border rounded-xl p-4 ${
        isDragging ? "shadow-lg opacity-50" : "shadow-sm"
      } transition-shadow hover:shadow-md`}
    >
      <div className="flex gap-3">
        {/* Drag Handle */}
        <div className="flex-shrink-0 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors">
          <GripVertical className="w-5 h-5 mt-1" />
        </div>

        {/* Image */}
        <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="truncate">{name}</h4>
                {isAIRecommended && (
                  <Badge variant="secondary" className="gap-1 text-xs flex-shrink-0">
                    <Sparkles className="w-3 h-3" />
                    AI
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{calories} calories</p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-1 flex-shrink-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(id)}
                className="h-8 w-8 p-0"
              >
                <Pencil className="w-4 h-4" />
                <span className="sr-only">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove(id)}
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                <span className="sr-only">Remove</span>
              </Button>
            </div>
          </div>

          {/* Nutrition Grid */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-muted/30 rounded px-2 py-1">
              <div className="text-xs text-muted-foreground">Protein</div>
              <div className="text-xs text-foreground">{protein}g</div>
            </div>
            <div className="bg-muted/30 rounded px-2 py-1">
              <div className="text-xs text-muted-foreground">Carbs</div>
              <div className="text-xs text-foreground">{carbs}g</div>
            </div>
            <div className="bg-muted/30 rounded px-2 py-1">
              <div className="text-xs text-muted-foreground">Fat</div>
              <div className="text-xs text-foreground">{fat}g</div>
            </div>
          </div>

          {/* Vitamins */}
          {vitamins.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {vitamins.slice(0, 4).map((vitamin, index) => (
                <span
                  key={index}
                  className="text-xs text-muted-foreground"
                >
                  {vitamin.name}: {vitamin.percentage}%
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
});

PlanItemCard.displayName = "PlanItemCard";