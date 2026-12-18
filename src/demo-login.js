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
let mode="in";
function chip(me){let c=$("#demo-chip");if(!me){c&&c.remove();return}
  if(!c){c=document.createElement("div");c.id="demo-chip";c.style.cssText="position:fixed;left:8px;bottom:8px;z-index:30;background:#fff;color:#14291f;border:1px solid #d3e0d3;border-radius:999px;padding:4px 6px 4px 12px;font:12px system-ui;display:flex;gap:8px;align-items:center;box-shadow:0 1px 4px #0003";document.body.appendChild(c)}
  c.innerHTML=`<span>Test: ${ESC(me.name)}${me.admin?" · správca":""}</span><button style="border:0;border-radius:999px;padding:4px 10px;cursor:pointer">Odhlásiť</button>`;
  c.querySelector("button").onclick=()=>{ses.set(null);chip(null);show()}}
function show(msg=""){let el=$("#demo-login");if(!el){el=document.createElement("div");el.id="demo-login";document.body.appendChild(el)}
  el.style.cssText="position:fixed;inset:0;z-index:40;background:#eef3ea;color:#14291f;color-scheme:light;overflow:auto;padding:40px 16px;font:16px system-ui,sans-serif";
  const up=mode==="up";
  el.innerHTML=`<style>#demo-login :focus-visible{outline:3px solid #1d6847;outline-offset:2px}</style><div style="max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px">
  <h1 style="margin:0;color:#14291f">Meal Prep Assistant</h1>
  <div style="background:#fff3cd;color:#664d03;border:1px solid #ffda6a;border-radius:10px;padding:10px 12px;font-size:13px"><b>TESTOVACIA UKÁŽKA.</b> Takto bude vyzerať prihlásenie na Websupporte. Tu nie je skutočná ochrana, účty sú len v tomto prehliadači. Správca: meno <b>admin</b>, heslo <b>admin</b>.</div>
  <div style="display:flex;gap:8px"><button type="button" data-m="in" style="flex:1;padding:8px;border-radius:999px;border:1px solid #1d6847;cursor:pointer;font:inherit;${up?"background:#fff;color:#1d6847":"background:#1d6847;color:#fff;font-weight:700"}">Prihlásiť sa</button><button type="button" data-m="up" style="flex:1;padding:8px;border-radius:999px;border:1px solid #1d6847;cursor:pointer;font:inherit;${up?"background:#1d6847;color:#fff;font-weight:700":"background:#fff;color:#1d6847"}">Nový účet</button></div>
  <form id="df" style="display:flex;flex-direction:column;gap:10px;background:#fff;color:#14291f;border:1px solid #d3e0d3;border-radius:12px;padding:16px">
  <label>Meno<input id="d-n" maxlength="40" required style="width:100%;box-sizing:border-box;padding:10px;margin-top:4px;font:inherit;background:#fff;color:#14291f;border:1px solid #b9c9b9;border-radius:8px"></label>
  <label>Heslo${up?" (aspoň 5 znakov)":""}<input id="d-p" type="password" minlength="${up?5:1}" required style="width:100%;box-sizing:border-box;padding:10px;margin-top:4px;font:inherit;background:#fff;color:#14291f;border:1px solid #b9c9b9;border-radius:8px"></label>
  <p id="d-e" style="color:#b3261e;margin:0;min-height:1em">${ESC(msg)}</p><button style="padding:10px;border-radius:999px;border:0;background:#1d6847;color:#fff;font:inherit;font-weight:700;cursor:pointer">${up?"Vytvoriť účet":"Prihlásiť sa"}</button></form></div>`;
  el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mode=b.dataset.m;show()});
  $("#d-n").focus();
  $("#df").onsubmit=async e=>{e.preventDefault();const n=$("#d-n").value.trim(),p=$("#d-p").value,k=n.toLowerCase(),u=users();
    if(up){if(n.length<2)return show("Meno musí mať aspoň 2 znaky.");if(p.length<5)return show("Heslo musí mať aspoň 5 znakov.");if(u[k])return show("Toto meno už niekto používa.");
      u[k]={name:n,hash:await hash(p),admin:false};save(u)}
    else if(!u[k]||u[k].hash!==await hash(p))return show("Nesprávne meno alebo heslo.");
    ses.set(k);el.remove();chip(u[k])}}
seed().then(()=>{const u=users(),s=ses.get();if(s&&u[s])chip(u[s]);else show()});
})();
