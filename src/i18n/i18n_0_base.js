/* ---------- languages: sk (source), en, ko ---------- */
const LANGS={sk:"Slovenčina",en:"English",de:"Deutsch",ko:"한국어"};
let LANG=(()=>{try{return localStorage.getItem("st_lang")}catch(e){}})()||(navigator.language||"sk").slice(0,2).toLowerCase();if(!LANGS[LANG])LANG="sk";
const LOC={sk:"sk-SK",en:"en-GB",de:"de-DE",ko:"ko-KR"}[LANG];
const I18N={en:{dict:{},rules:[],ing:{},rec:{},lab:{}},de:{dict:{},rules:[],ing:{},rec:{},lab:{}},ko:{dict:{},rules:[],ing:{},rec:{},lab:{}}};
/* dictionary lines: slovak|english|korean|german (german is optional) */
function addDict(txt){for(const l of txt.trim().split("\n")){const[sk,en,ko,de]=l.split("|");if(sk&&en)I18N.en.dict[sk.trim()]=en.trim();if(sk&&ko)I18N.ko.dict[sk.trim()]=ko.trim();if(sk&&de)I18N.de.dict[sk.trim()]=de.trim()}}
/* german-only lines: slovak|german */
function addDictDe(txt){for(const l of txt.trim().split("\n")){const[sk,de]=l.split("|");if(sk&&de)I18N.de.dict[sk.trim()]=de.trim()}}
