import LikeButton from "./LikeButton";

interface Post {
  id: number;
  title: string;
  url: string;
  likeCount: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
}

interface PostCardProps {
  post: Post;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-800">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg font-semibold text-zinc-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
      >
        {post.title}
      </a>
      <p className="mt-1 truncate text-sm text-zinc-500 dark:text-zinc-400">
        {post.url}
      </p>
      <div className="mt-3 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
        <LikeButton
          postId={post.id}
          initialLikeCount={post.likeCount}
          initialIsLiked={post.isLiked}
        />
        <span className="flex items-center gap-1">
          <span>&#128172;</span>
          {post.comments}
        </span>
        <span className="ml-auto">{formatDate(post.createdAt)}</span>
      </div>
    </div>
  );
}
