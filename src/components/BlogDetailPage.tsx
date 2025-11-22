import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  User, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Link2,
  Mail,
  TrendingUp
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { BlogCard, BlogPost } from "./BlogCard";

interface BlogDetailPageProps {
  postId: string;
  onNavigateBack: () => void;
  onNavigateToBlogDetail?: (postId: string) => void;
}

// Mock data for the current post
const CURRENT_POST = {
  id: "1",
  title: "The Ultimate Guide to Meal Planning for Weight Loss Success",
  category: "Nutrition",
  author: {
    name: "Dr. Sarah Ahmed",
    avatar: "",
    bio: "Nutritionist and wellness expert with over 15 years of experience in personalized diet planning.",
  },
  date: "November 20, 2025",
  readTime: "8 min read",
  image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=600&fit=crop",
  content: `
    <p>Meal planning is one of the most powerful tools for achieving sustainable weight loss. When done correctly, it removes the guesswork from daily food choices, helps control portions, and ensures you're getting the nutrients your body needs to thrive.</p>

    <h2>Why Meal Planning Works for Weight Loss</h2>
    <p>The science behind meal planning's effectiveness is clear: when you plan your meals in advance, you're more likely to make healthier choices and less likely to resort to convenient but less nutritious options. Studies show that people who plan their meals are 2-3 times more likely to stick to their weight loss goals.</p>

    <h3>Key Benefits of Structured Meal Planning</h3>
    <ul>
      <li>Reduces decision fatigue and impulsive food choices</li>
      <li>Helps maintain consistent calorie intake</li>
      <li>Ensures balanced nutrition across all meals</li>
      <li>Saves time and reduces food waste</li>
      <li>Makes grocery shopping more efficient</li>
    </ul>

    <h2>Getting Started: The Foundation</h2>
    <p>Before diving into meal planning, it's essential to understand your nutritional needs. This includes calculating your baseline metabolic rate, understanding macronutrient ratios, and identifying any dietary restrictions or preferences you may have.</p>

    <div class="highlight-box">
      <h4>Pro Tip: Start Small</h4>
      <p>If you're new to meal planning, don't try to plan every meal for the entire week right away. Start with planning just dinners for 3-4 days, then gradually expand as you get more comfortable with the process.</p>
    </div>

    <h2>The 5-Step Meal Planning Process</h2>

    <h3>1. Set Your Calorie Target</h3>
    <p>Understanding your daily calorie needs is the cornerstone of effective meal planning. Use a reliable calculator or consult with a nutritionist to determine your ideal intake based on your goals, activity level, and body composition.</p>

    <h3>2. Choose Your Macronutrient Ratio</h3>
    <p>Different goals require different macronutrient distributions. For weight loss, a balanced approach of 40% carbs, 30% protein, and 30% healthy fats often works well, though individual needs may vary.</p>

    <h3>3. Build Your Recipe Library</h3>
    <p>Collect 15-20 healthy recipes you enjoy. This gives you enough variety to prevent boredom while keeping planning manageable. Focus on recipes with whole foods, lean proteins, and plenty of vegetables.</p>

    <h3>4. Create Weekly Templates</h3>
    <p>Develop a basic structure for your week. Many people find success with repeating certain meals (like having the same breakfast daily) while rotating lunch and dinner options throughout the week.</p>

    <h3>5. Prep Strategically</h3>
    <p>Batch cooking doesn't mean eating the same thing every day. Cook base ingredients (proteins, grains, vegetables) that can be mixed and matched throughout the week to create variety.</p>

    <h2>Common Mistakes to Avoid</h2>
    <p>Even with the best intentions, meal planning can go wrong. Here are the most common pitfalls and how to avoid them:</p>

    <ul>
      <li><strong>Being too restrictive:</strong> Allow for flexibility and occasional treats to prevent burnout</li>
      <li><strong>Ignoring your preferences:</strong> Include foods you actually enjoy to maintain long-term adherence</li>
      <li><strong>Overcomplicating recipes:</strong> Simple, wholesome meals are often more sustainable</li>
      <li><strong>Forgetting snacks:</strong> Plan for healthy snacks to prevent energy crashes and overeating</li>
    </ul>

    <h2>Meal Planning Tools and Resources</h2>
    <p>Technology can make meal planning easier than ever. Apps like Rizq AI use artificial intelligence to create personalized meal plans based on your preferences, dietary restrictions, and health goals. These tools can save hours of planning time while ensuring nutritionally balanced meals.</p>

    <h2>Making It Sustainable</h2>
    <p>The key to long-term success isn't perfection—it's consistency. Build habits gradually, be patient with yourself, and remember that every small step toward better nutrition is progress worth celebrating.</p>

    <p>Start your meal planning journey today, and you'll be amazed at how much easier weight loss becomes when you have a clear roadmap to follow.</p>
  `,
};

