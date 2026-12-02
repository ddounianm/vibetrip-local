import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { DestinationCard } from "@/components/site/DestinationCard";
import { Button } from "@/components/ui/button";
import { DESTINATIONS } from "@/data/vibetrip";

// Hand-picked IDs rather than popularity metrics: the app currently has no backend ordering.
const FEATURED_DESTINATION_IDS = ["aiguades", "cap-de-garde", "tichy"];

/**
 * Sélection « Blue Escape » de la page d'accueil.
 *
 * `filter` sur une liste d'IDs préserve l'ordre de `DESTINATIONS` plutôt que l'ordre de
 * `FEATURED_DESTINATION_IDS` : l'ordre d'affichage suit donc la source de contenu unique, et
 * permuter deux IDs dans la constante ne permute pas les colonnes.
 * Filtering DESTINATIONS (not the ID list) keeps display order owned by the data module.
 */
export function FeaturedDestinations() {
  const featured = DESTINATIONS.filter((destination) =>
    FEATURED_DESTINATION_IDS.includes(destination.id),
  );

  return (
    <section className="bg-sand py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-primary">Blue Escape</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
              Quelques idées pour commencer.
            </h2>
          </div>
          <Button asChild variant="sea">
            <Link to="/decouvrir">
              Voir toutes les destinations <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Pas d'onToggleFavorite ici : les favoris d'accueil n'ont pas de storage branché, la
              carte rend donc sa variante sans bouton cœur (voir DestinationCard). */}
          {featured.map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              style={{ animationDelay: `${index * 90}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
