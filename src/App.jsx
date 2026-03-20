import { useState, useEffect, useRef, useCallback } from "react";

// ── Surah data [id, name, arabic, verses, juz]
const SURAHS=[
  [7,"Al-A'raf","\u0627\u0644\u0623\u0639\u0631\u0627\u0641",206,8],[8,"Al-Anfal","\u0627\u0644\u0623\u0646\u0641\u0627\u0644",75,9],[9,"At-Tawba","\u0627\u0644\u062a\u0648\u0628\u0629",129,10],
  [10,"Yunus","\u064a\u0648\u0646\u0633",109,11],[11,"Hud","\u0647\u0648\u062f",123,11],[12,"Yusuf","\u064a\u0648\u0633\u0641",111,12],
  [13,"Ar-Ra'd","\u0627\u0644\u0631\u0639\u062f",43,13],[14,"Ibrahim","\u0625\u0628\u0631\u0627\u0647\u064a\u0645",52,13],[15,"Al-Hijr","\u0627\u0644\u062d\u062c\u0631",99,14],
  [16,"An-Nahl","\u0627\u0644\u0646\u062d\u0644",128,14],[17,"Al-Isra","\u0627\u0644\u0625\u0633\u0631\u0627\u0621",111,15],[18,"Al-Kahf","\u0627\u0644\u0643\u0647\u0641",110,15],
  [19,"Maryam","\u0645\u0631\u064a\u0645",98,16],[20,"Ta-Ha","\u0637\u0647",135,16],[21,"Al-Anbiya","\u0627\u0644\u0623\u0646\u0628\u064a\u0627\u0621",112,17],
  [22,"Al-Hajj","\u0627\u0644\u062d\u062c",78,17],[23,"Al-Mu'minun","\u0627\u0644\u0645\u0624\u0645\u0646\u0648\u0646",118,18],[24,"An-Nur","\u0627\u0644\u0646\u0648\u0631",64,18],
  [25,"Al-Furqan","\u0627\u0644\u0641\u0631\u0642\u0627\u0646",77,18],[26,"Ash-Shu'ara","\u0627\u0644\u0634\u0639\u0631\u0627\u0621",227,19],[27,"An-Naml","\u0627\u0644\u0646\u0645\u0644",93,19],
  [28,"Al-Qasas","\u0627\u0644\u0642\u0635\u0635",88,20],[29,"Al-Ankabut","\u0627\u0644\u0639\u0646\u0643\u0628\u0648\u062a",69,20],[30,"Ar-Rum","\u0627\u0644\u0631\u0648\u0645",60,21],
  [31,"Luqman","\u0644\u0642\u0645\u0627\u0646",34,21],[32,"As-Sajda","\u0627\u0644\u0633\u062c\u062f\u0629",30,21],[33,"Al-Ahzab","\u0627\u0644\u0623\u062d\u0632\u0627\u0628",73,21],
  [34,"Saba","\u0633\u0628\u0623",54,22],[35,"Fatir","\u0641\u0627\u0637\u0631",45,22],[36,"Ya-Sin","\u064a\u0633",83,22],
  [37,"As-Saffat","\u0627\u0644\u0635\u0627\u0641\u0627\u062a",182,23],[38,"Sad","\u0635",88,23],[39,"Az-Zumar","\u0627\u0644\u0632\u0645\u0631",75,23],
  [40,"Ghafir","\u063a\u0627\u0641\u0631",85,24],[41,"Fussilat","\u0641\u0635\u0644\u062a",54,24],[42,"Ash-Shura","\u0627\u0644\u0634\u0648\u0631\u0649",53,25],
  [43,"Az-Zukhruf","\u0627\u0644\u0632\u062e\u0631\u0641",89,25],[44,"Ad-Dukhan","\u0627\u0644\u062f\u062e\u0627\u0646",59,25],[45,"Al-Jathiya","\u0627\u0644\u062c\u0627\u062b\u064a\u0629",37,25],
  [46,"Al-Ahqaf","\u0627\u0644\u0623\u062d\u0642\u0627\u0641",35,26],[47,"Muhammad","\u0645\u062d\u0645\u062f",38,26],[48,"Al-Fath","\u0627\u0644\u0641\u062a\u062d",29,26],
  [49,"Al-Hujurat","\u0627\u0644\u062d\u062c\u0631\u0627\u062a",18,26],[50,"Qaf","\u0642",45,26],[51,"Adh-Dhariyat","\u0627\u0644\u0630\u0627\u0631\u064a\u0627\u062a",60,26],
  [52,"At-Tur","\u0627\u0644\u0637\u0648\u0631",49,27],[53,"An-Najm","\u0627\u0644\u0646\u062c\u0645",62,27],[54,"Al-Qamar","\u0627\u0644\u0642\u0645\u0631",55,27],
  [55,"Ar-Rahman","\u0627\u0644\u0631\u062d\u0645\u0646",78,27],[56,"Al-Waqi'a","\u0627\u0644\u0648\u0627\u0642\u0639\u0629",96,27],[57,"Al-Hadid","\u0627\u0644\u062d\u062f\u064a\u062f",29,27],
  [58,"Al-Mujadila","\u0627\u0644\u0645\u062c\u0627\u062f\u0644\u0629",22,28],[59,"Al-Hashr","\u0627\u0644\u062d\u0634\u0631",24,28],[60,"Al-Mumtahana","\u0627\u0644\u0645\u0645\u062a\u062d\u0646\u0629",13,28],
  [61,"As-Saf","\u0627\u0644\u0635\u0641",14,28],[62,"Al-Jumu'a","\u0627\u0644\u062c\u0645\u0639\u0629",11,28],[63,"Al-Munafiqun","\u0627\u0644\u0645\u0646\u0627\u0641\u0642\u0648\u0646",11,28],
  [64,"At-Taghabun","\u0627\u0644\u062a\u063a\u0627\u0628\u0646",18,28],[65,"At-Talaq","\u0627\u0644\u0637\u0644\u0627\u0642",12,28],[66,"At-Tahrim","\u0627\u0644\u062a\u062d\u0631\u064a\u0645",12,28],
  [67,"Al-Mulk","\u0627\u0644\u0645\u0644\u0643",30,29],[68,"Al-Qalam","\u0627\u0644\u0642\u0644\u0645",52,29],[69,"Al-Haqqa","\u0627\u0644\u062d\u0627\u0642\u0629",52,29],
  [70,"Al-Ma'arij","\u0627\u0644\u0645\u0639\u0627\u0631\u062c",44,29],[71,"Nuh","\u0646\u0648\u062d",28,29],[72,"Al-Jinn","\u0627\u0644\u062c\u0646",28,29],
  [73,"Al-Muzzammil","\u0627\u0644\u0645\u0632\u0645\u0644",20,29],[74,"Al-Muddaththir","\u0627\u0644\u0645\u062f\u062b\u0631",56,29],[75,"Al-Qiyama","\u0627\u0644\u0642\u064a\u0627\u0645\u0629",40,29],
  [76,"Al-Insan","\u0627\u0644\u0625\u0646\u0633\u0627\u0646",31,29],[77,"Al-Mursalat","\u0627\u0644\u0645\u0631\u0633\u0644\u0627\u062a",50,29],[78,"An-Naba","\u0627\u0644\u0646\u0628\u0623",40,30],
  [79,"An-Nazi'at","\u0627\u0644\u0646\u0627\u0632\u0639\u0627\u062a",46,30],[80,"Abasa","\u0639\u0628\u0633",42,30],[81,"At-Takwir","\u0627\u0644\u062a\u0643\u0648\u064a\u0631",29,30],
  [82,"Al-Infitar","\u0627\u0644\u0627\u0646\u0641\u0637\u0627\u0631",19,30],[83,"Al-Mutaffifin","\u0627\u0644\u0645\u0637\u0641\u0641\u064a\u0646",36,30],[84,"Al-Inshiqaq","\u0627\u0644\u0627\u0646\u0634\u0642\u0627\u0642",25,30],
  [85,"Al-Buruj","\u0627\u0644\u0628\u0631\u0648\u062c",22,30],[86,"At-Tariq","\u0627\u0644\u0637\u0627\u0631\u0642",17,30],[87,"Al-A'la","\u0627\u0644\u0623\u0639\u0644\u0649",19,30],
  [88,"Al-Ghashiya","\u0627\u0644\u063a\u0627\u0634\u064a\u0629",26,30],[89,"Al-Fajr","\u0627\u0644\u0641\u062c\u0631",30,30],[90,"Al-Balad","\u0627\u0644\u0628\u0644\u062f",20,30],
  [91,"Ash-Shams","\u0627\u0644\u0634\u0645\u0633",15,30],[92,"Al-Layl","\u0627\u0644\u0644\u064a\u0644",21,30],[93,"Ad-Duha","\u0627\u0644\u0636\u062d\u0649",11,30],
  [94,"Ash-Sharh","\u0627\u0644\u0634\u0631\u062d",8,30],[95,"At-Tin","\u0627\u0644\u062a\u064a\u0646",8,30],[96,"Al-Alaq","\u0627\u0644\u0639\u0644\u0642",19,30],
  [97,"Al-Qadr","\u0627\u0644\u0642\u062f\u0631",5,30],[98,"Al-Bayyina","\u0627\u0644\u0628\u064a\u0646\u0629",8,30],[99,"Az-Zalzala","\u0627\u0644\u0632\u0644\u0632\u0644\u0629",8,30],
  [100,"Al-Adiyat","\u0627\u0644\u0639\u0627\u062f\u064a\u0627\u062a",11,30],[101,"Al-Qari'a","\u0627\u0644\u0642\u0627\u0631\u0639\u0629",11,30],[102,"At-Takathur","\u0627\u0644\u062a\u0643\u0627\u062b\u0631",8,30],
  [103,"Al-Asr","\u0627\u0644\u0639\u0635\u0631",3,30],[104,"Al-Humaza","\u0627\u0644\u0647\u0645\u0632\u0629",9,30],[105,"Al-Fil","\u0627\u0644\u0641\u064a\u0644",5,30],
  [106,"Quraysh","\u0642\u0631\u064a\u0634",4,30],[107,"Al-Ma'un","\u0627\u0644\u0645\u0627\u0639\u0648\u0646",7,30],[108,"Al-Kawthar","\u0627\u0644\u0643\u0648\u062b\u0631",3,30],
  [109,"Al-Kafirun","\u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646",6,30],[110,"An-Nasr","\u0627\u0644\u0646\u0635\u0631",3,30],[111,"Al-Masad","\u0627\u0644\u0645\u0633\u062f",5,30],
  [112,"Al-Ikhlas","\u0627\u0644\u0625\u062e\u0644\u0627\u0635",4,30],[113,"Al-Falaq","\u0627\u0644\u0641\u0644\u0642",5,30],[114,"An-Nas","\u0627\u0644\u0646\u0627\u0633",6,30],
];

const SK="hifz_v8";
const LAYER={SABQI_JADID:30,SABQI_QADIM:60,MANZIL:999};
const MIN_REPS_SABAQ=20;
const QURAN_API="https://api.alquran.cloud/v1";

