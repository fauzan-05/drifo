import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialShell from "@/components/layout/editorial-shell";
import { publicPosts } from "@/server/services/public-content";
export const dynamic = "force-dynamic";



export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = (await publicPosts()).find((entry) => entry.slug === slug);
  return { title: post?.title ?? "Story not found", description: post?.excerpt };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = (await publicPosts()).find((entry) => entry.slug === slug);
  if (!post) notFound();
  return <EditorialShell active="/blog" kicker={`JOURNAL / ${post.category}`} title="Behind the sound." accent="A closer listen." description={post.excerpt}><article className="journal-article"><Link href="/blog" className="read-story">← Back to journal</Link><h2>{post.title}</h2><img src={post.image} alt={post.alt} />{post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article></EditorialShell>;
}
