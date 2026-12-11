/**
 * BLAJAR.YOK — initial demo seed data.
 *
 * Everything the demo needs to look alive on first visit: the five course
 * packages, sample microblog articles, clearly-labelled demo testimonials,
 * sample students + orders for the admin dashboard, and default site
 * settings. Bump SEED_VERSION when the shape of this data changes.
 */

import type {
  Article,
  Course,
  Order,
  OrderStatus,
  SiteSettings,
  Testimonial,
  User,
} from "@/types";
import { hashPassword } from "@/lib/auth/auth-service";

export const SEED_VERSION = "2";

/* ── Courses ───────────────────────────────────────────────── */

const seedCourses: Course[] = [
  {
    id: "crs-private-10",
    name: "Private Class — 10 Meetings",
    description:
      "Belajar lebih fokus dengan pendampingan tutor secara personal. Kurikulum disesuaikan dengan kebutuhan dan kecepatan belajarmu.",
    type: "private",
    maxStudents: 1,
    meetings: 10,
    price: 1000000,
    benefits: [
      "1 student per class",
      "Personalized learning plan",
      "Individual attention",
      "Flexible learning focus",
    ],
    status: "active",
    createdAt: "2026-01-05T08:00:00.000Z",
    updatedAt: "2026-01-05T08:00:00.000Z",
  },
  {
    id: "crs-private-20",
    name: "Private Intensive — 20 Meetings",
    description:
      "Pendampingan personal dengan durasi lebih panjang untuk melatih konsistensi dan mempercepat kemajuan belajarmu.",
    type: "private",
    maxStudents: 1,
    meetings: 20,
    price: 1850000,
    benefits: [
      "1 student per class",
      "20 meetings for deeper practice",
      "Personalized learning plan",
      "Priority flexible schedule",
    ],
    status: "active",
    createdAt: "2026-01-05T08:00:00.000Z",
    updatedAt: "2026-01-05T08:00:00.000Z",
  },
  {
    id: "crs-semiprivate-20",
    name: "Semi-Private Class — 20 Meetings",
    description:
      "Belajar bersama teman dalam kelompok kecil dengan suasana interaktif. Harga tertera per siswa.",
    type: "semi-private",
    maxStudents: 3,
    meetings: 20,
    price: 800000,
    benefits: [
      "2–3 students per group",
      "Collaborative learning",
      "Interactive practice",
      "Focused group learning",
      "Price is per student",
    ],
    status: "active",
    createdAt: "2026-01-05T08:00:00.000Z",
    updatedAt: "2026-01-05T08:00:00.000Z",
  },
  {
    id: "crs-regular-10",
    name: "Regular Class — 10 Meetings",
    description:
      "Belajar bersama teman baru, berlatih bersama, dan berkembang bersama dalam kelas yang suportif.",
    type: "regular",
    maxStudents: 7,
    meetings: 10,
    price: 300000,
    benefits: [
      "5–7 students per class",
      "Group learning",
      "Interactive discussion",
      "Collaborative activities",
    ],
    status: "active",
    createdAt: "2026-01-05T08:00:00.000Z",
    updatedAt: "2026-01-05T08:00:00.000Z",
  },
  {
    id: "crs-regular-20",
    name: "Regular Class — 20 Meetings",
    description:
      "Paket kelas reguler dengan 20 pertemuan untuk membangun kebiasaan belajar yang konsisten.",
    type: "regular",
    maxStudents: 7,
    meetings: 20,
    price: 550000,
    benefits: [
      "5–7 students per class",
      "20 meetings for steady progress",
      "Interactive discussion",
      "Collaborative activities",
    ],
    status: "active",
    createdAt: "2026-01-05T08:00:00.000Z",
    updatedAt: "2026-01-05T08:00:00.000Z",
  },
];

/* ── Sample users (clearly marked as sample data) ──────────── */

