import { Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EXPERIENCES, type Outing } from "@/data/vibetrip";
import { formatDZD } from "@/lib/plan";
import { cn } from "@/lib/utils";

type Props = {
  selectedId: string | null;
  onSelect: (id: string) => void;
};

/**
 * Carte d'expérience (variante riche d'une sortie).
 *
 * Le `ring-4` signale la sélection en plus du libellé du bouton : un anneau ne modifie pas la boîte
 * du conteneur, contrairement à une bordure, donc les quatre cartes de la rangée gardent la même
 * hauteur quand l'une d'elles est choisie.
 * Ring instead of border: it paints outside the box, so selecting one card cannot reflow the row.
 */
function ExperienceCard({
  experience,
  selected,
  onSelect,
}: {
  experience: Outing;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow hover:shadow-lift",
        selected && "ring-4 ring-primary",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={experience.image}
          alt={`${experience.name} — ${experience.place}`}
          loading="lazy"
          width={800}
          height={600}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-card/90 px-3 py-1 text-xs font-bold backdrop-blur">
            {experience.kind}
          </span>
          {experience.level && (
            <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-foreground">
              {experience.level}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        {/* flex-1 sur la description : les blocs prix/duree et le CTA s'alignent ainsi en bas de
            chaque carte meme quand les textes font des longueurs differentes. */}
        <h3 className="text-lg font-semibold">{experience.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
          <MapPin className="size-3" /> {experience.region}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {experience.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="size-4" /> {experience.duration}
          </span>
          <span className="font-bold">≈ {formatDZD(experience.pricePerPerson)}</span>
        </div>
        <Button variant="sea" className="mt-4 w-full" onClick={() => onSelect(experience.id)}>
          {selected ? "Sélectionnée ✓" : "Organiser cette sortie"}
        </Button>
      </div>
    </article>
  );
}

/**
 * Catalogue des nouvelles expériences, ancré sous l'étape 1.
 *
 * `id="experiences"` + `scroll-mt-20` : le lien « plus bas » d'ActivityPicker saute ici, et le
 * scroll-margin compense l'en-tête collant pour que le titre ne disparaisse pas dessous.
 * Le composant reste sans état : `selectedId` vient de la route, seule source du plan.
 * scroll-mt compensates for the sticky header when #experiences is targeted by the anchor link.
 */
export function ExperienceSection({ selectedId, onSelect }: Props) {
  return (
    <section id="experiences" className="scroll-mt-20 bg-sand py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-primary">Nouvelles expériences</p>
        <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
          Nautique, aventure et randonnée.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Kayak, plongée sous-marine, quad et randonnées dans les plus beaux sites d'Algérie. Les
          prix et durées sont des estimations indicatives à confirmer auprès des prestataires.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              selected={selectedId === experience.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
