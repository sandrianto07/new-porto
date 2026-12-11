# Portfolio Bagas

Portfolio personal light-mode dengan identitas maroon, floating navigation, folder archive bertumpuk, Next.js App Router, Tailwind CSS, GSAP, dan Supabase.

## Persyaratan
- Node.js 20.9 atau lebih baru
- npm
- Project Supabase yang sudah menjalankan schema `portfolio-bagas-supabase-schema.sql`

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Kemudian:

```bash
npm run dev
```

Buka `http://localhost:3000` dan halaman login admin di `http://localhost:3000/admin/login`.

## Autentikasi admin
1. Buat user melalui Supabase Authentication > Users.
2. Tambahkan UUID user ke `public.admin_users` dengan role `owner` atau `admin`.
3. Login menggunakan email dan password user tersebut.
4. Session dikelola oleh `@supabase/ssr`; `src/proxy.ts` memperbarui cookie session.
5. `requireAdmin()` memverifikasi user dan keanggotaannya di `admin_users` di server.

Contoh SQL (ganti UUID):

```sql
insert into public.admin_users (user_id, role)
values ('UUID-AUTH-USER', 'owner');
```

Tidak ada registrasi admin publik. Jangan pernah menaruh secret/service-role key di browser atau variabel `NEXT_PUBLIC_`.

## Status implementasi
- Starter public UI dan folder archive: tersedia.
- Supabase browser/server client: tersedia.
- Session refresh melalui `src/proxy.ts`: tersedia.
- Login/logout Supabase Auth: tersedia.
- Proteksi dashboard dan verifikasi role admin: tersedia.
- Dashboard statistik dasar: tersedia.
- CRUD profil, proyek, folder, skill, sertifikat, dan pesan: tahap berikutnya.

## Deployment Vercel
Tambahkan `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, dan `NEXT_PUBLIC_SITE_URL` pada Environment Variables Vercel. Pastikan URL situs produksi dan redirect URLs di Supabase Authentication dikonfigurasi sesuai domain yang digunakan.
