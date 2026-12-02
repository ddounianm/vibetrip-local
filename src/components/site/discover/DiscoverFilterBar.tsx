import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ACTIVITIES, CITIES, type Activity, type City } from "@/data/vibetrip";

type Props = {
  city: City | "Toutes";
  activity: Activity | "Toutes";
  onlyFavorites: boolean;
  favoriteCount: number;
  onCityChange: (city: City | "Toutes") => void;
  onActivityChange: (activity: Activity | "Toutes") => void;
  onOnlyFavoritesChange: (onlyFavorites: boolean) => void;
};

/**
 * Rangée de puces de filtre partagée par « Ville » et « Activité ».
 *
 * Largeur de label fixe (`w-16`) : les deux rangées s'alignent verticalement même si les libellés
 * n'ont pas la même longueur. `role="group"` + `aria-label` regroupent les puces pour les lecteurs
 * d'écran, la sélection étant portée par `aria-pressed`.
 * Fixed label width keeps both rows aligned; grouping is announced via role/aria-label rather
 * than a visible heading.
 */
function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="eyebrow mr-1 w-16 text-muted-foreground">{label}</span>
      {options.map((option) => (
        <Button
          key={option}
          variant="chip"
          size="sm"
          className="rounded-full"
          data-active={value === option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}

/**
 * Barre de filtres de Blue Escape. Aucun état interne : la page owns city/activity/onlyFavorites
 * pour que le filtrage des résultats reste une seule logique dans `routes/decouvrir.tsx`.
 * Stateless by design — filtering lives in the route so results and filters cannot disagree.
 */
export function DiscoverFilterBar({
  city,
  activity,
  onlyFavorites,
  favoriteCount,
  onCityChange,
  onActivityChange,
  onOnlyFavoritesChange,
}: Props) {
  // top-16 colle exactement sous l'en-tête collant ; z-30 reste sous le z-40 de ce dernier pour que
  // les deux couches ne se chevauchent pas au scroll.
  // Offset matches the sticky header height (see SiteHeader) so the two bars stack cleanly.
  return (
    <section className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4">
        <FilterRow
          label="Ville"
          options={["Toutes", ...CITIES]}
          value={city}
          onChange={(value) => onCityChange(value as City | "Toutes")}
        />
        <div className="flex flex-wrap items-center gap-3">
          <FilterRow
            label="Activité"
            options={["Toutes", ...ACTIVITIES]}
            value={activity}
            onChange={(value) => onActivityChange(value as Activity | "Toutes")}
          />
          <Button
            variant="chip"
            size="sm"
            data-active={onlyFavorites}
            aria-pressed={onlyFavorites}
            onClick={() => onOnlyFavoritesChange(!onlyFavorites)}
            className="rounded-full"
          >
            <Heart className={onlyFavorites ? "fill-current" : ""} /> Favoris ({favoriteCount})
          </Button>
        </div>
      </div>
    </section>
  );
}
