/* Stravovanie on your own hosting: replaces Claude's storage, sign-in and AI search with api.php */
(()=>{
const API="api.php",ESC=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function call(a,body,opt={}){const get=!body||opt.get,url=API+"?a="+a+(get&&body?"&"+new URLSearchParams(body):"");let r,j=null;
  try{r=await fetch(url,{method:get?"GET":"POST",credentials:"same-origin",cache:"no-store",signal:opt.signal,headers:get?{}:{"Content-Type":"application/json","X-App":"1"},body:get?undefined:JSON.stringify(body)})}
  catch(e){throw{code:e.name==="AbortError"?"cancelled":"unavailable",message:"Server nie je dostupný. Skontrolujte pripojenie."}}
  try{j=await r.json()}catch(e){}
  if(!r.ok)throw{code:j?.error||"unavailable",status:r.status,message:j?.message||"Chyba servera ("+r.status+")."};
  return j}

/* storage with the same shape as Claude's db: collections are read on open, after each write and every 45 s */
let ME=null,INFO={},open;const gate=new Promise(r=>open=r),L=new Set,par=p=>p.slice(0,p.lastIndexOf("/"));
const snap=docs=>({docs:docs.map(d=>({id:d.id,exists:true,data:()=>d.data,metadata:{fromCache:false,hasPendingWrites:false}})),size:docs.length,empty:!docs.length,metadata:{fromCache:false,hasPendingWrites:false}});
const list=async p=>(await call("list",{path:p},{get:true})).docs.map(d=>({id:d.id,data:JSON.parse(d.json)}));
/* writes still on their way are laid over each answer, as Claude's storage does, so a slow read never undoes them */
const PEND=new Map;let CLOCK=0;
function overlay(p,docs,started){const m=new Map(docs.map(d=>[d.id,d.data]));
  for(const[k,w]of PEND){if(par(k)!==p)continue;if(w.done&&w.done<started){PEND.delete(k);continue}const id=k.slice(k.lastIndexOf("/")+1);if(w.v===null)m.delete(id);else m.set(id,w.v)}
  return[...m].sort((a,b)=>a[0]<b[0]?-1:1).map(([id,data])=>({id,data}))}
function refresh(l,delay=0){clearTimeout(l.t);l.t=setTimeout(()=>{const n=++l.seq,started=++CLOCK;
  list(l.p).then(d=>{if(n===l.seq&&L.has(l)){l.ok=true;l.cb(snap(overlay(l.p,d,started)))}}).catch(e=>{if(e.status===401)return location.reload();if(!l.ok&&l.err)l.err(e)})},delay)}
const touched=p=>L.forEach(l=>{if(l.p===par(p))refresh(l,120)});
async function write(p,v,a,body){const w={v,done:0};PEND.set(p,w);
  try{await call(a,body)}catch(e){if(PEND.get(p)===w)PEND.delete(p);touched(p);throw e}
  w.done=++CLOCK;touched(p)}
const db={
  collection:p=>({path:p,doc:id=>db.doc(p+"/"+id),get:async()=>snap(overlay(p,await list(p),++CLOCK)),
    onSnapshot(cb,err){const l={p,cb,err,seq:0};L.add(l);refresh(l);return()=>{L.delete(l);clearTimeout(l.t)}}}),
  doc:p=>({path:p,id:p.slice(p.lastIndexOf("/")+1),collection:c=>db.collection(p+"/"+c),
    set:v=>write(p,JSON.parse(JSON.stringify(v)),"set",{path:p,json:JSON.stringify(v)}),
    delete:()=>write(p,null,"del",{path:p})}),
  deleteTree:p=>write(p,null,"deltree",{path:p})};
setInterval(()=>{if(document.visibilityState==="visible")L.forEach(l=>refresh(l))},45000);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")L.forEach(l=>refresh(l))});

const user={id:async()=>ME?.id||null,can:async()=>true,isOwner:async()=>!!ME?.admin,canEdit:async()=>!!ME?.admin,
  me:async()=>({id:ME?.id||null,name:ME?.name||"",isOwner:!!ME?.admin,canEdit:!!ME?.admin})};
function parseJSON(t){try{return JSON.parse(t)}catch(e){}const m=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(m)try{return JSON.parse(m[1])}catch(e){}
  const a=t.search(/[\[{]/),b=Math.max(t.lastIndexOf("]"),t.lastIndexOf("}"));if(a>=0&&b>a)try{return JSON.parse(t.slice(a,b+1))}catch(e){}}
const sample=async(input,o={})=>{const prompt=typeof input==="string"?input:input.map(m=>m.content).join("\n\n"),r=await call("ai",{prompt},{signal:o.signal});return{text:r.text||"",truncated:false}};
sample.json=async(input,o)=>{const{text}=await sample(input,o),v=parseJSON(text);if(v===undefined)throw{code:"invalid_json",message:"Odpoveď nie je JSON.",text};return v};
window.claude={use:async n=>{await gate;return n==="db"?db:n==="user"?user:n==="sample"?(ME.ai?sample:null):null}};

/* sign-in screen */
const st=document.createElement("style");
st.textContent=`#login{position:fixed;inset:0;z-index:40;background:var(--bg);overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 40px) max(16px,env(safe-area-inset-right,0px)) 40px max(16px,env(safe-area-inset-left,0px))}
#login .box{max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:16px}#login form{display:flex;flex-direction:column;gap:12px}#login .lbl input{width:100%}#login .err:empty{display:none}`;
document.head.appendChild(st);
let mode="in";
function showLogin(msg=""){let el=document.getElementById("login");if(!el){el=document.createElement("div");el.id="login";document.body.appendChild(el)}
  if(INFO.first)mode="up";const up=mode==="up";
  const LG=typeof logoMark==="function",LS_=typeof tools==="function"?tools():"";
  el.innerHTML=`<div class="box">${LS_?`<div style="display:flex;justify-content:flex-end">${LS_}</div>`:""}<div>${LG?`<div class="lockup big">${logoMark(56)}${typeof WM==="string"?WM:"<h1 style=\"margin:0\">Meal Prep Assistant</h1>"}</div>`:"<h1>Stravovanie</h1>"}<p class="muted" style="margin:6px 0 0">Jedálniček a nákup pre rodinu</p></div>
  ${INFO.first?`<p class="card pad" style="margin:0">Vytvorte prvý účet. Bude správcom a ďalší členovia rodiny sa pridajú s rodinným kódom z config.php.</p>`:INFO.registration?`<div class="seg" role="group" aria-label="Prihlásenie"><button class="chip" type="button" data-lt="in" aria-pressed="${!up}">Prihlásiť sa</button><button class="chip" type="button" data-lt="up" aria-pressed="${up}">Nový účet</button></div>`:""}
  <form id="lf" class="card pad"><label class="lbl">Meno<input id="l-name" autocomplete="username" maxlength="40" required></label>
  <label class="lbl">Heslo${up?" (aspoň 8 znakov)":""}<input id="l-pass" type="password" autocomplete="${up?"new-password":"current-password"}" ${up?'minlength="8"':""} required></label>
  ${up&&!INFO.first?`<label class="lbl">Rodinný kód<input id="l-code" autocomplete="off" required></label>`:""}
  <p class="err" id="l-err" role="alert" style="margin:0">${ESC(msg)}</p><button class="btn">${up?"Vytvoriť účet":"Prihlásiť sa"}</button></form>
  ${up?`<p class="muted" style="margin:0">Heslo si zapamätajte. Ak ho zabudnete, správca vám nastaví nové.</p>`:""}</div>`;
  el.querySelectorAll("[data-lt]").forEach(b=>b.onclick=()=>{mode=b.dataset.lt;showLogin()});
  const f=el.querySelector("#lf");if(!f)return;el.querySelector("#l-name").focus();
  f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector(".btn");btn.disabled=true;
    try{const j=await call(up?"register":"login",{name:f.querySelector("#l-name").value,password:f.querySelector("#l-pass").value,code:f.querySelector("#l-code")?.value||""});
      ME=j.user;el.remove();open()}
    catch(err){btn.disabled=false;el.querySelector("#l-err").textContent=err.message||"Nepodarilo sa."}}}
function showError(e){let el=document.getElementById("login");if(!el){el=document.createElement("div");el.id="login";document.body.appendChild(el)}
  el.innerHTML=`<div class="box"><h1>Stravovanie</h1><p class="card pad err" style="margin:0">${ESC(e.message)}</p><div><button class="btn" onclick="location.reload()">Skúsiť znova</button></div></div>`}
call("me",null).then(j=>{INFO=j;if(j.user){ME=j.user;open()}else showLogin()}).catch(showError);

/* account section shown at the bottom of "Moje profily" */
let USERS=null,loading=false,MSG="";
window.HOSTED={accountHtml(){if(!ME)return"";
  if(ME.admin&&!USERS&&!loading){loading=true;call("users",null).then(j=>{USERS=j.users;window.render?.()}).catch(()=>{loading=false})}
  return`<div class="card pad stack" style="margin-top:14px"><div><h3>Účet</h3><p class="muted" style="margin:4px 0 0">Prihlásený ako <b>${ESC(ME.name)}</b>${ME.admin?" · správca":""}</p></div>
  <form data-acct="pw" class="stack" style="gap:8px"><input type="password" id="a-old" placeholder="Súčasné heslo" autocomplete="current-password" aria-label="Súčasné heslo" required><input type="password" id="a-new" placeholder="Nové heslo, aspoň 8 znakov" autocomplete="new-password" aria-label="Nové heslo" minlength="8" required><div><button class="ghost">Zmeniť heslo</button></div></form>
  ${ME.admin&&USERS?`<div class="stack" style="gap:8px"><h3>Účty v rodine</h3><p class="muted" style="margin:0">Keď niekto zabudne heslo, nastavte mu nové a povedzte mu ho osobne.</p>${USERS.map(u=>`<form data-acct="reset" data-user="${ESC(u.id)}" class="row"><b style="flex:1 1 110px">${ESC(u.name)}${u.admin?" (správca)":""}</b>${u.id===ME.id?"":`<input type="password" placeholder="Nové heslo" aria-label="Nové heslo pre ${ESC(u.name)}" minlength="8" required autocomplete="new-password" style="flex:1 1 140px"><button class="ghost">Nastaviť</button>`}</form>`).join("")}</div>`:""}
  <p class="muted" role="status" style="margin:0">${ESC(MSG)}</p><div><button class="ghost" data-acct-out="1">Odhlásiť sa</button></div></div>`}};
document.addEventListener("submit",async e=>{const f=e.target,k=f.dataset.acct;if(!k)return;e.preventDefault();
  try{if(k==="pw"){await call("password",{old:f.querySelector("#a-old").value,new:f.querySelector("#a-new").value});MSG="Heslo je zmenené."}
    if(k==="reset"){await call("reset",{user:f.dataset.user,password:f.querySelector("input").value});MSG="Nové heslo je nastavené."}}
  catch(err){MSG=err.message||"Nepodarilo sa."}window.render?.()});
document.addEventListener("click",async e=>{if(!e.target.closest("[data-acct-out]"))return;try{await call("logout",{})}catch(err){}location.reload()});
})();
