# Automation Testing Sibooky dengan Cypress

Aplikasi yang diuji: Sibooky – Perpustakaan Digital Kota Semarang (https://sibooky.semarangkota.go.id)
Tool: Cypress 16.5.1, Node.js 26, Google Chrome (headless)

## Cara menjalankan

```bash
npm install
npx cypress install          # kalau binary Cypress belum terunduh
cp cypress.env.example.json cypress.env.json   # isi email & password akun test
npm test                      # jalankan semua test (headless, Chrome)
npm run web                   # mode interaktif (GUI)
```

## Pengaman (situs produksi)

- Request statistik `POST /katalog/view` dan `/katalog/read` di-stub (`cy.intercept`) supaya jumlah dilihat/dibaca buku tidak naik setiap test jalan.
- File PDF buku di-stub supaya berkas besar tidak diunduh berulang kali.
- `retries: 0` dan tidak ada test yang menjalankan pendaftaran akun.
