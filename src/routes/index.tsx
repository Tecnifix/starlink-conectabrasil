import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Zap, Smartphone, Rocket, Calendar } from "lucide-react";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";
import heroImg from "@/assets/v4-night-sky.webp";
import heroImgMobile from "@/assets/v4-night-sky-mobile.webp";
import robustnessImg from "@/assets/v4-lightning.webp";
import mobilityImg from "@/assets/mobility-ice.webp";
import globalImg from "@/assets/global-greenroof.webp";
import setupImg from "@/assets/setup-yard.webp";
import featCabin from "@/assets/feat-cabin-lights.webp";
import featHiker from "@/assets/feat-hiker.webp";
import featDuskHouse from "@/assets/feat-dusk-house.webp";
import featRock from "@/assets/feat-rock.webp";
import illustration07 from "@/assets/illustration-07.webp";
import illustration10 from "@/assets/illustration-10.webp";
import chipImg from "@/assets/chip-starlink.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Starlink | Internet de Alta Velocidade em Qualquer Lugar" },
      {
        name: "description",
        content:
          "Internet rápida e acessível via satélite. Conectividade estável e de alta velocidade para residências, viagens e negócios.",
      },
      { property: "og:title", content: "Starlink | Internet de Alta Velocidade em Qualquer Lugar" },
      {
        property: "og:description",
        content: "Internet rápida e acessível via satélite. Conectividade estável e de alta velocidade para residências, viagens e negócios.",
      },
    ],
  }),
  component: Index,
});

const chipCheckoutSearch = { plan: "Chip Starlink — Internet Ilimitada", price: "37,00" };

function ChipHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,_oklch(0.35_0.08_250)_0%,_transparent_55%)] opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,_oklch(0.25_0.05_240)_0%,_transparent_50%)] opacity-30" />

      <StarlinkHeader />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-36 md:pt-44 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <p className="inline-block text-xs tracking-[0.3em] uppercase text-white/70 border border-white/20 rounded-full px-4 py-1.5">
            Novo · Chip para celular
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight mt-6">
            CHIP STARLINK — INTERNET ILIMITADA NO SEU CELULAR
          </h1>
          <p className="text-white/80 mt-6 text-base md:text-lg max-w-xl mx-auto md:mx-0">
            Uma nova experiência de conectividade para o seu dia a dia. Internet ilimitada, velocidade de até 500 Mega e um plano de apenas R$ 37,00 por mês.
          </p>

          <div className="mt-8">
            <p className="text-white/60 text-xs tracking-widest uppercase">Mensalidade</p>
            <p className="text-white text-6xl md:text-7xl font-medium mt-1">
              R$ 37,00<span className="text-2xl md:text-3xl text-white/70">/mês</span>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2 text-xs md:text-sm">
            <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white">Internet ilimitada</span>
            <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white">Até 500 Mega</span>
            <span className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white">Ativação imediata</span>
          </div>

          <p className="mt-6 text-sm md:text-base font-semibold tracking-wide text-white">
            COMECE A USAR AGORA E PAGUE A PRIMEIRA MENSALIDADE SOMENTE DAQUI A 30 DIAS!
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-3">
            <Link
              to="/checkout"
              search={chipCheckoutSearch}
              className="px-8 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-wide hover:bg-white/90 transition text-center"
            >
              QUERO MEU CHIP
            </Link>
            <a
              href="#planos"
              className="px-8 py-3.5 text-white border border-white/40 rounded-full font-medium text-sm hover:bg-white/10 transition text-center"
            >
              CONHECER O PLANO
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-[radial-gradient(circle,_oklch(0.6_0.15_240)_0%,_transparent_70%)] opacity-25 blur-2xl" />
          <img
            src={chipImg}
            alt="Cartão chip Starlink"
            className="relative w-full max-w-md drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)] animate-[float_6s_ease-in-out_infinite]"
          />
        </div>
      </div>

      <style>{`@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }`}</style>
    </section>
  );
}

