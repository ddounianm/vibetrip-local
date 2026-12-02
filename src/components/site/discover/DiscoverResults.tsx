import { DestinationCard } from "@/components/site/DestinationCard";
import { Button } from "@/components/ui/button";
import type { Destination } from "@/data/vibetrip";

type Props = {
  destinations: Destination[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onResetFilters: () => void;
};

/**
 * Grille de résultats + état vide de Blue Escape.
 *
 * Les identifiants de favoris (`favoriteIds`) sont passés plutôt qu'un objet du hook
 * `useFavorites` : la carte n'a besoin que d'un booléen, ce qui garde ce composant testable sans
 * storage. La route les lit après montage pour éviter tout mismatch d'hydratation.
 * Receives plain IDs so per-card state stays a boolean and no browser storage reaches the card.
 */
export function DiscoverResults({
  destinations,
  favoriteIds,
  onToggleFavorite,
  onResetFilters,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <p className="mb-6 text-sm font-semibold text-muted-foreground">
        {destinations.length} destination{destinations.length > 1 ? "s" : ""}
      </p>
      {destinations.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-display text-2xl">Aucune destination ne correspond à ta recherche.</p>
          <p className="mt-2 text-muted-foreground">Essaie un autre filtre ou vide le champ.</p>
          <Button variant="sea" className="mt-6" onClick={onResetFilters}>
            Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            /* Délai dérivé de l'index : `animate-rise` utilise fill-mode both, donc sans décalage
               toutes les cartes apparaîtraient d'un bloc. L'ordre de la liste filtrée redéfinit
               l'animation à chaque changement de filtre, ce qui reste volontairement court (60ms).
               Stagger relies on the animation's `both` fill mode to keep cards hidden until due. */
            <DestinationCard
              key={destination.id}
              destination={destination}
              favorite={favoriteIds.includes(destination.id)}
              onToggleFavorite={() => onToggleFavorite(destination.id)}
              style={{ animationDelay: `${index * 60}ms` }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
