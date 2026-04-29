import { useState, useCallback, useMemo, useRef, useEffect } from "react";

/* ═══ TOKENS ═══ */
const C = {
  bg:"#0A0A0F", bgCard:"#11111a", bgEl:"#15151f",
  border:"#1f1f2a", text:"#fff", textM:"#aaa", textD:"#555566",
  accent:"#00E5FF", accentD:"#00E5FF44",
  danger:"#FF4D6D", success:"#4DFF91", warn:"#F4D35E",
};
const M = "'JetBrains Mono','DM Mono','SF Mono',Menlo,monospace";
const S = "'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";

/* ═══ PLATFORM LOGOS (inline SVG) ═══ */
const PlatformLogo = ({ id, size = 16 }) => {
  const s = size;
  switch (id) {
    case "netflix": return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <path d="M5 2l5.5 20H14L8.5 2H5z" fill="#E50914"/>
        <path d="M19 2h-3.5L10 22h3.5L19 2z" fill="#E50914"/>
        <path d="M5 2h3.5v20H5V2z" fill="#B1060F"/>
        <path d="M15.5 2H19v20h-3.5V2z" fill="#E50914"/>
      </svg>
    );
    case "hbo": return (
      <svg width={s*1.4} height={s} viewBox="0 0 36 20" fill="none">
        <text x="0" y="16" fill="#fff" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="16" letterSpacing="-0.5">HBO</text>
      </svg>
    );
    case "disney": return (
      <svg width={s*1.5} height={s} viewBox="0 0 34 20" fill="none">
        <text x="0" y="15" fill="#0063E5" fontFamily="Arial" fontWeight="700" fontSize="11" letterSpacing="0.5">Disney+</text>
      </svg>
    );
    case "appletv": return (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
        <path d="M17.05 12.54c-.05-2.3 1.88-3.4 1.97-3.45-1.07-1.57-2.74-1.78-3.34-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.84-.82-3.02-.8-1.56.03-2.99.91-3.79 2.3-1.62 2.8-.41 6.96 1.16 9.24.77 1.12 1.7 2.37 2.91 2.33 1.17-.05 1.61-.75 3.02-.75s1.81.75 3.04.73c1.26-.02 2.05-1.14 2.82-2.26.89-1.3 1.25-2.55 1.28-2.62-.03-.01-2.45-.94-2.48-3.73z" fill="#A1A1A1"/>
        <path d="M14.73 5.17c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.72 1.4-.6.69-1.12 1.8-.98 2.86 1.04.08 2.09-.53 2.73-1.32z" fill="#A1A1A1"/>
      </svg>
    );
    case "prime": return (
      <svg width={s*1.4} height={s} viewBox="0 0 34 20" fill="none">
        <text x="0" y="14" fill="#00A8E1" fontFamily="Arial" fontWeight="700" fontSize="10" letterSpacing="0.3">prime</text>
        <path d="M2 17c8 3 18 3 28-2" stroke="#00A8E1" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    );
    case "nrk": return (
      <svg width={s*1.2} height={s} viewBox="0 0 30 20" fill="none">
        <rect width="30" height="20" rx="3" fill="#0064C8"/>
        <text x="4" y="15" fill="#fff" fontFamily="Arial" fontWeight="800" fontSize="12">NRK</text>
      </svg>
    );
    case "viaplay": return (
      <svg width={s*1.4} height={s} viewBox="0 0 34 20" fill="none">
        <text x="0" y="15" fill="#FF6E00" fontFamily="Arial" fontWeight="700" fontSize="10">Viaplay</text>
      </svg>
    );
    case "tv2": return (
      <svg width={s*1.2} height={s} viewBox="0 0 30 20" fill="none">
        <rect width="30" height="20" rx="3" fill="#E40521"/>
        <text x="4" y="15" fill="#fff" fontFamily="Arial" fontWeight="800" fontSize="11">TV2</text>
      </svg>
    );
    default: return null;
  }
};

/* ═══ PLATFORMS ═══ */
const PL = {
  netflix:{n:"Netflix",c:"#E50914"},
  hbo:{n:"HBO",c:"#9B4DCA"},
  disney:{n:"Disney+",c:"#0063E5"},
  appletv:{n:"Apple TV+",c:"#A1A1A1"},
  prime:{n:"Prime",c:"#00A8E1"},
  nrk:{n:"NRK",c:"#0064C8"},
  viaplay:{n:"Viaplay",c:"#FF6E00"},
  tv2:{n:"TV 2 Play",c:"#E40521"},
};

