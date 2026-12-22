export default function NotFound() {
  return (
    <main className="container notfound">
      <img src="/assets/sticker-coffee.svg" alt="" width={220} />
      <h1>Такой страницы нет</h1>
      <p className="lead">Но хвостики всё ещё ждут своих людей.</p>
      <a className="btn btn--yellow" href="/">На главную</a>
    </main>
  );
}
