import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { DiscoverFilterBar } from "@/components/site/discover/DiscoverFilterBar";
import { DiscoverHero } from "@/components/site/discover/DiscoverHero";
import { DiscoverResults } from "@/components/site/discover/DiscoverResults";
import { DESTINATIONS, type Activity, type City } from "@/data/vibetrip";
import { useFavorites } from "@/hooks/use-favorites";

// Per-route social preview image: the root head() deliberately omits og:image so pages without a
// dedicated visual do not inherit this one. Host must stay listed in img-src in src/lib/security-headers.ts.
const OG_IMAGE = "https://files.cdn-files-a.com/uploads/12465420/800_6aea2c750916e.jpg";

export const Route = createFileRoute("/decouvrir")({
  head: () => ({
    meta: [
      { title: "Blue Escape — Plages et criques à découvrir | VibeTrip" },
      {
        name: "description",
        content:
          "Plages, criques et coins secrets d'Alger, Béjaïa, Oran, Annaba et Jijel, filtrés par ville et par activité.",
      },
      { property: "og:title", content: "Blue Escape — Plages et criques à découvrir" },
      {
        property: "og:description",
        content: "Filtre par ville ou par activité et enregistre tes destinations favorites.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Discover,
});

function Discover() {
  const [city, setCity] = useState<City | "Toutes">("Toutes");
  const [activity, setActivity] = useState<Activity | "Toutes">("Toutes");
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { favorites, toggle } = useFavorites("destinations");

  // One memo keeps filtering behavior together; favorites stay reactive through the hook.
  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return DESTINATIONS.filter(
      (destination) =>
        (city === "Toutes" || destination.city === city) &&
        (activity === "Toutes" || destination.tags.includes(activity)) &&
        (!onlyFavorites || favorites.includes(destination.id)) &&
        (!normalizedQuery ||
          `${destination.name} ${destination.city} ${destination.summary}`
            .toLowerCase()
            .includes(normalizedQuery)),
    );
  }, [activity, city, favorites, query, onlyFavorites]);

  const resetFilters = () => {
    setCity("Toutes");
    setActivity("Toutes");
    setQuery("");
    setOnlyFavorites(false);
  };

  return (
    <>
      <DiscoverHero query={query} onQueryChange={setQuery} />
      <DiscoverFilterBar
        city={city}
        activity={activity}
        onlyFavorites={onlyFavorites}
        favoriteCount={favorites.length}
        onCityChange={setCity}
        onActivityChange={setActivity}
        onOnlyFavoritesChange={setOnlyFavorites}
      />
      <DiscoverResults
        destinations={results}
        favoriteIds={favorites}
        onToggleFavorite={toggle}
        onResetFilters={resetFilters}
      />
    </>
  );
}