/* ═══ DATA ═══ */
const INIT = [
  {id:"severance",t:"Severance",y:2022,pl:"appletv",pc:"#0F4C5C",ac:"#5BC0BE",ss:[{n:1,e:9},{n:2,e:10}],w:{1:9,2:4},nr:"2026-05-12",ov:"Thriller om bevissthetsadskillelse på jobb.",r:4},
  {id:"succession",t:"Succession",y:2018,pl:"hbo",pc:"#1A1A2E",ac:"#C9A227",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:9},{n:4,e:10}],w:{1:10,2:10,3:9,4:10},nr:null,ov:"Mediemogul og fire barn kjemper om kontroll.",r:5},
  {id:"the-bear",t:"The Bear",y:2022,pl:"disney",pc:"#2D1B0E",ac:"#E63946",ss:[{n:1,e:8},{n:2,e:10},{n:3,e:10}],w:{1:8,2:10,3:3},nr:"2026-06-15",ov:"Kokk arver en sandwichsjappe i Chicago.",r:3},
  {id:"the-last-of-us",t:"The Last of Us",y:2023,pl:"hbo",pc:"#1B2D1B",ac:"#7FB069",ss:[{n:1,e:9},{n:2,e:7}],w:{1:9,2:0},nr:"2026-04-30",ov:"Postapokalyptisk drama basert på spillet.",r:0},
  {id:"fallout",t:"Fallout",y:2024,pl:"prime",pc:"#3D2817",ac:"#F4A261",ss:[{n:1,e:8}],w:{1:5},nr:null,ov:"Retrofuturisme i ødemarkene.",r:0},
  {id:"slowhorses",t:"Slow Horses",y:2022,pl:"appletv",pc:"#1A1A0F",ac:"#B8860B",ss:[{n:1,e:6},{n:2,e:6},{n:3,e:6},{n:4,e:6}],w:{1:6,2:6,3:3},nr:"2026-09-20",ov:"Spioner som har trådt feil, ledet av en genial slask.",r:4},
  {id:"rings",t:"Rings of Power",y:2022,pl:"prime",pc:"#1A0F05",ac:"#D4A017",ss:[{n:1,e:8},{n:2,e:8}],w:{1:8,2:2},nr:"2026-08-15",ov:"Tolkiens Midgard tusenvis av år før ringen.",r:2},
  {id:"skam",t:"SKAM",y:2015,pl:"nrk",pc:"#2A1A2E",ac:"#E040FB",ss:[{n:1,e:11},{n:2,e:12},{n:3,e:10},{n:4,e:10}],w:{1:11,2:12,3:10,4:10},nr:null,ov:"Norsk ungdomsserie som endret TV-formatet.",r:5},
];
const CAT = [
  // ── Netflix ──
  {id:"stranger",t:"Stranger Things",y:2016,pl:"netflix",pc:"#1A0A1F",ac:"#FF0040",ss:[{n:1,e:8},{n:2,e:9},{n:3,e:8},{n:4,e:9},{n:5,e:8}],w:{},nr:"2026-11-15",ov:"Overnaturlig 80-tall i Hawkins."},
  {id:"wednesday",t:"Wednesday",y:2022,pl:"netflix",pc:"#1A1A2E",ac:"#9D0208",ss:[{n:1,e:8},{n:2,e:8}],w:{},nr:"2026-08-10",ov:"Tim Burton + Addams Family."},
  {id:"bb",t:"Breaking Bad",y:2008,pl:"netflix",pc:"#1F2A0F",ac:"#7FB069",ss:[{n:1,e:7},{n:2,e:13},{n:3,e:13},{n:4,e:13},{n:5,e:16}],w:{},nr:null,ov:"Kjemilærer lager metamfetamin."},
  {id:"bcs",t:"Better Call Saul",y:2015,pl:"netflix",pc:"#2A1F0A",ac:"#F4D35E",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:10},{n:5,e:10},{n:6,e:13}],w:{},nr:null,ov:"Hvordan ble Jimmy til Saul Goodman?"},
  {id:"squid",t:"Squid Game",y:2021,pl:"netflix",pc:"#1A0F1A",ac:"#E040FB",ss:[{n:1,e:9},{n:2,e:7}],w:{},nr:null,ov:"Desperate spillere risikerer livet for penger."},
  {id:"dark",t:"Dark",y:2017,pl:"netflix",pc:"#0F0F1A",ac:"#4DA8DA",ss:[{n:1,e:10},{n:2,e:8},{n:3,e:8}],w:{},nr:null,ov:"Tysk sci-fi om tidsreiser og familier i Winden."},
  {id:"crown",t:"The Crown",y:2016,pl:"netflix",pc:"#0A1A2E",ac:"#D4AF37",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:10},{n:5,e:10},{n:6,e:10}],w:{},nr:null,ov:"Det britiske kongehuset gjennom tiårene."},
  {id:"narcos",t:"Narcos",y:2015,pl:"netflix",pc:"#1F2A0F",ac:"#E63946",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10}],w:{},nr:null,ov:"Pablo Escobar og kokainkartellene."},
  {id:"peaky",t:"Peaky Blinders",y:2013,pl:"netflix",pc:"#1A1A1A",ac:"#B0A989",ss:[{n:1,e:6},{n:2,e:6},{n:3,e:6},{n:4,e:6},{n:5,e:6},{n:6,e:6}],w:{},nr:null,ov:"Gangstere i Birmingham på 1920-tallet."},
  {id:"ragnarok",t:"Ragnarok",y:2020,pl:"netflix",pc:"#0F1A2A",ac:"#4DA8DA",ss:[{n:1,e:6},{n:2,e:6},{n:3,e:6}],w:{},nr:null,ov:"Norrøn mytologi møter klimakrisen."},
  {id:"borgen",t:"Borgen",y:2010,pl:"netflix",pc:"#0A1F2A",ac:"#577590",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:8}],w:{},nr:null,ov:"Dansk politisk drama."},
  {id:"youngroyals",t:"Young Royals",y:2021,pl:"netflix",pc:"#2D2D5C",ac:"#B8B8FF",ss:[{n:1,e:6},{n:2,e:6},{n:3,e:6}],w:{},nr:null,ov:"Svensk prins på eliteskole."},
  {id:"blackmirror",t:"Black Mirror",y:2011,pl:"netflix",pc:"#0A0A1A",ac:"#888",ss:[{n:1,e:3},{n:2,e:3},{n:3,e:6},{n:4,e:6},{n:5,e:3},{n:6,e:5},{n:7,e:6}],w:{},nr:null,ov:"Dystopisk antologi om teknologi og samfunn."},
  {id:"therain",t:"The Rain",y:2018,pl:"netflix",pc:"#0A1A1A",ac:"#5BC0BE",ss:[{n:1,e:8},{n:2,e:6},{n:3,e:6}],w:{},nr:null,ov:"Dansk postapokalyptisk thriller."},
  // ── HBO ──
  {id:"hotd",t:"House of the Dragon",y:2022,pl:"hbo",pc:"#1A0F0F",ac:"#9D0208",ss:[{n:1,e:10},{n:2,e:8}],w:{},nr:"2026-07-20",ov:"Targaryen-borgerkrig, 200 år før GoT."},
  {id:"got",t:"Game of Thrones",y:2011,pl:"hbo",pc:"#0A0A1F",ac:"#C9A227",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:10},{n:5,e:10},{n:6,e:10},{n:7,e:7},{n:8,e:6}],w:{},nr:null,ov:"Maktkamp i Westeros med drager."},
  {id:"wl",t:"The White Lotus",y:2021,pl:"hbo",pc:"#2A1F2A",ac:"#F4A261",ss:[{n:1,e:6},{n:2,e:7},{n:3,e:8}],w:{},nr:"2026-07-01",ov:"Satirisk drama på luksushotell."},
  {id:"truedetective",t:"True Detective",y:2014,pl:"hbo",pc:"#1A1A1A",ac:"#8D6E63",ss:[{n:1,e:8},{n:2,e:8},{n:3,e:8},{n:4,e:6}],w:{},nr:null,ov:"Anthology-krimserie. Sesong 1 er kult."},
  {id:"euphoria",t:"Euphoria",y:2019,pl:"hbo",pc:"#2D0F2D",ac:"#E040FB",ss:[{n:1,e:8},{n:2,e:8}],w:{},nr:"2026-12-01",ov:"Visuelt drama om tenåringer og identitet."},
  {id:"chernobyl",t:"Chernobyl",y:2019,pl:"hbo",pc:"#1A1A0F",ac:"#7FB069",ss:[{n:1,e:5}],w:{},nr:null,ov:"Gripping miniserie om atomkatastrofen."},
  {id:"beforeigners",t:"Beforeigners",y:2019,pl:"hbo",pc:"#1F1A2A",ac:"#7FB069",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:null,ov:"Norsk sci-fi. Mennesker fra fortiden i Oslo."},
  {id:"thegilded",t:"The Gilded Age",y:2022,pl:"hbo",pc:"#2A1F0A",ac:"#D4AF37",ss:[{n:1,e:9},{n:2,e:8},{n:3,e:8}],w:{},nr:"2026-10-01",ov:"New Yorks overklasse på 1880-tallet."},
  // ── Disney+ ──
  {id:"shogun",t:"Shōgun",y:2024,pl:"disney",pc:"#3D1F1F",ac:"#E76F51",ss:[{n:1,e:10}],w:{},nr:"2026-09-01",ov:"Historisk drama om makt i Japan."},
  {id:"andor",t:"Andor",y:2022,pl:"disney",pc:"#0F1419",ac:"#577590",ss:[{n:1,e:12},{n:2,e:12}],w:{},nr:null,ov:"Star Wars mørkere spinoff."},
  {id:"mando",t:"The Mandalorian",y:2019,pl:"disney",pc:"#2A2A1F",ac:"#B0A989",ss:[{n:1,e:8},{n:2,e:8},{n:3,e:8}],w:{},nr:null,ov:"Dusørjeger og Baby Yoda i Star Wars."},
  {id:"loki",t:"Loki",y:2021,pl:"disney",pc:"#0F1A0F",ac:"#4DFF91",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:null,ov:"Luringen fra Asgard vs. tidsvarianter."},
  {id:"ahsoka",t:"Ahsoka",y:2023,pl:"disney",pc:"#1A1A2E",ac:"#FF6B35",ss:[{n:1,e:8}],w:{},nr:"2026-11-01",ov:"Star Wars. Ahsoka Tano på jakt etter Thrawn."},
  {id:"onlymurders",t:"Only Murders in the Building",y:2021,pl:"disney",pc:"#2A1A0F",ac:"#E63946",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:10}],w:{},nr:null,ov:"Tre true crime-fans løser faktiske mord."},
  // ── Apple TV+ ──
  {id:"lasso",t:"Ted Lasso",y:2020,pl:"appletv",pc:"#1A3A2E",ac:"#A8DADC",ss:[{n:1,e:10},{n:2,e:12},{n:3,e:12}],w:{},nr:null,ov:"Amerikansk trener i Premier League."},
  {id:"foundation",t:"Foundation",y:2021,pl:"appletv",pc:"#0A0A2E",ac:"#7B68EE",ss:[{n:1,e:10},{n:2,e:10}],w:{},nr:"2026-10-15",ov:"Asimovs galaktiske epos om sivilisasjonens fall."},
  {id:"silo",t:"Silo",y:2023,pl:"appletv",pc:"#1A1A0F",ac:"#8D6E63",ss:[{n:1,e:10},{n:2,e:10}],w:{},nr:null,ov:"Mennesker bor i en gigantisk underjordisk silo."},
  {id:"morningshow",t:"The Morning Show",y:2019,pl:"appletv",pc:"#1F1A0A",ac:"#F4D35E",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10}],w:{},nr:null,ov:"Drama bak kulissene i et morgenshow."},
  {id:"shrinking",t:"Shrinking",y:2023,pl:"appletv",pc:"#0F2A1A",ac:"#A8DADC",ss:[{n:1,e:10},{n:2,e:12}],w:{},nr:null,ov:"Terapeut begynner å gi ærlige råd. Jason Segel."},
  // ── Prime Video ──
  {id:"mrr",t:"Mr. Robot",y:2015,pl:"prime",pc:"#0A1A0F",ac:"#7FB069",ss:[{n:1,e:10},{n:2,e:12},{n:3,e:10},{n:4,e:13}],w:{},nr:null,ov:"Hacker vil styrte et megaselskap."},
  {id:"boys",t:"The Boys",y:2019,pl:"prime",pc:"#1A0F0F",ac:"#E63946",ss:[{n:1,e:8},{n:2,e:8},{n:3,e:8},{n:4,e:8}],w:{},nr:null,ov:"Superhelter er korrupte. Noen må stoppe dem."},
  {id:"reacher",t:"Reacher",y:2022,pl:"prime",pc:"#1A1A0F",ac:"#C9A227",ss:[{n:1,e:8},{n:2,e:8},{n:3,e:8}],w:{},nr:null,ov:"Stor fyr, liten by, mye action."},
  {id:"expanse",t:"The Expanse",y:2015,pl:"prime",pc:"#0A0F1A",ac:"#4DA8DA",ss:[{n:1,e:10},{n:2,e:13},{n:3,e:13},{n:4,e:10},{n:5,e:10},{n:6,e:6}],w:{},nr:null,ov:"Politisk sci-fi i solsystemet."},
  {id:"fleabag",t:"Fleabag",y:2016,pl:"prime",pc:"#2A1A2A",ac:"#E040FB",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:null,ov:"Phoebe Waller-Bridges geniale one-woman-show."},
  {id:"citadel",t:"Citadel",y:2023,pl:"prime",pc:"#0F1419",ac:"#577590",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:"2026-07-15",ov:"Spionpar må gjenoppdage sin fortid."},
  // ── NRK ──
  {id:"exit",t:"Exit",y:2019,pl:"nrk",pc:"#1A1A2E",ac:"#0064C8",ss:[{n:1,e:8},{n:2,e:8},{n:3,e:8}],w:{},nr:null,ov:"Norsk drama om finansmenn på Vestkanten."},
  {id:"okkupert",t:"Okkupert",y:2015,pl:"nrk",pc:"#1A0F0F",ac:"#E63946",ss:[{n:1,e:10},{n:2,e:8},{n:3,e:6}],w:{},nr:null,ov:"Hva om Russland okkuperte Norge stille?"},
  {id:"lykkeland",t:"Lykkeland",y:2018,pl:"nrk",pc:"#1A1F0F",ac:"#F4D35E",ss:[{n:1,e:8},{n:2,e:6}],w:{},nr:null,ov:"Stavanger på 70-tallet — da oljen kom."},
  {id:"makta",t:"Makta",y:2023,pl:"nrk",pc:"#1A0F1F",ac:"#9D4EDD",ss:[{n:1,e:8},{n:2,e:8}],w:{},nr:"2026-10-15",ov:"Norsk satire om Gro Harlem Brundtland."},
  {id:"forbrytelsen",t:"Forbrytelsen",y:2007,pl:"nrk",pc:"#0F0F1A",ac:"#8D6E63",ss:[{n:1,e:20},{n:2,e:10},{n:3,e:10}],w:{},nr:null,ov:"Sarah Lund. Islandsgenser. Nordic noir."},
  {id:"frikjent",t:"Frikjent",y:2015,pl:"nrk",pc:"#0F1A1A",ac:"#5BC0BE",ss:[{n:1,e:10},{n:2,e:10}],w:{},nr:null,ov:"Frikjent for drap — men er han uskyldig?"},
  {id:"heimebane",t:"Heimebane",y:2018,pl:"nrk",pc:"#1A2A0F",ac:"#7FB069",ss:[{n:1,e:8},{n:2,e:8}],w:{},nr:null,ov:"Norges første kvinnelige toppfotballtrener."},
  // ── Viaplay ──
  {id:"bron",t:"Broen",y:2011,pl:"viaplay",pc:"#0F1A1A",ac:"#FF6E00",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:10},{n:4,e:8}],w:{},nr:null,ov:"Dansk-svensk krim. Lik på Øresundbroen."},
  {id:"catchme",t:"Furia",y:2021,pl:"viaplay",pc:"#1A0F1A",ac:"#E63946",ss:[{n:1,e:8}],w:{},nr:null,ov:"Norsk thriller om høyreekstremisme."},
  {id:"wisting",t:"Wisting",y:2019,pl:"viaplay",pc:"#1A1A1F",ac:"#577590",ss:[{n:1,e:10},{n:2,e:10},{n:3,e:8}],w:{},nr:null,ov:"Norsk krim basert på Jørn Lier Horsts bøker."},
  {id:"torpederna",t:"Torpederna",y:2022,pl:"viaplay",pc:"#1A0F0A",ac:"#FF6E00",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:null,ov:"Svensk krim om gjeldsinndrivere."},
  {id:"blaaljus",t:"Blåljus",y:2023,pl:"viaplay",pc:"#0A0F2A",ac:"#4DA8DA",ss:[{n:1,e:8}],w:{},nr:null,ov:"Svensk politi-drama fra Malmö."},
  // ── TV 2 Play ──
  {id:"roeng",t:"Roeng",y:2022,pl:"tv2",pc:"#1A0F0F",ac:"#E40521",ss:[{n:1,e:6},{n:2,e:6}],w:{},nr:null,ov:"Dansk thriller på en mystisk øy."},
  {id:"sommerdahl",t:"Sommerdahl",y:2020,pl:"tv2",pc:"#0F2A2A",ac:"#5BC0BE",ss:[{n:1,e:4},{n:2,e:4},{n:3,e:4}],w:{},nr:null,ov:"Dansk krim med solskinn og mord."},
  {id:"hvitetaarer",t:"Hvite gutter",y:2018,pl:"tv2",pc:"#1A1A2E",ac:"#E040FB",ss:[{n:1,e:8},{n:2,e:8}],w:{},nr:null,ov:"Fire kamerater i Bergen. Rå dramakomedie."},
  {id:"monster",t:"Monster",y:2017,pl:"tv2",pc:"#0F0F1A",ac:"#9D0208",ss:[{n:1,e:6}],w:{},nr:null,ov:"Norsk thrillerserie. Mørk og intens."},
];

