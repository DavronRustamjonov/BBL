import { ClipboardList, Sparkles, LineChart, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface HowItWorksPageProps {
  onGetStarted: () => void;
}

export function HowItWorksPage({ onGetStarted }: HowItWorksPageProps) {
  const steps = [
    {
      number: 1,
      icon: ClipboardList,
      title: "Share Your Information",
      description: "Tell us about your health goals, dietary preferences, medical conditions, and lifestyle. Our smart form makes it quick and easy.",
      features: [
        "Health goals (weight loss, muscle gain, energy boost)",
        "Medical conditions and allergies",
        "Dietary preferences and restrictions",
        "Vitamin and nutrient focus"
      ],
      color: "primary"
    },
    {
      number: 2,
      icon: Sparkles,
      title: "AI Creates Your Plan",
      description: "Our advanced AI analyzes your profile and generates personalized meal recommendations tailored to your unique needs.",
      features: [
        "Science-backed nutritional matching",
        "Considers all your preferences and restrictions",
        "Balances macros and micronutrients",
        "Accounts for prep time and cooking skills"
      ],
      color: "secondary"
    },
    {
      number: 3,
      icon: LineChart,
      title: "Track Your Progress",
      description: "Follow your personalized meal plan, track your progress, and adjust recommendations as your needs evolve.",
      features: [
        "Daily meal recommendations",
        "Shopping lists and prep guides",
        "Progress tracking and insights",
        "Continuous plan refinement"
      ],
      color: "primary"
    }
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "Personalized for You",
      description: "Every recommendation is tailored to your unique health profile"
    },
    {
      icon: CheckCircle,
      title: "Science-Backed",
      description: "All meals are verified by certified nutritionists and dietitians"
    },
    {
      icon: CheckCircle,
      title: "Easy to Follow",
      description: "Clear instructions, shopping lists, and prep guides included"
    },
    {
      icon: CheckCircle,
      title: "Flexible & Adaptive",
      description: "Plans adjust as your needs and preferences change over time"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10" />
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-primary">How It Works</span>
            </div>
            <h1 className="mb-6">Get Personalized Meal Plans in 3 Simple Steps</h1>
            <p className="text-muted-foreground mb-8">
              From your first click to your first healthy meal - here's how Rizq AI transforms 
              your health journey with intelligent, personalized nutrition.
            </p>
            <Button onClick={onGetStarted} size="lg" className="rounded-full">
              Start Now - It's Free
            </Button>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector Line - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute left-1/2 top-32 w-0.5 h-32 bg-gradient-to-b from-primary/30 to-transparent -translate-x-1/2" />
                )}

                <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        step.color === 'primary' ? 'bg-primary text-white' : 'bg-secondary text-white'
                      }`}>
                        {step.number}
                      </div>
                      <h2>{step.title}</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      {step.description}
                    </p>
                    <ul className="space-y-3">
                      {step.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className={`relative p-8 lg:p-12 rounded-3xl ${
                      step.color === 'primary' 
                        ? 'bg-gradient-to-br from-primary/10 to-primary/5' 
                        : 'bg-gradient-to-br from-secondary/10 to-secondary/5'
                    }`}>
                      <div className={`w-20 h-20 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
                        step.color === 'primary' ? 'bg-primary' : 'bg-secondary'
                      }`}>
                        <step.icon className="w-10 h-10 lg:w-12 lg:h-12 text-white" />
                      </div>
                      <div className="text-center">
                        <div className={`inline-block px-6 py-3 rounded-full ${
                          step.color === 'primary' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'
                        }`}>
                          Step {step.number}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Choose Rizq AI?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform is designed to make healthy eating accessible, enjoyable, and sustainable
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline - Mobile Optimized */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Your Journey Timeline</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how quickly you can start your personalized nutrition journey
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20" />
              
              {/* Timeline Items */}
              <div className="space-y-8">
                <div className="relative pl-16">
                  <div className="absolute left-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                    1
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                    <div className="text-primary mb-1">0-5 minutes</div>
                    <h3 className="mb-2">Complete Your Profile</h3>
                    <p className="text-muted-foreground">Quick and easy questionnaire about your health and preferences</p>
                  </div>
                </div>

                <div className="relative pl-16">
                  <div className="absolute left-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white">
                    2
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                    <div className="text-secondary mb-1">Instant</div>
                    <h3 className="mb-2">Receive Your Plan</h3>
                    <p className="text-muted-foreground">AI generates personalized meal recommendations immediately</p>
                  </div>
                </div>

                <div className="relative pl-16">
                  <div className="absolute left-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                    3
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                    <div className="text-primary mb-1">Same day</div>
                    <h3 className="mb-2">Start Your Journey</h3>
                    <p className="text-muted-foreground">Begin with your first healthy, delicious meal today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-[#66BB6A] rounded-3xl p-8 lg:p-16 text-center text-white">
            <h2 className="mb-4 text-white">Ready to Transform Your Health?</h2>
            <p className="mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of users who have already started their personalized nutrition journey with Rizq AI
            </p>
            <Button 
              onClick={onGetStarted} 
              size="lg" 
              variant="secondary"
              className="rounded-full"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
