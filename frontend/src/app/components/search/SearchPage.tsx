import { motion } from "motion/react";
import { Search as SearchIcon, X } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Input } from "../ui/input";

interface User {
  username: string;
  bio?: string;
  avatar?: string;
}

interface SearchPageProps {
  users: User[];
  onUserClick: (username: string) => void;
}

export function SearchPage({ users, onUserClick }: SearchPageProps) {
  const [query, setQuery] = useState("");

  const getInitials = (name: string) => {
    return name
      .split("_")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pt-20 pb-20 md:pb-8 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl mb-6 text-foreground">Search</h1>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground-secondary" />
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="pl-10 pr-10 bg-surface border-border"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-background rounded-full transition-colors"
              >
                <X className="h-4 w-4 text-foreground-secondary" />
              </button>
            )}
          </div>
        </motion.div>

        <div className="space-y-2">
          {query === "" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <SearchIcon className="h-12 w-12 text-foreground-secondary mx-auto mb-4" />
              <p className="text-foreground-secondary">
                Search for users by username
              </p>
            </motion.div>
          ) : filteredUsers.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-foreground-secondary">No users found</p>
              <p className="text-foreground-secondary text-sm mt-2">
                Try a different search term
              </p>
            </motion.div>
          ) : (
            filteredUsers.map((user, index) => (
              <motion.div
                key={user.username}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => onUserClick(user.username)}
                className="flex items-center gap-4 p-4 bg-surface rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-accent">
                    {getInitials(user.username)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{user.username}</p>
                  {user.bio && (
                    <p className="text-sm text-foreground-secondary line-clamp-1">
                      {user.bio}
                    </p>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