/* ═══ HELPERS ═══ */
const totE=s=>s.ss.reduce((a,b)=>a+b.e,0);
const watE=s=>Object.values(s.w).reduce((a,b)=>a+b,0);
const pct=s=>{const t=totE(s);return t===0?0:Math.round((watE(s)/t)*100);};
const nxt=s=>{for(const sn of s.ss){const seen=s.w[sn.n]||0;if(seen<sn.e)return`S${sn.n}E${seen+1}`;}return"Fullført";};
const dU=d=>Math.ceil((new Date(d)-new Date())/864e5);
const fD=d=>new Date(d).toLocaleDateString("nb-NO",{day:"numeric",month:"long"});

/* ═══ CSS ═══ */
const sid="sc5s";
if(typeof document!=="undefined"&&!document.getElementById(sid)){
  const st=document.createElement("style");st.id=sid;
  st.textContent=`
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
  @keyframes fi{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes sd{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
  @keyframes si{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
  @keyframes st{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
  @keyframes sg{0%,100%{box-shadow:0 0 8px #00E5FF33}50%{box-shadow:0 0 20px #00E5FF55}}
  .sg>*{animation:fi .4s ease both}
  .sg>*:nth-child(1){animation-delay:.02s}.sg>*:nth-child(2){animation-delay:.06s}
  .sg>*:nth-child(3){animation-delay:.1s}.sg>*:nth-child(4){animation-delay:.14s}
  .sg>*:nth-child(5){animation-delay:.18s}.sg>*:nth-child(6){animation-delay:.22s}
  .sg>*:nth-child(7){animation-delay:.26s}.sg>*:nth-child(8){animation-delay:.3s}
  `;document.head.appendChild(st);
}

