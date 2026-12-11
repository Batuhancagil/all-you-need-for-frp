import Link from "next/link";
import BrandMark from "@/components/BrandMark";

const features = [
  {
    icon: "🎙️",
    title: "Voice & video at the table",
    description:
      "LiveKit-powered call channels with push-to-talk, noise gate and per-player volume. A floating window keeps faces in sight while you play.",
  },
  {
    icon: "🎲",
    title: "Dice everyone can trust",
    description:
      "Shared rolls from d4 to d100 with full notation, crit and fumble highlights, initiative tracking and a history your GM can scroll back through.",
  },
  {
    icon: "📜",
    title: "Sheets, notes & chat",
    description:
      "Character sheets, a live shared campaign document, image-friendly chat channels and session recaps. Nothing to install.",
  },
];

const steps = [
  { title: "Sign in", body: "Use your Google account. We only keep your name and email." },
  { title: "Open a room", body: "Name your table, pick private or public, and you are the host." },
  { title: "Share the invite", body: "Send the code or link. Players drop straight into the room." },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col gap-20 px-6 py-14 md:py-24">
      <section className="grid items-center gap-12 md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-6">
          <span className="app-eyebrow">Your tabletop, in one tab</span>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">
            Roll dice, keep secrets, and{" "}
            <em className="text-[color:var(--accent)]">blame the goblin</em>.
          </h1>
          <p className="max-w-xl text-base text-[color:var(--foreground-muted)] md:text-lg">
            Spin up a room for your campaign in seconds. Voice, video, chat, dice and character
            sheets all live together, so the session stays about the story.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/join" className="app-btn app-btn--primary h-11 px-6 text-base">
              Enter the tavern
            </Link>
            <Link href="/account" className="app-btn app-btn--ghost h-11 px-5">
              My sessions
            </Link>
          </div>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-sm md:block" aria-hidden>
          <div className="absolute inset-6 rounded-full bg-[color:var(--accent)] opacity-20 blur-3xl" />
          <BrandMark className="d20-float relative h-full w-full text-[color:var(--accent)]" />
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="app-card app-card--interactive p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border app-divider bg-[color:var(--surface-muted)] text-xl">
              {feature.icon}
            </span>
            <h2 className="mt-4 text-lg font-semibold">{feature.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--foreground-muted)]">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      <section className="app-card overflow-hidden p-0">
        <div className="grid md:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col justify-between gap-6 border-b app-divider bg-[color:var(--surface-muted)] p-8 md:border-b-0 md:border-r">
            <div>
              <span className="app-eyebrow">How it works</span>
              <h2 className="mt-2 text-2xl font-semibold">From invite to first roll in a minute.</h2>
            </div>
            <Link href="/join" className="app-btn app-btn--accent w-fit">
              Start a room
            </Link>
          </div>
          <ol className="grid gap-0 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col gap-2 border-b app-divider p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <span className="font-display text-3xl font-semibold text-[color:var(--accent)]">
                  {index + 1}
                </span>
                <p className="text-sm font-semibold">{step.title}</p>
                <p className="text-sm text-[color:var(--foreground-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
