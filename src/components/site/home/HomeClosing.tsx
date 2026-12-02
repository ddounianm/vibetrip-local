import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

/**
 * Bloc d'appel à l'action final de la page d'accueil.
 *
 * Le halo décoratif est en `pointer-events-none` : sinon il couvrirait le coin supérieur droit du
 * conteneur et capturerait les clics destinés aux deux boutons.
 * The blurred glow is pointer-events-none so it never swallows clicks on the CTAs above it.
 */
export function HomeClosing() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-sea px-8 py-16 text-center text-sea-foreground md:px-16">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gradient-sun opacity-30 blur-3xl" />
        <p className="eyebrow text-sun">VibeTrip</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-semibold md:text-5xl">
          Découvre de nouveaux lieux. Lance de belles conversations. Crée des souvenirs.
        </h2>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button asChild variant="sun" size="xl">
            <Link to="/decouvrir">Découvrir les destinations</Link>
          </Button>
          <Button asChild variant="glass" size="xl">
            <Link to="/letsgo">Organiser une sortie</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
