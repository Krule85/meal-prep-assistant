/* TESTOVACIA ukážka prihlásenia pre Claude artifact. Nie je to skutočná ochrana: všetko beží v prehliadači. Skutočné prihlásenie je vo verzii pre Websupport (web/). */
(()=>{
const K="demo_users",S="demo_sess",$=s=>document.querySelector(s);
const ESC=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let mem={};const st={get:k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}};
const ses={get:()=>{try{return sessionStorage.getItem(S)}catch(e){return mem[S]??null}},set:v=>{try{v?sessionStorage.setItem(S,v):sessionStorage.removeItem(S)}catch(e){mem[S]=v}}};
const hash=async p=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("demo:"+p)))].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){return"x"+btoa(unescape(encodeURIComponent(p)))}};
const users=()=>{try{return JSON.parse(st.get(K))||{}}catch(e){return{}}};
const save=u=>st.set(K,JSON.stringify(u));
async function seed(){const u=users();if(!u.admin){u.admin={name:"admin",hash:await hash("admin"),admin:true,created:Date.now()};save(u)}}
let mode="in";const VER=(window.APP_VERSION||"v0.6.0-pre-alpha");
function chip(me){let c=$("#demo-chip");if(!me){c&&c.remove();window.appLogout=null;return}
  const out=()=>{ses.set(null);chip(null);show();window.render?.()};window.appLogout=out;
  if(!c){c=document.createElement("div");c.id="demo-chip";document.body.appendChild(c);const sy=document.createElement("style");sy.textContent="#demo-chip{position:fixed;left:12px;bottom:84px;z-index:30;background:var(--card);color:var(--fg);border:2px solid var(--acc);border-radius:999px;padding:5px 5px 5px 14px;font:13px system-ui;display:flex;gap:10px;align-items:center;box-shadow:0 2px 8px #0004}#demo-chip button{border:0;border-radius:999px;padding:9px 16px;cursor:pointer;background:var(--acc);color:var(--accfg);font:700 14px system-ui}@media (min-width:900px){#demo-chip{left:14px;bottom:14px}}";document.head.appendChild(sy)}
  c.innerHTML=`<span>${ESC(me.name)}${me.admin?" · správca":""}</span><button>Odhlásiť sa</button>`;
  c.querySelector("button").onclick=out}
