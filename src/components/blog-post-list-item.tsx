import { formatDate } from "@/lib/format-date";
import { BlogPost } from "@/types/blog";
import Link from "next/link";

type Props = {
  post: BlogPost;
};

export default function BlogPostListItem({ post }: Props) {
  return (
    <li>
      <Link
        href={`/blog/${post.slug}`}
        data-glide
        className="flex flex-col gap-1 rounded-xl px-3 py-3 active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <h3 className="text-pretty font-medium leading-snug">{post.title}</h3>
        <time dateTime={post.publishedAt} className="shrink-0 text-sm tabular-nums text-muted-foreground">
          {formatDate(post.publishedAt)}
        </time>
      </Link>
    </li>
  );
}
