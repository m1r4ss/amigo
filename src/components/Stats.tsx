import { stats } from "@/content/site";
import { CountUp } from "./CountUp";

export function Stats() {
  return (
    <section className="section container">
      <h2 data-reveal>{stats.title}</h2>
      <div className="stats">
        {stats.items.map((s) => (
          <div key={s.text} className={`card card--${s.tone} shape shape--${s.shape}`} data-reveal>
            <span className="num"><CountUp value={s.value} />{s.suffix}</span>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
