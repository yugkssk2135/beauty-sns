import { motion } from "motion/react";
import { Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

interface User {
  username: string;
  bio?: string;
  avatar?: string;
  postCount: number;
}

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

interface ProfilePageProps {
  user: User;
  posts: Post[];
  isOwnProfile: boolean;
  onPostClick: (post: Post) => void;
  onEditProfile?: () => void;
}

export function ProfilePage({
  user,
  posts,
  isOwnProfile,
  onPostClick,
  onEditProfile,
}: ProfilePageProps) {
  const getInitials = (name: string) => {
    return name
      .split("_")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="pt-20 pb-20 md:pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
            <Avatar className="h-32 w-32">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-accent text-3xl">
                {getInitials(user.username)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                <h1 className="text-3xl text-foreground">{user.username}</h1>
                {isOwnProfile && onEditProfile && (
                  <Button
                    onClick={onEditProfile}
                    variant="outline"
                    size="sm"
                    className="gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    Edit
                  </Button>
                )}
              </div>

              {user.bio && (
                <p className="text-foreground-secondary mb-4">{user.bio}</p>
              )}

              <div className="flex items-center justify-center md:justify-start gap-6">
                <div>
                  <span className="font-medium text-foreground">{user.postCount}</span>
                  <span className="text-foreground-secondary ml-1">posts</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="border-t border-border pt-8">
          <h2 className="text-xl font-display text-foreground mb-6">Posts</h2>
          {posts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-foreground-secondary text-lg">No posts yet</p>
              {isOwnProfile && (
                <p className="text-foreground-secondary text-sm mt-2">
                  Share your first post to get started
                </p>
              )}
            </motion.div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => onPostClick(post)}
                  className="aspect-square bg-surface rounded-lg overflow-hidden cursor-pointer"
                >
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.content}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4">
                      <p className="text-foreground-secondary text-sm line-clamp-4">
                        {post.content}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
