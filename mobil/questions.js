'use strict';

/* ================================================================
   Julequiz-spørgsmål — rediger gerne! For hvert spørgsmål:
   cat  : 'jul' | 'halvfems' | 'viden'
   q    : spørgsmålet
   opts : 4 svarmuligheder (A, B, C, D)
   a    : indeks på det rigtige svar (0=A, 1=B, 2=C, 3=D)
   fact : sjov fakta der vises efter facit
================================================================ */

const CATEGORIES = [
  { id: 'jul', name: 'Dansk jul', icon: '🎄' },
  { id: 'halvfems', name: "80'erne & 90'erne", icon: '📼' },
  { id: 'viden', name: 'Generel viden m. humor', icon: '🧠' }
];

const QUESTIONS = [
  /* ---------- Dansk jul ---------- */
  { cat: 'jul', q: 'Hvilken farve har tallene på et klassisk kalenderlys?',
    opts: ['Rød', 'Blå', 'Guld', 'Neonpink'], a: 0,
    fact: 'Kalenderlyset blev populært i Danmark i 1930\'erne – og tallene SKAL være røde. Det er næsten lov.' },

  { cat: 'jul', q: 'Under hvilken plante skal man ifølge traditionen kysse?',
    opts: ['Kristtorn', 'Mistelten', 'Gran', 'Padderok'], a: 1,
    fact: 'Misteltenen er en halvparasit, der lever af træer. Romantik med en mørk side.' },

  { cat: 'jul', q: 'Hvad kaldes Julemanden i Sverige?',
    opts: ['Julenissen', 'Jultomten', 'Julebocken', 'Svenske-Santa'], a: 1,
    fact: 'Jultomten – og han er historisk set en blanding af julemand og gårdnissen.' },

  { cat: 'jul', q: 'Hvad er den klassiske hovedret på mange danske juleborde?',
    opts: ['Kylling i karry', 'Sushibræt', 'Flæskesteg med svær', 'Pandekager'], a: 2,
    fact: 'Flæskestegen skal have sprøde svær. Ellers er det officielt en skandale.' },

  { cat: 'jul', q: 'Hvor mange lys har en typisk dansk adventskrans?',
    opts: ['3', '4', '5', 'Ét kæmpestort'], a: 1,
    fact: 'Ét pr. søndag i advent – tændt i rækkefølge frem mod 4. søndag.' },

  { cat: 'jul', q: 'Hvad laver man typisk af rester af risengrød?',
    opts: ['Vafler', 'Iskager', 'Klatkager', 'Pizza'], a: 2,
    fact: 'Klatkager: grøden blandes med æg og mel og steges gyldne på panden. Mmm.' },

  { cat: 'jul', q: 'Hvor bor Julemanden ifølge den danske tradition?',
    opts: ['Grønland', 'Nordpolen', 'Finland', 'Rødovre'], a: 0,
    fact: 'Danmark er et af de få lande, der sender breve til Julemanden i Grønland. Han svarer årligt til ca. 30.000 børn!' },

  { cat: 'jul', q: 'I hvilken ret gemmer man ofte én mandel – og den, der finder den, vinder en gave?',
    opts: ['Rugbrød', 'Leverpostej', 'Kartoffelsalat', 'Ris à la mande'], a: 3,
    fact: 'Mandelgaven er århundreder gammel tradition. Chefen for spyttet vinder.' },

  { cat: 'jul', q: 'I hvilken julekalender-serie optrådte nissen Pyrus for første gang?',
    opts: ['Alletiders jul', 'Bamses jul', 'Nissebanden', 'Magnus og myggen'], a: 0,
    fact: '"Alletiders jul" fra 1994 på TV 2 – med Jan Linnebjerg som Pyrus.' },

  /* ---------- 80'erne & 90'erne ---------- */
  { cat: 'halvfems', q: 'I hvilket år faldt Berlinmuren?',
    opts: ['1985', '1987', '1989', '1991'], a: 2,
    fact: '9. november 1989 – og der blev slået mønter ud af muren i mere end én forstand.' },

  { cat: 'halvfems', q: 'Hvilket dansk band stod bag "Sleeping My Day Away"?',
    opts: ['D-A-D', 'Gasolin\'', 'Shu-bi-dua', 'TV-2'], a: 0,
    fact: 'D-A-D var oprindeligt "Disneyland After Dark" – indtil en musefabrik krævede navneskift.' },

  { cat: 'halvfems', q: 'Hvem spillede Marty McFly i "Tilbage til Fremtiden"?',
    opts: ['Tom Cruise', 'Michael J. Fox', 'Keanu Reeves', 'Din nabo Søren'], a: 1,
    fact: 'Michael J. Fox filmede samtidig sitcom-serien "Family Ties" – 10-timersdage i flere måneder.' },

  { cat: 'halvfems', q: 'Hvad betyder "V" i VHS?',
    opts: ['Victor', 'Video', 'Vibration', 'Vildt'], a: 1,
    fact: 'Video Home System. "Vil du låne båndet? Så husk at spole tilbage!"' },

  { cat: 'halvfems', q: 'Hvilken håndholdt konsol med grå skærm og Tetris kom på markedet i 1989?',
    opts: ['Game Gear', 'Nintendo DS', 'Game Boy', 'En liste og en blyant'], a: 2,
    fact: 'Game Boy overlevede fald, vinterferier og batteriskifte. Ukendt for nutidens skørskårne smartphones.' },

  { cat: 'halvfems', q: 'Hvilket kassetteformat kæmpede VHS mod i 80\'erne?',
    opts: ['Betamax', 'Blu-ray', 'MiniDisc', 'Kassettebånd (til musik)'], a: 0,
    fact: 'Sony\'s Betamax tabte formatkrigen, selvom mange sagde det var det bedre system. Historien er uretfærdig.' },

  { cat: 'halvfems', q: 'Hvem vandt Melodi Grand Prix for Danmark i år 2000?',
    opts: ['Aqua', 'Brødrene Olsen', 'Michael Learns to Rock', 'Whigfield'], a: 1,
    fact: '"Fly on the Wings of Love" – Danmarks anden Grand Prix-sejr nogensinde.' },

  { cat: 'halvfems', q: 'Hvilken popsanger blev kaldt "King of Pop"?',
    opts: ['Prince', 'George Michael', 'Michael Jackson', 'Kim Larsen'], a: 2,
    fact: 'Før MTV ville et sort ansigt ikke sendes i primetime. Michael Jackson ændrede alt det.' },

  { cat: 'halvfems', q: 'Hvilken sneakersmodel med en pumpeknap var "must have" i 90\'erne?',
    opts: ['Adidas Superstar', 'Converse All Star', 'Nike Cortez', 'Reebok Pump'], a: 3,
    fact: 'Pump knappen "blæste" skoen op om foden. Fungerede måske ikke – men lød fedt.' },

  /* ---------- Generel viden m. humor ---------- */
  { cat: 'viden', q: 'Hvilket havdyr har tre hjerter?',
    opts: ['Hajen', 'Blæksprutten', 'Tunfisken', 'Julemanden efter risengrøden'], a: 1,
    fact: 'Blæksprutten har også blåt blod. Den er grundlæggende et rumvæsen, der blev væk.' },

  { cat: 'viden', q: 'Hvilken planet kaldes "den røde planet"?',
    opts: ['Venus', 'Jupiter', 'Mars', 'Månen'], a: 2,
    fact: 'Månen er forresten slet ikke en planet. Sorry.' },

  { cat: 'viden', q: 'Hvilket af disse dyr kan ikke hoppe?',
    opts: ['Kanin', 'Kænguru', 'Frø', 'Elefant'], a: 3,
    fact: 'En elefant har altid mindst ét ben i jorden. Det er dyrelivets tryghedsnarkoman.' },

  { cat: 'viden', q: 'Hvilken "grønsag" er teknisk set en frugt?',
    opts: ['Gulerod', 'Tomat', 'Kartoffel', 'Løg'], a: 1,
    fact: 'Botanisk set er en frugt noget, der vokser fra blomsten. Salatbaren er grundlæggende et løgnkabinet.' },

  { cat: 'viden', q: 'Til hvad bruger man FLERE ansigtsmuskler?',
    opts: ['At smile', 'At surmule', 'At blinke', 'At gabe'], a: 1,
    fact: 'Ca. 43 muskler til at surmule mod ca. 17 til at smile. Så det er rent fysisk hårdere at være sur.' },

  { cat: 'viden', q: 'Hvor hurtigt bevæger en havesnegl sig typisk?',
    opts: ['Ca. 1 meter i timen', 'Ca. 10 km/t', 'Ca. lydens hastighed', 'Hurtigere end DHL'], a: 0,
    fact: 'Sneglen når ca. 1 meter i timen – altså dagen-dag til at krydse en fodgængerovergang.' },

  { cat: 'viden', q: 'Hvilket mineral er bananer særligt rige på?',
    opts: ['Jern', 'Kalium', 'Calcium', 'Guld (næsten)'], a: 1,
    fact: 'Kalium er med til at styre nervesignaler. Det er derfor bananer er råd til fest.' },

  { cat: 'viden', q: 'Hvad er verdens største ø?',
    opts: ['Madagascar', 'Island', 'Grønland', 'Fyn'], a: 2,
    fact: 'Grønland – ca. 2,2 millioner km². Fyn er dog stadig flottere.' },

  { cat: 'viden', q: 'Hvor mange knogler har et voksent menneske?',
    opts: ['106', '206', '306', '1337'], a: 1,
    fact: '206 knogler. Børn har flere (ca. 270) – nogle vokser sammen undervejs.' }
];

module.exports = { QUESTIONS, CATEGORIES };
