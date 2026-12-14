import "server-only";
import { listRecords } from "@/server/db/admin-store";

export async function publicArtists() {
  return (await listRecords("artists")).filter((entry) => entry.status === "Active").map(({ id, name, role, bio, image }) => ({ id, name, role, bio, image }));
}

export async function publicPosts() {
  return (await listRecords("blog")).filter((entry) => entry.status === "Published").map(({ id, name, slug, category, excerpt, image, alt, content }) => ({ id, title: name, slug, category, excerpt, image, alt, paragraphs: content.split(/\n\s*\n/).filter(Boolean) }));
}

export async function publicGallery() {
  return (await listRecords("gallery")).filter((entry) => entry.status === "Published").map(({ id, name, image, alt, category }) => ({ id, title: name, image, alt, category }));
}
