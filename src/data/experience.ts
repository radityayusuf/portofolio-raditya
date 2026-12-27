type Achievement = { text: string; detail?: string };

type Education = {
  id: number;
  institution: string;
  degree: string;
  period: string;
  location: string;
  achievements: Achievement[];
};

type Experience = {
  id: number;
  title: string;
  role: string;
  /** Shown as a pill; leave out when unknown. */
  period?: string;
  location?: string;
  description: string[];
  images: string[];
};

export const education: Education[] = [
  {
    id: 1,
    institution: "Universitas Jenderal Soedirman",
    degree: "S1 Informatika (IPK: 3.83/4.00)",
    period: "Target Lulus: Maret 2027",
    location: "Purwokerto, Indonesia",
    achievements: [
      { text: "Penerima Beasiswa BSI Scholarship Inspirasi Batch 4 (2024)" },
      { text: "Finalis Gelora PKM FT Kategori Entrepreneurship (2024)" },
      {
        text: "Sebagai author pada The Eleventh International Conference on Informatics and Computing (ICIC), Universitas Atma Jaya Yogyakarta, 8–9 Oktober 2026",
        detail: "A Dual-Agent LLM Architecture with Multimodal RAG for Adaptive E-Learning and Socratic Mentorship: A Case Study on Amania.id"
      }
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: "PT Pertamina (Persero) RU IV Cilacap",
    role: "IT Support & Software Engineering Intern",
    period: "Juli 2025 - Agustus 2025",
    location: "Cilacap, Indonesia",
    description: [
      "Mengembangkan sistem helpdesk berbasis web menggunakan PHP untuk mengoptimalkan permintaan hardware internal, mempercepat respons dukungan teknis hingga 25%.",
      "Mengkatalogkan endpoint hardware ke dalam dashboard terpusat, meningkatkan kemampuan monitoring aset jaringan untuk melacak 500+ perangkat korporat dengan akurasi data 100%.",
      "Mengimplementasikan solusi feature engineering untuk alur kerja IT, mengurangi keterlambatan pelaporan insiden sistem internal hingga 40%."
    ],
    images: [
      "/images/experience/pertamina-1.jpeg",
      "/images/experience/pertamina-2.jpeg"
    ]
  },
  {
    id: 2,
    title: "Komisi Pemilihan Umum (KPU Banyumas)",
    role: "Anggota Kelompok Penyelenggara Pemungutan Suara (KPPS)",
    period: "Februari 2024 & November 2024",
    location: "Banyumas, Indonesia",
    description: [
      "Mengelola logistik pemungutan suara, distribusi surat suara, dan verifikasi identitas untuk 300+ pemilih lokal pada Pemilu 2024 dan Pemilihan Kepala Daerah Jawa Tengah.",
      "Berkoordinasi dengan tim beranggotakan 7 orang untuk melaksanakan penyelenggaraan TPS dan entri data penghitungan suara secara real-time, memastikan kepatuhan 100% terhadap regulasi nasional."
    ],
    images: [
      "/images/experience/kpu-1.jpeg",
      "/images/experience/kpu-2.jpeg"
    ]
  },
  {
    id: 3,
    title: "Seminar Nasional Informatika dan Komputer (SENIKO)",
    role: "Presenter Paper",
    description: [
      "Mempresentasikan paper tentang chatbot berbasis RAG hibrida untuk layanan informasi Amania, platform yang menyatukan webinar, e-product premium, dan kursus daring.",
      "Memaparkan arsitektur RAG hibrida, kebijakan eskalasi, dan protokol evaluasi agar pertanyaan seputar katalog dan status transaksi dapat dijawab secara faktual."
    ],
    images: [
      "/images/experience/seniko-1.jpeg"
    ]
  }
];

export const organizations = [
  {
    id: 1,
    title: "UKM Sepakbola Unsoed FC",
    role: "Staff Sekretaris",
    period: "2025 - 2026",
    location: "Purwokerto, Indonesia",
    description: [
      "Menangani dokumentasi organisasi resmi dan korespondensi formal, mengelola 50+ berkas administratif untuk mendukung operasional klub.",
      "Memelihara database keanggotaan internal menggunakan Microsoft Excel, meningkatkan kecepatan pengambilan data hingga 30% untuk 100+ atlet aktif."
    ],
    images: [
      "/images/experience/unsoedfc-1.jpeg",
      "/images/experience/unsoedfc-2.jpeg"
    ]
  },
  {
    id: 2,
    title: "Universitas Jenderal Soedirman (Program KKN)",
    role: "Anggota Divisi Lingkungan",
    period: "Januari 2026 - Februari 2026",
    location: "Kebumen, Indonesia",
    description: [
      "Menyelenggarakan dan menyampaikan penyuluhan lapangan tentang program lingkungan, melibatkan langsung 150+ warga di tingkat kecamatan.",
      "Berkolaborasi dalam tim multidisiplin beranggotakan 10 mahasiswa untuk melaksanakan rencana pembangunan masyarakat, berhasil menyelesaikan 5 program infrastruktur berbasis komunitas."
    ],
    images: [
      "/images/experience/kkn-1.jpeg",
      "/images/experience/kkn-2.jpeg"
    ]
  }
];
