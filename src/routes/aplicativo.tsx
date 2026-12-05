import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Satellite,
  Home,
  Signal,
  Settings,
  Router,
  UserRound,
  Mail,
  PackageCheck,
  CardSim,
  Clock3,
} from "lucide-react";
import starlinkLogo from "@/assets/starlink-logo.png";
import {
  getActivatedCustomer,
  isChipCustomer,
  type ActivatedCustomer,
} from "@/lib/activation-session";

export const Route = createFileRoute("/aplicativo")({
  head: () => ({
    meta: [
      { title: "Aplicativo Starlink — Painel de conexão" },
      {
        name: "description",
        content:
          "Acompanhe a conexão com os satélites, o status do sinal e o seu equipamento no aplicativo Starlink.",
      },
      { property: "og:title", content: "Aplicativo Starlink — Painel de conexão" },
      {
        property: "og:description",
        content:
          "Acompanhe a conexão com os satélites, o status do sinal e o seu equipamento no aplicativo Starlink.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AplicativoPage,
});

function AplicativoPage() {
  const [opening, setOpening] = useState(true);
  const [customer, setCustomer] = useState<ActivatedCustomer | null>(null);

  useEffect(() => {
    setCustomer(getActivatedCustomer());
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col overflow-x-hidden">
      <main className="flex-1 relative overflow-x-hidden">
        {opening ? (
          <OpeningView onFinish={() => setOpening(false)} />
        ) : (
          <DashboardView customer={customer} />
        )}
      </main>
    </div>
  );
}

function OpeningView({ onFinish }: { onFinish: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 2600;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onFinish, 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/30 animate-[radar_2.4s_ease-out_infinite]" />
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/20 animate-[radar_2.4s_ease-out_infinite_0.8s]" />
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/10 animate-[radar_2.4s_ease-out_infinite_1.6s]" />
      </div>

      <div className="relative w-40 h-40 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-neutral-800" />
        <div className="absolute inset-0 animate-[orbit_3s_linear_infinite]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_12px_var(--accent-cyan)]" />
        </div>
        <div className="w-20 h-20 rounded-full bg-neutral-900/80 border border-neutral-700 flex items-center justify-center animate-pulse-glow animate-scale-in">
          <Satellite className="w-9 h-9 text-accent-cyan" strokeWidth={1.5} />
        </div>
      </div>

      <div className="mt-10 text-center animate-fade-in">
        <p className="tracking-[0.4em] text-sm text-neutral-200">STARLINK</p>
        <p className="text-xs text-neutral-500 mt-2">Abrindo o seu painel...</p>
        <div className="mt-6 w-48 h-1 bg-neutral-800 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-accent-cyan transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[11px] font-mono text-neutral-500 mt-3">{progress}%</p>
      </div>
    </div>
  );
}

function DashboardView({ customer }: { customer: ActivatedCustomer | null }) {
  const awaitingChip = isChipCustomer(customer);
  const [satellites, setSatellites] = useState(7);
  const signal = awaitingChip ? "Indisponível" : "Excelente";
  const status = awaitingChip ? "Aguardando chip" : "Sinal estabelecido";
  const [activeTab, setActiveTab] = useState("inicio");

  useEffect(() => {
    if (awaitingChip) return;
    const timer = setTimeout(() => setSatellites(12), 2400);
    return () => clearTimeout(timer);
  }, [awaitingChip]);

  return (
    <div className="flex flex-col min-h-screen w-full max-w-[100vw] bg-black overflow-x-hidden">
      <div className="px-6 pt-8 pb-4 flex flex-col items-start gap-3">
        <img
          src={starlinkLogo}
          alt="Starlink"
          className="h-6 w-auto invert opacity-95"
        />
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {customer ? `Olá, ${customer.name.split(" ")[0]}` : status}
          </h1>
          <p className="text-neutral-400 mt-1 text-sm">
            {awaitingChip
              ? "Cadastro do chip telefônico concluído. Aguardando a entrega do seu chip para utilização do serviço."
              : "Sinal estabelecido. Aguardando o equipamento para utilização do serviço."}
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-start pt-10 px-6 overflow-hidden">
        {awaitingChip ? (
          <div className="flex flex-col items-center gap-5 py-6 text-center">
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-border bg-card">
              <CardSim className="h-16 w-16 text-muted-foreground" strokeWidth={1.5} />
              <Clock3 className="absolute bottom-3 right-3 h-7 w-7 bg-card text-muted-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Aguardando chip</h2>
              <p className="mt-2 text-sm text-muted-foreground">Chip telefônico · Conexão ainda não disponível</p>
            </div>
          </div>
        ) : (
        <div className="relative w-64 h-64 max-w-full flex items-center justify-center mt-4">
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite]" />
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite_1s]" />
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite_2s]" />

          <div className="absolute inset-4 rounded-full border border-neutral-800" />
          <div
            className="absolute inset-4 rounded-full border-t border-r border-accent-cyan/60 animate-[orbit_4s_linear_infinite]"
            style={{ borderBottomColor: "transparent", borderLeftColor: "transparent" }}
          />

          <div className="absolute inset-4 animate-[orbit_6s_linear_infinite]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--accent-cyan)]" />
          </div>
          <div className="absolute inset-10 animate-[orbit_8s_linear_infinite_reverse]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
          </div>

          <div className="relative w-36 h-36 rounded-full bg-neutral-900/80 border border-neutral-700 flex items-center justify-center animate-pulse-glow">
            <Satellite className="w-14 h-14 text-accent-cyan" strokeWidth={1.5} />
          </div>

          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-xs font-medium animate-pulse whitespace-nowrap">
            Sinal estabelecido
          </div>
        </div>
        )}
      </div>

      <div className="px-6 pb-6">
        <h2 className="text-sm font-medium text-neutral-300 mb-3">{awaitingChip ? "Status do chip telefônico" : "Status da conexão"}</h2>
        <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800">
            <span className="text-sm text-neutral-400">{awaitingChip ? "Tipo de serviço" : "Satélites encontrados"}</span>
            <span className="text-sm font-medium text-white">{awaitingChip ? "Chip telefônico" : satellites}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800">
            <span className="text-sm text-neutral-400">Qualidade do sinal</span>
            <span
              className={[
                "text-sm font-medium",
                signal === "Excelente"
                  ? "text-accent-cyan"
                  : "text-muted-foreground",
              ].join(" ")}
            >
              {signal}
            </span>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-neutral-400">Status</span>
            <span className={`text-sm font-medium flex items-center gap-2 ${awaitingChip ? "text-muted-foreground" : "text-accent-cyan"}`}>
              {awaitingChip ? <Clock3 className="h-4 w-4" /> : (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
              </span>
              )}
              {status}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 min-w-0">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <UserRound className="w-3.5 h-3.5" />
              Cliente
            </div>
            <p className="text-sm text-white truncate">{customer?.name || "Cliente Starlink"}</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 min-w-0">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Signal className="w-3.5 h-3.5" />
              Plano
            </div>
            <p className="text-sm text-white truncate">{customer?.planName || "Plano Starlink"}</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 min-w-0">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Mail className="w-3.5 h-3.5" />
              E-mail
            </div>
            <p className="text-sm text-white truncate">{customer?.email || "Não informado"}</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 min-w-0">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              {awaitingChip ? <CardSim className="w-3.5 h-3.5" /> : <PackageCheck className="w-3.5 h-3.5" />}
              {awaitingChip ? "Chip telefônico" : "Equipamento"}
            </div>
            <p className="text-sm text-muted-foreground">{awaitingChip ? "Aguardando chip" : "Aguardando entrega"}</p>
          </div>
        </div>

        {customer && (
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-neutral-800 pt-3 text-xs">
            <span className="text-neutral-500">CPF</span>
            <span className="font-mono text-neutral-300">{customer.maskedCpf}</span>
          </div>
        )}
      </div>

      <div className="border-t border-neutral-800 bg-black/80 backdrop-blur-md sticky bottom-0">
        <nav className="flex items-center justify-around px-2 pb-5 pt-3">
          {[
            { id: "inicio", label: "Início", icon: Home },
            { id: "conexao", label: "Conexão", icon: Signal },
            { id: "equipamento", label: awaitingChip ? "Chip" : "Equipamento", icon: awaitingChip ? CardSim : Router },
            { id: "configuracoes", label: "Configurações", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center gap-1 px-3 py-1"
              >
                <Icon
                  className={[
                    "w-5 h-5 transition-colors",
                    isActive ? "text-accent-cyan" : "text-neutral-500",
                  ].join(" ")}
                />
                <span
                  className={[
                    "text-[10px] transition-colors",
                    isActive ? "text-accent-cyan font-medium" : "text-neutral-500",
                  ].join(" ")}
                >
                  {tab.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 w-6 h-0.5 rounded-full bg-accent-cyan" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
