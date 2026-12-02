import { Copy, Heart, Shuffle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Question } from "@/data/vibetrip";
import { copyTextToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type Props = {
  question: Question;
  spin: number;
  isFavorite: boolean;
  onRandomQuestion: () => void;
  onToggleFavorite: () => void;
};

/**
 * Carte TalkBox en vedette : question courante + actions aléatoire/favori/copier.
 *
 * La perspective est posée sur le parent et l'animation sur l'enfant : `rotateX` a besoin d'un
 * contexte 3D hérité, sinon le retournement s'écrase en un simple translateY. Le conteneur externe
 * absorbe aussi le débordement de la carte pendant la rotation sans ajouter d'`overflow-hidden`.
 * `[perspective:1000px]` lives on the wrapper because transform-style context must be inherited.
 */
// The changing key restarts the existing CSS flip animation whenever a question is drawn.
export function TalkBoxHero({
  question,
  spin,
  isFavorite,
  onRandomQuestion,
  onToggleFavorite,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-sea-deep text-sea-foreground">
      <div className="pointer-events-none absolute -left-24 top-10 size-96 rounded-full bg-gradient-sun opacity-20 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="eyebrow text-sun">TalkBox • Échanger</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            Une bonne question ouvre toutes les conversations.
          </h1>
          <p className="mt-5 max-w-md text-sea-foreground/80">
            Choisis une catégorie ou lance une question aléatoire, puis laisse la discussion
            t'emmener ailleurs.
          </p>
        </div>
        <div className="[perspective:1000px]">
          <div
            key={spin}
            className="animate-card-flip rounded-[2rem] bg-card p-8 text-card-foreground shadow-lift md:p-10"
          >
            <span className="eyebrow text-primary">{question.category}</span>
            {/* min-h reserve la hauteur d'une question longue : sans lui, tirer une question plus
                courte ferait remonter les boutons et rejouerait le flip sur un bloc qui bouge. */}
            <p className="mt-5 min-h-[7rem] font-display text-3xl font-semibold leading-snug">
              {question.text}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="sun" size="xl" onClick={onRandomQuestion}>
                <Shuffle /> Question aléatoire
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-12 rounded-full"
                aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                aria-pressed={isFavorite}
                onClick={onToggleFavorite}
              >
                <Heart className={cn(isFavorite && "fill-coral text-coral")} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-12 rounded-full"
                aria-label="Copier la question"
                onClick={() => copyTextToClipboard(question.text, "Question copiée")}
              >
                <Copy />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
