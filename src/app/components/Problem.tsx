const pains = [
  "Dificuldade para entender esquemas e identificar componentes",
  "Medo de errar na montagem dos circuitos",
  "Falta de prática real com soldagem",
  "Confusão entre teoria e aplicação",
  "Pouca clareza sobre como usar sensores e microcontroladores",
  "Dificuldade para sair da aula teórica e construir projetos",
];

export default function Problem() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">o problema</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Chega de ficar perdido entre fios, códigos e componentes
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Aprender eletrônica sozinho pode ser confuso. São muitos componentes,
            conceitos, ferramentas e tutoriais soltos pela internet. Muita gente se
            interessa por automação, robótica e IoT, mas trava logo no início por não
            saber por onde começar.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-2 lg:gap-4">
          {pains.map((pain, i) => (
            <div
              key={pain}
              className="group flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-5 transition-colors hover:border-amber-accent/30 hover:bg-amber-accent/5"
            >
              <span className="mt-0.5 grid h-7 w-7 flex-shrink-0 place-items-center rounded-md border border-amber-accent/30 bg-amber-accent/10 font-mono text-xs text-amber-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {pain}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
