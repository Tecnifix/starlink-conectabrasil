import { createFileRoute, Link } from "@tanstack/react-router";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";
import heroTravel from "@/assets/mobility-ice.webp";
import boatImg from "@/assets/biz-maritime.webp";
import vehicleImg from "@/assets/mobility-ice.webp";
import remoteImg from "@/assets/feat-rock.webp";
import miniImg from "@/assets/feat-hiker.webp";
import cardRoad from "@/assets/feat-cabin-lights.webp";
import cardCamp from "@/assets/feat-dusk-house.webp";
import cardBoat from "@/assets/biz-maritime.webp";

export const Route = createFileRoute("/viagem")({
  head: () => ({
    meta: [
      { title: "Viagem | Starlink" },
      {
        name: "description",
        content:
          "Internet Starlink para viagens, autocaravanas, embarcações e aventuras. Planos a partir de R$ 89,90/mês com Kit Mini gratuito.",
      },
      { property: "og:title", content: "Viagem | Starlink" },
      {
        property: "og:description",
        content:
          "Leve a Starlink para qualquer lugar. Planos a partir de R$ 89,90/mês com Kit Mini gratuito.",
      },
      { property: "og:url", content: "/viagem" },
    ],
    links: [{ rel: "canonical", href: "/viagem" }],
  }),
  component: ViagemPage,
});

function ViagemPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img
          src={heroTravel}
          alt="Starlink em viagem"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <StarlinkHeader />
        <div className="relative z-10 px-6 md:px-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-light tracking-wide">
            Viaje com a Starlink
          </h1>
          <p className="mt-6 text-sm md:text-base text-white/85 max-w-lg">
            Kit Mini gratuito em regiões selecionadas até 31/07.
          </p>
          <p className="mt-8 text-xs tracking-[0.3em] text-white/70">A PARTIR DE</p>
          <p className="mt-2 text-5xl md:text-6xl font-light">
            R$ 89,90<span className="text-base text-white/60">/mês</span>
          </p>
          <Link
            to="/precos"
            hash="viagem"
            className="mt-8 inline-flex px-10 py-3 bg-white text-black rounded-full text-sm tracking-widest hover:bg-white/90 transition"
          >
            COMEÇAR
          </Link>
        </div>
      </section>

      {/* STARLINK NA ÁGUA */}
      <section className="px-6 md:px-10 py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 items-center">
          <img src={boatImg} alt="Starlink em embarcação" className="w-full aspect-[4/3] object-cover rounded" />
          <div>
            <h2 className="text-3xl md:text-4xl font-light">Starlink na água</h2>
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Mantenha a conexão com internet de alta velocidade na sua embarcação usando qualquer plano Starlink Viagem em águas costeiras e continentais.
            </p>
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Para uso em viagens frequentes ou longas em alto-mar, conheça a Starlink Marítima.
            </p>
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex px-8 py-2 border border-white/40 rounded-full text-xs tracking-widest hover:bg-white/10 transition"
            >
              SAIBA MAIS
            </a>
          </div>
        </div>
      </section>

      {/* MOVIMENTO */}
      <section className="relative min-h-[600px] flex items-center">
        <img src={vehicleImg} alt="Starlink em movimento" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-md text-white">
            <h2 className="text-3xl md:text-4xl font-light">Use a Starlink em movimento</h2>
            <p className="mt-4 text-sm text-white/85">
              O uso em movimento é possível com os planos Viagem em áreas selecionadas.
            </p>
            <a
              href="https://wa.me/5527928369772"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex px-8 py-2 border border-white/60 rounded-full text-xs tracking-widest hover:bg-white/10 transition"
            >
              SAIBA MAIS
            </a>
          </div>
        </div>
      </section>

      {/* REMOTOS */}
      <section className="px-6 md:px-10 py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-light">Trabalhe e divirta-se em destinos remotos</h2>
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              A Starlink liga-se em minutos e fica pronta para guardar quando chegar a hora de seguir para o próximo destino.
            </p>
          </div>
          <img src={remoteImg} alt="Acampamento com Starlink" className="w-full aspect-[4/3] object-cover rounded" />
        </div>
      </section>

      {/* MINI */}
      <section className="relative min-h-[600px] flex items-center border-t border-white/10">
        <img src={miniImg} alt="Starlink Mini" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="max-w-lg text-white">
            <h2 className="text-3xl md:text-4xl font-light">
              Starlink Mini para aceder à Internet em qualquer lugar
            </h2>
            <p className="mt-4 text-sm text-white/85">
              A Starlink Mini é um kit compacto e portátil com roteador integrado que cabe facilmente em uma mochila, projetado para oferecer internet rápida e estável em qualquer lugar.
            </p>
            <p className="mt-4 text-sm text-white/85">
              Pause e retome o serviço a qualquer momento com o Modo de espera, que permite enviar serviço de acordo com suas necessidades individuais de viagem.
            </p>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="px-6 md:px-10 py-20 border-t border-white/10">
        <h2 className="text-center text-2xl md:text-4xl font-medium max-w-4xl mx-auto">
          Internet para usar na estrada, no destino e durante os deslocamentos diários
        </h2>
        <div className="mt-12 max-w-7xl mx-auto grid gap-6 md:grid-cols-3">
          {[
             { img: cardRoad, title: "Viagem", desc: "Leve a sua Internet consigo quando viajar para qualquer um dos mais de 150 países, territórios e outros mercados em todo o mundo." },
            { img: cardCamp, title: "Acampamento", desc: "Acampe nas áreas mais remotas do mundo com internet de alta velocidade." },
            { img: cardBoat, title: "Viagens de barco", desc: "Conecte-se em águas territoriais e continentais, com a opção de cobertura em alto-mar." },
          ].map((c) => (
            <div key={c.title}>
              <img src={c.img} alt={c.title} className="w-full aspect-[4/3] object-cover rounded" />
              <h3 className="mt-4 font-medium">{c.title}</h3>
              <p className="text-sm text-white/70 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PLANS */}
      <section className="px-6 md:px-10 py-20 border-t border-white/10">
        <h2 className="text-center text-2xl md:text-3xl font-medium">Planos flexíveis</h2>
        <p className="text-center text-sm text-white/70 mt-3">
          Planos a partir de R$ 89,90/mês
        </p>
        <div className="mt-12 max-w-5xl mx-auto grid gap-6 md:grid-cols-3">
          {[
            { name: "Viagem - 50 GB", price: "89,90", desc: "Até 300+ Mbps com 50 GB de dados móveis de alta velocidade. Ideal para viagens curtas, acampamentos e passeios ocasionais." },
            { name: "Viagem - 100 GB", price: "219", desc: "Até 300+ Mbps por aproximadamente uma semana de uso comum. Conectividade estável para viagens ocasionais, acampamentos e passeios." },
            { name: "Viagem - Ilimitado", price: "329", desc: "Até 300+ Mbps. Nossa opção de internet com melhor desempenho em qualquer lugar, com dados ilimitados de alta velocidade." },
          ].map((p) => (
            <div key={p.name} className="rounded-lg border border-white/10 bg-white/[0.02] p-8 flex flex-col">
              <h3 className="text-xl font-medium">{p.name}</h3>
              <p className="mt-4 text-sm text-white/70 leading-relaxed">{p.desc}</p>
              <div className="mt-auto pt-8">
                <p className="text-xs tracking-[0.3em] text-white/60">A PARTIR DE</p>
                <p className="mt-2 text-4xl font-light">
                  R$ {p.price}<span className="text-sm text-white/60">/mês</span>
                </p>
                <Link
                  to="/checkout"
                  search={{ address: "", plan: p.name, price: p.price }}
                  className="mt-6 inline-flex w-full justify-center px-6 py-2.5 bg-white text-black rounded-full text-xs tracking-widest hover:bg-white/90 transition"
                >
                  ESCOLHER PLANO
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-white/50 mt-8 max-w-2xl mx-auto">
          As velocidades indicadas são as máximas disponíveis. Elas não são garantidas e podem diminuir em períodos de congestionamento.
        </p>
      </section>

      <div className="text-center pb-16 pt-8">
        <Link to="/" className="text-white/60 hover:text-white text-sm">
          ← Voltar para o início
        </Link>
      </div>

      <StarlinkFooter />
    </div>
  );
}
