import { Minus, Plus } from "lucide-react";

import { Step } from "@/components/site/lets-go/Step";
import { Button } from "@/components/ui/button";
import { MAX_PARTICIPANTS, MIN_PARTICIPANTS, clampParticipants } from "@/lib/plan";

type Props = {
  participants: number;
  onChange: (participants: number) => void;
};

export function ParticipantPicker({ participants, onChange }: Props) {
  return (
    <Step n={2} title="Combien de participants ?">
      <div className="flex items-center gap-4">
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
