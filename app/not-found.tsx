import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="pill">404</p>
        <h1>Страница не найдена</h1>
        <p>
          Возможно, ссылка устарела или сборка была перенесена. Вернитесь на
          главную страницу или откройте каталог.
        </p>
        <div className="button-row">
          <Link href="/" className="button-primary">
            На главную
          </Link>
          <Link href="/catalog" className="button-secondary">
            Открыть каталог
          </Link>
        </div>
      </section>
    </main>
  );
}
