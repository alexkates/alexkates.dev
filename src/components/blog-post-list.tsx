import { BlogPost } from "@/types/blog";
import { SortTypes } from "@/types/sort-types";
import BlogPostListItem from "./blog-post-list-item";
import Glide from "./glide";

type Props = {
  posts: BlogPost[];
  query?: string;
  sort?: string;
  tags?: string;
};

function BlogPostList({ posts, query = "", sort = "", tags = "" }: Props) {
  const sortedPosts = posts.toSorted((a, b) => {
    if (sort === SortTypes.Date) {
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    }

    return 0;
  });

  const tagsArray = tags?.split(",").filter((t) => t !== "");
  const visiblePosts = sortedPosts.filter((post) => {
    const searchableText = `${post.title} ${post.description} ${post.markdown}`.toLowerCase();
    const isMatchingQuery = searchableText.includes(query.toLowerCase());
    const isMatchingTags = tagsArray.length === 0 || tagsArray.some((tag) => post.tags.includes(tag));
    return isMatchingQuery && isMatchingTags;
  });

  if (visiblePosts.length === 0) {
    return <p className="text-sm text-muted-foreground">No posts match those filters.</p>;
  }

  return (
    <Glide className="-mx-3 [--glide-radius:0.75rem]">
      <ul className="flex flex-col">
        {visiblePosts.map((post) => (
          <BlogPostListItem key={post.slug} post={post} />
        ))}
      </ul>
    </Glide>
  );
}

export default BlogPostList;
