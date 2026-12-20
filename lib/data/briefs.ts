export type BriefFieldKind = "text" | "email" | "textarea" | "select";

export type BriefField = {
  name: string;
  label: string;
  kind: BriefFieldKind;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  /** Render at half width on wide screens. Textareas and long text fields are full width. */
  half?: boolean;
};

export type BriefTypeId = "consultation" | "project" | "product" | "feature";

export type BriefType = {
  id: BriefTypeId;
  label: string;
  /** Used as the document title inside the generated brief. */
  title: string;
  description: string;
  template?: { href: string; filename: string; label: string };
  fields: BriefField[];
};

export const contactFields: BriefField[] = [
  { name: "name", label: "Name", kind: "text", required: true, half: true },
  { name: "email", label: "Email", kind: "email", required: true, half: true },
  { name: "company", label: "Company / Organization", kind: "text", half: true },
  { name: "role", label: "Your role", kind: "text", placeholder: "Contoh: Head of Operations", half: true }
];

const timelineField: BriefField = {
  name: "timeline",
  label: "Desired timeline",
  kind: "select",
  options: ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Not sure yet"],
  half: true
};

const budgetField: BriefField = {
  name: "budget",
  label: "Budget range",
  kind: "select",
  options: ["Not sure yet", "Below Rp 25 juta", "Rp 25–100 juta", "Rp 100–300 juta", "Above Rp 300 juta"],
  half: true
};

