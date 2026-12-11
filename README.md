# Automation Testing Sibooky dengan Cypress

Aplikasi yang diuji: Sibooky – Perpustakaan Digital Kota Semarang (https://sibooky.semarangkota.go.id)
Tool: Cypress 16.5.1, Node.js 26, Google Chrome (headless)

## Fitur & test case

| Spec | Fitur | Test case |
|---|---|---|
| `cypress/e2e/01-login.cy.js` | Login | TC-LOG-01 s.d. TC-LOG-03 |
| `cypress/e2e/02-katalog.cy.js` | Katalog | TC-KAT-01 s.d. TC-KAT-02 |
| `cypress/e2e/03-favorit.cy.js` | Favorit (`/member/favorit`) | TC-FAV-01 s.d. TC-FAV-02 |

## Cara menjalankan

```bash
npm install
npx cypress install          # kalau binary Cypress belum terunduh
cp cypress.env.example.json cypress.env.json   # isi email & password 2 akun test
npm test                      # jalankan semua test (headless, Chrome)
npm run web                   # mode interaktif (GUI)
npm run test:login            # per fitur (atau test:katalog / test:favorit)
npm run list                  # daftar test case (nomor = urutan di Cypress)
```

Dua akun dipakai:

- `LOGIN_EMAIL` / `LOGIN_PASSWORD`: akun utama (pembanding). Dipakai TC-LOG-03 dan TC-FAV-02.
- `FRESH_EMAIL` / `FRESH_PASSWORD`: akun baru yang harus tetap kosong. Hanya dipakai TC-FAV-01; jangan pernah dipakai untuk membaca buku atau menambah favorit.

Kalau `LOGIN_EMAIL` kosong, TC-LOG-03 otomatis di-skip (status *blocked*).

## Pengaman (situs produksi)

- Request statistik `POST /katalog/view` dan `/katalog/read` di-stub (`cy.intercept`) supaya jumlah dilihat/dibaca buku tidak naik setiap test jalan.
- File PDF buku di-stub supaya berkas besar tidak diunduh berulang kali.
- `retries: 0` dan tidak ada test yang menjalankan pendaftaran akun.
- Data yang berubah hanya milik akun test sendiri: TC-FAV-02 menambah lalu menghapus lagi 1 favorit.
- Percobaan login gagal cuma 1 kali per run.
