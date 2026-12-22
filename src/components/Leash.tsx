/** Жёлтая линия-поводок на фоне. Прорисовывается, когда до неё докрутили. */
export function Leash({ variant, viewBox, d }: { variant: "hero" | "donate" | "footer"; viewBox: string; d: string }) {
  return (
    <svg className={`leash leash--${variant}`} viewBox={viewBox} aria-hidden="true" focusable="false" data-reveal="draw">
      <path d={d} pathLength={1} />
    </svg>
  );
}