// ── Mutashabihat database: pairs of similar verses that confuse huffadh
const MUTASHABIHAT=[
  {id:"m11",a:{s:7,v:59},b:{s:11,v:50},topic:"Story of Nuh",note:"قصة نوح — البداية متشابهة"},
  {id:"m12",a:{s:7,v:65},b:{s:11,v:61},topic:"Story of Salih",note:"قصة صالح — إلى ثمود أخاهم"},
  {id:"m13",a:{s:7,v:73},b:{s:11,v:84},topic:"Story of Shu'ayb",note:"قصة شعيب — إلى مدين"},
  {id:"m14",a:{s:26,v:105},b:{s:26,v:123},topic:"Repeated refrain",note:"كذّبت قوم نوح/عاد المرسلين"},
  {id:"m15",a:{s:26,v:141},b:{s:26,v:160},topic:"Repeated refrain",note:"كذّبت ثمود/قوم لوط المرسلين"},
  {id:"m16",a:{s:54,v:17},b:{s:54,v:22},topic:"Al-Qamar refrain",note:"ولقد يسّرنا القرآن للذكر"},
  {id:"m17",a:{s:55,v:13},b:{s:55,v:16},topic:"Ar-Rahman refrain",note:"فبأي آلاء ربكما تكذبان — 31×"},
  {id:"m18",a:{s:37,v:123},b:{s:37,v:139},topic:"As-Saffat prophets",note:"وإن إلياس/لوطاً لمن المرسلين"},
  {id:"m19",a:{s:7,v:54},b:{s:10,v:3},topic:"Creation in 6 days",note:"خلق السماوات والأرض في ستة أيام"},
  {id:"m20",a:{s:81,v:1},b:{s:82,v:1},topic:"Yawm al-Qiyama",note:"إذا الشمس / إذا السماء — بدايات متشابهة"},
  {id:"m21",a:{s:84,v:1},b:{s:99,v:1},topic:"Yawm al-Qiyama",note:"إذا السماء انشقت / إذا زلزلت"},
  {id:"m22",a:{s:23,v:12},b:{s:32,v:7},topic:"Creation of man",note:"خلق الإنسان من طين / سلالة"},
  {id:"m23",a:{s:20,v:9},b:{s:79,v:15},topic:"Story of Musa",note:"هل أتاك حديث موسى"},
];

function calcEnd(startStr){const y=new Date(startStr).getFullYear();return `${y}-12-31`;}

function buildSchedule(startStr,endStr){
  const s=new Date(startStr),e=new Date(endStr);
  const total=Math.floor((e-s)/86400000)+1;
  const totalV=SURAHS.reduce((a,[,,,v])=>a+v,0);
  const vpd=totalV/total;
  const sched=[];let day=0;
  for(const [id,name,arabic,verses,juz] of SURAHS){
    const days=Math.max(1,Math.round(verses/vpd));
    const chunk=Math.ceil(verses/days);
    let v=1;
    for(let d=0;d<days&&v<=verses;d++){
      const from=v,to=Math.min(v+chunk-1,verses);
      const dt=new Date(s);dt.setDate(dt.getDate()+day);
      sched.push({date:dt.toISOString().split("T")[0],surahId:id,name,arabic,verses,juz,from,to,full:from===1&&to===verses});
      v=to+1;day++;if(day>=total)break;
    }
    if(day>=total)break;
  }
  return sched;
}

function sm2(card,quality){
  let {ef=2.5,interval=1,reps=0}=card;
  if(quality>=3){if(reps===0)interval=1;else if(reps===1)interval=3;else interval=Math.round(interval*ef);ef=Math.max(1.3,ef+(0.1-(5-quality)*(0.08+(5-quality)*0.02)));reps++;}
  else{reps=0;interval=1;ef=Math.max(1.3,ef-0.2);}
  return{ef:Math.round(ef*100)/100,interval,reps};
}

const GRADES=[
  {min:0,ar:"\u0645\u0628\u062a\u062f\u0626",fr:"D\u00e9butant",color:"#8B8FA8"},{min:150,ar:"\u062a\u0627\u0644\u064d",fr:"R\u00e9citant",color:"#6B9FD4"},
  {min:400,ar:"\u0642\u0627\u0631\u0626",fr:"قارئ",color:"#4DB87A"},{min:900,ar:"\u0645\u064f\u0631\u0627\u062c\u0650\u0639",fr:"R\u00e9viseur",color:"#EF9F27"},
  {min:1800,ar:"\u062d\u0627\u0641\u0638",fr:"حافظ",color:"#D4A843"},{min:3500,ar:"\u062d\u0627\u0641\u0638 \u0645\u0627\u0647\u0631",fr:"Ma\u00eetre",color:"#C084FC"},
  {min:6000,ar:"\u0645\u064f\u062a\u0642\u0650\u0646",fr:"متقن",color:"#F59E0B"},
];

const QUALITIES=[
  {q:5,label:"ممتاز",ar:"\u0645\u0645\u062a\u0627\u0632",color:"#4DB87A",bg:"rgba(77,184,122,0.15)",xp:20},{q:4,label:"جيد",ar:"\u062c\u064a\u062f",color:"#D4A843",bg:"rgba(212,168,67,0.15)",xp:15},
  {q:3,label:"مقبول",ar:"\u0645\u0642\u0628\u0648\u0644",color:"#6B9FD4",bg:"rgba(107,159,212,0.15)",xp:10},{q:2,label:"صعب",ar:"\u0635\u0639\u0628",color:"#EF9F27",bg:"rgba(239,159,39,0.15)",xp:5},
  {q:0,label:"Oubli\u00e9",ar:"\u0646\u0633\u064a\u062a",color:"#E05555",bg:"rgba(224,85,85,0.15)",xp:0},
];

const RABT_CHALLENGES=[
  {id:"r_18",label:"Al-Kahf",ar:"الكهف كاملة",surahIds:[18],minAge:60,xp:300},
  {id:"r_36",label:"Ya-Sin",ar:"يس كاملة",surahIds:[36],minAge:60,xp:200},
  {id:"r_55",label:"Ar-Rahman",ar:"الرحمن كاملة",surahIds:[55],minAge:60,xp:180},
  {id:"r_67",label:"Al-Mulk",ar:"الملك كاملة",surahIds:[67],minAge:60,xp:150},
  {id:"r_j30",label:"Juz 30",ar:"الجزء ٣٠ كاملاً",juz:30,minAge:60,xp:500},
  {id:"r_j29",label:"Juz 29",ar:"الجزء ٢٩ كاملاً",juz:29,minAge:60,xp:500},
];

const MO=["jan","f\u00e9v","mars","avr","mai","juin","juil","ao\u00fbt","sept","oct","nov","d\u00e9c"];
const MO_FULL=["janvier","f\u00e9vrier","mars","avril","mai","juin","juillet","ao\u00fbt","septembre","octobre","novembre","d\u00e9cembre"];
const DN=["أحد","إثن","ثلا","أرب","خمي","جمع","سبت"];
const DOW_FULL=["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
const tod=()=>new Date().toISOString().split("T")[0];
const addD=(dt,n)=>{const r=new Date(dt);r.setDate(r.getDate()+n);return r.toISOString().split("T")[0];};
const fmt=dt=>{if(!dt)return"\u2014";const[,m,d]=dt.split("-");return`${parseInt(d)} ${MO[parseInt(m)-1]}`;};
const fmtFull=dt=>{if(!dt)return"\u2014";const[y,m,d]=dt.split("-");return`${parseInt(d)} ${MO_FULL[parseInt(m)-1]} ${y}`;};
const daysBetween=(a,b)=>Math.floor((new Date(b)-new Date(a))/86400000);

function lS(){try{const r=localStorage.getItem(SK);return r?JSON.parse(r):null;}catch{return null;}}
function sS(d){try{localStorage.setItem(SK,JSON.stringify(d));}catch{}}

const INIT={name:"",xp:0,streak:0,lastActive:null,mem:{},rev:{},badges:[],fs:1,startDate:null,rabt:{},testStats:{correct:0,total:0}};

function Ring({pct,size=140,sw=9,color="#D4A843",bg="rgba(212,168,67,0.08)",children}){
  const r=(size-sw)/2,circ=2*Math.PI*r,dash=Math.min(pct/100,1)*circ;
  return(<div style={{position:"relative",width:size,height:size,flexShrink:0}}>
    <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={sw}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" style={{transition:"stroke-dasharray 1.4s cubic-bezier(.4,0,.2,1)"}}/>
    </svg>
    <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:2}}>{children}</div>
  </div>);
}

function Burst({on}){
  if(!on)return null;
  const clrs=["#D4A843","#F2CC6A","#C084FC","#4DB87A","#EF9F27","#6B9FD4"];
  return(<div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center"}}>
    {[...Array(20)].map((_,i)=>{const a=i*(360/20),dist=45+Math.random()*55;
      return <div key={i} style={{position:"absolute",width:4+Math.random()*6,height:4+Math.random()*6,borderRadius:"50%",background:clrs[i%clrs.length],top:"50%",left:"50%",animation:"qBurst 1.1s ease-out forwards",animationDelay:`${i*0.03}s`,transform:`translate(-50%,-50%) rotate(${a}deg) translateY(-${dist}px)`}}/>;
    })}
  </div>);
}

