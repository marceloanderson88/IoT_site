import { siteConfig } from "../data/site";

const bullets = [
  "Aprenda mesmo começando do zero",
  "Entenda os principais componentes eletrônicos",
  "Desenvolva segurança para montar circuitos",
  "Domine técnicas de soldagem",
  "Crie projetos com microcontroladores",
  "Dê os primeiros passos em IoT",
];

export default function Hero() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-radial-glow" />
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-electric-600/20 blur-[120px]" />
        <div className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-signal-500/15 blur-[100px]" />
      </div>

      <div className="container-custom">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="eyebrow">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-signal-400 opacity-75" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-signal-400" />
                </span>
                Inscrições abertas — turma 2026
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
              Aprenda eletrônica na prática e crie seus próprios{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-electric-400 via-electric-500 to-signal-400 bg-clip-text text-transparent">
                  projetos com IoT
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9c40-6 80-6 120 0s80 6 120 0 40-3 56-1"
                    stroke="url(#g)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="300" y2="0">
                      <stop offset="0" stopColor="#3B82F6" />
                      <stop offset="1" stopColor="#22C55E" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              Curso online com videoaulas, apostilas em PDF e atividades guiadas para
              você dominar eletrônica básica, soldagem de componentes e desenvolvimento
              de projetos com sensores, atuadores e microcontroladores.
            </p>

            {/* Bullets */}
            <ul className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full border border-signal-500/30 bg-signal-500/10">
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className="h-3 w-3 text-signal-400"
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
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={siteConfig.checkoutUrl} className="btn-primary">
                Quero me matricular
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#conteudo" className="btn-secondary">
                Ver conteúdo do curso
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-signal-400"
                  aria-hidden="true"
                >
                  <path
                    d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{siteConfig.guarantee.days} dias de garantia</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-electric-400"
                  aria-hidden="true"
                >
                  <path
                    d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Acesso por 12 meses</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-electric-400"
                  aria-hidden="true"
                >
                  <path
                    d="M3 7h18M3 12h18M3 17h12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Apostilas em PDF</span>
              </div>
            </div>
          </div>

          {/* Right: visual composition */}
          <div className="relative lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-md lg:max-w-none">
      {/* Backplate */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-electric-600/30 via-electric-700/10 to-signal-500/20 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/80 shadow-2xl glow">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/5 bg-ink-950/50 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-500/70" />
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
            sensor_dashboard.live
          </div>
          <div className="h-2 w-2 animate-pulse rounded-full bg-signal-400" />
        </div>

        {/* Content */}
        <div className="space-y-5 p-5 sm:p-6">
          {/* Code-like header */}
          <div className="rounded-xl border border-white/5 bg-ink-950/70 p-4 font-mono text-xs leading-relaxed text-slate-400">
            <div>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-electric-400">sensor</span>
              <span className="text-slate-500"> = </span>
              <span className="text-amber-300">"DHT22"</span>;
            </div>
            <div>
              <span className="text-purple-400">await</span>{" "}
              <span className="text-electric-400">esp32</span>
              <span className="text-slate-500">.connect(</span>
              <span className="text-amber-300">"wifi"</span>
              <span className="text-slate-500">);</span>
            </div>
            <div className="text-signal-400">
              <span className="text-slate-500">// </span>
              ✓ conectado, enviando dados
            </div>
          </div>

          {/* Sensor cards */}
          <div className="grid grid-cols-2 gap-3">
            <SensorCard label="Temperatura" value="24,7" unit="°C" trend="+0.3" color="electric" />
            <SensorCard label="Umidade" value="62" unit="%" trend="-1.1" color="signal" />
          </div>

          {/* Mini graph */}
          <div className="rounded-xl border border-white/5 bg-ink-950/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                últimas 24h
              </div>
              <div className="text-[10px] text-signal-400">● ao vivo</div>
            </div>
            <svg viewBox="0 0 200 60" className="h-14 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="line-grad" x1="0" y1="0" x2="200" y2="0">
                  <stop offset="0" stopColor="#3B82F6" />
                  <stop offset="1" stopColor="#22C55E" />
                </linearGradient>
                <linearGradient id="area-grad" x1="0" y1="0" x2="0" y2="60">
                  <stop offset="0" stopColor="#3B82F6" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 40 L20 35 L40 38 L60 28 L80 32 L100 22 L120 25 L140 18 L160 22 L180 14 L200 18 L200 60 L0 60 Z"
                fill="url(#area-grad)"
              />
              <path
                d="M0 40 L20 35 L40 38 L60 28 L80 32 L100 22 L120 25 L140 18 L160 22 L180 14 L200 18"
                fill="none"
                stroke="url(#line-grad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Components row */}
          <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-4">
            {["ESP32", "DHT22", "LDR", "Relé"].map((c) => (
              <span
                key={c}
                className="rounded-md border border-electric-500/20 bg-electric-500/5 px-2 py-1 font-mono text-[10px] text-electric-400"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating chip */}
      <div className="absolute -right-3 -top-3 hidden rotate-3 rounded-2xl border border-white/10 bg-ink-900/95 px-3 py-2 backdrop-blur sm:block">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-accent/20 text-amber-accent">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M13 2 4.09 12.97a1 1 0 0 0 .77 1.63h6.14L9.85 22 19.91 11.03a1 1 0 0 0-.77-1.63h-6.14L13 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
              módulo 5
            </div>
            <div className="text-xs font-semibold text-white">Microcontroladores</div>
          </div>
        </div>
      </div>

      {/* Bottom soldering chip */}
      <div className="absolute -bottom-4 -left-2 hidden -rotate-2 rounded-2xl border border-white/10 bg-ink-900/95 px-3 py-2 backdrop-blur sm:block">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-electric-500/20 text-electric-400">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="m20 4-6 6m-9 9 4-1 9-9-3-3-9 9-1 4Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
              módulo 4
            </div>
            <div className="text-xs font-semibold text-white">Soldagem</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SensorCard({
  label,
  value,
  unit,
  trend,
  color,
}: {
  label: string;
  value: string;
  unit: string;
  trend: string;
  color: "electric" | "signal";
}) {
  const colorClass =
    color === "electric"
      ? "border-electric-500/20 bg-electric-500/5"
      : "border-signal-500/20 bg-signal-500/5";
  const dot = color === "electric" ? "bg-electric-400" : "bg-signal-400";

  return (
    <div className={`rounded-xl border ${colorClass} p-3`}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
          {label}
        </span>
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="font-display text-2xl font-semibold text-white">{value}</span>
        <span className="text-xs text-slate-400">{unit}</span>
      </div>
      <div className="mt-1 font-mono text-[10px] text-slate-500">{trend}</div>
    </div>
  );
}
