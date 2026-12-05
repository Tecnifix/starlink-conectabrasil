import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BR_CITIES } from "@/lib/cities";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";
import heroRoof from "@/assets/hero-roof.webp";
import featCabin from "@/assets/feat-cabin-lights.webp";
import featDusk from "@/assets/feat-dusk-house.webp";
import featRock from "@/assets/feat-rock.webp";
import featHiker from "@/assets/feat-hiker.webp";
import setupYard from "@/assets/setup-yard.webp";
import miniNight from "@/assets/v4-night-sky.webp";

export const Route = createFileRoute("/residencial")({
  head: () => ({
    meta: [
      { title: "Residencial | Starlink" },
      {
        name: "description",
        content:
          "Internet residencial rápida e estável via satélite Starlink. Planos a partir de R$ 67,90/mês.",
      },
    ],
  }),
  component: ResidencialPage,
});

type Plan = {
  name: string;
  title: string;
  price: string;
  desc: string;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "RESIDENCIAL",
    title: "START 500+ Mbps",
    price: "67,90",
    desc: "Serviço de internet residencial estável e acessível. Dados ilimitados, instalação gratuita, equipamento incluído e primeiro pagamento em até 4 meses.",
    features: [
      "Dados ilimitados",
      "Wi-Fi com bom desempenho",
      "Instalação gratuita · Equipamento incluído",
      "1º pagamento em 4 meses",
    ],
    highlight: true,
  },
  {
    name: "RESIDENCIAL",
    title: "MAX 600+ Mbps",
    price: "189",
    desc: "O nosso serviço de Internet residencial com melhor desempenho e a velocidade mais elevada disponível. Dados ilimitados, Kit Mini gratuito e primeiro pagamento em até 4 meses.",
    features: [
      "Dados ilimitados",
      "Wi-Fi com o melhor desempenho",
      "Kit Mini gratuito para viagens",
      "1º pagamento em 4 meses",
    ],
  },
  {
    name: "RESIDENCIAL",
    title: "FAMÍLIA 700+ Mbps",
    price: "249",
    desc: "Inclui dois planos do serviço Residencial com melhor desempenho. Até 700+ Mbps, 15% de desconto e uma Starlink Mini gratuita para um familiar ou uma segunda propriedade.",
    features: [
      "Dados ilimitados",
      "Wi-Fi em dois locais",
      "Kit Mini gratuito para a família e 15% de desconto nos planos",
      "1º pagamento em 4 meses",
    ],
  },
];

