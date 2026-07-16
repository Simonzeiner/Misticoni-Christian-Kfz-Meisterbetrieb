import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzhinweise für Misticoni Christian Kfz Meisterbetrieb in Mainz-Mombach.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function Datenschutz() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <article className="legal-card">
          <p className="section-label">Rechtliches</p>
          <h1>Datenschutz</h1>
          <p>
            Diese Website ist datensparsam umgesetzt: keine Analyse-Skripte,
            keine Marketing-Cookies, keine externen Webfonts und keine
            eingebettete Drittanbieter-Karte. Die finalen Angaben müssen auf
            Hosting, Kontaktwege und reale Abläufe abgestimmt werden.
          </p>

          <h2>Verantwortliche Stelle</h2>
          <p>
            Misticoni Christian Kfz Meisterbetrieb
            <br />
            Erzbergerstr. 77
            <br />
            55120 Mainz-Mombach
            <br />
            Deutschland
            <br />
            Telefon: <a href="tel:+4917684077770">0176 84 07 77 70</a>
            <br />
            <span className="placeholder">E-Mail-Adresse ergänzen</span>
          </p>

          <h2>Hosting und Server-Logfiles</h2>
          <p>
            Beim Aufruf der Website können technisch erforderliche Zugriffsdaten
            verarbeitet werden, etwa IP-Adresse, Datum, Uhrzeit, angeforderte
            Datei, Browserinformationen und Referrer. Diese Verarbeitung dient
            dem sicheren und stabilen Betrieb der Website.
          </p>

          <h2>Kontaktaufnahme</h2>
          <p>
            Wenn Besucher telefonisch oder per E-Mail Kontakt aufnehmen, werden
            die übermittelten Angaben zur Bearbeitung der Anfrage verarbeitet.
            Welche Daten konkret anfallen, hängt vom gewählten Kontaktweg und
            vom Inhalt der Anfrage ab.
          </p>

          <h2>Cookies, Tracking und Karten</h2>
          <p>
            Diese Website setzt in der aktuellen Umsetzung keine
            einwilligungspflichtigen Marketing- oder Analyse-Cookies ein. Die
            Anfahrt wird über einen einfachen Link geöffnet, nicht über eine
            eingebettete Karte. Sollte später ein Buchungstool, eine Karte, ein
            Chat, Analytics oder Werbung eingebunden werden, muss diese
            Datenschutzerklärung entsprechend erweitert werden.
          </p>

          <h2>Rechte betroffener Personen</h2>
          <p>
            Betroffene Personen können je nach Voraussetzung Auskunft,
            Berichtigung, Löschung, Einschränkung der Verarbeitung,
            Datenübertragbarkeit und Widerspruch verlangen. Zudem besteht ein
            Beschwerderecht bei einer Datenschutzaufsichtsbehörde.
          </p>

          <h2>Stand</h2>
          <p>Juli 2026</p>

          <p>
            <Link href="/">Zurück zur Startseite</Link>
          </p>
        </article>
      </div>
    </main>
  );
}
