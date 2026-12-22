import { report } from "@/content/site";

/** Отчёт о том, на что ушли пожертвования. Сюда ведёт пункт меню «Отчёты». */
export function Report() {
  return (
    <section className="section container" id="reports">
      <h2 data-reveal>{report.title} <span className="tag tag--yellow">{report.tag}</span></h2>
      <div className="report" data-reveal>
        <div className="report__head">
          <p className="report__label">{report.label}</p>
          <div className="report__nums">
            <div><span>{report.collected.label}</span><b>{report.collected.sum}</b></div>
            <div><span>{report.spent.label}</span><b>{report.spent.sum}</b></div>
          </div>
          <p className="report__note">{report.note}</p>
          <a className="link" href={report.link.href} target="_blank" rel="noopener">{report.link.label}</a>
        </div>
        <ul className="report__list">
          {report.items.map((i) => (
            <li key={i.what}><span>{i.what}</span><b>{i.sum}</b></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
