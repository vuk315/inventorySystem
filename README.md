# Inventory System

## Opis
Ovo je aplikacija za upravljanje inventarom i partnerima. Omogućava dodavanje, izmenu i brisanje proizvoda, kao i rad sa partnerima. Podaci se čuvaju u `localStorage` i mogu se učitati iz JSON fajlova.

## Funkcionalnosti
- Prijava korisnika.
- Dodavanje, izmena i brisanje proizvoda.
- Upravljanje partnerima (dodavanje i prikaz partnera).
- Evidencija prodaje i prikaz grafikona.
- Čuvanje podataka u `localStorage`.
- Učitavanje podataka iz JSON fajlova.

## Tehnologije
- **HTML5**
- **CSS3**
- **JavaScript (ES6)**

## Zavisnosti
Ovaj projekat koristi sledeće npm pakete:
- **http-server**: Poslužuje statičke datoteke aplikacije.
- **chalk**: Omogućava stilizaciju izlaza u terminalu.
- **portfinder**: Automatski pronalazi slobodan port za server.

Sve zavisnosti su navedene u fajlu `package-lock.json`.

## Struktura projekta
inventorySystem/
├── public/
│   ├── index.html                # Početna stranica za prijavu
│   ├── dashboard.html            # Stranica za dashboard
│   ├── style.css                 # Glavni CSS za aplikaciju
│   ├── style-dashboard.css       # CSS za dashboard stranicu
│   ├── style-navbar.css          # CSS za navigacioni meni
│   └── js/
│       ├── dashboard/
│       │   ├── main.js           # Glavna logika za dashboard
│       │   ├── partners.js       # Logika za rad sa partnerima
│       │   ├── productManager.js # Upravljanje proizvodima
│       │   ├── productsTable.js  # Logika za tabelu proizvoda
│       │   ├── ui.js             # Funkcije za korisnički interfejs
│       │   └── utils.js          # Pomoćne funkcije (validacija, itd.)
│       ├── helpers/
│       │   └── chartData.js      # Pomoćne funkcije za rad sa grafikonima
│       ├── login.js              # Logika za prijavu korisnika
│       ├── navbar.js             # Logika za navigacioni meni
│       ├── salesChart.js         # Logika za prikaz grafikona prodaje
│       └── salesManager.js       # Upravljanje podacima o prodaji
├── package.json                  # Konfiguracija projekta (zavisnosti i skripte)
├── package-lock.json             # Zaključane verzije zavisnosti
└── node_modules/                 # Zavisnosti instalirane putem npm-a


## Instalacija i pokretanje

1. **Kloniraj repozitorijum:**
   ```bash
   git clone <URL_REPOZITORIJUMA>
   cd inventorySystem
## Pokretanje aplikacije lokalno

1. Instaliraj zavisnosti:
   ```bash
   npm install
2. Pokreni lokalni server:
npx http-server ./public
3. Otvori aplikaciju u browseru:
http://localhost:8080