const sampleUsers: User[] = [
  {
    id: "usr-demo",
    fullName: "Demo Student",
    email: "demo.student@blajaryok.id",
    passwordHash: hashPassword("Student@123"),
    phoneNumber: "0812-3456-7890",
    role: "student",
    accountStatus: "active",
    createdAt: "2026-01-15T09:00:00.000Z",
    updatedAt: "2026-01-15T09:00:00.000Z",
  },
  {
    id: "usr-sample-1",
    fullName: "Andi Pratama",
    email: "andi.pratama@example.com",
    passwordHash: hashPassword("sample-pass-01"),
    role: "student",
    accountStatus: "active",
    isSampleData: true,
    createdAt: "2026-03-02T10:15:00.000Z",
    updatedAt: "2026-03-02T10:15:00.000Z",
  },
  {
    id: "usr-sample-2",
    fullName: "Sari Wulandari",
    email: "sari.wulandari@example.com",
    passwordHash: hashPassword("sample-pass-02"),
    phoneNumber: "0821-1111-2222",
    role: "student",
    accountStatus: "active",
    isSampleData: true,
    createdAt: "2026-04-18T14:30:00.000Z",
    updatedAt: "2026-04-18T14:30:00.000Z",
  },
  {
    id: "usr-sample-3",
    fullName: "Bima Nugroho",
    email: "bima.nugroho@example.com",
    passwordHash: hashPassword("sample-pass-03"),
    role: "student",
    accountStatus: "active",
    isSampleData: true,
    createdAt: "2026-07-09T11:45:00.000Z",
    updatedAt: "2026-07-09T11:45:00.000Z",
  },
  {
    id: "usr-sample-4",
    fullName: "Clara Tanaka",
    email: "clara.tanaka@example.com",
    passwordHash: hashPassword("sample-pass-04"),
    phoneNumber: "0838-3333-4444",
    role: "student",
    accountStatus: "inactive",
    isSampleData: true,
    createdAt: "2026-09-27T16:20:00.000Z",
    updatedAt: "2026-11-02T09:00:00.000Z",
  },
];

/* ── Sample orders (for admin & demo-student views) ────────── */

function item(course: Course, quantity = 1) {
  return {
    courseId: course.id,
    name: course.name,
    type: course.type,
    meetings: course.meetings,
    maxStudents: course.maxStudents,
    price: course.price,
    quantity,
  };
}

function makeOrder(
  id: string,
  userId: string,
  items: Order["items"],
  status: OrderStatus,
  createdAt: string,
  notes?: string,
): Order {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    id,
    userId,
    items,
    subtotal,
    total: subtotal,
    status,
    notes,
    createdAt,
    updatedAt: createdAt,
  };
}

const sampleOrders: Order[] = [
  makeOrder(
    "BY-260812-M4K7",
    "usr-demo",
    [item(seedCourses[0])],
    "confirmed",
    "2026-08-12T10:00:00.000Z",
    "Sample data — fokus persiapan IELTS.",
  ),
  makeOrder(
    "BY-261001-P2X9",
    "usr-demo",
    [item(seedCourses[4])],
    "paid",
    "2026-10-01T13:30:00.000Z",
  ),
  makeOrder(
    "BY-261128-T6R3",
    "usr-demo",
    [item(seedCourses[1])],
    "pending",
    "2026-11-28T08:20:00.000Z",
  ),
  makeOrder(
    "BY-261015-C8J2",
    "usr-sample-1",
    [item(seedCourses[2], 2)],
    "confirmed",
    "2026-10-15T09:10:00.000Z",
    "Sample data — untuk dua orang.",
  ),
  makeOrder(
    "BY-261020-D5L8",
    "usr-sample-2",
    [item(seedCourses[1])],
    "paid",
    "2026-10-20T15:45:00.000Z",
  ),
  makeOrder(
    "BY-261107-E9N4",
    "usr-sample-3",
    [item(seedCourses[3])],
    "pending",
    "2026-12-07T19:00:00.000Z",
  ),
  makeOrder(
    "BY-261025-F3Q6",
    "usr-sample-4",
    [item(seedCourses[2])],
    "cancelled",
    "2026-10-25T11:25:00.000Z",
  ),
];

/* ── Microblog articles ────────────────────────────────────── */

