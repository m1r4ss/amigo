import { about } from "@/content/site";
import { Pair } from "./mascot/Mascot";

export function About() {
  return (
    <section className="about container" id="about">
      <p data-reveal>
        {about.before}
        <mark>{about.mark}</mark>
        {about.after}
      </p>
      <div className="about__pair" data-reveal>
        <Pair label="Собака и кошка, маскоты приюта" />
      </div>
    </section>
  );
}