function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-neutral-900">
      <img src={heroImgMobile} alt="" className="absolute inset-0 w-full h-full object-cover md:hidden" />
      <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover hidden md:block" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

      <div className="relative z-10 h-full flex items-end pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-2xl">
          <h1 className="text-white text-4xl md:text-6xl font-medium leading-[1.05] tracking-tight">
           Internet Starlink em qualquer lugar
          </h1>
          <p className="text-white/90 mt-6 text-base md:text-lg max-w-md">
             Planos a partir de R$ 67,90, com instalação gratuita e primeiro pagamento em até 4 meses.
          </p>
          <div className="mt-8">
            <p className="text-white/60 text-xs tracking-widest uppercase">A partir de</p>
            <p className="text-white text-5xl md:text-6xl font-medium mt-1">
              R$ 67,90<span className="text-2xl md:text-3xl text-white/70">/mês</span>
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#planos" className="px-6 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition">
              Começar
            </a>
            <Link to="/precos" className="px-6 py-2.5 text-white border border-white/40 rounded-full font-medium text-sm hover:bg-white/10 transition">
              Ver os preços
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Plans() {
  const [tab, setTab] = useState<"casa" | "lugar">("casa");

  const planosCasa = [
    {
      name: "Residencial 500+ Mbps",
       desc: "Serviço de internet residencial estável e acessível. Dados ilimitados, instalação gratuita e primeiro pagamento em até 4 meses.",
      price: "67,90",
    },
    {
      name: "Residencial Max 600+ Mbps",
      desc: "O nosso serviço de Internet residencial com melhor desempenho e prioridade máxima na rede. Dados ilimitados, Kit Mini gratuito e primeiro pagamento em até 4 meses.",
      price: "189",
    },
    {
      name: "Residencial Família 700+ Mbps",
      desc: "Inclui dois planos do serviço Residencial com melhor desempenho. Até 700+ Mbps, 15% de desconto e Kit Mini gratuito para um familiar ou segunda propriedade.",
      price: "249",
    },
  ];

  const planosLugar = [
    {
      name: "Viagem - 50 GB",
      desc: "Até 300+ Mbps com 50 GB de dados móveis de alta velocidade. Ideal para viagens curtas, acampamentos e passeios ocasionais. Funciona em mais de 150 países.",
      price: "89,90",
    },
    {
      name: "Viagem - 100 GB",
       desc: "Até 300+ Mbps com 100 GB de dados móveis. Ligação estável para viagens frequentes, autocaravanas e para quem trabalha a partir de qualquer lugar.",
      price: "219",
    },
    {
      name: "Viagem - Ilimitado",
      desc: "Até 300+ Mbps com dados ilimitados de alta velocidade. Nossa melhor opção para quem leva um estilo de vida nômade. Uso em movimento disponível.",
      price: "329",
    },
  ];

  const planos = tab === "casa" ? planosCasa : planosLugar;

  return (
    <section id="planos" className="relative bg-black py-24 px-6 md:px-10 overflow-hidden">
      <img src={illustration10} alt="" className="pointer-events-none select-none absolute -top-32 -right-32 w-[480px] opacity-20" />
      <img src={illustration07} alt="" className="pointer-events-none select-none absolute -bottom-32 -left-32 w-[420px] opacity-15" />
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_oklch(0.3_0_0)_0%,_transparent_60%)]" />
      <div className="relative max-w-6xl mx-auto">
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_oklch(0.4_0.1_250)_0%,_transparent_55%)] opacity-30 pointer-events-none" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-white/60">Destaque</p>
              <h3 className="text-white text-2xl md:text-3xl font-medium mt-2">CHIP STARLINK — INTERNET ILIMITADA</h3>
              <div className="mt-4 flex flex-wrap gap-2 text-xs md:text-sm">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white"><Zap className="w-3.5 h-3.5" /> Até 500 Mega</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white"><Smartphone className="w-3.5 h-3.5" /> Chip para celular</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white"><Rocket className="w-3.5 h-3.5" /> Ativação imediata</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white"><Calendar className="w-3.5 h-3.5" /> Primeiro pagamento em 30 dias</span>
              </div>
              <div className="mt-6 flex items-end gap-2">
                <p className="text-white text-5xl font-medium">R$ 37,00</p>
                <p className="text-white/60 text-lg mb-1">/mês</p>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/checkout"
                  search={chipCheckoutSearch}
                  className="px-8 py-3 bg-white text-black rounded-full font-semibold text-sm tracking-wide hover:bg-white/90 transition text-center"
                >
                  CONTRATAR AGORA
                </Link>
                <a
                  href="https://wa.me/5527928369772"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 border border-white/30 text-white rounded-full font-medium text-sm hover:bg-white/10 transition text-center"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
            <img
              src={chipImg}
              alt="Cartão chip Starlink"
              loading="lazy"
              className="w-56 md:w-72 mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white/5 rounded-full p-1 border border-white/10">
            <button
              onClick={() => setTab("casa")}
              className={`px-6 py-2 rounded-full text-sm transition ${
                tab === "casa" ? "bg-white text-black" : "text-white"
              }`}
            >
              Em casa
            </button>
            <button
              onClick={() => setTab("lugar")}
              className={`px-6 py-2 rounded-full text-sm transition ${
                tab === "lugar" ? "bg-white text-black" : "text-white"
              }`}
            >
              Em qualquer lugar
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {planos.map((p) => (
            <div
              key={p.name}
              className="bg-neutral-900/80 border border-white/10 rounded-2xl p-7 flex flex-col"
            >
              <h3 className="text-white text-xl font-medium">{p.name}</h3>
              <p className="text-white/60 text-sm mt-4 flex-1 leading-relaxed">{p.desc}</p>
              <div className="mt-8">
                <p className="text-white/50 text-xs tracking-widest uppercase">A partir de</p>
                <p className="text-white text-4xl font-medium mt-1">
                  R$ {p.price}<span className="text-xl text-white/70">/mês</span>
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  to="/checkout"
                  className="w-full text-center px-5 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition"
                >
                  Contratar agora
                </Link>
                <a
                  href="https://wa.me/5527928369772"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center px-5 py-2.5 border border-white/30 text-white rounded-full font-medium text-sm hover:bg-white/10 transition"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/40 text-xs mt-10 max-w-3xl mx-auto">
          As velocidades indicadas são as máximas disponíveis. Elas não são garantidas e podem diminuir em períodos de congestionamento.
        </p>
      </div>
    </section>
  );
}

function Robustness() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-neutral-900">
      <img src={robustnessImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 h-full flex items-center px-6 md:px-10">
        <div className="max-w-xl">
          <h2 className="text-white text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            Robustez e<br />confiabilidade
          </h2>
          <p className="text-white/80 mt-6 text-base md:text-lg leading-relaxed">
            Internet de alta velocidade com mais de 99,9% de disponibilidade média e ligação estável em todo o mundo. Concebida para funcionar nas condições mais extremas do planeta, a Starlink consegue derreter neve e resistir a granizo, chuva intensa e ventos fortes.
          </p>
          <Link to="/precos" className="inline-block mt-8 px-6 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition">
            Saiba mais
          </Link>
        </div>
      </div>
    </section>
  );
}