const seedArticles: Article[] = [
  {
    id: "art-001",
    title: "5 Simple Ways to Improve Your English Speaking",
    description:
      "Speaking sering jadi bagian paling menegangkan. Berikut lima cara sederhana yang bisa kamu coba mulai hari ini.",
    content: `Banyak pembelajar merasa grammar-nya sudah lumayan, tapi begitu harus bicara, semua kata "kabur". Tenang — itu normal. Speaking adalah skill motorik: butuh latihan rutin, bukan sekadar dipahami. Berikut lima cara sederhana untuk melatihnya.

1. Berbicara dengan dirimu sendiri. Ceritakan aktivitasmu dalam bahasa Inggris sambil beraktivitas. "I'm making coffee. The water is boiling." Konyol? Sedikit. Efektif? Sangat, karena kamu melatih otot bicara tanpa rasa takut dihakimi.

2. Shadowing. Pilih video pendek atau lagu favoritmu, dengarkan satu kalimat, lalu tirukan intonasi dan ritmenya secepat mungkin. Teknik ini melatih pronunciation sekaligus listening.

3. Hafalkan frasa, bukan kata tunggal. "Could you say that again, please?" jauh lebih siap pakai daripada hanya hafal kata "again". Buat buku kecil berisi frasa yang sering dipakai.

4. Rekam suaramu. Rekam dirimu menjawab satu pertanyaan sederhana setiap hari, lalu dengarkan kembali. Dalam dua minggu kamu akan terkejut melihat perkembangannya.

5. Cari partner latihan. Kelas Semi-Private atau Regular di BLAJAR.YOK dirancang untuk ini — kamu berlatih percakapan nyata bersama teman dalam kelompok kecil yang aman.

Ingat, pelan-pelan, yang penting makin jago!`,
    publicationDate: "2026-11-02T09:00:00.000Z",
    status: "published",
    createdAt: "2026-11-02T09:00:00.000Z",
    updatedAt: "2026-11-02T09:00:00.000Z",
  },
  {
    id: "art-002",
    title: "Common English Grammar Mistakes (and How to Fix Them)",
    description:
      "'I am agree' atau 'everybody are'? Yuk, kenali beberapa kesalahan grammar yang paling sering muncul dan cara memperbaikinya.",
    content: `Kesalahan grammar itu bagian dari proses belajar — bukan tanda kamu gagal. Berikut beberapa yang paling sering kami temui di kelas:

1. "I am agree" → "I agree". Agree adalah verb, jadi tidak butuh to be. Ucapkan "I agree" atau "I don't agree".

2. "Everybody are happy" → "Everybody is happy". Kata seperti everybody, everyone, nobody, each adalah singular.

3. "I didn't went" → "I didn't go". Setelah did/didn't, kata kerja kembali ke bentuk dasar.

4. "He good at math" → "He is good at math". Jangan lupa to be untuk kalimat deskripsi.

5. "I have 20 years old" → "I am 20 years old". Umur memakai to be, bukan have.

Tips memperbaikinya: jangan menghafal semua aturan sekaligus. Pilih satu kesalahan yang paling sering kamu lakukan, fokus perbaiki selama seminggu, lalu lanjut ke kesalahan berikutnya. Konsisten lebih penting daripada cepat.

Di kelas BLAJAR.YOK, grammar diajarkan bertahap lewat konteks percakapan sehari-hari, bukan lewat daftar aturan yang menakutkan.`,
    publicationDate: "2026-11-18T09:00:00.000Z",
    status: "published",
    createdAt: "2026-11-18T09:00:00.000Z",
    updatedAt: "2026-11-18T09:00:00.000Z",
  },
  {
    id: "art-003",
    title: "Why Consistency Matters in Learning English",
    description:
      "Belajar 15 menit setiap hari ternyata lebih ampuh daripada 3 jam sekali sepekan. Ini alasannya.",
    content: `Kakak-kakak kura-kura memang lambat, tapi karena terus melangkah, mereka sampai tujuan. Belajar bahasa Inggris bekerja dengan cara yang sama.

Otak membentuk kebiasaan bahasa melalui paparan berulang. Memahami 15 menit setiap hari memberi otakmu "sinyal" yang jauh lebih sering dibanding 3 jam di akhir pekan — dan sinyal yang sering itulah yang menempel.

Tiga cara membangun konsistensi:

1. Turunkan targetnya. Daripada "belajar 1 jam tiap hari", mulai dari "10 menit tiap hari". Target kecil yang tercapai membangun momentum.

2. Tempelkan pada kebiasaan lama. Latihan vocabulary sambil sarapan, listening sambil menyeberang transportasi umum, atau review grammar sebelum tidur.

3. Ukur kemajuanmu, bukan kesempurnaanmu. Simpan catatan kata baru, rekam suaramu tiap bulan, atau gunakan jurnal belajar sederhana.

Di BLAJAR.YOK, kami percaya setiap orang punya kecepatan belajar berbeda. Karena itu paket-paket kami fleksibel — kamu yang menentukan ritmemu. Pelan-pelan, yang penting makin jago!`,
    publicationDate: "2026-11-26T09:00:00.000Z",
    status: "published",
    createdAt: "2026-11-26T09:00:00.000Z",
    updatedAt: "2026-11-26T09:00:00.000Z",
  },
  {
    id: "art-004",
    title: "Daily English Vocabulary: Words You Can Use Today",
    description:
      "Perkaya kosakata harianmu dengan kata-kata yang benar-benar sering dipakai dalam percakapan sehari-hari.",
    content: `Mempelajari kata yang benar-benar dipakai jauh lebih berguna daripada menghafal daftar kata abstrak. Berikut kata-kata yang muncul terus-menerus dalam percakapan natural:

1. Actually — dipakai untuk menambah atau meluruskan informasi. "Actually, I've never tried sushi."

2. Basically — untuk menyederhanakan penjelasan. "Basically, you just press this button."

3. Grab — versi santai dari get/take. "Let's grab some coffee." / "Grab a seat."

4. Hang out — menghabiskan waktu bersama. "Do you want to hang out this weekend?"

5. Kind of / sort of — pelunakan pernyataan. "I'm kind of tired today."

6. Hang on — tunggu sebentar. "Hang on, I'll check my schedule."

7. No worries — jawaban santai untuk "sorry/thanks". "Sorry I'm late!" — "No worries!"

Cara menguasainya cepat: setiap kata, buat SATU kalimat tentang hidupmu sendiri. "I'm kind of excited about my English class tomorrow." Kata yang terhubung dengan pengalaman pribadi jauh lebih mudah diingat.

Selamat berlatih — dan jangan lupa, kosakata tumbuh paling cepat saat kamu memakainya dalam percakapan!`,
    publicationDate: "2026-12-03T09:00:00.000Z",
    status: "published",
    createdAt: "2026-12-03T09:00:00.000Z",
    updatedAt: "2026-12-03T09:00:00.000Z",
  },
];

