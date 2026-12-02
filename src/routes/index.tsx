import { createFileRoute } from "@tanstack/react-router";

import { FeaturedDestinations } from "@/components/site/home/FeaturedDestinations";
import { HomeClosing } from "@/components/site/home/HomeClosing";
import { HomeHero } from "@/components/site/home/HomeHero";
import { UniverseCards } from "@/components/site/home/UniverseCards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VibeTrip — Et si ta prochaine aventure commençait ici ?" },
      {
        name: "description",
        content:
          "Découvre des plages et criques d'Algérie, lance des conversations passionnantes et organise des sorties inoubliables.",
      },
      { property: "og:title", content: "VibeTrip — Et si ta prochaine aventure commençait ici ?" },
      {
        property: "og:description",
        content:
          "Destinations, conversations et sorties : tout ce qu'il faut pour profiter de l'été.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HomeHero />
      <UniverseCards />
      <FeaturedDestinations />
      <HomeClosing />
    </>
  );
}
