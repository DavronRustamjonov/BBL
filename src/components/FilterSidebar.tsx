import { useState } from "react";
import { ChevronDown, ChevronUp, Filter, X } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "motion/react";

interface FilterSidebarProps {
  filters: {
    goals: string[];
    conditions: string[];
    vitamins: string[];
    prepTime: string[];
    cuisines: string[];
    dietary: string[];
  };
  activeFilters: {
    goals: string[];
    conditions: string[];
    vitamins: string[];
    prepTime: string;
    cuisines: string[];
    dietary: string[];
  };
  onFilterChange: (category: string, value: string) => void;
  onClearFilters: () => void;
  isMobile?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export function FilterSidebar({
  filters,
  activeFilters,
  onFilterChange,
  onClearFilters,
  isMobile = false,
  isOpen = true,
  onClose,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "goals",
    "dietary",
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const FilterSection = ({
    title,
    id,
    options,
    activeValues,
  }: {
    title: string;
    id: string;
    options: string[];
    activeValues: string[];
  }) => {
    const isExpanded = expandedSections.includes(id);

    return (
      <div className="border-b border-border pb-4 mb-4">
        <button
          onClick={() => toggleSection(id)}
          className="flex items-center justify-between w-full mb-3"
        >
          <h4>{title}</h4>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-2 overflow-hidden"
            >
              {options.map((option) => {
                const isActive = activeValues.includes(option);
                return (
                  <label
                    key={option}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={() => onFilterChange(id, option)}
                      className="w-4 h-4 rounded border-border text-primary focus:ring-primary accent-primary"
                    />
                    <span className="text-sm text-foreground/80 group-hover:text-primary transition-colors">
                      {option}
                    </span>
                  </label>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const sidebarContent = (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <h3>Filters</h3>
        </div>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-2">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <Button
        variant="outline"
        onClick={onClearFilters}
        className="w-full rounded-xl"
      >
        Clear All Filters
      </Button>

      <FilterSection
        title="Health Goals"
        id="goals"
        options={filters.goals}
        activeValues={activeFilters.goals}
      />

      <FilterSection
        title="Health Conditions"
        id="conditions"
        options={filters.conditions}
        activeValues={activeFilters.conditions}
      />

      <FilterSection
        title="Vitamins & Nutrients"
        id="vitamins"
        options={filters.vitamins}
        activeValues={activeFilters.vitamins}
      />

      <div className="border-b border-border pb-4 mb-4">
        <h4 className="mb-3">Preparation Time</h4>
        <select
          value={activeFilters.prepTime}
          onChange={(e) => onFilterChange("prepTime", e.target.value)}
          className="w-full px-3 py-2 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          {filters.prepTime.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>

      <FilterSection
        title="Cuisine Type"
        id="cuisines"
        options={filters.cuisines}
        activeValues={activeFilters.cuisines}
      />

      <FilterSection
        title="Dietary Preferences"
        id="dietary"
        options={filters.dietary}
        activeValues={activeFilters.dietary}
      />
    </div>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-white z-50 overflow-y-auto p-6 shadow-2xl"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
      {sidebarContent}
    </div>
  );
}
