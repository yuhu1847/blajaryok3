"use client";

import { Eye, EyeOff, UserRoundPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthError, AuthShell, AuthSwitch } from "@/components/public/AuthShell";
import { Button, Field, TextInput } from "@/components/shared/ui";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { popPendingCourse } from "@/lib/auth/auth-service";
import { readData, StorageKeys } from "@/lib/storage/db";
import { validateRegistration, type RegistrationForm } from "@/lib/validation";
import type { Course } from "@/types";

function RegisterForm() {
  const { registerStudent } = useAuth();
  const { addCourse } = useCart();
  const toast = useToast();
  const router = useRouter();

  const [form, setForm] = useState<RegistrationForm>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (field: keyof RegistrationForm) => (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError("");
    const fieldErrors = validateRegistration(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setLoading(true);
    window.setTimeout(() => {
      const res = registerStudent(
        {
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          phoneNumber: form.phoneNumber,
        },
        true,
      );
      if (!res.ok) {
        setGlobalError(res.error ?? "Pendaftaran gagal.");
        setLoading(false);
        return;
      }

      const pending = popPendingCourse();
      if (pending) {
        const courses = readData<Course[]>(StorageKeys.courses, []);
        const course = courses.find((c) => c.id === pending);
        const added = addCourse(pending);
        if (added.ok && course) {
          toast.success(
            "Akun berhasil dibuat!",
            `${course.name} langsung dimasukkan ke keranjangmu.`,
          );
        } else {
          toast.success("Akun berhasil dibuat!", "Selamat datang di BLAJAR.YOK!");
        }
        router.push("/cart");
        return;
      }

      toast.success(
        "Akun berhasil dibuat!",
        "Selamat datang di BLAJAR.YOK — yuk pilih paket kelas pertamamu!",
      );
      router.push("/dashboard");
    }, 400);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {globalError && <AuthError message={globalError} />}

      <Field label="Full Name" htmlFor="fullName" required error={errors.fullName}>
        <TextInput
          id="fullName"
          autoComplete="name"
          placeholder="Nama lengkapmu"
          value={form.fullName}
          onChange={set("fullName")}
          aria-invalid={!!errors.fullName}
        />
      </Field>

      <Field label="Email Address" htmlFor="reg-email" required error={errors.email}>
        <TextInput
          id="reg-email"
          type="email"
          autoComplete="email"
          placeholder="nama@email.com"
          value={form.email}
          onChange={set("email")}
          aria-invalid={!!errors.email}
        />
      </Field>

      <Field
        label="Password"
        htmlFor="reg-password"
        required
        error={errors.password}
        hint="Minimal 8 karakter."
      >
        <div className="relative">
          <TextInput
            id="reg-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Buat kata sandi"
            value={form.password}
            onChange={set("password")}
            className="pr-11"
            aria-invalid={!!errors.password}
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

      <Field
        label="Confirm Password"
        htmlFor="confirm-password"
        required
        error={errors.confirmPassword}
      >
        <TextInput
          id="confirm-password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Ulangi kata sandi"
          value={form.confirmPassword}
          onChange={set("confirmPassword")}
          aria-invalid={!!errors.confirmPassword}
        />
      </Field>

      <Field
        label="Phone Number"
        htmlFor="phone"
        error={errors.phoneNumber}
        hint="Opsional — membantu admin menghubungimu terkait kelas."
      >
        <TextInput
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="08xx-xxxx-xxxx"
          value={form.phoneNumber}
          onChange={set("phoneNumber")}
          aria-invalid={!!errors.phoneNumber}
        />
      </Field>

      <Button type="submit" loading={loading} className="w-full" size="lg">
        <UserRoundPlus className="h-4 w-4" />
        Create Account
      </Button>

      <AuthSwitch text="Sudah punya akun?" href="/login" linkText="Login di sini" />

      <p className="text-center text-[11px] leading-relaxed text-charcoal-soft/70">
        Demo platform: akun tersimpan di browser ini (localStorage), bukan di server.
        Jangan gunakan kata sandi asli yang kamu pakai di tempat lain.
      </p>
    </form>
  );
}

export default function RegisterClientPage() {
  return (
    <AuthShell
      title="Buat Akun Baru"
      subtitle="Gratis, cepat, dan langsung bisa mulai memilih paket kelas."
      bubbleText="Let's go!"
    >
      <RegisterForm />
    </AuthShell>
  );
}
