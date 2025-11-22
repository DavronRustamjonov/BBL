import { Clock, ArrowRight, User } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: {
    name: string;
    avatar?: string;
  };
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "featured" | "horizontal";
  onClick?: () => void;
}

export function BlogCard({ post, variant = "default", onClick }: BlogCardProps) {
  const cardClasses = variant === "horizontal" 
    ? "flex flex-col md:flex-row gap-4 md:gap-6" 
    : "flex flex-col";
  
  const imageClasses = variant === "horizontal"
    ? "md:w-1/3 flex-shrink-0"
    : "w-full";

  const categoryColors: Record<string, string> = {
    Nutrition: "bg-primary/20 dark:bg-primary/30 text-primary",
    Fitness: "bg-secondary/20 dark:bg-secondary/30 text-secondary",
    Health: "bg-success/20 dark:bg-success/30 text-success",
    Supplements: "bg-warning/20 dark:bg-warning/30 text-warning",
    "AI in Food": "bg-info/20 dark:bg-info/30 text-info",
    Recipes: "bg-accent-green/20 dark:bg-accent-green/30 text-[#16A34A]",
    Tips: "bg-muted-foreground/20 dark:bg-muted-foreground/30 text-muted-foreground",
  };

  return (
    <article
      onClick={onClick}
      className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
        ${variant === "featured" ? "col-span-full md:col-span-2" : ""}
        bg-white dark:bg-[#111827] border border-border`}
    >
      <div className={cardClasses}>
        {/* Image Container */}
        <div className={`relative overflow-hidden ${imageClasses}`}>
          <div className={`relative ${variant === "featured" ? "aspect-[21/9]" : "aspect-video"} overflow-hidden`}>
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 rounded-full text-xs ${
                categoryColors[post.category] || "bg-muted text-muted-foreground"
              }`}>
                {post.category}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`p-6 flex flex-col flex-1 ${variant === "horizontal" ? "md:py-4" : ""}`}>
          {/* Title */}
          <h3 className={`mb-3 text-foreground group-hover:text-primary transition-colors ${
            variant === "featured" ? "text-2xl lg:text-3xl" : "text-xl"
          } line-clamp-2`}>
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-muted-foreground mb-4 line-clamp-3 flex-1">
            {post.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            {/* Author & Date */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {post.author.avatar ? (
                  <ImageWithFallback
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                )}
                <span className="text-sm text-foreground">{post.author.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">·</span>
              <span className="text-sm text-muted-foreground">{post.date}</span>
            </div>

            {/* Read Time & Arrow */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{post.readTime}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-primary transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
