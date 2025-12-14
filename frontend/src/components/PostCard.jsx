import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

export default function PostCard({
  post,
  onLike,
  onComment,
  onFollow,
  currentUserId,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const isLiked = post.likes.includes(currentUserId);
  const isFollowing = post.user?.isFollowing;

  const handleComment = () => {
    if (!commentText) return;
    onComment(post._id, commentText);
    setCommentText("");
  };

  return (
    <div className="border rounded-lg bg-white">
      {/* USER */}
      <div className="flex justify-between items-center px-4 py-2 border-b">
        <p className="font-medium text-sm">{post.user?.username}</p>

        <Button
          size="sm"
          variant="ghost"
          onClick={() => onFollow(post.user._id)}
        >
          {isFollowing ? "Unfollow" : "Follow"}
        </Button>
      </div>

      {/* IMAGE */}
      <img src={post.imageUrl} className="w-full object-cover" />

      {/* ACTIONS */}
      <div className="px-4 pt-3 space-y-2">
        <div className="flex gap-4 text-xl">
          <button onClick={() => onLike(post._id)}>
            {isLiked ? <FaHeart className="text-red-500" /> : <FiHeart />}
          </button>

          <button onClick={() => setShowComments(!showComments)}>
            <FiMessageCircle />
          </button>
        </div>

        <p className="text-sm font-semibold">{post.likes.length} likes</p>
        <p className="text-sm">{post.caption}</p>

        {/* COMMENTS */}
        {showComments && (
          <div className="space-y-2">
            {post.comments.map((c) => (
              <p key={c._id} className="text-xs text-gray-600">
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
