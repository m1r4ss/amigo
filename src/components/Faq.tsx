import { faq } from "@/content/site";

export function Faq() {
  return (
    <section className="band band--sand" id="faq">
      <div className="container faq">
        <h2 data-reveal>{faq.title}</h2>
        <div className="faq__panel" data-reveal>
          {faq.items.map((f, i) => (
            <details key={f.q} open={i === 0 || undefined}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
