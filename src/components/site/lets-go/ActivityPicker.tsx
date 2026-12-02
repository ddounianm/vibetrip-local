import { Check } from "lucide-react";

import { Step } from "@/components/site/lets-go/Step";
import { QUICK_OUTINGS, type Outing } from "@/data/vibetrip";
import { formatDZD } from "@/lib/plan";
import { cn } from "@/lib/utils";

type Props = {
  selectedId: string | null;
  // The planner always supplies a lookup result, which is undefined until an activity is selected.
  // Making that absent state explicit satisfies exactOptionalPropertyTypes at the route boundary.
  selected: Outing | undefined;
  onSelect: (id: string) => void;
};

/**
 * Étape 1 : raccourcis vers les sorties rapides.
 *
 * Deux sources de sélection coexistent ( QUICK_OUTINGS ici, EXPERIENCES plus bas ), d'ou le rappel
 * `!QUICK_OUTINGS.includes(selected)` : sans lui, une expérience choisie en dessous modifierait le
 * plan sans aucune trace dans l'étape 1.
 * The reminder line exists because an experience picked below changes the plan without appearing
 * in this grid.
 */
export function ActivityPicker({ selectedId, selected, onSelect }: Props) {
  return (
    <Step n={1} title="Choisis une activité">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {/* aria-pressed plutôt qu'un input radio : la sélection unique vit dans la route, et
            aria-pressed décrit l'état du bouton sans imposer la navigation aux flèches qu'attend
            un radiogroup.
            aria-pressed matches single-select buttons without radio-group arrow-key semantics. */}
        {QUICK_OUTINGS.map((outing) => (
          <button
            key={outing.id}
            onClick={() => onSelect(outing.id)}
            aria-pressed={selectedId === outing.id}
            className={cn(
              "flex items-center justify-between rounded-2xl border-2 bg-card p-4 text-left transition-all hover:border-primary/50",
              selectedId === outing.id ? "border-primary shadow-soft" : "border-border",
            )}
          >
            <span>
              <span className="block font-bold">{outing.name}</span>
              <span className="text-sm text-muted-foreground">
                ≈ {formatDZD(outing.pricePerPerson)} / pers.
              </span>
            </span>
            {selectedId === outing.id && <Check className="size-5 text-primary" />}
          </button>
        ))}
      </div>
      {selected && !QUICK_OUTINGS.includes(selected) && (
        <p className="mt-4 rounded-2xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">
          Expérience sélectionnée : {selected.name}
        </p>
      )}
      <a
        href="#experiences"
        className="mt-4 inline-block text-sm font-bold text-primary hover:underline"
      >
        Ou choisis une nouvelle expérience plus bas ↓
      </a>
    </Step>
  );
}
