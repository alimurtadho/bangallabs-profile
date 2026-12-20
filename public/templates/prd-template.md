# Product Requirements Document (PRD)

Template dari BangAl Labs · https://bangallabs.web.id/brief

> **Cara pakai:** ganti teks dalam [kurung siku]. Baris "Contoh" hanya ilustrasi, hapus setelah selesai.
> BRD menjawab "mengapa bisnis membutuhkannya". PRD menjawab "apa yang harus dibangun, untuk siapa, dan kapan dianggap selesai".
> Tidak perlu lengkap di awal; yang belum diketahui cukup ditulis di bagian Open Questions.

| | |
|---|---|
| Nama produk / fitur | [Nama] |
| Versi / tanggal | [v0.1 / dd-mm-yyyy] |
| Product owner | [Nama, jabatan] |
| Status | Draft / Review / Disetujui |
| Target rilis | [Tanggal atau kuartal] |

---

## 1. Overview (Ringkasan)

Satu paragraf: apa yang dibangun, untuk siapa, dan mengapa sekarang.

[Tuliskan di sini]

> Contoh: Portal pemesanan untuk mitra reseller agar mereka memesan, melihat stok, dan melacak status pesanan sendiri, menggantikan pemesanan lewat WhatsApp yang sering salah catat.

## 2. Problem & Opportunity (Masalah & Peluang)

- Masalah yang dialami pengguna: [..]
- Bukti atau data pendukung: [..]
- Dampak jika tidak diselesaikan: [..]

> Contoh: 15% pesanan bulan lalu perlu dikoreksi karena salah jumlah atau salah produk; admin gudang menghabiskan sekitar 3 jam per hari untuk merekap pesan WhatsApp.

## 3. Target Users & Personas (Target Pengguna)

| Persona | Deskripsi | Kebutuhan utama |
|---|---|---|
| [..] | [..] | [..] |

> Contoh: | Mitra reseller | Pemilik toko kecil, memesan 2–3 kali per minggu lewat ponsel | Memesan cepat dan tahu status kiriman |

## 4. Goals, Non-Goals & Success Metrics (Tujuan, Non-Tujuan & Metrik)

**Goals:**

- [..]

**Non-goals (sengaja tidak dikerjakan di rilis ini):**

- [..]

| Metrik | Kondisi saat ini | Target | Cara mengukur |
|---|---|---|---|
| [..] | [..] | [..] | [..] |

> Contoh: | Pesanan yang perlu dikoreksi | 15% | < 3% | Laporan koreksi bulanan |

## 5. User Stories

Format: **Sebagai** [peran], **saya ingin** [kebutuhan], **agar** [manfaat].

| ID | Sebagai | Saya ingin | Agar | Prioritas |
|---|---|---|---|---|
| US-01 | [..] | [..] | [..] | Must |

> Contoh: | US-01 | Mitra reseller | melihat stok produk secara langsung | saya tidak memesan barang yang kosong | Must |

## 6. Functional Requirements (Kebutuhan Fungsional)

Setiap kebutuhan punya kriteria penerimaan: **Given** (kondisi awal), **When** (aksi), **Then** (hasil yang diharapkan).

| ID | Requirement | Acceptance criteria | Prioritas |
|---|---|---|---|
| FR-01 | [..] | Given [..], When [..], Then [..] | Must |

> Contoh: | FR-01 | Ekspor riwayat pesanan ke Excel | Given mitra di halaman riwayat, When menekan "Export", Then file .xlsx sesuai filter terunduh dalam waktu kurang dari 10 detik | Should |

## 7. Non-Functional Requirements (Kebutuhan Non-Fungsional)

| Aspek | Kebutuhan |
|---|---|
| Performa | [mis. halaman utama termuat < 3 detik, 200 pengguna bersamaan] |
| Keamanan | [mis. login berbasis peran, audit log, enkripsi data] |
| Ketersediaan | [mis. uptime 99%, jadwal pemeliharaan] |
| Kepatuhan | [mis. UU PDP, kebijakan retensi data] |
| Perangkat | [mis. Chrome dan Safari terbaru, ponsel Android dan iOS] |

## 8. User Flow & Design (Alur & Desain)

- Link wireframe / desain: [Figma, Google Drive, atau lampiran]
- Alur utama:
  1. [..]
  2. [..]

> Contoh: 1. Mitra login → 2. memilih produk dan jumlah → 3. mengirim pesanan → 4. admin menyetujui → 5. mitra menerima notifikasi status.

## 9. Data, Analytics & Integrations (Data, Analitik & Integrasi)

- Sistem yang perlu terhubung (ERP, pembayaran, WhatsApp, dll.): [..]
- Data yang perlu dicatat untuk analitik (event, status, waktu): [..]
- Pemilik dan akses data: [..]

## 10. Release Plan (Rencana Rilis)

| Fase | Cakupan | Target tanggal |
|---|---|---|
| MVP | [Fitur Must have] | [..] |
| v1 | [Fitur Should have] | [..] |
| v2 | [Fitur Could have] | [..] |

## 11. Risks & Open Questions (Risiko & Pertanyaan Terbuka)

| Jenis | Deskripsi | Pemilik | Status |
|---|---|---|---|
| Risiko / Pertanyaan | [..] | [..] | Terbuka |

## 12. Appendix (Lampiran)

- [Dokumen terkait, contoh data, hasil riset pengguna]
