const forYou = [
  "Quer aprender eletrônica do zero",
  "Tem interesse em robótica, automação ou IoT",
  "Deseja montar seus próprios circuitos",
  "Quer aprender a soldar componentes",
  "É estudante de curso técnico, graduação ou área tecnológica",
  "É professor e quer aplicar eletrônica em sala de aula",
  "Quer desenvolver projetos maker",
  "Já tentou aprender sozinho mas se sentiu perdido",
  "Quer sair da teoria e ir para a prática",
];

const notForYou = [
  "Procura uma formação avançada em engenharia eletrônica",
  "Já domina eletrônica, soldagem, microcontroladores e IoT",
  "Quer apenas conteúdo teórico, sem prática",
  "Não pretende montar circuitos ou realizar atividades",
  "Espera aprender tudo sem dedicação e experimentação",
];

export default function ForWhom() {
  return (
    <section id="para-quem" className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">para quem é</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            Este curso é (e talvez não seja) para você
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            Honestidade primeiro. Veja se o seu perfil combina com a proposta antes de
            se matricular.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
          {/* For you */}
          <div className="rounded-2xl border border-signal-500/20 bg-signal-500/[0.04] p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-signal-500/15 text-signal-400 ring-1 ring-signal-500/30">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                É para você se...
              </h3>
            </div>
            <ul className="space-y-3">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-signal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not for you */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-slate-400 ring-1 ring-white/10">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="M6 18 18 6m0 12L6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Talvez não seja se...
              </h3>
            </div>
            <ul className="space-y-3">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-400 sm:text-base">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
