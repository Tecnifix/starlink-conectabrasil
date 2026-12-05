import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { StarlinkHeader } from "@/components/StarlinkHeader";
// using Link for COMEÇAR
import { StarlinkFooter } from "@/components/StarlinkFooter";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title: "Planos | Starlink" },
      {
        name: "description",
        content:
          "Planos Starlink a partir de R$ 67,90/mês. Instalação gratuita, equipamento incluído e primeiro pagamento em até 4 meses.",
      },
      { property: "og:title", content: "Planos Starlink" },
      {
        property: "og:description",
        content:
          "Planos a partir de R$ 67,90/mês. Instalação gratuita, equipamento incluído e primeiro pagamento em até 4 meses.",
      },
    ],
  }),
  component: PrecosPage,
});

type PlanRow = { name: string; price: string; suffix?: string };

const residencial: PlanRow[] = [
  { name: "RESIDENCIAL - START 500+ Mbps", price: "67,90" },
  { name: "RESIDENCIAL - MAX 600+ Mbps", price: "189" },
  { name: "RESIDENCIAL - FAMÍLIA 700+ Mbps", price: "249" },
];

const viagem: PlanRow[] = [
  { name: "Viagem - 50 GB", price: "89,90" },
  { name: "Viagem - 100 GB", price: "219" },
  { name: "VIAGEM - ILIMITADO", price: "329" },
];

function PlanCard({
  title,
  subtitle,
  features,
  plans,
  footer,
}: {
  title: string;
  subtitle: string;
  features: string[];
  plans: PlanRow[];
  footer?: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-8 md:p-10 flex flex-col">
      <h2 className="text-2xl md:text-3xl font-medium tracking-wider text-center">{title}</h2>
      <p className="text-center text-white/70 text-sm mt-3 max-w-md mx-auto leading-relaxed">
        {subtitle}
      </p>

      <p className="text-center text-white/60 text-xs tracking-[0.3em] uppercase mt-10">
        Principais Recursos
      </p>
      <ul className="mt-5 space-y-2.5 text-center">
        {features.map((f) => (
          <li key={f} className="text-sm text-white/85">
            {f}
          </li>
        ))}
      </ul>

      <p className="text-center text-white/60 text-xs tracking-[0.3em] uppercase mt-10">
        Planos Mensais
      </p>
      <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {plans.map((p) => (
          <div key={p.name} className="flex items-center justify-between gap-3 py-4">
            <div className="min-w-0">
              <p className="text-xs md:text-sm text-white/80 tracking-wide truncate">{p.name}</p>
              <p className="text-base md:text-lg font-medium mt-0.5">
                R$ {p.price}
                <span className="text-white/50 text-xs">/{p.suffix ?? "mês"}</span>
              </p>
            </div>
            <Link
              to="/checkout"
              search={{ address: "", plan: p.name, price: p.price }}
              className="shrink-0 px-4 py-2 bg-white text-black rounded-full text-[10px] tracking-widest hover:bg-white/90 transition"
            >
              ESCOLHER
            </Link>
          </div>
        ))}
      </div>

      {footer && (
        <p className="text-[11px] leading-relaxed text-white/55 mt-6 text-center">{footer}</p>
      )}
    </div>
  );
}

function PrecosPage() {
  const [tab, setTab] = useState<"pessoal" | "comercial">("pessoal");

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <StarlinkHeader />

      <section className="px-6 md:px-10 pt-16 md:pt-20 pb-6 text-center">
        <h1 className="text-4xl md:text-7xl font-light tracking-[0.15em] md:tracking-[0.2em] text-white/15">
          PLANOS
        </h1>

        {/* Pessoal / Comercial toggle */}
        <div className="mt-8 inline-flex gap-8 text-xs tracking-[0.3em]">
          {(["pessoal", "comercial"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-1 uppercase transition ${
                tab === t ? "text-white border-b border-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      {/* Plans grid */}
      <section className="px-6 md:px-10 pb-20">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2">
          <PlanCard
            title="RESIDENCIAL"
            subtitle="Instalação gratuita, equipamento incluído e primeiro pagamento em até 4 meses."
            features={[
              "Configuração tipo plugar e usar",
              "Disponibilidade superior a 99,9%",
              "Resistente a intempéries",
              "Dados ilimitados",
              "Instalação gratuita",
              "Primeiro pagamento em até 4 meses",
            ]}
            plans={residencial}
            footer="Condições especiais. Sujeito à análise e disponibilidade na sua região."
          />
          <PlanCard
            title="VIAGEM"
            subtitle="Leve a Starlink para qualquer lugar. Kit Mini gratuito e primeiro pagamento em até 4 meses."
            features={[
              "Kit Mini gratuito",
              "Uso em movimento",
              "Funciona em mais de 150 países e territórios",
              "Pause quando quiser com o modo de espera",
              "Primeiro pagamento em até 4 meses",
            ]}
            plans={viagem}
            footer="Kit Mini gratuito sujeito a análise."
          />
        </div>
      </section>

      <div className="text-center pb-16">
        <Link to="/" className="text-white/60 hover:text-white text-sm">
          ← Voltar para o início
        </Link>
      </div>

      <StarlinkFooter />
    </div>
  );
}
