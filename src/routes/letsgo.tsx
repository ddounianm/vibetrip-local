import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";

import { ActivityPicker } from "@/components/site/lets-go/ActivityPicker";
import { BudgetPicker } from "@/components/site/lets-go/BudgetPicker";
import { ExperienceSection } from "@/components/site/lets-go/ExperienceSection";
import { LetsGoHero } from "@/components/site/lets-go/LetsGoHero";
import { ParticipantPicker } from "@/components/site/lets-go/ParticipantPicker";
import { PlanSummary } from "@/components/site/lets-go/PlanSummary";
import { ALL_OUTINGS } from "@/data/vibetrip";
import { estimatePlan } from "@/lib/plan";

export const Route = createFileRoute("/letsgo")({
  head: () => ({
    meta: [
      { title: "Let's Go — Organise ta sortie en trois étapes | VibeTrip" },
      {
        name: "description",
        content:
          "Plage, paddle, kayak, quad ou randonnée : choisis une activité, le nombre de participants et ton budget pour une estimation.",
      },
      { property: "og:title", content: "Let's Go — Prépare ta sortie en trois étapes" },
      {
        property: "og:description",
        content:
          "Choisis une activité, indique le nombre de participants et ton budget par personne.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LetsGo,
});

function LetsGo() {
  // Route owns planner state so price math stays in src/lib/plan.ts and the ui/site components
  // remain presentational. budget is kept as the raw string input and parsed per render, which lets
  // an empty or partial field fall back to null instead of poisoning the estimate with NaN.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [participants, setParticipants] = useState(4);
  const [budget, setBudget] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const plannerRef = useRef<HTMLDivElement>(null);

  const selected = ALL_OUTINGS.find((outing) => outing.id === selectedId);
  const budgetValue = budget ? Number(budget) : null;
  // Memoised because PlanSummary re-renders on every keystroke of the contact fields, which must not
  // recompute the estimate.
  const estimate = useMemo(
    () => (selected ? estimatePlan(selected.pricePerPerson, participants, budgetValue) : null),
    [selected, participants, budgetValue],
  );

  // Choosing from the lower section jumps back to the planner; scroll-mt-20 on that section clears
  // the sticky header so the heading is not hidden after the jump.
  const pickExperience = (id: string) => {
    setSelectedId(id);
    plannerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <LetsGoHero />

      <section
        ref={plannerRef}
        className="mx-auto grid max-w-6xl scroll-mt-20 gap-8 px-5 py-14 lg:grid-cols-[1fr_380px]"
      >
        <div className="space-y-10">
          <ActivityPicker selectedId={selectedId} selected={selected} onSelect={setSelectedId} />
          <ParticipantPicker participants={participants} onChange={setParticipants} />
          <BudgetPicker budget={budget} onChange={setBudget} />
        </div>

        <PlanSummary
          selected={selected}
          estimate={estimate}
          participants={participants}
          budgetPerPerson={budgetValue}
          firstName={firstName}
          email={email}
          onFirstNameChange={setFirstName}
          onEmailChange={setEmail}
        />
      </section>

      <ExperienceSection selectedId={selectedId} onSelect={pickExperience} />
    </>
  );
}
