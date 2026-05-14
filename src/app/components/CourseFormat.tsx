const features = [
  {
    title: "Aulas em vídeo",
    desc: "Videoaulas gravadas com demonstrações práticas em bancada real.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="6" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="m22 8-6 4 6 4V8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Apostilas em PDF",
    desc: "Material completo para estudo, consulta e impressão.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Atividades práticas",
    desc: "Exercícios e montagens guiadas para fixar o aprendizado.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Acesso online",
    desc: "Estude no seu ritmo, de qualquer lugar, quantas vezes quiser.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M2 12h20M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10c-2.5-3-4-6.5-4-10s1.5-7 4-10Z" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Projetos guiados",
    desc: "Construa seus próprios projetos com sensores e microcontroladores.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Certificado",
    desc: "Receba certificado digital ao concluir o curso e as atividades.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
        <path d="m9 14-1 7 4-2 4 2-1-7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function CourseFormat() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow">como o curso funciona</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Estude no seu ritmo, com tudo que você precisa em um só lugar
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              O curso é 100% online e combina videoaulas, apostilas em PDF e atividades
              práticas. Você poderá revisar o conteúdo sempre que precisar e aplicar o
              conhecimento em projetos reais de eletrônica e IoT.
            </p>
            <div className="mt-8 flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-signal-500/15 text-signal-400">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    carga horária
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    40+ horas
                  </div>
                </div>
              </div>
              <div className="hidden h-10 w-px bg-white/10 sm:block" />
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-electric-500/15 text-electric-400">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                    <path d="M3 5h18v14H3z" stroke="currentColor" strokeWidth="2" />
                    <path d="M3 9h18M7 14h2m2 0h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    acesso
                  </div>
                  <div className="font-display text-lg font-semibold text-white">
                    12 meses
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:border-electric-500/30 hover:bg-white/[0.05]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-electric-500/10 text-electric-400 ring-1 ring-electric-500/20">
                    <span className="block h-5 w-5">{f.icon}</span>
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
