import { createFileRoute } from "@tanstack/react-router";
import { Smartphone, Wifi, CheckCircle2, PlayCircle } from "lucide-react";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";

export const Route = createFileRoute("/como-instalar")({
  head: () => ({
    meta: [
      { title: "Como instalar — Starlink" },
      { name: "description", content: "Aprenda a instalar a sua Starlink no telemóvel, seguindo os passos do Assistente de Configuração." },
    ],
  }),
  component: ComoInstalarPage,
});

const steps = [
  {
    icon: Smartphone,
    title: "1. Obtenha o aplicativo Starlink",
    description: (
      <>
        O aplicativo Starlink é disponibilizado exclusivamente através do WhatsApp.{" "}
        <a href="https://wa.me/5511999884095" target="_blank" rel="noopener noreferrer" className="underline text-amber-200 hover:text-amber-100">Fale connosco pelo WhatsApp</a>{" "}
        para recebê-lo antes de iniciar a instalação.
      </>
    ),
  },
  {
    icon: PlayCircle,
    title: "2. Siga o Assistente de Configuração",
    description: "Abra o aplicativo Starlink no telemóvel e siga o Assistente de Configuração, passo a passo, para concluir a instalação.",
  },
  {
    icon: Wifi,
    title: "3. Conecte-se à rede Starlink",
    description: "Coloque a antena num local com uma vista desobstruída do céu, ligue-a à tomada e conecte o telemóvel à rede Wi-Fi STARLINK.",
  },
  {
    icon: CheckCircle2,
    title: "4. Conclua no aplicativo",
    description: "Siga as instruções do aplicativo para criar a sua rede, definir uma palavra-passe e começar a navegar. A sua Internet está pronta!",
  },
];

function ComoInstalarPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <StarlinkHeader />

      <main className="flex-1 pt-28 md:pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] text-neutral-400 uppercase mb-4">
               Centro de ajuda
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight">
              Como instalar
            </h1>
            <p className="mt-5 text-neutral-300 max-w-2xl mx-auto text-base md:text-lg">
               Instalação completa através do telemóvel. Siga os passos abaixo para
              aprender a instalar e ativar a sua Starlink em poucos minutos.
            </p>
            <div className="mt-6 inline-block border border-amber-500/40 bg-amber-500/10 text-amber-200 text-sm rounded-md px-4 py-3 max-w-xl">
               Importante: o aplicativo Starlink é disponibilizado{" "}
              <strong className="font-semibold">exclusivamente através do WhatsApp</strong>.{" "}
               <a href="https://wa.me/5511999884095" target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-100">fale connosco pelo WhatsApp</a>{" "}
               e peça o aplicativo antes de iniciar a instalação.
            </div>
          </div>

          <section className="mt-16">
            <h2 className="text-2xl md:text-3xl font-light text-center mb-10">
               Passos da instalação
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="border border-neutral-800 rounded-md p-6 bg-neutral-900/40 hover:bg-neutral-900/70 transition"
                >
                  <step.icon className="w-7 h-7 text-white mb-4" strokeWidth={1.5} />
                  <h3 className="text-lg font-medium mb-2">{step.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 border-t border-neutral-800 pt-10 text-center">
            <h2 className="text-xl md:text-2xl font-light mb-3">
              Precisa de mais ajuda?
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl mx-auto">
               Se tiver dúvidas durante a instalação, aceda ao Centro de ajuda ou{" "}
               <a href="https://wa.me/5511999884095" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">fale connosco pelo WhatsApp</a>.
            </p>
          </section>
        </div>
      </main>

      <StarlinkFooter />
    </div>
  );
}
