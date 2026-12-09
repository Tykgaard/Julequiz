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
  { id: 'jul', name: 'Julens små fælder', icon: '🎄' },
  { id: 'hits', name: 'Hits, hovsa & høj volumen', icon: '🎧' },
  { id: 'finale', name: 'Den sidste snaps', icon: '🥃' }
];

const QUESTIONS = [
  /* ---------- Julens små fælder ---------- */
  { cat: 'jul', q: 'Hvem skrev teksten til “Højt fra træets grønne top” — Danmarks mest velorganiserede slagsmål om julepynt?',
    opts: ['B.S. Ingemann', 'Peter Faber', 'H.C. Andersen', 'N.F.S. Grundtvig'], a: 1,
    fact: 'Peter Faber skrev sangen i 1847. Den perfekte lydkulisse til at diskutere, om stjernen hænger lige.' },

  { cat: 'jul', q: 'Gävlebocken — den gigantiske svenske julebuk — blev rejst første gang i hvilket år?',
    opts: ['1963', '1966', '1971', '1974'], a: 1,
    fact: 'Siden 1966 har Gävle rejst en halmbuk på omkring 13 meter. Dens årlige overlevelse er næsten en cliffhanger.' },

  { cat: 'jul', q: 'Det svenske ord “glögg” kommer af “glödgat vin”. Hvad betyder det omtrent?',
    opts: ['Krydret vin', 'Opvarmet vin', 'Sødet vin', 'Gæret vin'], a: 1,
    fact: '“Glödga” betyder at varme eller gløde. Med andre ord: vin med vinterjakke på.' },

  { cat: 'jul', q: 'Den første kendte adventskrans med lys blev lavet i 1839. I hvilket land?',
    opts: ['Danmark', 'Tyskland', 'Sverige', 'Østrig'], a: 1,
    fact: 'Johann Hinrich Wichern lavede den i Hamborg. Originalen havde så mange lys, at den lignede en mindre brandøvelse.' },

  { cat: 'jul', q: '“Stille Nacht” blev sunget første gang juleaften i hvilket år?',
    opts: ['1798', '1818', '1838', '1858'], a: 1,
    fact: 'Den havde premiere i Oberndorf i Østrig i 1818 — ledsaget af guitar, fordi kirkens orgel var ude af drift.' },

  /* ---------- Hits, hovsa & høj volumen ---------- */
  { cat: 'hits', q: 'Se musikvideoen: Hvilket schweizisk skisportssted lagde sne til Whams Last Christmas?',
    opts: ['Zermatt', 'Saas-Fee', 'Davos', 'Verbier'], a: 1,
    fact: 'Videoen blev optaget i Saas-Fee i 1984. George Michael har muligvis gjort mere for byens vinterturisme end en snekanon.',
    seconds: 40, media: { id: 'E8gmARGvPlI', label: 'Musikvideo · Wham!', start: 25, end: 37 } },

  { cat: 'hits', q: 'Dancing Queen ligger på hvilket ABBA-album? Du får lov at nynne, men ikke at google.',
    opts: ['Arrival', 'Voulez-Vous', 'The Album', 'Super Trouper'], a: 0,
    fact: 'Arrival udkom i 1976. Omslaget med ABBA i helikopteren er blevet et af pophistoriens mest genkendelige.' },

  { cat: 'hits', q: 'Se musikvideoen: Hvilken producer stod bag Michael Jacksons album Thriller?',
    opts: ['Quincy Jones', 'Nile Rodgers', 'Phil Spector', 'Brian Eno'], a: 0,
    fact: 'Quincy Jones producerede også Off the Wall og Bad. Han var med andre ord lidt mere end ham, der trykkede på play.',
    seconds: 40, media: { id: 'Zi_XLOBDo_Y', label: 'Musikvideo · Michael Jackson', start: 10, end: 22 } },

  { cat: 'hits', q: 'Den allerførste musikvideo på MTV var ikke Billie Jean. Hvilken sang åbnede kanalen i 1981?',
    opts: ['Video Killed the Radio Star', 'Take on Me', 'Money for Nothing', 'Sweet Dreams'], a: 0,
    fact: 'The Buggles åbnede MTV 1. august 1981. Videoen havde allerede forudsagt, at radioen skulle få en hård tid.' },

  { cat: 'hits', q: 'D-A-D måtte forkorte sit oprindelige navn, Disneyland After Dark. Hvem fik dem til det?',
    opts: ['Disney', 'Warner Bros.', 'Universal', 'Mickey Mouse personligt'], a: 0,
    fact: 'Disney protesterede mod navnet. Bandet beholdt initialerne — og slap for at spille “Når du ser et stjerneskud”.' },

  { cat: 'hits', q: 'Se musikvideoen: Hvilken ABBA-sang blev oprindeligt udgivet på singlen i 1976?',
    opts: ['Fernando', 'Dancing Queen', 'Mamma Mia', 'Knowing Me, Knowing You'], a: 1,
    fact: 'Dancing Queen blev ABBAs eneste nummer ét på den amerikanske Billboard Hot 100.',
    seconds: 40, media: { id: 'xFrGuyw1V8s', label: 'Musikvideo · ABBA', start: 20, end: 32 } },

  /* ---------- Den sidste snaps ---------- */
  { cat: 'finale', q: 'Hvad var den første SMS-besked, sendt i 1992?',
    opts: ['“Merry Christmas”', '“Test 1-2-3”', '“Ring til mig”', '“Glædelig jul :)”'], a: 0,
    fact: 'Neil Papworth sendte “Merry Christmas” til en kollega. Verdens første sms var altså allerede en julehilsen.' },

  { cat: 'finale', q: 'Hvilken planet har et døgn, der er længere end dens år?',
    opts: ['Merkur', 'Venus', 'Mars', 'Neptun'], a: 1,
    fact: 'Venus bruger længere tid på at rotere én gang om sig selv, end den bruger på et omløb om Solen. Langsom morgen.' },

  { cat: 'finale', q: 'Hvilket er verdens største ørken?',
    opts: ['Sahara', 'Gobi', 'Arabiske ørken', 'Antarktis'], a: 3,
    fact: 'Ørken betyder meget lidt nedbør, ikke meget sand. Antarktis vinder — og får næppe brug for afterski.' },

  { cat: 'finale', q: 'Hvor mange Grammy-priser vandt Michael Jacksons Thriller ved uddelingen i 1984?',
    opts: ['4', '6', '8', '10'], a: 2,
    fact: 'Thriller vandt otte Grammy-priser den aften. Det er omtrent én pris pr. gang, man nåede at sige “måneskridt”.' },

  { cat: 'finale', q: 'På et almindeligt sæt terninger: Hvad giver summen af de to sider, der ligger over for hinanden?',
    opts: ['6', '7', '8', '9'], a: 1,
    fact: 'Modstående sider giver altid 7. Et lille stykke matematik, der er nyttigt, når nogen påstår at have slået en “umulig” sekser.' }
];

module.exports = { QUESTIONS, CATEGORIES };
