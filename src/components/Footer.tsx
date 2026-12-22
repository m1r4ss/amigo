import { footer, links } from "@/content/site";
import { Leash } from "./Leash";

export function Footer() {
  return (
    <footer className="footer">
      <Leash variant="footer" viewBox="0 0 620 420" d="M640 60C470 20 330 110 360 230C384 320 520 310 500 220C480 130 300 150 200 260C140 330 60 380 -20 400" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/assets/logo-mark.svg" alt="" width={75} height={96} />
              <img src="/assets/logo-word.svg" alt="Амиго" width={220} height={73} />
            </div>
            <p>{footer.about}</p>
          </div>
          <div className="footer__cols">
            {footer.cols.map((col, i) => (
              <div key={i}>
                {col.title ? <span className="footer__title">{col.title}</span> : null}
                {col.links.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
              </div>
            ))}
          </div>
        </div>
        <div className="footer__mid">
          <div className="socials">
            <a className="social" href={links.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#151515" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#151515" /></svg>
            </a>
            <a className="social" href={links.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#151515" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z" /><path d="M9 9.5c.3 1.8 2.5 4.2 4.8 4.8l1.2-1.2" /></svg>
            </a>
            <img className="footer__mascot" src="/assets/help-money.svg" alt="" aria-hidden="true" />
          </div>
          <div className="footer__buttons">
            <a className="btn btn--outline" href={links.whatsapp} target="_blank" rel="noopener">Связаться с нами</a>
            <a className="btn btn--yellow" href="#donate">Помочь</a>
          </div>
        </div>
        <div className="footer__bottom">
          <p>{footer.copyright}</p>
          <p className="footer__pay">Приём платежей: <b>Kaspi.kz</b></p>
        </div>
      </div>
    </footer>
  );
}
