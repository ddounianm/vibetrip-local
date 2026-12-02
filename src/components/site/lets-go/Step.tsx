type Props = {
  n: number;
  title: string;
  children: React.ReactNode;
};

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
