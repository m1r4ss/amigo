# Амиго — лендинг приюта

Статический сайт: `index.html`, `styles.css`, `main.js`, картинки в `assets/`. Сборка не нужна.

## Деплой на Cloudflare Pages

1. Залить папку в репозиторий на GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → выбрать репозиторий.
3. Framework preset: **None**, Build command: пусто, Build output directory: `/`.
4. Deploy, потом в Custom domains подключить домен.

## Что заменить перед запуском

- **Kaspi QR**: положить картинку в `assets/kaspi-qr.png` и заменить `<div class="qr">Kaspi QR</div>` на `<div class="qr"><img src="assets/kaspi-qr.png" alt="Kaspi QR"></div>`.
- **Ссылка на оплату Kaspi**: `href="#"` у кнопки `id="kaspiLink"`.
- **Реквизиты** во вкладке «Другой банк»: БИН и IBAN сейчас нули.
- **Цифры** в блоке «Что уже получилось» и суммы в «цене помощи» сверить с приютом.
- **Фото Шаи** «в приюте» и «дома»: вместо блоков `<div class="ph">Фото</div>` поставить `<img>`.
