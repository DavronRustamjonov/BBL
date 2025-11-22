import { useState } from "react";
import {
  BookOpen,
  Shield,
  FileText,
  Cookie,
  HelpCircle,
  Users,
  ChevronRight,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ResourcesSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isMobile?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

const resources = [
  { id: "help-center", label: "Help Center", icon: BookOpen },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "privacy-policy", label: "Privacy Policy", icon: Shield },
  { id: "terms-of-service", label: "Terms of Service", icon: FileText },
  { id: "cookie-policy", label: "Cookie Policy", icon: Cookie },
  { id: "community", label: "Community", icon: Users },
];

export function ResourcesSidebar({
  activeSection,
  onSectionChange,
  isMobile = false,
  isOpen = true,
  onClose,
}: ResourcesSidebarProps) {
  const sidebarContent = (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-6">
        <h3>Resources</h3>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-2">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {resources.map((resource) => {
        const Icon = resource.icon;
        const isActive = activeSection === resource.id;

        return (
          <button
            key={resource.id}
            onClick={() => {
              onSectionChange(resource.id);
              if (isMobile && onClose) onClose();
            }}
            className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
              isActive
                ? "bg-primary text-white"
                : "bg-white hover:bg-primary/5 text-foreground"
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5" />
              <span>{resource.label}</span>
            </div>
            {isActive && <ChevronRight className="w-4 h-4" />}
          </button>
        );
      })}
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
              className="fixed left-0 top-0 bottom-0 w-80 bg-muted z-50 overflow-y-auto p-6 shadow-2xl"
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
