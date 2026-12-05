import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const searchSchema = z.object({
  address: fallback(z.string(), "").default(""),
  plan: fallback(z.string(), "Residencial START 500").default("Residencial START 500"),
  price: fallback(z.string(), "67,90").default("67,90"),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Conclusão da compra | Starlink" },
      { name: "description", content: "Conclua o seu registo Starlink e receba o seu código de ativação." },
      { property: "og:title", content: "Conclusão da compra | Starlink" },
      { property: "og:description", content: "Conclua o seu registo Starlink e receba o seu código de ativação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

type PlanId =
  | "chip-starlink"
  | "res-start"
  | "res-max"
  | "res-familia"
  | "mob-500"
  | "mob-600"
  | "mob-700"
  | "viagem-50"
  | "viagem-100"
  | "viagem-ilimitado";

const PLAN_PERKS = [
  "Instalação gratuita",
  "Equipamento incluído",
  "1º pagamento em 4 meses",
];

const PLANS: Record<PlanId, {
  id: PlanId;
  name: string;
  speed: string;
  price: number;
  originalPrice?: number;
  perks?: string[];
}> = {
  "chip-starlink": { id: "chip-starlink", name: "Chip Starlink — Internet Ilimitada", speed: "500 Mega · Chip para celular", price: 37, perks: ["Internet ilimitada", "Ativação imediata", "1º pagamento em 30 dias"] },
  "res-start": { id: "res-start", name: "Residencial START 500", speed: "500+ Mbps", price: 67.9, perks: PLAN_PERKS },
  "res-max": { id: "res-max", name: "Residencial Max 600", speed: "600+ Mbps", price: 189, perks: PLAN_PERKS },
  "res-familia": { id: "res-familia", name: "Residencial Família 700", speed: "700+ Mbps", price: 249, perks: PLAN_PERKS },
  "mob-500": { id: "mob-500", name: "Móvel 500", speed: "500+ Mbps · Internet Móvel", price: 89.9, perks: PLAN_PERKS },
  "mob-600": { id: "mob-600", name: "Móvel 600", speed: "600+ Mbps · Internet Móvel", price: 229.9, perks: PLAN_PERKS },
  "mob-700": { id: "mob-700", name: "Móvel 700", speed: "700+ Mbps · Internet Móvel", price: 279.9, perks: PLAN_PERKS },
  "viagem-50": { id: "viagem-50", name: "Viagem 50 GB", speed: "300+ Mbps · 50 GB", price: 89.9, perks: ["Kit Mini gratuito", "1º pagamento em 4 meses"] },
  "viagem-100": { id: "viagem-100", name: "Viagem 100 GB", speed: "300+ Mbps · 100 GB", price: 219, perks: ["Kit Mini gratuito", "1º pagamento em 4 meses"] },
  "viagem-ilimitado": { id: "viagem-ilimitado", name: "Viagem Ilimitado", speed: "300+ Mbps · Dados ilimitados", price: 329, perks: ["Kit Mini gratuito", "1º pagamento em 4 meses"] },
};

// Activation code in the format 00000000-321A2345-B10C5D00 (digits / hex / hex)
function randomActivationCode() {
  const hex = "0123456789ABCDEF";
  const digits = "0123456789";
  const seg = (pool: string, n: number) =>
    Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]).join("");
  return `${seg(digits, 8)}-${seg(hex, 8)}-${seg(hex, 8)}`;
}

function detectInitialPlan(plan: string, price: string): PlanId {
  const p = plan.toLowerCase();
  if (p.includes("chip")) return "chip-starlink";
  if (p.includes("viagem")) {
    if (p.includes("50")) return "viagem-50";
    if (p.includes("100")) return "viagem-100";
    if (p.includes("ilimitado")) return "viagem-ilimitado";
  }
  if (p.includes("móvel") || p.includes("movel")) {
    if (p.includes("500")) return "mob-500";
    if (p.includes("600")) return "mob-600";
    return "mob-700";
  }
  if (p.includes("família") || p.includes("familia") || price === "249" || price === "249,00") return "res-familia";
  if (p.includes("max") || price === "189" || price === "189,00") return "res-max";
  if (price === "67" || price === "67.9" || price === "67,90") return "res-start";
  return "res-start";
}

const formatBRL = (n: number) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });

