"use client";

import { Eye, EyeOff, Lock, ShieldCheck, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Floating, TurtleMascot } from "@/components/shared/TurtleMascot";
import { ADMIN_CREDENTIALS } from "@/config/brand";
import { Button, Field, TextInput } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";

export default function AdminLoginPage() {
  const { loginAdmin, isAdmin, ready } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already authenticated as admin → go straight to the panel.
  if (ready && isAdmin) {
    router.replace("/admin");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Username dan kata sandi wajib diisi.");
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      const res = loginAdmin(username, password, true);
      setLoading(false);
      if (!res.ok) {
        setError(res.error ?? "Login admin gagal.");
        return;
      }
      toast.success("Login admin berhasil", "Selamat bekerja, Admin!");
      router.replace("/admin");
    }, 350);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-primary-deep via-[#1d4a35] to-charcoal px-4 py-12">
      <div className="bg-dots absolute inset-0 opacity-20" aria-hidden="true" />
      <div
        className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-sunny/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <Floating duration={3.6}>
            <TurtleMascot size={130} />
          </Floating>
          <h1 className="mt-3 font-heading text-2xl font-bold text-white">
            Admin Panel BLAJAR.YOK
          </h1>
          <p className="mt-1 text-sm text-primary-soft">
            Area khusus administrator — masuk untuk mengelola platform.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl2 border border-white/10 bg-white/95 p-6 shadow-card-hover backdrop-blur sm:p-8"
          noValidate
        >
          {error && (
            <div role="alert" className="rounded-xl border border-coral/50 bg-coral/10 px-4 py-3 text-sm font-medium text-coral-deep">
              {error}
            </div>
          )}

          <Field label="Username" htmlFor="admin-username" required>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
              <TextInput
                id="admin-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                autoComplete="username"
                className="pl-10"
              />
            </div>
          </Field>

          <Field label="Password" htmlFor="admin-password" required>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft/60" />
              <TextInput
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="pl-10 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-charcoal-soft transition hover:bg-mint hover:text-charcoal"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </Field>

          <Button type="submit" loading={loading} size="lg" className="w-full">
            <ShieldCheck className="h-4 w-4" />
            Masuk sebagai Admin
          </Button>

          <div className="rounded-xl border border-dashed border-primary-soft bg-mint/60 px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
            <p className="font-bold text-primary-deep">Kredensial demo (dokumentasi):</p>
            <p className="mt-1 font-mono">
              username: <span className="font-bold">{ADMIN_CREDENTIALS.username}</span>
              <br />
              password: <span className="font-bold">{ADMIN_CREDENTIALS.password}</span>
            </p>
            <p className="mt-1.5">
              Catatan: ini hanya autentikasi demonstrasi statis, bukan autentikasi
              produksi yang aman.
            </p>
          </div>

          <p className="text-center text-xs text-charcoal-soft">
            Bukan admin?{" "}
            <a href="/login" className="font-semibold text-primary-deep hover:underline">
              Masuk sebagai siswa
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
