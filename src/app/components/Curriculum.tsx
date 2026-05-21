"use client";

import { useState } from "react";
import { curriculum } from "../data/curriculum";
import { siteConfig } from "../data/site";

export default function Curriculum() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <section id="conteudo" className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">conteúdo programático</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Uma trilha completa para começar com segurança
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            Oito módulos organizados, do conceito de tensão e corrente até projetos IoT
            e eletrônica para crianças.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <div className="space-y-3">
            {curriculum.map((mod) => {
              const isOpen = active === mod.id;
              return (
                <div
                  key={mod.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-electric-500/40 bg-white/[0.04]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(isOpen ? null : mod.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-7"
                  >
                    <span
                      className={`grid h-12 w-12 flex-shrink-0 place-items-center rounded-full font-mono text-sm font-semibold transition-colors ${
                        isOpen
                          ? "bg-electric-500 text-white"
                          : "bg-white/5 text-electric-400 ring-1 ring-white/10"
                      }`}
                    >
                      M{mod.id}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                          módulo {mod.id}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">
                        {mod.title}
                      </h3>
                      <p className="mt-1 hidden text-sm text-slate-400 sm:block">
                        {mod.summary}
                      </p>
                    </div>
                    <span
                      className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border border-white/10 transition-transform ${
                        isOpen ? "rotate-180 bg-electric-500/10" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-slate-300">
                        <path
                          d="m6 9 6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/5 bg-ink-950/40 px-5 py-6 sm:px-7">
                      <div className="grid gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-2">
                          <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-electric-400">
                            tópicos abordados
                          </h4>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {mod.topics.map((t) => (
                              <li
                                key={t}
                                className="flex items-start gap-2.5 text-sm text-slate-300"
                              >
                                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-signal-400" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-signal-400">
                            entregáveis
                          </h4>
                          <ul className="space-y-2">
                            {mod.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-start gap-2.5 text-sm text-slate-300"
                              >
                                <svg
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-signal-400"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="m2 6 3 3 5-6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mid-section CTA */}
          <div className="mt-12 rounded-2xl border border-electric-500/20 bg-gradient-to-br from-electric-600/10 via-transparent to-signal-500/10 p-8 text-center">
            <p className="font-display text-xl font-semibold text-white sm:text-2xl">
              Pronto para começar a montar seus próprios projetos?
            </p>
            <a href={siteConfig.checkoutUrl} className="btn-primary mt-5">
              Comprar o curso
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
