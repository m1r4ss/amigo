import { hero } from "@/content/site";
import { Leash } from "./Leash";

export function Hero() {
  return (
    <section className="hero container">
      <div className="hero__text">
        <p className="eyebrow" data-reveal>{hero.eyebrow}</p>
        <h1 data-reveal>{hero.title}</h1>
        <p className="hero__lead" data-reveal>{hero.lead}</p>
        <div className="hero__buttons" data-reveal>
          <a className="btn btn--yellow" href="#donate">Помочь приюту</a>
          <a className="btn btn--outline" href="#pets">Взять питомца</a>
        </div>
      </div>
      <div className="hero__pic">
        <Leash variant="hero" viewBox="0 0 900 760" d="M900 96C690 20 380 90 290 330C220 540 420 690 580 610C720 540 640 350 480 400C300 456 190 660 -20 720" />
        <img className="hero__photo" src={hero.photo.src} alt={hero.photo.alt} width={568} height={560} data-reveal="zoom" />
        <img className="hero__sticker" src="/assets/sticker-coffee.svg" alt="" aria-hidden="true" data-reveal="pop" />
        <a className="hero__pill" href="#pets" data-reveal="pop">{hero.pill}</a>
        <figure className="hero__people" data-reveal="pop">
          <img src={hero.people.src} alt={hero.people.alt} width={200} height={200} />
          <figcaption>{hero.people.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
