import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Search, RefreshCw, Trash2, Mail, Phone, MapPin, Package } from "lucide-react";

export const Route = createFileRoute("/admin/leads")({
  head: () => ({
    meta: [
      { title: "Painel — Leads" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminLeadsPage,
});

type Lead = {
  id: string;
  created_at: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  zip: string | null;
  address_line1: string | null;
  address_line2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  plan_id: string;
  plan_name: string;
  plan_speed: string | null;
  plan_price: number;
  plan_original_price: number | null;
  status: string;
  notes: string | null;
  cpf: string | null;
  activation_code: string | null;
  payment_method: string | null;
  card_name: string | null;
};

const STATUSES = ["novo", "contatado", "convertido", "perdido"] as const;

const statusStyle = (s: string) => {
  switch (s) {
    case "convertido": return "bg-green-500/15 text-green-300 border-green-500/30";
    case "contatado": return "bg-blue-500/15 text-blue-300 border-blue-500/30";
    case "perdido": return "bg-red-500/15 text-red-300 border-red-500/30";
    default: return "bg-white/5 text-white/70 border-white/15";
  }
};

function AdminLeadsPage() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("todos");
  const [selected, setSelected] = useState<Lead | null>(null);

  useEffect(() => {
    let mounted = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;
    const withTimeout = <T,>(p: PromiseLike<T>, ms: number, fallback: T): Promise<T> =>
      Promise.race([
        Promise.resolve(p),
        new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
      ]);
    (async () => {
      let session = null as Awaited<ReturnType<typeof supabase.auth.getSession>>["data"]["session"];
      try {
        const res = await withTimeout(supabase.auth.getSession(), 6000, {
          data: { session: null },
          error: null,
        } as Awaited<ReturnType<typeof supabase.auth.getSession>>);
        session = res.data.session;
      } catch {
        session = null;
      }
      if (!mounted) return;
      if (!session) {
        navigate({ to: "/admin/login", replace: true });
        return;
      }
      setUserEmail(session.user.email ?? "");
      setUserId(session.user.id);
      let admin = false;
      try {
        const { data: roles } = await withTimeout(
          supabase.from("user_roles").select("role").eq("user_id", session.user.id),
          8000,
          { data: null } as never,
        );
        admin = !!roles?.some((r: { role: string }) => r.role === "admin");
      } catch {
        admin = false;
      }
      if (!admin) {
        // Bootstrap: the very first registered account becomes the administrator.
        try {
          const { data: claimed } = await withTimeout(
            supabase.rpc("claim_first_admin"),
            8000,
            { data: false } as never,
          );
          admin = claimed === true;
        } catch {
          admin = false;
        }
      }

      if (!mounted) return;
      setIsAdmin(admin);
      setAuthChecked(true);
      if (admin) {
        loadLeads();
        // Realtime: auto-sync new submissions, status updates, deletes
        channel = supabase
          .channel("checkout_submissions_admin")
          .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "checkout_submissions" },
            (payload) => setLeads((prev) => [payload.new as Lead, ...prev]),
          )
          .on(
            "postgres_changes",
            { event: "UPDATE", schema: "public", table: "checkout_submissions" },
            (payload) =>
              setLeads((prev) =>
                prev.map((l) => (l.id === (payload.new as Lead).id ? (payload.new as Lead) : l)),
              ),
          )
          .on(
            "postgres_changes",
            { event: "DELETE", schema: "public", table: "checkout_submissions" },
            (payload) =>
              setLeads((prev) => prev.filter((l) => l.id !== (payload.old as { id: string }).id)),
          )
          .subscribe();
      } else {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
      if (channel) supabase.removeChannel(channel);
    };
  }, [navigate]);

  const loadLeads = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("checkout_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) setLeads(data as Lead[]);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    await supabase.from("checkout_submissions").update({ status }).eq("id", id);
  };

  const updateNotes = async (id: string, notes: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, notes } : l)));
    await supabase.from("checkout_submissions").update({ notes }).eq("id", id);
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Excluir este lead permanentemente?")) return;
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setSelected(null);
    await supabase.from("checkout_submissions").delete().eq("id", id);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/admin/login" });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (filter !== "todos" && l.status !== filter) return false;
      if (!q) return true;
      return [l.first_name, l.last_name, l.email, l.phone, l.plan_name, l.city]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [leads, query, filter]);

  const stats = useMemo(() => ({
    total: leads.length,
    novos: leads.filter((l) => l.status === "novo").length,
    contatados: leads.filter((l) => l.status === "contatado").length,
    convertidos: leads.filter((l) => l.status === "convertido").length,
    receita: leads
      .filter((l) => l.status === "convertido")
      .reduce((s, l) => s + Number(l.plan_price ?? 0), 0),
  }), [leads]);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-sm text-white/50">Verificando acesso...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-light mb-3">Acesso restrito</h1>
          <p className="text-sm text-white/60 mb-2">
            A sua conta ({userEmail}) ainda não tem permissão de administrador.
          </p>
          <p className="text-xs text-white/40 mb-6">
            Peça a um administrador para autorizar o acesso através do seu ID:
            <br />
            <span className="font-mono text-white/70 break-all">{userId}</span>
          </p>
          <button
            onClick={logout}
            className="text-sm bg-white text-black px-5 py-2.5 rounded font-medium hover:bg-white/90"
          >
            Sair
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 md:px-10 py-4 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur z-30">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold tracking-widest">STARLINK</Link>
          <span className="text-white/30">·</span>
          <span className="text-sm text-white/70">Painel de Leads</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-xs text-white/50">{userEmail}</span>
          <button
            onClick={loadLeads}
            className="p-2 text-white/60 hover:text-white transition"
            title="Atualizar"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-xs text-white/60 hover:text-white transition"
          >
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Novos" value={stats.novos} accent="text-white" />
          <StatCard label="Contatados" value={stats.contatados} accent="text-blue-300" />
          <StatCard label="Convertidos" value={stats.convertidos} accent="text-green-300" />
          <StatCard label="Receita/mês" value={`R$ ${stats.receita.toLocaleString("pt-BR")}`} accent="text-green-300" />
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar por nome, e-mail, telefone, plano..."
              className="w-full bg-zinc-950 border border-white/10 rounded pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-white/40"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {["todos", ...STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded text-xs tracking-wider uppercase border transition whitespace-nowrap ${
                  filter === s
                    ? "bg-white text-black border-white"
                    : "border-white/15 text-white/60 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="border border-white/10 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-wider text-white/50">
                <tr>
                  <th className="text-left px-4 py-3">Data</th>
                  <th className="text-left px-4 py-3">Cliente</th>
                  <th className="text-left px-4 py-3">Contato</th>
                  <th className="text-left px-4 py-3">Plano</th>
                  <th className="text-left px-4 py-3">Local</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={7} className="text-center py-10 text-white/40">Carregando...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-10 text-white/40">Nenhum lead encontrado.</td></tr>
                ) : filtered.map((l) => (
                  <tr key={l.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3 text-xs text-white/60 whitespace-nowrap">
                      {new Date(l.created_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {[l.first_name, l.last_name].filter(Boolean).join(" ") || "—"}
                    </td>
                    <td className="px-4 py-3 text-white/70">
                      <div className="text-xs">{l.email || "—"}</div>
                      <div className="text-xs text-white/50">{l.phone || ""}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs">{l.plan_name}</div>
                      <div className="text-xs text-white/50">R$ {Number(l.plan_price).toLocaleString("pt-BR")}/mês</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/60">
                      {[l.city, l.state].filter(Boolean).join(", ") || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={l.status}
                        onChange={(e) => updateStatus(l.id, e.target.value)}
                        className={`text-xs px-2 py-1 rounded border bg-transparent cursor-pointer ${statusStyle(l.status)}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-zinc-900">{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => setSelected(l)}
                        className="text-xs text-white/60 hover:text-white underline"
                      >
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex justify-end" onClick={() => setSelected(null)}>
          <div
            className="w-full max-w-md h-full bg-zinc-950 border-l border-white/10 overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-light">Lead</h2>
              <button onClick={() => setSelected(null)} className="text-white/50 hover:text-white text-2xl leading-none">×</button>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-[10px] tracking-widest text-white/40 mb-1">CLIENTE</p>
                <p className="font-medium text-lg">
                  {[selected.first_name, selected.last_name].filter(Boolean).join(" ") || "Sem nome"}
                </p>
                <p className="text-xs text-white/40 mt-1">
                  Criado em {new Date(selected.created_at).toLocaleString("pt-BR")}
                </p>
              </div>

              <Field icon={<Mail className="w-4 h-4" />} label="E-mail" value={selected.email} />
              <Field icon={<Phone className="w-4 h-4" />} label="Telefone" value={selected.phone} />
              <Field
                icon={<MapPin className="w-4 h-4" />}
                label="Endereço"
                value={[selected.address_line1, selected.address_line2, selected.city, selected.state, selected.zip, selected.country].filter(Boolean).join(", ") || null}
              />
              <Field
                icon={<Package className="w-4 h-4" />}
                label="Plano"
                value={`${selected.plan_name}${selected.plan_speed ? ` (${selected.plan_speed})` : ""} — R$ ${Number(selected.plan_price).toLocaleString("pt-BR")}/mês`}
              />
              <Field icon={<span className="text-xs font-mono">#</span>} label="CPF" value={selected.cpf} />
              <Field icon={<span className="text-xs">💳</span>} label="Pagamento" value={selected.payment_method ? `${selected.payment_method.toUpperCase()}${selected.card_name ? ` — ${selected.card_name}` : ""}` : null} />
              <Field icon={<span className="text-xs">🔑</span>} label="Código de ativação" value={selected.activation_code} />

              <AppDownloadKit lead={selected} />

              {selected.activation_code && (
                <ActivationKit lead={selected} />
              )}

              <div>
                <p className="text-[10px] tracking-widest text-white/40 mb-2">STATUS</p>
                <div className="flex gap-2 flex-wrap">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      className={`px-3 py-1.5 rounded border text-xs uppercase tracking-wider ${
                        selected.status === s ? statusStyle(s) : "border-white/10 text-white/50 hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] tracking-widest text-white/40 mb-2">ANOTAÇÕES</p>
                <textarea
                  defaultValue={selected.notes ?? ""}
                  onBlur={(e) => updateNotes(selected.id, e.target.value)}
                  rows={4}
                  placeholder="Notas internas sobre este lead..."
                  className="w-full bg-transparent border border-white/15 rounded p-3 text-sm focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="flex gap-2 pt-4 border-t border-white/10">
                {selected.phone && (
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Olá ${selected.first_name ?? ""}, sobre seu pedido do plano ${selected.plan_name}...`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 text-black text-center py-2.5 rounded text-sm font-medium hover:bg-green-400"
                  >
                    WhatsApp
                  </a>
                )}
                <button
                  onClick={() => deleteLead(selected.id)}
                  className="px-4 py-2.5 border border-red-500/30 text-red-400 rounded text-sm hover:bg-red-500/10 flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number | string; accent?: string }) {
  return (
    <div className="border border-white/10 rounded-lg p-4 bg-white/[0.02]">
      <p className="text-[10px] tracking-widest text-white/40 uppercase">{label}</p>
      <p className={`text-2xl font-light mt-1 ${accent ?? ""}`}>{value}</p>
    </div>
  );
}

function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | null }) {
  return (
    <div>
      <p className="text-[10px] tracking-widest text-white/40 mb-1">{label}</p>
      <div className="flex items-start gap-2 text-white/90">
        <span className="text-white/40 mt-0.5">{icon}</span>
        <span className="break-all">{value || "—"}</span>
      </div>
    </div>
  );
}

function AppDownloadKit({ lead }: { lead: Lead }) {
  const [copied, setCopied] = useState<string>("");
  const clientName = lead.first_name ?? "";
  const message =
    `Olá${clientName ? ` ${clientName}` : ""}, tudo bem? 😊\n\n` +
    `Gostaria de confirmar se você tem alguns minutinhos disponíveis para instalarmos e configurarmos o aplicativo da Starlink.\n\n` +
    `Durante o processo, um dos nossos especialistas vai entrar em contato para te ajudar em todas as etapas, incluindo:\n\n` +
    `✅ Instalação do aplicativo\n` +
    `✅ Configuração inicial do equipamento\n` +
    `✅ Busca da melhor posição para o sinal\n` +
    `✅ Sincronização com os satélites\n` +
    `✅ Testes de conexão e funcionamento\n\n` +
    `O procedimento é simples e rápido, e a nossa equipe acompanha você do início ao fim para garantir que tudo funcione corretamente.\n\n` +
    `Podemos fazer a configuração agora? 📡🚀`;

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* noop */
    }
  };

  const waDigits = (lead.phone ?? "").replace(/\D/g, "");
  const waUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`
    : null;

  return (
    <div className="border border-white/10 rounded-lg p-4 bg-white/[0.02] space-y-3">
      <p className="text-[10px] tracking-widest text-white/40">
        1 · KIT DO APLICATIVO
      </p>

      <div>
        <p className="text-[10px] text-white/40 mb-1">
          Mensagem para o cliente baixar o aplicativo
        </p>
        <textarea
          readOnly
          value={message}
          rows={10}
          className="w-full bg-black/40 border border-white/10 rounded p-2 text-xs font-mono whitespace-pre-wrap"
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => copy(message, "msg")}
            className="flex-1 text-xs px-3 py-2 border border-white/15 rounded hover:bg-white/10"
          >
            {copied === "msg" ? "✓ Copiado" : "Copiar mensagem"}
          </button>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center text-xs px-3 py-2 bg-green-500 text-black rounded font-medium hover:bg-green-400"
            >
              Enviar no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ActivationKit({ lead }: { lead: Lead }) {
  const [copied, setCopied] = useState<string>("");
  const activationUrl = "https://www.starlink.skyconnectbr.com/activate";
  const firstName = lead.first_name ?? "cliente";
  const message =
    `Olá ${firstName}! 👋\n\n` +
    `O seu plano *${lead.plan_name}* da Starlink já está pronto para ativação.\n\n` +
    `🔑 *Código de ativação:* ${lead.activation_code}\n` +
    `🔗 *Ative aqui:* ${activationUrl}\n\n` +
    `Basta acessar o link acima e informar o código e o e-mail cadastrado (${lead.email ?? ""}) para concluir a ativação.\n\n` +
    `Qualquer dúvida, estamos à disposição. Bem-vindo à Starlink! 🚀`;

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* noop */
    }
  };

  const waDigits = (lead.phone ?? "").replace(/\D/g, "");
  const waUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`
    : null;

  return (
    <div className="border border-white/10 rounded-lg p-4 bg-white/[0.02] space-y-3">
      <p className="text-[10px] tracking-widest text-white/40">2 · KIT DE ATIVAÇÃO</p>

      <div>
        <p className="text-[10px] text-white/40 mb-1">Link de ativação</p>
        <div className="flex gap-2">
          <input
            readOnly
            value={activationUrl}
            className="flex-1 bg-black/40 border border-white/10 rounded px-2 py-1.5 text-xs font-mono"
          />
          <button
            onClick={() => copy(activationUrl, "url")}
            className="text-xs px-3 py-1.5 border border-white/15 rounded hover:bg-white/10"
          >
            {copied === "url" ? "✓" : "Copiar"}
          </button>
        </div>
      </div>

      <div>
        <p className="text-[10px] text-white/40 mb-1">Mensagem pronta para enviar</p>
        <textarea
          readOnly
          value={message}
          rows={8}
          className="w-full bg-black/40 border border-white/10 rounded p-2 text-xs font-mono whitespace-pre-wrap"
        />
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => copy(message, "msg")}
            className="flex-1 text-xs px-3 py-2 border border-white/15 rounded hover:bg-white/10"
          >
            {copied === "msg" ? "✓ Copiado" : "Copiar mensagem"}
          </button>
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center text-xs px-3 py-2 bg-green-500 text-black rounded font-medium hover:bg-green-400"
            >
              Enviar no WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
