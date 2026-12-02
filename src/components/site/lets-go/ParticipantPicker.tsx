import { Minus, Plus } from "lucide-react";

import { Step } from "@/components/site/lets-go/Step";
import { Button } from "@/components/ui/button";
import { MAX_PARTICIPANTS, MIN_PARTICIPANTS, clampParticipants } from "@/lib/plan";

type Props = {
  participants: number;
  onChange: (participants: number) => void;
};

/**
 * Étape 2 : compteur de participants.
 *
 * `clampParticipants` est rappelé ici en plus des attributs min/max et du `disabled` : le clavier
 * (flèches, saisie collée) peut sortir de la plage, et la borne doit rester une seule règle partagée
 * avec l'estimateur de `lib/plan`. L'affichage utilise `<output aria-live="polite">` pour qu'un
 * lecteur d'écran annonce la nouvelle valeur sans voler le focus.
 * Clamping is defensive: native min/max does not stop keyboard or pasted values.
 */
export function ParticipantPicker({ participants, onChange }: Props) {
  return (
    <Step n={2} title="Combien de participants ?">
      <div className="flex items-center gap-4">
        {/* Boutons désactivés aux bornes plutôt que masqués : les deux commandes restent en place,
            ce qui évite un saut de mise en page et un annonceur qui perdrait un bouton. */}
        <Button
          variant="outline"
          size="icon"
          className="size-12 rounded-full"
          aria-label="Retirer un participant"
          disabled={participants <= MIN_PARTICIPANTS}
          onClick={() => onChange(clampParticipants(participants - 1))}
        >
          <Minus />
        </Button>
        <output aria-live="polite" className="w-16 text-center font-display text-5xl font-semibold">
          {participants}
        </output>
        <Button
          variant="outline"
          size="icon"
          className="size-12 rounded-full"
          aria-label="Ajouter un participant"
          disabled={participants >= MAX_PARTICIPANTS}
          onClick={() => onChange(clampParticipants(participants + 1))}
        >
          <Plus />
        </Button>
        <span className="text-sm text-muted-foreground">personnes (max. {MAX_PARTICIPANTS})</span>
      </div>
    </Step>
  );
}
