/**
 * Яндекс Метрика. Создайте счётчик на metrika.yandex.ru и впишите сюда его номер.
 * Пока стоит 0, счётчик на сайт не ставится.
 */
export const YM_ID = 0;

type Ym = (id: number, method: string, ...args: unknown[]) => void;

/**
 * Цель Метрики. В кабинете создайте цели типа «JavaScript-событие»
 * с теми же идентификаторами: kaspi_pay (клик «Оплатить в Kaspi»), bank_copy (скопировали реквизиты).
 */
export function goal(name: string, params?: Record<string, unknown>) {
  if (!YM_ID) return;
  try {
    (window as unknown as { ym?: Ym }).ym?.(YM_ID, "reachGoal", name, params);
  } catch {}
}
