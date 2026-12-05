import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Loader2,
  Satellite,
  Home,
  Signal,
  Settings,
  Router,
} from "lucide-react";
import { StarlinkHeader } from "@/components/StarlinkHeader";
import { StarlinkFooter } from "@/components/StarlinkFooter";
import { supabase } from "@/integrations/supabase/client";
import { saveActivatedCustomer } from "@/lib/activation-session";

export const Route = createFileRoute("/activate")({
  head: () => ({
    meta: [
      { title: "Ativar a Starlink — Starlink" },
      { name: "description", content: "Ative o seu kit Starlink." },
      { property: "og:title", content: "Ativar a Starlink — Starlink" },
      { property: "og:description", content: "Ative o seu kit Starlink com seu código de registro e e-mail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivatePage,
});

type Lead = {
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  cpf: string | null;
  plan_name: string | null;
  plan_price: number | null;
};

function maskCPF(cpf: string | null) {
  if (!cpf) return "—";
  const digits = cpf.replace(/\D/g, "");
  if (digits.length < 11) return cpf;
  // Show first 3 + middle, hide last 3 and checksum: 123.456.***-**
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.***-**`;
}

const TRANSITION_MS = 10000;
const TRANSITION_STEPS = [
  "A validar o identificador Starlink",
  "A verificar o registo do cliente",
  "A reservar o seu plano",
  "A gerar o código QR de pagamento",
  "Quase concluído...",
];

function ActivatePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "opening" | "transition" | "dashboard">("form");
  const [kit, setKit] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lead, setLead] = useState<Lead | null>(null);
  const [progress, setProgress] = useState(0);

  const handleValidate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const code = kit.trim();
    const mail = email.trim();
    if (!code || !mail) {
      setError("Preencha o código e o e-mail.");
      return;
    }
    setLoading(true);
    try {
      const timeout = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("timeout")), 12000),
      );
      const { data, error: rpcErr } = (await Promise.race([
        supabase.rpc("lookup_activation", { p_code: code, p_email: mail }),
        timeout,
      ])) as Awaited<ReturnType<typeof supabase.rpc>>;
      if (rpcErr) {
        setError("Não foi possível validar neste momento. Tente novamente.");
        return;
      }
      const row = (data as Lead[] | null)?.[0];
      if (!row) {
        setError("Código ou e-mail não encontrado. Use o e-mail do cadastro e confira o código. Se o cadastro não foi concluído, faça-o novamente para receber um novo código.");
        return;
      }
      setLead(row);
      saveActivatedCustomer({
        name: [row.first_name, row.last_name].filter(Boolean).join(" ") || "Cliente Starlink",
        email: row.email || mail,
        maskedCpf: maskCPF(row.cpf),
        planName: row.plan_name || "Plano Starlink",
        planPrice: row.plan_price,
      });
      await navigate({ to: "/aplicativo" });
    } catch {
      setError("Não foi possível validar neste momento. Verifique sua conexão e tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const isDashboard = step === "dashboard" || step === "opening";

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {!isDashboard && <StarlinkHeader />}
      <main
        className={[
          "flex-1",
          isDashboard
            ? "relative"
            : "flex items-center justify-center pt-28 md:pt-32 pb-20 px-6",
        ].join(" ")}
      >
        {step === "form" && (
          <div className="w-full max-w-xl bg-neutral-900/70 border border-neutral-800 rounded-md p-8 md:p-10">
            <h1 className="text-3xl md:text-4xl font-light text-center">Ativar a Starlink</h1>
            <p className="text-center text-sm text-neutral-300 mt-3">
              Introduza o seu <span className="underline">Identificador Starlink</span> e o endereço de e-mail abaixo
            </p>

            <div className="mt-8 flex justify-center">
              <div className="relative w-64">
                <div className="flex flex-col items-center text-[10px] text-neutral-400 mb-1">
                  <span>SN: KIT00000000</span>
                  <ArrowDown className="w-3 h-3 mt-1" />
                </div>
                <div className="aspect-[4/3] border border-neutral-600 rounded-md flex items-center justify-center">
                  <span className="tracking-[0.3em] text-sm text-neutral-200">STARLINK</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleValidate} className="mt-8 space-y-3">
              <input
                value={kit}
                onChange={(e) => setKit(e.target.value.toUpperCase())}
                placeholder="00000000-321A2345-B10C5D00"
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white font-mono tracking-wide"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="NAME@EMAIL.COM"
                className="w-full bg-neutral-900 border border-neutral-700 rounded px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white"
              />

              {error && (
                <p className="text-xs text-red-400 pt-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black py-3 text-sm font-medium tracking-wide hover:bg-white/90 transition rounded disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading ? "VALIDANDO..." : "ATIVAR"}
              </button>

              <p className="text-xs text-neutral-400 pt-3 text-center">
                Ao continuar, concorda com os nossos{" "}
                <a href="#" className="underline">Termos de Serviço</a> e com a nossa{" "}
                <a href="#" className="underline">Política de Privacidade</a>.
              </p>
            </form>
          </div>
        )}

        {step === "transition" && (
          <div className="w-full max-w-md bg-neutral-900/70 border border-neutral-800 rounded-md p-10 text-center animate-fade-in">
            <div className="relative w-24 h-24 mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-neutral-800" />
              <div className="absolute inset-0 rounded-full border-2 border-t-white border-r-white/40 border-b-transparent border-l-transparent animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-mono text-white">{Math.floor(progress)}%</span>
              </div>
            </div>
            <h2 className="text-xl md:text-2xl font-light mt-8">A ativar o seu plano</h2>
            <p className="text-sm text-neutral-400 mt-3 min-h-[20px] transition-opacity">
              {TRANSITION_STEPS[Math.min(
                TRANSITION_STEPS.length - 1,
                Math.floor((progress / 100) * TRANSITION_STEPS.length),
              )]}
            </p>
            <div className="mt-6 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[11px] text-neutral-500 mt-6">
              Não feche esta página. Será encaminhado para o pagamento.
            </p>
          </div>
        )}

        {step === "opening" && <OpeningView onFinish={() => setStep("dashboard")} />}

        {step === "dashboard" && <DashboardView lead={lead} />}
      </main>
      {!isDashboard && <StarlinkFooter />}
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
      {/* Expanding rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/30 animate-[radar_2.4s_ease-out_infinite]" />
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/20 animate-[radar_2.4s_ease-out_infinite_0.8s]" />
        <div className="absolute w-40 h-40 rounded-full border border-accent-cyan/10 animate-[radar_2.4s_ease-out_infinite_1.6s]" />
      </div>

      {/* Rotating orbit */}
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

function DashboardView({ lead, onContinue }: { lead: Lead | null; onContinue?: () => void }) {
  const [satellites, setSatellites] = useState(0);
  const [signal, setSignal] = useState("Procurando");
  const [status, setStatus] = useState("Conectando");
  const [activeTab, setActiveTab] = useState("inicio");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    const t1 = setTimeout(() => {
      setSatellites(3);
      setSignal("Boa");
    }, 1800);
    timers.push(t1);

    const t2 = setTimeout(() => {
      setSatellites(7);
      setSignal("Excelente");
      setStatus("Conectado");
    }, 4200);
    timers.push(t2);

    const t3 = setTimeout(() => {
      setSatellites(12);
    }, 6500);
    timers.push(t3);

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col h-full w-full bg-black">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <h1 className="text-3xl font-semibold tracking-tight">Cadastro concluído</h1>
        <p className="text-neutral-400 mt-1 text-sm">Tentando conexão com os satélites</p>
      </div>

      {/* Satellite animation */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Radar rings */}
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite]" />
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite_1s]" />
          <div className="absolute inset-0 rounded-full border border-accent-cyan/10 animate-[radar_3s_ease-out_infinite_2s]" />

          {/* Orbit ring */}
          <div className="absolute inset-4 rounded-full border border-neutral-800" />
          <div className="absolute inset-4 rounded-full border-t border-r border-accent-cyan/60 animate-[orbit_4s_linear_infinite]" style={{ borderBottomColor: "transparent", borderLeftColor: "transparent" }} />

          {/* Small orbiting satellite dots */}
          <div className="absolute inset-4 animate-[orbit_6s_linear_infinite]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--accent-cyan)]" />
          </div>
          <div className="absolute inset-10 animate-[orbit_8s_linear_infinite_reverse]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent-cyan/70" />
          </div>

          {/* Central circle */}
          <div className="relative w-36 h-36 rounded-full bg-neutral-900/80 border border-neutral-700 flex items-center justify-center animate-pulse-glow">
            <Satellite className="w-14 h-14 text-accent-cyan" strokeWidth={1.5} />
          </div>

          {/* Connecting badge */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-xs font-medium animate-pulse">
            Conectando...
          </div>
        </div>
      </div>

      {/* Status cards */}
      <div className="px-6 pb-6">
        <h2 className="text-sm font-medium text-neutral-300 mb-3">Status da conexão</h2>
        <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800">
            <span className="text-sm text-neutral-400">Satélites encontrados</span>
            <span className="text-sm font-medium text-white">{satellites}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800">
            <span className="text-sm text-neutral-400">Qualidade do sinal</span>
            <span className={[
              "text-sm font-medium",
              signal === "Excelente" ? "text-accent-cyan" : signal === "Boa" ? "text-green-400" : "text-neutral-300",
            ].join(" ")}>{signal}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-neutral-400">Status</span>
            <span className={[
              "text-sm font-medium",
              status === "Conectado" ? "text-accent-cyan" : "text-amber-400",
            ].join(" ")}>{status}</span>
          </div>
        </div>

        {/* Lead preview (visual placeholder) */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Home className="w-3.5 h-3.5" />
              Localização
            </div>
            <p className="text-sm text-white truncate">{lead?.first_name ? `${lead.first_name}` : "—"}</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Router className="w-3.5 h-3.5" />
              Equipamento
            </div>
            <p className="text-sm text-white truncate">Starlink Mini</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Satellite className="w-3.5 h-3.5" />
              Equipamento
            </div>
            <p className="text-sm text-white truncate">Antena</p>
          </div>
          <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-neutral-400 text-xs mb-1">
              <Settings className="w-3.5 h-3.5" />
              Configurações
            </div>
            <p className="text-sm text-white truncate">Ajustes</p>
          </div>
        </div>
      </div>

      {/* Bottom tabs */}
      <div className="border-t border-neutral-800 bg-black/80 backdrop-blur-md">
        <nav className="flex items-center justify-around px-2 pb-5 pt-3">
          {[
            { id: "inicio", label: "Início", icon: Home },
            { id: "conexao", label: "Conexão", icon: Signal },
            { id: "equipamento", label: "Equipamento", icon: Router },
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
