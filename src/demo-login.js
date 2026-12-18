/* TESTOVACIA ukážka prihlásenia pre Claude artifact. Nie je to skutočná ochrana: všetko beží v prehliadači. Skutočné prihlásenie je vo verzii pre Websupport (web/). */
(()=>{
const K="demo_users",S="demo_sess",$=s=>document.querySelector(s);
const ESC=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let mem={};const st={get:k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}};
const ses={get:()=>{try{return sessionStorage.getItem(S)}catch(e){return mem[S]??null}},set:v=>{try{v?sessionStorage.setItem(S,v):sessionStorage.removeItem(S)}catch(e){mem[S]=v}}};
const hash=async p=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("demo:"+p)))].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){return"x"+btoa(unescape(encodeURIComponent(p)))}};
const users=()=>{try{return JSON.parse(st.get(K))||{}}catch(e){return{}}};
const save=u=>st.set(K,JSON.stringify(u));
async function seed(){const u=users();if(!u.admin){u.admin={name:"admin",hash:await hash("admin"),admin:true};save(u)}}
let mode="in";const VER=(window.APP_VERSION||"v0.1.0-pre-alpha");
function chip(me){let c=$("#demo-chip");if(!me){c&&c.remove();return}
  if(!c){c=document.createElement("div");c.id="demo-chip";c.style.cssText="position:fixed;left:8px;bottom:8px;z-index:30;background:#fff;color:#14291f;border:1px solid #d3e0d3;border-radius:999px;padding:4px 6px 4px 12px;font:12px system-ui;display:flex;gap:8px;align-items:center;box-shadow:0 1px 4px #0003";document.body.appendChild(c)}
  c.innerHTML=`<span>Test: ${ESC(me.name)}${me.admin?" · správca":""}</span><button style="border:0;border-radius:999px;padding:4px 10px;cursor:pointer">Odhlásiť</button>`;
  c.querySelector("button").onclick=()=>{ses.set(null);chip(null);show()}}
