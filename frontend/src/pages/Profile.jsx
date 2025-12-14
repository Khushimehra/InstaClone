import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function loadProfile() {
      const data = await apiRequest("/api/users/me", "GET", null, token);

      if (data.message) {
        setError(data.message);
      } else {
        setUser(data);
      }
    }

    loadProfile();
  }, [token]);

  if (error) {
    return <p className="text-center mt-6 text-red-500">{error}</p>;
  }

  if (!user) return null;

  return (
    <div className="max-w-xl mx-auto mt-6 space-y-4">
      <h2 className="text-xl font-semibold">{user.username}</h2>

      <div className="flex gap-6 text-sm">
        <p>{user.followers?.length || 0} followers</p>
        <p>{user.following?.length || 0} following</p>
      </div>

      <h3 className="font-medium mt-4">Posts</h3>

      {user.posts?.length === 0 && (
        <p className="text-gray-500 text-sm">No posts yet</p>
      )}

      {user.posts?.map((post) => (
        <img key={post._id} src={post.imageUrl} className="rounded-md" />
      ))}
    </div>
  );
}
