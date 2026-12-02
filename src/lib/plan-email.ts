import type { Outing } from "@/data/vibetrip";
import type { PlanEstimate } from "@/lib/plan";
import { formatDZD } from "@/lib/plan";

// Plain function (not a server function): the plan contains user-entered email data that must never
// round-trip through the server, and a mailto needs no backend to send.
type PlanEmailInput = {
  outing: Outing;
  estimate: PlanEstimate;
  participants: number;
  budgetPerPerson: number | null;
  firstName: string;
  email: string;
};

/**
 * Builds a mailto URL from the planner state. Optional lines are emitted as empty strings and
 * dropped by the trailing filter(Boolean), so absent duration/budget leave no blank rows.
 */
export function buildPlanMailto({
  outing,
  estimate,
  participants,
  budgetPerPerson,
  firstName,
  email,
}: PlanEmailInput): string {
  const lines = [
    `Salut ${firstName || ""},`.trim(),
    "",
    "Voici ton plan de sortie VibeTrip :",
    `• Activité : ${outing.name}${outing.region ? ` (${outing.region})` : ""}`,
    outing.duration ? `• Durée estimée : ${outing.duration}` : "",
    `• Participants : ${participants}`,
    `• Estimation : ${formatDZD(estimate.perPerson)} / personne`,
    `• Total indicatif : ${formatDZD(estimate.total)}`,
    budgetPerPerson ? `• Ton budget : ${formatDZD(budgetPerPerson)} / personne` : "",
    "",
    "Estimations indicatives, à confirmer auprès des prestataires.",
  ].filter(Boolean);

  // Every interpolated value is encoded, including the recipient: unescaped commas or newlines would
  // otherwise terminate the address or inject extra mailto headers.
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Mon plan VibeTrip : ${outing.name}`,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}
