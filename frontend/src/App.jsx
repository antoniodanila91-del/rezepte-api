import { useEffect, useState } from "react";
import RezeptDetail from "./RezeptDetail.jsx";
import "./App.css";

export default function App() {
  const [rezepte, setRezepte] = useState(null);             // null = lädt noch, danach eine Liste
  const [fehler, setFehler] = useState(null);               // Fehlermeldung, falls das Laden schiefgeht
  const [ausgewaehltId, setAusgewaehltId] = useState(null); // angeklicktes Rezept (null = keins)

  useEffect(() => {
    fetch("/api/recipes")            // über den Vite-Proxy: Vite nimmt "/api" vorm Weiterleiten raus
      .then((r) => {
        if (!r.ok) throw new Error(`Status ${r.status}`);
        return r.json();
      })
      .then(setRezepte)              // Antwort in den State legen -> React zeichnet neu
      .catch((err) => setFehler(err.message));
  }, []);                            // [] = nur einmal beim ersten Anzeigen ausführen

  // Was soll unter der Überschrift stehen? Je nach Zustand etwas anderes.
  let inhalt;
  if (ausgewaehltId !== null) {
    // Bonus: Detailansicht mit Zutaten
    inhalt = <RezeptDetail id={ausgewaehltId} onZurueck={() => setAusgewaehltId(null)} />;
  } else if (fehler) {
    inhalt = <p className="fehler">Rezepte konnten nicht geladen werden ({fehler}).</p>;
  } else if (rezepte === null) {
    inhalt = <p className="hinweis">Lade Rezepte …</p>;
  } else if (rezepte.length === 0) {
    inhalt = <p className="hinweis">Noch keine Rezepte in der Datenbank.</p>;
  } else {
    // Bonus: Karten statt einfacher Liste
    inhalt = (
      <ul className="karten">
        {rezepte.map((r) => (
          <li key={r.id}>
            <button className="karte" onClick={() => setAusgewaehltId(r.id)}>
              <h2>{r.titel}</h2>
              <div className="infos">
                <span className="info">⏱ {r.minuten} Min</span>
                <span className="info">🍽 {r.portionen} Portionen</span>
              </div>
              <span className="karte-link">Zutaten ansehen →</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="seite">
      <header className="kopf">
        <h1>Rezepte</h1>
        <p>Direkt aus meiner Datenbank – geholt über den Vite-Proxy</p>
      </header>
      {inhalt}
    </main>
  );
}
