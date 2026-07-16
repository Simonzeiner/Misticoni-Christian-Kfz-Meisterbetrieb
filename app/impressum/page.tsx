import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum und Anbieterkennzeichnung für Misticoni Christian Kfz Meisterbetrieb in Mainz-Mombach.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function Impressum() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <article className="legal-card">
          <p className="section-label">Rechtliches</p>
          <h1>Impressum</h1>
          <p>
            Anbieterkennzeichnung gemäß den aktuell bekannten Angaben. Noch
            fehlende Pflichtangaben sind sichtbar markiert und müssen vor der
            endgültigen Veröffentlichung ergänzt werden.
          </p>

          <h2>Anbieter</h2>
          <p>
            <strong>Misticoni Christian Kfz Meisterbetrieb</strong>
            <br />
            Erzbergerstr. 77
            <br />
            55120 Mainz-Mombach
            <br />
            Deutschland
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: <a href="tel:+4917684077770">0176 84 07 77 70</a>
            <br />
            E-Mail: <span className="placeholder">E-Mail-Adresse ergänzen</span>
          </p>

          <h2>Vertretungsberechtigte Person</h2>
          <p>
            <span className="placeholder">
              Inhaber, Rechtsform und vollständigen Namen ergänzen
            </span>
          </p>

          <h2>Berufsrechtliche Angaben</h2>
          <p>
            <span className="placeholder">
              Zuständige Handwerkskammer, Register- oder Rollennummer und
              weitere berufsrechtliche Pflichtangaben ergänzen, falls
              erforderlich
            </span>
          </p>

          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            <span className="placeholder">
              Teilnahmebereitschaft und zuständige Verbraucherschlichtungsstelle
              ergänzen
            </span>
          </p>

          <h2>Bildnachweise</h2>
          <p>
            Verwendete Werkstattmotive stammen aus dem bestehenden
            Projektbestand. Die Nutzungsrechte und Bildnachweise sind vor
            Veröffentlichung abschließend zu prüfen.
          </p>

          <p>
            <Link href="/">Zurück zur Startseite</Link>
          </p>
        </article>
      </div>
    </main>
  );
}
