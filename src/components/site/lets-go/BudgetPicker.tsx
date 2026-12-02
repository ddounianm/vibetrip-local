import { Wallet } from "lucide-react";

import { Step } from "@/components/site/lets-go/Step";
import { Label } from "@/components/ui/label";

type Props = {
  budget: string;
  onChange: (budget: string) => void;
};

export function BudgetPicker({ budget, onChange }: Props) {
  return (
    <Step n={3} title="Ton budget par personne">
      <div className="max-w-xs">
        <Label htmlFor="budget" className="sr-only">
          Budget par personne en dinars
        </Label>
        <div className="flex items-center gap-2 rounded-2xl border-2 border-border bg-card px-4 focus-within:border-primary">
          <Wallet className="size-5 text-muted-foreground" />
          <input
            id="budget"
            type="number"
            inputMode="numeric"
            min={0}
            step={100}
            value={budget}
            onChange={(event) => onChange(event.target.value)}
            placeholder="ex. 2000"
            className="h-14 w-full bg-transparent text-lg font-semibold outline-none"
          />
          <span className="font-bold text-muted-foreground">DA</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Le budget sert uniquement à comparer avec l'estimation. Aucun paiement n'est effectué sur
          VibeTrip.
        </p>
      </div>
    </Step>
  );
}
