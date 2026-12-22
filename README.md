# Амиго — лендинг приюта

Сайт на **Next.js 16** (статический экспорт), устроен так же, как nydo-web.
`npm run build` собирает готовый сайт в папку `out/`, Cloudflare раздаёт её из GitHub.

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # сборка в out/
npm run preview    # посмотреть собранный out/ локально
```

Node.js 20.9+.

## Где что лежит

```
src/
  content/site.ts        ← ВСЕ тексты, ссылки, суммы, животные — правим здесь
  app/
    layout.tsx           мета-теги, подключение Метрики и анимаций
    page.tsx             главная (порядок секций)
    globals.css          все стили; в конце блок «АНИМАЦИИ»
    not-found.tsx        страница 404
  components/            секции: Header, Hero, About, Stats, Ticker, Help, Donate,
                         Pets, Story, Box, Faq, Footer
    Reveal.tsx           появление блоков при скролле (атрибут data-reveal)
    CountUp.tsx          цифры, которые «набегают»
    Metrika.tsx, metrika.ts   Яндекс Метрика и цели
    mascot/              маскоты как SVG: моргают, следят за курсором, кошка выглядывает
public/
  assets/                фото и иллюстрации
  fonts/                 Manrope и Onest (woff2)
  _headers               кэш для Cloudflare
```

### Частые правки

- **Животные в «Ищут дом»** — `pets.items` в `site.ts`. Фото кладём в `public/assets/`,
  в `post` — ссылка на пост этого животного.
- **История «Привет из дома»** — `story` в `site.ts`.
- **Суммы и «цена помощи»** — `donate.amounts`.
- **Реквизиты** во вкладке «Другой банк» — `donate.bank` (БИН и IBAN сейчас нули).
- **Цифры** в «Что уже получилось» — `stats.items`, сверить с приютом.
- **Яндекс Метрика** — номер счётчика в `src/components/metrika.ts` (`YM_ID`). Пока там 0, счётчика на сайте нет.
  В кабинете Метрики создайте цели типа «JavaScript-событие»: `kaspi_pay` и `bank_copy`.

### Анимации

- Появление при скролле: добавьте элементу атрибут `data-reveal`
  (`data-reveal="pop"` — выскакивает, `data-reveal="zoom"` — приближается).
- Скорость бегущей строки — `animation: ticker 40s` в `globals.css` (больше — медленнее).
- Маскоты: моргание, хвост, сердце, лапы — блок «маскоты» в `globals.css`.
  Сама разметка маскотов в `components/mascot/art.ts` сгенерирована, руками её не правим.
- У кого в системе включено «уменьшить движение», анимаций нет.

## Деплой на Cloudflare

Проект в Cloudflare уже подключён к репозиторию `m1r4ss/amigo`: каждый `git push` в `main` выкладывает сайт.

```bash
git add -A && git commit -m "что поменяли" && git push
```

Команда деплоя в Cloudflare прежняя — `npx wrangler deploy`. Сборку (`npm run build`) wrangler
запускает сам, это прописано в `wrangler.jsonc` (`build.command`).

Если после пуша сайт не обновился: Cloudflare → Workers & Pages → amigo → **Deployments** —
там видно, стартовала ли сборка и чем закончилась. Если сборки нет вообще, в **Settings → Builds**
проверьте, что подключён репозиторий `m1r4ss/amigo` и ветка `main`.

## Что заменить перед запуском

- **Реквизиты** БИН и IBAN.
- **Ссылки на посты** животных и на пост про Сильву (сейчас ведут на профиль приюта).
- **Второе фото для первого экрана** — сейчас Тигра стоит и там, и в «Ищут дом».
- **Номер счётчика Метрики**.
