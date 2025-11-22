import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { BlogFilters } from "./BlogFilters";
import { Button } from "./ui/button";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategories: string[];
  selectedTags: string[];
  selectedSort: string;
  onCategoriesChange: (categories: string[]) => void;
  onTagsChange: (tags: string[]) => void;
  onSortChange: (sort: string) => void;
  onReset: () => void;
  onApply: () => void;
}

export function MobileFilterDrawer({
  isOpen,
  onClose,
  selectedCategories,
  selectedTags,
  selectedSort,
  onCategoriesChange,
  onTagsChange,
  onSortChange,
  onReset,
  onApply,
}: MobileFilterDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 lg:hidden"
            style={{ zIndex: "var(--z-filter-drawer)" }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 lg:hidden bg-white dark:bg-[#111827] rounded-t-3xl shadow-2xl overflow-hidden"
            style={{ zIndex: "calc(var(--z-filter-drawer) + 1)", maxHeight: "85vh" }}
          >
            {/* Pull Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 bg-muted-foreground/30 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h2 className="text-foreground">Filter Articles</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto px-6 py-4" style={{ maxHeight: "calc(85vh - 160px)" }}>
              <BlogFilters
                selectedCategories={selectedCategories}
                selectedTags={selectedTags}
                selectedSort={selectedSort}
                onCategoriesChange={onCategoriesChange}
                onTagsChange={onTagsChange}
                onSortChange={onSortChange}
                onReset={onReset}
              />
            </div>

            {/* Footer with Apply Button */}
            <div className="px-6 py-4 border-t border-border bg-[#F3F4F6] dark:bg-[#0F1724]">
              <Button
                onClick={() => {
                  onApply();
                  onClose();
                }}
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-xl"
                size="lg"
              >
                Apply Filters
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
