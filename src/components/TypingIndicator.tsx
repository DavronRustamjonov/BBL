import { motion } from "motion/react";
import { Bot } from "lucide-react";

interface TypingIndicatorProps {
  theme?: "light" | "dark";
}

export function TypingIndicator({ theme = "light" }: TypingIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 mb-4"
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          theme === "dark"
            ? "bg-green-700 text-white"
            : "bg-gradient-to-br from-green-500 to-green-600 text-white"
        }`}
      >
        <Bot className="w-4 h-4" />
      </div>

      <div
        className={`rounded-2xl px-4 py-3 shadow-sm ${
          theme === "dark"
            ? "bg-gray-800 border border-gray-700"
            : "bg-white border border-gray-200"
        }`}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-2 h-2 rounded-full ${
                theme === "dark" ? "bg-green-500" : "bg-green-500"
              }`}
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
