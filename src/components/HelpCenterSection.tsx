import { Search, BookOpen, Video, FileText, MessageCircle, ExternalLink } from "lucide-react";

const helpCategories = [
  {
    title: "Getting Started",
    icon: BookOpen,
    articles: [
      "How to create your first meal plan",
      "Understanding your personalized recommendations",
      "Setting up your dietary preferences",
      "Navigating the Rizq AI dashboard",
    ],
  },
  {
    title: "Meal Planning",
    icon: FileText,
    articles: [
      "Creating weekly meal plans",
      "Adjusting portion sizes and servings",
      "Saving favorite recipes",
      "Sharing meal plans with family",
    ],
  },
  {
    title: "Nutrition & Health",
    icon: MessageCircle,
    articles: [
      "Understanding vitamin and nutrient information",
      "Managing specific health conditions",
      "Reading nutrition labels effectively",
      "Tracking your nutritional goals",
    ],
  },
  {
    title: "Video Tutorials",
    icon: Video,
    articles: [
      "Quick start guide (3 min)",
      "Advanced filtering techniques (5 min)",
      "Meal prep tips and tricks (8 min)",
      "Using the mobile app (4 min)",
    ],
  },
];

const popularArticles = [
  {
    title: "Complete Guide to Meal Planning for Beginners",
    readTime: "8 min read",
    views: "12.5K",
  },
  {
    title: "Understanding Macronutrients: Proteins, Carbs, and Fats",
    readTime: "6 min read",
    views: "9.8K",
  },
  {
    title: "How to Read and Understand Nutrition Labels",
    readTime: "5 min read",
    views: "7.2K",
  },
  {
    title: "Meal Prep for Busy Professionals",
    readTime: "10 min read",
    views: "15.3K",
  },
];

export function HelpCenterSection() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Help Center</h2>
        <p className="text-muted-foreground">
          Everything you need to know about using Rizq AI effectively.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search for help articles, tutorials, guides..."
          className="w-full pl-12 pr-4 py-4 border border-border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
        />
      </div>

      {/* Help Categories */}
      <div className="grid md:grid-cols-2 gap-6">
        {helpCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3>{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.articles.map((article, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="flex items-center justify-between text-foreground/80 hover:text-primary transition-colors group"
                    >
                      <span>{article}</span>
                      <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Popular Articles */}
      <div className="bg-white rounded-2xl shadow-md border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3>Popular Articles</h3>
        </div>
        <div className="divide-y divide-border">
          {popularArticles.map((article, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors group"
            >
              <div className="flex-1">
                <h4 className="mb-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h4>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{article.readTime}</span>
                  <span>•</span>
                  <span>{article.views} views</span>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 text-center border border-primary/10">
        <h3 className="mb-2">Need More Help?</h3>
        <p className="text-muted-foreground mb-6">
          Our support team is available 24/7 to assist you with any questions or
          concerns.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors">
            Chat with Support
          </button>
          <button className="bg-white text-foreground px-6 py-3 rounded-full border border-border hover:bg-muted/50 transition-colors">
            Submit a Ticket
          </button>
        </div>
      </div>
    </div>
  );
}
