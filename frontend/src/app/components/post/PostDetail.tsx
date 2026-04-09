import { motion } from "motion/react";
import { X, Send } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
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

interface Comment {
  id: string;
  author: {
    username: string;
    avatar?: string;
  };
  content: string;
  timestamp: Date;
}

interface PostDetailProps {
  post: Post;
  comments: Comment[];
  onClose: () => void;
  onAddComment: (content: string) => void;
}

export function PostDetail({ post, comments, onClose, onAddComment }: PostDetailProps) {
  const [newComment, setNewComment] = useState("");

  const getInitials = (name: string) => {
    return name
      .split("_")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-xl flex flex-col md:flex-row"
      >
        {post.image && (
          <div className="md:w-1/2 bg-background flex items-center justify-center">
            <img
              src={post.image}
              alt={post.content}
              className="w-full h-full object-contain max-h-[50vh] md:max-h-full"
            />
          </div>
        )}

        <div className={`${post.image ? "md:w-1/2" : "w-full"} flex flex-col`}>
          <div className="flex items-center justify-between p-4 border-b border-border">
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
            <button
              onClick={onClose}
              className="p-2 hover:bg-background rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-foreground-secondary" />
            </button>
          </div>

          <div className="p-4 border-b border-border">
            <p className="text-foreground">{post.content}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <h3 className="font-medium text-foreground mb-4">
              Comments ({comments.length})
            </h3>
            {comments.length === 0 ? (
              <p className="text-center text-foreground-secondary py-8">
                No comments yet. Be the first to comment!
              </p>
            ) : (
              comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.author.avatar} />
                    <AvatarFallback className="bg-accent text-xs">
                      {getInitials(comment.author.username)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm text-foreground">
                        {comment.author.username}
                      </span>
                      <span className="text-xs text-foreground-secondary">
                        {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{comment.content}</p>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSubmitComment}
            className="p-4 border-t border-border flex gap-2"
          >
            <Input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 bg-background border-border"
            />
            <Button
              type="submit"
              disabled={!newComment.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}
