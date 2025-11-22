import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { BlogCard, BlogPost } from "./BlogCard";
import { BlogFilters } from "./BlogFilters";
import { MobileFilterDrawer } from "./MobileFilterDrawer";
import { Button } from "./ui/button";

interface BlogPageProps {
  onNavigateToBlogDetail?: (postId: string) => void;
}

// Mock blog posts data
const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Ultimate Guide to Meal Planning for Weight Loss Success",
    excerpt: "Discover evidence-based strategies for creating nutritious meal plans that support sustainable weight loss while maintaining energy and satisfaction throughout your day.",
    category: "Nutrition",
    author: { name: "Dr. Sarah Ahmed", avatar: "" },
    date: "Nov 20, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&h=450&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "How AI is Revolutionizing Personalized Nutrition Recommendations",
    excerpt: "Explore how artificial intelligence and machine learning are transforming the way we approach diet planning and nutritional guidance for better health outcomes.",
    category: "AI in Food",
    author: { name: "Alex Thompson", avatar: "" },
    date: "Nov 19, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
    featured: true,
  },
  {
    id: "3",
    title: "10 High-Protein Halal Recipes for Muscle Building",
    excerpt: "A comprehensive collection of delicious halal-certified, protein-rich meals perfect for supporting muscle growth and recovery after workouts.",
    category: "Recipes",
    author: { name: "Chef Fatima Khan", avatar: "" },
    date: "Nov 18, 2025",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=450&fit=crop",
  },
  {
    id: "4",
    title: "Understanding Vitamin Deficiencies and Their Impact on Energy Levels",
    excerpt: "Learn about common vitamin deficiencies, their symptoms, and how proper supplementation can dramatically improve your daily energy and overall wellbeing.",
    category: "Supplements",
    author: { name: "Dr. Michael Chen", avatar: "" },
    date: "Nov 17, 2025",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=450&fit=crop",
  },
  {
    id: "5",
    title: "The Science Behind Low-Carb Diets: What Really Works",
    excerpt: "An evidence-based analysis of low-carb dieting approaches, examining the research behind keto, paleo, and other popular low-carb nutrition strategies.",
    category: "Nutrition",
    author: { name: "Dr. Sarah Ahmed", avatar: "" },
    date: "Nov 16, 2025",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=450&fit=crop",
  },
  {
    id: "6",
    title: "5 Simple Fitness Habits That Transform Your Health",
    excerpt: "Small, sustainable changes to your daily routine that can lead to significant improvements in physical fitness, mental clarity, and overall wellness.",
    category: "Fitness",
    author: { name: "Coach Maria Rodriguez", avatar: "" },
    date: "Nov 15, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=450&fit=crop",
  },
  {
    id: "7",
    title: "Managing Diabetes Through Strategic Meal Planning",
    excerpt: "Practical guidance on creating balanced, blood-sugar-friendly meal plans that help manage diabetes while still enjoying delicious, satisfying foods.",
    category: "Health",
    author: { name: "Dr. James Wilson", avatar: "" },
    date: "Nov 14, 2025",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&h=450&fit=crop",
  },
  {
    id: "8",
    title: "Quick Energy-Boosting Snacks for Busy Professionals",
    excerpt: "Discover convenient, nutritious snack ideas that provide sustained energy throughout your workday without compromising your health goals.",
    category: "Tips",
    author: { name: "Emma Davis", avatar: "" },
    date: "Nov 13, 2025",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=450&fit=crop",
  },
  {
    id: "9",
    title: "Plant-Based Protein: Complete Guide for Vegan Athletes",
    excerpt: "Everything you need to know about meeting protein requirements on a vegan diet, including optimal food combinations and supplement strategies.",
    category: "Nutrition",
    author: { name: "Coach Maria Rodriguez", avatar: "" },
    date: "Nov 12, 2025",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=450&fit=crop",
  },
];

export function BlogPage({ onNavigateToBlogDetail }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter posts based on search and selected filters
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(post.category);

    return matchesSearch && matchesCategory;
  });

  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (selectedSort === "newest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    // Add other sort logic here
    return 0;
  });

  const handleReset = () => {
    setSelectedCategories([]);
    setSelectedTags([]);
    setSelectedSort("newest");
  };

  const activeFiltersCount =
    selectedCategories.length + selectedTags.length + (selectedSort !== "newest" ? 1 : 0);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 dark:from-primary/10 dark:via-[#0B1220] dark:to-secondary/10 border-b border-border pt-24 lg:pt-28 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4 text-foreground">Rizq AI Blog</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Insights on nutrition, health, AI-powered food science, and wellness
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-xl bg-white dark:bg-[#0F1724] border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="flex gap-8">
          {/* Desktop Filters Sidebar - Sticky */}
          <aside className="hidden lg:block flex-shrink-0">
            <div className="sticky" style={{ top: "calc(80px + 1.5rem)" }}>
              <BlogFilters
                selectedCategories={selectedCategories}
                selectedTags={selectedTags}
                selectedSort={selectedSort}
                onCategoriesChange={setSelectedCategories}
                onTagsChange={setSelectedTags}
                onSortChange={setSelectedSort}
                onReset={handleReset}
              />
            </div>
          </aside>

          {/* Blog Grid */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filter Button & Active Filters */}
            <div className="lg:hidden mb-6">
              <Button
                onClick={() => setMobileFiltersOpen(true)}
                variant="outline"
                className="w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/20 dark:bg-primary/30 text-primary text-xs">
                      {activeFiltersCount}
                    </span>
                  )}
                </span>
              </Button>

              {/* Active Filters Chips */}
              {(selectedCategories.length > 0 || selectedTags.length > 0) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedCategories.map((category) => (
                    <span
                      key={category}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 text-primary text-sm"
                    >
                      {category}
                      <button
                        onClick={() =>
                          setSelectedCategories(selectedCategories.filter((c) => c !== category))
                        }
                        className="hover:bg-primary/20 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  {selectedTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#16A34A]/20 dark:bg-[#16A34A]/30 text-[#16A34A] text-sm"
                    >
                      {tag}
                      <button
                        onClick={() => setSelectedTags(selectedTags.filter((t) => t !== tag))}
                        className="hover:bg-[#16A34A]/30 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                {sortedPosts.length} {sortedPosts.length === 1 ? "article" : "articles"} found
              </p>
            </div>

            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {sortedPosts.map((post, index) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  variant={index < 2 && post.featured ? "featured" : "default"}
                  onClick={() => onNavigateToBlogDetail?.(post.id)}
                />
              ))}
            </div>

            {/* No Results */}
            {sortedPosts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">No articles found matching your filters.</p>
                <Button onClick={handleReset} variant="outline">
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        selectedCategories={selectedCategories}
        selectedTags={selectedTags}
        selectedSort={selectedSort}
        onCategoriesChange={setSelectedCategories}
        onTagsChange={setSelectedTags}
        onSortChange={setSelectedSort}
        onReset={handleReset}
        onApply={() => {}}
      />
    </div>
  );
}
