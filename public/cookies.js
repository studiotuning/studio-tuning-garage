/* Studio Tuning Garage: consentimento de cookies (LGPD) e carregamento das ferramentas de tráfego.
   Para ativar, preencha os IDs abaixo. Com todos vazios, nenhum rastreador carrega e o banner não aparece. */
(function(){
"use strict";
var IDS={
  ga4:"G-J4RQRCNTRX",    /* Google Analytics 4, ex.: G-XXXXXXXXXX */
  ads:"AW-18629727692",    /* Google Ads, ex.: AW-XXXXXXXXXX */
  meta:"1675706254254379"    /* Meta Pixel (Instagram/Facebook Ads), ex.: 1234567890123456 */
};
var KEY="st-cookies",VER=1,POLICY="/politica-de-cookies/";
var hasAnalytics=!!IDS.ga4,hasMarketing=!!(IDS.ads||IDS.meta);

function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||"null");return v&&v.v===VER?v:null}catch(e){return null}}
function save(a,m){var v={v:VER,analytics:!!a,marketing:!!m,ts:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}return v}

/* ---- carregamento das ferramentas, só depois do aceite ---- */
var loaded={ga:false,ads:false,meta:false};
function script(src){var s=document.createElement("script");s.async=true;s.src=src;document.head.appendChild(s)}
function gtagBoot(id){
  if(!window.gtag){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());script("https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(id))}
}
function apply(c){
  if(!c)return;
  if(c.analytics&&IDS.ga4&&!loaded.ga){gtagBoot(IDS.ga4);window.gtag("config",IDS.ga4);loaded.ga=true}
  if(c.marketing&&IDS.ads&&!loaded.ads){gtagBoot(IDS.ads);window.gtag("config",IDS.ads);loaded.ads=true}
  if(c.marketing&&IDS.meta&&!loaded.meta){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init",IDS.meta);window.fbq("track","PageView");loaded.meta=true}
}
function wipe(){ /* apaga cookies conhecidos quando o consentimento é retirado */
  var names=document.cookie.split(";").map(function(x){return x.split("=")[0].trim()}).filter(function(n){return /^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(n)});
  var host=location.hostname,parts=host.split("."),doms=[host,"."+host];if(parts.length>2)doms.push("."+parts.slice(-3).join("."),"."+parts.slice(-2).join("."));
  names.forEach(function(n){doms.forEach(function(d){document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain="+d});document.cookie=n+"=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"})}

/* ---- interface ---- */
var css='#stc{position:fixed;z-index:2147483000;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(440px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;padding:20px;border-radius:6px;background:#12141c;color:#f5f4f0;border:1px solid #2a2f40;box-shadow:0 20px 60px rgba(0,0,0,.55);font:400 15px/1.5 Barlow,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased}'+
'#stc *{box-sizing:border-box}#stc h2{margin:0 0 8px;font:400 22px/1.1 Anton,Impact,"Arial Narrow",sans-serif;letter-spacing:.03em;text-transform:uppercase}'+
'#stc p{margin:0 0 14px;color:#c9cad3}#stc a{color:#fff;text-decoration:underline;text-underline-offset:3px}'+
'#stc .r{display:flex;flex-wrap:wrap;gap:10px}#stc button{font:600 15px/1 Barlow,"Helvetica Neue",Arial,sans-serif;cursor:pointer;border-radius:3px;padding:13px 18px;border:2px solid transparent}'+
'#stc .ok{background:#e5262f;color:#fff}#stc .ok:hover{background:#ff3e47}#stc .no{background:transparent;color:#f5f4f0;border-color:rgba(255,255,255,.35)}#stc .no:hover{background:rgba(255,255,255,.1)}'+
'#stc .ln{background:none;color:#c9cad3;text-decoration:underline;text-underline-offset:3px;padding:13px 6px}#stc button:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'#stc .opt{display:flex;gap:14px;justify-content:space-between;align-items:flex-start;padding:12px 0;border-top:1px solid #2a2f40}#stc .opt b{display:block;font-weight:600}#stc .opt span{color:#a3a6b3;font-size:14px}'+
'#stc input[type=checkbox]{width:22px;height:22px;flex:none;margin-top:2px;accent-color:#e5262f}';
var box=null;
function close(){if(box){box.remove();box=null}}
function decide(a,m){var prev=read();var c=save(a,m);close();
  if(prev&&((prev.analytics&&!a)||(prev.marketing&&!m))){wipe();location.reload();return}
  apply(c)}
function open(panel){
  close();var c=read()||{analytics:false,marketing:false};
  var st=document.getElementById("stc-css");if(!st){st=document.createElement("style");st.id="stc-css";st.textContent=css;document.head.appendChild(st)}
  box=document.createElement("div");box.id="stc";box.setAttribute("role","dialog");box.setAttribute("aria-label","Preferências de cookies");
  var h='<h2>Cookies</h2><p>Usamos cookies para entender como o site é usado e medir anúncios. Os necessários ficam sempre ativos; os demais só depois do seu aceite. Saiba mais na <a href="'+POLICY+'">política de cookies</a>.</p>';
  if(panel){
    h+='<div class="opt"><div><b>Necessários</b><span>Guardam a sua escolha de cookies. Sempre ativos.</span></div><input type="checkbox" checked disabled aria-label="Necessários, sempre ativos"></div>';
    if(hasAnalytics)h+='<div class="opt"><div><b>Estatísticas</b><span>Google Analytics: quantas pessoas visitam e de onde vêm.</span></div><input type="checkbox" id="stc-a" aria-label="Estatísticas"'+(c.analytics?' checked':'')+'></div>';
    if(hasMarketing)h+='<div class="opt"><div><b>Marketing</b><span>Google Ads e Meta: medir e melhorar anúncios.</span></div><input type="checkbox" id="stc-m" aria-label="Marketing"'+(c.marketing?' checked':'')+'></div>';
    h+='<div class="r" style="margin-top:14px"><button class="ok" id="stc-save" type="button">Salvar escolha</button><button class="no" id="stc-rej" type="button">Recusar todos</button></div>';
  }else{
    h+='<div class="r"><button class="ok" id="stc-acc" type="button">Aceitar todos</button><button class="no" id="stc-rej" type="button">Recusar</button><button class="ln" id="stc-cus" type="button">Personalizar</button></div>';
  }
  box.innerHTML=h;document.body.appendChild(box);
  var g=function(i){return document.getElementById(i)};
  if(g("stc-acc"))g("stc-acc").onclick=function(){decide(hasAnalytics,hasMarketing)};
  if(g("stc-rej"))g("stc-rej").onclick=function(){decide(false,false)};
  if(g("stc-cus"))g("stc-cus").onclick=function(){open(true)};
  if(g("stc-save"))g("stc-save").onclick=function(){decide(g("stc-a")?g("stc-a").checked:false,g("stc-m")?g("stc-m").checked:false)};
  var f=box.querySelector("button");if(panel&&f){try{f.focus({preventScroll:true})}catch(e){}}
}
window.stCookies={open:function(){open(!!(hasAnalytics||hasMarketing)&&!!read())},ready:hasAnalytics||hasMarketing};

function start(){
  document.querySelectorAll("[data-cookies-open]").forEach(function(a){if(!(hasAnalytics||hasMarketing)){a.hidden=true;return}a.addEventListener("click",function(e){e.preventDefault();open(true)})});
  if(!(hasAnalytics||hasMarketing))return;
  var c=read();if(c)apply(c);else open(false);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
