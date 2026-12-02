/** Smallest group supported by the outing estimator. */
export const MIN_PARTICIPANTS = 1;
/** Maximum group size is intentionally limited to keep estimates comparable. */
export const MAX_PARTICIPANTS = 30;

/** Indicative cost returned by the planner; no payment information is persisted. */
export type PlanEstimate = {
  perPerson: number;
  total: number;
  /** Budget per person minus the estimated price per person; null when no budget given. */
  budgetGap: number | null;
  withinBudget: boolean | null;
};

/** Rounds free-form input and keeps it inside the supported group-size range. */
export function clampParticipants(n: number): number {
  if (!Number.isFinite(n)) return MIN_PARTICIPANTS;
  return Math.min(MAX_PARTICIPANTS, Math.max(MIN_PARTICIPANTS, Math.round(n)));
}

/** Compares the indicative activity price with an optional budget per person. */
export function estimatePlan(
  pricePerPerson: number,
  participants: number,
  budgetPerPerson?: number | null,
): PlanEstimate {
  const people = clampParticipants(participants);
  // pricePerPerson is passed through unclamped on purpose: it comes from trusted src/data/vibetrip.ts,
  // while participants is user input. Only the untrusted side is normalised here.
  const total = pricePerPerson * people;
  const hasBudget =
    budgetPerPerson != null && Number.isFinite(budgetPerPerson) && budgetPerPerson > 0;
  const budgetGap = hasBudget ? (budgetPerPerson as number) - pricePerPerson : null;
  return {
    perPerson: pricePerPerson,
    total,
    budgetGap,
    withinBudget: budgetGap == null ? null : budgetGap >= 0,
  };
}

/** Formats amounts with French grouping and the Algerian dinar suffix. */
export function formatDZD(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} DA`;
}
