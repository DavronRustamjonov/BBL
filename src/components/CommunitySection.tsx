import { MessageSquare, Lightbulb, TrendingUp, Users, Heart, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const communityCards = [
  {
    id: 1,
    title: "Recipe Success Stories",
    description: "Share your cooking experiences and see what others have created",
    icon: Heart,
    posts: 1247,
    members: 3890,
    color: "from-pink-500/10 to-pink-500/5",
    iconColor: "text-pink-500",
  },
  {
    id: 2,
    title: "Nutrition Tips & Tricks",
    description: "Learn from nutrition experts and community members",
    icon: Lightbulb,
    posts: 892,
    members: 5621,
    color: "from-yellow-500/10 to-yellow-500/5",
    iconColor: "text-yellow-600",
  },
  {
    id: 3,
    title: "Weight Loss Journey",
    description: "Support and motivation for your weight management goals",
    icon: TrendingUp,
    posts: 2156,
    members: 8934,
    color: "from-primary/10 to-primary/5",
    iconColor: "text-primary",
  },
  {
    id: 4,
    title: "General Discussion",
    description: "Connect with the community and discuss healthy living",
    icon: MessageSquare,
    posts: 3421,
    members: 12453,
    color: "from-blue-500/10 to-blue-500/5",
    iconColor: "text-blue-500",
  },
  {
    id: 5,
    title: "Ask a Nutritionist",
    description: "Get expert advice from certified nutrition professionals",
    icon: Users,
    posts: 567,
    members: 4231,
    color: "from-secondary/10 to-secondary/5",
    iconColor: "text-secondary",
  },
];

const recentTopics = [
  {
    title: "Best breakfast ideas for busy mornings",
    author: "Sarah Chen",
    replies: 42,
    time: "2 hours ago",
  },
  {
    title: "How to meal prep for the entire week",
    author: "Mike Johnson",
    replies: 78,
    time: "5 hours ago",
  },
  {
    title: "Vegetarian protein sources guide",
    author: "Emma Wilson",
    replies: 156,
    time: "1 day ago",
  },
  {
    title: "Managing diabetes through diet",
    author: "Dr. Ahmed Hassan",
    replies: 93,
    time: "1 day ago",
  },
];

export function CommunitySection() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Community</h2>
        <p className="text-muted-foreground">
          Join our thriving community of health-conscious individuals sharing
          recipes, tips, and support.
        </p>
      </div>

      {/* Community Forums Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {communityCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-border cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}
              >
                <Icon className={`w-7 h-7 ${card.iconColor}`} />
              </div>
              <h3 className="mb-2">{card.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {card.description}
              </p>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span>{card.posts} posts</span>
                  <span>{card.members.toLocaleString()} members</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Topics */}
      <div className="bg-white rounded-2xl shadow-md border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3>Recent Discussions</h3>
        </div>
        <div className="divide-y divide-border">
          {recentTopics.map((topic, index) => (
            <div
              key={index}
              className="p-6 hover:bg-muted/30 transition-colors cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="mb-1 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>by {topic.author}</span>
                    <span>•</span>
                    <span>{topic.replies} replies</span>
                    <span>•</span>
                    <span>{topic.time}</span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 bg-muted/30 text-center">
          <button className="text-primary hover:underline">
            View All Discussions →
          </button>
        </div>
      </div>

      {/* Community Guidelines */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10">
        <h3 className="mb-4">Community Guidelines</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Be respectful and supportive to all community members</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Share accurate information and cite sources when possible</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Keep discussions relevant to health, nutrition, and wellness</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>
              Do not provide medical advice - always recommend consulting
              healthcare professionals
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Report inappropriate content to our moderation team</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
