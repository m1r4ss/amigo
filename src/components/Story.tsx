import { story } from "@/content/site";

export function Story() {
  return (
    <section className="section container">
      <h2 data-reveal>{story.title}</h2>
      <div className="story-wrap" data-reveal>
        <img className="story__sticker" src="/assets/sticker-great.svg" alt="" aria-hidden="true" />
        <div className="story shape shape--house">
          <div className="story__photos">
            {story.photos.map((p) => (
              <figure key={p.src}>
                <img src={p.src} alt={p.alt} width={800} height={1000} loading="lazy" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="story__text">
            <h3>{story.name}</h3>
            <p>{story.text}</p>
            <a className="link" href={story.link.href} target="_blank" rel="noopener">{story.link.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
