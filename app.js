/* Årslabyrinten – logikken. Innholdet ligger i data.js, lagene i status.json. */
{
const COL=["#e4572e","#1b998b","#8e44ad","#d4a017","#2e86de","#c0392b","#16a085","#7f8c8d"];
const TOTAL=Z.reduce((s,z)=>s+z.r.length,0);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const okUrl=u=>typeof u==="string"&&/^https:\/\//.test(u);

let LAG=[1,2,3,4,5].map(n=>({navn:"Skiftlag "+n,porter:[]}));
let team=0,hall=0,dk=[],di=0,teach=false,pw="";

// Eldre lagstatus brukte bokstavene F A G B R E V. De oversettes til portnummer.
const GAMMEL={F:"1",A:"2",G:"3",B:"4",R:"5",E:"6",V:"7"};
const fraGammel=l=>l.map(x=>GAMMEL[x]||x).filter(x=>Z.some(z=>z.id===x));
const pos=t=>{const i=Z.findIndex(z=>!t.porter.includes(z.id));return i<0?Z.length:i};

function drawMap(){
  const s=$("map"),f=$("fig"),narrow=f.clientWidth<620;
  f.classList.toggle("tall",narrow);
  const W=s.clientWidth,H=s.clientHeight,n=Z.length+1,pts=[];
  if(!narrow){const cols=4,mx=W*.11,my=H*.25,dx=(W-2*mx)/(cols-1),dy=H-2*my;
    for(let i=0;i<n;i++){const row=Math.floor(i/cols),c=i%cols,col=row%2?cols-1-c:c;pts.push([mx+col*dx,my+row*dy])}}
  else{const my=60,dy=(H-2*my)/(n-1);for(let i=0;i<n;i++)pts.push([W*(i%2?.62:.38),my+i*dy])}
  const d="M"+pts.map(p=>p.join(" ")).join(" L");
  const hw=narrow?Math.min(170,W*.46):Math.min(196,W*.2),hh=narrow?62:74;
  let o=`<path d="${d}" fill="none" stroke="var(--line)" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--cob)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  YFF.forEach(y=>{const a=pts[y.after],b=pts[y.after+1];if(!a||!b)return;const mxp=(a[0]+b[0])/2,myp=(a[1]+b[1])/2,same=a[1]===b[1];
    const cx=narrow?mxp+(W*.5>mxp?-W*.3:W*.3):mxp+(same?0:hw*.9),cy=narrow?myp:myp+(same?-hh*.9:0);
    o+=`<line x1="${mxp}" y1="${myp}" x2="${cx}" y2="${cy}" stroke="var(--yff)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${cx}" cy="${cy}" r="26" fill="var(--zone)" stroke="var(--yff)" stroke-width="2" stroke-dasharray="5 4"/><text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--yff)">${esc(y.t)}</text><text x="${cx}" y="${cy+13}" text-anchor="middle" font-size="11" fill="var(--soft)">${esc(y.w)}</text>`});
  Z.forEach((z,i)=>{const [x,y]=pts[i],sel=i===hall;
    o+=`<g class="hall" tabindex="0" role="button" data-h="${i}" aria-label="${esc(z.n)}"><rect x="${x-hw/2}" y="${y-hh/2}" width="${hw}" height="${hh}" rx="10" fill="var(--bg)" stroke="${sel?"var(--cob)":"var(--line)"}" stroke-width="${sel?3:1.5}"/><rect x="${x-hw/2+10}" y="${y-14}" width="26" height="30" rx="5" fill="var(--key)"/><text x="${x-hw/2+23}" y="${y+7}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--keyink)" style="stroke:none">${esc(z.k)}</text><text x="${x-hw/2+46}" y="${y-2}" font-size="14" font-weight="600" fill="var(--ink)">${esc(z.n)}</text><text x="${x-hw/2+46}" y="${y+16}" font-size="12" fill="var(--soft)">${esc(z.w.replace(/^Sone \d · /,""))}</text></g>`});
  const [ex,ey]=pts[n-1];
  o+=`<rect x="${ex-hw/2}" y="${ey-hh/2}" width="${hw}" height="${hh}" rx="10" fill="var(--key)"/><text x="${ex}" y="${ey-4}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--keyink)" style="stroke:none">Eksamensporten</text><text x="${ex}" y="${ey+16}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--keyink)" style="stroke:none" letter-spacing="2">EKSAMEN</text>`;
  LAG.forEach((t,i)=>{const p=pts[pos(t)],k=LAG.filter((u,j)=>j<i&&pos(u)===pos(t)).length,tx=p[0]-hw/2+14+k*24,ty=p[1]+hh/2+4;
    o+=`<circle cx="${tx}" cy="${ty}" r="11" fill="${COL[i%COL.length]}" stroke="var(--bg)" stroke-width="${i===team?3:2}"/><text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" style="stroke:none">${i+1}</text>`});
  s.innerHTML=o;
  s.querySelectorAll(".hall").forEach(g=>{const go=()=>{hall=+g.dataset.h;render()};g.addEventListener("click",go);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
}

function render(){
  const t=LAG[team]||LAG[0];
  $("teamSel").innerHTML=LAG.map((u,i)=>`<option value="${i}"${i===team?" selected":""}>${esc(u.navn)}</option>`).join("");
  $("pwLabel").textContent="Nøkler for "+t.navn;
  $("pw").innerHTML=Z.map(z=>`<span class="${t.porter.includes(z.id)?"on":""}" title="${esc(z.n)}">${esc(z.k)}</span>`).join("");
  $("legend").innerHTML=LAG.map((u,i)=>`<span><i style="background:${COL[i%COL.length]}"></i>${esc(u.navn)}</span>`).join("")+`<span>Stiplet grønt = utestasjon i YFF</span>`;
  $("teams").innerHTML=LAG.map((u,i)=>{const p=pos(u),where=p>=Z.length?"Gjennom eksamensporten":Z[p].n,done=Z.filter(z=>u.porter.includes(z.id)).length;
    const name=teach?`<input data-name="${i}" value="${esc(u.navn)}" maxlength="30" aria-label="Navn på lag ${i+1}">`:`<b>${esc(u.navn)}</b>`;
    const keys=teach?Z.map(z=>`<button type="button" data-t="${i}" data-k="${esc(z.id)}" class="${u.porter.includes(z.id)?"on":""}" aria-pressed="${u.porter.includes(z.id)}" title="${esc(z.n)}">${esc(z.k)}</button>`).join(""):Z.map(z=>`<span class="${u.porter.includes(z.id)?"on":""}">${esc(z.k)}</span>`).join("");
    return `<div class="team"><span class="tok" style="background:${COL[i%COL.length]}">${i+1}</span><div>${name}<small>${esc(where)} · ${done} av ${Z.length} porter</small></div><div class="keys">${keys}</div><div class="bar"><i style="width:${Math.round(done/Z.length*100)}%"></i></div></div>`}).join("")+
    (teach?`<div class="tact"><button type="button" id="addLag"${LAG.length>=8?" disabled":""}>Legg til lag</button><button type="button" id="delLag"${LAG.length<=1?" disabled":""}>Fjern siste lag</button><button type="button" id="logout">Logg ut av lærermodus</button></div>`:"");
  $("teamNote").textContent=teach?"Lærermodus: trykk på en bokstav for å krysse av porten, eller endre navnet på laget. Endringene lagres i fanen Lagstatus i regnearket.":"Laget står i den første hallen der porten ikke er passert.";
  $("teachBtn").classList.toggle("act",teach);$("teachBtn").textContent=teach?"Lærermodus på":"Lærer";
  const z=Z[hall],passed=t.porter.includes(z.id);
  $("hall").innerHTML=`<div class="hallhead"><div><h2>${esc(z.n)}</h2><p class="weeks">${esc(z.w)}</p></div><span class="bigkey">${esc(z.k)}</span></div><div class="hallbtns"><button type="button" class="present" data-p="0">Vis skiftbrief for ${esc(z.n)}</button>${typeof FORMS_SONE!=="undefined"&&okUrl(FORMS_SONE[z.id])?`<a class="forms big" href="${esc(FORMS_SONE[z.id])}" target="_blank" rel="noopener">Ta dørkoden for ${esc(z.n)}</a>`:""}</div><p class="intro">${esc(z.i)}</p>`+
    z.r.map((r,ix)=>{const f=FORMS[r[0]];return `<div class="room"><div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><span class="src">${esc(r[2])}</span> <button type="button" class="mini" data-p="${ix+1}">Vis lysbilde</button></div><div>${okUrl(f)?`<a class="forms" href="${esc(f)}" target="_blank" rel="noopener">Ta dørkoden</a>`:""}</div></div>`}).join("")+
    `<div class="gate"><div><b>Port ${esc(z.k)}</b><br>${esc(z.port)}</div>${teach?`<button type="button" id="gateBtn" class="${passed?"on":""}" aria-pressed="${passed}">${esc(t.navn)}: ${passed?"bestått":"marker som bestått"}</button>`:`<span class="lvl">${esc(t.navn)}: ${passed?"bestått":"ikke passert"}</span>`}</div>`+
    (z.id==="3"?`<p class="extra">Etter porten: YFF 1 i uke 44–45.</p>`:z.id==="5"?`<p class="extra">Etter porten: YFF 2 i uke 6–7.</p>`:z.id==="6"?`<p class="extra">Etter porten: YFF 3 rundt påske.</p>`:"");
  drawMap();
}

function deckFor(z){return [{t:"intro"},...z.r.map(r=>({t:"room",r})),{t:"res"}]}
function showSlide(){const z=Z[hall],d=dk[di];let h="";
  if(d.t==="intro")h=`<span class="k">${esc(z.k)}</span><h2>${esc(z.n)}</h2><p class="sub">${esc(z.w)}</p><ul><li>${esc(z.i)}</li><li>${z.r.length} rom: ${esc(z.r.map(r=>r[0]).join(", "))}</li><li>Port ${esc(z.k)}: ${esc(z.port)}</li></ul>`;
  else if(d.t==="room")h=`<p class="sub">${esc(z.n)} · rom ${di} av ${z.r.length}</p><h2>${esc(d.r[0])}</h2><ul>${(SL[d.r[0]]||[d.r[1]]).map(b=>`<li>${esc(b)}</li>`).join("")}</ul><p class="src">Oppdrag: ${esc(d.r[1])} · Kilde: ${esc(d.r[2])}</p>`;
  else h=`<p class="sub">${esc(z.n)}</p><h2>Filmer og ressurser</h2><ul class="res">${(RES[z.id]||[]).map(x=>`<li>${okUrl(x[1])?`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`:esc(x[0])}</li>`).join("")}</ul><p class="src">Loops krever innlogging. Filmene ligger i Loops under kapitlet som er nevnt.</p>`;
  $("dSlide").innerHTML=h;$("dTitle").textContent="Skiftbrief · "+z.n;
  $("dDots").innerHTML=dk.map((x,i)=>`<i class="${i===di?"on":""}"></i>`).join("");
  $("dPrev").disabled=di===0;$("dNext").textContent=di===dk.length-1?"Ferdig":"Neste"}
function openDeck(i){dk=deckFor(Z[hall]);di=Math.max(0,Math.min(i,dk.length-1));$("deck").classList.add("open");showSlide();$("dNext").focus()}
function closeDeck(){$("deck").classList.remove("open")}

$("teamSel").addEventListener("change",e=>{team=+e.target.value;render()});
$("hall").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b)openDeck(+b.dataset.p)});
$("dClose").addEventListener("click",closeDeck);
$("dPrev").addEventListener("click",()=>{if(di>0){di--;showSlide()}});
$("dNext").addEventListener("click",()=>{if(di<dk.length-1){di++;showSlide()}else closeDeck()});
document.addEventListener("keydown",e=>{if(!$("deck").classList.contains("open"))return;if(e.key==="ArrowRight")$("dNext").click();else if(e.key==="ArrowLeft")$("dPrev").click();else if(e.key==="Escape")closeDeck()});
const ro=new ResizeObserver(()=>drawMap());ro.observe($("fig"));

