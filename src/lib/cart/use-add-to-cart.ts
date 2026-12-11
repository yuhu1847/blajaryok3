"use client";

import { useRouter } from "next/navigation";

import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { stashPendingCourse } from "@/lib/auth/auth-service";

/**
 * Central "Add to Cart" interaction used by every Add-to-Cart button.
 *
 * - Visitor: preserves the intended course, then redirects to /login.
 * - Student: adds to their isolated cart + success feedback.
 * - Duplicates are handled consistently (friendly notice, no double add).
 */
export function useAddToCart() {
  const { user } = useAuth();
  const { addCourse } = useCart();
  const toast = useToast();
  const router = useRouter();

  return (courseId: string, courseName: string) => {
    if (!user || user.role !== "student") {
      stashPendingCourse(courseId);
      toast.info(
        "Yuk masuk dulu!",
        "Untuk menambahkan paket ke keranjang, silakan masuk atau daftar akun dulu. Paket pilihanmu otomatis kami simpan.",
      );
      router.push("/login?next=/cart");
      return;
    }

    const res = addCourse(courseId);
    if (res.ok) {
      toast.success("Masuk keranjang!", `${courseName} berhasil ditambahkan ke keranjangmu.`);
      return;
    }
    switch (res.code) {
      case "duplicate":
        toast.info(
          "Sudah ada di keranjang",
          `${courseName} sudah ada di keranjangmu. Satu pendaftaran per paket untuk saat ini.`,
        );
        break;
      case "max_qty":
        toast.info("Batas jumlah tercapai", "Jumlah maksimal untuk satu paket adalah 5.");
        break;
      case "inactive":
        toast.error("Paket tidak tersedia", `${courseName} sedang tidak aktif.`);
        break;
      default:
        toast.error("Gagal menambahkan", "Terjadi kesalahan. Coba lagi sebentar.");
    }
  };
}
