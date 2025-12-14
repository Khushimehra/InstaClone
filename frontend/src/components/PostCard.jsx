import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PostCard({ post, onLike, onComment, onFollow }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const handleComment = () => {
    if (!commentText) return;
    onComment(post._id, commentText);
    setCommentText("");
  };

  return (
    <div className="border rounded-lg bg-white">
      {/* User info and Follow */}
      <div className="flex justify-between items-center px-4 py-2 border-b">
        <p className="font-medium text-sm">{post.user?.username || "User"}</p>

        <Button
          size="sm"
          variant="outline"
          onClick={() => onFollow(post.user._id)}
        >
          Follow
        </Button>
      </div>

      {/* Post image */}
      <img src={post.imageUrl} alt="post" className="w-full" />

      <div className="p-4 space-y-3">
        <p className="font-medium">{post.caption}</p>

        <p className="text-sm text-gray-600">{post.likes.length} likes</p>

        <div className="flex gap-3">
          <Button size="sm" variant="ghost" onClick={() => onLike(post._id)}>
            ❤️ Like
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowComments(!showComments)}
          >
            💬 Comments
          </Button>
        </div>

        {showComments && (
          <div className="space-y-2">
            {post.comments.map((c) => (
              <p key={c._id} className="text-sm">
                {c.text}
              </p>
            ))}

            <div className="flex gap-2">
              <Input
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <Button size="sm" onClick={handleComment}>
                Post
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
