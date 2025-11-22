import { Heart, Target, Users, TrendingUp, Award, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AboutPageProps {
  onGetStarted: () => void;
}

export function AboutPage({ onGetStarted }: AboutPageProps) {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Nutritionist",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      description: "15+ years in clinical nutrition and dietary planning"
    },
    {
      name: "Michael Chen",
      role: "AI Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      description: "Specializes in machine learning and health tech"
    },
    {
      name: "Dr. Aisha Patel",
      role: "Medical Advisor",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      description: "Board-certified in internal medicine and geriatrics"
    },
    {
      name: "James Rodriguez",
      role: "Product Lead",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      description: "Passionate about making health accessible to all"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Health First",
      description: "Every recommendation is backed by nutritional science and medical research."
    },
    {
      icon: Users,
      title: "Personalized Care",
      description: "We understand that everyone's health journey is unique and personal."
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Leveraging AI to make nutritional guidance accessible and effective."
    },
    {
      icon: Award,
      title: "Quality",
      description: "Curated recipes from certified nutritionists and health professionals."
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
              <span className="text-primary">About Rizq AI</span>
            </div>
            <h1 className="mb-6">Empowering Your Health Journey with AI-Powered Nutrition</h1>
            <p className="text-muted-foreground mb-8">
              We're on a mission to make personalized nutrition accessible to everyone, 
              combining cutting-edge AI technology with evidence-based nutritional science.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Rizq AI was born from a simple observation: despite the abundance of nutritional 
                  information available, many people struggle to find meal plans that truly work for 
                  their unique health needs and lifestyle.
                </p>
                <p>
                  Our founders, a team of nutritionists, doctors, and AI engineers, came together 
                  with a vision to bridge this gap. We wanted to create a platform that could deliver 
                  the kind of personalized dietary guidance typically only available through expensive 
                  consultations with specialists.
                </p>
                <p>
                  Today, Rizq AI serves thousands of users, helping them achieve their health goals 
                  through intelligent, personalized meal recommendations that consider everything from 
                  chronic conditions to vitamin deficiencies to personal food preferences.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-border max-w-xs">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-muted-foreground">Active Users</div>
                  </div>
                </div>
                <div className="text-primary">50,000+</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm border border-border">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h2 className="mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To democratize access to personalized nutritional guidance by combining artificial 
                intelligence with expert nutritional knowledge, helping people make informed decisions 
                about their diet and health, regardless of their location or financial means.
              </p>
            </div>
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm border border-border">
              <div className="bg-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="mb-4">Our Vision</h2>
              <p className="text-muted-foreground">
                A world where everyone has access to personalized, science-backed nutritional guidance 
                that adapts to their changing health needs, lifestyle, and preferences - making healthy 
                eating simple, enjoyable, and sustainable for all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Rizq AI
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experts in nutrition, medicine, and technology working together to transform your health
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-1">{member.name}</h3>
                  <div className="text-primary mb-3">{member.role}</div>
                  <p className="text-muted-foreground">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/20 rounded-3xl p-8 lg:p-16 text-center">
            <h2 className="mb-4">Ready to Start Your Health Journey?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already benefiting from personalized meal recommendations
            </p>
            <Button onClick={onGetStarted} size="lg" className="rounded-full">
              Get Started Free
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
