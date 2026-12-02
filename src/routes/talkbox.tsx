import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { TalkBoxCategoryFilter } from "@/components/site/talkbox/TalkBoxCategoryFilter";
import { TalkBoxHero } from "@/components/site/talkbox/TalkBoxHero";
import { TalkBoxQuestionGrid } from "@/components/site/talkbox/TalkBoxQuestionGrid";
import { QUESTIONS, type Question, type QuestionCategory } from "@/data/vibetrip";
import { useFavorites } from "@/hooks/use-favorites";

export const Route = createFileRoute("/talkbox")({
  head: () => ({
    meta: [
      { title: "TalkBox — Des questions pour lancer la discussion | VibeTrip" },
      {
        name: "description",
        content:
          "Psychologie, sciences, voyages, société, philosophie, loisirs : tire une question au hasard et lance la conversation.",
      },
      {
        property: "og:title",
        content: "TalkBox — Une bonne question ouvre toutes les conversations",
      },
      {
        property: "og:description",
        content:
          "Choisis une catégorie ou tire une question au hasard pour lancer une belle discussion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TalkBox,
});

type Filter = QuestionCategory | "Tout" | "Favoris";

function TalkBox() {
  const [filter, setFilter] = useState<Filter>("Tout");
  // QUESTIONS is static data, so index 0 is safe; the assertion satisfies noUncheckedIndexedAccess.
  const [current, setCurrent] = useState<Question>(QUESTIONS[0]!);
  const [spin, setSpin] = useState(0);
  const { favorites, toggle, isFavorite } = useFavorites("questions");

  const visibleQuestions = useMemo(() => {
    if (filter === "Tout") return QUESTIONS;
    if (filter === "Favoris")
      return QUESTIONS.filter((question) => favorites.includes(question.id));
    return QUESTIONS.filter((question) => question.category === filter);
  }, [favorites, filter]);

  // Exclude the active question so one click always visibly changes the displayed card.
  const drawRandomQuestion = () => {
    const pool = (visibleQuestions.length ? visibleQuestions : QUESTIONS).filter(
      (question) => question.id !== current.id,
    );
    const next = pool[Math.floor(Math.random() * pool.length)] ?? current;
    setCurrent(next);
    setSpin((value) => value + 1);
  };

  // spin only ever increments: it gives the hero a changing key so re-drawing the same question
  // still replays its animation.
  const selectQuestion = (question: Question) => {
    setCurrent(question);
    setSpin((value) => value + 1);
  };

  return (
    <>
      <TalkBoxHero
        question={current}
        spin={spin}
        isFavorite={isFavorite(current.id)}
        onRandomQuestion={drawRandomQuestion}
        onToggleFavorite={() => toggle(current.id)}
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow text-primary">Toutes les questions</p>
        <h2 className="mt-3 text-4xl font-semibold">Explore par catégorie.</h2>
        <TalkBoxCategoryFilter
          filter={filter}
          favoriteCount={favorites.length}
          onChange={(value) => setFilter(value as Filter)}
        />
        <TalkBoxQuestionGrid
          questions={visibleQuestions}
          favoriteIds={favorites}
          onToggleFavorite={toggle}
          onSelectQuestion={selectQuestion}
        />
      </section>
    </>
  );
}