/* ═══ POSTER ═══ */
const Poster=({show:s,size:sz=64})=>{
  const h=Math.abs(s.t.split("").reduce((a,c)=>((a<<5)-a)+c.charCodeAt(0),0));
  const shapes=[];
  for(let i=0;i<5;i++){
    const x=(h*(i+1)*17)%80+10,y=(h*(i+2)*13)%110+20,r=(h*(i+3)*7)%18+6,op=0.12+((h*(i+1))%25)/100;
    shapes.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${s.ac}" opacity="${op}"/>`);
  }
  shapes.push(`<line x1="${(h*3)%90+5}" y1="${(h*7)%50+10}" x2="${(h*11)%90+5}" y2="${(h*13)%50+90}" stroke="${s.ac}" stroke-width="0.8" opacity="0.15"/>`);
  shapes.push(`<line x1="${(h*5)%90+5}" y1="${(h*9)%50+20}" x2="${(h*17)%90+5}" y2="${(h*19)%50+80}" stroke="${s.ac}" stroke-width="0.5" opacity="0.1"/>`);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150"><defs><linearGradient id="g${h%999}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${s.pc}"/><stop offset="100%" stop-color="${s.ac}" stop-opacity="0.25"/></linearGradient></defs><rect width="100" height="150" fill="url(#g${h%999})"/>${shapes.join("")}<rect y="95" width="100" height="55" fill="black" opacity="0.45"/></svg>`;
  return(
    <div style={{width:sz,height:sz*1.5,borderRadius:10,overflow:"hidden",flexShrink:0,position:"relative",boxShadow:"0 4px 16px rgba(0,0,0,.5)"}}>
      <img src={`data:image/svg+xml,${encodeURIComponent(svg)}`} alt="" style={{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0}}/>
      <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 40%,rgba(0,0,0,.65) 100%)"}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent)"}}/>
      <span style={{position:"absolute",bottom:sz>80?8:5,left:sz>80?8:5,right:4,fontFamily:M,fontSize:sz>100?11:sz>70?9:7,color:s.ac,letterSpacing:".08em",textTransform:"uppercase",fontWeight:700,lineHeight:1.1,textShadow:"0 1px 6px rgba(0,0,0,.9)",zIndex:2}}>
        {s.t.length>14?s.t.split(" ").slice(0,2).join(" "):s.t}
      </span>
    </div>
  );
};

/* ═══ SMALL COMPONENTS ═══ */
const Badge=({pl:platform})=>{
  const p=PL[platform];if(!p)return null;
  return(
    <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 6px",borderRadius:4,background:`${p.c}18`,height:20}}>
      <PlatformLogo id={platform} size={14}/>
    </span>
  );
};

const PBar=({pct:p,color:cl,height:h=3})=>(<div style={{height:h,width:"100%",background:C.border,borderRadius:h,overflow:"hidden"}}><div style={{height:"100%",width:`${p}%`,background:cl||C.accent,boxShadow:p>0?`0 0 10px ${cl||C.accent}66`:"none",transition:"width .5s cubic-bezier(.4,0,.2,1)",borderRadius:h}}/></div>);

const Stars=({r=0,onChange,sz=16})=>(<div style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(i=>(<button key={i} onClick={()=>onChange?.(r===i?0:i)} style={{background:"transparent",border:"none",cursor:onChange?"pointer":"default",padding:1,color:i<=r?C.warn:C.textD,fontSize:sz,transition:"transform .15s"}}>{i<=r?"★":"☆"}</button>))}</div>);

const Sec=({title:ti,children:ch,count:ct})=>(<div style={{marginBottom:26}}><div style={{display:"flex",alignItems:"baseline",gap:8,marginBottom:11}}><div style={{fontFamily:M,fontSize:10,letterSpacing:".2em",color:C.textD,fontWeight:600}}>{ti}</div>{ct!==undefined&&<span style={{fontFamily:M,fontSize:10,color:C.accent,fontWeight:600}}>{ct}</span>}</div>{ch}</div>);

const Toast=({message:msg})=>msg?(<div style={{position:"absolute",bottom:100,left:"50%",transform:"translateX(-50%)",background:"rgba(16,16,24,.96)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",border:`1px solid ${C.accent}44`,boxShadow:`0 12px 32px rgba(0,0,0,.7),0 0 20px ${C.accent}22`,padding:"11px 18px",borderRadius:12,color:C.text,fontSize:13,fontFamily:M,display:"flex",alignItems:"center",gap:9,zIndex:100,animation:"st .3s cubic-bezier(.34,1.56,.64,1)",whiteSpace:"nowrap"}}><span style={{color:C.accent}}>✓</span>{msg}</div>):null;

