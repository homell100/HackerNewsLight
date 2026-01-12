import Link from "next/link";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SearchBar from "@/components/SearchBar";
import PostCard from "@/components/PostCard";

interface PostsPageProps {
  searchParams: Promise<{ search?: string }>;
}

async function PostsList({ search }: { search?: string }) {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id ? parseInt(session.user.id, 10) : null;

  const posts = await prisma.post.findMany({
    where: search
      ? {
          title: {
            contains: search,
          },
        }
      : undefined,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      _count: {
        select: { likes: true },
      },
      likes: userId
        ? {
            where: { userId },
            select: { id: true },
          }
        : false,
    },
  });

  if (posts.length === 0) {
    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400">
        {search ? "No posts found matching your search." : "No posts yet. Create the first one!"}
      </p>
    );
  }

  return (
    <div className="grid gap-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={{
            id: post.id,
            title: post.title,
            url: post.url,
            likeCount: post._count.likes,
            comments: post.comments,
            createdAt: post.createdAt.toISOString(),
            isLiked: Array.isArray(post.likes) && post.likes.length > 0,
          }}
        />
      ))}
    </div>
  );
}

async function UserStatus() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    return (
      <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        <span>{session.user.name}</span>
        <a
          href="/api/auth/signout"
          className="text-blue-600 hover:underline dark:text-blue-400"
        >
          Logout
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <Link href="/login" className="text-blue-600 hover:underline dark:text-blue-400">
        Login
      </Link>
      <span className="text-zinc-400">|</span>
      <Link href="/register" className="text-blue-600 hover:underline dark:text-blue-400">
        Register
      </Link>
    </div>
  );
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { search } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 flex justify-end">
        <Suspense fallback={<div className="h-5 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-700" />}>
          <UserStatus />
        </Suspense>
      </div>

      <div className="mb-8 flex items-center justify-between gap-4">
        <Suspense fallback={<div className="h-10 w-full max-w-md animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-700" />}>
          <SearchBar />
        </Suspense>
        <Link
          href="/posts/new"
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Create Post
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-700"
              />
            ))}
          </div>
        }
      >
        <PostsList search={search} />
      </Suspense>
    </div>
  );
}
