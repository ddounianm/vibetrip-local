/**
 * Bandeau d'intro de Let's Go. Purement statique (pas de props) : le texte annonce les trois
 * étapes ci-dessous et doit rester lisible avant toute selection, donc rien ici ne depend du plan.
 * Static on purpose — it frames the wizard before any state exists.
 */
export function LetsGoHero() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-20">
        <p className="eyebrow text-primary">Let's Go • Organiser une sortie</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
          Prépare ta sortie en trois étapes.
        </h1>
        <p className="mt-5 max-w-xl text-muted-foreground">
          Choisis une activité, indique le nombre de participants et ton budget par personne. Les
          estimations affichées sont indicatives.
        </p>
      </div>
    </section>
  );
}
