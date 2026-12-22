import { ArrowRight, CloudSun, Film } from "lucide-react";
import Link from "next/link";
import { MoodSelector } from "@/components/mood-selector";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="min-h-svh bg-background lg:grid lg:grid-cols-2">
      <section className="flex min-h-[50svh] items-center border-b border-neutral-200 px-6 py-16 dark:border-neutral-800 sm:px-12 lg:min-h-svh lg:border-r lg:border-b-0 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-xl">
          <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase">
            <Film className="size-5" aria-hidden="true" />
            Moodvies
          </div>
          <p className="mt-12 text-sm font-medium tracking-[0.2em] text-neutral-500 uppercase">
            Films & séries selon ton humeur
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Qu’as-tu envie de ressentir ?
          </h1>
          <p className="mt-6 text-base leading-7 text-neutral-600 dark:text-neutral-300">
            Choisis une ou plusieurs ambiances pour lancer ta prochaine séance.
          </p>
          <MoodSelector />
        </div>
      </section>
      <section className="relative flex min-h-[50svh] items-center overflow-hidden bg-neutral-950 px-6 py-16 text-white sm:px-12 lg:min-h-svh lg:px-16 xl:px-24">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 size-96 rounded-full bg-orange-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 size-96 rounded-full bg-sky-500/20 blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-xl">
          <CloudSun className="size-12 text-orange-300" aria-hidden="true" />
          <p className="mt-12 text-sm font-medium tracking-[0.2em] text-neutral-400 uppercase">
            Selon ton moment
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Et si le moment choisissait à ta place ?
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-neutral-300">
            Météo, saison ou heure : découvre une sélection adaptée à ton contexte du moment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-neutral-300">
            <span className="rounded-full border border-white/15 px-4 py-2">Météo</span>
            <span className="rounded-full border border-white/15 px-4 py-2">Saison</span>
            <span className="rounded-full border border-white/15 px-4 py-2">Heure</span>
          </div>
          <Link
            href="/meteo-saison"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "mt-10 h-12 rounded-full border-white/30 bg-white px-6 text-neutral-950 hover:bg-neutral-200 hover:text-neutral-950 focus-visible:ring-white",
            )}
          >
            Découvrir le mode contexte
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
