import { Search } from "lucide-react";

type Props = {
  query: string;
  onQueryChange: (query: string) => void;
};

/**
 * Bandeau d'intro de Blue Escape avec le champ de recherche.
 *
 * Le composant ne conserve pas la requête : `query` vient de la route, ce qui garde la
 * recherche cohérente avec les filtres ville/activité appliqués aux mêmes données.
 * La balise `<label>` englobe l'icône et l'input, donc le placeholder sert aussi de libellé
 * accessible sans dupliquer un aria-label.
 * Controlled from the route so the text query and the chip filters stay one single pipeline.
 */
export function DiscoverHero({ query, onQueryChange }: Props) {
  return (
    <section className="bg-gradient-sea text-sea-foreground">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-20">
        <p className="eyebrow text-sun">Blue Escape • Découvrir</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">
          Plages, criques et coins secrets à explorer.
        </h1>
        <p className="mt-5 max-w-xl text-sea-foreground/80">
          Filtre par ville ou par activité, enregistre tes destinations favorites et prépare ta
          prochaine sortie.
        </p>
        <label className="mt-8 flex max-w-md items-center gap-3 rounded-full bg-card px-5 py-3 text-foreground shadow-lift">
          <Search className="size-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Rechercher une plage, une ville…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
      </div>
    </section>
  );
}
