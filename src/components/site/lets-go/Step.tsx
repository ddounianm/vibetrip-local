type Props = {
  n: number;
  title: string;
  children: React.ReactNode;
};

/**
 * Conteneur d'étape du tunnel Let's Go : pastille numérotée + titre + contenu.
 *
 * Le `n` est fourni par l'appelant (ActivityPicker = 1, ParticipantPicker = 2, BudgetPicker = 3)
 * plutôt que dérivé d'un contexte : l'ordre des étapes est figé dans le JSX de la route, et ce
 * composant reste ainsi un pur habillage sans état à réinitialiser ailleurs.
 * Numbering is passed in because step order is fixed by the route's JSX; stays a presentational shell.
 */
export function Step({ n, title, children }: Props) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-gradient-sun font-display text-lg font-semibold text-sun-foreground">
          {n}
        </span>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}
