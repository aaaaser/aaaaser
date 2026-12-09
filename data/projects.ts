import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    slug: "school-inventory",
    title: {
      id: "School Inventory",
      en: "School Inventory",
    },
    excerpt: {
      id: "Aplikasi pengelolaan inventaris dan peminjaman barang sekolah agar pencatatan aset lebih tertib, transparan, dan mudah dilacak.",
      en: "A school inventory and equipment lending management app designed to keep asset tracking organized, transparent, and easy to monitor.",
    },
    description: {
      id: "School Inventory dibangun untuk membantu sekolah atau laboratorium praktik mencatat barang masuk, barang keluar, status peminjaman, serta kondisi aset secara digital. Dengan alur pencatatan yang sederhana, guru maupun pengelola sarana prasarana dapat memantau ketersediaan alat dengan cepat.",
      en: "School Inventory was built to help schools and practical laboratories digitally track incoming items, equipment loans, return status, and asset conditions. With a straightforward workflow, teachers and facility coordinators can check equipment availability quickly.",
    },
    features: {
      id: [
        "Pencatatan daftar barang dan kategori sarana sekolah",
        "Pelacakan status peminjaman dan pengembalian alat praktik",
        "Pencarian cepat berdasarkan nama barang atau kondisi",
        "Antarmuka ringkas yang mudah dipahami staf administrasi dan pengajar",
      ],
      en: [
        "Structured cataloging of school equipment and asset categories",
        "Lending and return status tracking for practical tools",
        "Fast search by item name or availability status",
        "Clean interface tailored for teachers and school administrators",
      ],
    },
    challenges: {
      id: "Pencatatan inventaris manual sering menyulitkan pelacakan alat yang sedang dipinjam atau membutuhkan perawatan berkala.",
      en: "Manual paper-based inventory logs often make it difficult to track borrowed equipment or items needing maintenance.",
    },
    solutions: {
      id: "Menyederhanakan alur pencatatan ke dalam aplikasi web terpusat dengan status barang yang jelas serta pencarian instan.",
      en: "Streamlined asset logging into a centralized web interface with clear status indicators and instant search.",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80",
    categoryKey: "education",
    category: {
      id: "Aplikasi Sekolah",
      en: "School App",
    },
    githubUrl: "https://github.com/aaaaser/inventori",
    demoUrl: null,
    technologies: ["JavaScript", "TypeScript", "Web App"],
    featured: true,
    published: true,
    displayOrder: 1,
  },
  {
    id: 2,
    slug: "smart-mts-education-app",
    title: {
      id: "Education App (Smart MTs)",
      en: "Education App (Smart MTs)",
    },
    excerpt: {
      id: "Aplikasi pendukung kegiatan pembelajaran dan administrasi pengajar di lingkungan sekolah/madrasah.",
      en: "An educational support and teacher administration application built for schools and madrasah environments.",
    },
    description: {
      id: "Smart MTs dirancang sebagai solusi digital untuk mendukung tugas administratif pengajar dan pengelolaan informasi pembelajaran secara terpusat. Fokus utamanya adalah menghadirkan pengalaman penggunaan yang praktis agar dapat langsung diadaptasi oleh lingkungan sekolah.",
      en: "Smart MTs is designed as a digital solution to support teachers' administrative tasks and centralized learning data management. Its main focus is delivering a practical workflow that schools can adopt effortlessly.",
    },
    features: {
      id: [
        "Pengelolaan data akademik dan aktivitas pembelajaran secara terstruktur",
        "Antarmuka berbasis TypeScript yang responsif untuk desktop dan perangkat seluler",
        "Navigasi modular untuk memisahkan kebutuhan pengajar dan administrasi",
        "Struktur kode yang siap dikembangkan sesuai kebutuhan masing-masing madrasah",
      ],
      en: [
        "Structured academic and classroom activity management",
        "Responsive TypeScript-based interface across desktop and mobile",
        "Modular navigation separating teaching and administrative workflows",
        "Extensible codebase tailored for school-specific adoption",
      ],
    },
    challenges: {
      id: "Kebutuhan administrasi sekolah sering kali tersebar di berbagai dokumen terpisah yang memakan waktu saat rekapitulasi.",
      en: "School administrative records are often scattered across disconnected spreadsheets, slowing down reporting.",
    },
    solutions: {
      id: "Menggabungkan alur kerja utama pengajar dalam satu aplikasi web modern dengan struktur halaman yang ringkas.",
      en: "Unified core educator workflows inside a single modern web application with a clear page structure.",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&auto=format&fit=crop&q=80",
    categoryKey: "education",
    category: {
      id: "Edukasi",
      en: "Education",
    },
    githubUrl: "https://github.com/aaaaser/smart-mts",
    demoUrl: null,
    technologies: ["TypeScript", "Next.js", "Tailwind CSS"],
    featured: true,
    published: true,
    displayOrder: 2,
  },
  {
    id: 3,
    slug: "personal-portfolio-aaaaser",
    title: {
      id: "Personal Portfolio (aaaaser)",
      en: "Personal Portfolio (aaaaser)",
    },
    excerpt: {
      id: "Website personal branding, etalase proyek digital, serta linimasa perjalanan karier dan pendidikan dwibahasa.",
      en: "Personal branding website, digital project showcase, and bilingual career and education journey timeline.",
    },
    description: {
      id: "Website portofolio pribadi ini dibangun dengan pendekatan minimalis dan cepat menggunakan Next.js App Router, TypeScript, dan Tailwind CSS. Dilengkapi dukungan dua bahasa (Indonesia & Inggris), pergantian tema terang/gelap/sistem, serta seluruh data yang tersimpan rapi di file TypeScript lokal agar ringan dan siap dideploy ke Vercel.",
      en: "This personal portfolio is built with a fast, minimalist approach using Next.js App Router, TypeScript, and Tailwind CSS. It includes full bilingual support (Indonesian & English), light/dark/system theming, and local TypeScript data modules for effortless Vercel deployment.",
    },
    features: {
      id: [
        "Sistem multibahasa penuh (Indonesia & Inggris) dengan penyimpanan preferensi di browser",
        "Theme toggle Terang, Gelap, dan Sistem tanpa flicker saat halaman dimuat",
        "Linimasa interaktif Perjalanan Saya dengan filter Pekerjaan dan Pendidikan",
        "Kartu Tech Stack dengan logo asli yang berubah warna saat diarahkan kursor",
      ],
      en: [
        "Full bilingual support (Indonesian & English) with persistent browser preference",
        "Flicker-free Light, Dark, and System theme switcher",
        "Interactive My Journey timeline with Work and Education filters",
        "Tech Stack cards featuring authentic logos with brand-colored hover highlights",
      ],
    },
    challenges: {
      id: "Menjaga konsistensi tampilan minimalis sekaligus mendukung pergantian bahasa penuh tanpa reload dan bebas hydration mismatch.",
      en: "Maintaining a cohesive minimalist UI while enabling instant client-side bilingual switching without full reloads or hydration mismatches.",
    },
    solutions: {
      id: "Menerapkan kamus terjemahan terpusat berbasis TypeScript, konteks bahasa yang aman terhadap SSR, dan data statis lokal yang terstruktur.",
      en: "Implemented a centralized TypeScript translation dictionary, hydration-safe language context, and strongly typed local data modules.",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80",
    categoryKey: "portfolio",
    category: {
      id: "Personal Branding",
      en: "Personal Branding",
    },
    githubUrl: "https://github.com/aaaaser/aaaaser",
    demoUrl: null,
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: true,
    published: true,
    displayOrder: 3,
  },
  {
    id: 4,
    slug: "ohmystream-overlay",
    title: {
      id: "OhMyStream (OMS)",
      en: "OhMyStream (OMS)",
    },
    excerpt: {
      id: "Aplikasi overlay web untuk kebutuhan livestreaming yang ringan, modern, dan mudah dikustomisasi.",
      en: "Lightweight and customizable web-based overlay application designed for livestreaming workflows.",
    },
    description: {
      id: "OhMyStream merupakan eksplorasi pembuatan overlay siaran langsung berbasis web agar kreator dapat mengatur tampilan grafis siaran langsung melalui browser maupun perangkat lunak streaming seperti OBS.",
      en: "OhMyStream is an exploration in building browser-based livestream overlays, allowing creators to configure clean broadcast graphics directly for OBS and streaming setups.",
    },
    features: {
      id: [
        "Tampilan overlay siaran langsung yang ringan untuk browser source",
        "Pengaturan elemen visual secara real-time",
        "Dukungan deployment instan melalui Vercel",
      ],
      en: [
        "Lightweight browser-source overlay rendering for live streams",
        "Real-time visual layout controls",
        "Instant web deployment powered by Vercel",
      ],
    },
    challenges: {
      id: "Menjaga tampilan overlay tetap halus dan tidak membebani performa komputer saat siaran berlangsung.",
      en: "Keeping overlay animations smooth without consuming excessive CPU/GPU resources during broadcasts.",
    },
    solutions: {
      id: "Mengoptimalkan komponen React dan utilitas CSS ringan agar rendering berjalan efisien.",
      en: "Optimized React components and lightweight CSS transitions for low-overhead rendering.",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200&auto=format&fit=crop&q=80",
    categoryKey: "tools",
    category: {
      id: "Alat Kreatif",
      en: "Creative Tools",
    },
    githubUrl: "https://github.com/aaaaser/OMS",
    demoUrl: "https://ohmystream.vercel.app",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "Vercel"],
    featured: false,
    published: true,
    displayOrder: 4,
  },
  {
    id: 5,
    slug: "flowzen",
    title: {
      id: "Flowzen",
      en: "Flowzen",
    },
    excerpt: {
      id: "Eksplorasi aplikasi produktivitas dengan fokus pada alur kerja yang tenang, tertata, dan bebas gangguan.",
      en: "Productivity web app exploration focused on calm, structured, and distraction-free daily workflows.",
    },
    description: {
      id: "Flowzen dibuat sebagai ruang eksperimen untuk menyusun alur kerja harian yang lebih teratur melalui antarmuka web modern berbasis TypeScript.",
      en: "Flowzen serves as an experiment in organizing daily work through a calm, structured TypeScript web interface.",
    },
    features: {
      id: [
        "Tata letak minimalis untuk menjaga fokus pengguna",
        "Pengelolaan daftar tugas dan prioritas harian",
        "Desain responsif untuk desktop dan perangkat seluler",
      ],
      en: [
        "Minimalist layout designed to preserve focus",
        "Daily task and priority organization",
        "Responsive experience across desktop and mobile",
      ],
    },
    challenges: {
      id: "Banyak aplikasi produktivitas justru terasa ramai dan menambah beban kognitif pengguna.",
      en: "Many productivity apps feel cluttered and add unnecessary cognitive load.",
    },
    solutions: {
      id: "Menghilangkan elemen visual berlebih dan mempertahankan kontrol utama yang paling sering digunakan.",
      en: "Removed visual clutter and kept only the core actions users need every day.",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&auto=format&fit=crop&q=80",
    categoryKey: "productivity",
    category: {
      id: "Produktivitas",
      en: "Productivity",
    },
    githubUrl: "https://github.com/aaaaser/flowzen",
    demoUrl: null,
    technologies: ["TypeScript", "React", "Tailwind CSS"],
    featured: false,
    published: true,
    displayOrder: 5,
  },
];

export function getPublishedProjects(): ProjectItem[] {
  return [...projectsData]
    .filter((p) => p.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug && p.published);
}
