"use client";

import { useMemo, useState, useTransition } from "react";

import { TREND_CATEGORIES } from "@/data/trends";
import { AgentPlan, AgentInput, generateAgentPlan } from "@/lib/generator";

const DEFAULT_INPUT: AgentInput = {
  channelName: "",
  focus: "AI Breakthroughs",
  persona: "creator-educator tone",
  vibe: "High energy",
  goal: "Grow Sora channel subscribers + email list",
  cadence: "3 videos per week",
  deliverables: 3,
};

const vibeOptions = ["High energy", "Analytical", "Cinematic", "Chill"];

export default function Home() {
  const [input, setInput] = useState<AgentInput>(DEFAULT_INPUT);
  const [plan, setPlan] = useState<AgentPlan | null>(null);
  const [isGenerating, startTransition] = useTransition();

  const focusOptions = useMemo(
    () => TREND_CATEGORIES.map((category) => category.label),
    [],
  );

  const handleInputChange = (
    field: keyof AgentInput,
    value: string | number,
  ) => {
    setInput((prev) => ({
      ...prev,
      [field]:
        field === "deliverables" ? Number(value) || prev.deliverables : value,
    }));
  };

  const runGenerator = () => {
    startTransition(() => {
      const generated = generateAgentPlan(input);
      setPlan(generated);
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runGenerator();
  };

  const activeCategory = useMemo(() => {
    if (!plan) {
      return TREND_CATEGORIES[0];
    }
    return plan.category;
  }, [plan]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-16 lg:flex-row">
        <section className="w-full lg:w-5/12">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <div className="mb-6 flex items-center justify-between">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
                Sora Channel Agent
              </span>
              <span className="text-sm text-white/60">Auto-pilot ready</span>
            </div>

            <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Automate viral Sora drops with an idea agent that never sleeps.
            </h1>
            <p className="mt-4 text-base text-white/70">
              Feed the agent your channel vibe and it synthesizes fresh story
              packages, Sora-friendly prompts, and a distribution plan tuned for
              growth loops.
            </p>

            <div className="mt-10 space-y-6 rounded-2xl border border-white/5 bg-black/40 p-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm uppercase tracking-wide text-white/50">
                  Spotlight Trend
                </p>
                <span className="text-xs text-white/40">live signal</span>
              </div>
              <h2 className="text-2xl font-semibold text-emerald-200">
                {activeCategory.label}
              </h2>
              <ul className="space-y-3 text-sm text-white/70">
                {activeCategory.keywords.slice(0, 3).map((keyword) => (
                  <li key={keyword} className="flex items-start gap-2">
                    <span className="mt-1 size-2 rounded-full bg-emerald-300/80" />
                    <span>{keyword}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-white/60">
                Avoid saturation by leaning on:{" "}
                <span className="font-medium text-emerald-200">
                  {activeCategory.hotAngles[0]}
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="w-full lg:w-7/12">
          <div className="rounded-3xl border border-white/10 bg-black/60 p-8 backdrop-blur">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Channel name</span>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    placeholder="Sora Lab"
                    value={input.channelName}
                    onChange={(event) =>
                      handleInputChange("channelName", event.target.value)
                    }
                  />
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Primary focus</span>
                  <select
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    value={
                      focusOptions.includes(input.focus)
                        ? input.focus
                        : focusOptions[0]
                    }
                    onChange={(event) =>
                      handleInputChange("focus", event.target.value)
                    }
                  >
                    {focusOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Persona / voice</span>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    placeholder="fast-talking strategist"
                    value={input.persona}
                    onChange={(event) =>
                      handleInputChange("persona", event.target.value)
                    }
                  />
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Vibe</span>
                  <select
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    value={input.vibe}
                    onChange={(event) =>
                      handleInputChange("vibe", event.target.value)
                    }
                  >
                    {vibeOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Growth goal</span>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    placeholder="hit 50k subs in 90 days"
                    value={input.goal}
                    onChange={(event) =>
                      handleInputChange("goal", event.target.value)
                    }
                  />
                </label>

                <label className="space-y-2 text-sm">
                  <span className="text-white/60">Release cadence</span>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                    placeholder="3 short-form videos / week"
                    value={input.cadence}
                    onChange={(event) =>
                      handleInputChange("cadence", event.target.value)
                    }
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm">
                <span className="text-white/60">Deliverables per batch</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={input.deliverables}
                  onChange={(event) =>
                    handleInputChange("deliverables", event.target.value)
                  }
                  className="accent-emerald-300"
                />
                <span className="text-xs uppercase tracking-wide text-white/40">
                  {input.deliverables} idea package
                  {input.deliverables > 1 ? "s" : ""}
                </span>
              </label>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
                <p>
                  Generate Sora-ready video blueprints, script beats, and
                  automation instructions in one click.
                </p>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:cursor-not-allowed disabled:bg-emerald-400/50"
                  disabled={isGenerating}
                >
                  {isGenerating ? "Synthesizing…" : "Generate"}
                </button>
              </div>
            </form>

            {plan ? (
              <div className="mt-10 space-y-8">
                <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-white/40">
                      Batch compiled
                    </p>
                    <h2 className="text-2xl font-semibold text-white">
                      {plan.ideas.length} viral-ready drops locked in
                    </h2>
                    <p className="text-sm text-white/60">
                      Tuned to {input.cadence}, linked to {plan.category.label}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={runGenerator}
                    className="w-full rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-400/20 focus:outline-none focus:ring-2 focus:ring-emerald-300/40 md:w-auto"
                    disabled={isGenerating}
                  >
                    {isGenerating ? "Refreshing…" : "Regenerate"}
                  </button>
                </header>

                <div className="grid gap-6 lg:grid-cols-2">
                  {plan.ideas.map((idea) => (
                    <article
                      key={idea.id}
                      className="flex h-full flex-col gap-4 rounded-2xl border border-white/5 bg-white/5 p-5"
                    >
                      <div>
                        <p className="text-xs uppercase tracking-wide text-emerald-200/80">
                          Idea package
                        </p>
                        <h3 className="mt-1 text-xl font-semibold text-white">
                          {idea.headline}
                        </h3>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
                        <p className="font-medium text-white/80">
                          Hook headline
                        </p>
                        <p className="mt-1">{idea.hook}</p>
                        <p className="mt-3 text-white/80">Payoff</p>
                        <p className="mt-1">{idea.payoff}</p>
                      </div>

                      <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                        <p className="font-medium text-emerald-50">
                          Sora render prompt
                        </p>
                        <p className="mt-2 text-emerald-100/90">
                          {idea.soraPrompt}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                        <p className="text-sm font-medium text-white/80">
                          Script beats
                        </p>
                        <ul className="mt-2 space-y-2 text-sm text-white/70">
                          {idea.scriptBeats.map((beat) => (
                            <li key={beat} className="flex gap-2">
                              <span className="mt-[6px] size-1.5 rounded-full bg-white/60" />
                              <span>{beat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
                        <p className="font-medium text-white/80">Packaging</p>
                        <p className="mt-1 text-white/70">
                          {idea.packaging.thumbnailPrompt}
                        </p>
                        <p className="mt-3 font-medium text-white/80">
                          Distribution CTA
                        </p>
                        <p className="mt-1 text-white/70">{idea.callToAction}</p>
                        <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium uppercase tracking-wide text-white/50">
                          {idea.hashtags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/20 bg-white/5 px-2 py-1"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-3 space-y-2 text-xs text-white/60">
                          {idea.packaging.remixIdeas.map((remix) => (
                            <p key={remix}>• {remix}</p>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <section className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <p className="text-xs uppercase tracking-wide text-white/40">
                      Momentum signals
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-white/70">
                      {plan.momentum.map((metric) => (
                        <li
                          key={metric.label}
                          className="rounded-xl border border-white/10 bg-black/40 p-4"
                        >
                          <p className="text-sm font-semibold text-white">
                            {metric.label}
                          </p>
                          <p className="mt-2 text-white/70">
                            {metric.description}
                          </p>
                          <p className="mt-3 text-emerald-200/80">
                            {metric.action}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <p className="text-xs uppercase tracking-wide text-white/40">
                      Automation playbook
                    </p>
                    <div className="mt-4 space-y-4 text-sm text-white/70">
                      {plan.automation.map((block) => (
                        <div
                          key={block.title}
                          className="rounded-xl border border-white/10 bg-black/40 p-4"
                        >
                          <p className="text-sm font-semibold text-white">
                            {block.title}
                          </p>
                          <ul className="mt-2 space-y-2">
                            {block.steps.map((step) => (
                              <li key={step} className="flex gap-2">
                                <span className="mt-[6px] size-1.5 rounded-full bg-emerald-300/80" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-white/5 bg-black/40 p-6 text-sm text-white/60">
                <p>
                  Drop your channel details and press generate to spin up a
                  ready-to-shoot package with Sora prompts, script beats, and
                  rollout sequencing.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
