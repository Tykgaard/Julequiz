'use strict';

/* Julequiz til mobiludgaven.
   chain: sætninger, hvor sidste ord gentages først i næste sætning.
   media: video afspilles direkte på værts-skærmen.
*/
const CATEGORIES = [
  { id: 'jul', name: 'Julens små fælder', icon: '🎄' },
  { id: 'hits', name: 'Klippet afslører det', icon: '🎬' },
  { id: 'finale', name: 'Den sidste snaps', icon: '🥃' }
];

const QUESTIONS = [
  { cat: 'jul',
    chain: [
      'Til at betale julegaverne må nissen have penge i en bank.',
      'Bank kan også betyde jorden langs en flod.',
      'Flod kan føre os til verdens største tropiske regnskov: Amazonas.',
      'Amazonas er både navnet på en flod og på den enorme regnskov. Hvad kaldes regnskoven?'
    ],
    opts: ['Amazonas', 'Congos regnskov', 'Daintree', 'Borneos regnskov'], a: 0,
    fact: 'Amazonas er verdens største tropiske regnskov og strækker sig gennem flere lande i Sydamerika.' },

  { cat: 'jul',
    chain: [
      'Et julekort kan godt være kort.',
      'Kort viser også lande og øer uden mange ord.',
      'Ord som “ø” bliver vigtige, når man taler om Grønland.',
      'Grønland er verdens største hvad, når kontinenterne ikke tælles med?'
    ],
    opts: ['Halvø', 'Ø', 'Land', 'Øgruppe'], a: 1,
    fact: 'Grønland er verdens største ø. Australien regnes som et kontinent.' },

  { cat: 'jul',
    chain: [
      'Klik på juleindkøbskurven med din mus.',
      'Mus kan også være små dyr, der leder efter småkagerne.',
      'Småkagerne lokker dem ind i spisekammeret.',
      'Spisekammeret kan få besøg af en gnaver. Hvilken dyregruppe hører mus til?'
    ],
    opts: ['Gnavere', 'Haredyr', 'Spidsmus', 'Flagermus'], a: 0,
    fact: 'Mus er gnavere. De bruger fortænderne så flittigt, at de vokser hele livet.' },

  { cat: 'jul',
    chain: [
      'Nissen løfter juletræet med en kran.',
      'Kran kan også betyde vandhanen i køkkenet.',
      'Køkkenet er dér, hvor man kan fylde et glas med vand.',
      'Vand består af hvor mange hydrogenatomer og oxygenatomer?'
    ],
    opts: ['1 hydrogen og 2 oxygen', '2 hydrogen og 2 oxygen', '1 hydrogen og 1 oxygen', '2 hydrogen og 1 oxygen'], a: 3,
    fact: 'H₂O betyder to hydrogenatomer og ét oxygenatom. Kranen i køkkenet er ikke en kemiker, men den leverer råvaren.' },

  { cat: 'jul',
    chain: [
      'Julegaven gemmer sig i en kasse.',
      'Kasse kan også være stedet, hvor man betaler i supermarkedet.',
      'Supermarkedet lægger moms oven i prisen og beregner moms.',
      'Moms er normalt hvor mange procent i Danmark?'
    ],
    opts: ['20 %', '24 %', '25 %', '22 %'], a: 2,
    fact: 'Den almindelige danske momssats er 25 %. Kassebåndet kører hurtigere, end man kan regne drikkepengene ud.' },

  { cat: 'hits',
    chain: [
      'Rensdyret skal finde vej gennem sneen.',
      'Sneen knirker under slæden og efterlader et spor.',
      'Spor kan være fodaftryk eller et spor i en film.',
      'Film kan vise dyr fra flere vinkler. Hvilken familie tilhører rensdyret i klippet?'
    ],
    opts: ['Hundefamilien', 'Hestefamilien', 'Kattefamilien', 'Hjortefamilien'], a: 3,
    fact: 'Rensdyr hører til hjortefamilien. På latin hedder arten Rangifer tarandus.',
    seconds: 90,
    media: { src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Reindeer%20(Rangifer%20tarandus)%20in%20Avon%20Valley.webm', label: 'Videoklip · Rensdyr', attribution: 'The Nature Box · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Reindeer_(Rangifer_tarandus)_in_Avon_Valley.webm' } },

  { cat: 'hits',
    chain: [
      'En juleaften kan man se en måne.',
      'Måne kan være vores naturlige satellit.',
      'Satellit kan være et kunstigt apparat eller en naturlig måne.',
      'Måne er her Månen set fra dens overflade: hvilket himmellegeme ser du gå ned bag Månen i klippet?'
    ],
    opts: ['Mars', 'Jorden', 'Solen', 'Venus'], a: 1,
    fact: 'Klippet viser Jorden gå ned bag Månens horisont, filmet af astronaut Reid Wiseman under Artemis II.',
    seconds: 90,
    media: { src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Only%20one%20chance%20in%20this%20lifetime.webm', label: 'Videoklip · Jorden set fra Månen', attribution: 'Reid Wiseman / NASA · Public domain (US)', source: 'https://commons.wikimedia.org/wiki/File:Only_one_chance_in_this_lifetime.webm' } },

  { cat: 'hits',
    chain: [
      'På julebordet tæller vi skiver af flæskesteg, ikke mål.',
      'Mål kan betyde noget, man sætter sig for, eller en scoring i fodbold.',
      'Fodbold spilles på en bane.',
      'Bane til fodbold: hvor mange spillere pr. hold ved kampens start?'
    ],
    opts: ['9', '10', '11', '12'], a: 2,
    fact: 'Et almindeligt fodboldhold starter med 11 spillere på banen, inklusive målmanden.',
    seconds: 90,
    media: { src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Amateurfu%C3%9Fball%20Torschuss%20von%20oben.webm', label: 'Videoklip · Fodboldskud', attribution: 'Maximilian Schönherr · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Amateurfu%C3%9Fball_Torschuss_von_oben.webm' } },

  { cat: 'hits',
    chain: [
      'En snekugle kan gemme på en lille verden.',
      'Verden bliver dækket af sne i klippet.',
      'Klippet viser vand, der falder som sne.',
      'Sne er frosset vand. Ved hvor mange grader Celsius fryser vand normalt?'
    ],
    opts: ['−5 °C', '0 °C', '−1 °C', '5 °C'], a: 1,
    fact: 'Rent vand fryser ved 0 °C ved normalt lufttryk. Snefnug kan dog godt have rejst langt, før de lander i snekuglen.',
    seconds: 90,
    media: { src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Enjoying%20Snow.webm', label: 'Videoklip · Snevejr', attribution: 'Sapna Sony · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Enjoying_Snow.webm' } },

  { cat: 'hits',
    chain: [
      'Juletræet står midt i stuen.',
      'Stuen kan fyldes med musik og blinkende lys.',
      'Lys kan også komme fra en stjerne.',
      'Stjerne kan være julepynt, men juletræsskikken forbindes især med hvilket land?'
    ],
    opts: ['Danmark', 'Tyskland', 'Italien', 'Norge'], a: 1,
    fact: 'Det pyntede juletræ forbindes især med Tyskland, hvor skikken blev udbredt i 1500-tallet.',
    seconds: 90,
    media: { src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Christmas%20Tree%20-%20Spinning%20Spiral%20Sparkly%20Gold.webm', label: 'Videoklip · Juletræ i guld', attribution: 'BitwiseCreative · CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Christmas_Tree_-_Spinning_Spiral_Sparkly_Gold.webm' } },

  { cat: 'finale',
    chain: [
      'Gaven er pakket ind med et bånd.',
      'Bånd kan også være magnetbånd, der lagrer musik.',
      'Musik kunne i 1981 ses på en ny tv-kanal, MTV.',
      'MTV åbnede med en video om, at radioen blev slået af skærmen. Hvilken sang var det?'
    ],
    opts: ['Video Killed the Radio Star', 'Take on Me', 'Money for Nothing', 'Sweet Dreams'], a: 0,
    fact: 'The Buggles åbnede MTV den 1. august 1981 med “Video Killed the Radio Star”. Titlen viste sig at være lidt profetisk.' },

  { cat: 'finale',
    chain: [
      'En stjerne kan toppe træet.',
      'Træet kan stå under en stjerneklar himmel.',
      'Himmel rummer himmellegemer som stjerner og planeter.',
      'Planeter kredser om stjerner, og vores planet kredser om Solen.',
      'Solen er den nærmeste stjerne; hvad hedder den næstnærmeste?'
    ],
    opts: ['Sirius', 'Betelgeuse', 'Proxima Centauri', 'Polaris'], a: 2,
    fact: 'Proxima Centauri er den nærmeste stjerne efter Solen, godt fire lysår væk.' },

  { cat: 'finale',
    chain: [
      'En nisse hopper over en stabel gaver med et spring.',
      'Spring er også den måde, en springer bevæger sig på i skak.',
      'Skak begynder med lige mange brikker på hver side.',
      'Side af brættet: hvor mange brikker har hver spiller ved spillets start?'
    ],
    opts: ['12', '14', '16', '18'], a: 2,
    fact: 'Hver spiller starter med 16 brikker. Springeren er den eneste brik, der kan hoppe over andre.' },

  { cat: 'finale',
    chain: [
      'Et julekort kan godt være kort.',
      'Kort kan også være papirbrikker, man deler ud i et spil.',
      'Spil kan spilles med et sæt kort.',
      'Kort: hvor mange er der i et almindeligt sæt uden jokere?'
    ],
    opts: ['48', '50', '54', '52'], a: 3,
    fact: 'Et standardspil har 52 kort uden jokere. Den heldige julemand får stadig ikke lov at tælle kort i kasinoet.' },

  { cat: 'finale',
    chain: [
      'Et lys kan stå på julebordet.',
      'Julebordet bliver oplyst af mange lys.',
      'Lys kan også beskrive, hvor hurtigt fotoner rejser.',
      'Rejser lys i vakuum med cirka hvor mange kilometer i sekundet?'
    ],
    opts: ['300.000', '30.000', '3.000', '3.000.000'], a: 0,
    fact: 'Lysets hastighed i vakuum er cirka 299.792 kilometer i sekundet — hurtigt nok til at nå Månen på godt ét sekund.' }
];

for (const q of QUESTIONS) q.q = q.chain.join(' ');

module.exports = { QUESTIONS, CATEGORIES };
