import { useState } from "react";
import { apiRequest } from "../lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CreatePost() {
  const [post, setPost] = useState({ imageUrl: "", caption: "" });
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setPost({ ...post, [e.target.name]: e.target.value });
  };

  const handleCreate = async () => {
    if (!token) {
      setError("Please login first");
      return;
    }

    if (!post.imageUrl || !post.caption) {
      setError("Image URL and caption are required");
      return;
    }

    const res = await apiRequest("/api/posts/create", "POST", post, token);

    if (res.message) {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-6 border rounded-lg p-4 bg-white space-y-3">
      <h2 className="font-semibold">Create Post</h2>

      <Input name="imageUrl" placeholder="Image URL" onChange={handleChange} />
      <Input
        name="caption"
        placeholder="Write a caption..."
        onChange={handleChange}
      />

      <Button onClick={handleCreate}>Post</Button>
    </div>
  );
}
