import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function loadFeed() {
      const data = await apiRequest("/api/posts/feed", "GET", null, token);

      if (Array.isArray(data)) {
        setPosts(data);
      } else {
        setError(data.message || "Failed to load feed");
      }
    }

    loadFeed();
  }, [token]);

  // like
  const likePost = async (id) => {
    const updatedPost = await apiRequest(
      `/api/posts/like/${id}`,
      "POST",
      null,
      token
    );

    setPosts((prev) => prev.map((p) => (p._id === id ? updatedPost : p)));
  };

  // comment
  const commentPost = async (id, text) => {
    const updatedPost = await apiRequest(
      `/api/posts/comment/${id}`,
      "POST",
      { text },
      token
    );

    setPosts((prev) => prev.map((p) => (p._id === id ? updatedPost : p)));
  };

  // follow
  const followUser = async (userId) => {
    await apiRequest(`/api/users/follow/${userId}`, "POST", null, token);

    const data = await apiRequest("/api/posts/feed", "GET", null, token);
    setPosts(data);
  };

  if (error) {
    return <p className="text-center mt-6 text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-[470px] mx-auto py-6 space-y-6">
      {posts.length === 0 && (
        <p className="text-center text-gray-500">No posts yet</p>
      )}

      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onLike={likePost}
          onComment={commentPost}
          onFollow={followUser}
        />
      ))}
    </div>
  );
}