export default function App(){
  const [tab,setTab]=useState("home");
  const [st,setSt]=useState(INIT);
  const [ready,setReady]=useState(false);
  const [burst,setBurst]=useState(false);
  const [toast,setToast]=useState(null);
  const [editName,setEditName]=useState(false);
  const [tmpName,setTmpName]=useState("");
  const [expandedCard,setExpandedCard]=useState(null);
  const [onboardDate,setOnboardDate]=useState(tod());
  const [sabaqReps,setSabaqReps]=useState(0);
  // Test mode state
  const [verseCache,setVerseCache]=useState({});
  const [testMode,setTestMode]=useState(null); // "complete"|"next"|"mutashabihat"
  const [testQ,setTestQ]=useState(null);
  const [testRevealed,setTestRevealed]=useState(false);
  const [testLoading,setTestLoading]=useState(false);
  const tRef=useRef();
  const fs=st.fs||1;
  const f=n=>Math.round(n*fs);
  function changeFs(delta){upd(p=>{const c=p.fs||1;return{...p,fs:Math.round(Math.min(2,Math.max(0.75,c+delta))*100)/100};});}

  useEffect(()=>{
    const el=document.createElement("style");
    el.textContent=`
      *{-webkit-font-smoothing:antialiased;}
      body{font-family:'Geeza Pro','Noto Naskh Arabic','Traditional Arabic','Sakkal Majalla','Al Tarikh',Georgia,serif;}
      @keyframes qBurst{0%{opacity:1;transform:translate(-50%,-50%) rotate(0deg) translateY(0) scale(1);}100%{opacity:0;transform:translate(-50%,-50%) rotate(0deg) translateY(-60px) scale(.1);}}
      @keyframes qUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
      @keyframes qGlow{0%,100%{box-shadow:0 0 18px rgba(212,168,67,.12);}50%{box-shadow:0 0 34px rgba(212,168,67,.3);}}
      @keyframes qToast{from{opacity:0;transform:translateX(-50%) translateY(-16px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
      @keyframes qSlide{from{opacity:0;max-height:0;transform:translateY(-8px);}to{opacity:1;max-height:500px;transform:translateY(0);}}
      @keyframes qFadeIn{from{opacity:0;transform:scale(.96);}to{opacity:1;transform:scale(1);}}
      @keyframes qPulse{0%,100%{opacity:1;}50%{opacity:.6;}}
      @keyframes qBlur{from{filter:blur(16px);opacity:0;}to{filter:blur(0);opacity:1;}}
      .qb{transition:all .18s;cursor:pointer;border:none;font-family:'Geeza Pro','Traditional Arabic','Sakkal Majalla',Georgia,serif;}
      .qb:hover{filter:brightness(1.1);transform:translateY(-1px);}.qb:active{transform:scale(.97);}
      input[type="date"]::-webkit-calendar-picker-indicator{filter:invert(0.7) sepia(1) saturate(3) hue-rotate(15deg);cursor:pointer;}
    `;
    document.head.appendChild(el);
    return()=>document.head.removeChild(el);
  },[]);

  useEffect(()=>{const d=lS();if(d)setSt(p=>({...INIT,...d}));setReady(true);},[]);
  const upd=useCallback(fn=>{setSt(prev=>{const n=fn(prev);sS(n);return n;});},[]);

  const G={bg:"#08080E",surf:"#0D0E18",s2:"#111320",s3:"#181A2C",gold:"#D4A843",gL:"#F2CC6A",gA:"rgba(212,168,67,0.14)",gB:"rgba(212,168,67,0.2)",cream:"#EDE4D2",dim:"#5C5A6A",green:"#4DB87A",red:"#E05555",blue:"#6B9FD4",purple:"#C084FC",amber:"#EF9F27",teal:"#2DD4BF",rose:"#F43F5E"};

  const LC={
    sabaq:{color:G.gold,ar:"\u0627\u0644\u0633\u0628\u0642",fr:"السبق",desc:"Nouvelle m\u00e9morisation"},
    sabqiJadid:{color:G.blue,ar:"\u0627\u0644\u0633\u0628\u0642\u064a \u0627\u0644\u062c\u062f\u064a\u062f",fr:"الجديد",desc:"0-30j \u00b7 Quotidien"},
    sabqiQadim:{color:G.purple,ar:"\u0627\u0644\u0633\u0628\u0642\u064a \u0627\u0644\u0642\u062f\u064a\u0645",fr:"القديم",desc:"30-60j \u00b7 SM-2"},
    manzil:{color:G.gold,ar:"\u0627\u0644\u0645\u0646\u0632\u0644",fr:"المنزل",desc:"60+j \u00b7 1/7 par jour"},
    rabt:{color:G.teal,ar:"\u0627\u0644\u0631\u0628\u0637",fr:"الربط",desc:"R\u00e9citation continue"},
  };

  // ── Fetch verses from API
  async function fetchSurahVerses(surahId){
    if(verseCache[surahId]) return verseCache[surahId];
    try{
      const res=await fetch(`${QURAN_API}/surah/${surahId}`);
      const data=await res.json();
      if(data.code===200&&data.data?.ayahs){
        const ayahs=data.data.ayahs.map(a=>({number:a.numberInSurah,text:a.text}));
        setVerseCache(prev=>({...prev,[surahId]:ayahs}));
        return ayahs;
      }
    }catch(e){console.error("API error:",e);}
    return null;
  }

  // ── Generate test question
  async function generateTest(mode){
    setTestLoading(true);setTestRevealed(false);setTestQ(null);
    const memorizedIds=Object.keys(st.rev).map(Number).filter(id=>st.rev[id]?.memoDate);
    if(memorizedIds.length===0){setTestLoading(false);return;}

    if(mode==="mutashabihat"){
      // Pick a random mutashabihat pair where both surahs are memorized
      const available=MUTASHABIHAT.filter(m=>{
        if(!memorizedIds.includes(m.a.s)||!memorizedIds.includes(m.b.s))return false;
        const memA=getMemVerseNums(m.a.s),memB=getMemVerseNums(m.b.s);
        return memA.includes(m.a.v)&&memB.includes(m.b.v);
      });
      if(available.length===0){setTestLoading(false);setTestQ({error:"Pas assez de sourates m\u00e9moris\u00e9es pour les mutash\u0101bih\u0101t"});return;}
      const pair=available[Math.floor(Math.random()*available.length)];
      const [versesA,versesB]=await Promise.all([fetchSurahVerses(pair.a.s),fetchSurahVerses(pair.b.s)]);
      if(!versesA||!versesB){setTestLoading(false);return;}
      const ayahA=versesA.find(v=>v.number===pair.a.v);
      const ayahB=versesB.find(v=>v.number===pair.b.v);
      if(!ayahA||!ayahB){setTestLoading(false);return;}
      const sA=SURAHS.find(s=>s[0]===pair.a.s);
      const sB=SURAHS.find(s=>s[0]===pair.b.s);
      // Randomly pick which one to show, ask which surah
      const showFirst=Math.random()>0.5;
      const shown=showFirst?ayahA:ayahB;
      const shownSurah=showFirst?sA:sB;
      const otherSurah=showFirst?sB:sA;
      setTestQ({mode:"mutashabihat",verse:shown.text,verseNum:showFirst?pair.a.v:pair.b.v,
        correctSurah:shownSurah,wrongSurah:otherSurah,pair,
        otherVerse:showFirst?ayahB.text:ayahA.text,otherVerseNum:showFirst?pair.b.v:pair.a.v,note:pair.note});
      setTestLoading(false);return;
    }

    // Pick random memorized surah
    const surahId=memorizedIds[Math.floor(Math.random()*memorizedIds.length)];
    const allVerses=await fetchSurahVerses(surahId);
    if(!allVerses||allVerses.length<2){setTestLoading(false);return;}
    const surahInfo=SURAHS.find(s=>s[0]===surahId);
    // Filter to only memorized verses
    const memNums=getMemVerseNums(surahId);
    const verses=allVerses.filter(v=>memNums.includes(v.number));
    if(verses.length<2){setTestLoading(false);return;}

    if(mode==="complete"){
      const idx=Math.floor(Math.random()*verses.length);
      const verse=verses[idx];
      const words=verse.text.split(" ");
      const showCount=Math.max(1,Math.floor(words.length*0.3));
      setTestQ({mode:"complete",surahId,surahInfo,verseNum:verse.number,
        shownWords:words.slice(0,showCount).join(" "),hiddenWords:words.slice(showCount).join(" "),fullText:verse.text});
    } else if(mode==="next"){
      // Only pick consecutive memorized verses
      const consecutivePairs=[];
      for(let i=0;i<verses.length-1;i++){if(verses[i+1].number===verses[i].number+1)consecutivePairs.push(i);}
      if(consecutivePairs.length===0){setTestLoading(false);return;}
      const idx=consecutivePairs[Math.floor(Math.random()*consecutivePairs.length)];
      const verse=verses[idx];
      const nextVerse=verses[idx+1];
      setTestQ({mode:"next",surahId,surahInfo,verseNum:verse.number,
        shownVerse:verse.text,nextVerse:nextVerse.text,nextVerseNum:nextVerse.number});
    }
    setTestLoading(false);
  }

  function gradeTest(correct){
    const xp=correct?25:0;
    upd(prev=>{
      const ts=prev.testStats||{correct:0,total:0};
      return{...prev,testStats:{correct:ts.correct+(correct?1:0),total:ts.total+1},
        xp:(prev.xp||0)+xp,lastActive:tod(),
        streak:prev.lastActive===addD(tod(),-1)?(prev.streak||0)+1:prev.lastActive===tod()?prev.streak:1};
    });
    setTestRevealed(false);setTestQ(null);setTestMode(null);
  }

  // ── ONBOARDING (same as before but condensed)
  if(ready&&!st.startDate){
    const previewEnd=calcEnd(onboardDate);const previewDays=daysBetween(onboardDate,previewEnd)+1;
    const totalV=SURAHS.reduce((a,[,,,v])=>a+v,0);const vpd=Math.round(totalV/previewDays);
    return(
      <div style={{background:G.bg,minHeight:"100vh",color:G.cream,fontFamily:"'Geeza Pro','Traditional Arabic','Sakkal Majalla',Georgia,serif",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
        <div style={{maxWidth:420,width:"100%",animation:"qFadeIn .6s ease"}}>
          <div style={{textAlign:"center",marginBottom:36}}>
            <p style={{fontSize:22,color:G.cream,margin:"0 0 6px",fontWeight:"bold"}}>{"\u0628\u0631\u0646\u0627\u0645\u062c \u0627\u0644\u062d\u0641\u0638 \u00b7 \u0646\u0638\u0627\u0645 \u0627\u0644\u0625\u062a\u0642\u0627\u0646"}</p>

          </div>
          <div style={{background:G.surf,border:`1.5px solid ${G.gB}`,borderRadius:24,padding:"28px 24px",boxShadow:"0 8px 40px rgba(212,168,67,.08)"}}>

            <input type="date" value={onboardDate} onChange={e=>setOnboardDate(e.target.value)}
              style={{width:"100%",boxSizing:"border-box",background:G.s3,border:`1px solid ${G.gB}`,borderRadius:12,padding:"14px 16px",color:G.cream,fontSize:16,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif",outline:"none",marginBottom:20}}/>
            <div style={{background:G.s3,borderRadius:14,padding:"16px",marginBottom:20,border:"1px solid rgba(255,255,255,0.05)"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[["\u0627\u0644\u0628\u062f\u0627\u064a\u0629",fmtFull(onboardDate),G.green],["\u0627\u0644\u0646\u0647\u0627\u064a\u0629",fmtFull(previewEnd),G.amber],
                  ["\u0627\u0644\u0623\u064a\u0627\u0645",`${previewDays}j`,G.blue],["\u0627\u0644\u0622\u064a\u0627\u062a",`\u2248${vpd}v/j`,G.gold]].map(([ar,val,c])=>(
                  <div key={ar} style={{padding:"8px 0"}}><p style={{fontSize:11,color:c,margin:"0 0 4px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{ar}</p><p style={{fontSize:14,color:G.cream,margin:0,fontWeight:"bold"}}>{val}</p></div>
                ))}
              </div>
            </div>
            <button onClick={()=>upd(p=>({...p,startDate:onboardDate}))} className="qb"
              style={{width:"100%",padding:"16px 0",fontSize:18,fontWeight:"bold",borderRadius:14,border:"none",
                background:`linear-gradient(135deg,${G.gold},${G.gL})`,color:G.bg,boxShadow:"0 4px 24px rgba(212,168,67,.3)"}}>
              {"\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u00b7 Commencer \u2726"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const START=st.startDate||tod();const END=calcEnd(START);
  const SCH=buildSchedule(START,END);

  const BADGES=[
    {id:"b1",icon:"\u0628\u0633\u0645",label:"Bismillah",desc:"Premi\u00e8re session",xp:50,cond:c=>c.done>=1},
    {id:"b3",icon:"\u064a\u0633",label:"Ya-Sin",desc:"\u0642\u0644\u0628 \u0627\u0644\u0642\u0631\u0622\u0646",xp:250,cond:c=>SCH.filter(e=>e.surahId===36).every(e=>c.mem[e.date])},
    {id:"b4",icon:"\u0667\u0667",label:"الملك",desc:"المنجية من عذاب القبر",xp:220,cond:c=>SCH.filter(e=>e.surahId===67).every(e=>c.mem[e.date])},
    {id:"b6",icon:"\u0663",label:"٣ أيام",desc:"3j cons\u00e9cutifs",xp:60,cond:c=>c.streak>=3},
    {id:"b7",icon:"\u0667",label:"أسبوع",desc:"٧ أيام متتالية",xp:150,cond:c=>c.streak>=7},
    {id:"b8",icon:"\u0663\u0660",label:"شهر",desc:"٣٠ يوماً ما شاء الله",xp:600,cond:c=>c.streak>=30},
    {id:"b9",icon:"\u0661\u0660",label:"10 Sourates",desc:"10 commenc\u00e9es",xp:120,cond:c=>c.uniqS>=10},
    {id:"b11",icon:"\u0646\u0635\u0641",label:"نصف الطريق",desc:"٥٠٪ من البرنامج",xp:500,cond:c=>c.done>=Math.floor(SCH.length*0.5)},
    {id:"b12",icon:"\u0663\u0660",label:"الجزء ٣٠",desc:"الجزء ٣٠ كاملاً",xp:800,cond:c=>SCH.filter(e=>e.juz===30).every(e=>c.mem[e.date])},
    {id:"b13",icon:"\u0631\u0628\u0637",label:"Rabt",desc:"1er d\u00e9fi Rabt",xp:300,cond:c=>c.rabtCount>=1},
    {id:"b15",icon:"\u0627\u062e\u062a",label:"10 Tests",desc:"10 tests r\u00e9ussis",xp:200,cond:c=>(c.testCorrect||0)>=10},
    {id:"b16",icon:"\u0645\u062a\u0634",label:"Mutash\u0101bih",desc:"5 mutash\u0101bih\u0101t ma\u00eetris\u00e9s",xp:400,cond:c=>(c.testCorrect||0)>=20},
  ];

  const today=tod();const todayEntry=SCH.find(e=>e.date===today);const todayDone=st.mem[today]||false;
  const getSurah=id=>SURAHS.find(x=>x[0]===id);
  const getLayer=md=>{if(!md)return null;const age=daysBetween(md,today);if(age<1)return null;if(age<=LAYER.SABQI_JADID)return"sabqiJadid";if(age<=LAYER.SABQI_QADIM)return"sabqiQadim";return"manzil";};

  // Helper: get memorized verse ranges for a surah
  const getMemRanges=(sid)=>SCH.filter(e=>e.surahId===sid&&st.mem[e.date]).map(e=>({from:e.from,to:e.to}));
  const getMemVerseNums=(sid)=>{const ranges=getMemRanges(sid);const nums=[];for(const r of ranges)for(let v=r.from;v<=r.to;v++)nums.push(v);return nums;};
  const fmtRanges=(sid)=>{const r=getMemRanges(sid);if(r.length===0)return"";return r.map(x=>x.from===x.to?`V.${x.from}`:`V.${x.from}–${x.to}`).join(", ");};

  const sabqiJadidList=Object.entries(st.rev)
    .filter(([,r])=>r.memoDate&&daysBetween(r.memoDate,today)>=1&&daysBetween(r.memoDate,today)<=LAYER.SABQI_JADID&&r.todayRevDone!==today)
    .map(([id,r])=>{const s=getSurah(parseInt(id));return s?{id:parseInt(id),name:s[1],arabic:s[2],verses:s[3],juz:s[4],age:daysBetween(r.memoDate,today),...r}:null;})
    .filter(Boolean).sort((a,b)=>a.age-b.age);

  const sabqiQadimList=Object.entries(st.rev)
    .filter(([,r])=>{if(!r.memoDate)return false;const age=daysBetween(r.memoDate,today);return age>LAYER.SABQI_JADID&&age<=LAYER.SABQI_QADIM&&r.todayRevDone!==today&&(!r.nextRev||r.nextRev<=today);})
    .map(([id,r])=>{const s=getSurah(parseInt(id));return s?{id:parseInt(id),name:s[1],arabic:s[2],verses:s[3],juz:s[4],age:daysBetween(r.memoDate,today),...r}:null;})
    .filter(Boolean);

  const manzilIds=Object.entries(st.rev).filter(([,r])=>r.memoDate&&daysBetween(r.memoDate,today)>LAYER.SABQI_QADIM).map(([id])=>parseInt(id));
  const dowIndex=new Date(today).getDay();
  const manzilGroup=manzilIds.filter((_,i)=>i%7===dowIndex);
  const manzilList=manzilGroup.map(id=>{const s=getSurah(id);const r=st.rev[id]||{};return s?{id,name:s[1],arabic:s[2],verses:s[3],juz:s[4],age:r.memoDate?daysBetween(r.memoDate,today):0,...r}:null;}).filter(Boolean).filter(r=>r.todayRevDone!==today);

  const rabtAvailable=RABT_CHALLENGES.filter(ch=>{
    if(st.rabt&&st.rabt[ch.id]===today)return false;
    if(ch.surahIds)return ch.surahIds.every(sid=>{const r=st.rev[sid];return r&&r.memoDate&&daysBetween(r.memoDate,today)>=ch.minAge;});
    if(ch.juz){const ids=SURAHS.filter(s=>s[4]===ch.juz).map(s=>s[0]);return ids.every(sid=>{const r=st.rev[sid];return r&&r.memoDate&&daysBetween(r.memoDate,today)>=ch.minAge;});}
    return false;
  });

  const alerts=Object.entries(st.rev)
    .filter(([,r])=>{if(!r.nextRev||!r.interval)return false;const age=r.memoDate?daysBetween(r.memoDate,today):99;if(age<=LAYER.SABQI_JADID)return false;return daysBetween(r.nextRev,today)>r.interval;})
    .map(([id,r])=>{const s=getSurah(parseInt(id));return s?{id:parseInt(id),name:s[1],arabic:s[2],...r,overdueDays:daysBetween(r.nextRev,today)}:null;})
    .filter(Boolean).sort((a,b)=>b.overdueDays-a.overdueDays);

  const totalDue=sabqiJadidList.length+sabqiQadimList.length+manzilList.length;
  const getG=x=>{let g=GRADES[0];for(const gr of GRADES)if(x>=gr.min)g=gr;return g;};
  const getNG=x=>{const i=GRADES.findIndex(g=>x<g.min);return i>=0?GRADES[i]:null;};
  const grade=getG(st.xp),ngrade=getNG(st.xp);
  const xpPct=ngrade?((st.xp-grade.min)/(ngrade.min-grade.min))*100:100;
  const totalD=SCH.length;const doneD=Object.values(st.mem).filter(Boolean).length;
  const pct=totalD>0?(doneD/totalD)*100:0;const uniqS=Object.keys(st.rev).length;
  const mastered=Object.values(st.rev).filter(r=>r.memoDate&&daysBetween(r.memoDate,today)>LAYER.SABQI_QADIM).length;
  const daysLeft=Math.max(0,Math.floor((new Date(END)-new Date(today))/86400000));
  const rabtCount=Object.keys(st.rabt||{}).length;
  const testStats=st.testStats||{correct:0,total:0};

  function showToast(b){clearTimeout(tRef.current);setToast(b);tRef.current=setTimeout(()=>setToast(null),4500);}
  function checkBadges(s){
    const earned=new Set(s.badges);
    const mCount=Object.values(s.rev).filter(r=>r.memoDate&&daysBetween(r.memoDate,today)>LAYER.SABQI_QADIM).length;
    const ctx={done:Object.values(s.mem).filter(Boolean).length,streak:s.streak,uniqS:Object.keys(s.rev).length,mastered:mCount,mem:s.mem,rabtCount:Object.keys(s.rabt||{}).length,manzilCount:mCount,testCorrect:(s.testStats||{}).correct||0};
    return BADGES.filter(b=>!earned.has(b.id)&&b.cond(ctx)).map(b=>b.id);
  }
  function gainXP(amt,mutFn){
    upd(prev=>{
      const base=mutFn(prev);const isNew=base.lastActive!==today;
      const streak=isNew?(base.lastActive===addD(today,-1)?base.streak+1:1):base.streak;
      const s1={...base,xp:(base.xp||0)+amt,streak,lastActive:today};
      const nb=checkBadges(s1);const bonus=nb.reduce((s,id)=>s+(BADGES.find(b=>b.id===id)?.xp||0),0);
      const s2={...s1,xp:s1.xp+bonus,badges:[...s1.badges,...nb]};
      if(nb.length){const b=BADGES.find(b=>b.id===nb[0]);setTimeout(()=>showToast(b),350);}
      return s2;
    });
  }

  function markMemo(){
    if(todayDone){upd(p=>({...p,mem:{...p.mem,[today]:false}}));setSabaqReps(0);return;}
    if(sabaqReps<MIN_REPS_SABAQ)return;
    setBurst(true);setTimeout(()=>setBurst(false),1500);
    gainXP(50,prev=>{
      const existing=prev.rev[todayEntry.surahId];
      const entry=existing?{...existing,memoDate:existing.memoDate||today}:{ef:2.5,interval:1,reps:0,memoDate:today,lastRev:null,nextRev:addD(today,1),todayRevDone:null};
      return{...prev,mem:{...prev.mem,[today]:true},rev:{...prev.rev,[todayEntry.surahId]:entry}};
    });
  }

  function applyRating(surahId,quality){
    gainXP(QUALITIES.find(q=>q.q===quality)?.xp||0,prev=>{
      const cur=prev.rev[surahId]||{ef:2.5,interval:1,reps:0};
      const layer=getLayer(cur.memoDate);let nd;
      if(layer==="sabqiJadid"){const{ef,reps}=sm2(cur,quality);nd={...cur,ef,reps,interval:1,lastRev:today,nextRev:addD(today,1),todayRevDone:today,quality};}
      else{const{ef,interval,reps}=sm2(cur,quality);nd={...cur,ef,interval,reps,lastRev:today,nextRev:addD(today,interval),todayRevDone:today,quality};}
      return{...prev,rev:{...prev.rev,[surahId]:nd}};
    });
    setExpandedCard(null);
  }

  function completeRabt(ch){
    gainXP(ch.xp,prev=>({...prev,rabt:{...(prev.rabt||{}),[ch.id]:today}}));
    showToast({icon:"\u0631\u0628\u0637",label:ch.label,desc:`${ch.ar}`,xp:ch.xp});
  }

  const TABS=[
    {id:"home",ar:"\u0627\u0644\u064a\u0648\u0645",fr:"اليوم"},
    {id:"rev",ar:"\u0645\u0631\u0627\u062c\u0639\u0629",fr:"R\u00e9visions"},
    {id:"test",ar:"\u0627\u062e\u062a\u0628\u0627\u0631",fr:"اختبار"},
    {id:"prog",ar:"\u062a\u0642\u062f\u0645",fr:"Progr\u00e8s"},
    {id:"settings",ar:"\u2699",fr:"R\u00e9glages"},
  ];

  function RatingPanel({surahId,onRate}){
    return(<div style={{marginTop:12,padding:"12px 0 4px",borderTop:"1px solid rgba(255,255,255,0.07)",animation:"qSlide .25s ease"}}>
      <p style={{fontSize:f(11),color:G.dim,margin:"0 0 10px",letterSpacing:1}}>QUALIT\u00c9</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {QUALITIES.map(q=>(<button key={q.q} onClick={()=>onRate(surahId,q.q)} className="qb" style={{padding:"10px 8px",borderRadius:12,background:q.bg,color:q.color,border:`1px solid ${q.color}44`,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
          <span style={{fontSize:f(13),fontWeight:"bold",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{q.ar}</span>
          <span style={{fontSize:f(10),opacity:.8}}>{q.label}</span>
          {q.xp>0&&<span style={{fontSize:f(9),opacity:.7}}>+{q.xp} XP</span>}
        </button>))}
      </div>
    </div>);
  }

  function RevCard({item,type}){
    const isExp=expandedCard===item.id;const lc=LC[type]||LC.sabqiJadid;
    const ef=item.ef||2.5,sp=Math.min(100,((ef-1.3)/(2.5-1.3))*100);
    const sc=sp>75?G.green:sp>40?G.gold:G.red;
    const lastQ=item.quality!=null?QUALITIES.find(q=>q.q===item.quality):null;
    return(<div style={{background:G.surf,border:`1px solid ${isExp?lc.color+"66":"rgba(255,255,255,0.06)"}`,borderRadius:16,padding:"14px 16px",marginBottom:8}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
        <div style={{flex:1,minWidth:0}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
            <span style={{fontSize:f(9),padding:"2px 7px",borderRadius:4,background:`${lc.color}1A`,color:lc.color,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{lc.ar}</span>
            {item.age&&<span style={{fontSize:f(9),color:G.dim}}>J+{item.age}</span>}
            {lastQ&&<span style={{fontSize:f(9),color:lastQ.color}}>• {lastQ.label}</span>}
          </div>
          <p style={{fontSize:f(15),fontWeight:"bold",margin:"0 0 2px",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{item.name}</p>
          <p style={{fontSize:f(13),color:G.gold,margin:"0 0 6px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{item.arabic}</p>
          {fmtRanges(item.id)&&<p style={{fontSize:f(10),color:G.dim,margin:"0 0 6px",background:"rgba(255,255,255,0.04)",padding:"3px 8px",borderRadius:4,display:"inline-block"}}>{fmtRanges(item.id)}</p>}
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2}}>
            <span style={{fontSize:f(9),color:G.dim,minWidth:52}}>SOLIDIT\u00c9</span>
            <div style={{flex:1,height:4,background:"rgba(255,255,255,0.07)",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${sp}%`,background:sc,borderRadius:2,transition:"width .8s"}}/></div>
            <span style={{fontSize:f(9),color:sc,minWidth:28,textAlign:"right"}}>{Math.round(sp)}%</span>
          </div>
        </div>
        <button onClick={()=>setExpandedCard(isExp?null:item.id)} className="qb" style={{padding:"8px 14px",marginLeft:10,borderRadius:10,background:isExp?lc.color:G.s3,color:isExp?"white":lc.color,border:`1px solid ${lc.color}44`,fontSize:f(12),fontWeight:"bold"}}>{isExp?"\u2715":"تقييم"}</button>
      </div>
      {isExp&&<RatingPanel surahId={item.id} onRate={applyRating}/>}
    </div>);
  }

  if(!ready)return(<div style={{background:G.bg,minHeight:480,display:"flex",alignItems:"center",justifyContent:"center"}}>
    <p style={{fontSize:f(38),color:G.gold,margin:0,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif",animation:"qGlow 2s ease infinite"}}>{"\ufdfd"}</p></div>);

  return(
    <div style={{background:G.bg,minHeight:"100vh",color:G.cream,fontFamily:"'Geeza Pro','Traditional Arabic','Sakkal Majalla',Georgia,serif",position:"relative"}}>
      <Burst on={burst}/>
      {toast&&(<div style={{position:"fixed",top:14,left:"50%",zIndex:9999,animation:"qToast .5s cubic-bezier(.34,1.56,.64,1)",background:"linear-gradient(135deg,#14120A,#1E1800)",border:`1px solid ${G.gold}`,borderRadius:18,padding:"14px 22px",display:"flex",alignItems:"center",gap:16,boxShadow:"0 12px 50px rgba(212,168,67,.38)",maxWidth:340,width:"90vw",boxSizing:"border-box"}}>
        <div style={{width:44,height:44,background:G.gA,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:f(15),color:G.gold,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",flexShrink:0}}>{toast.icon}</div>
        <div><p style={{margin:"0 0 2px",fontSize:f(9),color:G.gold,letterSpacing:2}}>BADGE D\u00c9BLOQU\u00c9 \u2726</p><p style={{margin:"0 0 2px",fontSize:f(14),color:G.cream,fontWeight:"bold"}}>{toast.label}</p><p style={{margin:0,fontSize:f(11),color:G.dim}}>{toast.desc}</p>{toast.xp>0&&<p style={{margin:"3px 0 0",fontSize:f(11),color:G.gold}}>+{toast.xp} XP</p>}</div>
      </div>)}

      {/* Header */}
      <div style={{background:G.surf,borderBottom:`1px solid ${G.gB}`,padding:"14px 18px 10px",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:640,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
            <div>
              {editName?(<div style={{display:"flex",gap:6,alignItems:"center"}}>
                <input value={tmpName} onChange={e=>setTmpName(e.target.value)} placeholder="Pr\u00e9nom" autoFocus onKeyDown={e=>{if(e.key==="Enter"){upd(p=>({...p,name:tmpName.trim()}));setEditName(false);}}}
                  style={{background:"rgba(255,255,255,.05)",border:`1px solid ${G.gB}`,borderRadius:8,padding:"5px 12px",color:G.cream,fontSize:f(14),fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif",width:130,outline:"none"}}/>
                <button onClick={()=>{upd(p=>({...p,name:tmpName.trim()}));setEditName(false);}} className="qb" style={{background:G.gold,borderRadius:8,padding:"5px 12px",color:G.bg,fontSize:f(12),fontWeight:"bold"}}>حسناً</button>
              </div>):(<div onClick={()=>{setTmpName(st.name);setEditName(true);}} style={{cursor:"pointer"}}>
                <p style={{margin:0,fontSize:f(17),color:G.gold,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{st.name||"حفظي"}</p>
                {!st.name&&<p style={{margin:"2px 0 0",fontSize:f(9),color:G.dim}}>APPUYEZ POUR AJOUTER VOTRE PR\u00c9NOM</p>}
              </div>)}
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:5,flexWrap:"wrap"}}>
                <span style={{fontSize:f(11),color:grade.color,background:`${grade.color}1A`,padding:"2px 9px",borderRadius:4,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{grade.ar}</span>
                {st.streak>=1&&<span style={{fontSize:f(10),color:st.streak>=3?"#FF8C42":G.dim}}>{"\u25c6"} {st.streak}j{st.streak>=7?" \ud83d\udd25":""}</span>}
                {totalDue>0&&<span style={{fontSize:f(9),color:G.amber,background:`${G.amber}18`,padding:"2px 8px",borderRadius:4}}>{totalDue} \u00c0 R\u00c9VISER</span>}
              </div>
            </div>
            <div style={{textAlign:"right"}}><p style={{margin:0,fontSize:f(22),color:G.gold,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{st.xp.toLocaleString()}</p><p style={{margin:0,fontSize:f(9),color:G.dim}}>{daysLeft} يوم</p></div>
          </div>
          <div style={{height:3,background:"rgba(255,255,255,.06)",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.min(xpPct,100)}%`,background:`linear-gradient(90deg,${G.gold},${G.gL})`,borderRadius:2,transition:"width 1.2s"}}/></div>
          {ngrade&&<p style={{margin:"3px 0 0",fontSize:f(9),color:G.dim,textAlign:"right"}}>{"\u2192"} {ngrade.fr} {"\u00b7"} {ngrade.min} XP</p>}
        </div>
      </div>

      <div style={{maxWidth:640,margin:"0 auto",padding:"20px 16px 90px"}}>

        {/* ════ HOME ════ */}
        {tab==="home"&&(<div style={{animation:"qUp .4s ease"}}>
          {/* 5-layer + test bar */}
          <div style={{background:G.surf,border:`1px solid ${G.gB}`,borderRadius:16,padding:"14px 16px",marginBottom:16}}>
            <div style={{display:"flex",gap:5}}>
              {[{l:LC.sabaq,count:todayEntry?(todayDone?"\u2726":"\u25cb"):"\u2014",a:!!todayEntry},
                {l:LC.sabqiJadid,count:sabqiJadidList.length,a:sabqiJadidList.length>0},
                {l:LC.sabqiQadim,count:sabqiQadimList.length,a:sabqiQadimList.length>0},
                {l:LC.manzil,count:manzilList.length,a:manzilList.length>0},
                {l:{color:G.rose,ar:"\u0627\u062e\u062a\u0628\u0627\u0631"},count:testStats.correct,a:true},
              ].map(({l,count,a})=>(
                <div key={l.ar} style={{flex:1,textAlign:"center",padding:"8px 2px",borderRadius:10,background:a?`${l.color}12`:G.s3,border:`1px solid ${a?l.color+"44":"rgba(255,255,255,0.04)"}`}}>
                  <p style={{fontSize:f(7),color:l.color,margin:"0 0 3px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{l.ar.split(" ")[0]}</p>
                  <p style={{fontSize:f(13),color:a?l.color:G.dim,margin:0,fontWeight:"bold"}}>{count}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ring + stats */}
          <div style={{display:"flex",gap:14,marginBottom:20}}>
            <div style={{background:G.surf,border:`1px solid ${G.gB}`,borderRadius:20,padding:"18px 14px",display:"flex",flexDirection:"column",alignItems:"center",gap:10,minWidth:122}}>
              <Ring pct={pct} size={100} sw={7}><p style={{margin:0,fontSize:f(20),color:G.gold}}>{Math.round(pct)}%</p><p style={{margin:0,fontSize:f(8),color:G.dim}}>حفظ</p></Ring>
              <p style={{margin:0,fontSize:f(10),color:G.dim}}>{doneD}/{totalD}</p>
            </div>
            <div style={{flex:1,display:"grid",gridTemplateRows:"1fr 1fr 1fr",gap:8}}>
              {[[uniqS,"سور",G.blue],[mastered,"Manzil\n60+j",G.green],[testStats.correct,"اختبارات\nناجحة",G.rose]].map(([v,l,c])=>(
                <div key={l} style={{background:G.surf,border:"1px solid rgba(255,255,255,.05)",borderRadius:12,padding:"8px 14px",display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontSize:f(20),color:c,minWidth:26}}>{v}</span>
                  <p style={{margin:0,fontSize:f(10),color:G.dim,whiteSpace:"pre-line",lineHeight:1.3}}>{l}</p>
                </div>
              ))}
            </div>
          </div>

          {todayDone&&totalDue===0&&(<div style={{background:"linear-gradient(135deg,#12100A,#1A1600)",border:`1px solid ${G.gold}`,borderRadius:18,padding:"20px",textAlign:"center",marginBottom:18,animation:"qGlow 3s ease infinite"}}>
            <p style={{fontSize:f(28),margin:"0 0 6px",color:G.gold,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>الحمد لله</p>
            <p style={{fontSize:f(13),color:G.cream,margin:"0 0 4px",fontWeight:"bold"}}>تم بحمد الله! اختبر نفسك الآن</p>
            <button onClick={()=>setTab("test")} className="qb" style={{marginTop:8,padding:"8px 20px",borderRadius:10,background:G.rose,color:"white",fontSize:f(12),border:"none"}}>اختبار →</button>
          </div>)}

          {/* Sabaq with reps */}
          {todayEntry&&(<div style={{background:todayDone?G.s2:"linear-gradient(140deg,#100E1A,#14121E)",border:`1.5px solid ${todayDone?"rgba(212,168,67,.15)":G.gold}`,borderRadius:20,padding:"18px 20px",marginBottom:14,boxShadow:todayDone?"none":"0 0 32px rgba(212,168,67,.12)"}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
              <span style={{fontSize:f(9),color:G.gold,background:G.gA,padding:"3px 9px",borderRadius:4}}>١ · السبق</span>
            </div>
            <p style={{fontSize:f(22),color:todayDone?G.dim:G.cream,margin:"0 0 2px",fontWeight:"bold",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{todayEntry.name}</p>
            <p style={{fontSize:f(18),color:G.gold,margin:"0 0 10px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{todayEntry.arabic}</p>
            <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
              {[`S.${todayEntry.surahId}`,`Juz ${todayEntry.juz}`,todayEntry.full?`${todayEntry.verses}v.`:`V.${todayEntry.from}–${todayEntry.to}`].map(t=><span key={t} style={{fontSize:f(11),color:G.dim,background:"rgba(255,255,255,.05)",padding:"3px 10px",borderRadius:6}}>{t}</span>)}
            </div>
            {!todayDone&&(<div style={{background:G.s3,borderRadius:14,padding:"14px 16px",marginBottom:14,border:`1px solid ${sabaqReps>=MIN_REPS_SABAQ?G.green+"66":"rgba(255,255,255,0.06)"}`}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontSize:f(10),color:G.dim}}>عدد التكرار</span><span style={{fontSize:f(14),color:sabaqReps>=MIN_REPS_SABAQ?G.green:G.amber,fontWeight:"bold"}}>{sabaqReps}/{MIN_REPS_SABAQ}</span></div>
              <div style={{height:6,background:"rgba(255,255,255,0.06)",borderRadius:3,overflow:"hidden",marginBottom:12}}><div style={{height:"100%",width:`${Math.min(100,(sabaqReps/MIN_REPS_SABAQ)*100)}%`,background:sabaqReps>=MIN_REPS_SABAQ?G.green:`linear-gradient(90deg,${G.gold},${G.gL})`,borderRadius:3,transition:"width .3s"}}/></div>
              <div style={{display:"flex",gap:8,justifyContent:"center"}}>
                <button onClick={()=>setSabaqReps(p=>Math.max(0,p-1))} className="qb" style={{width:48,height:48,borderRadius:"50%",background:G.s3,border:`1px solid ${G.gB}`,color:G.cream,fontSize:22,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
                <button onClick={()=>setSabaqReps(p=>p+1)} className="qb" style={{width:48,height:48,borderRadius:"50%",background:sabaqReps<MIN_REPS_SABAQ?G.gold:G.green,color:G.bg,fontSize:22,display:"flex",alignItems:"center",justifyContent:"center",border:"none"}}>+</button>
                <button onClick={()=>setSabaqReps(p=>p+5)} className="qb" style={{width:48,height:48,borderRadius:"50%",background:G.s3,border:`1px solid ${G.gB}`,color:G.gold,fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>+5</button>
              </div>
              <p style={{fontSize:f(10),color:sabaqReps>=MIN_REPS_SABAQ?G.green:G.amber,margin:"10px 0 0",textAlign:"center"}}>{sabaqReps>=MIN_REPS_SABAQ?"✦ جاهز":`باقي ${MIN_REPS_SABAQ-sabaqReps} تكرار`}</p>
            </div>)}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <p style={{margin:0,fontSize:f(11),color:todayDone?G.green:G.dim}}>{todayDone?"✦ تم الحفظ":""}</p>
              <button onClick={markMemo} className="qb" disabled={!todayDone&&sabaqReps<MIN_REPS_SABAQ}
                style={{padding:"10px 22px",fontSize:f(13),fontWeight:"bold",borderRadius:12,background:todayDone?"transparent":sabaqReps>=MIN_REPS_SABAQ?G.gold:"rgba(255,255,255,.06)",color:todayDone?G.dim:sabaqReps>=MIN_REPS_SABAQ?G.bg:G.dim,border:todayDone?`1px solid rgba(212,168,67,.18)`:"none",opacity:(!todayDone&&sabaqReps<MIN_REPS_SABAQ)?.5:1,cursor:(!todayDone&&sabaqReps<MIN_REPS_SABAQ)?"not-allowed":"pointer"}}>
                {todayDone?"إلغاء":"حفظت ✦"}
              </button>
            </div>
          </div>)}

          {/* Layer previews */}
          {sabqiJadidList.length>0&&(<div style={{background:G.surf,border:`1px solid ${LC.sabqiJadid.color}33`,borderRadius:16,padding:"14px 16px",marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontSize:f(9),color:LC.sabqiJadid.color}}>٢ · السبقي الجديد · {sabqiJadidList.length}</span><button onClick={()=>setTab("rev")} className="qb" style={{fontSize:f(11),color:LC.sabqiJadid.color,background:"transparent",border:"none",padding:0}}>→</button></div>
            {sabqiJadidList.slice(0,3).map(s=><p key={s.id} style={{fontSize:f(13),margin:"4px 0",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{s.name} <span style={{color:G.dim,fontSize:f(10)}}>· J+{s.age}</span></p>)}
          </div>)}
          {sabqiQadimList.length>0&&(<div style={{background:G.surf,border:`1px solid ${LC.sabqiQadim.color}33`,borderRadius:16,padding:"14px 16px",marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontSize:f(9),color:LC.sabqiQadim.color}}>٣ · السبقي القديم · {sabqiQadimList.length}</span><button onClick={()=>setTab("rev")} className="qb" style={{fontSize:f(11),color:LC.sabqiQadim.color,background:"transparent",border:"none",padding:0}}>→</button></div>
          </div>)}
          {manzilList.length>0&&(<div style={{background:G.surf,border:`1px solid ${LC.manzil.color}33`,borderRadius:16,padding:"14px 16px",marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontSize:f(9),color:LC.manzil.color}}>٤ · المنزل · {manzilList.length}</span><button onClick={()=>setTab("rev")} className="qb" style={{fontSize:f(11),color:LC.manzil.color,background:"transparent",border:"none",padding:0}}>→</button></div>
          </div>)}

          {/* Next days */}
          <div style={{background:G.surf,border:"1px solid rgba(255,255,255,.05)",borderRadius:18,padding:"16px 18px",marginTop:6}}>
            <p style={{fontSize:f(9),color:G.dim,letterSpacing:2,margin:"0 0 12px"}}>الأيام القادمة</p>
            {Array.from({length:5},(_,i)=>addD(today,i+1)).map(day=>{const e=SCH.find(s=>s.date===day);return(
              <div key={day} style={{display:"flex",gap:12,alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                <div style={{minWidth:42,textAlign:"center"}}><p style={{fontSize:f(9),color:G.dim,margin:0}}>{DN[new Date(day).getDay()]}</p><p style={{fontSize:f(13),margin:0,fontWeight:"bold"}}>{parseInt(day.split("-")[2])}</p></div>
                {e?(<div style={{flex:1}}><p style={{fontSize:f(13),margin:"0 0 1px",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{e.name}</p><p style={{fontSize:f(11),color:G.gold,margin:0}}>{e.arabic}</p></div>):<p style={{fontSize:f(12),color:G.dim,margin:0,flex:1}}>—</p>}
                {st.mem[day]&&<span style={{color:G.green,fontSize:f(13)}}>✦</span>}
              </div>);})}
          </div>
        </div>)}

        {/* ════ RÉVISIONS ════ */}
        {tab==="rev"&&(<div style={{animation:"qUp .4s ease"}}>
          <div style={{background:G.s3,borderRadius:14,padding:"14px 16px",marginBottom:16,border:"1px solid rgba(255,255,255,0.05)"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,textAlign:"center"}}>
              {[[LC.sabqiJadid,sabqiJadidList.length],[LC.sabqiQadim,sabqiQadimList.length],[LC.manzil,manzilList.length]].map(([lc,count])=>(
                <div key={lc.fr}><p style={{fontSize:f(11),color:lc.color,margin:"0 0 2px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{lc.ar}</p><p style={{fontSize:f(16),color:count>0?lc.color:G.green,margin:0,fontWeight:"bold"}}>{count>0?count:"✦"}</p></div>
              ))}
            </div>
          </div>
          {totalDue===0&&(<div style={{textAlign:"center",padding:"2rem 0"}}><p style={{fontSize:f(28),color:G.gold,margin:"0 0 8px",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>ما شاء الله</p><p style={{fontSize:f(14),color:G.cream,fontWeight:"bold"}}>تم بحمد الله!</p></div>)}
          {sabqiJadidList.length>0&&(<div style={{marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><div style={{height:1,flex:1,background:`${LC.sabqiJadid.color}44`}}/><span style={{fontSize:f(9),color:LC.sabqiJadid.color,padding:"3px 10px",background:`${LC.sabqiJadid.color}12`,borderRadius:20}}>السبقي الجديد · ٠-٣٠ يوم</span><div style={{height:1,flex:1,background:`${LC.sabqiJadid.color}44`}}/></div>{sabqiJadidList.map(item=><RevCard key={item.id} item={item} type="sabqiJadid"/>)}</div>)}
          {sabqiQadimList.length>0&&(<div style={{marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><div style={{height:1,flex:1,background:`${LC.sabqiQadim.color}44`}}/><span style={{fontSize:f(9),color:LC.sabqiQadim.color,padding:"3px 10px",background:`${LC.sabqiQadim.color}12`,borderRadius:20}}>السبقي القديم · مراجعة ذكية</span><div style={{height:1,flex:1,background:`${LC.sabqiQadim.color}44`}}/></div>{sabqiQadimList.map(item=><RevCard key={item.id} item={item} type="sabqiQadim"/>)}</div>)}
          {manzilList.length>0&&(<div style={{marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><div style={{height:1,flex:1,background:`${LC.manzil.color}44`}}/><span style={{fontSize:f(9),color:LC.manzil.color,padding:"3px 10px",background:`${LC.manzil.color}12`,borderRadius:20}}>المنزل · {DOW_FULL[dowIndex].toUpperCase()}</span><div style={{height:1,flex:1,background:`${LC.manzil.color}44`}}/></div>{manzilList.map(item=><RevCard key={item.id} item={item} type="manzil"/>)}</div>)}
          {alerts.length>0&&(<div style={{marginBottom:20}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}><div style={{height:1,flex:1,background:`${G.red}44`}}/><span style={{fontSize:f(9),color:G.red,padding:"3px 10px",background:`${G.red}12`,borderRadius:20}}>⚠ متأخر</span><div style={{height:1,flex:1,background:`${G.red}44`}}/></div>{alerts.map(item=>{const layer=getLayer(item.memoDate);return<RevCard key={item.id} item={{...item,age:item.memoDate?daysBetween(item.memoDate,today):0}} type={layer||"sabqiQadim"}/>;})}</div>)}
        </div>)}

        {/* ════ TEST — المتسمع الافتراضي ════ */}
        {tab==="test"&&(<div style={{animation:"qUp .4s ease"}}>
          <div style={{textAlign:"center",marginBottom:24}}>
            <p style={{fontSize:f(22),color:G.rose,margin:"0 0 6px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>اختبار</p>
            <p style={{fontSize:f(13),color:G.cream,margin:"0 0 4px",fontWeight:"bold"}}>المتسمع الافتراضي</p>
            <p style={{fontSize:f(11),color:G.dim,margin:0,lineHeight:1.6,maxWidth:340,marginLeft:"auto",marginRight:"auto"}}>
              اختبر نفسك كما يختبرك الشيخ. الآيات تُحمّل مباشرة.
            </p>
          </div>

          {/* Stats bar */}
          <div style={{background:G.s3,borderRadius:14,padding:"12px 16px",marginBottom:18,border:`1px solid ${G.rose}33`,display:"flex",justifyContent:"space-around",textAlign:"center"}}>
            <div><p style={{fontSize:f(20),color:G.green,margin:0,fontWeight:"bold"}}>{testStats.correct}</p><p style={{fontSize:f(9),color:G.dim,margin:0}}>صحيح</p></div>
            <div><p style={{fontSize:f(20),color:G.cream,margin:0,fontWeight:"bold"}}>{testStats.total}</p><p style={{fontSize:f(9),color:G.dim,margin:0}}>المجموع</p></div>
            <div><p style={{fontSize:f(20),color:testStats.total>0?(testStats.correct/testStats.total>=0.7?G.green:G.amber):G.dim,margin:0,fontWeight:"bold"}}>{testStats.total>0?Math.round((testStats.correct/testStats.total)*100):0}%</p><p style={{fontSize:f(9),color:G.dim,margin:0}}>النسبة</p></div>
          </div>

          {/* If no test active, show mode selection */}
          {!testMode&&!testQ&&(
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[
                {mode:"complete",icon:"إكمال",title:"أكمل الآية",desc:"تظهر الكلمات الأولى — أكمل من حفظك",color:G.rose,xp:"+25 XP"},
                {mode:"next",icon:"تتبع",title:"ما الآية التالية؟",desc:"تظهر آية — اذكر التي بعدها",color:G.purple,xp:"+25 XP"},
                {mode:"mutashabihat",icon:"متشابه",title:"المتشابهات",desc:"آيتان متشابهتان — من أي سورة هذه؟",color:G.amber,xp:"+25 XP"},
              ].map(m=>(
                <button key={m.mode} onClick={()=>{setTestMode(m.mode);generateTest(m.mode);}} className="qb"
                  style={{background:G.surf,border:`1px solid ${m.color}44`,borderRadius:16,padding:"18px 20px",textAlign:"left",display:"flex",gap:14,alignItems:"center"}}>
                  <div style={{width:50,height:50,borderRadius:14,background:`${m.color}1A`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span style={{fontSize:f(14),color:m.color,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",fontWeight:"bold"}}>{m.icon}</span>
                  </div>
                  <div style={{flex:1}}>
                    <p style={{fontSize:f(14),color:G.cream,margin:"0 0 4px",fontWeight:"bold"}}>{m.title}</p>
                    <p style={{fontSize:f(11),color:G.dim,margin:"0 0 4px",lineHeight:1.4}}>{m.desc}</p>
                    <span style={{fontSize:f(10),color:m.color}}>{m.xp}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Loading */}
          {testLoading&&(<div style={{textAlign:"center",padding:"3rem 0"}}><p style={{fontSize:f(18),color:G.rose,animation:"qPulse 1.5s infinite",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>جارٍ التحميل...</p><p style={{fontSize:f(11),color:G.dim}}>جارٍ تحميل الآيات...</p></div>)}

          {/* Error */}
          {testQ?.error&&(<div style={{textAlign:"center",padding:"2rem 0"}}><p style={{fontSize:f(14),color:G.amber}}>{testQ.error}</p><button onClick={()=>{setTestQ(null);setTestMode(null);}} className="qb" style={{marginTop:12,padding:"8px 20px",borderRadius:10,background:G.s3,color:G.dim,border:`1px solid ${G.gB}`}}>رجوع</button></div>)}

          {/* ── COMPLETE THE VERSE ── */}
          {testQ&&testQ.mode==="complete"&&!testQ.error&&(<div style={{animation:"qFadeIn .4s ease"}}>
            <div style={{background:G.surf,border:`1px solid ${G.rose}44`,borderRadius:20,padding:"22px 20px",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <span style={{fontSize:f(9),color:G.rose,background:`${G.rose}1A`,padding:"3px 9px",borderRadius:4}}>إكمال الآية</span>
                <span style={{fontSize:f(10),color:G.dim}}>{testQ.surahInfo[1]} · V.{testQ.verseNum}</span>
              </div>
              {/* Shown words */}
              <p style={{fontSize:f(22),color:G.cream,margin:"0 0 16px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",lineHeight:1.8,direction:"rtl",textAlign:"right"}}>
                {testQ.shownWords} <span style={{color:testRevealed?G.gold:G.rose,filter:testRevealed?"none":"blur(12px)",transition:"filter .6s,color .6s",userSelect:"none"}}>{testQ.hiddenWords}</span>
              </p>
              {!testRevealed?(<button onClick={()=>setTestRevealed(true)} className="qb" style={{width:"100%",padding:"14px",borderRadius:12,background:G.rose,color:"white",fontSize:f(14),fontWeight:"bold",border:"none"}}>كشف الإجابة</button>
              ):(<div style={{display:"flex",gap:10,marginTop:8}}>
                <button onClick={()=>gradeTest(true)} className="qb" style={{flex:1,padding:"12px",borderRadius:12,background:`${G.green}22`,color:G.green,border:`1px solid ${G.green}44`,fontSize:f(13),fontWeight:"bold"}}>✦ صحيح · +25</button>
                <button onClick={()=>gradeTest(false)} className="qb" style={{flex:1,padding:"12px",borderRadius:12,background:`${G.red}22`,color:G.red,border:`1px solid ${G.red}44`,fontSize:f(13),fontWeight:"bold"}}>✗ خطأ</button>
              </div>)}
            </div>
            <button onClick={()=>{setTestQ(null);setTestMode(null);setTestRevealed(false);}} className="qb" style={{padding:"8px 16px",borderRadius:10,background:G.s3,color:G.dim,border:`1px solid ${G.gB}`,fontSize:f(11)}}>→ رجوع</button>
          </div>)}

          {/* ── WHAT'S NEXT ── */}
          {testQ&&testQ.mode==="next"&&!testQ.error&&(<div style={{animation:"qFadeIn .4s ease"}}>
            <div style={{background:G.surf,border:`1px solid ${G.purple}44`,borderRadius:20,padding:"22px 20px",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <span style={{fontSize:f(9),color:G.purple,background:`${G.purple}1A`,padding:"3px 9px",borderRadius:4}}>الآية التالية</span>
                <span style={{fontSize:f(10),color:G.dim}}>{testQ.surahInfo[1]} · V.{testQ.verseNum}</span>
              </div>
              <p style={{fontSize:f(20),color:G.cream,margin:"0 0 8px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",lineHeight:1.8,direction:"rtl",textAlign:"right"}}>{testQ.shownVerse}</p>
              <div style={{height:1,background:"rgba(255,255,255,0.08)",margin:"12px 0"}}/>
              <p style={{fontSize:f(10),color:G.dim,margin:"0 0 8px"}}>V.{testQ.nextVerseNum} — Quel est le verset suivant ?</p>
              <p style={{fontSize:f(20),color:G.gold,margin:"0 0 16px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",lineHeight:1.8,direction:"rtl",textAlign:"right",
                filter:testRevealed?"none":"blur(14px)",transition:"filter .6s",userSelect:"none"}}>{testQ.nextVerse}</p>
              {!testRevealed?(<button onClick={()=>setTestRevealed(true)} className="qb" style={{width:"100%",padding:"14px",borderRadius:12,background:G.purple,color:"white",fontSize:f(14),fontWeight:"bold",border:"none"}}>كشف الإجابة</button>
              ):(<div style={{display:"flex",gap:10,marginTop:8}}>
                <button onClick={()=>gradeTest(true)} className="qb" style={{flex:1,padding:"12px",borderRadius:12,background:`${G.green}22`,color:G.green,border:`1px solid ${G.green}44`,fontSize:f(13),fontWeight:"bold"}}>✦ صحيح</button>
                <button onClick={()=>gradeTest(false)} className="qb" style={{flex:1,padding:"12px",borderRadius:12,background:`${G.red}22`,color:G.red,border:`1px solid ${G.red}44`,fontSize:f(13),fontWeight:"bold"}}>✗ خطأ</button>
              </div>)}
            </div>
            <button onClick={()=>{setTestQ(null);setTestMode(null);setTestRevealed(false);}} className="qb" style={{padding:"8px 16px",borderRadius:10,background:G.s3,color:G.dim,border:`1px solid ${G.gB}`,fontSize:f(11)}}>→ رجوع</button>
          </div>)}

          {/* ── MUTASHABIHAT ── */}
          {testQ&&testQ.mode==="mutashabihat"&&!testQ.error&&(<div style={{animation:"qFadeIn .4s ease"}}>
            <div style={{background:G.surf,border:`1px solid ${G.amber}44`,borderRadius:20,padding:"22px 20px",marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <span style={{fontSize:f(9),color:G.amber,background:`${G.amber}1A`,padding:"3px 9px",borderRadius:4}}>المتشابهات</span>
                <span style={{fontSize:f(9),color:G.dim,background:G.s3,padding:"3px 8px",borderRadius:4}}>{testQ.note}</span>
              </div>
              <p style={{fontSize:f(10),color:G.dim,margin:"0 0 10px"}}>من أي سورة هذه الآية؟</p>
              <p style={{fontSize:f(20),color:G.cream,margin:"0 0 20px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",lineHeight:1.8,direction:"rtl",textAlign:"right"}}>{testQ.verse}</p>
              {!testRevealed?(<div style={{display:"flex",gap:10}}>
                {[testQ.correctSurah,testQ.wrongSurah].sort(()=>Math.random()-0.5).map(s=>(
                  <button key={s[0]} onClick={()=>{setTestRevealed(true);if(s[0]===testQ.correctSurah[0])gradeTest(true);else gradeTest(false);}} className="qb"
                    style={{flex:1,padding:"14px 10px",borderRadius:14,background:G.s3,border:`1px solid ${G.gB}`,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                    <span style={{fontSize:f(16),color:G.gold,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{s[2]}</span>
                    <span style={{fontSize:f(11),color:G.dim}}>{s[1]}</span>
                  </button>
                ))}
              </div>):(<div>
                <div style={{background:`${G.green}12`,border:`1px solid ${G.green}44`,borderRadius:14,padding:"14px 16px",marginBottom:10}}>
                  <p style={{fontSize:f(10),color:G.green,margin:"0 0 6px"}}>✦ RÉPONSE : {testQ.correctSurah[1]} ({testQ.correctSurah[2]}) — V.{testQ.verseNum}</p>
                  <p style={{fontSize:f(16),color:G.cream,margin:"0 0 10px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",direction:"rtl",textAlign:"right",lineHeight:1.6}}>{testQ.verse}</p>
                </div>
                <div style={{background:`${G.amber}0A`,border:`1px solid ${G.amber}33`,borderRadius:14,padding:"14px 16px",marginBottom:10}}>
                  <p style={{fontSize:f(10),color:G.amber,margin:"0 0 6px"}}>VERSET SIMILAIRE : {testQ.wrongSurah[1]} ({testQ.wrongSurah[2]}) — V.{testQ.otherVerseNum}</p>
                  <p style={{fontSize:f(16),color:G.dim,margin:0,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif",direction:"rtl",textAlign:"right",lineHeight:1.6}}>{testQ.otherVerse}</p>
                </div>
                <button onClick={()=>{setTestQ(null);setTestMode(null);setTestRevealed(false);}} className="qb" style={{width:"100%",padding:"12px",borderRadius:12,background:G.amber,color:G.bg,fontSize:f(13),fontWeight:"bold",border:"none"}}>التالي ←</button>
              </div>)}
            </div>
            {!testRevealed&&<button onClick={()=>{setTestQ(null);setTestMode(null);setTestRevealed(false);}} className="qb" style={{padding:"8px 16px",borderRadius:10,background:G.s3,color:G.dim,border:`1px solid ${G.gB}`,fontSize:f(11)}}>→ رجوع</button>}
          </div>)}

          {/* Mutashabihat database */}
          {!testMode&&!testQ&&(<div style={{background:G.surf,border:`1px solid ${G.amber}33`,borderRadius:16,padding:"16px 18px",marginTop:20}}>
            <p style={{fontSize:f(9),color:G.amber,letterSpacing:2,margin:"0 0 14px"}}>قاعدة المتشابهات · {MUTASHABIHAT.length} PAIRES</p>
            {MUTASHABIHAT.slice(0,8).map(m=>{const sA=getSurah(m.a.s);const sB=getSurah(m.b.s);return(
              <div key={m.id} style={{padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                <p style={{fontSize:f(11),color:G.cream,margin:"0 0 3px",fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{sA?.[1]} {m.a.v} ↔ {sB?.[1]} {m.b.v}</p>
                <p style={{fontSize:f(10),color:G.dim,margin:0,fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{m.note}</p>
              </div>
            );})}
            <p style={{fontSize:f(10),color:G.dim,margin:"10px 0 0"}}>+ {Math.max(0,MUTASHABIHAT.length-8)} autres paires</p>
          </div>)}
        </div>)}

        {/* ════ PROGRÈS ════ */}
        {tab==="prog"&&(<div style={{animation:"qUp .4s ease"}}>
          <div style={{background:G.surf,border:`1px solid ${G.gB}`,borderRadius:22,padding:"28px 20px",marginBottom:18,display:"flex",flexDirection:"column",alignItems:"center",gap:16}}>
            <Ring pct={pct} size={160} sw={11} color={G.gold} bg="rgba(212,168,67,.07)"><p style={{margin:0,fontSize:f(28),color:G.gold,fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif"}}>{Math.round(pct)}%</p><p style={{margin:0,fontSize:f(9),color:G.dim}}>البرنامج</p></Ring>
            <div style={{textAlign:"center"}}><p style={{fontSize:f(24),color:grade.color,margin:"0 0 4px",fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{grade.ar}</p><p style={{fontSize:f(12),color:G.dim,margin:0}}>{grade.fr} · {st.xp.toLocaleString()} XP</p></div>
            {ngrade&&(<div style={{width:"100%",maxWidth:280}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:f(10),color:G.dim}}><span>{grade.fr}</span><span>{ngrade.fr}</span></div>
              <div style={{height:6,background:"rgba(255,255,255,.06)",borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.min(xpPct,100)}%`,background:`linear-gradient(90deg,${G.gold},${G.gL})`,borderRadius:3}}/></div>
              <p style={{fontSize:f(9),color:G.dim,margin:"4px 0 0",textAlign:"right"}}>{st.xp}/{ngrade.min} XP</p>
            </div>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}}>
            {[["أيام الحفظ",doneD,`/${totalD}`,G.gold],["المتابعة",st.streak,"يوم",st.streak>=3?"#FF8C42":G.dim],["سور",uniqS,"بدأت",G.blue],["تثبيت",mastered,"٦٠+ يوم",G.green],["اختبارات ناجحة",testStats.correct,`/${testStats.total}`,G.rose],["أوسمة",st.badges.length,`/${BADGES.length}`,G.gold]].map(([l,v,s,c])=>(
              <div key={l} style={{background:G.surf,border:"1px solid rgba(255,255,255,.05)",borderRadius:14,padding:"14px 16px"}}>
                <p style={{fontSize:f(10),color:G.dim,margin:"0 0 5px"}}>{l}</p><p style={{fontSize:f(24),color:c,margin:"0 0 2px"}}>{v}</p><p style={{fontSize:f(10),color:G.dim,margin:0}}>{s}</p>
              </div>))}
          </div>
        </div>)}

        {/* ════ RÉGLAGES ════ */}
        {tab==="settings"&&(<div style={{animation:"qUp .4s ease"}}>
          <div style={{background:G.surf,border:`1px solid ${G.gB}`,borderRadius:20,padding:"22px 20px",marginBottom:14}}>
            <p style={{fontSize:f(9),color:G.dim,letterSpacing:2,margin:"0 0 16px"}}>التواريخ</p>
            <div style={{background:G.s3,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
              {[["البداية",fmtFull(START),G.green],["النهاية",fmtFull(END),G.amber],["المدة",`${daysBetween(START,END)+1}j`,G.gold]].map(([l,v,c])=>(
                <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"6px 0"}}><span style={{fontSize:f(11),color:G.dim}}>{l}</span><span style={{fontSize:f(12),color:c,fontWeight:"bold"}}>{v}</span></div>
              ))}
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
              <input type="date" defaultValue={START} id="sd" style={{flex:1,background:G.s3,border:`1px solid ${G.gB}`,borderRadius:10,padding:"10px 14px",color:G.cream,fontSize:f(14),fontFamily:"'Geeza Pro','Traditional Arabic',Georgia,serif",outline:"none"}}/>
              <button onClick={()=>{const v=document.getElementById("sd")?.value;if(v)upd(p=>({...p,startDate:v}));}} className="qb" style={{padding:"10px 18px",borderRadius:10,background:G.gold,color:G.bg,fontSize:f(12),fontWeight:"bold",border:"none"}}>حسناً</button>
            </div>
          </div>
          <div style={{background:G.surf,border:`1px solid ${G.gB}`,borderRadius:20,padding:"22px 20px",marginBottom:14}}>
            <p style={{fontSize:f(9),color:G.dim,letterSpacing:2,margin:"0 0 16px"}}>حجم الخط</p>
            <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:16}}>
              <button onClick={()=>changeFs(-0.1)} className="qb" style={{width:48,height:48,borderRadius:"50%",background:G.s3,border:`1px solid ${G.gB}`,color:G.cream,fontSize:28,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
              <div style={{flex:1}}><div style={{height:4,background:"rgba(255,255,255,0.08)",borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${((fs-0.75)/(2.0-0.75))*100}%`,background:`linear-gradient(90deg,${G.gold},${G.gL})`,borderRadius:2}}/></div></div>
              <button onClick={()=>changeFs(0.1)} className="qb" style={{width:48,height:48,borderRadius:"50%",background:G.s3,border:`1px solid ${G.gB}`,color:G.cream,fontSize:28,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
            </div>
            <div style={{textAlign:"center"}}><span style={{fontSize:f(16),color:G.gold,fontWeight:"bold"}}>{Math.round(fs*100)}%</span></div>
          </div>
          <div style={{background:G.surf,border:`1px solid ${G.red}33`,borderRadius:16,padding:"16px 18px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><p style={{fontSize:f(13),fontWeight:"bold",margin:"0 0 3px",color:G.red}}>إعادة ضبط</p><p style={{fontSize:f(11),color:G.dim,margin:0}}>مسح كل البيانات</p></div>
              <button onClick={()=>{if(confirm("⚠ ستفقد كل تقدمك"))upd(()=>INIT);}} className="qb" style={{padding:"9px 16px",fontSize:f(12),borderRadius:10,background:`${G.red}18`,color:G.red,border:`1px solid ${G.red}44`}}>مسح</button>
            </div>
          </div>
        </div>)}
      </div>

      {/* Bottom nav */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,background:`${G.surf}F2`,backdropFilter:"blur(16px)",borderTop:`1px solid ${G.gB}`,padding:"8px 0 14px",zIndex:100}}>
        <div style={{maxWidth:640,margin:"0 auto",display:"flex",justifyContent:"space-around"}}>
          {TABS.map(t=>{const active=tab===t.id;
            const badge=(t.id==="rev"&&totalDue>0)?totalDue:null;
            return(<button key={t.id} onClick={()=>setTab(t.id)} className="qb" style={{background:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"4px 10px",color:active?G.gold:G.dim,border:"none",position:"relative"}}>
              {badge&&<div style={{position:"absolute",top:0,right:4,width:16,height:16,background:G.red,borderRadius:"50%",fontSize:9,color:"white",display:"flex",alignItems:"center",justifyContent:"center"}}>{badge>9?"9+":badge}</div>}
              <span style={{fontSize:active?f(16):f(14),fontFamily:"'Geeza Pro','Noto Naskh Arabic','Traditional Arabic',serif"}}>{t.ar}</span>
              {active&&<div style={{width:20,height:2,background:G.gold,borderRadius:1}}/>}
            </button>);
          })}
        </div>
      </div>
    </div>
  );
}
