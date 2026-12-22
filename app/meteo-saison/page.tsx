import { CloudSun } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contexte | Moodvies",
  description: "Découvrez Moodvies selon la météo, la saison et l’heure.",
};

export default function ContextPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-neutral-950 px-6 py-16 text-white">
      <div className="w-full max-w-lg text-center">
        <CloudSun className="mx-auto size-12 text-orange-300" aria-hidden="true" />
        <p className="mt-8 text-sm font-medium tracking-[0.2em] text-neutral-400 uppercase">
          Météo · Saison · Heure
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance">
          Ton contexte arrive bientôt.
        </h1>
        <p className="mt-6 text-base leading-7 text-neutral-300">
          Cette page permettra de choisir un film ou une série selon la météo, la saison et l’heure
          du moment.
        </p>
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "mt-10 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white",
          )}
        >
          Retour à l’accueil
        </Link>
      </div>
    </main>
  );
}
