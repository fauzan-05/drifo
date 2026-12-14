import EditorialShell from "@/components/layout/editorial-shell";
import Gallery from "@/features/gallery/gallery";
import { publicGallery } from "@/server/services/public-content";
export const dynamic = "force-dynamic";

export const metadata = { title: "Gallery", description: "Live energy, instruments, and studio atmosphere in pictures." };

export default async function GalleryPage() {
  return <EditorialShell active="/gallery" kicker="THE GALLERY / SOUND IN PICTURES" title="A moment captured." accent="A feeling kept." description="The lights. The instruments. The energy in the room. A visual world inspired by the music."><section className="editorial-content"><div className="editorial-section-heading"><p>01 / VISUAL DIARY</p><h2>Less posing.<br /><span>More feeling.</span></h2></div><Gallery images={(await publicGallery())} /></section></EditorialShell>;
}
