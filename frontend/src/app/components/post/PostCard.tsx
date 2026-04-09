import { motion } from "motion/react";
import { Heart, MessageCircle, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { formatDistanceToNow } from "date-fns";

interface Post {
  id: string;
  author: {
    username: string;
    avatar?: string;
  };
  image?: string;
  content: string;
  timestamp: Date;
  commentCount: number;
  likeCount?: number;
}

interface PostCardProps {
  post: Post;
  variant?: "grid" | "list";
  onClick: () => void;
}

export function PostCard({ post, variant = "list", onClick }: PostCardProps) {
  const getInitials = (name: string) => {
    return name
      .split("_")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (variant === "grid") {
    return (
      <motion.div
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        onClick={onClick}
        className="cursor-pointer group"
      >
        <div className="aspect-square bg-surface rounded-lg overflow-hidden relative">
          {post.image ? (
            <img
              src={post.image}
              alt={post.content}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface">
              <p className="text-foreground-secondary text-sm p-4 line-clamp-4">
                {post.content}
              </p>
            </div>
          )}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-200" />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={post.author.avatar} />
            <AvatarFallback className="bg-accent text-xs">
              {getInitials(post.author.username)}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-foreground-secondary truncate">
            {post.author.username}
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
      onClick={onClick}
      className="bg-surface rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.author.avatar} />
            <AvatarFallback className="bg-accent">
              {getInitials(post.author.username)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">{post.author.username}</p>
            <p className="text-sm text-foreground-secondary">
              {formatDistanceToNow(post.timestamp, { addSuffix: true })}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-background rounded-full transition-colors">
          <MoreHorizontal className="h-5 w-5 text-foreground-secondary" />
        </button>
      </div>

      {post.image && (
        <div className="w-full aspect-square bg-background">
          <img
            src={post.image}
            alt={post.content}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4">
        <p className="text-foreground mb-3">{post.content}</p>
        <div className="flex items-center gap-4 text-foreground-secondary">
          <button className="flex items-center gap-2 hover:text-primary transition-colors">
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm">{post.commentCount}</span>
          </button>
          {post.likeCount !== undefined && (
            <button className="flex items-center gap-2 hover:text-primary transition-colors">
              <Heart className="h-5 w-5" />
              <span className="text-sm">{post.likeCount}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
