import { useEffect, useState } from "react";

// Bonus: Detailansicht mit Zutaten.
// Holt EIN Rezept über /api/recipes/:id -> im Backend GET /recipes/:id
// (das sind die zwei Queries aus Aufgabe 2.3: erst das Rezept, dann seine Zutaten per JOIN).
export default function RezeptDetail({ id, onZurueck }) {
  const [rezept, setRezept] = useState(null);   // null = lädt noch
  const [fehler, setFehler] = useState(null);

  useEffect(() => {
    fetch(`/api/recipes/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Status ${r.status}`);
        return r.json();
      })
      .then(setRezept)
      .catch((err) => setFehler(err.message));
  }, [id]);                                     // neu laden, wenn sich die id ändert

  return (
    <section>
      <button className="zurueck" onClick={onZurueck}>← Alle Rezepte</button>

      {fehler && <p className="fehler">Rezept konnte nicht geladen werden ({fehler}).</p>}
      {!fehler && !rezept && <p className="hinweis">Lade Rezept …</p>}

      {rezept && (
        <article className="detail">
          <h2>{rezept.titel}</h2>
          <div className="infos">
            <span className="info">⏱ {rezept.minuten} Min</span>
            <span className="info">🍽 {rezept.portionen} Portionen</span>
          </div>

          <h3>Zutaten</h3>
          {rezept.zutaten.length === 0 ? (
            <p className="hinweis">Für dieses Rezept sind noch keine Zutaten eingetragen.</p>
          ) : (
            <ul className="zutaten">
              {rezept.zutaten.map((z) => (
                <li key={z.name}>
                  <span>{z.name}</span>
                  <span className="menge">{z.menge}</span>
                </li>
              ))}
            </ul>
          )}
        </article>
      )}
    </section>
  );
}
