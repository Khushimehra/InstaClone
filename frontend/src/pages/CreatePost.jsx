import { useState } from "react";
import { apiRequest } from "../lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CreatePost({ onPostCreated }) {
  const [post, setPost] = useState({ imageUrl: "", caption: "" });
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    if (!post.imageUrl || !post.caption) {
      setError("Image URL and caption are required");
      return;
    }

    const res = await apiRequest("/api/posts/create", "POST", post, token);

    if (res._id) {
      setPost({ imageUrl: "", caption: "" });
      setError("");
      onPostCreated && onPostCreated(); // refresh feed/profile
    } else {
      setError(res.message || "Failed to create post");
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-white space-y-3">
      <h2 className="font-semibold">Create Post</h2>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Input
        name="imageUrl"
        placeholder="Image URL"
        value={post.imageUrl}
        onChange={handleChange}
      />
      <Input
        name="caption"
        placeholder="Write a caption..."
        value={post.caption}
        onChange={handleChange}
      />

      <Button onClick={handleCreate}>Post</Button>
    </div>
  );
}
