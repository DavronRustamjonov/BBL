import { motion } from "motion/react";
import { Bot, User } from "lucide-react";

interface ChatBubbleProps {
  message: string;
  isAI: boolean;
  timestamp: string;
  theme?: "light" | "dark";
}

export function ChatBubble({ message, isAI, timestamp, theme = "light" }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 mb-4 ${isAI ? "justify-start" : "justify-end"}`}
    >
      {isAI && (
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            theme === "dark"
              ? "bg-green-700 text-white"
              : "bg-gradient-to-br from-green-500 to-green-600 text-white"
          }`}
        >
          <Bot className="w-4 h-4" />
        </div>
      )}

      <div className={`flex flex-col ${isAI ? "items-start" : "items-end"} max-w-[80%] sm:max-w-[70%]`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isAI
              ? theme === "dark"
                ? "bg-gray-800 text-gray-100"
                : "bg-white text-gray-900 border border-gray-200"
              : theme === "dark"
              ? "bg-green-700 text-white"
              : "bg-gradient-to-r from-green-500 to-green-600 text-white"
          }`}
        >
          <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
            {message}
          </p>
        </div>
        <span
          className={`text-xs mt-1 px-2 ${
            theme === "dark" ? "text-gray-500" : "text-gray-500"
          }`}
        >
          {timestamp}
        </span>
      </div>

      {!isAI && (
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            theme === "dark"
              ? "bg-gray-700 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          <User className="w-4 h-4" />
        </div>
      )}
    </motion.div>
  );
}
