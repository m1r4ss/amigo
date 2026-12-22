"use client";

import { useState } from "react";
import { nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#top" aria-label="Амиго, на главную">
          <img src="/assets/logo-mark.svg" alt="" width={40} height={51} />
          <img src="/assets/logo-word.svg" alt="Амиго" width={84} height={28} />
        </a>
        <nav className={`nav${open ? " is-open" : ""}`} id="nav" onClick={() => setOpen(false)}>
          {nav.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="header__actions">
          <a className="btn btn--yellow btn--sm" href="#donate">Помочь</a>
          <button className="burger" aria-label="Меню" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((v) => !v)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