function show(msg=""){let el=$("#demo-login");if(!el){el=document.createElement("div");el.id="demo-login";document.body.appendChild(el)}
  el.style.cssText="position:fixed;inset:0;z-index:40;background:#0c1712;color:#e8f3ea;color-scheme:dark;overflow:auto;font:16px system-ui,sans-serif";
  const up=mode==="up",F=(a)=>`style="${a}"`,
  tab=(m,l)=>`<button type="button" data-m="${m}" style="flex:1;padding:12px;border-radius:12px;border:2px solid #4fb583;cursor:pointer;font:inherit;font-weight:700;${(m==="up")===up?"background:#4fb583;color:#06210f":"background:#16271e;color:#4fb583"}">${l}</button>`,
  IN='style="width:100%;box-sizing:border-box;padding:13px 14px;margin-top:6px;font:inherit;background:#16271e;color:#e8f3ea;border:2px solid #35503f;border-radius:12px"';
  el.innerHTML=`<style>@media(min-width:860px){#demo-login .lhero{position:sticky!important;top:0;height:100vh;align-self:flex-start}}#demo-login :focus-visible{outline:3px solid #4fb583;outline-offset:2px}#demo-login input:focus{border-color:#4fb583}</style>
  <div style="display:flex;flex-wrap:wrap;min-height:100%">
  <div class="lhero" style="position:relative;flex:1 1 420px;min-height:clamp(340px,72vw,640px);overflow:hidden;color:#fff;display:flex;align-items:flex-end">${LOGIN_HERO}<div style="position:relative;padding:60px 32px 26px;background:linear-gradient(0deg,#0b3524f0 45%,#0b352400);width:100%;box-sizing:border-box"><div style="display:flex;align-items:center;gap:14px"><svg width="64" height="64" viewBox="0 0 128 128" aria-hidden="true" style="flex:none"><use href="#mpaLogo"/></svg><div style="font-size:34px;font-weight:800;line-height:1.1">Meal Prep Assistant</div></div><div style="font-size:17px;opacity:.92;margin-top:6px">Jedálniček, nákup a zásoby pre celú rodinu</div></div></div>
  <div style="flex:1 1 420px;display:flex;flex-direction:column;justify-content:space-between;padding:28px 24px;box-sizing:border-box;min-height:420px">
   <div style="display:flex;justify-content:flex-end;--bg:#0c1712;--card:#16271e;--fg:#e8f3ea;--ink:#e8f3ea;--line:#2b4034;--acc:#4fb583;--accfg:#06210f;--soft:#1f3328;--mut:#a9bfb1">${typeof langSel==="function"?langSel():""}</div>
   <div style="max-width:400px;width:100%;margin:auto;display:flex;flex-direction:column;gap:16px">
    <div><h1 style="margin:0;font-size:30px;color:#e8f3ea">${LOGIN_T[up?"up":"in"][0]}</h1><p style="margin:6px 0 0;color:#a9bfb1;font-size:17px">${LOGIN_T[up?"up":"in"][1]}</p></div>
    <div style="background:#3a3117;color:#f2d98a;border:1px solid #6b5a1e;border-radius:10px;padding:10px 12px;font-size:13px"><b>TESTOVACIA UKÁŽKA.</b> Nie je to skutočná ochrana, účty sú len v tomto prehliadači. Správca: meno <b>admin</b>, heslo <b>admin</b>.</div>
    <button type="button" id="d-demo" style="padding:14px;border-radius:12px;border:2px dashed #4fb583;background:transparent;color:#4fb583;font:inherit;font-size:17px;font-weight:700;cursor:pointer">Vyskúšať ukážku bez registrácie</button><p style="margin:-8px 0 0;color:#a9bfb1;font-size:14px">Otvorí ukážkový profil s hotovým jedálničkom. Nič sa nezakladá, účet netreba.</p>
    <div style="display:flex;gap:10px">${tab("in","Prihlásiť sa")}${tab("up","Nový účet")}</div>
    <form id="df" style="display:flex;flex-direction:column;gap:14px">
     <label style="font-weight:600">Meno<input id="d-n" maxlength="40" required autocomplete="username" ${IN}></label>
     <label style="font-weight:600">Heslo${up?" (aspoň 5 znakov)":""}<input id="d-p" type="password" minlength="${up?5:1}" required autocomplete="${up?"new-password":"current-password"}" ${IN}></label>
     <p id="d-e" role="alert" style="color:#ff8d75;margin:0;min-height:1.2em;font-weight:600">${ESC(msg)}</p>
     <button style="padding:14px;border-radius:12px;border:0;background:#4fb583;color:#06210f;font:inherit;font-size:17px;font-weight:700;cursor:pointer">${up?"Vytvoriť účet":"Prihlásiť sa"}</button></form>${loginHelp(up,false).replace(/#fff/g,"#16271e").replace(/#d3e0d3/g,"#2b4034").replace(/#4a5f52/g,"#a9bfb1")}</div>
   <footer style="margin-top:28px;text-align:center;font-size:13px;color:#8da396;line-height:1.6">Meal Prep Assistant <b>${VER}</b>${window.APP_CODENAME?` „${window.APP_CODENAME}“`:""} · by <span translate="no" style="font-weight:800;color:#e8f3ea;position:relative;margin-left:4px"><span style="position:relative">DuL<i style="position:absolute;left:-4px;top:0;width:5px;height:5px;border:solid #e2ad2c;border-width:1.5px 0 0 1.5px"></i><i style="position:absolute;right:-2px;bottom:-1px;width:5px;height:5px;border:solid #e2ad2c;border-width:0 1.5px 1.5px 0"></i></span>abs</span><br>© 2026 by Michal Dulovič · <a href="mailto:michal.dulovic@gmail.com" style="color:#4fb583">michal.dulovic@gmail.com</a><br>Všetky práva vyhradené</footer></div></div>`;
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;show()});
  $("#d-n").focus();
  $("#d-demo").onclick=async()=>{const u=users();if(!u.host){u.host={name:"Hosť (ukážka)",hash:await hash("host-"+Math.random()),admin:false,created:Date.now()};save(u)}ses.set("host");el.remove();chip(u.host);try{await window.startDemo?.()}catch(e){window.render?.()}};
  $("#df").onsubmit=async e=>{e.preventDefault();const n=$("#d-n").value.trim(),p=$("#d-p").value,k=n.toLowerCase(),u=users();
    if(up){if(n.length<2)return show("Meno musí mať aspoň 2 znaky.");if(p.length<5)return show("Heslo musí mať aspoň 5 znakov.");if(u[k])return show("Toto meno už niekto používa.");
      u[k]={name:n,hash:await hash(p),admin:false,created:Date.now()};save(u)}
    else if(!u[k]||u[k].hash!==await hash(p))return show("Nesprávne meno alebo heslo.");
    ses.set(k);el.remove();chip(u[k]);window.render?.()}}
/* admin view in the demo: accounts live in this browser, profiles belong to the one Claude account that owns the artifact */
const cur=()=>{const k=ses.get(),u=users();return k&&u[k]?{key:k,...u[k]}:null};
window.ADMIN={demo:true,enabled:()=>!!cur()?.admin,me:()=>cur()?.key,asId:()=>"",
  overview:async()=>{const u=users(),me=cur()?.key;return{me,users:Object.entries(u).map(([k,x])=>({id:k,name:x.name,admin:!!x.admin,created:x.created||0,
    profiles:k===me&&typeof PR!=="undefined"?Object.entries(PR.list||{}).map(([id,p])=>({id,name:p.name,sum:p.sum,created:p.created||0,bytes:0})):[]}))}},
  setPassword:async(k,pw)=>{if(pw.length<5)throw{message:"Heslo musí mať aspoň 5 znakov."};const u=users();if(u[k]){u[k].hash=await hash(pw);save(u)}},
  setAdmin:async(k,v)=>{const u=users();if(u[k]&&k!=="admin"){u[k].admin=v;save(u)}},
  delUser:async k=>{if(k==="admin"||k===cur()?.key)throw{message:"Tento účet zmazať nemôžete."};const u=users();delete u[k];save(u)},
  delProfile:async(k,p)=>{if(typeof deleteProfile==="function")await deleteProfile(p)},
  export:async k=>({user:k,profiles:typeof PR!=="undefined"&&k===cur()?.key?PR.list:{}}),openAs:()=>{},back:()=>{}};
seed().then(()=>{const u=users(),s=ses.get();if(s&&u[s])chip(u[s]);else show()});
})();
