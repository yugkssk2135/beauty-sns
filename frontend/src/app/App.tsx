import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { SignUp } from "./components/auth/SignUp";
import { Login } from "./components/auth/Login";
import { Navigation } from "./components/layout/Navigation";
import { ExploreFeed } from "./components/feed/ExploreFeed";
import { ProfilePage } from "./components/profile/ProfilePage";
import { SearchPage } from "./components/search/SearchPage";
import { CreatePost } from "./components/post/CreatePost";
import { PostDetail } from "./components/post/PostDetail";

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

interface User {
  username: string;
  email: string;
  bio?: string;
  avatar?: string;
  postCount: number;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [currentPage, setCurrentPage] = useState("explore");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Mock data
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: { username: "sarah_designs", avatar: undefined },
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
      content: "Embracing the quiet luxury aesthetic in my latest project. Warm tones and minimal composition.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      commentCount: 12,
      likeCount: 145,
    },
    {
      id: "2",
      author: { username: "alex_studio", avatar: undefined },
      content: "Sometimes less is more. Finding beauty in simplicity and intentional design.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      commentCount: 8,
      likeCount: 89,
    },
    {
      id: "3",
      author: { username: "minimalist_works", avatar: undefined },
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800",
      content: "Neutral palette exploration. Cream, terracotta, and warm beige.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      commentCount: 23,
      likeCount: 234,
    },
  ]);

  const [users, setUsers] = useState<User[]>([
    { username: "sarah_designs", email: "sarah@example.com", bio: "Design enthusiast", postCount: 1 },
    { username: "alex_studio", email: "alex@example.com", bio: "Minimalist creator", postCount: 1 },
    { username: "minimalist_works", email: "minimal@example.com", bio: "Less is more", postCount: 1 },
  ]);

  const [comments, setComments] = useState<Record<string, Comment[]>>({
    "1": [
      {
        id: "c1",
        author: { username: "design_lover" },
        content: "Beautiful work! The color palette is stunning.",
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
      },
    ],
  });

  const handleSignUp = (email: string, password: string, username: string) => {
    const newUser: User = {
      username,
      email,
      bio: "",
      postCount: 0,
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    setCurrentPage("explore");
  };

  const handleLogin = (email: string, password: string) => {
    const user = users.find((u) => u.email === email);
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setCurrentPage("explore");
    }
  };

  const handleCreatePost = (content: string, image?: File) => {
    if (!currentUser) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        username: currentUser.username,
        avatar: currentUser.avatar,
      },
      image: image ? URL.createObjectURL(image) : undefined,
      content,
      timestamp: new Date(),
      commentCount: 0,
      likeCount: 0,
    };

    setPosts([newPost, ...posts]);
    setCurrentUser({ ...currentUser, postCount: currentUser.postCount + 1 });
  };

  const handleAddComment = (postId: string, content: string) => {
    if (!currentUser) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author: {
        username: currentUser.username,
        avatar: currentUser.avatar,
      },
      content,
      timestamp: new Date(),
    };

    setComments({
      ...comments,
      [postId]: [...(comments[postId] || []), newComment],
    });

    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, commentCount: post.commentCount + 1 }
          : post
      )
    );
  };

  const handleNavigate = (page: string) => {
    if (page === "create") {
      setShowCreatePost(true);
    } else {
      setCurrentPage(page);
    }
  };

  useEffect(() => {
    if (currentPage !== "explore" && currentPage !== "feed" && currentPage !== "profile" && currentPage !== "search") {
      setShowCreatePost(false);
    }
  }, [currentPage]);

  if (!isAuthenticated) {
    return authMode === "login" ? (
      <Login
        onSwitchToSignUp={() => setAuthMode("signup")}
        onLogin={handleLogin}
      />
    ) : (
      <SignUp
        onSwitchToLogin={() => setAuthMode("login")}
        onSignUp={handleSignUp}
      />
    );
  }

  const userPosts = currentUser
    ? posts.filter((post) => post.author.username === currentUser.username)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === "explore" && (
        <ExploreFeed posts={posts} onPostClick={setSelectedPost} />
      )}

      {currentPage === "feed" && currentUser && (
        <ProfilePage
          user={currentUser}
          posts={userPosts}
          isOwnProfile={true}
          onPostClick={setSelectedPost}
        />
      )}

      {currentPage === "profile" && currentUser && (
        <ProfilePage
          user={currentUser}
          posts={userPosts}
          isOwnProfile={true}
          onPostClick={setSelectedPost}
        />
      )}

      {currentPage === "search" && (
        <SearchPage
          users={users}
          onUserClick={(username) => {
            const user = users.find((u) => u.username === username);
            if (user) {
              setCurrentPage("profile");
            }
          }}
        />
      )}

      <AnimatePresence>
        {showCreatePost && (
          <CreatePost
            onClose={() => setShowCreatePost(false)}
            onSubmit={handleCreatePost}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPost && (
          <PostDetail
            post={selectedPost}
            comments={comments[selectedPost.id] || []}
            onClose={() => setSelectedPost(null)}
            onAddComment={(content) => handleAddComment(selectedPost.id, content)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
