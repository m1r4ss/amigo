import { Fragment } from "react";
import { ticker } from "@/content/site";

/** Бегущая строка. Скорость — `animation: ticker 40s` в globals.css (больше — медленнее). */
export function Ticker({ tone }: { tone: "dark" | "yellow" }) {
  const items = [...ticker, ...ticker, ...ticker, ...ticker];
  return (
    <div className={`ticker ticker--${tone}`} aria-hidden="true">
      <div className="ticker__band">
        <div className="ticker__track">
          {items.map((t, i) => (
            <Fragment key={i}><span>{t}</span><i /></Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
