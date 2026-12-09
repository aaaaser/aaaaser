import type { TimelineItem } from "@/types/portfolio";

/**
 * Data kronologis Perjalanan Saya (Pekerjaan & Pendidikan).
 * Catatan: Entri dengan `isPlaceholder: true` menggunakan penanda template yang jujur
 * agar mudah diganti dengan nama instansi atau tahun spesifik Anda sendiri.
 */
export const timelineData: TimelineItem[] = [
  {
    id: "work-001",
    type: "work",
    position: {
      id: "Pengajar Bidang Pertanian",
      en: "Agricultural Educator",
    },
    institution: {
      id: "Instansi Pendidikan Pertanian [Sesuaikan Nama Instansi]",
      en: "Agricultural Education Institution [Customize Institution Name]",
    },
    location: {
      id: "Indonesia",
      en: "Indonesia",
    },
    startDate: "2022-01",
    endDate: null,
    current: true,
    description: {
      id: "Membimbing peserta didik dalam pembelajaran teori dan praktik di bidang pertanian sekaligus mengintegrasikan pemanfaatan perangkat digital untuk mendukung proses belajar mengajar.",
      en: "Guiding students in agricultural theory and hands-on practice while integrating practical digital tools to support teaching and classroom administration.",
    },
    responsibilities: {
      id: [
        "Menyusun materi ajar dan mendampingi kegiatan praktik lapangan pertanian",
        "Mengelola evaluasi pembelajaran serta administrasi kelas secara terstruktur",
        "Memanfaatkan media visual dan alat digital sederhana untuk memperjelas konsep materi",
      ],
      en: [
        "Preparing lesson materials and supervising hands-on agricultural field practice",
        "Managing student assessments and structured classroom administration",
        "Applying visual media and practical digital tools to clarify learning concepts",
      ],
    },
    achievements: {
      id: [
        "Mengembangkan inisiatif alat bantu digital sederhana untuk mendukung pencatatan inventaris dan administrasi sekolah",
        "Menerapkan pendekatan pembelajaran terstruktur yang menggabungkan praktik pertanian dan literasi digital",
      ],
      en: [
        "Initiated lightweight digital utilities to assist school inventory tracking and teacher administration",
        "Applied structured teaching methods connecting agricultural practice with digital literacy",
      ],
    },
    technologies: [
      "Komunikasi Edukasi",
      "Desain Materi Visual",
      "Alat Digital Pendidikan",
    ],
    isPlaceholder: true,
  },
  {
    id: "work-002",
    type: "work",
    position: {
      id: "Kreator Digital & Pengembang Aplikasi Web (Eksplorasi Mandiri)",
      en: "Digital Creator & Web Application Developer (Independent Exploration)",
    },
    institution: {
      id: "Proyek Sumber Terbuka & Solusi Digital — @aaaaser",
      en: "Open-Source & Digital Solution Projects — @aaaaser",
    },
    location: {
      id: "Indonesia (Jarak Jauh)",
      en: "Indonesia (Remote)",
    },
    startDate: "2023-06",
    endDate: null,
    current: true,
    description: {
      id: "Merancang dan membangun berbagai aplikasi web untuk kebutuhan sekolah, manajemen inventaris, produktivitas, serta eksperimen antarmuka dengan pendekatan AI-assisted development.",
      en: "Designing and building web applications for school needs, inventory management, productivity, and UI experiments using AI-assisted development workflows.",
    },
    responsibilities: {
      id: [
        "Mengembangkan antarmuka web responsif menggunakan Next.js, React, TypeScript, dan Tailwind CSS",
        "Merancang struktur data aplikasi dan alur pengguna yang mudah dipahami",
        "Melakukan iterasi desain grafis dan UI/UX di Figma sebelum implementasi kode",
      ],
      en: [
        "Developing responsive web interfaces with Next.js, React, TypeScript, and Tailwind CSS",
        "Structuring clean application data models and intuitive user workflows",
        "Iterating on graphic design and UI/UX concepts in Figma prior to implementation",
      ],
    },
    achievements: {
      id: [
        "Membangun proyek School Inventory (inventori), Smart MTs, OhMyStream (OMS), dan website portofolio pribadi",
        "Menerapkan workflow Git, GitHub, dan deployment otomatis melalui Vercel",
      ],
      en: [
        "Built School Inventory (inventori), Smart MTs, OhMyStream (OMS), and personal portfolio web apps",
        "Adopted clean Git, GitHub, and automated Vercel deployment workflows",
      ],
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Figma",
      "GitHub",
      "Vercel",
    ],
    isPlaceholder: false,
  },
  {
    id: "edu-001",
    type: "education",
    institution: {
      id: "Pembelajaran Mandiri Pengembangan Web & Desain Digital",
      en: "Self-Directed Study in Web Development & Digital Design",
    },
    degree: {
      id: "Pembelajaran Berbasis Proyek",
      en: "Project-Based Learning",
    },
    major: {
      id: "Pengembangan Web, UI/UX & AI-Assisted Development",
      en: "Web Development, UI/UX & AI-Assisted Development",
    },
    location: {
      id: "Daring / Sumber Terbuka",
      en: "Online / Open Resources",
    },
    startDate: "2022",
    endDate: null,
    current: true,
    status: {
      id: "Berkelanjutan",
      en: "Ongoing",
    },
    description: {
      id: "Memperdalam pengembangan aplikasi web modern melalui dokumentasi resmi, eksperimen proyek nyata, dan eksplorasi kolaborasi bersama asisten AI seperti Google AI Studio.",
      en: "Deepening modern web development skills through official documentation, real-world project experiments, and AI-assisted workflows such as Google AI Studio.",
    },
    achievements: {
      id: [
        "Mempelajari HTML, CSS, JavaScript, TypeScript, React, Next.js, dan Tailwind CSS secara bertahap",
        "Mengeksplorasi pengelolaan basis data relasional (PostgreSQL, MySQL, Neon, Drizzle ORM) dan deployment Vercel",
      ],
      en: [
        "Progressed through HTML, CSS, JavaScript, TypeScript, React, Next.js, and Tailwind CSS",
        "Explored relational data modeling (PostgreSQL, MySQL, Neon, Drizzle ORM) and Vercel deployments",
      ],
    },
    isPlaceholder: false,
  },
  {
    id: "edu-002",
    type: "education",
    institution: {
      id: "Perguruan Tinggi Bidang Pertanian [Sesuaikan Nama Universitas]",
      en: "Agricultural University / College [Customize Institution Name]",
    },
    degree: {
      id: "Pendidikan Tinggi [Sesuaikan Jenjang, mis. S1]",
      en: "Higher Education [Customize Degree, e.g. Bachelor's]",
    },
    major: {
      id: "Ilmu Pertanian / Agroteknologi [Sesuaikan Jurusan]",
      en: "Agricultural Science / Agrotechnology [Customize Major]",
    },
    location: {
      id: "Indonesia",
      en: "Indonesia",
    },
    startDate: "2016",
    endDate: "2020",
    current: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    description: {
      id: "Menempuh pendidikan formal di bidang pertanian yang menjadi fondasi keilmuan utama dalam aktivitas pengajaran serta pendampingan praktik pertanian.",
      en: "Completed formal education in agriculture, forming the core academic foundation for teaching and practical agricultural mentoring.",
    },
    achievements: {
      id: [
        "Membangun landasan metodologi ilmiah, analisis lapangan, dan penyusunan laporan terstruktur",
        "Menyesuaikan data riwayat pendidikan formal ini secara langsung melalui data/timeline.ts",
      ],
      en: [
        "Developed foundations in scientific methodology, field observation, and structured reporting",
        "Customize these formal education details directly in data/timeline.ts",
      ],
    },
    isPlaceholder: true,
  },
];

function parseDateWeight(dateStr: string): number {
  const parts = dateStr.split("-");
  const year = Number(parts[0]) || 0;
  const month = Number(parts[1]) || 1;
  return year * 100 + month;
}

export function getSortedTimeline(filter: "all" | "work" | "education" = "all"): TimelineItem[] {
  const items =
    filter === "all"
      ? [...timelineData]
      : timelineData.filter((item) => item.type === filter);

  return items.sort((a, b) => {
    if (a.current !== b.current) {
      return a.current ? -1 : 1;
    }
    const endA = a.endDate ? parseDateWeight(a.endDate) : 999999;
    const endB = b.endDate ? parseDateWeight(b.endDate) : 999999;
    if (endA !== endB) return endB - endA;
    return parseDateWeight(b.startDate) - parseDateWeight(a.startDate);
  });
}
