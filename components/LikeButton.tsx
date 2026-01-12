"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LikeButtonProps {
  postId: number;
  initialLikeCount: number;
  initialIsLiked: boolean;
}

export default function LikeButton({
  postId,
  initialLikeCount,
  initialIsLiked,
}: LikeButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    if (!session) {
      router.push("/login");
      return;
    }

    setIsLoading(true);

    // Optimistic update
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);

    try {
      const res = await fetch(`/api/posts/${postId}/like`, {
        method: "POST",
      });

      if (!res.ok) {
        // Revert on error
        setIsLiked(isLiked);
        setLikeCount(likeCount);
      } else {
        const data = await res.json();
        setIsLiked(data.liked);
        setLikeCount(data.likeCount);
      }
    } catch {
      // Revert on error
      setIsLiked(isLiked);
      setLikeCount(likeCount);
    }

    setIsLoading(false);
  }

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`flex items-center gap-1 transition-colors ${
        isLiked
          ? "text-red-500"
          : "text-zinc-600 hover:text-red-500 dark:text-zinc-400"
      } disabled:cursor-not-allowed`}
      aria-label={isLiked ? "Unlike post" : "Like post"}
    >
      <span>{isLiked ? "\u2665" : "\u2661"}</span>
      <span>{likeCount.toLocaleString()}</span>
    </button>
  );
}
