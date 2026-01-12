import Link from "next/link";
import PostForm from "@/components/PostForm";

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-8">
      <div className="mb-6">
        <Link
          href="/posts"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          &larr; Back to posts
        </Link>
      </div>

      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
        Create New Post
      </h1>

      <PostForm />
    </div>
  );
}
