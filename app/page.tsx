import Image from "next/image";
import Link from "next/link";

const phoneDisplay = "0176 84 07 77 70";
const phoneHref = "tel:+4917684077770";
const address = "Erzbergerstr. 77, 55120 Mainz-Mombach";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Erzbergerstr.%2077%2C%2055120%20Mainz-Mombach";

const services = [
  ["Fehlerdiagnose", "Systematische Prüfung von Elektronik, Motorlauf, Warnleuchten und ungewöhnlichen Geräuschen."],
  ["Wartung & Inspektion", "Service nach Herstellerlogik, Ölwechsel, Filter, Flüssigkeiten und klare Prioritäten."],
  ["Bremsen & Fahrwerk", "Prüfung und Reparatur für sichere Bremsleistung, ruhigen Lauf und verlässliches Fahrgefühl."],
  ["Reifen & Räder", "Radwechsel, Sichtprüfung, Reifendruck und saisonale Vorbereitung für den Alltag."],
  ["HU/AU Vorbereitung", "Prüfungsrelevante Punkte werden vorab kontrolliert, damit Nachprüfungen vermieden werden."],
  ["Akute Probleme", "Bei Panne, Warnleuchte oder seltenem Fehlerbild zählt eine schnelle, ehrliche Einschätzung."],
];

const reviews = [
  ["Chris-Review", "Klasse Werkstatt, so was findet man nur noch sehr selten. Es ist immer jemand da, der auch Lösungsansätze hat."],
  ["Alice Valentina Bordignon", "Ich kann die Werkstatt absolut empfehlen. Christian konnte mir immer schnell und unkompliziert helfen."],
  ["Bianca Wei", "Das Team hat mir trotz seltenem Problem gut geholfen. Herr Misticoni als auch sein Mitarbeiter sind sehr freundlich."],
  ["Mana Health", "Auto mit Motorpanne dorthin gebracht, super schnell wieder flott gekriegt. Sehr transparent, sehr nett und unkompliziert."],
];

