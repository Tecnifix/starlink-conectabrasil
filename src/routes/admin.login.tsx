import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Painel — Acesso" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    let mounted = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        if (data.session) {
          navigate({ to: "/admin/leads" });
          return;
        }
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });
    return () => {
      mounted = false;
    };
  }, [navigate]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setInfo("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin/leads` },
        });
        if (error) throw error;
        setInfo(
          "Conta criada. Peça a um administrador para autorizar seu acesso e faça login.",
        );
        setMode("login");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        navigate({ to: "/admin/leads" });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erro ao autenticar.";
      setError(
        /invalid login credentials/i.test(msg)
          ? "E-mail ou senha incorretos."
          : /email not confirmed/i.test(msg)
            ? "E-mail ainda não confirmado."
            : msg,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <Link to="/" className="block text-center font-bold tracking-widest text-xl mb-2">
          STARLINK
        </Link>
        <p className="text-center text-xs tracking-[0.3em] text-white/40 mb-10">
          PAINEL DE LEADS
        </p>

        <div className="bg-zinc-950 border border-white/10 rounded-xl p-8">
          <h1 className="text-2xl font-light mb-1">
            {mode === "login" ? "Acessar o painel" : "Criar acesso"}
          </h1>
          <p className="text-sm text-white/50 mb-6">
            {mode === "login"
              ? "Digite o e-mail e a senha de administrador."
              : "Cadastre-se. Um administrador precisa autorizar seu acesso."}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-mail"
              className="w-full bg-transparent border border-white/15 rounded px-4 py-3 text-sm focus:outline-none focus:border-white"
            />
            <input
              type="password"
              required
              minLength={6}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Senha"
              className="w-full bg-transparent border border-white/15 rounded px-4 py-3 text-sm focus:outline-none focus:border-white"
            />

            {error && <p className="text-xs text-red-400">{error}</p>}
            {info && <p className="text-xs text-green-400">{info}</p>}

            <button
              type="submit"
              disabled={loading || !ready}
              className="w-full bg-white text-black py-3 rounded text-sm tracking-widest font-medium hover:bg-white/90 transition disabled:opacity-50"
            >
              {!ready
                ? "A CARREGAR..."
                : loading
                  ? "PROCESSANDO..."
                  : mode === "login"
                    ? "ENTRAR"
                    : "CRIAR CONTA"}
            </button>
          </form>



          <button
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
              setInfo("");
            }}
            className="mt-6 w-full text-xs text-white/50 hover:text-white transition"
          >
            {mode === "login"
              ? "Ainda não tem acesso? Criar conta"
              : "Já tem acesso? Entrar"}
          </button>
        </div>
      </div>
    </div>
  );
}
