/* ---------- languages: sk (source), en, ko ---------- */
const LANGS={sk:"Slovenčina",en:"English",ko:"한국어"};
let LANG=(()=>{try{return localStorage.getItem("st_lang")}catch(e){}})()||(navigator.language||"sk").slice(0,2).toLowerCase();if(!LANGS[LANG])LANG="sk";
const LOC={sk:"sk-SK",en:"en-GB",ko:"ko-KR"}[LANG];
const I18N={en:{dict:{},rules:[],ing:{},rec:{},lab:{}},ko:{dict:{},rules:[],ing:{},rec:{},lab:{}}};
/* dictionary lines: slovak|english|korean */
function addDict(txt){for(const l of txt.trim().split("\n")){const[sk,en,ko]=l.split("|");if(sk&&en)I18N.en.dict[sk.trim()]=en.trim();if(sk&&ko)I18N.ko.dict[sk.trim()]=ko.trim()}}
