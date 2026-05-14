"use client";

import { useState } from "react";
import { faqs } from "../data/faq";
import { siteConfig } from "../data/site";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">perguntas frequentes</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Respondemos suas principais dúvidas
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = open === idx;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? "border-electric-500/40 bg-white/[0.04]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="font-display text-base font-semibold text-white sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border border-white/10 transition-transform ${
                        isOpen ? "rotate-45 border-electric-500/40 bg-electric-500/10 text-electric-400" : "text-slate-400"
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <path
                          d="M12 5v14m-7-7h14"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/5 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-300 sm:px-6 sm:text-base">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final CTA */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
            <p className="text-slate-300">Ainda tem alguma dúvida?</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
              Comece sua jornada na eletrônica prática
            </h3>
            <a href={siteConfig.checkoutUrl} className="btn-primary mt-6">
              Garantir minha vaga
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
