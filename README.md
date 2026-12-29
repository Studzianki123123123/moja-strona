# moja-strona
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nasza Strona — v1</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="header">
    <div class="container nav">
      <a href="#" class="logo">NaszaStrona</a>
      <nav class="nav-links">
        <a href="#o-nas">O nas</a>
        <a href="#funkcje">Funkcje</a>
        <a href="#kontakt">Kontakt</a>
      </nav>
      <button id="theme-toggle" class="btn-outline" type="button" aria-label="Zmień motyw">
        Motyw
      </button>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <h1>Pierwsza wersja naszej strony</h1>
        <p>Wspólny projekt na GitHubie — gotowy do rozbudowy na osobnych gałęziach.</p>
        <a href="#funkcje" class="btn-primary">Zobacz co planujemy</a>
      </div>
    </section>

    <section id="o-nas" class="section">
      <div class="container">
        <h2>O projekcie</h2>
        <p>
          To jest czysta baza (MVP) w HTML, CSS i JavaScript. Każda nowa sekcja
          powinna powstawać na osobnym branchu i trafiać do <code>main</code> przez Pull Request.
        </p>
      </div>
    </section>

    <section id="funkcje" class="section section-alt">
      <div class="container">
        <h2>Co możemy dodać dalej</h2>
        <div class="grid">
          <article class="card">
            <h3>Sekcja 1</h3>
            <p>Miejsce na opis, ofertę lub portfolio.</p>
          </article>
          <article class="card">
            <h3>Sekcja 2</h3>
            <p>Galeria zdjęć, tabela lub lista projektów.</p>
          </article>
          <article class="card">
            <h3>Sekcja 3</h3>
            <p>Integracja z API lub dodatkowe podstrony.</p>
          </article>
        </div>
      </div>
    </section>

    <section id="kontakt" class="section">
      <div class="container">
        <h2>Kontakt</h2>
        <form id="contact-form" class="form">
          <label>
            Imię
            <input type="text" id="name" required placeholder="Jan" />
          </label>
          <label>
            E-mail
            <input type="email" id="email" required placeholder="jan@example.com" />
          </label>
          <label>
            Wiadomość
            <textarea id="message" rows="4" required placeholder="Napisz wiadomość..."></textarea>
          </label>
          <button type="submit" class="btn-primary">Wyślij</button>
          <p id="form-status" class="form-status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <p>&copy; <span id="
