const items = [
  {
    n: "01",
    title: "Pensado para iniciantes",
    desc: "Linguagem simples, objetiva e sem suposições. Você começa onde está.",
  },
  {
    n: "02",
    title: "Aprendizagem baseada em prática",
    desc: "Você não fica só na teoria — monta, solda, programa e conecta de verdade.",
  },
  {
    n: "03",
    title: "Eletrônica + soldagem + IoT",
    desc: "Três competências fundamentais integradas em uma única trilha.",
  },
  {
    n: "04",
    title: "Materiais complementares",
    desc: "Apostilas, códigos-fonte e checklists para você consultar sempre.",
  },
  {
    n: "05",
    title: "Aplicável em sala e laboratório",
    desc: "Útil para professores, projetos de extensão e iniciação à pesquisa.",
  },
  {
    n: "06",
    title: "Evolução gradual",
    desc: "Do conceito de tensão e corrente ao seu primeiro projeto IoT autoral.",
  },
];

export default function Differentiators() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">diferenciais</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Por que este curso é diferente
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.n} className="relative">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-electric-400">
                /{it.n}
              </div>
              <div className="mt-3 h-px bg-gradient-to-r from-electric-500/40 to-transparent" />
              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                {it.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
