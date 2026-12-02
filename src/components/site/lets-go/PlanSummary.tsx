import { Mail, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Outing } from "@/data/vibetrip";
import type { PlanEstimate } from "@/lib/plan";
import { buildPlanMailto } from "@/lib/plan-email";
import { formatDZD } from "@/lib/plan";
import { cn } from "@/lib/utils";

type Props = {
  // Explicitly modeling the unselected state lets the route pass its array lookup without
  // widening optional properties into a shape that exactOptionalPropertyTypes rejects.
  selected: Outing | undefined;
  estimate: PlanEstimate | null;
  participants: number;
  budgetPerPerson: number | null;
  firstName: string;
  email: string;
  onFirstNameChange: (firstName: string) => void;
  onEmailChange: (email: string) => void;
};

/**
 * Bloc estimation de l'encart récapitulatif.
 *
 * Extrait de PlanSummary pour séparer les deux régimes d'affichage (avant / après sélection) : le
 * parent garde la construction du `mailto`, ce composant ne fait que rendre l'estimation déjà
 * calculée par `estimatePlan`. Les `budgetGap!` non nuls sont garantis par
 * `withinBudget != null`, la comparaison restant dans `lib/plan` et non ici.
 * Split out so the empty state and the priced state are each read once; no math happens here.
 */
function EstimateDetails({
  selected,
  estimate,
  participants,
}: Pick<Props, "selected" | "estimate" | "participants">) {
  if (!selected || !estimate) {
    return (
      <>
        <p className="mt-6 font-display text-5xl font-semibold">—</p>
        <p className="mt-2 text-sm text-sea-foreground/75">
          Choisis une activité pour découvrir une estimation.
        </p>
      </>
    );
  }

  return (
    <>
      <p className="mt-3 font-display text-2xl font-semibold">{selected.name}</p>
      <p className="mt-6 font-display text-5xl font-semibold">{formatDZD(estimate.total)}</p>
      <p className="mt-1 text-sm text-sea-foreground/75">
        Total indicatif · {formatDZD(estimate.perPerson)} par personne
      </p>
      <div className="mt-6 flex items-center gap-2 text-sm">
        <Users className="size-4" /> {participants} participant{participants > 1 ? "s" : ""}
      </div>
      {estimate.withinBudget != null && (
        <p
          className={cn(
            "mt-4 rounded-xl px-4 py-3 text-sm font-semibold",
            estimate.withinBudget
              ? "bg-success text-sea-foreground"
              : "bg-coral text-sea-foreground",
          )}
        >
          {estimate.withinBudget
            ? `Dans ton budget — il te reste ≈ ${formatDZD(estimate.budgetGap!)} par personne.`
            : `Au-dessus de ton budget de ≈ ${formatDZD(-estimate.budgetGap!)} par personne.`}
        </p>
      )}
    </>
  );
}

/**
 * Encart latif du plan : estimation + envoi par email.
 *
 * L'envoi passe par un `mailto:` construit dans `lib/plan-email` : VibeTrip ne stocke ni email ni
 * paiement, la confirmation reste donc dans la boîte de l'utilisateur. `asChild={Boolean(selected)}`
 * évite aussi un `<a>` imbriqué dans un `<button>` (HTML invalide) : sans sélection, on rend un
 * simple `<span>` stylé en bouton désactivé, ce qui garde le libellé lisible sous le grisé.
 * mailto keeps the app stateless; asChild only when there is a real href to avoid nested anchors.
 */
export function PlanSummary({
  selected,
  estimate,
  participants,
  budgetPerPerson,
  firstName,
  email,
  onFirstNameChange,
  onEmailChange,
}: Props) {
  const mailto =
    selected && estimate
      ? buildPlanMailto({
          outing: selected,
          estimate,
          participants,
          budgetPerPerson,
          firstName,
          email,
        })
      : "";

  // lg:sticky + lg:self-start : sans self-start, l'aside s'étirerait sur la hauteur de la grille et
  // le sticky n'aurait aucune course à parcourir. top-24 décale l'encart sous l'en-tête en laissant
  // de l'air ; les étapes du formulaire restent scrollables à gauche.
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="overflow-hidden rounded-[2rem] bg-gradient-sea text-sea-foreground shadow-lift">
        <div className="p-7">
          <p className="eyebrow text-sun">Estimation</p>
          <EstimateDetails selected={selected} estimate={estimate} participants={participants} />
        </div>
        <div className="space-y-3 bg-card p-7 text-card-foreground">
          <p className="flex items-center gap-2 font-bold">
            <Mail className="size-4" /> Recevoir ce plan par email
          </p>
          <div className="grid gap-2">
            <Label htmlFor="firstname">Prénom</Label>
            <Input
              id="firstname"
              value={firstName}
              onChange={(event) => onFirstNameChange(event.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
            />
          </div>
          <Button
            asChild={Boolean(selected)}
            variant="sun"
            size="xl"
            className="w-full"
            disabled={!selected}
          >
            {selected ? <a href={mailto}>Recevoir mon plan</a> : <span>Recevoir mon plan</span>}
          </Button>
          <p className="text-xs text-muted-foreground">
            Ouvre ton application mail avec le plan prêt à envoyer.
          </p>
        </div>
      </div>
    </aside>
  );
}
