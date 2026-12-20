/* Stravovanie on your own hosting: replaces Claude's storage, sign-in and AI search with api.php */
(()=>{
const API="api.php",ESC=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* demo ("Hosť"): everything lives in memory of this browser tab, nothing is sent to the server or saved in the database */
let DEMO=false;const MEM=new Map,pof=p=>p.slice(0,p.lastIndexOf("/"));
async function demoCall(a,body){body=body||{};
  if(a==="list"){const p=String(body.path||"");return{docs:[...MEM].filter(([k])=>pof(k)===p).sort((x,y)=>x[0]<y[0]?-1:1).map(([k,v])=>({id:k.slice(p.length+1),json:v}))}}
  if(a==="set"){MEM.set(String(body.path),String(body.json));return{ok:true}}
  if(a==="del"){MEM.delete(String(body.path));return{ok:true}}
  if(a==="deltree"){const p=String(body.path);for(const k of [...MEM.keys()])if(k===p||k.startsWith(p+"/"))MEM.delete(k);return{ok:true}}
  if(a==="logout")return{ok:true};
  throw{code:"demo",message:"V ukážke to nie je možné. Vytvorte si účet."}}
async function call(a,body,opt={}){if(DEMO)return demoCall(a,body);const get=!body||opt.get,url=API+"?a="+a+(get&&body?"&"+new URLSearchParams(body):"");let r,j=null;
  try{r=await fetch(url,{method:get?"GET":"POST",credentials:"same-origin",cache:"no-store",signal:opt.signal,headers:get?{}:{"Content-Type":"application/json","X-App":"1"},body:get?undefined:JSON.stringify(body)})}
  catch(e){throw{code:e.name==="AbortError"?"cancelled":"unavailable",message:"Server nie je dostupný. Skontrolujte pripojenie."}}
  try{j=JSON.parse((await r.text()).replace(/^\uFEFF/,"").trim())}catch(e){}
  if(r.ok&&!j)throw{code:"bad_reply",message:"Server poslal neplatnú odpoveď. Skontrolujte, či je súbor config.php uložený ako UTF-8 bez BOM a bez prázdnych riadkov pred <?php."}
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

/* admin can work inside another account: its id replaces his own for the data paths (the server allows it only for admins) */
const AS=(()=>{try{return sessionStorage.getItem("adm_as")||""}catch(e){return""}})(),eff=()=>(ME?.admin&&AS)||ME?.id||null;
const user={id:async()=>eff(),can:async()=>true,isOwner:async()=>!!ME?.admin,canEdit:async()=>!!ME?.admin,
  me:async()=>({id:eff(),name:ME?.name||"",isOwner:!!ME?.admin,canEdit:!!ME?.admin})};
window.ADMIN={hosted:true,enabled:()=>!!ME?.admin,me:()=>ME?.id,asId:()=>ME?.admin?AS:"",overview:()=>call("adm_overview",{}),
  setPassword:(u,pw)=>call("reset",{user:u,password:pw}),setAdmin:(u,v)=>call("adm_role",{user:u,admin:v?"1":"0"}),delUser:u=>call("adm_deluser",{user:u}),
  delProfile:(u,p)=>call("adm_delprofile",{user:u,profile:p}),export:u=>call("adm_export",{user:u}),
  openAs:u=>{try{sessionStorage.setItem("adm_as",u)}catch(e){}location.reload()},back:()=>{try{sessionStorage.removeItem("adm_as")}catch(e){}location.reload()}};
function parseJSON(t){try{return JSON.parse(t)}catch(e){}const m=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(m)try{return JSON.parse(m[1])}catch(e){}
  const a=t.search(/[\[{]/),b=Math.max(t.lastIndexOf("]"),t.lastIndexOf("}"));if(a>=0&&b>a)try{return JSON.parse(t.slice(a,b+1))}catch(e){}}
const sample=async(input,o={})=>{const prompt=typeof input==="string"?input:input.map(m=>m.content).join("\n\n"),r=await call("ai",{prompt},{signal:o.signal});return{text:r.text||"",truncated:false}};
sample.json=async(input,o)=>{const{text}=await sample(input,o),v=parseJSON(text);if(v===undefined)throw{code:"invalid_json",message:"Odpoveď nie je JSON.",text};return v};
window.claude={use:async n=>{await gate;return n==="db"?db:n==="user"?user:n==="sample"?(ME.ai?sample:null):null}};

/* sign-in screen */
const st=document.createElement("style");
st.textContent=`#login{position:fixed;inset:0;z-index:40;background:#0c1712;color:#e8f3ea;color-scheme:dark;overflow:auto;font:16px system-ui,sans-serif}
#login :focus-visible{outline:3px solid #4fb583;outline-offset:2px}#login input:focus{border-color:#4fb583}
#login .lwrap{display:flex;flex-wrap:wrap;min-height:100%}@media(min-width:860px){#login .hero{position:sticky!important;top:0;height:100vh;align-self:flex-start}}#login .hero{position:relative;flex:1 1 420px;min-height:clamp(340px,72vw,640px);overflow:hidden;color:#fff;display:flex;align-items:flex-end}
#login .cap{position:relative;padding:60px 32px 26px;background:linear-gradient(0deg,#0b3524f0 45%,#0b352400);width:100%;box-sizing:border-box}
#login .side{flex:1 1 420px;display:flex;flex-direction:column;justify-content:space-between;padding:28px 24px;box-sizing:border-box;min-height:420px}
#login .box{max-width:400px;width:100%;margin:auto;display:flex;flex-direction:column;gap:16px}#login form{display:flex;flex-direction:column;gap:14px}
#login label{font-weight:600}#login input{width:100%;box-sizing:border-box;padding:13px 14px;margin-top:6px;font:inherit;background:#16271e;color:#e8f3ea;border:2px solid #35503f;border-radius:12px}
#login .tabs{display:flex;gap:10px}#login .tab{flex:1;padding:12px;border-radius:12px;border:2px solid #4fb583;cursor:pointer;font:inherit;font-weight:700;background:#16271e;color:#4fb583}#login .tab[aria-pressed=true]{background:#4fb583;color:#06210f}
#login .go{padding:14px;border-radius:12px;border:0;background:#4fb583;color:#06210f;font:inherit;font-size:17px;font-weight:700;cursor:pointer}#login .go:disabled{opacity:.6}
#login .err{color:#ff8d75;margin:0;min-height:1.2em;font-weight:600}#login .err:empty{display:block}#login .info{background:#16271e;border:1px solid #2b4034;border-radius:12px;padding:12px 14px;margin:0}
#login footer{margin-top:28px;text-align:center;font-size:13px;color:#8da396;line-height:1.6}#login footer a{color:#4fb583}`;
document.head.appendChild(st);
let mode="in";
const dk=h=>h.replace(/#fff/g,"#16271e").replace(/#d3e0d3/g,"#2b4034").replace(/#4a5f52/g,"#a9bfb1");
function showLogin(msg=""){let el=document.getElementById("login");if(!el){el=document.createElement("div");el.id="login";document.body.appendChild(el)}
  if(INFO.first)mode="up";const up=mode==="up",V=window.APP_VERSION||"";
  el.innerHTML=`<div class="lwrap"><div class="hero">${LOGIN_HERO}<div class="cap"><div style="display:flex;align-items:center;gap:14px"><svg width="64" height="64" viewBox="0 0 128 128" aria-hidden="true" style="flex:none"><use href="#mpaLogo"/></svg><div style="font-size:34px;font-weight:800;line-height:1.1">Meal Prep Assistant</div></div><div style="font-size:17px;opacity:.92;margin-top:6px">Jedálniček, nákup a zásoby pre celú rodinu</div></div></div>
  <div class="side"><div style="display:flex;justify-content:flex-end;--bg:#0c1712;--card:#16271e;--fg:#e8f3ea;--ink:#e8f3ea;--line:#2b4034;--acc:#4fb583;--accfg:#06210f;--soft:#1f3328;--mut:#a9bfb1">${typeof langSel==="function"?langSel():""}</div><div class="box"><div><h1 style="margin:0;font-size:30px;color:#e8f3ea">${LOGIN_T[INFO.first?"first":up?"up":"in"][0]}</h1><p style="margin:6px 0 0;color:#a9bfb1;font-size:17px">${LOGIN_T[INFO.first?"first":up?"up":"in"][1]}</p></div>
  ${INFO.first?"":`<div style="display:flex;flex-direction:column;gap:8px"><button type="button" id="l-demo" style="padding:14px;border-radius:12px;border:2px dashed #4fb583;background:transparent;color:#4fb583;font:inherit;font-size:17px;font-weight:700;cursor:pointer">Vyskúšať ukážku bez registrácie</button><p style="margin:0;color:#a9bfb1;font-size:14px">Otvorí ukážkový profil s hotovým jedálničkom. Nič sa neukladá na server a účet netreba.</p></div>`}
  ${INFO.first?`<p class="info">Prvý účet bude správcom. Ďalší členovia rodiny sa pridajú s rodinným kódom.</p>`:INFO.registration?`<div class="tabs" role="group" aria-label="Prihlásenie"><button class="tab" type="button" data-lt="in" aria-pressed="${!up}">Prihlásiť sa</button><button class="tab" type="button" data-lt="up" aria-pressed="${up}">Nový účet</button></div>`:""}
  <form id="lf"><label>Meno<input id="l-name" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40" required></label>
  <label>Heslo${up?" (aspoň 5 znakov)":""}<input id="l-pass" type="password" autocomplete="${up?"new-password":"current-password"}" ${up?'minlength="5"':""} required></label>
  ${up&&!INFO.first?`<label>Rodinný kód<input id="l-code" autocomplete="off" required></label>`:""}
  <p class="err" id="l-err" role="alert">${ESC(msg)}</p><button class="go">${up?"Vytvoriť účet":"Prihlásiť sa"}</button></form>
  ${dk(INFO.first||!INFO.registration?"":loginHelp(up,up&&!INFO.first))}${dk(INFO.first?loginHelp(true,false):"")}</div>
  <footer>Meal Prep Assistant <b>${ESC(V)}</b>${window.APP_CODENAME?` „${ESC(window.APP_CODENAME)}“`:""} · by <span translate="no" style="font-weight:800;color:#e8f3ea;position:relative;margin-left:4px"><span style="position:relative">DuL<i style="position:absolute;left:-4px;top:0;width:5px;height:5px;border:solid #e2ad2c;border-width:1.5px 0 0 1.5px"></i><i style="position:absolute;right:-2px;bottom:-1px;width:5px;height:5px;border:solid #e2ad2c;border-width:0 1.5px 1.5px 0"></i></span>abs</span><br>© 2026 by Michal Dulovič · <a href="mailto:michal.dulovic@gmail.com">michal.dulovic@gmail.com</a><br>Všetky práva vyhradené</footer></div></div>`;
  el.querySelectorAll("[data-lt]").forEach(b=>b.onclick=()=>{mode=b.dataset.lt;showLogin()});
  el.querySelector("#l-demo")?.addEventListener("click",()=>{DEMO=true;ME={id:"demo",name:"Hosť (ukážka)",admin:false,ai:false,demo:true};el.remove();chip();open();
    let n=0;const t=setInterval(async()=>{n++;const w=document.getElementById("wiz");if((w&&!w.hidden&&window.startDemo)||n>60){clearInterval(t);try{await window.startDemo?.()}catch(e){window.render?.()}}},200)});
  const f=el.querySelector("#lf");if(!f)return;el.querySelector("#l-name").focus();
  f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector(".go");btn.disabled=true;
    try{const j=await call(up?"register":"login",{name:f.querySelector("#l-name").value,password:f.querySelector("#l-pass").value,code:f.querySelector("#l-code")?.value||""});
      ME=j.user;el.remove();chip();open()}
    catch(err){btn.disabled=false;el.querySelector("#l-err").textContent=err.message||"Nepodarilo sa."}}}
function showError(e){let el=document.getElementById("login");if(!el){el=document.createElement("div");el.id="login";document.body.appendChild(el)}
  el.innerHTML=`<div class="box"><h1>Stravovanie</h1><p class="card pad err" style="margin:0">${ESC(e.message)}</p><div><button class="btn" onclick="location.reload()">Skúsiť znova</button></div></div>`}
call("me",null).then(j=>{INFO=j;if(j.user){ME=j.user;chip();open()}else showLogin()}).catch(showError);

/* sign-out button, bottom left, only while signed in */
function chip(){if(!ME||document.getElementById("demo-chip"))return;const out=async()=>{try{await call("logout",{})}catch(err){}location.reload()};window.appLogout=out;
  const sy=document.createElement("style");sy.textContent="#demo-chip{position:fixed;left:12px;bottom:84px;z-index:30;background:var(--card);color:var(--fg);border:2px solid var(--acc);border-radius:999px;padding:5px 5px 5px 14px;font:13px system-ui;display:flex;gap:10px;align-items:center;box-shadow:0 2px 8px #0004}#demo-chip button{border:0;border-radius:999px;padding:9px 16px;cursor:pointer;background:var(--acc);color:var(--accfg);font:700 14px system-ui}@media (min-width:900px){#demo-chip{left:14px;bottom:14px}}";document.head.appendChild(sy);
  const c=document.createElement("div");c.id="demo-chip";c.innerHTML=`<span>${ESC(ME.name)}${ME.admin?" · správca":""}</span><button>Odhlásiť sa</button>`;c.querySelector("button").onclick=out;document.body.appendChild(c)}
/* account section shown at the bottom of "Moje profily" */
let USERS=null,loading=false,MSG="";
window.HOSTED={accountHtml(){if(!ME)return"";
  if(ME.admin&&!USERS&&!loading){loading=true;call("users",null).then(j=>{USERS=j.users;window.render?.()}).catch(()=>{loading=false})}
  return`<div class="card pad stack" style="margin-top:14px"><div><h3>Účet</h3><p class="muted" style="margin:4px 0 0">Prihlásený ako <b>${ESC(ME.name)}</b>${ME.admin?" · správca":""}</p></div>
  <form data-acct="pw" class="stack" style="gap:8px"><input type="password" id="a-old" placeholder="Súčasné heslo" autocomplete="current-password" aria-label="Súčasné heslo" required><input type="password" id="a-new" placeholder="Nové heslo, aspoň 5 znakov" autocomplete="new-password" aria-label="Nové heslo" minlength="5" required><div><button class="ghost">Zmeniť heslo</button></div></form>
  ${ME.admin&&USERS?`<div class="stack" style="gap:8px"><h3>Účty v rodine</h3><p class="muted" style="margin:0">Keď niekto zabudne heslo, nastavte mu nové a povedzte mu ho osobne.</p>${USERS.map(u=>`<form data-acct="reset" data-user="${ESC(u.id)}" class="row"><b style="flex:1 1 110px">${ESC(u.name)}${u.admin?" (správca)":""}</b>${u.id===ME.id?"":`<input type="password" placeholder="Nové heslo" aria-label="Nové heslo pre ${ESC(u.name)}" minlength="5" required autocomplete="new-password" style="flex:1 1 140px"><button class="ghost">Nastaviť</button>`}</form>`).join("")}</div>`:""}
  <p class="muted" role="status" style="margin:0">${ESC(MSG)}</p><div><button class="ghost" data-acct-out="1">Odhlásiť sa</button></div></div>`}};
document.addEventListener("submit",async e=>{const f=e.target,k=f.dataset.acct;if(!k)return;e.preventDefault();
  try{if(k==="pw"){await call("password",{old:f.querySelector("#a-old").value,new:f.querySelector("#a-new").value});MSG="Heslo je zmenené."}
    if(k==="reset"){await call("reset",{user:f.dataset.user,password:f.querySelector("input").value});MSG="Nové heslo je nastavené."}}
  catch(err){MSG=err.message||"Nepodarilo sa."}window.render?.()});
document.addEventListener("click",async e=>{if(!e.target.closest("[data-acct-out]"))return;try{await call("logout",{})}catch(err){}location.reload()});
})();
