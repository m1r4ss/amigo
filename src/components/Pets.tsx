"use client";

import { useRef } from "react";
import { pets, wa } from "@/content/site";

export function Pets() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector(".pet");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };
  return (
    <section className="section container" id="pets">
      <div className="section__head">
        <h2 data-reveal>{pets.title} <span className="tag tag--yellow">{pets.tag}</span></h2>
        <div className="arrows">
          <button className="arrow" aria-label="Назад" onClick={() => scroll(-1)}>←</button>
          <button className="arrow" aria-label="Вперёд" onClick={() => scroll(1)}>→</button>
        </div>
      </div>
      <div className="pets" ref={track}>
        {pets.items.map((p) => (
          <article className="pet" key={p.name} data-reveal>
            <a className="pet__photo" href={p.post} target="_blank" rel="noopener" aria-label={`${p.name}: пост в Instagram`}>
              <img src={p.photo} alt={p.name} loading="lazy" />
              <span className="pet__ig" aria-hidden="true">↗</span>
            </a>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <a className="link" href={wa(p.hello)} target="_blank" rel="noopener">Познакомиться</a>
          </article>
        ))}
      </div>
    </section>
  );
}
