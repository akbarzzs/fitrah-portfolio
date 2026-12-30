export type Language = 'id' | 'en';

export function isLanguage(value: string): value is Language {
  return value === 'id' || value === 'en';
}

export const dictionary = {
  id: {
    nav: {
      home: "Beranda",
      services: "Layanan",
      about: "Profil",
      experience: "Tahap Kerja",
      blog: "Blog",
      contact: "Kontak",
      logoText: "S Consulting",
      logoTagline: "Konsultan SOP & Job Description",
      navigationLabel: "Navigasi utama",
      menu: "Buka navigasi",
      closeMenu: "Tutup navigasi",
      switchLanguage: "Ganti bahasa",
    },
    hero: {
      badge: "Jasa Pembuatan SOP & Job Description Perusahaan",
      titleMain: "Bisnis Tetap Jalan Mulus,",
      titleHighlight: "Bahkan Saat Anda Liburan.",
      desc: "Hentikan ketergantungan operasional pada figur tertentu. Kami bantu bangun SOP terstruktur, praktis, dan siap dieksekusi tim tanpa perlu Anda awasi 24/7.",
      ctaPrimary: "Konsultasi Sekarang",
      widgetImageAlt: "Konsultan menunjuk diagram tahapan pengembangan SOP di papan tulis",
    },
    services: {
      title: "Jasa SOP & Job Description",
      desc: "Pendekatan komprehensif untuk merapikan dan memodernisasi sistem operasional bisnis Anda.",
      items: [
        {
          title: "Penyusunan SOP End-to-End",
          desc: "Pembuatan dokumen SOP lengkap, Flowchart alur kerja, dan Instruksi Kerja (IK) yang disesuaikan 100% dengan kondisi nyata perusahaan Anda.",
        },
        {
          title: "Penyusunan Job Description",
          desc: "Merumuskan tujuan jabatan, tugas, wewenang, dan tanggung jawab tiap posisi agar peran karyawan jelas dan tidak saling tumpang tindih.",
        },
        {
          title: "Audit Process & Bottleneck",
          desc: "Membedah alur operasional saat ini untuk mendeteksi potensi pemborosan biaya, kebocoran sistem, dan keterlambatan kerja karyawan.",
        },
        {
          title: "Pendampingan & Training Tim",
          desc: "Kami tidak hanya menyerahkan dokumen, tapi juga melatih dan mensimulasikan SOP langsung ke tim karyawan Anda hingga mahir.",
        },
      ],
    },
    about: {
      badge: "Tentang Konsultan",
      industriesTitle: "Bidang Pengalaman",
      industries: [
        { name: "Koperasi", desc: "SOP simpan pinjam, keanggotaan, dan pelaporan pengurus." },
        { name: "Perhotelan", desc: "SOP front office, housekeeping, dan layanan tamu." },
        { name: "Retail", desc: "SOP kasir, stok gudang, dan pelayanan toko." },
        { name: "Tourism", desc: "SOP reservasi, operasional tur, dan penanganan keluhan." },
        { name: "Startup", desc: "Alur kerja dan job description untuk tim yang bertumbuh." },
      ],
      industriesNote: "Bidang Anda belum ada?",
      industriesCta: "Diskusikan dengan kami",
      titlePart1: "Ditangani Langsung oleh",
      titlePart2: "Praktisi Berpengalaman.",
      desc: "SOP yang baik tidak lahir dari template internet, melainkan dari pengalaman di lapangan. Sistem Anda dirancang oleh praktisi yang berpengalaman di bidang Koperasi, Perhotelan, Retail, Tourism, Startup, dan bidang sejenis.",
      point1Title: "Pengalaman Lintas Industri",
      point1Desc: "Menyesuaikan alur kerja dengan karakter dan skala bisnis di bidang Anda.",
      point2Title: "Fokus pada Eksekusi SDM",
      point2Desc: "Merancang SOP yang humanis, mudah dipahami karyawan, dan minim resistensi saat diterapkan.",
    },
    experience: {
      title: "4 Tahap Kerja Kami",
      desc: "Prosedur terstruktur untuk memastikan SOP yang dibuat benar-benar dapat dieksekusi di lapangan.",
      items: [
        { step: "01", role: "Observasi & Pemetaan", desc: "Menggali proses kerja aktual dari Manajemen hingga Staf Lapangan untuk memahami alur bisnis.", tags: ["Wawancara", "Pemetaan Proses"] },
        { step: "02", role: "Drafting & Flowchart", desc: "Penyusunan draf SOP, diagram alur kerja, dan penentuan Key Performance Indicators (KPI).", tags: ["Draf SOP", "Deskripsi Pekerjaan"] },
        { step: "03", role: "Simulasi & Validasi", desc: "Uji coba draf SOP bersama tim operasional untuk memastikan kepraktisan dan menyerap masukan.", tags: ["Uji Coba", "Persetujuan"] },
        { step: "04", role: "Handover & Training", desc: "Penyerahan cetak & digital dokumen SOP, dilanjutkan dengan sesi sosialisasi kepada karyawan.", tags: ["Dokumen Final", "Peluncuran"] },
      ],
    },
    blog: {
      title: "Edukasi & Insight Manajemen",
      desc: "Panduan praktis seputar pengelolaan operasional, manajemen SDM, dan efisiensi bisnis.",
      viewAll: "Lihat Semua Artikel",
      featured: "Artikel Utama",
      readFull: "Baca Artikel Lengkap →",
      readMore: "Baca Selengkapnya →",
      searchPlaceholder: "Cari artikel...",
      noResults: "Tidak ada artikel yang cocok dengan pencarian Anda.",
      category: "Artikel",
    },
    faq: {
      title: "Pertanyaan Seputar SOP",
      desc: "Pertanyaan yang sering muncul seputar penyusunan SOP dan Job Description.",
    },
    contact: {
      title: "Siap Merapikan Sistem Operasional Bisnis Anda?",
      desc: "Mari diskusikan kendala operasional perusahaan Anda. Kami siap memberikan penawaran program konsultasi SOP terbaik.",
      whatsappBtn: "Konsultasi via WhatsApp",
      privacy: "Kebijakan Privasi",
    },
    contactForm: {
      successTitle: "Pesan Terkirim!",
      successMessage: "Terima kasih telah menghubungi. Kami akan segera membalas email Anda.",
      sendAnother: "Kirim Pesan Lain",
      name: "Nama / Perusahaan",
      email: "Email Bisnis",
      whatsapp: "Nomor WhatsApp (opsional)",
      whatsappPlaceholder: "Contoh: 0812 3456 7890",
      errorWhatsApp: "Atau kirim lewat WhatsApp",
      message: "Pesan / Kebutuhan",
      namePlaceholder: "Nama Anda",
      emailPlaceholder: "Masukkan alamat email Anda",
      messagePlaceholder: "Ceritakan detail proyek Anda...",
      submit: "Kirim Pesan",
      submitting: "Mengirim...",
      error: "Pesan belum dapat dikirim. Silakan coba lagi.",
      honeypotLabel: "Jangan isi kolom ini jika Anda manusia:",
      privacyNote: "Data Anda hanya dipakai untuk menindaklanjuti konsultasi.",
    },
    articleAuthorRole: "Konsultan SOP & Sistem Operasional",
    backToTop: "Kembali ke atas",
    floatingWhatsApp: {
      label: "Chat melalui WhatsApp",
      message: "Halo tim S Consulting, saya ingin berdiskusi tentang sistem operasional bisnis.",
    },
    errorPage: {
      title: "Terjadi Kendala",
      description: "Maaf, halaman ini gagal dimuat. Silakan coba lagi, atau hubungi kami langsung jika masalah berlanjut.",
      retry: "Coba Lagi",
      home: "Kembali ke Beranda",
    },
    notFound: {
      title: "Halaman Tidak Ditemukan",
      description: "Maaf, halaman yang Anda cari mungkin sudah dipindah, dihapus, atau memang tidak pernah ada.",
      home: "Kembali ke Beranda",
    },
    footer: "© S Consulting · Konsultan SOP & Job Description. Hak cipta dilindungi.",
    privacyPage: {
      title: "Kebijakan Privasi",
      desc: "Cara kami mengelola data yang Anda kirim melalui situs ini.",
      sections: [
        { heading: "Data yang kami kumpulkan", body: "Nama atau nama perusahaan, alamat email, nomor WhatsApp (jika diisi), dan pesan yang Anda isi di form konsultasi. Jika Anda menghubungi kami lewat WhatsApp atau email, kami juga menerima nomor atau alamat serta isi percakapan Anda." },
        { heading: "Tujuan penggunaan", body: "Data hanya dipakai untuk membalas dan menindaklanjuti permintaan konsultasi Anda. Kami tidak menjual data Anda." },
        { heading: "Penyimpanan dan pihak ketiga", body: "Situs dan form ini berjalan di layanan Netlify, yang memproses dan menyimpan kiriman form, termasuk di server di luar Indonesia. Percakapan WhatsApp dan email mengikuti kebijakan masing-masing penyedia layanan." },
        { heading: "Hak Anda", body: "Anda dapat meminta untuk melihat, memperbaiki, atau menghapus data Anda dengan menghubungi kami." },
      ],
      analytics: { heading: "Statistik kunjungan", body: "Kami memakai Umami untuk menghitung kunjungan dan klik tombol secara agregat. Umami tidak memakai cookie dan tidak melacak Anda di situs lain." },
      contactTitle: "Ada pertanyaan soal data Anda?",
      contactForm: "Isi Form Konsultasi",
    },
    faqList: [
      {
        question: "Berapa lama proses pengerjaan SOP ini selesai?",
        answer: "Waktu pengerjaan bervariasi antara 3 hingga 6 minggu, bergantung pada skala bisnis, jumlah departemen, dan tingkat kerumitan alur kerja aktual di perusahaan Anda."
      },
      {
        question: "Apakah jasa ini cocok untuk UKM dengan karyawan sedikit?",
        answer: "Sangat cocok! Justru UKM sangat membutuhkan sistem operasional lebih awal agar pemilik (owner) bisa mulai lepas tangan (otopilot) dan mendelegasikan operasional kepada tim tanpa takut berantakan."
      },
      {
        question: "Apa bentuk hasil akhir (output) yang akan saya terima?",
        answer: "Anda akan mendapatkan Dokumen SOP Master (Cetak & Digital), Diagram Alur Kerja (Flowchart) visual, Form/Template Operasional, serta sesi pendampingan (training) implementasi kepada karyawan."
      },
      {
        question: "Bagaimana jika ada alur bisnis yang berubah di masa depan?",
        answer: "Kami sadar bisnis itu dinamis. Oleh karena itu, kami memberikan dokumen digital (softcopy) dalam format yang sangat mudah Anda sunting dan perbarui sendiri secara mandiri jika ada perubahan di masa depan."
      },
      {
        question: "Berapa biaya jasa pembuatan SOP dan Job Description?",
        answer: "Biaya bergantung pada skala bisnis, jumlah departemen, dan lingkup pekerjaan. Ceritakan kebutuhan Anda lewat WhatsApp atau form konsultasi, lalu kami susun penawaran yang sesuai."
      }
    ],
    blogPage: {
      title: "Insight & Artikel",
      desc: "Panduan praktis tentang penyusunan SOP, pemetaan proses, dan pengelolaan operasional bisnis."
    },
    blogDetail: {
      back: "Kembali ke daftar artikel",
      category: "Artikel",
      readTime: "menit baca",
      share: "Bagikan:",
      shareLinkedIn: "Bagikan ke LinkedIn",
      ctaTitle: "Butuh bantuan menyusun SOP untuk bisnis Anda?",
      ctaDesc: "Ceritakan kendala operasional Anda, kami bantu petakan langkah awalnya.",
      ctaWhatsApp: "Chat via WhatsApp",
      ctaForm: "Isi Form Konsultasi",
      codeCopy: "Salin",
      codeCopied: "Tersalin!",
      codeCopyFailed: "Gagal menyalin",
      enlargeImage: "Perbesar gambar",
      closeImage: "Tutup gambar",
      imageAlt: "Ilustrasi artikel",
      enlargedImageAlt: "Ilustrasi diperbesar",
    }
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      about: "Profile",
      experience: "Process",
      blog: "Blog",
      contact: "Contact",
      logoText: "S Consulting",
      logoTagline: "SOP & Job Description Consultant",
      navigationLabel: "Main navigation",
      menu: "Open navigation",
      closeMenu: "Close navigation",
      switchLanguage: "Switch language",
    },
    hero: {
      badge: "Corporate SOP & Job Description Consulting",
      titleMain: "Keep Your Business Running Smoothly,",
      titleHighlight: "Even on Vacation.",
      desc: "Stop relying on specific individuals. We help build structured, practical SOPs ready to be executed by your team without 24/7 supervision.",
      ctaPrimary: "Consult Now",
      widgetImageAlt: "Consultant pointing to an SOP development diagram on a whiteboard",
    },
    services: {
      title: "SOP & Job Description Services",
      desc: "A comprehensive approach to streamline and modernize your business operations.",
      items: [
        {
          title: "End-to-End SOP Creation",
          desc: "Complete SOP documents, workflows, and Work Instructions tailored 100% to your company's actual conditions.",
        },
        {
          title: "Job Description Development",
          desc: "Defining the purpose, duties, authority, and responsibilities of every position so roles are clear and do not overlap.",
        },
        {
          title: "Process & Bottleneck Audit",
          desc: "Dissecting current operational flows to detect potential cost waste, system leaks, and employee delays.",
        },
        {
          title: "Team Training & Assistance",
          desc: "We don't just hand over documents; we also train and simulate the SOPs directly with your employees until they are proficient.",
        },
      ],
    },
    about: {
      badge: "About the Consultant",
      industriesTitle: "Industry Experience",
      industries: [
        { name: "Cooperatives", desc: "Savings and loans, membership, and management reporting SOPs." },
        { name: "Hospitality", desc: "Front office, housekeeping, and guest service SOPs." },
        { name: "Retail", desc: "Cashier, warehouse stock, and store service SOPs." },
        { name: "Tourism", desc: "Booking, tour operations, and complaint handling SOPs." },
        { name: "Startups", desc: "Workflows and job descriptions for growing teams." },
      ],
      industriesNote: "Don't see your field?",
      industriesCta: "Talk to us",
      titlePart1: "Handled Directly by an",
      titlePart2: "Experienced Practitioner.",
      desc: "Good SOPs are not born from internet templates, but from field experience. Your system is designed by a practitioner experienced in cooperatives, hospitality, retail, tourism, startups, and similar fields.",
      point1Title: "Cross-Industry Experience",
      point1Desc: "Fitting workflows to the character and scale of the business you run.",
      point2Title: "Focus on HR Execution",
      point2Desc: "Designing humane SOPs that are easily understood by employees and encounter minimal resistance upon implementation.",
    },
    experience: {
      title: "Our 4-Step Process",
      desc: "Structured procedures to ensure the created SOPs are highly actionable on the field.",
      items: [
        { step: "01", role: "Observation & Mapping", desc: "Uncovering actual work processes from Management to Field Staff to understand the business flow.", tags: ["Interview", "Process Mapping"] },
        { step: "02", role: "Drafting & Flowcharts", desc: "Drafting SOPs, workflow diagrams, and defining Key Performance Indicators (KPIs).", tags: ["SOP Draft", "Job Desc"] },
        { step: "03", role: "Simulation & Validation", desc: "Testing draft SOPs with the operational team to ensure practicality and absorb feedback.", tags: ["Trial", "Approval"] },
        { step: "04", role: "Handover & Training", desc: "Delivery of printed & digital SOP documents, followed by socialization sessions for employees.", tags: ["Final Master", "Go-Live"] },
      ],
    },
    blog: {
      title: "Management Insights & Education",
      desc: "Practical guides on operational management, HR, and business efficiency.",
      viewAll: "View All Articles",
      featured: "Featured Article",
      readFull: "Read Full Article →",
      readMore: "Read More →",
      searchPlaceholder: "Search articles...",
      noResults: "No articles match your search.",
      category: "Article",
    },
    faq: {
      title: "SOP Frequently Asked Questions",
      desc: "Common questions about building SOPs and job descriptions.",
    },
    contact: {
      title: "Ready to Streamline Your Business Operations?",
      desc: "Let's discuss your company's operational bottlenecks. We are ready to provide the best SOP consulting program offer.",
      whatsappBtn: "Consult on WhatsApp",
      privacy: "Privacy Policy",
    },
    contactForm: {
      successTitle: "Message Sent!",
      successMessage: "Thank you for reaching out. We will reply to your email soon.",
      sendAnother: "Send Another Message",
      name: "Name / Company",
      email: "Business Email",
      whatsapp: "WhatsApp number (optional)",
      whatsappPlaceholder: "Example: +62 812 3456 7890",
      errorWhatsApp: "Or send it on WhatsApp",
      message: "Message / Requirements",
      namePlaceholder: "Your name",
      emailPlaceholder: "Enter your email address",
      messagePlaceholder: "Tell us about your project...",
      submit: "Send Message",
      submitting: "Sending...",
      error: "Your message could not be sent. Please try again.",
      honeypotLabel: "Leave this field empty if you are human:",
      privacyNote: "Your data is only used to follow up on your consultation.",
    },
    articleAuthorRole: "SOP & Operations Consultant",
    backToTop: "Back to top",
    floatingWhatsApp: {
      label: "Chat on WhatsApp",
      message: "Hello, I would like to discuss my business operations system.",
    },
    errorPage: {
      title: "Something Went Wrong",
      description: "Sorry, this page failed to load. Please try again, or contact us directly if the problem continues.",
      retry: "Try Again",
      home: "Return to Home",
    },
    notFound: {
      title: "Page Not Found",
      description: "Sorry, the page you are looking for may have moved, been deleted, or never existed.",
      home: "Return to Home",
    },
    footer: "© S Consulting · SOP & Job Description Consultant. All rights reserved.",
    privacyPage: {
      title: "Privacy Policy",
      desc: "How we handle the data you send through this site.",
      sections: [
        { heading: "Data we collect", body: "Your name or company name, email address, WhatsApp number (if provided), and the message you enter in the consultation form. If you contact us through WhatsApp or email, we also receive your number or address and the content of the conversation." },
        { heading: "How we use it", body: "The data is only used to reply to and follow up on your consultation request. We do not sell your data." },
        { heading: "Storage and third parties", body: "This site and its form run on Netlify, which processes and stores form submissions, including on servers outside Indonesia. WhatsApp and email conversations follow the policies of those providers." },
        { heading: "Your rights", body: "You can ask to see, correct, or delete your data by contacting us." },
      ],
      analytics: { heading: "Visit statistics", body: "We use Umami to count visits and button clicks in aggregate. Umami does not use cookies and does not track you across other sites." },
      contactTitle: "Questions about your data?",
      contactForm: "Open Consultation Form",
    },
    faqList: [
      {
        question: "How long does the SOP creation process take?",
        answer: "The timeframe varies between 3 to 6 weeks, depending on the business scale, the number of departments, and the complexity of your company's actual workflow."
      },
      {
        question: "Is this service suitable for SMEs with few employees?",
        answer: "Absolutely! SMEs actually need operational systems early on so owners can step back (autopilot) and delegate operations to the team without fear of chaos."
      },
      {
        question: "What is the final output I will receive?",
        answer: "You will receive a Master SOP Document (Print & Digital), visual Workflow Diagrams (Flowcharts), Operational Forms/Templates, and implementation training sessions for your employees."
      },
      {
        question: "What if there are business flow changes in the future?",
        answer: "We understand that business is dynamic. Therefore, we provide digital documents (softcopy) in formats that are very easy for you to edit and update independently if changes occur."
      },
      {
        question: "How much does SOP and job description consulting cost?",
        answer: "The cost depends on business size, number of departments, and scope of work. Tell us what you need on WhatsApp or through the consultation form, and we will prepare a matching proposal."
      }
    ],
    blogPage: {
      title: "Insights & Articles",
      desc: "Practical guides to SOP development, process mapping, and business operations management."
    },
    blogDetail: {
      back: "Back to article list",
      category: "Article",
      readTime: "min read",
      share: "Share:",
      shareLinkedIn: "Share on LinkedIn",
      ctaTitle: "Need help building SOPs for your business?",
      ctaDesc: "Tell us about your operational challenges and we will help map out the first steps.",
      ctaWhatsApp: "Chat on WhatsApp",
      ctaForm: "Open Consultation Form",
      codeCopy: "Copy",
      codeCopied: "Copied!",
      codeCopyFailed: "Copy failed",
      enlargeImage: "Enlarge image",
      closeImage: "Close enlarged image",
      imageAlt: "Article illustration",
      enlargedImageAlt: "Enlarged illustration",
    }
  }
};