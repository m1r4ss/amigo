# Амиго — лендинг приюта

Статический сайт в папке `public/`: `index.html`, `styles.css`, `main.js`, картинки в `assets/`. Сборка не нужна, деплой через `npx wrangler deploy` (настройки в `wrangler.jsonc`).

## Деплой на Cloudflare

1. Cloudflare → Workers & Pages → Create → Import a repository → `m1r4ss/amigo`.
2. Build command: пусто. Deploy command: `npx wrangler deploy`.
3. Deploy, потом в Settings → Domains & Routes подключить домен.

Каждый пуш в `main` деплоится автоматически.

## Что заменить перед запуском

- **Kaspi QR**: положить картинку в `assets/kaspi-qr.png` и заменить `<div class="qr">Kaspi QR</div>` на `<div class="qr"><img src="assets/kaspi-qr.png" alt="Kaspi QR"></div>`.
- **Ссылка на оплату Kaspi**: `href="#"` у кнопки `id="kaspiLink"`.
- **Реквизиты** во вкладке «Другой банк»: БИН и IBAN сейчас нули.
- **Цифры** в блоке «Что уже получилось» и суммы в «цене помощи» сверить с приютом.
- **Фото Шаи** «в приюте» и «дома»: вместо блоков `<div class="ph">Фото</div>` поставить `<img>`.
