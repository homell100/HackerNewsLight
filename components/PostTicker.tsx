"use client";

import { useEffect, useRef } from "react";

interface Post {
  title: string;
  url: string;
  likes: number;
  comments: number;
  createdAt: Date;
}

const syntheticPosts: Post[] = [
  {
    title: "Introducing Next.js 16",
    url: "https://nextjs.org/blog/next-16",
    likes: 2453,
    comments: 187,
    createdAt: new Date("2025-01-10"),
  },
  {
    title: "React 19 is here",
    url: "https://react.dev/blog/react-19",
    likes: 5821,
    comments: 432,
    createdAt: new Date("2025-01-08"),
  },
  {
    title: "Tailwind CSS v4 released",
    url: "https://tailwindcss.com/blog/v4",
    likes: 3102,
    comments: 256,
    createdAt: new Date("2025-01-05"),
  },
  {
    title: "TypeScript 5.7 announcement",
    url: "https://devblogs.microsoft.com/typescript",
    likes: 1897,
    comments: 143,
    createdAt: new Date("2025-01-03"),
  },
  {
    title: "Vercel Edge Functions update",
    url: "https://vercel.com/blog/edge-functions",
    likes: 982,
    comments: 78,
    createdAt: new Date("2025-01-01"),
  },
];

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostTicker() {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    let animationId: number;
    let position = 0;

    const animate = () => {
      position -= 1;
      const contentWidth = ticker.scrollWidth / 2;
      if (Math.abs(position) >= contentWidth) {
        position = 0;
      }
      ticker.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const posts = [...syntheticPosts, ...syntheticPosts];

  return (
    <div className="mx-auto w-[90%] overflow-hidden bg-zinc-900 py-3">
      <div ref={tickerRef} className="flex whitespace-nowrap">
        {posts.map((post, index) => (
          <div
            key={index}
            className="mx-4 inline-flex items-center gap-4 rounded-lg bg-zinc-800 px-4 py-2"
          >
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white hover:text-blue-400"
            >
              {post.title}
            </a>
            <span className="text-zinc-400">|</span>
            <span className="text-red-400">♥ {post.likes.toLocaleString()}</span>
            <span className="text-blue-400">💬 {post.comments}</span>
            <span className="text-zinc-500">{formatDate(post.createdAt)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}