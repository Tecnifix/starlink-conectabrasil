import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";
import thumbWhatIsStarlink from "@/assets/videos/thumb-what-is-starlink.webp";
import thumbObstructions from "@/assets/videos/thumb-obstructions.webp";
import thumbMiniQuickStart from "@/assets/videos/thumb-mini-quick-start.webp";
import thumbPerformanceInstall from "@/assets/videos/thumb-performance-install.webp";
import thumbStandardQuickStart from "@/assets/videos/thumb-standard-quick-start.webp";
import thumbStandardInstall from "@/assets/videos/thumb-standard-install.webp";
import thumbStandardActuatedInstall from "@/assets/videos/thumb-standard-actuated-install.webp";
import thumbWallMount from "@/assets/videos/thumb-wall-mount.webp";
import thumbPivotMount from "@/assets/videos/thumb-pivot-mount.webp";
import thumbPipeAdapter from "@/assets/videos/thumb-pipe-adapter.webp";
import thumbAlinhamento from "@/assets/videos/thumb-alinhamento.webp";
import thumbReinicializar from "@/assets/videos/thumb-reinicializar.webp";
import thumbRestauracao from "@/assets/videos/thumb-restauracao.webp";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "Guias em vídeo | Starlink" },
      {
        name: "description",
        content:
          "Assista aos vídeos para saber mais sobre a sua Starlink. Instalação, obstruções, suporte e mais.",
      },
      { property: "og:title", content: "Guias em vídeo | Starlink" },
      {
        property: "og:description",
        content: "Assista aos vídeos para saber mais sobre a sua Starlink.",
      },
    ],
  }),
  component: VideosPage,
});

type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: string | null;
  src: string | null;
};

// Placeholders — substituir thumbnails e vídeos no próximo prompt
const videos: Video[] = [
  {
    id: "o-que-e",
    title: "O QUE É A STARLINK?",
    description:
      "Internet de alta velocidade, disponível em quase qualquer lugar do mundo.",
    thumbnail: thumbWhatIsStarlink,
    src: null,
  },
  {
    id: "obstrucoes",
    title: "OBSTRUÇÕES",
    description: "Posicione a Starlink onde ela tenha uma visão desobstruída do céu.",
    thumbnail: thumbObstructions,
    src: null,
  },
  {
    id: "mini-inicio",
    title: "MINI - GUIA DE INÍCIO RÁPIDO",
    description: "Conecte-se em poucos minutos.",
    thumbnail: thumbMiniQuickStart,
    src: null,
  },
  {
    id: "instalacao-permanente-standard",
    title: "INSTALAÇÃO PERMANENTE PARA STANDARD...",
    description: "Saiba como instalar a Starlink para ter a melhor experiência possível.",
    thumbnail: thumbPerformanceInstall,
    src: null,
  },
  {
    id: "inicio-rapido-standard",
    title: "INICIALIZAÇÃO RÁPIDA PARA STANDARD 4 X",
    description: "É fácil se conectar em poucos minutos.",
    thumbnail: thumbStandardQuickStart,
    src: null,
  },
  {
    id: "instalacao-permanente-standard-4x",
    title: "INSTALAÇÃO PERMANENTE PARA STANDARD 4 X",
    description: "Saiba como instalar a Starlink para ter o melhor desempenho possível.",
    thumbnail: thumbStandardInstall,
    src: null,
  },
  {
    id: "instalacao-terminal-padrao",
    title: "INSTALAÇÃO PERMANENTE DO TERMINAL PADRÃO...",
    description: "Saiba como instalar a Starlink para ter o melhor desempenho possível.",
    thumbnail: thumbStandardActuatedInstall,
    src: null,
  },
  {
    id: "suporte-parede-standard",
    title: "SUPORTE DE PAREDE PARA STANDARD 4 X",
    description: "Indicado para instalação na lateral da casa.",
    thumbnail: thumbWallMount,
    src: null,
  },
  {
    id: "suporte-articulado-standard",
    title: "SUPORTE ARTICULADO PARA STANDARD 4 X",
    description: "Indicado para instalação diretamente em um telhado inclinado.",
    thumbnail: thumbPivotMount,
    src: null,
  },
  {
    id: "adaptador-tubo-standard",
    title: "ADAPTADOR DE TUBO PARA ANTENA STANDARD 4 X",
    description: "Indicado para instalação em uma haste existente.",
    thumbnail: thumbPipeAdapter,
    src: null,
  },
  {
    id: "alinhamento",
    title: "ALINHAMENTO",
    description: "Posicione a Starlink para ter o melhor desempenho possível.",
    thumbnail: thumbAlinhamento,
    src: null,
  },
  {
    id: "reinicializar",
    title: "REINICIALIZAR",
    description: "Como reinicializar a Starlink e o roteador.",
    thumbnail: thumbReinicializar,
    src: null,
  },
  {
    id: "restauracao-fabrica",
    title: "RESTAURAÇÃO PARA AS CONFIGURAÇÕES DE FÁBRICA",
    description: "Como restaurar o roteador Starlink para as configurações de fábrica.",
    thumbnail: thumbRestauracao,
    src: null,
  },
];

function VideosPage() {
  const [activeId, setActiveId] = useState(videos[0].id);
  const active = videos.find((v) => v.id === activeId) ?? videos[0];

  return (
    <div className="min-h-screen bg-black text-white">
      <StarlinkHeader />

      <section className="pt-32 md:pt-36 pb-10 px-6 md:px-10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-medium tracking-tight">
            GUIAS EM VÍDEO
          </h1>
          <p className="text-white/70 mt-4 text-sm md:text-base">
            Veja os vídeos para saber mais sobre a sua Starlink. Aceda ao{" "}
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium underline"
            >
              suporte
            </a>{" "}
            para saber mais.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-16">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-[1fr_360px]">
          {/* Player */}
          <div>
            <div className="relative aspect-video w-full bg-neutral-900 rounded-md overflow-hidden">
              {active.src ? (
                <video
                  key={active.id}
                  src={active.src}
                  poster={active.thumbnail ?? undefined}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : active.thumbnail ? (
                <img
                  src={active.thumbnail}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/40 text-sm">
                  Vídeo em breve
                </div>
              )}
            </div>

            <div className="mt-8">
              <h2 className="text-2xl md:text-3xl font-medium">{active.title}</h2>
              <p className="text-white/70 mt-3 text-sm md:text-base">
                {active.description}
              </p>
            </div>
          </div>

          {/* Lista de vídeos */}
          <div className="md:max-h-[560px] md:overflow-y-auto md:pr-2 border-t md:border-t-0 md:border-l border-white/10 md:pl-6 pt-6 md:pt-0">
            <ul className="space-y-4">
              {videos.map((v) => {
                const isActive = v.id === activeId;
                return (
                  <li key={v.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(v.id)}
                      className={`group w-full flex gap-3 text-left transition ${
                        isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="relative w-28 shrink-0 aspect-video bg-neutral-800 rounded overflow-hidden">
                        {v.thumbnail ? (
                          <img src={v.thumbnail} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-900" />
                        )}
                        {isActive && (
                          <div className="absolute inset-0 ring-2 ring-white rounded" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold leading-tight tracking-wide">
                          {v.title}
                        </p>
                        <p className="text-white/60 text-xs mt-1 leading-snug line-clamp-2">
                          {v.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <Link
            to="/precos"
            className="inline-block text-xl md:text-2xl font-medium tracking-widest hover:text-white/80 transition"
          >
            PEDIR AGORA AQUI
          </Link>
        </div>
      </section>

      <StarlinkFooter />
    </div>
  );
}
