import { Mdx } from "@/components/mdx";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import createPostJsonLd from "@/lib/create-post-json-ld";
import { formatDate } from "@/lib/format-date";
import { cn, fadeIn } from "@/lib/utils";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next/types";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata(props: Props) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post) return {};

  const { title, description } = post;
  const images = post.coverImage ?? undefined;

  const metadata: Metadata = {
    title,
    description,
    alternates: {
      canonical: `/blog/${params.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "Alex Kates | Blog",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
      creator: "@thealexkates",
    },
  };

  return metadata;
}

export default async function Page(props: Props) {
  const params = await props.params;
  const post = getPostBySlug(params.slug);

  if (!post) notFound();

  const jsonLd = createPostJsonLd(post);

  const { coverImage, publishedAt, readTimeInMinutes, title, markdown } = post;

  return (
    <>
      <header className={cn(fadeIn, "mb-10 flex flex-col gap-8 pt-4 sm:pt-8")}>
        <div className="flex flex-col gap-3">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
          <div className="flex items-center gap-2 text-sm tabular-nums text-muted-foreground">
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{readTimeInMinutes} min read</span>
          </div>
        </div>
        {coverImage ? (
          <Image src={coverImage} alt="" width={1200} height={630} priority className="aspect-[1.9/1] w-full rounded-2xl border object-cover" />
        ) : null}
      </header>
      <article className={cn(fadeIn, "animation-delay-75")}>
        <Mdx code={markdown} />
      </article>
      <script id="jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}
