import { Heart } from "lucide-react";

import type { Question } from "@/data/vibetrip";
import { cn } from "@/lib/utils";

type Props = {
  questions: Question[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectQuestion: (question: Question) => void;
};

/**
 * Grille de questions filtrée (catégorie ou favoris).
 *
 * L'état vide est géré ici plutôt que par la route : « aucune question » dépend du filtre appliqué,
 * et le message renvoie explicitement vers le cœur pour expliquer comment remplir la sélection.
 * Empty state belongs with the grid so it can name the action that fixes it.
 */
export function TalkBoxQuestionGrid({
  questions,
  favoriteIds,
  onToggleFavorite,
  onSelectQuestion,
}: Props) {
  if (questions.length === 0) {
    return (
      <div className="mt-10 rounded-3xl border border-dashed border-border bg-card p-12 text-center text-muted-foreground">
        Aucune question dans cette sélection pour le moment. Ajoute des favoris avec le cœur.
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {questions.map((question, index) => (
        <article
          key={question.id}
          className="group flex animate-rise flex-col rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-soft"
          style={{ animationDelay: `${index * 30}ms` }}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow text-primary">{question.category}</span>
            <button
              onClick={() => onToggleFavorite(question.id)}
              aria-label={
                favoriteIds.includes(question.id) ? "Retirer des favoris" : "Ajouter aux favoris"
              }
              aria-pressed={favoriteIds.includes(question.id)}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-muted"
            >
              <Heart
                className={cn(
                  "size-4",
                  favoriteIds.includes(question.id) && "fill-coral text-coral",
                )}
              />
            </button>
          </div>
          <p className="mt-4 flex-1 font-display text-xl leading-snug">{question.text}</p>
          {/* Deux actions distinctes sur la même carte (favori, poser) : ce sont donc deux boutons
              séparés et non un lien enveloppant, pour que chacun ait son propre tab stop. Le
              window.scrollTo ramène la question choisie dans le TalkBoxHero au-dessus. */}
          <button
            onClick={() => {
              onSelectQuestion(question);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="mt-5 self-start text-sm font-bold text-primary hover:underline"
          >
            Poser cette question →
          </button>
        </article>
      ))}
    </div>
  );
}