/* ── Demo testimonials (clearly labelled) ──────────────────── */

const seedTestimonials: Testimonial[] = [
  {
    id: "tst-001",
    name: "Demo — Sari W., University Student",
    content:
      "Kelas Semi-Private-nya seru banget, kelompoknya kecil jadi semua orang kebagian bicara. Grammar yang dulu bikin bingung sekarang jadi masuk akal.",
    rating: 5,
    status: "published",
    isDemoContent: true,
    createdAt: "2026-09-10T09:00:00.000Z",
    updatedAt: "2026-09-10T09:00:00.000Z",
  },
  {
    id: "tst-002",
    name: "Demo — Andi P., Fresh Graduate",
    content:
      "Awalnya males karena takut dihakimi, ternyata suasananya santai. Tutor di Private Class sabar banget dan materinya disesuaikan sama tujuan saya untuk interview kerja.",
    rating: 5,
    status: "published",
    isDemoContent: true,
    createdAt: "2026-10-05T09:00:00.000Z",
    updatedAt: "2026-10-05T09:00:00.000Z",
  },
  {
    id: "tst-003",
    name: "Demo — Clara T., Young Professional",
    content:
      "Jadwalnya fleksibel, bisa sambil kerja. Harga paket Regular-nya juga bersahabat buat yang masih hemat. Recommended untuk pemula!",
    rating: 4,
    status: "published",
    isDemoContent: true,
    createdAt: "2026-10-22T09:00:00.000Z",
    updatedAt: "2026-10-22T09:00:00.000Z",
  },
];

/* ── Default site settings ─────────────────────────────────── */

const defaultSettings: SiteSettings = {
  brandName: "BLAJAR.YOK",
  tagline: "Belajar English, Grow with Confidence!",
  mainTagline: "Pelan-Pelan, Yang Penting Makin Jago!",
  heroHeadline: "Level Up Your English, Start Your Journey with BLAJAR.YOK!",
  heroDescription:
    "Belajar bahasa Inggris jadi lebih mudah, fleksibel, dan menyenangkan. Pilih kelas Private, Semi-Private, atau Regular sesuai kebutuhanmu, dan mulai bangun kepercayaan diri dalam berbahasa Inggris.",
  aboutTitle: "Kenalan dengan BLAJAR.YOK!",
  aboutDescription:
    "BLAJAR.YOK hadir untuk membantu siapa saja belajar bahasa Inggris dengan metode yang lebih fleksibel dan menyenangkan. Kami percaya setiap orang memiliki kecepatan belajar yang berbeda, dan setiap proses kecil adalah bagian dari kemajuan.",
  contactEmail: "hello@blajaryok.id",
  contactPhone: "+62 812-0000-0000",
  contactAddress: "Jakarta, Indonesia — address will be updated soon",
  socialInstagram: "",
  socialYoutube: "",
  socialTiktok: "",
  allowMultipleEnrollment: false,
};

/* ── Seeder ────────────────────────────────────────────────── */

export const SEED_FALLBACKS = {
  courses: seedCourses,
  users: sampleUsers,
  orders: sampleOrders,
  articles: seedArticles,
  testimonials: seedTestimonials,
  settings: defaultSettings,
};
