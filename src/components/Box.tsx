import { box, wa } from "@/content/site";

export function Box() {
  return (
    <section className="section container" id="box">
      <h2 data-reveal>{box.title}</h2>
      <p className="lead" data-reveal>{box.lead}</p>
      <div className="chips" data-reveal>
        <span className="chips__label">{box.needLabel}</span>
        {box.need.map((n) => <span className="chip" key={n}>{n}</span>)}
      </div>
      <div className="partners">
        {box.partners.map((p) => (
          <article className="partner" key={p.title} data-reveal>
            <img src={p.photo} alt={p.alt} loading="lazy" />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
        <article className="card card--sand partner-cta shape shape--heart" data-reveal>
          <img src="/assets/box.svg" alt="" width={88} height={77} />
          <div>
            <h3>{box.cta.title}</h3>
            <p>{box.cta.text}</p>
          </div>
        </article>
      </div>
      <div className="chips places" data-reveal>
        <span className="chips__label">{box.places.label}</span>
        {box.places.items.map((a) => <span className="chip chip--line" key={a}>{a}</span>)}
        <a className="link" href={box.places.map.href} target="_blank" rel="noopener">{box.places.map.label} ↗</a>
      </div>
      <a className="btn btn--outline" href={wa(box.button.hello)} target="_blank" rel="noopener">{box.button.label}</a>
    </section>
  );
}
