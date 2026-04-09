import { motion } from "motion/react";
import { PostCard } from "../post/PostCard";
import { useState } from "react";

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

interface ExploreFeedProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

export function ExploreFeed({ posts, onPostClick }: ExploreFeedProps) {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div className="pt-20 pb-20 md:pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl mb-2 text-foreground">Explore</h1>
            <p className="text-foreground-secondary">Discover posts from the community</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView("grid")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-foreground-secondary hover:bg-background"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                view === "list"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-foreground-secondary hover:bg-background"
              }`}
            >
              List
            </button>
          </div>
        </motion.div>

        {posts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-foreground-secondary text-lg">No posts yet</p>
            <p className="text-foreground-secondary text-sm mt-2">
              Be the first to share something!
            </p>
          </motion.div>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-2 md:grid-cols-3 gap-4"
                : "space-y-4 max-w-2xl mx-auto"
            }
          >
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <PostCard
                  post={post}
                  variant={view}
                  onClick={() => onPostClick(post)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