/* ═══ SHOW ROW ═══ */
const Row=({show:s,onClick,onRemove})=>{
  const p=pct(s),nx=nxt(s);
  const [sx,setSx]=useState(0),[sw,setSw]=useState(false);const sr=useRef(0);
  return(
    <div style={{position:"relative",overflow:"hidden",borderRadius:14}}>
      <div style={{position:"absolute",right:0,top:0,bottom:0,width:110,background:`linear-gradient(90deg,transparent,${C.danger}cc)`,display:"flex",alignItems:"center",justifyContent:"flex-end",paddingRight:16,borderRadius:14}}><span style={{fontFamily:M,fontSize:10,color:"#fff",letterSpacing:".1em"}}>FJERN</span></div>
      <button onClick={onClick}
        onTouchStart={e=>{sr.current=e.touches[0].clientX;setSw(true);}}
        onTouchMove={e=>{if(sw){const d=e.touches[0].clientX-sr.current;if(d<0)setSx(Math.max(d,-110));}}}
        onTouchEnd={()=>{setSw(false);if(sx<-65&&onRemove)onRemove();setSx(0);}}
        style={{display:"flex",gap:11,padding:11,background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:14,width:"100%",textAlign:"left",cursor:"pointer",color:C.text,fontFamily:S,transition:sw?"none":"all .3s cubic-bezier(.4,0,.2,1)",transform:`translateX(${sx}px)`,position:"relative",zIndex:2}}>
        <Poster show={s} size={52}/>
        <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",justifyContent:"space-between",gap:3}}>
          <div>
            <div style={{fontWeight:600,fontSize:15,marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.t}</div>
            <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
              <Badge pl={s.pl}/>
              <span style={{fontFamily:M,fontSize:11,color:p===100?C.success:C.accent}}>{nx}</span>
              {(s.r||0)>0&&<span style={{fontSize:10,color:C.warn}}>{"★".repeat(s.r)}</span>}
            </div>
          </div>
          <div>
            <PBar pct={p} color={s.ac} height={3}/>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:4,fontSize:10,fontFamily:M,color:C.textD}}>
              <span>{watE(s)}/{totE(s)} ep</span>
              <span style={{color:p===100?C.success:C.textD}}>{p}%</span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};