const HERO=`<svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true"><defs><linearGradient id="dlg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8f62"/><stop offset="1" stop-color="#14543a"/></linearGradient></defs>
<rect width="600" height="520" fill="url(#dlg)"/><circle cx="520" cy="60" r="150" fill="#fff" fill-opacity=".06"/><circle cx="60" cy="470" r="170" fill="#fff" fill-opacity=".06"/>
<g fill="#8fd49a" fill-opacity=".55"><path d="M60 90q40-50 80 0q-40 50-80 0z"/><path d="M470 440q40-50 80 0q-40 50-80 0z" transform="rotate(30 510 440)"/><path d="M500 170q30-35 60 0q-30 35-60 0z" transform="rotate(-25 530 170)"/><path d="M30 300q30-35 60 0q-30 35-60 0z" transform="rotate(20 60 300)"/></g>
<ellipse cx="305" cy="318" rx="205" ry="30" fill="#000" fill-opacity=".18"/>
<circle cx="300" cy="260" r="200" fill="#f6f3ea"/><circle cx="300" cy="260" r="158" fill="#fff" stroke="#d8d3c4" stroke-width="10"/>
<g><path d="M222 190c-32 18-40 76-8 112c26 28 66 12 72-30c6-44-14-98-64-82z" fill="#6f9d2f"/><path d="M226 208c-20 14-24 62-4 88c16 18 42 8 46-22c4-34-10-76-42-66z" fill="#cfe58a"/><circle cx="236" cy="262" r="22" fill="#8a5a2b"/><circle cx="230" cy="256" r="6" fill="#fff" fill-opacity=".35"/></g>
<g><circle cx="372" cy="214" r="54" fill="#e5483a"/><ellipse cx="354" cy="194" rx="14" ry="9" fill="#fff" fill-opacity=".35" transform="rotate(-30 354 194)"/><path d="M372 164l-14 12 14-4 14 4z" fill="#3b8f3a"/><path d="M372 160v-12" stroke="#3b8f3a" stroke-width="6" stroke-linecap="round"/></g>
<g><path d="M330 318c-40-4-60-34-30-52c26-16 70-8 82 16c12 28-18 40-52 36z" fill="#fff" stroke="#e6e2d6" stroke-width="3"/><circle cx="346" cy="294" r="26" fill="#f5b81c"/><circle cx="338" cy="286" r="8" fill="#fff" fill-opacity=".5"/></g>
<g><rect x="244" y="322" width="16" height="34" rx="6" fill="#9bc15a"/><circle cx="226" cy="322" r="22" fill="#3f9b4a"/><circle cx="252" cy="306" r="24" fill="#47a653"/><circle cx="276" cy="324" r="22" fill="#3f9b4a"/><circle cx="252" cy="330" r="20" fill="#4fb05a"/></g>
<g fill="#f08a1c"><circle cx="410" cy="300" r="16"/><circle cx="436" cy="274" r="13"/></g><g fill="#fbb15a"><circle cx="410" cy="300" r="7"/><circle cx="436" cy="274" r="5"/></g>
<g fill="#fff"><path d="M82 330v-120M62 210v54c0 18 8 26 20 26s20-8 20-26v-54M72 210v50M92 210v50" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/><rect x="520" y="200" width="22" height="150" rx="11"/><path d="M531 200c-30 0-34 60 0 70z" /></g></svg>`;
function show(msg=""){let el=$("#demo-login");if(!el){el=document.createElement("div");el.id="demo-login";document.body.appendChild(el)}
  el.style.cssText="position:fixed;inset:0;z-index:40;background:#eef3ea;color:#14291f;color-scheme:light;overflow:auto;font:16px system-ui,sans-serif";
  const up=mode==="up",F=(a)=>`style="${a}"`,
  tab=(m,l)=>`<button type="button" data-m="${m}" style="flex:1;padding:12px;border-radius:12px;border:2px solid #1d6847;cursor:pointer;font:inherit;font-weight:700;${(m==="up")===up?"background:#1d6847;color:#fff":"background:#fff;color:#1d6847"}">${l}</button>`,
  IN='style="width:100%;box-sizing:border-box;padding:13px 14px;margin-top:6px;font:inherit;background:#fff;color:#14291f;border:2px solid #b9c9b9;border-radius:12px"';
  el.innerHTML=`<style>#demo-login :focus-visible{outline:3px solid #1d6847;outline-offset:2px}#demo-login input:focus{border-color:#1d6847}</style>
  <div style="display:flex;flex-wrap:wrap;min-height:100%">
  <div style="position:relative;flex:1 1 420px;min-height:340px;overflow:hidden;color:#fff;display:flex;align-items:flex-end">${HERO}<div style="position:relative;padding:60px 32px 26px;background:linear-gradient(0deg,#0b3524f0 45%,#0b352400);width:100%;box-sizing:border-box"><div style="font-size:34px;font-weight:800;line-height:1.1">Meal Prep Assistant</div><div style="font-size:17px;opacity:.92;margin-top:6px">Jedálniček, nákup a zásoby pre celú rodinu</div></div></div>
  <div style="flex:1 1 420px;display:flex;flex-direction:column;justify-content:space-between;padding:28px 24px;box-sizing:border-box;min-height:420px">
   <div style="max-width:400px;width:100%;margin:auto;display:flex;flex-direction:column;gap:16px">
    <div><h1 style="margin:0;font-size:30px;color:#14291f">${up?"Vytvorte si účet":"Vitajte späť"}</h1><p style="margin:6px 0 0;color:#4a5f52">${up?"Pár sekúnd a môžete plánovať.":"Prihláste sa a pokračujte v plánovaní jedál."}</p></div>
    <div style="background:#fff3cd;color:#664d03;border:1px solid #ffda6a;border-radius:10px;padding:10px 12px;font-size:13px"><b>TESTOVACIA UKÁŽKA.</b> Nie je to skutočná ochrana, účty sú len v tomto prehliadači. Správca: meno <b>admin</b>, heslo <b>admin</b>.</div>
    <div style="display:flex;gap:10px">${tab("in","Prihlásiť sa")}${tab("up","Nový účet")}</div>
    <form id="df" style="display:flex;flex-direction:column;gap:14px">
     <label style="font-weight:600">Meno<input id="d-n" maxlength="40" required autocomplete="username" ${IN}></label>
     <label style="font-weight:600">Heslo${up?" (aspoň 5 znakov)":""}<input id="d-p" type="password" minlength="${up?5:1}" required autocomplete="${up?"new-password":"current-password"}" ${IN}></label>
     <p id="d-e" role="alert" style="color:#b3261e;margin:0;min-height:1.2em;font-weight:600">${ESC(msg)}</p>
     <button style="padding:14px;border-radius:12px;border:0;background:#1d6847;color:#fff;font:inherit;font-size:17px;font-weight:700;cursor:pointer">${up?"Vytvoriť účet":"Prihlásiť sa"}</button></form></div>
   <footer style="margin-top:28px;text-align:center;font-size:13px;color:#5a6f62;line-height:1.6">Meal Prep Assistant <b>${VER}</b><br>© 2026 by Michal Dulovič · <a href="mailto:michal.dulovic@gmail.com" style="color:#1d6847">michal.dulovic@gmail.com</a><br>Všetky práva vyhradené</footer></div></div>`;
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;show()});
  $("#d-n").focus();
  $("#df").onsubmit=async e=>{e.preventDefault();const n=$("#d-n").value.trim(),p=$("#d-p").value,k=n.toLowerCase(),u=users();
    if(up){if(n.length<2)return show("Meno musí mať aspoň 2 znaky.");if(p.length<5)return show("Heslo musí mať aspoň 5 znakov.");if(u[k])return show("Toto meno už niekto používa.");
      u[k]={name:n,hash:await hash(p),admin:false};save(u)}
    else if(!u[k]||u[k].hash!==await hash(p))return show("Nesprávne meno alebo heslo.");
    ses.set(k);el.remove();chip(u[k])}}
seed().then(()=>{const u=users(),s=ses.get();if(s&&u[s])chip(u[s]);else show()});
})();
