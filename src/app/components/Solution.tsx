const highlights = [
  {
    title: "Conteúdo em módulos",
    description: "Trilha organizada do básico ao projeto conectado, sem buracos no caminho.",
  },
  {
    title: "Aulas em vídeo",
    description: "Demonstrações práticas em vídeo com qualidade de bancada real.",
  },
  {
    title: "Apostilas em PDF",
    description: "Material de apoio para estudo, consulta e impressão quando precisar.",
  },
  {
    title: "Atividades guiadas",
    description: "Você aplica o que aprende em montagens reais, não fica só na teoria.",
  },
];

export default function Solution() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-500/40 to-transparent" />

      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">a solução</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Da primeira montagem ao{" "}
            <span className="bg-gradient-to-r from-electric-400 to-signal-400 bg-clip-text text-transparent">
              primeiro projeto conectado
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Você vai aprender a identificar componentes, montar circuitos, soldar com
            segurança, usar microcontroladores e construir projetos com sensores e IoT.
            Tudo com apoio de vídeos, apostilas e atividades práticas — passo a passo.
          </p>
        </div>

        {/* Step path visualization */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="grid gap-5 lg:grid-cols-4">
            {highlights.map((h, idx) => (
              <div key={h.title} className="card-glass relative">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    etapa {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="circuit-line w-10" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {h.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
