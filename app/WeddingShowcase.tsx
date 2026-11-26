"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Play, X } from "lucide-react";

type Invitation = { id: string; title: string; type: "PDF" | "Video"; extension: "jpg" | "jpg" };
const pdfs: Invitation[] = [
  { id: "1_EOlNW5comp3gvJ4XkPSQMAs4sUXEdeH", title: "Ridhi · Wedding Invitation", type: "PDF", extension: "jpg" },
  { id: "1tpf4HLR0njjHuRmkzpdf5OaE1DRXTQt2", title: "Vivek & Priya", type: "PDF", extension: "jpg" },
  { id: "1KD2GyDJ1Vi3XzkoOrlQ3KgWDpuqoKCr_", title: "Suraj & Kajal", type: "PDF", extension: "jpg" },
  { id: "1oR300Yc4sB4dbbVPUlOKqrb_SEOBwj-h", title: "Traditional Indian Wedding", type: "PDF", extension: "jpg" },
];
const videos: Invitation[] = [
  { id: "1i5FFfnnje8xE5QNcuh9IEhs1yke-fSEl", title: "Swati & Shiva", type: "Video", extension: "jpg" },
  { id: "1Br6zbs-tNPUYv4a8H1EVlnsXRo5Dtv54", title: "Priyanka & Rohan · Friends II", type: "Video", extension: "jpg" },
  { id: "1YCS9eCTBpVrOHnf7hwmrPjk3URyVPWOb", title: "Rohit · Wedding Film", type: "Video", extension: "jpg" },
  { id: "1Gjg1XlLqiNGbq4wGZjemYVCHII0rOMZ8", title: "Pahadi Wedding Invitation", type: "Video", extension: "jpg" },
  { id: "1DpMPrY2BaACnZGw1AB35PX1aWY55WDgS", title: "Priyanka & Rohan · Friends I", type: "Video", extension: "jpg" },
  { id: "1-T1SFkZZdfmkilEcAiepR1WxDxUEXR-R", title: "Harsh · Wedding Invitation", type: "Video", extension: "jpg" },
  { id: "17iVJUDqnMCapbM0I5-VHWEZ-wz-f7dra", title: "Rohan · Wedding Invitation", type: "Video", extension: "jpg" },
  { id: "1uTYqopH9gKFgZTd6Z6is2poY-n5KAMKL", title: "Rohit · Invitation", type: "Video", extension: "jpg" },
  { id: "1rhAREdv0sVgYt1vujMGF_WaBvIWNTgEn", title: "Rohit · Wedding Invitation", type: "Video", extension: "jpg" },
];

function WeddingRow({ title, description, items, onOpen }: { title: string; description: string; items: Invitation[]; onOpen: (item: Invitation) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  return <div className="wedding-row">
    <div className="wedding-row-head"><div><h3>{title}</h3><p>{description}</p></div><div className="wedding-controls"><button onClick={() => rail.current?.scrollBy({ left: -360, behavior: "smooth" })} aria-label={`Previous ${title}`}><ArrowLeft size={19}/></button><button onClick={() => rail.current?.scrollBy({ left: 360, behavior: "smooth" })} aria-label={`Next ${title}`}><ArrowRight size={19}/></button></div></div>
    <div className="wedding-rail" ref={rail} tabIndex={0} aria-label={`${title} gallery`}>
      {items.map((item, index) => <button className="wedding-card" key={item.id} onClick={() => onOpen(item)} aria-label={`Open ${item.title} ${item.type}`}>
        <span className="wedding-image"><img src={`/wedding-thumbnails/${item.id}.${item.extension}`} alt={`${item.title} invitation cover`} loading="lazy"/><span className="wedding-kind">{item.type === "Video" ? <Play size={14} fill="currentColor"/> : <FileText size={14}/>} {item.type}</span><span className="wedding-open"><ArrowUpRight size={18}/></span></span>
        <span className="wedding-caption"><small>{String(index + 1).padStart(2, "0")} / {item.type === "PDF" ? "WEDDING CARD" : "VIDEO INVITATION"}</small><strong>{item.title}</strong><em>View {item.type === "PDF" ? "card" : "video"} <ArrowUpRight size={14}/></em></span>
      </button>)}
    </div>
  </div>;
}

export function WeddingShowcase() {
  const [active, setActive] = useState<Invitation | null>(null);
  useEffect(() => {
    if (!active) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setActive(null); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [active]);
  return <section className="wedding-section" id="wedding-cards">
    <div className="wedding-heading"><div><p className="kicker">12 / WEDDING INVITATIONS</p><h2>Made for the<br/>moments that matter.</h2></div><p>Thoughtful wedding invitations, from beautifully detailed cards to animated stories worth sharing.</p></div>
    <WeddingRow title="Wedding cards" description="Explore the complete PDF invitations." items={pdfs} onOpen={setActive}/>
    <WeddingRow title="Video invitations" description="Press play to experience each invitation." items={videos} onOpen={setActive}/>
    {active && <div className="design-lightbox wedding-modal" role="dialog" aria-modal="true" aria-label={`${active.title} ${active.type}`} onMouseDown={event => { if (event.target === event.currentTarget) setActive(null); }}>
      <div className="wedding-modal-panel"><div className="wedding-modal-head"><div><small>WEDDING INVITATION / {active.type}</small><strong>{active.title}</strong></div><div><a href={`https://drive.google.com/file/d/${active.id}/view`} target="_blank" rel="noreferrer">Open in Drive <ArrowUpRight size={15}/></a><button onClick={() => setActive(null)} aria-label="Close invitation"><X size={22}/></button></div></div><iframe src={`https://drive.google.com/file/d/${active.id}/preview`} title={`${active.title} ${active.type}`} allow="autoplay; fullscreen" allowFullScreen /></div>
    </div>}
  </section>;
}
