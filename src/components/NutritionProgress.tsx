import { Progress } from "./ui/progress";
import { motion } from "motion/react";

interface NutritionProgressProps {
  protein: number;
  carbs: number;
  fat: number;
  vitamins: number;
}

export function NutritionProgress({ protein, carbs, fat, vitamins }: NutritionProgressProps) {
  const nutrients = [
    { name: "Protein", value: protein, color: "bg-primary", max: 100 },
    { name: "Carbs", value: carbs, color: "bg-secondary", max: 100 },
    { name: "Fat", value: fat, color: "bg-chart-3", max: 100 },
    { name: "Vitamins", value: vitamins, color: "bg-chart-4", max: 100 },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-muted-foreground">Daily Nutrition Balance</h3>
      <div className="space-y-3">
        {nutrients.map((nutrient, index) => (
          <motion.div
            key={nutrient.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex justify-between mb-1">
              <span className="text-sm text-foreground">{nutrient.name}</span>
              <span className="text-sm text-muted-foreground">{nutrient.value}%</span>
            </div>
            <Progress value={nutrient.value} className="h-2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
