import EditorialShell from "@/components/layout/editorial-shell";
import { publicArtists } from "@/server/services/public-content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Artists", description: "Meet the artists behind DrifooTune." };

export default async function ArtistsPage() {
  const artists = (await publicArtists());
  return <EditorialShell active="/artists" kicker="THE PEOPLE / THE SOUND" title="Individual spirits." accent="One frequency." description="Meet the people bringing our music to life."><section className="editorial-content"><div className="artist-grid">{artists.map((artist) => <article className="artist-card" key={artist.id}><div className="artist-image">{artist.image ? <img src={artist.image} alt={artist.name} loading="lazy" /> : <div style={{ display: "grid", placeItems: "center", height: "100%", fontSize: "70px", color: "#777" }} aria-hidden="true">♫</div>}</div><p className="editorial-kicker">{artist.role}</p><h3>{artist.name}</h3><p style={{ whiteSpace: "pre-line" }}>{artist.bio}</p></article>)}</div>{!artists.length && <p className="content-note">Our artist lineup will be announced soon.</p>}</section></EditorialShell>;
}
