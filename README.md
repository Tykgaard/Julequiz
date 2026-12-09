# 🎄 Julefrokostquizzen

En komplet, interaktiv quiz til julefrokosten med 7 deltagere — i **to varianter**:

| Udgave | Sådan spilles den | Kræver |
|---|---|---|
| **📱 Mobil-udgave** (`mobil/`-mappen) | Alle svarer på deres egen telefon — som Kahoot | Node.js + samme WiFi |
| **🖥️ Offline-udgave** (`index.html`) | Værten styrer alt fra én skærm | Bare en browser |

---

## 📱 Mobil-udgave (anbefalet til fredag)

Deltagerne scanner en QR-kode, skriver deres navn og svarer med store farvede knapper
på deres egen telefon. Værts-skærmen viser spørgsmål, live-antal svar, facit, sjov
fakta, stilling og podium med konfetti — alt med jingle-lyde.

### Sådan kører du den

1. **Installér Node.js** (én gang): hent LTS-versionen på [nodejs.org](https://nodejs.org) og installér (næste-næste-færdig)
2. **Download hele repoet**: grøn **Code**-knap → **Download ZIP** → pak zip-filen ud
3. **Start serveren**:
   - Windows: dobbeltklik `start-windows.bat`
   - Mac: dobbeltklik `start-mac.command` (er det ikke tilladt: højreklik → Åbn, eller kør `bash start-mac.command` i Terminal)
4. Et vindue viser to adresser:
   - Åbn **Værts-adressen** (`http://<ip>:3000`) i browseren på laptoppen → vis den på skærmen/TV'et
   - Telefonerne: **scan QR-koden** på værts-skærmen (eller skriv adressen `…/spil`)
5. Alle skriver deres navn — når alle 7 er med, trykker værten **Start quizzen**

**VIGTIGT:** Telefoner og laptop skal være på **samme WiFi-netværk**. Er det et gæste-WiFi
der blokerer mellem enheder, kan laptoppen i stedet oprette forbindelse til en telefons
personlige hotspot, og alle telefonerne kobler på samme hotspot.

Detaljer: 20 sekunder pr. spørgsmål, hastighedsbonus (1000–1500 point), svar sendes
kun til værten (de andre ser kun antal svarede), og svarer man forkert får man 0 point
(der joker man ikke away med gæt). Telefonerne beholder deres navn, hvis siden genindlæses.

Spørgsmålene kan redigeres i `mobil/questions.js` — struktur og kommentarer står i filen.

---

## 🖥️ Offline-udgave (backup)

En enkelt selvstændig fil (`index.html`) — ingen installation, ingen internetforbindelse.

### Sådan bruger du den

1. Download `index.html` fra repoet (klik på filen → **Download raw file**)
2. Åbn filen i en browser (dobbeltklik) — på en laptop, skærm eller et TV
3. Tryk **⛶** for fuld skærm og **🔊** for at slå lyden til
4. Indtast deltagernes navne og tryk **Lad juleraketten gå!**

## Indhold (mobiludgaven)

- 15 spørgsmål fordelt på 3 runder: danske juletraditioner 🎄 · julehits og nostalgi 🎧 · en hurtig, skæv finale ✨
- Tre musikklip vises på værts-skærmen; deltagerne svarer fra deres egen telefon
- Deltagervisning med rolige, lyse svarkort og et særskilt layout — uden Kahoots fire signaturfarver
- 20 sekunders svartid som udgangspunkt og 35 sekunder til musikklip; hastighedsbonus på rigtige svar
- Live-stilling, podium, konfetti og julelyde

**Musikklippene kræver internet på værts-laptoppen.** Quizzen og telefonernes svar kører fortsat via den lokale server og samme WiFi. Offline-udgaven er uændret.

## Værtsrolle (offline-udgaven)

Quizzen er værtsstyret: værten læser spørgsmålet højt, alle gætter, og værten trykker
**Lås svar og vis facit** og markerer derefter med ét tryk på navneskiltene, hvem der
svarede rigtigt. **Mellemrumstasten** kan bruges i stedet for knapperne.

God fornøjelse! 🎅
