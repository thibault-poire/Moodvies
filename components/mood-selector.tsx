"use client";

import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const moods = [
  { id: "detente", label: "Détente", emoji: "🌿" },
  { id: "rire", label: "Rire", emoji: "😂" },
  { id: "reflechir", label: "Réfléchir", emoji: "💭" },
  { id: "frissonner", label: "Frissonner", emoji: "👻" },
  { id: "s-evader", label: "S’évader", emoji: "✈️" },
  { id: "nostalgie", label: "Nostalgie", emoji: "📼" },
  { id: "romance", label: "Romance", emoji: "❤️" },
  { id: "aventure", label: "Aventure", emoji: "🧭" },
];

export function MoodSelector() {
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [isValidated, setIsValidated] = useState(false);
  const selectedLabels = moods
    .filter((mood) => selectedMoods.includes(mood.id))
    .map((mood) => mood.label);

  function toggleMood(moodId: string) {
    setIsValidated(false);
    setSelectedMoods((current) =>
      current.includes(moodId) ? current.filter((id) => id !== moodId) : [...current, moodId],
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedMoods.length > 0) {
      setIsValidated(true);
    }
  }

  return (
    <form className="mt-8" onSubmit={handleSubmit}>
      <fieldset>
        <legend className="sr-only">Choisis une ou plusieurs humeurs</legend>
        <div className="flex flex-wrap gap-3">
          {moods.map((mood) => {
            const isSelected = selectedMoods.includes(mood.id);
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleMood(mood.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none",
                  "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2",
                  "dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-200",
                  isSelected &&
                    "border-neutral-950 bg-neutral-950 text-white hover:border-neutral-800 hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white",
                )}
              >
                {isSelected ? (
                  <Check className="size-4" aria-hidden="true" />
                ) : (
                  <span aria-hidden="true">{mood.emoji}</span>
                )}
                {mood.label}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={selectedMoods.length === 0}
          className="h-11 rounded-full px-6"
        >
          Valider
        </Button>
        <p aria-live="polite" className="text-sm text-neutral-500 dark:text-neutral-400">
          {isValidated
            ? `Sélection validée : ${selectedLabels.join(", ")}.`
            : selectedMoods.length === 0
              ? "Choisis au moins un tag pour valider."
              : "Tu peux combiner plusieurs ambiances."}
        </p>
      </div>
    </form>
  );
}