function Mobility() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-slate-900">
      <img src={mobilityImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
      <div className="relative z-10 h-full flex items-center px-6 md:px-10">
        <div className="max-w-xl">
          <h2 className="text-white text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            Internet para usar na estrada, no destino e durante os deslocamentos diários
          </h2>
          <p className="text-white/80 mt-6 text-base md:text-lg leading-relaxed">
            Internet de alta velocidade que o acompanha, mesmo em áreas sem cobertura. Utilização em movimento disponível em regiões selecionadas.
          </p>
          <Link to="/precos" className="inline-block mt-8 px-6 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition">
            Saiba mais
          </Link>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      img: featCabin,
      title: "Internet residencial em áreas rurais e remotas.",
      desc: "A Starlink Residencial oferece uma ligação estável e de alta velocidade, mesmo nas áreas mais remotas e fora do alcance da rede móvel.",
    },
    {
      img: featHiker,
      title: "Conecte-se em qualquer lugar.",
       desc: "Use a Starlink Viagem fora de casa, em autocaravanas, campismo, embarcações e muito mais. Navegue, veja conteúdos em streaming e mantenha a ligação sem se preocupar com zonas sem cobertura ou Internet lenta.",
    },
    {
      img: featDuskHouse,
      title: "Velocidades de até 400+ Mbps.",
      desc: "Tenha a liberdade de fazer streaming em 4K em vários dispositivos ao mesmo tempo, trabalhar remotamente sem limitações, jogar on-line, navegar nas redes sociais e muito mais.",
    },
    {
      img: featRock,
      title: "Conectividade em condições extremas.",
      desc: "A Starlink foi desenvolvida para resistir aos ambientes mais desafiadores, mantendo a conexão estável onde outras falham.",
    },
  ];

  return (
    <section className="relative bg-black py-24 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_oklch(0.35_0_0)_0%,_transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto">
        <h2 className="text-white text-4xl md:text-5xl font-medium text-center tracking-tight mb-16">
             Internet de alta velocidade que funciona para si
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg mb-5 bg-neutral-900">
                <img src={item.img} alt="" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white text-base font-semibold mb-2">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-10">
          <button className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Global() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-stone-900">
      <img src={globalImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 h-full flex items-center justify-center px-6 md:px-10">
        <div className="max-w-xl text-center">
          <h2 className="text-white text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            Disponível<br />globalmente
          </h2>
          <p className="text-white/80 mt-6 text-base md:text-lg leading-relaxed">
            Oferecemos conectividade estável em mais de 160 países, territórios e outros mercados ao redor do mundo.
          </p>
          <button className="mt-8 px-6 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition">
            Veja a disponibilidade
          </button>
        </div>
      </div>
    </section>
  );
}

function Setup() {
  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-stone-900">
      <img src={setupImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 h-full flex items-center px-6 md:px-10">
        <div className="max-w-xl">
          <h2 className="text-white text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight">
            Conecte os cabos.<br />Aponte para o céu.
          </h2>
          <p className="text-white/80 mt-6 text-base md:text-lg leading-relaxed max-w-md">
             A Starlink foi concebida para poder ser instalada por si e inclui tudo o que é necessário para estabelecer ligação em poucos minutos.
          </p>
          <button className="mt-8 px-6 py-2.5 bg-white text-black rounded-full font-medium text-sm hover:bg-white/90 transition">
             Baixar o aplicativo
          </button>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-black text-white">
      <ChipHero />
      <Hero />
      <Plans />
      <Robustness />
      <Mobility />
      <Features />
      <Global />
      <Setup />
      <StarlinkFooter />
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-black/90 backdrop-blur-sm border-t border-white/10">
        <Link
          to="/checkout"
          search={chipCheckoutSearch}
          className="block w-full text-center px-6 py-3.5 bg-white text-black rounded-full font-semibold text-sm tracking-wide"
        >
          CONTRATAR POR R$ 37/MÊS
        </Link>
      </div>
    </main>
  );
}
