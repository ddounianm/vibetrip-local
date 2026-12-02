import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, MessageCircle, Sun, type LucideIcon } from "lucide-react";

import { UNIVERSE_IMAGES } from "@/data/vibetrip";

type Universe = {
  to: "/decouvrir" | "/talkbox" | "/letsgo";
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  image: string;
  icon: LucideIcon;
};

const UNIVERSES: Universe[] = [
  {
    to: "/decouvrir",
    eyebrow: "Découvrir",
    title: "Blue Escape",
    text: "Plages, criques cachées et destinations méditerranéennes à explorer, avec filtres par ville et par activité.",
    cta: "Explorer les destinations",
    image: UNIVERSE_IMAGES.discover,
    icon: Compass,
  },
  {
    to: "/talkbox",
    eyebrow: "Échanger",
    title: "TalkBox",
    text: "Des questions classées par catégorie pour lancer des discussions passionnantes et faire de nouvelles rencontres.",
    cta: "Lancer une conversation",
    image: UNIVERSE_IMAGES.talk,
    icon: MessageCircle,
  },
  {
    to: "/letsgo",
    eyebrow: "Sortir",
    title: "Let's Go",
    text: "Choisis une activité, un nombre de participants et un budget pour organiser une sortie inoubliable.",
    cta: "Organiser une sortie",
    image: UNIVERSE_IMAGES.go,
    icon: Sun,
  },
];

/**
 * Section « Les trois univers » de l'accueil.
 *
 * `UNIVERSES` est typé par `Universe[]` avec `to` en union littérale : TanStack Router valide les
 * routes au typage, ce qui empêche d'ajouter une carte pointant vers un chemin inexistant.
 * The literal `to` union keeps the data table type-checked against real routes.
 */
export function UniverseCards() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <p className="eyebrow text-primary">Les trois univers</p>
      <h2 className="mt-3 max-w-2xl text-balance text-4xl font-semibold md:text-5xl">
        Tout ce qu'il faut pour profiter de l'été.
      </h2>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Découvre de belles destinations, lance des conversations qui comptent et prépare tes sorties
        en quelques clics.
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {UNIVERSES.map((universe, index) => (
          <UniverseCard key={universe.to} universe={universe} index={index} />
        ))}
      </div>
    </section>
  );
}

/**
 * Carte interne : toute la carte est un `<Link>`, d'ou l'absence de bouton CTA — le `span` final
 * imite un lien pour eviter un element interactif imbrique (invalidite HTML + focus double).
 * Local card: the whole surface is the link, so the "CTA" is a span, never a nested control.
 */
function UniverseCard({ universe, index }: { universe: Universe; index: number }) {
  // min-height plutôt qu'aspect-ratio : le texte est la cause première du débordement, une hauteur
  // minimale garantit l'uniformité des trois cartes sans rogner les libellés longs. justify-end et
  // mb-auto sur l'icône poussent le contenu vers le bas sans wrapper absolu.
  return (
    <Link
      to={universe.to}
      className="group relative isolate flex min-h-[26rem] animate-rise flex-col justify-end overflow-hidden rounded-3xl p-7 text-sea-foreground shadow-soft transition-shadow hover:shadow-lift"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <img
        src={universe.image}
        alt={universe.title}
        loading="lazy"
        width={800}
        height={1000}
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-veil" />
      <universe.icon className="mb-auto size-9 rounded-full bg-sea-foreground/15 p-2 backdrop-blur" />
      <span className="eyebrow text-sun">{universe.eyebrow}</span>
      <h3 className="mt-2 text-3xl font-semibold">{universe.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-sea-foreground/85">{universe.text}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
        {universe.cta}{" "}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
