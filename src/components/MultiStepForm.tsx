import { useState } from "react";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FormData {
  age: string;
  gender: string;
  goal: string[];
  healthConditions: string[];
  vitamins: string[];
  dietaryRestrictions: string[];
  prepTime: string;
  cuisine: string[];
}

interface MultiStepFormProps {
  onComplete: (data: FormData) => void;
}

export function MultiStepForm({ onComplete }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    age: "",
    gender: "",
    goal: [],
    healthConditions: [],
    vitamins: [],
    dietaryRestrictions: [],
    prepTime: "30",
    cuisine: [],
  });

  const steps = [
    { title: "Basic Info", id: "basic" },
    { title: "Health Goals", id: "goals" },
    { title: "Health Conditions", id: "conditions" },
    { title: "Vitamin Preferences", id: "vitamins" },
    { title: "Dietary Preferences", id: "dietary" },
  ];

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayValue = (field: keyof FormData, value: string) => {
    const currentArray = formData[field] as string[];
    if (currentArray.includes(value)) {
      updateFormData(
        field,
        currentArray.filter((item) => item !== value)
      );
    } else {
      updateFormData(field, [...currentArray, value]);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CheckboxButton = ({
    value,
    checked,
    onChange,
  }: {
    value: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <button
      type="button"
      onClick={onChange}
      className={`relative px-4 py-3 rounded-xl border-2 transition-all ${
        checked
          ? "border-primary bg-primary/5 text-primary"
          : "border-border bg-white hover:border-primary/50"
      }`}
    >
      {checked && (
        <Check className="w-4 h-4 absolute top-2 right-2 text-primary" />
      )}
      {value}
    </button>
  );

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-8 h-8 lg:w-10 lg:h-10 rounded-full border-2 transition-colors ${
                  index <= currentStep
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-muted-foreground"
                }`}
              >
                {index < currentStep ? (
                  <Check className="w-4 h-4 lg:w-5 lg:h-5" />
                ) : (
                  <span className="text-sm">{index + 1}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-colors ${
                    index < currentStep ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-muted-foreground">
          {steps[currentStep].title}
        </p>
      </div>

      {/* Form Steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="min-h-[400px]"
        >
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <label className="block mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => updateFormData("age", e.target.value)}
                  placeholder="Enter your age"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block mb-2">Gender</label>
                <div className="grid grid-cols-2 gap-4">
                  {["Male", "Female", "Other", "Prefer not to say"].map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => updateFormData("gender", option)}
                        className={`px-4 py-3 rounded-xl border-2 transition-all ${
                          formData.gender === option
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border bg-white hover:border-primary/50"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block mb-4">
                  What are your health goals? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    "Weight Loss",
                    "Weight Gain",
                    "Muscle Building",
                    "Energy Boost",
                    "Better Sleep",
                    "Skin Health",
                    "Hair Health",
                    "Brain Function",
                    "Heart Health",
                    "Height Growth",
                    "Sports Performance",
                    "General Wellness",
                  ].map((goal) => (
                    <CheckboxButton
                      key={goal}
                      value={goal}
                      checked={formData.goal.includes(goal)}
                      onChange={() => toggleArrayValue("goal", goal)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block mb-4">
                  Do you have any health conditions? (Optional)
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    "Diabetes",
                    "Heart Disease",
                    "High Blood Pressure",
                    "Liver Issues",
                    "Stomach Issues",
                    "Cancer",
                    "Thyroid Issues",
                    "Kidney Problems",
                    "Arthritis",
                    "Anemia",
                    "None",
                  ].map((condition) => (
                    <CheckboxButton
                      key={condition}
                      value={condition}
                      checked={formData.healthConditions.includes(condition)}
                      onChange={() =>
                        toggleArrayValue("healthConditions", condition)
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block mb-4">
                  Which vitamins would you like to focus on? (Optional)
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    "Vitamin A",
                    "Vitamin B",
                    "Vitamin C",
                    "Vitamin D",
                    "Vitamin E",
                    "Vitamin K",
                    "Iron",
                    "Calcium",
                    "Omega-3",
                    "Protein",
                    "Fiber",
                    "Antioxidants",
                  ].map((vitamin) => (
                    <CheckboxButton
                      key={vitamin}
                      value={vitamin}
                      checked={formData.vitamins.includes(vitamin)}
                      onChange={() => toggleArrayValue("vitamins", vitamin)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block mb-4">Dietary Restrictions</label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    "Halal",
                    "Vegetarian",
                    "Vegan",
                    "Gluten-Free",
                    "Dairy-Free",
                    "Low-Fat",
                    "Low-Carb",
                    "Keto",
                    "Paleo",
                    "None",
                  ].map((restriction) => (
                    <CheckboxButton
                      key={restriction}
                      value={restriction}
                      checked={formData.dietaryRestrictions.includes(
                        restriction
                      )}
                      onChange={() =>
                        toggleArrayValue("dietaryRestrictions", restriction)
                      }
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2">
                  Preferred Preparation Time: {formData.prepTime} minutes
                </label>
                <input
                  type="range"
                  min="15"
                  max="120"
                  step="15"
                  value={formData.prepTime}
                  onChange={(e) => updateFormData("prepTime", e.target.value)}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>15 min</span>
                  <span>60 min</span>
                  <span>120 min</span>
                </div>
              </div>

              <div>
                <label className="block mb-4">Preferred Cuisines</label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    "American",
                    "Italian",
                    "Mexican",
                    "Asian",
                    "Middle Eastern",
                    "Mediterranean",
                    "Indian",
                    "Japanese",
                    "Thai",
                  ].map((cuisine) => (
                    <CheckboxButton
                      key={cuisine}
                      value={cuisine}
                      checked={formData.cuisine.includes(cuisine)}
                      onChange={() => toggleArrayValue("cuisine", cuisine)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0}
          className="rounded-full"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button onClick={handleNext} className="rounded-full">
          {currentStep === steps.length - 1 ? (
            "Get Recommendations"
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
