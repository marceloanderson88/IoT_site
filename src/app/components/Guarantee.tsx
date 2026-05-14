import { siteConfig } from "../data/site";

export default function Guarantee() {
  if (!siteConfig.guarantee.enabled) return null;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl border border-signal-500/20 bg-gradient-to-br from-signal-500/5 via-transparent to-electric-500/5 p-8 sm:p-12">
            <div className="grid gap-8 sm:grid-cols-12 sm:items-center">
              {/* Seal */}
              <div className="sm:col-span-4">
                <div className="relative mx-auto h-40 w-40 sm:h-48 sm:w-48">
                  <div className="absolute inset-0 animate-pulse-slow rounded-full bg-signal-500/20 blur-2xl" />
                  <div className="relative grid h-full w-full place-items-center rounded-full border-2 border-dashed border-signal-500/40 bg-signal-500/10 backdrop-blur">
                    <div className="text-center">
                      <div className="font-display text-5xl font-bold text-signal-400 sm:text-6xl">
                        {siteConfig.guarantee.days}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-signal-400">
                        dias de garantia
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="sm:col-span-8">
                <span className="eyebrow" style={{ color: "#4ADE80", borderColor: "rgba(74,222,128,0.3)", background: "rgba(74,222,128,0.1)" }}>
                  garantia incondicional
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Teste o curso com segurança total
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Você terá <strong className="text-white">{siteConfig.guarantee.days} dias</strong>{" "}
                  para acessar o conteúdo e avaliar se o curso faz sentido para a sua
                  jornada de aprendizagem. Se não for para você, basta solicitar o
                  cancelamento dentro do prazo e devolvemos{" "}
                  <strong className="text-white">100% do valor pago</strong>, sem
                  burocracia e sem perguntas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
