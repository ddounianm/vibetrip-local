import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import heroJpg from "@/assets/hero-cove.jpg";
import heroWebp from "@/assets/hero-cove.webp";
import { Button } from "@/components/ui/button";

// WebP is the normal path; JPEG remains a fallback for clients without WebP support.
/**
 * Bandeau principal de l'accueil.
 *
 * `min-h-[calc(100vh-4rem)]` retire la hauteur de l'en-tête collant pour que le hero remplisse
 * exactement le premier écran sans créer de défilement résiduel.
 * Height subtracts the sticky header (see SiteHeader) so the hero fills one viewport, not more.
 */
export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[calc(100vh-4rem)] items-end overflow-hidden">
      {/* `isolate` + calques en `-z-10` : image et voile restent derrière le texte sans dépendre
          d'un z-index global, et ne peuvent pas remonter au-dessus des overlays d'autres sections
          (dialogues, en-tête collant).
          Stacking is scoped by `isolate`, keeping -z-10 layers local to this section. */}
      <picture className="absolute inset-0 -z-10 size-full">
        <source srcSet={heroWebp} type="image/webp" />
        {/* Accroche alt descriptive : l'image porte le message visuel, elle doit donc etre lisible
            par un lecteur d'ecran plutot que decorative. */}
        <img
          src={heroJpg}
          alt="Crique turquoise entre falaises sur la côte méditerranéenne"
          width={1280}
          height={725}
          className="size-full object-cover"
        />
      </picture>
      <div className="absolute inset-0 -z-10 bg-veil" />
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-40 text-sea-foreground">
        {/* Délais progressifs (0/80/160/240ms) sur le meme animate-rise : l'oeil suit titre,
            accroche puis CTA. Volontairement inline car propre a cet ecran, contrairement aux
            delais calcules par index dans les grilles de cartes.
            Staged delays read as one sequence; unlike card grids this order is fixed markup. */}
        <p className="eyebrow animate-rise text-sun">Découvrir • Échanger • Sortir</p>
        <h1
          className="mt-5 max-w-3xl animate-rise text-balance text-5xl font-semibold leading-[1.02] md:text-7xl"
          style={{ animationDelay: "80ms" }}
        >
          Et si ta prochaine aventure commençait <em className="text-sun">ici</em> ?
        </h1>
        <p
          className="mt-6 max-w-xl animate-rise text-lg text-sea-foreground/85"
          style={{ animationDelay: "160ms" }}
        >
          Découvre de nouveaux endroits, lance des conversations passionnantes et organise des
          sorties inoubliables.
        </p>
        <div className="mt-9 flex animate-rise flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
          <Button asChild variant="sun" size="xl">
            <Link to="/decouvrir">
              Découvrir les destinations <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="glass" size="xl">
            <Link to="/letsgo">Organiser une sortie</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
