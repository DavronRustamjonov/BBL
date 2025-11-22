import { Button } from "./ui/button";
import { Sparkles, Heart, Apple } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onGetStarted: () => void;
  onNavigateToAI?: () => void;
}

export function Hero({ onGetStarted, onNavigateToAI }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-[#E8F5E9] dark:from-accent/20 dark:via-background dark:to-primary/10 py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary">AI-Powered Nutrition</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl mb-4 text-foreground">
              Your Personal Path to{" "}
              <span className="text-primary">Healthier Living</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl">
              Discover personalized meal recommendations tailored to your health goals,
              dietary needs, and lifestyle preferences. From weight management to
              disease-specific nutrition and vitamin-rich foods.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="rounded-full text-lg px-8"
              >
                Get Started Free
              </Button>
              <Button
                onClick={onNavigateToAI}
                variant="outline"
                size="lg"
                className="rounded-full text-lg px-8"
              >
                AI Nutrition Chat
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-secondary" />
                <span className="text-sm text-muted-foreground">
                  Personalized Plans
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Apple className="w-5 h-5 text-primary" />
                <span className="text-sm text-muted-foreground">
                  1000+ Recipes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFD54F]" />
                <span className="text-sm text-muted-foreground">
                  AI-Powered
                </span>
              </div>
            </div>
          </motion.div>

          {/* Hero Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1757332334664-83bff99e7a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBoZWFsdGh5fGVufDF8fHx8MTc2MzM3MDkwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fresh healthy vegetables"
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-8 left-8 bg-white dark:bg-card p-4 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Apple className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Daily Goal</p>
                    <p className="text-primary">85% Complete</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute bottom-8 right-8 bg-white dark:bg-card p-4 rounded-2xl shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Calories</p>
                    <p className="text-secondary">1,850 kcal</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}