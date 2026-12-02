import type { Outing } from "@/data/vibetrip";
import type { PlanEstimate } from "@/lib/plan";
import { formatDZD } from "@/lib/plan";

type PlanEmailInput = {
  outing: Outing;
  estimate: PlanEstimate;
  participants: number;
  budgetPerPerson: number | null;
  firstName: string;
  email: string;
};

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

  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Mon plan VibeTrip : ${outing.name}`,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}
