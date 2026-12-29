# Panduan Automasi Sinkronisasi Sertifikat Google Drive

Dokumen ini berisi catatan cara mengaktifkan, menonaktifkan, dan menjalankan automasi sinkronisasi sertifikat dari Google Drive ke repository GitHub secara manual di aplikasi **Antigravity**.

---

## Ringkasan Automasi

- **Nama Automasi:** `Google Drive Certificate Sync`
- **ID Automasi:** `gdrive-certificate-sync`
- **Jadwal Otomatis:** Setiap **6 jam** (`00:00`, `06:00`, `12:00`, dan `18:00` WIB / `Asia/Jakarta`) saat status **Enabled**
- **Folder Google Drive:** `SERTIFIKAT AJIMUKTILAKSONO`  
  https://drive.google.com/drive/folders/1qyzP0B8xtC98zpTbecsIO2VEAgfjXmD4
- **Repository GitHub Tujuan:**  
  https://github.com/Ajimukti-Laksono/My-Portfolio (`branch: main`)
- **Website Live:**  
  https://ajimukti-laksono.github.io/My-Portfolio/

---

## Cara Mengaktifkan & Menonaktifkan Secara Manual

### Cara 1: Kapan Saja Lewat Sidebar Kiri (Automations Dashboard)
1. Buka aplikasi **Antigravity**.
2. Lihat **Sidebar kiri**, lalu klik menu **Automations** (atau **Scheduled Tasks**).
3. Cari dan pilih **Google Drive Certificate Sync** dari daftar automasi.
4. Gunakan **sakelar (toggle ON / OFF)** untuk:
   - **Mengaktifkan (Enable):** Menyalakan jadwal pengecekan otomatis setiap 6 jam (setujui tinjauan izin / *permissions review* jika diminta saat pertama kali mengaktifkan).
   - **Menonaktifkan (Disable):** Mematikan jadwal pengecekan otomatis kapan pun Anda tidak ingin automasi berjalan di latar belakang.

### Cara 2: Lewat Kartu Automasi di Chat
- Klik tombol **Enable** pada kartu **Google Drive Certificate Sync** di percakapan tempat automasi dibuat, lalu setujui tinjauan izin (*permissions review*).
- Klik bagian nama/kartu **Google Drive Certificate Sync** untuk langsung membuka halaman detailnya, tempat Anda dapat menyalakan atau mematikan sakelar (*toggle*) kembali.

---

## Cara Memicu Sinkronisasi Seketika (`Run Now`) & Melihat Riwayat

- **Run Now (Cek Seketika Tanpa Menunggu 6 Jam):**  
  Jika Anda baru saja mengupload sertifikat baru ke folder Google Drive dan ingin langsung menampilkannya di website saat itu juga:
  1. Buka **Automations** (atau **Scheduled Tasks**) di Sidebar kiri → pilih **Google Drive Certificate Sync**.
  2. Pastikan automasi dalam keadaan **Enabled (Aktif)**.
  3. Klik tombol **Run Now**.
- **Melihat Riwayat Eksekusi (`Runs`):**  
  Buka tab/bagian **Runs** pada halaman detail **Google Drive Certificate Sync** untuk melihat kapan saja AI agent berjalan melakukan pengunduhan, update kode, dan `git push` ke GitHub. *(Catatan: jika saat dicek belum ada penambahan file baru di Google Drive, pemantau ringan akan langsung selesai tanpa menjalankan AI).*

---

## File Terkait di Dalam Project

- `src/data/gdrive-synced-manifest.json` — Daftar & jumlah file sertifikat Google Drive yang sudah tersinkronisasi ke project.
- `src/data/certifications.js` — Data seluruh sertifikat yang ditampilkan pada halaman portofolio.
- `src/assets/certificates/` — Folder penyimpanan gambar PNG/JPG sertifikat.
