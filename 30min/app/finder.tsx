"use client";

import Image from "next/image";
import { useState } from "react";
import { track } from "@vercel/analytics";
import { locations } from "./data";
import type { Dict } from "./i18n";

const mapEmbed = (query: string) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
const mapDirections = (query: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;

export default function Finder({ t }: { t: Dict["locations"] }) {
  const [active, setActive] = useState(locations[0]);
  const pick = (place: typeof locations[number]) => { setActive(place); track("location_select", { id: place.id, status: place.status }); };
  const name = (id: string) => t.places[id]?.name ?? id;

  return <section className="find"><div className="container find-inner">
    <ul className="places" data-reveal="">{locations.map((place) => { const p = t.places[place.id]; return <li key={place.id}><button className={`place ${active.id === place.id ? "active" : ""}`} onClick={() => pick(place)} aria-pressed={active.id === place.id}>
      <span className="place-image"><Image src={place.image} alt="" fill sizes="(max-width: 1000px) 100vw, 560px" /></span>
      <span className="place-head"><span className={`status ${place.status}`}><i />{t.status[place.status]}</span><span className="place-type">{p?.type}</span></span>
      <strong>{name(place.id)}</strong>
      <span className="place-meta">{p?.area}{place.hours && <> · {place.hours}</>}</span>
      <span className="place-foot">{place.price ? <b>{place.price}</b> : <b className="tba">{t.priceSoon}</b>}<a href={mapDirections(place.mapQuery)} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{t.directions}</a></span>
    </button></li>; })}</ul>
    <div className="find-map" data-reveal=""><iframe key={active.id} src={mapEmbed(active.mapQuery)} title={name(active.id)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><span className="find-map-label">{name(active.id)}</span></div>
  </div></section>;
}
