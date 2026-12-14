import Link from "next/link";
import EditorialShell from "@/components/layout/editorial-shell";
import { publicPosts } from "@/server/services/public-content";
export const dynamic = "force-dynamic";

export const metadata = { title: "Blog", description: "Studio thoughts, live notes, and creative stories." };

export default async function BlogPage() {
  const posts = (await publicPosts());
  return <EditorialShell active="/blog" kicker="THE JOURNAL / NOTES FROM OUR WORLD" title="Beyond the music." accent="Inside the moment." description="Studio thoughts, live energy, and the small things that shape the sound."><section className="editorial-content"><div className="editorial-section-heading"><p>01 / THE LATEST NOTES</p><h2>Stories worth<br /><span>turning up.</span></h2></div>{!posts.length && <p className="content-note">New stories are coming soon.</p>}<div className="blog-grid">{posts.map((post, index) => <Link className={`post-card ${index === 0 ? "featured-post" : ""}`} href={`/blog/${post.slug}`} key={post.slug}><div className="post-image"><img src={post.image} alt={post.alt} loading={index === 0 ? "eager" : "lazy"} /></div><div className="post-copy"><p className="editorial-kicker">{index === 0 ? "Featured / " : ""}{post.category}</p><h2>{post.title}</h2><p>{post.excerpt}</p><span className="read-story">Read story ↗</span></div></Link>)}</div></section></EditorialShell>;
}
