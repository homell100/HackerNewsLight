"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") ?? "");

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (search) {
        router.push(`/posts?search=${encodeURIComponent(search)}`);
      } else {
        router.push("/posts");
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [search, router]);

  return (
    <input
      type="text"
      placeholder="Search posts by title..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full max-w-md rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400"
    />
  );
}
