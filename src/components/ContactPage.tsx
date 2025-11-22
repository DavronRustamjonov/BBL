import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

interface ContactPageProps {
  onNavigateToResources: () => void;
}

export function ContactPage({ onNavigateToResources }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      detail: "support@rizqai.com",
      description: "We'll respond within 24 hours",
      color: "primary"
    },
    {
      icon: Phone,
      title: "Call Us",
      detail: "+1 (555) 123-4567",
      description: "Mon-Fri, 9am-6pm EST",
      color: "secondary"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "123 Health Street, Suite 100",
      description: "San Francisco, CA 94102",
      color: "primary"
    },
    {
      icon: Clock,
      title: "Support Hours",
      detail: "Monday - Friday",
      description: "9:00 AM - 6:00 PM EST",
      color: "secondary"
    }
  ];

  const quickLinks = [
    {
      icon: HelpCircle,
      title: "Help Center",
      description: "Find answers to common questions",
      action: "Visit Help Center",
      onClick: onNavigateToResources
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      onClick: () => console.log("Start chat")
    }
  ];

  const socialLinks = [
    { name: "Facebook", url: "#", icon: "facebook" },
    { name: "Twitter", url: "#", icon: "twitter" },
    { name: "Instagram", url: "#", icon: "instagram" },
    { name: "LinkedIn", url: "#", icon: "linkedin" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-primary">Get in Touch</span>
            </div>
            <h1 className="mb-6">We're Here to Help</h1>
            <p className="text-muted-foreground mb-8">
              Have a question, feedback, or need assistance? Our team is ready to support you 
              on your health journey. Reach out and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {quickLinks.map((link) => (
              <div key={link.title} className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <link.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2">{link.title}</h3>
                    <p className="text-muted-foreground mb-4">{link.description}</p>
                    <Button variant="outline" onClick={link.onClick} className="rounded-xl">
                      {link.action}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-2 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-2 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="mt-2 rounded-xl"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your question or feedback..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-2 rounded-xl min-h-[150px]"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>

                <p className="text-muted-foreground text-center">
                  We typically respond within 24 hours during business days
                </p>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-6">Contact Information</h2>
                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <div key={info.title} className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${
                          info.color === 'primary' ? 'bg-primary/10' : 'bg-secondary/10'
                        }`}>
                          <info.icon className={`w-6 h-6 ${
                            info.color === 'primary' ? 'text-primary' : 'text-secondary'
                          }`} />
                        </div>
                        <div>
                          <h3 className="mb-1">{info.title}</h3>
                          <p className="text-foreground mb-1">{info.detail}</p>
                          <p className="text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-muted/50 rounded-2xl overflow-hidden border border-border">
                <div className="aspect-[16/9] relative">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="text-center p-8">
                      <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                      <p className="text-muted-foreground">
                        Interactive map would be displayed here
                      </p>
                      <p className="text-muted-foreground mt-2">
                        123 Health Street, Suite 100<br />
                        San Francisco, CA 94102
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                <h3 className="mb-4">Connect With Us</h3>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      className="w-12 h-12 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary flex items-center justify-center transition-colors"
                      aria-label={social.name}
                    >
                      <span className="sr-only">{social.name}</span>
                      <div className="w-5 h-5">
                        {/* Icon placeholder - in a real app, use actual social icons */}
                        <div className="w-full h-full rounded-sm bg-current opacity-70" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/20 rounded-3xl p-8 lg:p-16 text-center">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="mb-4">Looking for Quick Answers?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Check out our comprehensive FAQ section and Help Center for instant answers 
              to common questions about meal plans, nutrition, and account management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={onNavigateToResources} size="lg" className="rounded-full">
                Visit Help Center
              </Button>
              <Button onClick={onNavigateToResources} variant="outline" size="lg" className="rounded-full">
                Browse FAQs
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
