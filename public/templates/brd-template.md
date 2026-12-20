# Business Requirements Document (BRD)

Template dari BangAl Labs · https://bangallabs.web.id/brief

> **Cara pakai:** ganti teks dalam [kurung siku] dengan informasi proyek Anda. Baris "Contoh" hanya ilustrasi, hapus setelah selesai.
> Tidak perlu sempurna: dokumen yang sudah terisi sekitar 70% cukup untuk memulai diskusi. Tulis dalam Bahasa Indonesia atau English.

| | |
|---|---|
| Judul proyek | [Nama proyek] |
| Versi / tanggal | [v0.1 / dd-mm-yyyy] |
| Disusun oleh | [Nama, jabatan] |
| Sponsor bisnis | [Nama, jabatan] |
| Status | Draft |

---

## 1. Business Background & Problem (Latar Belakang & Masalah)

Jelaskan situasi saat ini dan masalah yang ingin diselesaikan. Sertakan angka jika ada.

[Tuliskan di sini]

> Contoh: Laporan penjualan 12 cabang direkap manual di Excel oleh tim finance dan baru selesai tanggal 10 bulan berikutnya. Manajemen terlambat melihat cabang yang menurun, dan angka antar laporan sering berbeda.

## 2. Business Objectives & Success Metrics (Tujuan & Indikator Keberhasilan)

Apa yang ingin dicapai, dan bagaimana mengukurnya?

| # | Tujuan bisnis | Metrik (KPI) | Kondisi saat ini | Target |
|---|---|---|---|---|
| 1 | [..] | [..] | [..] | [..] |
| 2 | [..] | [..] | [..] | [..] |

> Contoh: | 1 | Laporan penjualan lebih cepat | Waktu penyusunan laporan bulanan | 10 hari | 1 hari |

## 3. Scope (Ruang Lingkup)

**In scope (termasuk):**

- [..]
- [..]

**Out of scope (tidak termasuk):**

- [..]
- [..]

> Contoh: In scope: dashboard penjualan harian per cabang, integrasi data dari ERP, akses berbasis peran. Out of scope: aplikasi mobile, integrasi marketplace.

## 4. Stakeholders & Users (Pemangku Kepentingan & Pengguna)

| Nama / peran | Kepentingan | Peran dalam proyek |
|---|---|---|
| [..] | [..] | Sponsor / Pengambil keputusan / Pengguna / Diinformasikan |

> Contoh: | Direktur Operasional | Memantau performa cabang | Sponsor & pengambil keputusan |

## 5. Current Process (As-Is) & Desired Process (To-Be)

**As-Is (proses saat ini):**

1. [..]
2. [..]

**To-Be (proses yang diinginkan):**

1. [..]
2. [..]

> Contoh As-Is: Cabang kirim Excel ke finance → finance menggabungkan manual → dikirim ke manajemen tanggal 10.
> Contoh To-Be: Data transaksi masuk otomatis dari ERP → dashboard diperbarui setiap hari → manajemen membuka dashboard.

## 6. Business Requirements (Kebutuhan Bisnis)

Prioritas memakai MoSCoW: **Must** (wajib), **Should** (sebaiknya), **Could** (jika sempat), **Won't** (bukan sekarang).

| ID | Kebutuhan | Prioritas | Catatan |
|---|---|---|---|
| BR-01 | [..] | Must | |
| BR-02 | [..] | Should | |

> Contoh: | BR-01 | Manajemen dapat melihat penjualan harian per cabang tanpa menunggu rekap manual | Must | Data maksimal tertunda 1 hari |

## 7. Data & Systems (Data & Sistem Terkait)

Bagian ini penting untuk proyek data, AI, dan integrasi.

| Sistem / sumber data | Pemilik | Format / akses | Perkiraan volume | Catatan kualitas data |
|---|---|---|---|---|
| [..] | [..] | [..] | [..] | [..] |

> Contoh: | ERP (SAP B1) | Tim IT | Database read-only | ±200 ribu transaksi/bulan | Kode cabang tidak konsisten |

## 8. Assumptions, Constraints & Risks (Asumsi, Batasan & Risiko)

| Jenis | Deskripsi | Rencana mitigasi |
|---|---|---|
| Asumsi / Batasan / Risiko | [..] | [..] |

> Contoh: | Batasan | Data pelanggan tidak boleh keluar dari server perusahaan | Deployment di infrastruktur perusahaan |

**Keamanan & kepatuhan:** [regulasi yang berlaku (mis. OJK, UU PDP), kebutuhan NDA, lokasi data]

## 9. Timeline & Budget (Jadwal & Anggaran)

| Milestone | Perkiraan tanggal |
|---|---|
| Kick-off | [..] |
| Prototype / PoC | [..] |
| Go-live | [..] |

- Perkiraan anggaran: [rentang, atau "belum ditentukan"]
- Batas waktu keras (jika ada): [tanggal dan alasannya]

## 10. Approval (Persetujuan)

| Nama | Jabatan | Tanda tangan | Tanggal |
|---|---|---|---|
| [..] | [..] | | |
