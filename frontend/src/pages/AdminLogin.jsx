import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Loader2, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLogin() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && user.role === "admin") navigate("/admin/dashboard");
  }, [user, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) navigate("/admin/dashboard");
    else setError(res.error || "Login failed");
  };

  return (
    <div className="min-h-screen bg-bone flex items-center justify-center px-6 grain">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="w-full max-w-md"
      >
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-ink text-bone mb-6">
            <Lock size={22} />
          </div>
          <h1 className="font-display font-extrabold tracking-tighter text-4xl text-ink">Admin Access</h1>
          <p className="text-ink-secondary mt-2">Sign in to manage your blog.</p>
        </div>

        <form onSubmit={submit} className="space-y-5" data-testid="admin-login-form">
          <div>
            <Label htmlFor="email" className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Email</Label>
            <Input id="email" type="email" data-testid="admin-email-input" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 h-12 rounded-xl border-ink/15 bg-surface focus-visible:ring-cobalt" />
          </div>
          <div>
            <Label htmlFor="password" className="font-mono-label text-xs uppercase tracking-widest text-ink-tertiary">Password</Label>
            <Input id="password" type="password" data-testid="admin-password-input" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 h-12 rounded-xl border-ink/15 bg-surface focus-visible:ring-cobalt" />
          </div>

          {error && <p className="text-sm text-red-600" data-testid="admin-login-error">{error}</p>}

          <button type="submit" disabled={loading}
            data-testid="admin-login-submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-cobalt text-white px-6 py-4 rounded-full font-medium transition-transform hover:scale-[0.98] disabled:opacity-60">
            {loading && <Loader2 size={18} className="animate-spin" />}
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
