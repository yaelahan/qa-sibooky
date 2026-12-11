# Automation Testing Sibooky dengan Cypress

Aplikasi yang diuji: Sibooky – Perpustakaan Digital Kota Semarang (https://sibooky.semarangkota.go.id)
Tool: Cypress 16.5.1, Node.js 26, Google Chrome (headless)

## Fitur & test case

| Spec | Fitur | Test case |
|---|---|---|
| `cypress/e2e/01-login.cy.js` | Login | TC-LOG-01 s.d. TC-LOG-03 |
| `cypress/e2e/02-katalog.cy.js` | Katalog | TC-KAT-01 s.d. TC-KAT-02 |

## Cara menjalankan

```bash
npm install
npx cypress install          # kalau binary Cypress belum terunduh
cp cypress.env.example.json cypress.env.json   # isi email & password akun test
npm test                      # jalankan semua test (headless, Chrome)
npm run web                   # mode interaktif (GUI)
npm run test:login            # per fitur (atau test:katalog)
```

Kalau `LOGIN_EMAIL` kosong, TC-LOG-03 otomatis di-skip (status *blocked*).

## Pengaman (situs produksi)

- Request statistik `POST /katalog/view` dan `/katalog/read` di-stub (`cy.intercept`) supaya jumlah dilihat/dibaca buku tidak naik setiap test jalan.
- File PDF buku di-stub supaya berkas besar tidak diunduh berulang kali.
- `retries: 0` dan tidak ada test yang menjalankan pendaftaran akun.
- Percobaan login gagal cuma 1 kali per run.
