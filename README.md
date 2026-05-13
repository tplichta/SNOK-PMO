# SNOK PMO Assistant v2 — Instrukcja uruchomienia

## Co to jest
Aplikacja do zarządzania projektami UiPath z wbudowanym AI (Claude).
Moduły: PMO Tracker, Generator dokumentów AI, Baza wiedzy.

---

## Wymagania
- Node.js w wersji 18 lub nowszej (pobierz z nodejs.org)
- Klucz API Anthropic (uzyskaj na console.anthropic.com/settings/keys)

---

## Uruchomienie lokalne (krok po kroku)

### 1. Rozpakuj archiwum
Wypakuj folder `snok-pmo` w dowolnym miejscu na dysku.

### 2. Skonfiguruj klucz API
Skopiuj plik `.env.example` i nazwij go `.env`:
```
cp .env.example .env
```
Otwórz plik `.env` w notatniku i wpisz swój klucz:
```
ANTHROPIC_API_KEY=sk-ant-api03-TwójKluczTutaj
```

### 3. Zainstaluj zależności
Otwórz terminal w folderze `snok-pmo` i wpisz:
```
npm install
```

### 4. Uruchom serwer
```
npm start
```

### 5. Otwórz aplikację
Wejdź w przeglądarce na: **http://localhost:3000**

---

## Udostępnienie dla zespołu (hosting w chmurze)

### Opcja A — Railway (bezpłatny plan, najłatwiejszy)
1. Załóż konto na railway.app
2. Kliknij "New Project" → "Deploy from GitHub"
3. Wgraj kod na GitHub lub użyj opcji "Deploy from local"
4. W ustawieniach projektu dodaj zmienną środowiskową:
   - Klucz: `ANTHROPIC_API_KEY`
   - Wartość: `sk-ant-api03-TwójKlucz`
5. Railway automatycznie uruchomi serwer i da Ci link HTTPS

### Opcja B — Render (bezpłatny plan)
1. Załóż konto na render.com
2. Kliknij "New Web Service"
3. Połącz z repozytorium GitHub lub wgraj pliki
4. Ustaw zmienną `ANTHROPIC_API_KEY` w zakładce Environment
5. Kliknij Deploy

### Opcja C — VPS / serwer firmowy
```
# Na serwerze:
git clone [twoje-repo] snok-pmo
cd snok-pmo
npm install
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env
npm start

# Opcjonalnie: uruchom jako usługę systemd lub przez PM2
npm install -g pm2
pm2 start server.js --name snok-pmo
pm2 startup
pm2 save
```

---

## Bezpieczeństwo
- Klucz API jest przechowywany TYLKO na serwerze w pliku `.env`
- Użytkownicy aplikacji nigdy nie widzą klucza
- Plik `.env` jest w `.gitignore` — nie trafi do repozytorium
- Zalecane: ogranicz dostęp do aplikacji przez VPN lub basic auth

---

## Koszty
Typowe użycie (10-20 zapytań dziennie na użytkownika):
- Claude Sonnet 4: ~$0.03–0.15 dziennie na użytkownika
- Nowe konto Anthropic: $5 kredytów na start

---

## Kontakt
SNOK Sp. z o.o. | office@snok.ai | snok.ai
