import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";

type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

interface WeekDaySelectorProps {
  currentDay: DayOfWeek;
  onDayChange: (day: DayOfWeek) => void;
  onPreviousDay: () => void;
  onNextDay: () => void;
  language?: "en" | "uz" | "ru";
  showNavigationButtons?: boolean;
  className?: string;
}

// Multilingual day names
const dayTranslations = {
  en: {
    Monday: "Mon",
    Tuesday: "Tue",
    Wednesday: "Wed",
    Thursday: "Thu",
    Friday: "Fri",
    Saturday: "Sat",
    Sunday: "Sun",
  },
  uz: {
    Monday: "Dush",
    Tuesday: "Sesh",
    Wednesday: "Chor",
    Thursday: "Pay",
    Friday: "Jum",
    Saturday: "Shan",
    Sunday: "Yak",
  },
  ru: {
    Monday: "Пн",
    Tuesday: "Вт",
    Wednesday: "Ср",
    Thursday: "Чт",
    Friday: "Пт",
    Saturday: "Сб",
    Sunday: "Вс",
  },
};

// Full day names for accessibility
const fullDayNames = {
  en: {
    Monday: "Monday",
    Tuesday: "Tuesday",
    Wednesday: "Wednesday",
    Thursday: "Thursday",
    Friday: "Friday",
    Saturday: "Saturday",
    Sunday: "Sunday",
  },
  uz: {
    Monday: "Dushanba",
    Tuesday: "Seshanba",
    Wednesday: "Chorshanba",
    Thursday: "Payshanba",
    Friday: "Juma",
    Saturday: "Shanba",
    Sunday: "Yakshanba",
  },
  ru: {
    Monday: "Понедельник",
    Tuesday: "Вторник",
    Wednesday: "Среда",
    Thursday: "Четверг",
    Friday: "Пятница",
    Saturday: "Суббота",
    Sunday: "Воскресенье",
  },
};

const daysOfWeek: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function WeekDaySelector({
  currentDay,
  onDayChange,
  onPreviousDay,
  onNextDay,
  language = "en",
  showNavigationButtons = true,
  className = "",
}: WeekDaySelectorProps) {
  const dayLabels = dayTranslations[language];
  const fullNames = fullDayNames[language];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Previous Day Button */}
      {showNavigationButtons && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onPreviousDay}
          className="h-10 w-10 p-0 flex-shrink-0"
          aria-label="Previous day"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
      )}

      {/* Day Buttons Container with Auto-Wrap */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-center gap-2 p-1">
          {daysOfWeek.map((day) => {
            const isSelected = currentDay === day;
            
            return (
              <motion.div
                key={day}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 30,
                }}
              >
                <Button
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => onDayChange(day)}
                  className={`
                    relative
                    min-w-[64px] 
                    h-10
                    px-3
                    rounded-lg
                    transition-all 
                    duration-200
                    touch-manipulation
                    hover:scale-105
                    active:scale-95
                    ${isSelected ? 'shadow-md shadow-primary/20' : 'hover:shadow-sm'}
                    ${isSelected ? 'ring-2 ring-primary/20' : ''}
                    
                    /* Mobile: minimum 40px touch target */
                    min-h-[40px]
                    
                    /* Tablet: slightly larger */
                    sm:min-w-[72px]
                    sm:h-10
                    sm:px-4
                    
                    /* Desktop: full size */
                    lg:min-w-[80px]
                    lg:h-11
                    lg:px-5
                    
                    /* Prevent text wrapping on small screens */
                    whitespace-nowrap
                    overflow-hidden
                    text-ellipsis
                  `}
                  aria-label={fullNames[day]}
                  aria-current={isSelected ? "date" : undefined}
                >
                  {/* Day Label with responsive text size */}
                  <span className="text-sm sm:text-base">
                    {dayLabels[day]}
                  </span>
                  
                  {/* Selected Indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="selectedDay"
                      className="absolute inset-0 bg-primary/10 rounded-lg -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Next Day Button */}
      {showNavigationButtons && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onNextDay}
          className="h-10 w-10 p-0 flex-shrink-0"
          aria-label="Next day"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
