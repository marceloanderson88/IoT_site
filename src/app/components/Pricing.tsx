import { siteConfig } from "../data/site";

const includes = [
  "Acesso a todas as videoaulas",
  "Apostilas em PDF dos 7 módulos",
  "Atividades práticas guiadas",
  "Códigos-fonte dos projetos",
  "Lista de componentes recomendados",
  "Projeto final com mentoria de roteiro",
  "Certificado de conclusão",
  "Acesso por 12 meses",
];

const bonuses = [
  { title: "Checklist de bancada eletrônica", icon: "✓" },
  { title: "Guia rápido de soldagem", icon: "✓" },
  { title: "Tabela prática de resistores e LEDs", icon: "✓" },
  { title: "Apostila extra de Arduino/ESP32", icon: "✓" },
];

export default function Pricing() {
  const p = siteConfig.pricing;

  return (
    <section id="oferta" className="relative py-20 sm:py-24">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-600/10 blur-[120px]" />
      </div>

      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">garanta sua vaga</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Comece hoje sua jornada na eletrônica prática
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            Tenha acesso a uma formação online completa para desenvolver habilidades em
            eletrônica, prototipagem, automação e IoT.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-electric-500/30 bg-gradient-to-br from-ink-900 via-ink-900 to-ink-950 p-1">
            {/* Animated border glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-electric-500/20 via-transparent to-signal-500/20 opacity-50" />

            <div className="rounded-[22px] bg-ink-950/80 p-8 backdrop-blur sm:p-12">
              {/* Top badge */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-signal-500/15 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-signal-400 ring-1 ring-signal-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal-400" />
                  {p.discount}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                  oferta limitada
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">
                Curso Online de {siteConfig.courseName}
              </h3>

              {/* Price block */}
              <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-y border-white/5 py-7">
                <span className="font-mono text-sm text-slate-500 line-through">
                  De {p.fullPrice}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold text-white sm:text-6xl">
                    {p.promoPrice}
                  </span>
                  <span className="text-base text-slate-400">à vista</span>
                </div>
                <span className="ml-auto font-mono text-sm text-slate-300">
                  ou {p.installments}
                </span>
              </div>

              {/* What's included */}
              <div className="mt-8 grid gap-8 lg:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-electric-400">
                    incluso na matrícula
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {includes.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <svg
                          viewBox="0 0 12 12"
                          fill="none"
                          className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-signal-400"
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
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-widest text-amber-accent">
                    bônus de matrícula
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {bonuses.map((b) => (
                      <li
                        key={b.title}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-md border border-amber-accent/30 bg-amber-accent/10 font-mono text-[10px] text-amber-accent">
                          +
                        </span>
                        <span>{b.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-col items-center gap-4">
                <a
                  href={siteConfig.checkoutUrl}
                  className="btn-primary w-full justify-center px-10 py-4 text-base sm:w-auto"
                >
                  Comprar agora
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path
                      d="M5 12h14m-6-6 6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 text-signal-400" aria-hidden="true">
                      <path d="M12 1l3 6 6 1-4.5 4 1 6L12 15l-5.5 3 1-6L3 8l6-1 3-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                    {siteConfig.guarantee.days} dias de garantia
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 text-signal-400" aria-hidden="true">
                      <rect x="2" y="6" width="20" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    Pagamento seguro
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5 text-signal-400" aria-hidden="true">
                      <path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    </svg>
                    Acesso imediato
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
