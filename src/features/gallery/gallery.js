"use client";

import { useRef, useState } from "react";



export default function Gallery({ images = [] }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  function openImage(item) {
    setSelected(item);
    dialogRef.current.showModal();
  }

  return <><div className="gallery-filters" role="group" aria-label="Filter photographs">{["All", "Live", "Studio", "Details"].map((category) => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div>{!images.length && <p className="content-note">New photographs are coming soon.</p>}<div className="gallery-grid">{images.filter((item) => filter === "All" || item.category === filter).map((item) => <button className="gallery-item" key={item.id} onClick={() => openImage(item)} aria-label={`View ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /><span><small>{item.category}</small>{item.title} ↗</span></button>)}</div><dialog ref={dialogRef} className="gallery-dialog" aria-label={selected?.title ?? "Photograph preview"} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}><button className="gallery-close" onClick={() => dialogRef.current.close()} aria-label="Close preview">Close ×</button>{selected && <><img src={selected.image} alt={selected.alt} /><p>{selected.title}</p></>}</dialog></>;
}
