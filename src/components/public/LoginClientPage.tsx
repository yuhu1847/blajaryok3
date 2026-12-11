"use client";

import { Eye, EyeOff, LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { AuthError, AuthShell, AuthSwitch } from "@/components/public/AuthShell";
import { DEMO_STUDENT_CREDENTIALS } from "@/config/brand";
import { Button, Field, TextInput } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { popPendingCourse } from "@/lib/auth/auth-service";
import { readData, StorageKeys } from "@/lib/storage/db";
import type { Course } from "@/types";

function LoginForm() {
  const { loginStudent } = useAuth();
  const { addCourse } = useCart();
  const toast = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }
    setLoading(true);

    // Small delay so the loading state is perceivable.
    window.setTimeout(() => {
      const res = loginStudent(email, password, remember);
      if (!res.ok) {
        setError(res.error ?? "Gagal masuk.");
        setLoading(false);
        return;
      }

      // Honor a stashed "add to cart" intent from before the redirect.
      const pending = popPendingCourse();
      if (pending) {
        const courses = readData<Course[]>(StorageKeys.courses, []);
        const course = courses.find((c) => c.id === pending);
        const added = addCourse(pending);
        if (added.ok && course) {
          toast.success(
            "Login berhasil!",
            `${course.name} langsung dimasukkan ke keranjangmu.`,
          );
        } else {
          toast.success("Login berhasil!", "Selamat datang kembali di BLAJAR.YOK.");
        }
        router.push("/cart");
        return;
      }

      toast.success("Login berhasil!", "Selamat datang kembali di BLAJAR.YOK.");
      const next = searchParams.get("next");
      router.push(next && next.startsWith("/") ? next : "/dashboard");
    }, 350);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && <AuthError message={error} />}

      <Field label="Email Address" htmlFor="email" required>
        <TextInput
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>

      <Field label="Password" htmlFor="password" required>
        <div className="relative">
          <TextInput
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Kata sandimu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pr-11"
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

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-charcoal-soft">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-mint-deep accent-[#438B62]"
          />
          Ingat sesi saya
        </label>
        <Link href="/forgot-password" className="text-sm font-semibold text-primary-deep hover:underline">
          Forgot Password?
        </Link>
      </div>

      <Button type="submit" loading={loading} className="w-full" size="lg">
        <LogIn className="h-4 w-4" />
        Login
      </Button>

      <AuthSwitch text="Belum punya akun?" href="/register" linkText="Register Now" />

      <div className="rounded-xl border border-dashed border-primary-soft bg-mint/60 px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
        <p className="font-bold text-primary-deep">Akun demo untuk mencoba fitur siswa:</p>
        <p className="mt-1">
          Email: <span className="font-mono font-semibold">{DEMO_STUDENT_CREDENTIALS.email}</span>
          <br />
          Password: <span className="font-mono font-semibold">{DEMO_STUDENT_CREDENTIALS.password}</span>
        </p>
      </div>
    </form>
  );
}

export default function LoginClientPage() {
  return (
    <AuthShell
      title="Selamat Datang Kembali!"
      subtitle="Masuk untuk melanjutkan belajar dan mengatur pendaftaran kursusmu."
      bubbleText="Hi, welcome!"
    >
      <LoginForm />
    </AuthShell>
  );
}