export const briefTypes: BriefType[] = [
  {
    id: "consultation",
    label: "Data & AI Consultation",
    title: "Data & AI Consultation",
    description: "Not sure what to build yet? Describe the situation and the outcome you want, and we will help shape the direction.",
    fields: [
      {
        name: "topic",
        label: "Topic",
        kind: "select",
        required: true,
        half: true,
        options: [
          "Data strategy & architecture",
          "Data pipeline / data warehouse",
          "BI dashboard & KPI",
          "AI / LLM / AI agent",
          "Computer vision",
          "Digital transformation / process improvement",
          "Other"
        ]
      },
      {
        name: "industry",
        label: "Industry",
        kind: "select",
        half: true,
        options: [
          "Banking & finance",
          "Healthcare",
          "Government",
          "FMCG & retail",
          "Manufacturing",
          "Logistics",
          "Agribusiness",
          "Education",
          "Startup / SaaS",
          "Other"
        ]
      },
      {
        name: "situation",
        label: "Current situation / problem",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Laporan penjualan 12 cabang direkap manual di Excel dan baru selesai tanggal 10 bulan berikutnya."
      },
      {
        name: "goal",
        label: "Outcome you want",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Manajemen bisa melihat penjualan harian per cabang tanpa menunggu rekap manual."
      },
      {
        name: "dataTools",
        label: "Data & tools available today",
        kind: "textarea",
        placeholder: "Contoh: ERP SAP B1, Excel, PostgreSQL, sekitar 200 ribu transaksi per bulan."
      },
      timelineField,
      budgetField
    ]
  },
  {
    id: "project",
    label: "New Project (BRD)",
    title: "New Project (Business Requirements)",
    description: "A new system, platform, or process initiative. The fields follow a Business Requirements Document.",
    template: { href: "/templates/brd-template.md", filename: "bangallabs-brd-template.md", label: "BRD" },
    fields: [
      { name: "projectTitle", label: "Project title", kind: "text", required: true, placeholder: "Contoh: Dashboard Penjualan Terintegrasi" },
      {
        name: "background",
        label: "Business background & problem",
        kind: "textarea",
        required: true,
        placeholder: "Apa situasi saat ini dan masalah yang ingin diselesaikan? Sertakan angka jika ada."
      },
      {
        name: "objectives",
        label: "Business objectives & success metrics (KPI)",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Waktu penyusunan laporan bulanan dari 10 hari menjadi 1 hari."
      },
      {
        name: "scopeIn",
        label: "In scope — key requirements",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Dashboard penjualan harian per cabang, integrasi data dari ERP, akses berbasis peran."
      },
      { name: "scopeOut", label: "Out of scope", kind: "textarea", placeholder: "Contoh: Aplikasi mobile, integrasi marketplace." },
      { name: "stakeholders", label: "Stakeholders & users", kind: "textarea", placeholder: "Siapa sponsor, pengambil keputusan, dan pengguna utamanya?" },
      {
        name: "systems",
        label: "Existing systems, data sources & integrations",
        kind: "textarea",
        placeholder: "Contoh: ERP SAP B1 (database read-only), file Excel dari tim finance."
      },
      {
        name: "constraints",
        label: "Constraints & risks",
        kind: "textarea",
        placeholder: "Contoh: Data pelanggan tidak boleh keluar dari server perusahaan; perlu NDA; mengikuti UU PDP."
      },
      timelineField,
      budgetField
    ]
  },
  {
    id: "product",
    label: "Product / Feature Spec (PRD)",
    title: "Product / Feature Spec (Product Requirements)",
    description: "You know what to build and need it specified: users, user stories, and requirements. The fields follow a PRD.",
    template: { href: "/templates/prd-template.md", filename: "bangallabs-prd-template.md", label: "PRD" },
    fields: [
      { name: "productName", label: "Product / feature name", kind: "text", required: true, placeholder: "Contoh: Portal Pemesanan Mitra" },
      {
        name: "problem",
        label: "Problem to solve & target users",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Mitra memesan lewat WhatsApp sehingga sering salah catat. Pengguna: mitra reseller dan admin gudang."
      },
      {
        name: "goals",
        label: "Goals & success metrics",
        kind: "textarea",
        required: true,
        placeholder: "Contoh: Kesalahan pesanan turun 80%; 70% mitra memesan lewat portal dalam 3 bulan."
      },
      {
        name: "stories",
        label: "User stories (one per line)",
        kind: "textarea",
        required: true,
        placeholder: "Sebagai [peran], saya ingin [kebutuhan], agar [manfaat]."
      },
      { name: "requirements", label: "Functional requirements", kind: "textarea", placeholder: "Fitur yang harus ada, dan kriteria agar dianggap selesai." },
      {
        name: "nfr",
        label: "Non-functional requirements",
        kind: "textarea",
        placeholder: "Contoh: 200 pengguna bersamaan, role-based access, audit log, uptime 99%."
      },
      { name: "nonGoals", label: "Out of scope", kind: "textarea", placeholder: "Apa yang sengaja tidak dikerjakan di rilis ini?" },
      { name: "reference", label: "Links: wireframes, references, existing docs", kind: "text", placeholder: "Link Figma, Google Drive, atau referensi lain" },
      timelineField,
      budgetField
    ]
  },
  {
    id: "feature",
    label: "Feature Request",
    title: "Feature Request",
    description: "Add or change something in a product or system that already exists.",
    template: { href: "/templates/feature-request-template.md", filename: "bangallabs-feature-request-template.md", label: "Feature Request" },
    fields: [
      { name: "system", label: "Existing product / system", kind: "text", required: true, placeholder: "Contoh: Aplikasi kasir cabang (PWA)" },
      { name: "featureTitle", label: "Feature request title", kind: "text", required: true, placeholder: "Contoh: Ekspor laporan harian ke Excel" },
      {
        name: "currentProblem",
        label: "Current problem",
        kind: "textarea",
        required: true,
        placeholder: "Apa yang sulit atau tidak bisa dilakukan sekarang?"
      },
      {
        name: "proposal",
        label: "Proposed solution",
        kind: "textarea",
        required: true,
        placeholder: "Bagaimana idealnya fitur ini bekerja?"
      },
      {
        name: "userStory",
        label: "User story",
        kind: "textarea",
        placeholder: "Sebagai [peran], saya ingin [kebutuhan], agar [manfaat]."
      },
      {
        name: "acceptance",
        label: "Acceptance criteria",
        kind: "textarea",
        placeholder: "Contoh: Given admin di halaman laporan, When klik Export, Then file .xlsx terunduh sesuai filter."
      },
      { name: "impact", label: "Who is affected & business impact", kind: "textarea", placeholder: "Contoh: 15 kasir, menghemat sekitar 2 jam rekap per hari." },
      {
        name: "priority",
        label: "Priority",
        kind: "select",
        required: true,
        half: true,
        options: ["Must have", "Should have", "Nice to have"]
      },
      { name: "deadline", label: "Target date / dependencies", kind: "text", placeholder: "Contoh: Sebelum audit akhir bulan", half: true }
    ]
  }
];
