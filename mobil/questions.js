'use strict';

/* ================================================================
   Julequiz-spørgsmål — mobiludgaven
   cat     : kategori-id
   q       : spørgsmål
   opts    : fire svarmuligheder
   a       : korrekt svar (0=A, 1=B, 2=C, 3=D)
   fact    : kort fun fact efter facit
   seconds : valgfri ekstra svartid
   media   : valgfrit musikklip, der vises på værts-skærmen
================================================================ */

const CATEGORIES = [
  { id: 'jul', name: 'Danske juletraditioner', icon: '🎄' },
  { id: 'hits', name: 'Julehits & nostalgi', icon: '🎧' },
  { id: 'finale', name: 'Finale: hurtig & skæv', icon: '✨' }
];

const QUESTIONS = [
  /* ---------- Danske juletraditioner ---------- */
  { cat: 'jul', q: 'Hvornår fejrer de fleste danskere juleaften?',
    opts: ['23. december', '24. december', '25. december', 'Første søndag i advent'], a: 1,
    fact: 'I Danmark samles mange om juletræ, and eller flæskesteg og gaver den 24. december.' },

  { cat: 'jul', q: 'Hvad gemmer man traditionelt i risalamanden?',
    opts: ['En hel hasselnød', 'En mandel', 'En kaffebønne', 'En lille sukkerstok'], a: 1,
    fact: 'Den, der finder mandlen, får ofte mandelgaven — eller æren af at holde pokerfjæset længst.' },

  { cat: 'jul', q: 'Hvor mange lys er der normalt på en adventskrans?',
    opts: ['To', 'Tre', 'Fire', 'Fem'], a: 2,
    fact: 'Ét lys for hver søndag i advent. Nogle tænder dem alle på én gang — men det er en anden quiz.' },

  { cat: 'jul', q: 'Hvilken tv-nisse debuterede i julekalenderen Alletiders Jul?',
    opts: ['Pyrus', 'Tinka', 'Nissebanden', 'Pelle Pilot'], a: 0,
    fact: 'Alletiders Jul blev vist på TV 2 i 1994, og Jan Linnebjerg spillede Pyrus.' },

  { cat: 'jul', q: 'Hvilket land forbindes især med den store halm-julebuk i Gävle?',
    opts: ['Norge', 'Sverige', 'Island', 'Tyskland'], a: 1,
    fact: 'Gävlebocken er blevet rejst i den svenske by Gävle siden 1966. Dens skæbne følges næsten som en sportsbegivenhed.' },

  /* ---------- Julehits & nostalgi ---------- */
  { cat: 'hits', q: 'Lyt til klippet: Hvilken britisk duo står bag Last Christmas?',
    opts: ['Pet Shop Boys', 'Wham!', 'Eurythmics', 'Tears for Fears'], a: 1,
    fact: 'Wham! udgav Last Christmas i 1984. George Michael skrev og producerede sangen.',
    seconds: 35, media: { id: 'E8gmARGvPlI', label: 'Musikklip · spil introen', start: 25, end: 37 } },

  { cat: 'hits', q: 'Hvem spiller Kevin McCallister i Alene Hjemme?',
    opts: ['Macaulay Culkin', 'Elijah Wood', 'Joseph Gordon-Levitt', 'Daniel Radcliffe'], a: 0,
    fact: 'Filmen udkom i 1990. Macaulay Culkin var 10 år, da den havde premiere.' },

  { cat: 'hits', q: 'Lyt til klippet: Hvilken svensk gruppe synger Dancing Queen?',
    opts: ['Roxette', 'Ace of Base', 'ABBA', 'A*Teens'], a: 2,
    fact: 'Dancing Queen udkom i 1976 og blev ABBAs eneste nummer ét på den amerikanske Billboard Hot 100.',
    seconds: 35, media: { id: 'xFrGuyw1V8s', label: 'Musikklip · spil introen', start: 20, end: 32 } },

  { cat: 'hits', q: 'Hvilket dansk band udgav Barbie Girl i 1997?',
    opts: ['Me & My', 'Aqua', 'Cartoons', 'Daze'], a: 1,
    fact: 'Aqua blev et internationalt popfænomen — og Barbie Girl blev et kæmpe hit i sommeren 1997.' },

  { cat: 'hits', q: 'Lyt til klippet: Hvem synger Billie Jean?',
    opts: ['Prince', 'Stevie Wonder', 'Michael Jackson', 'Lionel Richie'], a: 2,
    fact: 'Billie Jean lå på Thriller fra 1982. Den berømte moonwalk kom senere ved Motown 25.',
    seconds: 35, media: { id: 'Zi_XLOBDo_Y', label: 'Musikklip · spil introen', start: 10, end: 22 } },

  /* ---------- Finale: hurtig & skæv ---------- */
  { cat: 'finale', q: 'Hvilket dyr har tre hjerter og blåt blod?',
    opts: ['Haj', 'Blæksprutte', 'Pingvin', 'Søhest'], a: 1,
    fact: 'To hjerter pumper blod til gællerne, og ét sender det rundt i kroppen. Ret meget julefrokost for ét dyr.' },

  { cat: 'finale', q: 'Hvilken farve har isbjørnens hud under pelsen?',
    opts: ['Hvid', 'Sort', 'Lyserød', 'Blå'], a: 1,
    fact: 'Pelsen ser hvid ud, men huden er sort. Et effektivt lille trick til at samle varme.' },

  { cat: 'finale', q: 'Du laver 2 liter gløgg og skænker 2 deciliter til hver af 7 personer. Hvor meget er der tilbage?',
    opts: ['0,2 liter', '0,4 liter', '0,6 liter', '1 liter'], a: 2,
    fact: 'Syv gange 2 deciliter er 1,4 liter. Den sidste portion er til quizværten.' },

  { cat: 'finale', q: 'Hvilken planet er hjemsted for Olympus Mons, solsystemets største kendte vulkan?',
    opts: ['Venus', 'Jorden', 'Mars', 'Jupiter'], a: 2,
    fact: 'Olympus Mons er omkring 22 kilometer høj — næsten tre gange Mount Everest.' },

  { cat: 'finale', q: 'På en almindelig terning: Hvilket tal ligger over for 1?',
    opts: ['2', '4', '5', '6'], a: 3,
    fact: 'På en standardterning summerer modstående sider til 7. Nu må ingen vende terningen for at tjekke.' }
];

module.exports = { QUESTIONS, CATEGORIES };