function ResidencialPage() {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  const handleStart = (plan = "Residencial START 500", price = "67,90") => {
    navigate({
      to: "/checkout",
      search: { address, plan, price },
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroRoof}
          alt="Antena Starlink em um telhado"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <StarlinkHeader />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-light tracking-wide">
            INTERNET RESIDENCIAL RÁPIDA<br />E ESTÁVEL
          </h1>
          <p className="mt-6 text-base md:text-lg">
            A partir de <span className="font-medium">R$ 67,90/mês</span>
          </p>
          <p className="text-sm text-white/85">
            Instalação gratuita e equipamento incluído
          </p>
          <p className="text-sm text-white/85">
            Kit Starlink Mini gratuito nos planos Max (R$ 189) e Família (R$ 249)
          </p>

          <p className="mt-8 text-sm">
            Comece abaixo ou ligue para{" "}
            <a href="tel:+5527928369772" className="font-medium underline">
              +55 27 92836-9772
            </a>
          </p>
          <div className="mt-10 max-w-md mx-auto text-left">
            <label className="block text-xs tracking-widest text-white/80 mb-2">
              ENDEREÇO DE USO DO SERVIÇO
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                list="br-cities"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleStart();
                }}
                placeholder="Cidade, estado ou endereço completo"
                className="flex-1 bg-white text-black rounded px-4 py-3 text-sm focus:outline-none"
              />
              <datalist id="br-cities">
                {BR_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              <button
                onClick={() => handleStart()}
                className="px-8 py-3 bg-white text-black rounded-full text-sm tracking-widest hover:bg-white/90 transition"
              >
                COMEÇAR
              </button>
            </div>
            <p className="mt-3 text-xs text-white/60 leading-relaxed">
              Selecione uma cidade da lista ou digite o seu endereço. Também pode
              continuar sem preencher.
            </p>
          </div>

        </div>
      </section>

      {/* PLANS */}
      <section className="px-6 md:px-10 py-20">
        <h2 className="text-center text-2xl md:text-3xl font-medium">
          ASSISTA A FILMES, FAÇA VIDEOCHAMADAS, JOGUE E MUITO MAIS
        </h2>
        <div className="mt-12 max-w-7xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name + p.title}
              className={`relative rounded-lg border p-8 flex flex-col ${
                p.highlight
                  ? "border-red-500/60 bg-gradient-to-b from-red-500/10 to-transparent"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                  Mais popular
                </span>
              )}
              <div className="text-center">
                <p className="text-sm tracking-widest text-white/70">{p.name}</p>
                <p className="text-2xl font-medium mt-1">{p.title}</p>
              </div>
              <p className="mt-6 text-sm text-white/70 text-center leading-relaxed">
                {p.desc}
              </p>
              <div className="mt-auto pt-10 text-center">
                <p className="text-4xl font-light">
                  R$ {p.price}
                  <span className="text-sm text-white/60">/MÊS</span>
                </p>
                <ul className="mt-6 space-y-1.5 text-xs text-white/75">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <button
                  onClick={() => handleStart(`${p.name} ${p.title}`, p.price)}
                  className={`mt-6 w-full py-2.5 rounded-full text-xs tracking-widest transition ${
                    p.highlight
                      ? "bg-red-600 hover:bg-red-500 text-white"
                      : "bg-white text-black hover:bg-white/90"
                  }`}
                >
                  ESCOLHER PLANO
                </button>
              </div>
            </div>
          ))}
        </div>


        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70">
          {[
            "Configuração tipo plugar e usar",
            "Disponibilidade superior a 99,9%",
            "Resistente a intempéries",
            "Dados ilimitados",
            "30 dias de teste",
          ].map((t) => (
            <span key={t}>✓ {t}</span>
          ))}
        </div>

        <p className="text-center text-sm text-white/80 mt-8">
          Comece abaixo para consultar os planos e velocidades disponíveis na sua área
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Link
            to="/precos"
            className="px-6 py-2 border border-white/40 rounded-full text-xs tracking-widest hover:bg-white/10 transition"
          >
            EXIBIR TODOS OS PLANOS
          </Link>
          <a
            href="https://wa.me/5527928369772"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-white text-black rounded-full text-xs tracking-widest hover:bg-white/90 transition"
          >
            COMEÇAR
          </a>
        </div>
      </section>

      {/* CAROUSEL-LIKE GRID */}
      <section className="px-6 md:px-10 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
          {[
            { img: featCabin, title: "STREAMING SEM INTERRUPÇÕES", desc: "Aproveite a alta velocidade para ver filmes e eventos em direto, em alta definição e 4K, nas suas plataformas de streaming." },
            { img: featDusk, title: "TRABALHO REMOTO", desc: "Trabalhe em casa com a internet de alta velocidade da Starlink e faça regularmente chamadas com áudio e vídeo de alta qualidade e sem interrupções nas conversas." },
            { img: featRock, title: "JOGOS ON-LINE COM BAIXA LATÊNCIA", desc: "Jogue em casa ou em qualquer lugar com conexão estável e ágil." },
          ].map((c) => (
            <div key={c.title}>
              <img src={c.img} alt={c.title} className="w-full aspect-[4/3] object-cover rounded" />
              <h3 className="mt-4 font-medium">{c.title}</h3>
              <p className="text-sm text-white/70 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUBNAV */}
      <section className="bg-black border-y border-white/10 px-6 md:px-10 py-5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <p className="font-medium tracking-widest">RESIDENCIAL</p>
          <div className="flex items-center gap-6 text-xs tracking-widest">
            <a href="#planos" className="hover:opacity-70">PLANOS</a>
            <a href="#specs" className="hover:opacity-70">ESPECIFICAÇÕES</a>
            <a href="#faq" className="hover:opacity-70">PERGUNTAS FREQUENTES</a>
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 border border-white/40 rounded-full hover:bg-white/10 transition"
            >
              COMEÇAR
            </a>
          </div>
        </div>
      </section>

      {/* KIT MINI */}
      <section className="relative min-h-[500px] flex items-center">
        <img src={featHiker} alt="Kit Mini" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-md ml-auto text-white">
            <h2 className="text-3xl md:text-4xl font-light">KIT MINI GRÁTIS PARA VIAGENS</h2>
            <p className="mt-4 text-sm text-white/85">
              Com o Residencial Max, tem direito a uma Starlink Mini gratuita com planos flexíveis e desconto para viagens, campismo, embarcações, caravanas e muito mais, em mais de 150 mercados.
            </p>
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex px-8 py-2 border border-white/60 rounded-full text-xs tracking-widest hover:bg-white/10 transition"
            >
              COMEÇAR
            </a>
          </div>
        </div>
      </section>

      {/* FAMILIAR */}
      <section className="relative min-h-[500px] flex items-center">
        <img src={setupYard} alt="Plano familiar" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-md text-white">
            <h2 className="text-3xl md:text-4xl font-light">PLANO FAMILIAR COM DESCONTO</h2>
            <p className="mt-4 text-sm text-white/85">
              Receba uma Starlink Mini gratuita para um membro da sua família ou uma segunda propriedade e obtenha 15% de desconto em dois planos Residenciais.
            </p>
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex px-8 py-2 border border-white/60 rounded-full text-xs tracking-widest hover:bg-white/10 transition"
            >
              COMEÇAR
            </a>
          </div>
        </div>
      </section>

      {/* STARLINK MINI */}
      <section className="relative min-h-[600px] flex items-center">
        <img src={miniNight} alt="Starlink Mini" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-md ml-auto text-white">
            <h2 className="text-3xl md:text-4xl font-light">STARLINK MINI</h2>
            <p className="mt-4 text-sm text-white/85">
              A Starlink Mini é um kit compacto e portátil que cabe facilmente em uma mochila, projetado para fornecer internet de alta velocidade e baixa latência em qualquer lugar.
            </p>
            <p className="mt-4 text-sm text-white/85">
              Inclui um router Wi-Fi integrado, consumo de energia reduzido, alimentação por corrente contínua (CC) e <strong>velocidades de transferência superiores a 200 Mbps.</strong>
            </p>
            <a
              href="https://wa.me/5527928369772"
              className="mt-6 inline-flex items-center gap-2 text-xs tracking-widest hover:opacity-70"
            >
              VER ESPECIFICAÇÕES ›
            </a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 md:px-10 py-20">
        <p className="text-sm tracking-widest text-white/70">O QUE DIZEM NOSSOS CLIENTES</p>
        <div className="mt-10 max-w-7xl mx-auto grid gap-10 md:grid-cols-3">
          {[
            { title: "BAIXA LATÊNCIA", quote: "É um cenário totalmente diferente. Antes da Starlink, precisávamos economizar os dados e não podíamos usar serviços de streaming. Agora, baixamos arquivos, deixamos a Pandora tocando, fazemos ligações pelo Zoom e tudo isso sem latência alguma.", author: "— William D. do Colorado, EUA" },
            { title: "UM DIVISOR DE ÁGUAS", quote: "Está em outro patamar! Sem promessas exageradas nem desempenho insatisfatório como com o provedor anterior. É só conectar os cabos e apontar a antena para o céu! Em menos de 5 minutos, nós, que antes éramos esquecidos, passamos a ter a conexão de internet mais rápida da região.", author: "— Aaron W., do sul da Inglaterra" },
            { title: "RAPIDEZ IMPRESSIONANTE", quote: "Milhões não têm acesso à internet, mas tenho a alegria de dizer que já não fazemos mais parte desse grupo. Com uma rapidez impressionante e conexão em questão de minutos, a Starlink encerra uma busca de seis anos.", author: "— Neil V., de Nova Gales do Sul, Austrália" },
          ].map((t) => (
            <div key={t.title}>
              <h3 className="font-medium tracking-wider">{t.title}</h3>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">"{t.quote}"</p>
              <p className="mt-4 text-sm text-white/60">{t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 30 DIAS */}
      <section className="px-6 md:px-10 py-20 text-center border-t border-white/10">
        <h2 className="text-3xl md:text-4xl font-light">30 DIAS DE TESTE</h2>
        <p className="mt-4 text-sm text-white/80 max-w-xl mx-auto">
          Experimente a Starlink por 30 dias e, se o serviço não for satisfatório, receba reembolso total.
        </p>
        <a
          href="https://wa.me/5527928369772"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex px-10 py-3 bg-white text-black rounded-full text-sm tracking-widest hover:bg-white/90 transition"
        >
          COMEÇAR
        </a>
      </section>

      {/* EMAIL */}
      <section className="px-6 md:px-10 py-20 text-center border-t border-white/10">
        <h2 className="text-2xl md:text-3xl font-medium">RECEBA NOVIDADES DA STARLINK POR E-MAIL</h2>
        <p className="mt-3 text-sm text-white/70">Registe-se abaixo</p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 max-w-lg mx-auto flex gap-2"
        >
          <input
            type="email"
            placeholder="E-mail"
            className="flex-1 bg-white/5 border border-white/15 rounded px-4 py-3 text-sm focus:outline-none focus:border-white/40"
          />
          <button className="px-6 py-3 bg-white/10 border border-white/20 rounded text-xs tracking-widest hover:bg-white/20 transition">
            REGISTAR-SE
          </button>
        </form>
        <p className="mt-4 text-xs text-white/50">
          Ao clicar em "Registar-se", concorda com a nossa Política de Privacidade
        </p>
      </section>

      <StarlinkFooter />
    </div>
  );
}
