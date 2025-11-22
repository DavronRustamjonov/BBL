import { Heart, Zap, Shield, Award, Star, ArrowRight, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Hero } from "./Hero";
import { MealCard } from "./MealCard";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onGetStarted: () => void;
  onNavigateToAI?: () => void;
}

export function HomePage({ onGetStarted, onNavigateToAI }: HomePageProps) {
  const features = [
    {
      icon: Heart,
      title: "Personalized for Your Health",
      description: "AI-powered recommendations tailored to your unique health goals, conditions, and dietary needs.",
      color: "primary"
    },
    {
      icon: Zap,
      title: "Quick & Easy Meal Plans",
      description: "Get instant meal recommendations with prep times that fit your busy schedule.",
      color: "secondary"
    },
    {
      icon: Shield,
      title: "Science-Backed Nutrition",
      description: "Every meal is verified by certified nutritionists and based on latest research.",
      color: "primary"
    },
    {
      icon: Award,
      title: "Diverse Recipe Library",
      description: "Thousands of delicious recipes for all dietary preferences and cuisines.",
      color: "secondary"
    }
  ];

  const sampleMeals = [
    {
      id: "1",
      name: "Mediterranean Quinoa Bowl",
      image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdWlub2ElMjBzYWxhZHxlbnwxfHx8fDE3NjMzNzMyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      calories: 420,
      prepTime: 25,
      vitamins: ["Vitamin C", "Protein", "Fiber", "Iron"],
      description: "A nutritious bowl packed with quinoa, fresh vegetables, and Mediterranean flavors.",
      tags: ["Vegetarian", "Gluten-Free", "Heart Healthy"],
    },
    {
      id: "2",
      name: "Grilled Salmon with Vegetables",
      image: "https://images.unsplash.com/photo-1633524792246-f25f5b0d66dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NjM0NDc2OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      calories: 380,
      prepTime: 30,
      vitamins: ["Omega-3", "Vitamin D", "Protein", "Vitamin B"],
      description: "Perfectly grilled salmon fillet served with roasted seasonal vegetables.",
      tags: ["High-Protein", "Omega-3 Rich", "Keto"],
    },
    {
      id: "3",
      name: "Berry Protein Smoothie Bowl",
      image: "https://images.unsplash.com/photo-1602234382521-610b2abf9029?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGhpZSUyMGJvd2wlMjBmcnVpdHN8ZW58MXx8fHwxNzYzNDAzMzgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      calories: 320,
      prepTime: 10,
      vitamins: ["Vitamin C", "Antioxidants", "Protein", "Fiber"],
      description: "A refreshing smoothie bowl topped with fresh berries and granola.",
      tags: ["Vegetarian", "Quick", "Post-Workout"],
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      role: "Weight Loss Journey",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      content: "Rizq AI helped me lose 25 pounds in 3 months! The personalized meal plans made healthy eating so easy and enjoyable.",
      rating: 5
    },
    {
      id: 2,
      name: "Robert K.",
      role: "Managing Diabetes",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      content: "As a diabetic, finding the right meals was challenging. Rizq AI's recommendations have helped me control my blood sugar naturally.",
      rating: 5
    },
    {
      id: 3,
      name: "Maria L.",
      role: "Heart Health",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      content: "My cardiologist recommended improving my diet. The heart-healthy meal plans from Rizq AI have been a game-changer!",
      rating: 5
    }
  ];

  const healthGoals = [
    { name: "Weight Loss", icon: "🏃" },
    { name: "Muscle Gain", icon: "💪" },
    { name: "Heart Health", icon: "❤️" },
    { name: "Diabetes Care", icon: "🩺" },
    { name: "Energy Boost", icon: "⚡" },
    { name: "Digestive Health", icon: "🌱" }
  ];

  const handleAddToPlan = (id: string) => {
    console.log("Added meal:", id);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero onGetStarted={onGetStarted} onNavigateToAI={onNavigateToAI} />

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-primary">Why Choose Rizq AI</span>
            </div>
            <h2 className="mb-4">Personalized Nutrition Made Simple</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Combining artificial intelligence with expert nutritional knowledge to deliver 
              meal plans that truly work for you.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="bg-white dark:bg-card p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  feature.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.color === 'primary' ? 'text-primary' : 'text-secondary'
                  }`} />
                </div>
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Goals Quick Links */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">What's Your Health Goal?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you're looking to lose weight, manage a condition, or boost your energy, 
              we have personalized meal plans for every goal.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {healthGoals.map((goal) => (
              <button
                key={goal.name}
                onClick={onGetStarted}
                className="bg-white dark:bg-card p-6 rounded-2xl shadow-sm border border-border hover:shadow-md hover:border-primary transition-all group"
              >
                <div className="text-4xl mb-3">{goal.icon}</div>
                <div className="group-hover:text-primary transition-colors">{goal.name}</div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button onClick={onGetStarted} size="lg" className="rounded-full">
              Start Your Plan
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Sample Meals */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Sample Meal Recommendations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get a taste of what's possible with personalized, nutritious meals designed by experts
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {sampleMeals.map((meal) => (
              <MealCard
                key={meal.id}
                {...meal}
                onAddToPlan={handleAddToPlan}
              />
            ))}
          </div>

          <div className="text-center">
            <Button onClick={onGetStarted} variant="outline" size="lg" className="rounded-full">
              View All Recipes
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works - Quick Overview */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started with your personalized meal plan in just 3 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="mb-3">Share Your Info</h3>
              <p className="text-muted-foreground">
                Tell us about your health goals, dietary preferences, and any conditions
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="mb-3">Get Your Plan</h3>
              <p className="text-muted-foreground">
                Our AI instantly creates personalized meal recommendations just for you
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="mb-3">Start Eating Healthy</h3>
              <p className="text-muted-foreground">
                Follow your plan, track progress, and enjoy delicious, nutritious meals
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button onClick={onGetStarted} size="lg" className="rounded-full">
              Get Started Free
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Success Stories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of users who have transformed their health with Rizq AI
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white dark:bg-card p-6 lg:p-8 rounded-2xl shadow-sm border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div>{testimonial.name}</div>
                    <div className="text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Powered Nutrition CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-primary/5 via-accent to-secondary/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-primary" />
              <span className="text-primary">New Feature</span>
            </div>
            <h2 className="mb-4">Chat with Our AI Nutrition Expert</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get instant answers to your nutrition questions, personalized advice, and meal recommendations 
              through our intelligent chat interface. Available 24/7 to support your health journey.
            </p>
            <Button onClick={onNavigateToAI} size="lg" className="rounded-full">
              Try AI Nutrition Chat
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-[#66BB6A]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="mb-6 text-white">Ready to Transform Your Health?</h2>
            <p className="mb-8 opacity-90">
              Start your personalized nutrition journey today - completely free. 
              No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={onGetStarted} size="lg" variant="secondary" className="rounded-full">
                Start Free Plan
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 text-white/90">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Instant access</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}