import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { QUESTION_CATEGORIES } from "@/data/vibetrip";

type Filter = string;

type Props = {
  filter: Filter;
  favoriteCount: number;
  onChange: (filter: Filter) => void;
};

/**
 * Filtre de catégories TalkBox.
 *
 * « Tout » et « Favoris » sont des sentinels de type `string`, mélangées aux catégories réelles :
 * la route les compare tels quels au lieu de gérer un deuxième état booléen, ce qui garde
 * catégorie et favoris mutuellement exclusifs avec une seule valeur.
 * Options are rebuilt each render from QUESTION_CATEGORIES — cheap, and it cannot drift from data.
 */
export function TalkBoxCategoryFilter({ filter, favoriteCount, onChange }: Props) {
  const options: Filter[] = ["Tout", ...QUESTION_CATEGORIES, "Favoris"];

  return (
    <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Catégorie">
      {options.map((option) => (
        <Button
          key={option}
          variant="chip"
          size="sm"
          className="rounded-full"
          data-active={filter === option}
          aria-pressed={filter === option}
          onClick={() => onChange(option)}
        >
          {option === "Favoris" && <Heart className={filter === option ? "fill-current" : ""} />}
          {option === "Favoris" ? `Favoris (${favoriteCount})` : option}
        </Button>
      ))}
    </div>
  );
}
