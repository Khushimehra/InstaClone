import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import CreatePost from "./CreatePost";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  // 🔹 reusable function
  const loadProfile = async () => {
    const data = await apiRequest("/api/users/me", "GET", null, token);
    setUser(data);
  };

  useEffect(() => {
    loadProfile();
  }, [token]);

  const likePost = async (id) => {
    const updated = await apiRequest(
      `/api/posts/like/${id}`,
      "POST",
      null,
      token
    );

    setUser((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p._id === id ? updated : p)),
    }));
  };

  const addComment = async (id, text) => {
    const updated = await apiRequest(
      `/api/posts/comment/${id}`,
      "POST",
      { text },
      token
    );

    setUser((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p._id === id ? updated : p)),
    }));
  };

  if (!user) return null;

  return (
    <div className="max-w-[470px] mx-auto py-6 space-y-6">
      {/* PROFILE HEADER */}
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-gray-300" />
        <div>
          <h2 className="text-xl font-semibold">{user.username}</h2>
          <p className="text-sm">
            <b>{user.posts.length}</b> posts · <b>{user.followers.length}</b>{" "}
            followers · <b>{user.following.length}</b> following
          </p>
        </div>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
          className="text-sm text-red-500"
        >
          Logout
        </button>
      </div>
      {/* ✅ LOGOUT */}

      {/* ✅ CREATE POST WITH REFRESH */}
      <CreatePost onPostCreated={loadProfile} />

      {/* POSTS */}
      {user.posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          currentUserId={user._id}
          onLike={likePost}
          onComment={addComment}
          onFollow={() => {}}
        />
      ))}
    </div>
  );
}
