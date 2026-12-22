import { help } from "@/content/site";

export function Help() {
  return (
    <section className="band band--pale band--houses" id="help">
      <div className="container">
        <h2 data-reveal>{help.title}</h2>
        <div className="help">
          {help.items.map((c, i) => (
            <article className="help__card" key={c.title} data-reveal>
              <img className="help__ill" src={c.ill} alt="" aria-hidden="true" />
              <span className="help__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <a className="link" href={c.link.href} {...("external" in c.link ? { target: "_blank", rel: "noopener" } : {})}>{c.link.label}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
