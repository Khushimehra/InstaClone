import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [activePost, setActivePost] = useState(null);
  const [commentText, setCommentText] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function loadProfile() {
      const data = await apiRequest("/api/users/me", "GET", null, token);
      setUser(data);
    }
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

  const addComment = async (id) => {
    if (!commentText) return;

    const updated = await apiRequest(
      `/api/posts/comment/${id}`,
      "POST",
      { text: commentText },
      token
    );

    setUser((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p._id === id ? updated : p)),
    }));

    setCommentText("");
  };

  if (!user) return null;

  return (
    <div className="max-w-[975px] mx-auto px-4 py-6">
      {/* PROFILE HEADER */}
      <div className="flex items-center gap-8">
        <div className="w-20 h-20 rounded-full bg-gray-300 flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10">
            <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
          </svg>
        </div>

        <div>
          <h2 className="text-xl font-semibold">{user.username}</h2>

          <div className="flex gap-6 text-sm mt-2">
            <p>
              <b>{user.posts.length}</b> posts
            </p>
            <p>
              <b>{user.followers.length}</b> followers
            </p>
            <p>
              <b>{user.following.length}</b> following
            </p>
          </div>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="mt-3 text-sm text-red-500"
          >
            Logout
          </button>
        </div>
      </div>

      {/* POSTS GRID */}
      <div className="grid grid-cols-3 gap-1 mt-8">
        {user.posts.map((post) => (
          <img
            key={post._id}
            src={post.imageUrl}
            onClick={() => setActivePost(post)}
            className="aspect-square object-cover cursor-pointer"
          />
        ))}
      </div>

      {/* POST MODAL */}
      {activePost && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-md rounded-lg overflow-hidden">
            <img src={activePost.imageUrl} className="w-full" />

            <div className="p-4 space-y-2">
              {/* ACTIONS */}
              <div className="flex gap-4 text-xl">
                <button onClick={() => likePost(activePost._id)}>❤️</button>
                <button>💬</button>
              </div>

              <p className="text-sm font-semibold">
                {activePost.likes.length} likes
              </p>

              {/* COMMENTS */}
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {activePost.comments.map((c) => (
                  <p key={c._id} className="text-xs text-gray-600">
                    {c.text}
                  </p>
                ))}
              </div>

              {/* ADD COMMENT */}
              <div className="flex gap-2">
                <Input
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button onClick={() => addComment(activePost._id)}>Post</Button>
              </div>

              <button
                onClick={() => setActivePost(null)}
                className="text-sm text-gray-500 mt-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
