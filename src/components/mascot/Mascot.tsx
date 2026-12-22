import { CAT_PEEK, PAIR, QR_DOG, type Art } from "./art";

type Props = { className?: string; label?: string; reveal?: boolean };

/**
 * Маскоты вставлены в страницу как SVG, а не картинкой: так у них можно анимировать
 * глаза, хвост и лапы (стили — в globals.css, блок «маскоты»).
 */
function Mascot({ art, className = "", label, reveal }: Props & { art: Art }) {
  const [, , w, h] = art.viewBox.split(" ").map(Number);
  return (
    <svg
      className={`mascot ${className}`}
      viewBox={art.viewBox}
      style={{ aspectRatio: `${w} / ${h}` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      data-reveal={reveal ? "mascot" : undefined}
      dangerouslySetInnerHTML={{ __html: art.html }}
    />
  );
}

/** Собака и кошка рядом: моргают, кошка машет хвостом, сердце бьётся */
export const Pair = (p: Props) => <Mascot art={PAIR} {...p} />;
/** Кошка выглядывает из-за блока пожертвований, когда до него докрутили */
export const CatPeek = (p: Props) => <Mascot art={CAT_PEEK} reveal {...p} />;
/** Собака держит табличку с Kaspi QR. Сам код не двигается, чтобы его было удобно сканировать */
export const QrDog = (p: Props) => <Mascot art={QR_DOG} {...p} />;