// Mock related posts
const RELATED_POSTS: BlogPost[] = [
  {
    id: "2",
    title: "How AI is Revolutionizing Personalized Nutrition",
    excerpt: "Explore how artificial intelligence is transforming diet planning.",
    category: "AI in Food",
    author: { name: "Alex Thompson", avatar: "" },
    date: "Nov 19, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
  },
  {
    id: "3",
    title: "10 High-Protein Halal Recipes",
    excerpt: "Delicious halal-certified meals for muscle building.",
    category: "Recipes",
    author: { name: "Chef Fatima Khan", avatar: "" },
    date: "Nov 18, 2025",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=450&fit=crop",
  },
];

export function BlogDetailPage({ postId, onNavigateBack, onNavigateToBlogDetail }: BlogDetailPageProps) {
  const handleShare = (platform: string) => {
    // Handle social sharing
    console.log(`Sharing on ${platform}`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220]">
      {/* Back Button */}
      <div className="bg-white dark:bg-[#0F1724] border-b border-border pt-24 lg:pt-28 pb-4">
        <div className="container mx-auto px-4 lg:px-8">
          <button
            onClick={onNavigateBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white dark:bg-[#0F1724] border-b border-border pb-8">
        <div className="container mx-auto px-4 lg:px-8 pt-8">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="px-3 py-1 rounded-full text-sm bg-primary/20 dark:bg-primary/30 text-primary">
                {CURRENT_POST.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="mb-6 text-foreground">{CURRENT_POST.title}</h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                {CURRENT_POST.author.avatar ? (
                  <ImageWithFallback
                    src={CURRENT_POST.author.avatar}
                    alt={CURRENT_POST.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                )}
                <span className="text-foreground">{CURRENT_POST.author.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{CURRENT_POST.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{CURRENT_POST.readTime}</span>
              </div>
            </div>

            {/* Social Share Buttons */}
            <div className="flex items-center gap-3 pb-8 border-b border-border">
              <span className="text-sm text-muted-foreground">Share:</span>
              <button
                onClick={() => handleShare("facebook")}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </button>
              <button
                onClick={() => handleShare("twitter")}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </button>
              <button
                onClick={() => handleShare("linkedin")}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </button>
              <button
                onClick={() => handleShare("copy")}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Link2 className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Article Content */}
          <article className="lg:col-span-8">
            {/* Featured Image */}
            <div className="mb-8 rounded-xl overflow-hidden">
              <ImageWithFallback
                src={CURRENT_POST.image}
                alt={CURRENT_POST.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            {/* Article Body */}
            <div 
              className="prose prose-lg max-w-none
                prose-headings:text-foreground prose-h2:text-3xl prose-h2:mb-4 prose-h2:mt-8
                prose-h3:text-2xl prose-h3:mb-3 prose-h3:mt-6
                prose-h4:text-xl prose-h4:mb-2 prose-h4:mt-4
                prose-p:text-foreground prose-p:mb-4 prose-p:leading-relaxed
                prose-ul:text-foreground prose-ul:mb-4
                prose-li:mb-2
                prose-strong:text-foreground prose-strong:font-semibold
                dark:prose-invert"
              dangerouslySetInnerHTML={{ __html: CURRENT_POST.content }}
            />

            {/* Author Bio */}
            <div className="mt-12 p-6 bg-[#F3F4F6] dark:bg-[#0F1724] rounded-xl border border-border">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="mb-2 text-foreground">About {CURRENT_POST.author.name}</h4>
                  <p className="text-muted-foreground">{CURRENT_POST.author.bio}</p>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky" style={{ top: "calc(80px + 1.5rem)" }}>
              {/* Newsletter Subscription */}
              <div className="mb-8 p-6 bg-white dark:bg-[#111827] rounded-xl border border-border">
                <div className="mb-4">
                  <Mail className="w-10 h-10 text-primary mb-3" />
                  <h4 className="mb-2 text-foreground">Stay Updated</h4>
                  <p className="text-sm text-muted-foreground">
                    Get the latest nutrition tips and health insights delivered to your inbox.
                  </p>
                </div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg bg-[#F3F4F6] dark:bg-[#0F1724] border border-border text-foreground placeholder:text-muted-foreground mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-lg">
                  Subscribe
                </Button>
              </div>

              {/* Trending Topics */}
              <div className="mb-8 p-6 bg-white dark:bg-[#111827] rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h4 className="text-foreground">Trending Topics</h4>
                </div>
                <div className="space-y-3">
                  {["Weight Loss", "Meal Planning", "Halal Nutrition", "Protein Intake", "Energy Boost"].map((topic) => (
                    <button
                      key={topic}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-[#0F1724] text-foreground transition-colors"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Related Articles */}
              <div className="p-6 bg-white dark:bg-[#111827] rounded-xl border border-border">
                <h4 className="mb-4 text-foreground">Related Articles</h4>
                <div className="space-y-4">
                  {RELATED_POSTS.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => onNavigateToBlogDetail?.(post.id)}
                      className="group cursor-pointer"
                    >
                      <div className="flex gap-3 mb-2">
                        <ImageWithFallback
                          src={post.image}
                          alt={post.title}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                            {post.title}
                          </h5>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                      </div>
                      {post.id !== RELATED_POSTS[RELATED_POSTS.length - 1].id && (
                        <div className="border-b border-border mt-4" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