const openingHours = [
  ["Montag", "08:00 - 18:00"],
  ["Dienstag", "08:00 - 18:00"],
  ["Mittwoch", "08:00 - 18:00"],
  ["Donnerstag", "08:00 - 18:00"],
  ["Freitag", "08:00 - 18:00"],
  ["Samstag", "09:00 - 14:00"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Misticoni Christian Kfz Meisterbetrieb",
  telephone: "+49 176 84077770",
  image: "/images/mainzer/workshop-engine.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Erzbergerstr. 77",
    postalCode: "55120",
    addressLocality: "Mainz-Mombach",
    addressCountry: "DE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="site-header" aria-label="Hauptnavigation">
        <Link className="brand" href="/" aria-label="Misticoni Startseite">
          <span className="brand-mark" aria-hidden="true">MC</span>
          <span className="brand-copy">
            <strong>Misticoni Christian</strong>
            <small>Kfz Meisterbetrieb Mainz-Mombach</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Seitennavigation">
          <a href="#leistungen">Leistungen</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#bewertungen">Bewertungen</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <a className="nav-cta" href={phoneHref}>Jetzt anrufen</a>
      </header>

      <main>
        <section className="hero">
          <Image
            src="/images/mainzer/workshop-engine.jpg"
            alt="Präzise Reparaturarbeit im Motorraum"
            fill
            sizes="100vw"
            priority
            className="hero-image"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="kicker">Kfz Meisterbetrieb in Mainz-Mombach</p>
            <h1>Klare Diagnose. Faire Reparatur.</h1>
            <p className="hero-copy">
              Persönliche Meisterwerkstatt für Wartung, Reparatur und schnelle
              Hilfe, wenn das Auto genau jetzt zuverlässig laufen muss.
            </p>
            <div className="hero-actions" aria-label="Schnellkontakt">
              <a className="button button-primary" href={phoneHref}>
                Termin telefonisch anfragen
              </a>
              <a className="button button-secondary" href={mapsUrl}>
                Route öffnen
              </a>
            </div>
          </div>
          <aside className="status-panel" aria-label="Kontaktübersicht">
            <span>Heute erreichbar</span>
            <strong>{phoneDisplay}</strong>
            <p>{address}</p>
          </aside>
        </section>

        <section className="trust-strip" aria-label="Werkstattvorteile">
          <p>Meisterbetrieb mit persönlicher Ansprache</p>
          <p>Transparente Einschätzung vor der Reparatur</p>
          <p>Sehr gute Google-Rezensionen</p>
          <p>Direkt in Mainz-Mombach erreichbar</p>
        </section>

        <section className="section intro" id="werkstatt">
          <div>
            <p className="section-label">Werkstattprofil</p>
            <h2>Für Menschen, die eine ehrliche Antwort brauchen.</h2>
          </div>
          <div className="intro-copy">
            <p>
              Misticoni Christian Kfz Meisterbetrieb steht für unkomplizierte
              Hilfe, saubere handwerkliche Arbeit und eine klare Einschätzung
              der nächsten Schritte.
            </p>
            <p>
              Die Seite ist bewusst direkt aufgebaut: anrufen, Problem
              schildern, vorbeikommen oder Route öffnen.
            </p>
          </div>
        </section>

        <section className="section services" id="leistungen">
          <div className="section-heading">
            <p className="section-label">Leistungen</p>
            <h2>Alles Wichtige für Alltag, Sicherheit und Werterhalt.</h2>
            <p className="section-subcopy">
              Die Arbeiten werden nach Fahrzeug, Fehlerbild und Dringlichkeit
              abgestimmt, damit Reparaturen nachvollziehbar bleiben.
            </p>
          </div>
          <div className="service-grid">
            {services.map(([title, text], index) => (
              <article className="service-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-band" id="ablauf">
          <div className="feature-copy">
            <p className="section-label">Ablauf</p>
            <h2>Ein Werkstattbesuch, der sich kontrolliert anfühlt.</h2>
            <p>
              Gute Reparatur beginnt mit verständlicher Einordnung. Deshalb ist
              der Ablauf auf Klarheit, Tempo und faire Entscheidungen ausgelegt.
            </p>
            <div className="step-list">
              <article>
                <span>01</span>
                <div>
                  <h3>Problem schildern</h3>
                  <p>Telefonisch klären, was passiert ist und wie dringend es ist.</p>
                </div>
              </article>
              <article>
                <span>02</span>
                <div>
                  <h3>Fahrzeug prüfen</h3>
                  <p>Gezielte Diagnose statt unnötiger Teiletausch auf Verdacht.</p>
                </div>
              </article>
              <article>
                <span>03</span>
                <div>
                  <h3>Reparatur abstimmen</h3>
                  <p>Klare Empfehlung, transparente Prioritäten und saubere Umsetzung.</p>
                </div>
              </article>
            </div>
          </div>
          <div className="feature-media">
            <Image
              src="/images/mainzer/tire-mounting.jpg"
              alt="Radmontage in einer Autowerkstatt"
              fill
              sizes="(max-width: 980px) 100vw, 48vw"
            />
          </div>
        </section>

        <section className="section proof">
          <div className="section-heading">
            <p className="section-label">Vertrauen</p>
            <h2>Die Details, die im Werkstattalltag wirklich zählen.</h2>
          </div>
          <div className="proof-grid">
            <article>
              <span>Meister</span>
              <h3>Fachliche Verantwortung</h3>
              <p>Qualität, Diagnose und persönliche Betreuung stehen sichtbar im Vordergrund.</p>
            </article>
            <article>
              <span>Fair</span>
              <h3>Nachvollziehbare Entscheidungen</h3>
              <p>Kundenbewertungen betonen Transparenz, Hilfsbereitschaft und unkomplizierte Lösungen.</p>
            </article>
            <article>
              <span>Lokal</span>
              <h3>Direkt in Mainz-Mombach</h3>
              <p>Kurze Wege und klare Erreichbarkeit erleichtern die Entscheidung im Servicefall.</p>
            </article>
          </div>
        </section>

        <section className="section reviews" id="bewertungen">
          <div className="section-heading">
            <p className="section-label">Google-Rezensionen</p>
            <h2>Stimmen von Kunden, die schnelle Hilfe gebraucht haben.</h2>
          </div>
          <div className="review-grid">
            {reviews.map(([name, text]) => (
              <figure className="review-card" key={name}>
                <blockquote>“{text}”</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span>5/5 bei Google</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section faq" id="fragen">
          <div className="section-heading">
            <p className="section-label">Häufige Fragen</p>
            <h2>Schnelle Orientierung vor dem Anruf.</h2>
          </div>
          <div className="faq-list">
            <details>
              <summary>Muss ich vorher einen Termin vereinbaren?</summary>
              <p>Ein kurzer Anruf ist empfohlen, damit der Betrieb das Problem einordnen kann.</p>
            </details>
            <details>
              <summary>Kann ich mit einer akuten Panne anfragen?</summary>
              <p>Ja. Gerade bei Panne, Warnleuchte oder ungewöhnlichen Geräuschen lohnt sich schnelle Rücksprache.</p>
            </details>
            <details>
              <summary>Gibt es eine eingebettete Karte?</summary>
              <p>Nein. Aus Datenschutzgründen öffnet sich die Route erst nach Klick auf den Anfahrtslink.</p>
            </details>
          </div>
        </section>

        <section className="contact-band" id="kontakt">
          <div className="contact-copy">
            <p className="section-label">Kontakt</p>
            <h2>Direkt anrufen, Problem schildern, nächsten Schritt klären.</h2>
            <p>
              Für Reparatur, Wartung oder eine erste Einschätzung ist der
              direkte Anruf der schnellste Weg.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href={phoneHref}>
                {phoneDisplay}
              </a>
              <a className="button button-light" href={mapsUrl}>
                Anfahrt öffnen
              </a>
            </div>
          </div>
          <aside className="contact-card" aria-label="Adresse und Öffnungszeiten">
            <dl>
              <div>
                <dt>Adresse</dt>
                <dd>{address}</dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={phoneHref}>{phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>Öffnungszeiten</dt>
                <dd>
                  <ul className="hours-list">
                    {openingHours.map(([day, hours]) => (
                      <li key={day}>
                        <span>{day}</span>
                        <strong>{hours}</strong>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Misticoni Christian Kfz Meisterbetrieb, Mainz-Mombach</p>
        <nav aria-label="Rechtliche Links">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
      </footer>

      <div className="mobile-cta" aria-label="Schnellaktionen">
        <a href={phoneHref}>Anrufen</a>
        <a href={mapsUrl}>Route</a>
      </div>
    </>
  );
}
