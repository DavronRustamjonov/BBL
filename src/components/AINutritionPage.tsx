import { useState, useRef, useEffect } from "react";
import { ChatBubble } from "./ChatBubble";
import { TypingIndicator } from "./TypingIndicator";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Send,
  Moon,
  Sun,
  Sparkles,
  Apple,
  Dumbbell,
  Heart,
  TrendingUp,
  X,
  Menu,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  text: string;
  isAI: boolean;
  timestamp: string;
}

interface AINutritionPageProps {
  onNavigateHome: () => void;
}

export function AINutritionPage({ onNavigateHome }: AINutritionPageProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI nutrition assistant. I can help you with personalized meal recommendations, diet tips, vitamin advice, and more. What would you like to know?",
      isAI: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeGoal, setActiveGoal] = useState<string | null>(null);
  const [activeVitamins, setActiveVitamins] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Mock AI responses for different queries
  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("protein") || lowerMessage.includes("muscle")) {
      return "Great question! For muscle building, I recommend:\n\n1. Grilled chicken breast (165g) - 31g protein\n2. Greek yogurt (170g) - 17g protein\n3. Quinoa bowl with chickpeas - 15g protein\n\nAim for 1.6-2.2g of protein per kg of body weight. Would you like specific meal plans?";
    }

    if (lowerMessage.includes("weight loss") || lowerMessage.includes("lose weight")) {
      return "For healthy weight loss, focus on:\n\n✓ Calorie deficit (500 cal/day for 0.5kg/week)\n✓ High-protein, high-fiber meals\n✓ Drink 2-3L water daily\n\nTry: Mediterranean Quinoa Bowl (420 cal), Grilled Salmon (380 cal), or Berry Smoothie Bowl (320 cal). Would you like a full meal plan?";
    }

    if (lowerMessage.includes("vitamin") || lowerMessage.includes("nutrient")) {
      return "Essential vitamins for optimal health:\n\n🥕 Vitamin A - Carrots, sweet potatoes\n🍊 Vitamin C - Citrus fruits, bell peppers\n☀️ Vitamin D - Salmon, fortified dairy\n🥑 Vitamin E - Avocados, nuts\n🥬 Vitamin K - Leafy greens\n\nWhich vitamin would you like to focus on?";
    }

    if (lowerMessage.includes("breakfast") || lowerMessage.includes("morning")) {
      return "Perfect breakfast options:\n\n1. Berry Oatmeal Bowl - 280 cal, high fiber\n2. Avocado Toast with Eggs - 340 cal, healthy fats\n3. Greek Yogurt Parfait - 250 cal, high protein\n\nAll provide sustained energy. Which sounds good to you?";
    }

    if (lowerMessage.includes("diabetes") || lowerMessage.includes("blood sugar")) {
      return "For blood sugar management:\n\n• Choose low-glycemic foods (quinoa, legumes)\n• Pair carbs with protein/fiber\n• Eat smaller, frequent meals\n• Avoid refined sugars\n\nRecommended: Grilled Chicken Salad, Vegetable Stir Fry, or Mediterranean Bowl. Need specific recipes?";
    }

    if (lowerMessage.includes("energy") || lowerMessage.includes("tired")) {
      return "Boost your energy naturally:\n\n⚡ Iron-rich foods - Spinach, lean meats\n⚡ B vitamins - Whole grains, eggs\n⚡ Complex carbs - Sweet potatoes, oats\n⚡ Stay hydrated!\n\nTry: Berry Smoothie Bowl or Healthy Buddha Bowl. Want more suggestions?";
    }

    // Default response
    return "I'd be happy to help! I can provide advice on:\n\n• Meal recommendations\n• Vitamin and nutrient info\n• Weight management\n• Disease-specific diets\n• Recipe suggestions\n\nWhat specific nutrition topic interests you?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isAI: false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Add AI response
    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: getAIResponse(inputValue),
      isAI: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickFilter = (type: "goal" | "vitamin", value: string) => {
    if (type === "goal") {
      setActiveGoal(activeGoal === value ? null : value);
      // Send auto-message
      setInputValue(`Tell me about ${value.toLowerCase()}`);
    } else {
      const newVitamins = activeVitamins.includes(value)
        ? activeVitamins.filter((v) => v !== value)
        : [...activeVitamins, value];
      setActiveVitamins(newVitamins);
      if (!activeVitamins.includes(value)) {
        setInputValue(`What foods are rich in Vitamin ${value}?`);
      }
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const goals = [
    { icon: TrendingUp, label: "Lose Weight", value: "lose weight" },
    { icon: Dumbbell, label: "Gain Muscle", value: "gain muscle" },
    { icon: Heart, label: "Stay Fit", value: "stay fit" },
  ];

  const vitamins = ["A", "B", "C", "D", "E", "K"];

  const tips = [
    "💡 Stay hydrated - drink 8 glasses of water daily",
    "🥗 Eat the rainbow - colorful vegetables = more nutrients",
    "🏃 Combine nutrition with 30min daily exercise",
    "😴 Quality sleep supports healthy metabolism",
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900" : "bg-gradient-to-br from-green-50 via-white to-orange-50"
      }`}
    >
      {/* Header */}
      <div
        className={`sticky top-0 z-40 border-b ${
          theme === "dark"
            ? "bg-gray-900/95 border-gray-800"
            : "bg-white/95 border-gray-200"
        } backdrop-blur-sm`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onNavigateHome}
                className={`lg:hidden p-2 rounded-xl transition-colors ${
                  theme === "dark"
                    ? "hover:bg-gray-800 text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className={`p-2 rounded-xl ${
                  theme === "dark"
                    ? "bg-green-700"
                    : "bg-gradient-to-br from-green-500 to-green-600"
                }`}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1
                  className={`${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  AI-Powered Nutrition
                </h1>
                <p
                  className={`text-sm ${
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Get instant personalized nutrition advice
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile Sidebar Toggle */}
              <button
                onClick={() => setSidebarOpen(true)}
                className={`lg:hidden p-2 rounded-xl transition-colors ${
                  theme === "dark"
                    ? "hover:bg-gray-800 text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
                  theme === "dark"
                    ? "bg-gray-800 text-yellow-400 hover:bg-gray-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block lg:col-span-1">
            <Card
              className={`rounded-2xl p-6 h-full overflow-y-auto ${
                theme === "dark"
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200 shadow-lg"
              }`}
            >
              <h3
                className={`mb-4 ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
              >
                Quick Filters
              </h3>

              {/* Goals */}
              <div className="mb-6">
                <p
                  className={`text-sm mb-3 ${
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Goals
                </p>
                <div className="space-y-2">
                  {goals.map((goal) => (
                    <button
                      key={goal.value}
                      onClick={() => handleQuickFilter("goal", goal.value)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ${
                        activeGoal === goal.value
                          ? theme === "dark"
                            ? "bg-green-700 text-white"
                            : "bg-green-500 text-white"
                          : theme === "dark"
                          ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <goal.icon className="w-4 h-4" />
                      <span className="text-sm">{goal.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Vitamins */}
              <div className="mb-6">
                <p
                  className={`text-sm mb-3 ${
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Vitamins
                </p>
                <div className="flex flex-wrap gap-2">
                  {vitamins.map((vitamin) => (
                    <Badge
                      key={vitamin}
                      onClick={() => handleQuickFilter("vitamin", vitamin)}
                      className={`cursor-pointer transition-all duration-200 ${
                        activeVitamins.includes(vitamin)
                          ? "bg-orange-500 hover:bg-orange-600 text-white"
                          : theme === "dark"
                          ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                          : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                      }`}
                    >
                      Vitamin {vitamin}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div>
                <h3
                  className={`mb-4 ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  Quick Tips
                </h3>
                <div className="space-y-3">
                  {tips.map((tip, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-xl text-sm ${
                        theme === "dark"
                          ? "bg-gray-700 text-gray-300"
                          : "bg-green-50 text-gray-700"
                      }`}
                    >
                      {tip}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending */}
              <div className="mt-6">
                <h3
                  className={`mb-4 flex items-center gap-2 ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  <Apple className="w-4 h-4" />
                  Trending Topics
                </h3>
                <div className="space-y-2">
                  {[
                    "High Protein Meals",
                    "Keto Diet Tips",
                    "Immune Boosting Foods",
                  ].map((topic, index) => (
                    <button
                      key={index}
                      onClick={() => setInputValue(`Tell me about ${topic.toLowerCase()}`)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${
                        theme === "dark"
                          ? "text-gray-400 hover:text-white hover:bg-gray-700"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Mobile Sidebar */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 z-50 lg:hidden"
                  onClick={() => setSidebarOpen(false)}
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25 }}
                  className={`fixed left-0 top-0 bottom-0 w-80 z-50 lg:hidden overflow-y-auto ${
                    theme === "dark" ? "bg-gray-900" : "bg-white"
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3
                        className={
                          theme === "dark" ? "text-white" : "text-gray-900"
                        }
                      >
                        Filters & Tips
                      </h3>
                      <button
                        onClick={() => setSidebarOpen(false)}
                        className={`p-2 rounded-xl ${
                          theme === "dark"
                            ? "hover:bg-gray-800 text-white"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Goals */}
                    <div className="mb-6">
                      <p
                        className={`text-sm mb-3 ${
                          theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Goals
                      </p>
                      <div className="space-y-2">
                        {goals.map((goal) => (
                          <button
                            key={goal.value}
                            onClick={() => {
                              handleQuickFilter("goal", goal.value);
                              setSidebarOpen(false);
                            }}
                            className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 ${
                              activeGoal === goal.value
                                ? theme === "dark"
                                  ? "bg-green-700 text-white"
                                  : "bg-green-500 text-white"
                                : theme === "dark"
                                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            <goal.icon className="w-4 h-4" />
                            <span className="text-sm">{goal.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Vitamins */}
                    <div className="mb-6">
                      <p
                        className={`text-sm mb-3 ${
                          theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Vitamins
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {vitamins.map((vitamin) => (
                          <Badge
                            key={vitamin}
                            onClick={() => {
                              handleQuickFilter("vitamin", vitamin);
                              setSidebarOpen(false);
                            }}
                            className={`cursor-pointer transition-all duration-200 ${
                              activeVitamins.includes(vitamin)
                                ? "bg-orange-500 hover:bg-orange-600 text-white"
                                : theme === "dark"
                                ? "bg-gray-800 hover:bg-gray-700 text-gray-300"
                                : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                            }`}
                          >
                            Vitamin {vitamin}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div className="mb-6">
                      <h4
                        className={`mb-4 ${
                          theme === "dark" ? "text-white" : "text-gray-900"
                        }`}
                      >
                        Quick Tips
                      </h4>
                      <div className="space-y-3">
                        {tips.map((tip, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-xl text-sm ${
                              theme === "dark"
                                ? "bg-gray-800 text-gray-300"
                                : "bg-green-50 text-gray-700"
                            }`}
                          >
                            {tip}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Trending */}
                    <div>
                      <h4
                        className={`mb-4 flex items-center gap-2 ${
                          theme === "dark" ? "text-white" : "text-gray-900"
                        }`}
                      >
                        <Apple className="w-4 h-4" />
                        Trending Topics
                      </h4>
                      <div className="space-y-2">
                        {[
                          "High Protein Meals",
                          "Keto Diet Tips",
                          "Immune Boosting Foods",
                        ].map((topic, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              setInputValue(`Tell me about ${topic.toLowerCase()}`);
                              setSidebarOpen(false);
                            }}
                            className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${
                              theme === "dark"
                                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Chat Area */}
          <div className="lg:col-span-3 flex flex-col h-full">
            <Card
              className={`rounded-2xl flex-1 flex flex-col overflow-hidden ${
                theme === "dark"
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200 shadow-lg"
              }`}
            >
              {/* Chat Messages */}
              <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
              >
                {messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message.text}
                    isAI={message.isAI}
                    timestamp={message.timestamp}
                    theme={theme}
                  />
                ))}
                {isTyping && <TypingIndicator theme={theme} />}
              </div>

              {/* Input Area */}
              <div
                className={`border-t p-4 sm:p-6 ${
                  theme === "dark" ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <div className="flex gap-3">
                  <textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask for personalized meal recommendations, diet tips, or vitamin advice…"
                    rows={1}
                    className={`flex-1 px-4 py-3 rounded-xl border-2 resize-none transition-all duration-200 focus:scale-[1.01] ${
                      theme === "dark"
                        ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-green-500"
                        : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-green-500"
                    }`}
                    style={{ minHeight: "48px", maxHeight: "120px" }}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    className={`rounded-xl px-4 sm:px-6 transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                      theme === "dark"
                        ? "bg-green-700 hover:bg-green-600 disabled:bg-gray-700"
                        : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:bg-gray-300"
                    }`}
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
                <p
                  className={`text-xs mt-2 ${
                    theme === "dark" ? "text-gray-500" : "text-gray-500"
                  }`}
                >
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