function CheckoutPage() {
  const { address, plan, price } = Route.useSearch();
  const selectedPlan = useMemo<PlanId>(() => detectInitialPlan(plan, price), [plan, price]);

  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", phone: "", cpf: "",
    zip: "", addr1: "", addr2: "", city: "", state: "", country: "Brazil",
  });
  const onField = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const [waLoading, setWaLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");

  const current = PLANS[selectedPlan];
  const statusMessages = [
    "A estabelecer ligação ao satélite...",
    "A verificar a cobertura na sua região...",
    "A validar os dados do cliente...",
    "A gerar o código de ativação exclusivo...",
    "A reservar o equipamento em stock...",
    "A sincronizar com o centro de controlo...",
    "A preparar a configuração da rede...",
    "A concluir o registo na base de dados...",
    "A confirmar a reserva do plano...",
    "A concluir a ativação...",
  ];

  const buildWhatsAppHref = (p: typeof current, email: string, code: string) => {
    const lines = [
      "Olá! Acabei de concluir o meu registo no site da Starlink e quero finalizar o meu pedido.",
      "",
      `• Plano: ${p.name}`,
      `• Velocidade: ${p.speed}`,
      `• Mensalidade: R$ ${formatBRL(p.price)}/mês`,
      email ? `• E-mail: ${email}` : null,
      `• Código de ativação: ${code}`,
      "",
      "Poderia me ajudar a baixar o aplicativo e finalizar a configuração?",
    ].filter(Boolean).join("\n");
    return `https://wa.me/5511999884095?text=${encodeURIComponent(lines)}`;
  };

  const handleWhatsAppSubmit = async () => {
    if (waLoading || isProcessing) return;
    setSubmitError("");
    setWaLoading(true);
    setIsProcessing(true);
    setProgress(0);
    setStatusText(statusMessages[0]);

    const code = randomActivationCode();
    const p = current;
    let saved = false;
    let animationFinished = false;
    const finishIfSaved = () => {
      if (!saved || !animationFinished) return;
      setGeneratedCode(code);
      setIsProcessing(false);
      setSubmitted(true);
    };

    // Arranca a animação imediatamente, sem esperar pela gravação
    const totalTime = 10000;
    const start = Date.now();
    let rafId = 0;
    const tick = () => {
      const pct = Math.min(((Date.now() - start) / totalTime) * 100, 100);
      setProgress(pct);
      const msgIndex = Math.min(
        Math.floor((pct / 100) * statusMessages.length),
        statusMessages.length - 1
      );
      setStatusText(statusMessages[msgIndex]);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(rafId);
        animationFinished = true;
        finishIfSaved();
      }
    };
    rafId = requestAnimationFrame(tick);

    try {
    const { error: insertError } = await supabase.from("checkout_submissions").insert({
      first_name: form.firstName || null,
      last_name: form.lastName || null,
      email: form.email.trim().toLowerCase() || null,
      phone: form.phone || null,
      cpf: form.cpf || null,
      zip: form.zip || null,
      address_line1: form.addr1 || address || null,
      address_line2: form.addr2 || null,
      city: form.city || null,
      state: form.state || null,
      country: form.country || null,
      plan_id: p.id,
      plan_name: p.name,
      plan_speed: p.speed,
      plan_price: p.price,
      plan_original_price: p.originalPrice ?? null,
      activation_code: code,
    });
    if (insertError) {
      throw insertError;
    }
    saved = true;
    finishIfSaved();
    } catch {
      cancelAnimationFrame(rafId);
      setIsProcessing(false);
      setGeneratedCode("");
      setSubmitError("Não foi possível salvar seu cadastro. Verifique sua conexão e tente novamente. Nenhum código foi emitido.");
    } finally {
      setWaLoading(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const inputCls =
    "w-full bg-transparent border border-white/20 rounded px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white";

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
        <div className="relative w-48 h-48 mb-10">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-3 rounded-full border border-white/10" />
          <div className="absolute inset-6 rounded-full border border-white/10" />
          <div className="absolute inset-9 rounded-full border border-white/10" />
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div
            className="absolute inset-0 rounded-full border-2 border-t-transparent border-l-transparent border-r-white/60 border-b-white/20"
            style={{ animation: "spin 3s linear infinite" }}
          />
          <div
            className="absolute inset-3 rounded-full border-2 border-t-white/40 border-l-transparent border-r-transparent border-b-transparent"
            style={{ animation: "spin 2s linear infinite reverse" }}
          />
          <div
            className="absolute inset-6 rounded-full border-2 border-t-transparent border-l-white/50 border-r-transparent border-b-transparent"
            style={{ animation: "spin 4s linear infinite" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-10 h-10 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z" />
              <path d="M12 6v6l4 2" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{ animation: "orbit 3s linear infinite" }}
          />
        </div>

        <p className="text-3xl md:text-4xl font-light mb-2 tabular-nums">{Math.round(progress)}%</p>
        <p className="text-sm text-white/70 tracking-wide mb-8 min-h-[1.25rem] animate-pulse">{statusText}</p>

        <div className="w-72 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-white/80 to-white rounded-full transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-[10px] tracking-[0.3em] text-white/40 mt-8 uppercase">A processar o registo Starlink</p>

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes orbit {
            0% { transform: translate(-50%, 0) rotate(0deg) translateY(-96px) rotate(0deg); }
            100% { transform: translate(-50%, 0) rotate(360deg) translateY(-96px) rotate(-360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (submitted) {
    const waHref = buildWhatsAppHref(current, form.email, generatedCode);
    return (
      <div className="min-h-screen bg-black text-white">
        <header className="border-b border-white/10 px-6 md:px-10 py-5 flex items-center justify-between">
          <Link to="/" className="font-bold tracking-widest text-lg">STARLINK</Link>
          <span className="text-sm text-white/60">Português (Portugal)</span>
        </header>

        <main className="max-w-xl mx-auto px-6 py-16 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <p className="text-[10px] tracking-[0.4em] text-green-400 mb-3">REGISTO CONFIRMADO</p>
          <h1 className="text-3xl md:text-4xl font-light mb-3">Registo concluído com sucesso!</h1>
          <p className="text-sm text-white/70 leading-relaxed max-w-md mx-auto mb-8">
            O seu plano Starlink está reservado. Falta apenas um passo para concluir a ativação do serviço.
          </p>

          <div className="border border-green-500/40 bg-green-500/5 rounded-lg p-5 text-left mb-6">
            <p className="text-[10px] tracking-[0.3em] text-green-400 mb-2">O SEU CÓDIGO DE ATIVAÇÃO</p>
            <div className="flex items-center gap-3">
              <code className="flex-1 font-mono text-base md:text-lg tracking-wider break-all text-white">
                {generatedCode}
              </code>
              <button
                onClick={copyCode}
                className="px-3 py-2 border border-white/20 rounded text-xs hover:bg-white/5 shrink-0"
              >
                {copied ? "COPIADO ✓" : "COPIAR"}
              </button>
            </div>
            <p className="text-xs text-white/60 mt-3">
              Guarde este código. Vai precisar dele para ativar o seu plano.
            </p>
          </div>

          <div className="border border-white/10 bg-white/[0.02] rounded-lg p-5 text-left text-sm text-white/80 mb-8">
            <p className="mb-2">
              <strong className="text-white">Próximo passo:</strong> fale com um dos nossos atendentes pelo WhatsApp.
            </p>
            <p className="text-white/70">
              O assistente irá ajudá-lo a <strong className="text-white">baixar o aplicativo Starlink</strong>, configurar o kit e concluir a ativação com o código acima.
            </p>
          </div>

          <div className="border border-white/10 rounded-lg p-4 text-left text-xs text-white/70 mb-8 space-y-1">
            <div className="flex justify-between"><span className="text-white/50">Plano</span><span>{current.name}</span></div>
            <div className="flex justify-between"><span className="text-white/50">Mensalidade</span><span>R$ {formatBRL(current.price)}/mês</span></div>
            {form.email && <div className="flex justify-between"><span className="text-white/50">E-mail</span><span className="truncate ml-3">{form.email}</span></div>}
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-green-600 hover:bg-green-500 text-white px-4 py-4 rounded text-sm tracking-widest font-semibold flex items-center justify-center gap-2 transition mb-3"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.45-8.42zM12.05 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.47-4.45 9.87-9.96 9.87z"/>
            </svg>
            FALAR COM ATENDENTE NO WHATSAPP
          </a>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 md:px-10 py-5 flex items-center justify-between">
        <Link to="/" className="font-bold tracking-widest text-lg">STARLINK</Link>
        <span className="text-sm text-white/60">Português (Portugal)</span>
      </header>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl md:text-4xl font-medium">Conclusão da compra</h1>
            <Link to="/residencial" className="text-sm text-white/70 hover:text-white">‹ Voltar</Link>
          </div>

          <h2 className="text-2xl font-medium mb-4">O seu plano</h2>
          {(() => {
            const p = current;
            return (
              <div className="relative rounded-lg p-5 border-2 mb-8 border-white bg-white/5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold">{p.name}</p>
                    <p className="text-sm text-white/80 mt-0.5">{p.speed}</p>
                    {p.perks && (
                      <p className="text-xs text-white/60 mt-2">
                        {p.perks.join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    {p.originalPrice && (
                      <p className="text-xs text-white/40 line-through">R$ {p.originalPrice}</p>
                    )}
                    <p className="text-2xl font-bold text-white">
                      R$ {formatBRL(p.price)}
                      <span className="text-xs font-normal text-white/60">/mês</span>
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-end">
                  <Link to="/precos" className="text-xs text-white/60 hover:text-white underline">
                    Alterar plano
                  </Link>
                </div>
              </div>
            );
          })()}

          <h2 className="text-2xl font-medium mb-4">Dados de contacto</h2>
          <div className="grid gap-3 mb-8">
            <input type="email" placeholder="E-mail" value={form.email} onChange={onField("email")} className={inputCls} />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="Nome" value={form.firstName} onChange={onField("firstName")} className={inputCls} />
              <input type="text" placeholder="Apelido" value={form.lastName} onChange={onField("lastName")} className={inputCls} />
            </div>
            <input type="tel" placeholder="Número de telefone" value={form.phone} onChange={onField("phone")} className={inputCls} />
          </div>

          <h2 className="text-2xl font-medium mb-4">Endereço de envio</h2>
          <div className="grid gap-3 mb-8">
            <input type="text" placeholder="Código postal" value={form.zip} onChange={onField("zip")} className={inputCls} />
            <input type="text" value={form.addr1 || address} onChange={onField("addr1")} placeholder="Linha 1 do endereço de envio *" className={inputCls} />
            <input type="text" placeholder="Linha 2 do endereço de envio (opcional)" value={form.addr2} onChange={onField("addr2")} className={inputCls} />
            <input type="text" placeholder="Cidade" value={form.city} onChange={onField("city")} className={inputCls} />
            <input type="text" placeholder="Estado/província" value={form.state} onChange={onField("state")} className={inputCls} />
            <input type="text" value={form.country} onChange={onField("country")} className={`${inputCls} bg-white/5`} />
          </div>

          <h2 className="text-2xl font-medium mb-4">Finalizar solicitação do plano</h2>
          <div className="border border-white/15 rounded-lg p-5 mb-6 bg-white/[0.02]">
            <p className="text-sm text-white/80 mb-3">
              Ao concluir, receberá um <strong className="text-white">código de ativação exclusivo</strong>. Em seguida, um assistente no WhatsApp irá:
            </p>
            <ul className="text-sm text-white/75 space-y-1.5 list-disc pl-5">
              <li>Verificar a disponibilidade do sinal de satélite na sua região;</li>
              <li>Ajudá-lo a baixar o aplicativo Starlink;</li>
              <li>Ajudá-lo a concluir a configuração e a ativar o plano com o código.</li>
            </ul>
          </div>

          {submitError && <p role="alert" className="text-destructive text-sm mb-3">{submitError}</p>}
          <button
            type="button"
            onClick={handleWhatsAppSubmit}
            disabled={waLoading || isProcessing}
            className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-70 disabled:cursor-not-allowed text-white px-4 py-4 rounded text-xs md:text-sm tracking-wider md:tracking-widest font-semibold flex items-center justify-center gap-2 text-center transition"
          >
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.45-8.42zM12.05 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.47-4.45 9.87-9.96 9.87z"/>
            </svg>
            <span>{waLoading || isProcessing ? "A PROCESSAR..." : "CONCLUIR REGISTO"}</span>
          </button>
        </div>

        <aside className="rounded-lg p-6 h-fit lg:sticky lg:top-6 border border-white/15 bg-white/[0.02]">
          <h2 className="text-xl font-medium mb-4">Resumo do pedido</h2>

          <p className="text-sm font-medium mb-2">Pagamento mensal</p>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-white/70">{current.name} ({current.speed})</span>
            <span>
              {current.originalPrice && (
                <span className="text-white/40 line-through mr-2 text-xs">R$ {current.originalPrice}</span>
              )}
              R$ {formatBRL(current.price)}/mês
            </span>
          </div>
          <p className="text-xs text-white/50 mb-6">
            * Cobrança após ativação ou 7 dias após a entrega, o que ocorrer primeiro.
          </p>

          <div className="space-y-1 text-sm border-t border-white/10 pt-4">
            <div className="flex justify-between text-white/70"><span>Kit Starlink</span><span>Incluso</span></div>
            <div className="flex justify-between text-white/70"><span>Envio e manuseio</span><span>Grátis</span></div>
            <div className="flex justify-between text-white/70"><span>Instalação</span><span>Grátis</span></div>
            <div className="flex justify-between text-white/70"><span>Equipamento</span><span>Incluso</span></div>
            <div className="flex justify-between text-white/70"><span>1º pagamento</span><span>{current.id === "chip-starlink" ? "em 30 dias" : "em 4 meses"}</span></div>
          </div>

          <div className="flex justify-between font-medium text-base mt-5 pt-4 border-t border-white/15">
            <span>Total a pagar hoje</span>
            <span>R$ 0</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