if(typeof KOMPETANSEPASS!=="undefined"&&okUrl(KOMPETANSEPASS)){const k=$("kpBtn");k.href=KOMPETANSEPASS;k.hidden=false}
const h=location.hash.match(/^#hall-([1-7])$/);if(h)hall=Math.max(0,Z.findIndex(z=>z.id===h[1]));
if(typeof VERSJON!=="undefined")$("ver").textContent=VERSJON;
render();


/* ---------- Lærermodus: passordet sjekkes av nettappen hos Google ---------- */
function post(o){return fetch(window.AARS_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)}).then(r=>r.json())}
let saving=false,again=false,nameTimer=null;
function save(){
  if(!teach)return;
  if(saving){again=true;return}
  saving=true;$("saveStatus").textContent="Lagrer i regnearket…";
  post({handling:"lagre",passord:pw,lag:LAG}).then(res=>{
    if(!res.ok)throw new Error(res.feil||"Kunne ikke lagre");
    $("saveStatus").textContent="Lagret i regnearket"+(res.status&&res.status.oppdatert?" "+res.status.oppdatert:"");
  }).catch(err=>{$("saveStatus").textContent="Ikke lagret: "+err.message}).finally(()=>{saving=false;if(again){again=false;save()}});
}
function openLogin(){$("loginErr").textContent="";$("pw1").value="";$("login").classList.add("open");$("pw1").focus()}
function closeLogin(){$("login").classList.remove("open");$("teachBtn").focus()}
$("teachBtn").addEventListener("click",()=>{if(teach){teach=false;pw="";render()}else openLogin()});
$("loginCancel").addEventListener("click",closeLogin);
$("login").addEventListener("keydown",e=>{if(e.key==="Escape")closeLogin()});
$("loginForm").addEventListener("submit",e=>{
  e.preventDefault();const val=$("pw1").value;if(!val)return;
  $("loginOk").disabled=true;$("loginErr").textContent="Sjekker…";
  post({handling:"sjekk",passord:val}).then(res=>{
    if(!res.ok){$("loginErr").textContent=res.feil||"Feil passord";return}
    pw=val;teach=true;closeLogin();
    try{bruk(res.status,"regnearket")}catch(x){render()}
  }).catch(()=>{$("loginErr").textContent="Fikk ikke kontakt med regnearket. Er nettappen publisert med tilgang for alle?"}).finally(()=>{$("loginOk").disabled=false});
});
$("teams").addEventListener("click",e=>{
  if(!teach)return;const b=e.target.closest("button");if(!b)return;
  if(b.dataset.k){const t=LAG[+b.dataset.t],k=b.dataset.k;t.porter=t.porter.includes(k)?t.porter.filter(x=>x!==k):Z.map(z=>z.id).filter(x=>x===k||t.porter.includes(x));render();save()}
  else if(b.id==="addLag"&&LAG.length<8){LAG.push({navn:"Skiftlag "+(LAG.length+1),porter:[]});render();save()}
  else if(b.id==="delLag"&&LAG.length>1){LAG.pop();if(team>=LAG.length)team=0;render();save()}
  else if(b.id==="logout"){teach=false;pw="";render()}
});
$("teams").addEventListener("input",e=>{
  const i=e.target.dataset.name;if(i==null)return;
  LAG[+i].navn=e.target.value.slice(0,30);
  clearTimeout(nameTimer);nameTimer=setTimeout(()=>{LAG[+i].navn=LAG[+i].navn.trim()||"Skiftlag "+(+i+1);save()},800);
});
$("hall").addEventListener("click",e=>{
  if(!teach||e.target.id!=="gateBtn")return;const t=LAG[team],k=Z[hall].k;
  t.porter=t.porter.includes(k)?t.porter.filter(x=>x!==k):Z.map(z=>z.id).filter(x=>x===k||t.porter.includes(x));render();save();
});
if(okUrl(window.AARS_API))$("teachBtn").hidden=false;

function bruk(d,kilde){
  if(!d||!Array.isArray(d.lag)||!d.lag.length)throw new Error("tom");
  LAG=d.lag.slice(0,8).map((t,i)=>({navn:String(t.navn||"Skiftlag "+(i+1)).slice(0,30),porter:Array.isArray(t.porter)?fraGammel(t.porter.map(String)):[]}));
  if(team>=LAG.length)team=0;
  $("saveStatus").textContent="Lagstatus fra "+kilde+(d.oppdatert?", oppdatert "+String(d.oppdatert).slice(0,20):"");
  render();
}
function fraFil(){
  return fetch("status.json",{cache:"no-store"}).then(r=>r.ok?r.json():Promise.reject()).then(d=>bruk(d,"status.json")).catch(()=>{$("saveStatus").textContent="Fant ingen lagstatus"});
}
const API=window.AARS_API;
if(okUrl(API)){
  const ctl=new AbortController(),tid=setTimeout(()=>ctl.abort(),10000);
  fetch(API,{signal:ctl.signal}).then(r=>r.ok?r.json():Promise.reject()).then(d=>{clearTimeout(tid);bruk(d,"regnearket")}).catch(()=>{clearTimeout(tid);fraFil()});
}else fraFil();
}
