"use client";

import { useState } from "react";
import { donate, links } from "@/content/site";
import { Leash } from "./Leash";
import { CatPeek, QrDog } from "./mascot/Mascot";
import { goal } from "./metrika";

function Copy({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      goal("bank_copy");
    } catch {
      /* буфер обмена недоступен */
    }
  };
  return <dd data-copy className={copied ? "copied" : undefined} onClick={copy}>{value}</dd>;
}

export function Donate() {
  const [active, setActive] = useState(donate.defaultIndex);
  const [tab, setTab] = useState<"kaspi" | "bank">("kaspi");
  const current = donate.amounts[active];

  return (
    <section className="section container donate" id="donate">
      <div className="donate__bg" aria-hidden="true">
        <Leash variant="donate" viewBox="0 0 700 520" d="M-20 120C160 40 330 120 300 260C276 370 120 360 130 260C140 150 330 150 420 250C500 340 600 400 720 380" />
        <img src="/assets/deco-mascot-tone.svg" alt="" />
      </div>
      <CatPeek className="donate__peek" />
      <div className="donate__left">
        <h2 data-reveal>{donate.title} <span className="tag">{donate.tag}</span></h2>
        <p className="lead" data-reveal>{donate.lead}</p>
        <div className="amounts" role="radiogroup" aria-label="Сумма" data-reveal>
          {donate.amounts.map((a, i) => (
            <button key={a.sum} className={`amount${i === active ? " is-active" : ""}`} role="radio" aria-checked={i === active} onClick={() => setActive(i)}>
              <b>{a.sum} ₸</b><span>{a.short}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="donate__panel-wrap" data-reveal>
        <img className="donate__sticker" src="/assets/sticker-thanks.svg" alt="" aria-hidden="true" />
        <div className="panel">
          <p className="panel__label">Вы оплачиваете</p>
          {/* key перезапускает короткую анимацию, когда сумму поменяли */}
          <p className="panel__what" key={`w${active}`}>{current.what}</p>
          <p className="panel__sum" key={`s${active}`}><span>{current.sum}</span> ₸</p>

          <div className="tabs" role="tablist">
            <button className={`tab${tab === "kaspi" ? " is-active" : ""}`} role="tab" aria-selected={tab === "kaspi"} onClick={() => setTab("kaspi")}>Kaspi</button>
            <button className={`tab${tab === "bank" ? " is-active" : ""}`} role="tab" aria-selected={tab === "bank"} onClick={() => setTab("bank")}>Другой банк</button>
          </div>

          <div className="tab-pane" hidden={tab !== "kaspi"}>
            <div className="qr-row">
              <QrDog className="qr-dog" label={donate.qrAlt} />
              <p>{donate.qrText}</p>
            </div>
            <a className="btn btn--yellow btn--block" href={links.kaspi} target="_blank" rel="noopener" onClick={() => goal("kaspi_pay")}>{donate.payLabel}</a>
          </div>

          <div className="tab-pane" hidden={tab !== "bank"}>
            <dl className="reqs">
              <div><dt>Получатель</dt><dd>{donate.bank.recipient}</dd></div>
              <div><dt>БИН</dt><Copy value={donate.bank.bin} /></div>
              <div><dt>IBAN</dt><Copy value={donate.bank.iban} /></div>
              <div><dt>Назначение</dt><dd>{donate.bank.purpose}</dd></div>
            </dl>
            <p className="panel__note">Нажмите на номер, чтобы скопировать</p>
          </div>
        </div>
      </div>

      <div className="donate__more" data-reveal>
        <div className="trust">
          <p className="trust__title">{donate.trustTitle}</p>
          <ul>
            {donate.trust.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <label className="check"><input type="checkbox" /> <span>{donate.monthly}</span></label>
      </div>
    </section>
  );
}