/* ═══ NAV ═══ */
const NI=[{id:"home",l:"Hjem",i:"⌂"},{id:"search",l:"Søk",i:"⊕"},{id:"calendar",l:"Kalender",i:"▦"},{id:"profile",l:"Meg",i:"◉"}];
const Nav=({a,onChange:oc})=>(<div style={{position:"absolute",bottom:0,left:0,right:0,background:"rgba(10,10,15,.94)",backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",borderTop:`1px solid ${C.border}`,display:"flex",padding:"8px 0 22px",zIndex:50}}>{NI.map(t=>{const act=a===t.id;return(<button key={t.id} onClick={()=>oc(t.id)} style={{flex:1,background:"transparent",border:"none",padding:"8px 0",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,color:act?C.accent:C.textD,fontFamily:M,fontSize:9,letterSpacing:".12em",textTransform:"uppercase",transition:"all .25s",position:"relative"}}>{act&&<div style={{position:"absolute",top:-1,left:"30%",right:"30%",height:2,background:C.accent,borderRadius:2,boxShadow:`0 0 8px ${C.accent}`}}/>}<span style={{fontSize:18,lineHeight:1,transition:"transform .2s",transform:act?"scale(1.15)":"scale(1)"}}>{t.i}</span><span style={{opacity:act?1:.6}}>{t.l}</span></button>);})}</div>);

/* ═══ SORT OPTIONS ═══ */
const SORT_OPTIONS = [
  {k:"default", l:"Standard", icon:"≡"},
  {k:"name",    l:"A–Å",     icon:"↓"},
  {k:"nameDesc",l:"Å–A",     icon:"↑"},
  {k:"prog",    l:"Fremgang", icon:"◔"},
  {k:"progLow", l:"Minst sett",icon:"◕"},
  {k:"rate",    l:"Rating",   icon:"★"},
  {k:"year",    l:"Nyest",    icon:"⌚"},
  {k:"yearOld", l:"Eldst",    icon:"⏳"},
  {k:"epCount", l:"Flest ep", icon:"▥"},
  {k:"platform",l:"Plattform",icon:"◎"},
];

const sortFn = (items, key) => {
  const sorted = [...items];
  switch(key) {
    case "name":     sorted.sort((a,b)=>a.t.localeCompare(b.t)); break;
    case "nameDesc": sorted.sort((a,b)=>b.t.localeCompare(a.t)); break;
    case "prog":     sorted.sort((a,b)=>pct(b)-pct(a)); break;
    case "progLow":  sorted.sort((a,b)=>pct(a)-pct(b)); break;
    case "rate":     sorted.sort((a,b)=>(b.r||0)-(a.r||0)); break;
    case "year":     sorted.sort((a,b)=>b.y-a.y); break;
    case "yearOld":  sorted.sort((a,b)=>a.y-b.y); break;
    case "epCount":  sorted.sort((a,b)=>totE(b)-totE(a)); break;
    case "platform": sorted.sort((a,b)=>a.pl.localeCompare(b.pl)); break;
  }
  return sorted;
};

/* ═══ HOME ═══ */
const Home=({lib,onSel,onSearch,onRm,sort,setSort,filt,setFilt})=>{
  const [sf,setSf]=useState(false);
  const sorted=useMemo(()=>{let i=[...lib];if(filt)i=i.filter(s=>s.pl===filt);return sortFn(i,sort);},[lib,sort,filt]);
  const cw=useMemo(()=>sorted.filter(s=>watE(s)>0&&pct(s)<100),[sorted]);
  const un=useMemo(()=>sorted.filter(s=>watE(s)===0),[sorted]);
  const co=useMemo(()=>sorted.filter(s=>pct(s)===100),[sorted]);
  const pls=useMemo(()=>[...new Set(lib.map(s=>s.pl))],[lib]);

  return(<div style={{padding:"0 16px 100px"}}>
    <div style={{paddingTop:18,paddingBottom:14,display:"flex",alignItems:"flex-start",justifyContent:"space-between",animation:"sd .4s ease both"}}>
      <div><div style={{fontFamily:M,fontSize:10,letterSpacing:".2em",color:C.textD,marginBottom:4}}>MITT BIBLIOTEK</div><h1 style={{fontSize:26,fontWeight:700,margin:0,color:C.text,lineHeight:1.1,fontFamily:S}}>Hva er nå?</h1></div>
      <button onClick={()=>setSf(!sf)} style={{background:sf?C.accentD:"transparent",border:`1px solid ${sf?C.accent:C.border}`,borderRadius:10,padding:"9px 11px",color:sf?C.accent:C.textM,cursor:"pointer",transition:"all .2s",fontSize:14}}>⚙</button>
    </div>

    {sf&&(<div style={{marginBottom:14,animation:"sd .3s ease both"}}>
      {/* Sort chips - scrollable */}
      <div style={{marginBottom:8}}>
        <span style={{fontFamily:M,fontSize:9,color:C.textD,letterSpacing:".15em",display:"block",marginBottom:6}}>SORTER</span>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          {SORT_OPTIONS.map(o=>(<button key={o.k} onClick={()=>setSort(sort===o.k?"default":o.k)} style={{padding:"5px 10px",borderRadius:7,border:`1px solid ${sort===o.k?C.accent:C.border}`,background:sort===o.k?C.accentD:"transparent",color:sort===o.k?C.accent:C.textM,fontSize:10,fontFamily:M,cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:4}}>
            <span style={{fontSize:11}}>{o.icon}</span>{o.l}
          </button>))}
        </div>
      </div>
      {/* Platform filter with logos */}
      <div>
        <span style={{fontFamily:M,fontSize:9,color:C.textD,letterSpacing:".15em",display:"block",marginBottom:6}}>PLATTFORM</span>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
          <button onClick={()=>setFilt(null)} style={{padding:"5px 10px",borderRadius:7,border:`1px solid ${!filt?C.accent:C.border}`,background:!filt?C.accentD:"transparent",color:!filt?C.accent:C.textM,fontSize:10,fontFamily:M,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>Alle</button>
          {pls.map(pl=>{const p=PL[pl];return p?(<button key={pl} onClick={()=>setFilt(filt===pl?null:pl)} style={{padding:"4px 8px",borderRadius:7,border:`1px solid ${filt===pl?p.c:C.border}`,background:filt===pl?`${p.c}18`:"transparent",cursor:"pointer",display:"flex",alignItems:"center",gap:3,transition:"all .2s"}}>
            <PlatformLogo id={pl} size={14}/>
          </button>):null;})}
        </div>
      </div>
    </div>)}

    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:22,animation:"fi .5s ease .1s both"}}>
      {[{l:"Følger",v:cw.length,c:C.accent},{l:"Ikke startet",v:un.length,c:C.text},{l:"Fullført",v:co.length,c:C.success}].map((s,i)=>(<div key={i} style={{padding:"13px 11px",background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:12,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${s.c}00,${s.c}44)`}}/><div style={{fontSize:24,fontWeight:700,color:s.c,fontFamily:M,lineHeight:1}}>{s.v}</div><div style={{fontSize:9,fontFamily:M,color:C.textD,letterSpacing:".14em",textTransform:"uppercase",marginTop:3}}>{s.l}</div></div>))}
    </div>

    {cw.length>0&&<Sec title="FORTSETT Å SE" count={cw.length}><div className="sg" style={{display:"flex",flexDirection:"column",gap:10}}>{cw.map(s=><Row key={s.id} show={s} onClick={()=>onSel(s.id)} onRemove={()=>onRm(s.id)}/>)}</div></Sec>}
    {un.length>0&&<Sec title="IKKE STARTET" count={un.length}><div className="sg" style={{display:"flex",flexDirection:"column",gap:10}}>{un.map(s=><Row key={s.id} show={s} onClick={()=>onSel(s.id)} onRemove={()=>onRm(s.id)}/>)}</div></Sec>}
    {co.length>0&&<Sec title="FULLFØRT" count={co.length}><div className="sg" style={{display:"flex",flexDirection:"column",gap:10}}>{co.map(s=><Row key={s.id} show={s} onClick={()=>onSel(s.id)} onRemove={()=>onRm(s.id)}/>)}</div></Sec>}
    {lib.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:C.textM,animation:"fi .5s ease both"}}><div style={{fontSize:36,opacity:.3,marginBottom:16}}>📺</div><h3 style={{color:C.text,marginBottom:8}}>Tomt bibliotek</h3><p style={{fontSize:13,marginBottom:20}}>Søk opp seriene du følger.</p><button onClick={onSearch} style={{background:C.accent,color:C.bg,border:"none",padding:"12px 24px",borderRadius:10,fontWeight:600,cursor:"pointer",fontFamily:S}}>Legg til serie</button></div>}
  </div>);
};

/* ═══ SEARCH ═══ */
const Search=({lib,onAdd,onSel})=>{
  const [q,setQ]=useState("");const ref=useRef(null);
  const ids=useMemo(()=>new Set(lib.map(s=>s.id)),[lib]);
  const [an,setAn]=useState(null);
  const fl=useMemo(()=>{if(q){const seen=new Set();return[...CAT,...lib].filter(s=>{if(seen.has(s.id))return false;seen.add(s.id);return s.t.toLowerCase().includes(q.toLowerCase());});}return CAT.filter(s=>!ids.has(s.id));},[q,lib,ids]);
  const add=s=>{setAn(s.id);onAdd(s);setTimeout(()=>setAn(null),600);};
  return(<div style={{padding:"0 16px 100px"}}>
    <div style={{paddingTop:18,paddingBottom:14,animation:"sd .4s ease both"}}>
      <div style={{fontFamily:M,fontSize:10,letterSpacing:".2em",color:C.textD,marginBottom:4}}>OPPDAG</div>
      <h1 style={{fontSize:26,fontWeight:700,margin:"0 0 16px",color:C.text,fontFamily:S}}>Finn neste serie</h1>
      <div style={{position:"relative"}}>
        <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:C.textD,fontSize:15}}>🔍</span>
        <input ref={ref} type="text" value={q} onChange={e=>setQ(e.target.value)} placeholder="Søk etter en serie..." style={{width:"100%",padding:"13px 38px 13px 42px",background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:12,color:C.text,fontSize:15,fontFamily:S,outline:"none",transition:"border-color .2s,box-shadow .2s"}} onFocus={e=>{e.target.style.borderColor=C.accent;e.target.style.boxShadow=`0 0 0 3px ${C.accent}22`;}} onBlur={e=>{e.target.style.borderColor=C.border;e.target.style.boxShadow="none";}}/>
        {q&&<button onClick={()=>{setQ("");ref.current?.focus();}} style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"transparent",border:"none",color:C.textD,cursor:"pointer",fontSize:14,padding:4}}>✕</button>}
      </div>
    </div>
    <Sec title={q?(fl.length===0?"INGEN TREFF":`${fl.length} TREFF`):"POPULÆRE NÅ"}>
      {q&&fl.length===0?(<div style={{textAlign:"center",padding:"40px 20px",color:C.textM}}><div style={{fontSize:32,opacity:.3,marginBottom:12}}>🔍</div><p>Ingen treff på «{q}»</p></div>):(
        <div className="sg" style={{display:"flex",flexDirection:"column",gap:10}}>
          {fl.map(s=>{const inL=ids.has(s.id),ja=an===s.id;return(
            <div key={s.id} style={{display:"flex",gap:11,padding:11,background:C.bgCard,border:`1px solid ${ja?C.success:C.border}`,borderRadius:14,alignItems:"center",transition:"all .3s"}}>
              <Poster show={s} size={52}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:600,fontSize:15,color:C.text,marginBottom:3}}>{s.t}</div>
                <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:4}}><Badge pl={s.pl}/><span style={{fontSize:11,color:C.textD,fontFamily:M}}>{s.y}</span></div>
                <div style={{fontSize:12,color:C.textM,lineHeight:1.4,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{s.ov}</div>
              </div>
              <button onClick={()=>inL?onSel(s.id):add(s)} style={{background:inL?"transparent":ja?C.success:C.accent,color:inL?C.accent:C.bg,border:inL?`1px solid ${C.accent}`:"none",width:36,height:36,borderRadius:10,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .25s cubic-bezier(.34,1.56,.64,1)",transform:ja?"scale(1.2)":"scale(1)",fontSize:16}}>{inL?"✓":ja?"✓":"+"}</button>
            </div>);})}
        </div>)}
    </Sec>
  </div>);
};

/* ═══ DETAIL ═══ */
const Detail=({show:s,onBack,onTog,onMark,onRate})=>{
  const p=pct(s),nx=nxt(s);const [ae,setAe]=useState(null);
  const tog=(id,sn,ep)=>{setAe(`${sn}-${ep}`);onTog(id,sn,ep);setTimeout(()=>setAe(null),400);};
  return(<div style={{padding:"0 0 100px"}}>
    <div style={{position:"relative",animation:"fi .4s ease both"}}>
      <div style={{position:"absolute",inset:0,height:200,overflow:"hidden",zIndex:0}}>
        <Poster show={s} size={400}/>
        <div style={{position:"absolute",inset:0,backdropFilter:"blur(30px)",WebkitBackdropFilter:"blur(30px)"}}/>
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg,${s.pc}88 0%,${C.bg} 100%)`}}/>
      </div>
      <div style={{position:"relative",zIndex:1,padding:"12px 16px 24px"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,.08)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,.12)",borderRadius:10,padding:"8px 14px 8px 10px",color:C.text,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,marginBottom:18,fontSize:12,fontFamily:M,letterSpacing:".08em"}}>← TILBAKE</button>
        <div style={{display:"flex",gap:14,marginBottom:14}}>
          <Poster show={s} size={120}/>
          <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
            <h1 style={{fontSize:22,fontWeight:700,margin:"0 0 6px",color:C.text,lineHeight:1.15,fontFamily:S}}>{s.t}</h1>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}><Badge pl={s.pl}/><span style={{fontSize:12,color:C.textD,fontFamily:M}}>{s.y}</span></div>
            <Stars r={s.r||0} onChange={r=>onRate(s.id,r)} sz={18}/>
          </div>
        </div>
        <p style={{fontSize:13,lineHeight:1.55,color:C.textM,margin:"0 0 16px"}}>{s.ov}</p>
        <div style={{padding:14,background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:14,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:0,left:0,width:`${p}%`,height:"100%",background:`linear-gradient(90deg,${s.ac}08,${s.ac}04)`,transition:"width .5s ease"}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:10,position:"relative"}}>
            <div><div style={{fontFamily:M,fontSize:9,color:C.textD,letterSpacing:".18em",marginBottom:3}}>NESTE OPP</div><div style={{fontSize:18,fontWeight:600,fontFamily:M,color:p===100?C.success:s.ac}}>{nx}</div></div>
            <div style={{textAlign:"right"}}><div style={{fontSize:26,fontWeight:700,fontFamily:M,color:C.text,lineHeight:1}}>{p}<span style={{fontSize:13,color:C.textD}}>%</span></div><div style={{fontSize:10,color:C.textD,fontFamily:M}}>{watE(s)}/{totE(s)}</div></div>
          </div>
          <PBar pct={p} color={s.ac} height={4}/>
        </div>
        {s.nr&&<div style={{marginTop:10,padding:"9px 13px",background:`${s.ac}12`,border:`1px solid ${s.ac}28`,borderRadius:12,display:"flex",alignItems:"center",gap:8,fontSize:12,color:s.ac,fontFamily:M,animation:"sg 3s ease infinite"}}>✦ Neste episode {fD(s.nr)}</div>}
      </div>
    </div>
    <div style={{padding:"0 16px"}}>
      {watE(s)===0&&<div style={{display:"flex",alignItems:"flex-start",gap:8,padding:"9px 12px",background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:12,marginBottom:14,fontSize:12,color:C.textM,lineHeight:1.45}}><span style={{color:C.accent,flexShrink:0}}>ℹ</span><div>Trykk på en episode for å markere alle til og med den som sett.</div></div>}
      {s.ss.map((sn,si)=>{const seen=s.w[sn.n]||0;const sp=Math.round((seen/sn.e)*100);return(
        <div key={sn.n} style={{marginBottom:20,animation:`fi .4s ease ${.1+si*.08}s both`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
            <div><div style={{display:"flex",alignItems:"baseline",gap:8}}><span style={{fontWeight:700,fontSize:15,color:C.text}}>Sesong {sn.n}</span><span style={{fontSize:10,fontFamily:M,color:sp===100?C.success:C.textD}}>{sp}%</span></div><div style={{fontSize:10,fontFamily:M,color:C.textD,marginTop:1}}>{seen} av {sn.e} sett</div></div>
            <button onClick={()=>onMark(s.id,sn.n)} style={{background:"transparent",border:`1px solid ${seen===sn.e?C.success+"66":C.border}`,color:seen===sn.e?C.success:C.textM,padding:"5px 11px",borderRadius:8,fontSize:10,fontFamily:M,cursor:"pointer"}}>{seen===sn.e?"✓ SETT":"MARKER ALT"}</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:5}}>
            {Array.from({length:sn.e},(_,i)=>{const ep=i+1,w=ep<=seen,anim=ae===`${sn.n}-${ep}`;return(<button key={ep} onClick={()=>tog(s.id,sn.n,ep)} style={{aspectRatio:"1",background:w?`linear-gradient(135deg,${s.ac},${s.ac}cc)`:C.bgCard,border:`1px solid ${w?s.ac:C.border}`,borderRadius:8,color:w?C.bg:C.textM,fontSize:13,fontWeight:w?700:500,fontFamily:M,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s cubic-bezier(.34,1.56,.64,1)",transform:anim?"scale(1.15)":"scale(1)",boxShadow:w?`0 2px 8px ${s.ac}44`:"none"}}>{ep}</button>);})}
          </div>
        </div>);})}
    </div>
  </div>);
};

/* ═══ CALENDAR ═══ */
const Cal=({lib})=>{
  const up=lib.filter(s=>s.nr).sort((a,b)=>new Date(a.nr)-new Date(b.nr));
  return(<div style={{padding:"0 16px 100px"}}>
    <div style={{paddingTop:18,paddingBottom:14,animation:"sd .4s ease both"}}><div style={{fontFamily:M,fontSize:10,letterSpacing:".2em",color:C.textD,marginBottom:4}}>KALENDER</div><h1 style={{fontSize:26,fontWeight:700,margin:"0 0 18px",color:C.text,fontFamily:S}}>Kommende episoder</h1></div>
    {up.length===0?<div style={{textAlign:"center",padding:"50px 20px",color:C.textM}}><div style={{fontSize:36,opacity:.3,marginBottom:16}}>📅</div><p>Ingen episoder på vei</p></div>:(
      <div className="sg" style={{display:"flex",flexDirection:"column",gap:10}}>{up.map(s=>{const d=new Date(s.nr),dy=dU(s.nr),dl=dy<=0?"i dag!":dy===1?"i morgen":`om ${dy} d`,im=dy<=3;return(
        <div key={s.id} style={{display:"flex",gap:11,padding:11,background:C.bgCard,border:`1px solid ${im?s.ac+"44":C.border}`,borderRadius:14,alignItems:"center",animation:im?"sg 3s ease infinite":undefined}}>
          <Poster show={s} size={46}/>
          <div style={{width:48,textAlign:"center",padding:"7px 0",background:C.bgEl,borderRadius:9,flexShrink:0,border:`1px solid ${C.border}`}}><div style={{fontFamily:M,fontSize:8,color:C.textD,textTransform:"uppercase",letterSpacing:".1em"}}>{d.toLocaleDateString("nb-NO",{month:"short"})}</div><div style={{fontSize:20,fontWeight:700,color:im?s.ac:C.accent,fontFamily:M,lineHeight:1.2}}>{d.getDate()}</div></div>
          <div style={{flex:1,minWidth:0}}><div style={{fontWeight:600,fontSize:15,color:C.text,marginBottom:4}}>{s.t}</div><div style={{display:"flex",gap:6,alignItems:"center"}}><Badge pl={s.pl}/><span style={{fontFamily:M,fontSize:11,color:im?s.ac:C.textD,fontWeight:im?600:400}}>{dl}</span></div></div>
        </div>);})}</div>)}
  </div>);
};

/* ═══ PROFILE ═══ */
const Prof=({lib,onReset})=>{
  const te=lib.reduce((s,x)=>s+watE(x),0),th=Math.round((te*45)/60);
  const ar=useMemo(()=>{const r=lib.filter(s=>(s.r||0)>0);return r.length===0?"0":(r.reduce((s,x)=>s+x.r,0)/r.length).toFixed(1);},[lib]);
  const tp=useMemo(()=>{const c={};lib.forEach(s=>{c[s.pl]=(c[s.pl]||0)+watE(s);});const t=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];return t?t[0]:null;},[lib]);
  return(<div style={{padding:"0 16px 100px"}}>
    <div style={{paddingTop:18,paddingBottom:14,animation:"sd .4s ease both"}}><div style={{fontFamily:M,fontSize:10,letterSpacing:".2em",color:C.textD,marginBottom:4}}>MIN STATISTIKK</div><h1 style={{fontSize:26,fontWeight:700,margin:"0 0 18px",color:C.text,fontFamily:S}}>Du har sett</h1></div>
    <div style={{padding:24,background:`linear-gradient(135deg,${C.bgCard} 0%,${C.accent}08 100%)`,border:`1px solid ${C.border}`,borderRadius:18,marginBottom:12,position:"relative",overflow:"hidden",animation:"si .5s ease both"}}><div style={{position:"absolute",top:-30,right:-30,width:120,height:120,borderRadius:"50%",background:`radial-gradient(circle,${C.accent}11 0%,transparent 70%)`}}/><div style={{fontSize:48,fontWeight:700,color:C.accent,fontFamily:M,lineHeight:1}}>{th}<span style={{fontSize:16,color:C.textM,fontWeight:500}}> timer</span></div><div style={{fontSize:14,color:C.textM,marginTop:8}}>{te} episoder · {lib.length} serier</div></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14,animation:"fi .5s ease .15s both"}}>
      <div style={{padding:14,background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:14}}><div style={{fontSize:9,fontFamily:M,color:C.textD,letterSpacing:".14em",marginBottom:5}}>SNITTRATING</div><div style={{fontSize:20,fontWeight:700,color:C.warn,fontFamily:M}}>{ar} ★</div></div>
      <div style={{padding:14,background:C.bgCard,border:`1px solid ${C.border}`,borderRadius:14}}><div style={{fontSize:9,fontFamily:M,color:C.textD,letterSpacing:".14em",marginBottom:5}}>MEST SETT PÅ</div><div style={{display:"flex",alignItems:"center",gap:6,marginTop:2}}>{tp&&<PlatformLogo id={tp} size={18}/>}<span style={{fontSize:14,fontWeight:600,color:C.text,fontFamily:M}}>{tp?PL[tp]?.n:"—"}</span></div></div>
    </div>
    <div style={{padding:18,background:`linear-gradient(135deg,${C.bgCard},${C.accent}06)`,border:`1px solid ${C.border}`,borderRadius:14,textAlign:"center",color:C.textM,fontSize:13,marginBottom:14}}><span style={{fontSize:18,display:"block",marginBottom:7}}>✦</span><div style={{marginBottom:3,color:C.text,fontWeight:600}}>Premium kommer snart</div><div style={{lineHeight:1.5}}>Push-varsler, anbefalinger og synk.</div></div>
    <button onClick={()=>{if(window.confirm("Tilbakestill?"))onReset();}} style={{width:"100%",padding:"12px 16px",background:"transparent",border:`1px solid ${C.border}`,borderRadius:12,color:C.textD,fontSize:11,fontFamily:M,letterSpacing:".06em",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>↺ TILBAKESTILL</button>
    <div style={{textAlign:"center",fontSize:10,color:C.textD,marginTop:7,fontFamily:M}}>v4.0</div>
  </div>);
};

/* ═══ PERSISTENCE ═══ */
const STORAGE_KEY = "seectrl-lib-v4";
const loadLib = () => { try { const d = localStorage.getItem(STORAGE_KEY); return d ? JSON.parse(d) : null; } catch { return null; } };
const saveLib = (lib) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lib)); } catch {} };

/* ═══ APP ═══ */
export default function App(){
  const [lib,setLib]=useState(()=>loadLib()||INIT);
  const [tab,setTab]=useState("home");
  const [sel,setSel]=useState(null);
  const [toast,setToast]=useState(null);
  const [sort,setSort]=useState("default");
  const [filt,setFilt]=useState(null);

  // Persist to localStorage on every change
  useEffect(()=>{saveLib(lib);},[lib]);

  const msg=useCallback(m=>{setToast({message:m,id:Date.now()});setTimeout(()=>setToast(null),2200);},[]);
  const add=useCallback(s=>{setLib(p=>{if(p.some(x=>x.id===s.id))return p;return[...p,{...s,w:{},r:0}];});msg(`«${s.t}» lagt til`);setSel(s.id);},[msg]);
  const rm=useCallback(id=>{setLib(p=>{const s=p.find(x=>x.id===id);if(s)msg(`«${s.t}» fjernet`);return p.filter(x=>x.id!==id);});},[msg]);
  const tog=useCallback((id,sn,ep)=>{setLib(p=>p.map(s=>{if(s.id!==id)return s;const seen=s.w[sn]||0;const nw=ep===seen?ep-1:ep;return{...s,w:{...s.w,[sn]:Math.max(0,nw)}};}));},[]);
  const mark=useCallback((id,sn)=>{setLib(p=>p.map(s=>{if(s.id!==id)return s;const t=s.ss.find(x=>x.n===sn).e;const seen=s.w[sn]||0;return{...s,w:{...s.w,[sn]:seen===t?0:t}};}));},[]);
  const rate=useCallback((id,r)=>{setLib(p=>p.map(s=>s.id===id?{...s,r}:s));},[]);
  const reset=useCallback(()=>{setLib(INIT);localStorage.removeItem(STORAGE_KEY);setTab("home");setSel(null);setSort("default");setFilt(null);msg("Tilbakestilt");},[msg]);

  const cur=sel?lib.find(s=>s.id===sel):null;
  const scr=()=>{
    if(cur)return <Detail show={cur} onBack={()=>setSel(null)} onTog={tog} onMark={mark} onRate={rate}/>;
    switch(tab){
      case"home":return <Home lib={lib} onSel={setSel} onSearch={()=>setTab("search")} onRm={rm} sort={sort} setSort={setSort} filt={filt} setFilt={setFilt}/>;
      case"search":return <Search lib={lib} onAdd={add} onSel={setSel}/>;
      case"calendar":return <Cal lib={lib}/>;
      case"profile":return <Prof lib={lib} onReset={reset}/>;
    }
  };

  return(
    <div style={{minHeight:"100vh",background:"#000",display:"flex",alignItems:"center",justifyContent:"center",padding:16,fontFamily:S}}>
      <div style={{width:"100%",maxWidth:390,height:800,background:C.bg,borderRadius:44,border:"6px solid #111118",boxShadow:`0 40px 100px rgba(0,229,255,.12),0 10px 40px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.05)`,position:"relative",overflow:"hidden",display:"flex",flexDirection:"column"}}>
        <div style={{padding:"12px 20px 5px",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:12,fontFamily:M,color:C.text,fontWeight:600,flexShrink:0}}>
          <span>9:41</span>
          <span style={{color:C.accent,fontSize:11,letterSpacing:".18em",fontWeight:700}}>seectrl</span>
          <span style={{fontSize:10,letterSpacing:"2px"}}>●●●●</span>
        </div>
        <div style={{flex:1,overflowY:"auto",color:C.text,WebkitOverflowScrolling:"touch"}}>{scr()}</div>
        <Nav a={tab} onChange={t=>{setTab(t);setSel(null);}}/>
        {toast&&<Toast message={toast.message}/>}
      </div>
    </div>
  );
}
