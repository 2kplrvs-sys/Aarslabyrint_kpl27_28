/* Årslabyrinten – logikken. Innholdet ligger i data.js, lagene i status.json. */
{
const COL=["#e4572e","#1b998b","#8e44ad","#d4a017","#2e86de","#c0392b","#16a085","#7f8c8d"];
const TOTAL=Z.reduce((s,z)=>s+z.r.length,0);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const okUrl=u=>typeof u==="string"&&/^https:\/\//.test(u);

let LAG=[1,2,3,4,5].map(n=>({navn:"Skiftlag "+n,porter:[]}));
let team=0,hall=0,dk=[],di=0;

const pos=t=>{const i=Z.findIndex(z=>!t.porter.includes(z.k));return i<0?Z.length:i};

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
  o+=`<rect x="${ex-hw/2}" y="${ey-hh/2}" width="${hw}" height="${hh}" rx="10" fill="var(--key)"/><text x="${ex}" y="${ey-4}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--keyink)" style="stroke:none">Fagbrevporten</text><text x="${ex}" y="${ey+16}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--keyink)" style="stroke:none" letter-spacing="2">FAGBREV</text>`;
  LAG.forEach((t,i)=>{const p=pts[pos(t)],k=LAG.filter((u,j)=>j<i&&pos(u)===pos(t)).length,tx=p[0]-hw/2+14+k*24,ty=p[1]+hh/2+4;
    o+=`<circle cx="${tx}" cy="${ty}" r="11" fill="${COL[i%COL.length]}" stroke="var(--bg)" stroke-width="${i===team?3:2}"/><text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" style="stroke:none">${i+1}</text>`});
  s.innerHTML=o;
  s.querySelectorAll(".hall").forEach(g=>{const go=()=>{hall=+g.dataset.h;render()};g.addEventListener("click",go);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}})});
}

function render(){
  const t=LAG[team]||LAG[0];
  $("teamSel").innerHTML=LAG.map((u,i)=>`<option value="${i}"${i===team?" selected":""}>${esc(u.navn)}</option>`).join("");
  $("pwLabel").textContent="Nøkler for "+t.navn;
  $("pw").innerHTML=Z.map(z=>`<span class="${t.porter.includes(z.k)?"on":""}" title="${esc(z.n)}">${esc(z.k)}</span>`).join("");
  $("legend").innerHTML=LAG.map((u,i)=>`<span><i style="background:${COL[i%COL.length]}"></i>${esc(u.navn)}</span>`).join("")+`<span>Stiplet grønt = utestasjon i YFF</span>`;
  $("teams").innerHTML=LAG.map((u,i)=>{const p=pos(u),where=p>=Z.length?"Gjennom fagbrevporten":Z[p].n,done=Z.filter(z=>u.porter.includes(z.k)).length;
    return `<div class="team"><span class="tok" style="background:${COL[i%COL.length]}">${i+1}</span><div><b>${esc(u.navn)}</b><small>${esc(where)} · ${done} av ${Z.length} porter</small></div><div class="keys">${Z.map(z=>`<span class="${u.porter.includes(z.k)?"on":""}">${esc(z.k)}</span>`).join("")}</div><div class="bar"><i style="width:${Math.round(done/Z.length*100)}%"></i></div></div>`}).join("");
  const z=Z[hall],passed=t.porter.includes(z.k);
  $("hall").innerHTML=`<div class="hallhead"><div><h2>${esc(z.n)}</h2><p class="weeks">${esc(z.w)}</p></div><span class="bigkey">${esc(z.k)}</span></div><button type="button" class="present" data-p="0">Vis skiftbrief for ${esc(z.n)}</button><p class="intro">${esc(z.i)}</p>`+
    z.r.map((r,ix)=>{const f=FORMS[r[0]];return `<div class="room"><div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><span class="src">${esc(r[2])}</span> <button type="button" class="mini" data-p="${ix+1}">Vis lysbilde</button></div><div>${okUrl(f)?`<a class="forms" href="${esc(f)}" target="_blank" rel="noopener">Ta dørkoden</a>`:""}</div></div>`}).join("")+
    `<div class="gate"><div><b>Port ${esc(z.k)}</b><br>${esc(z.port)}</div><span class="lvl">${esc(t.navn)}: ${passed?"bestått":"ikke passert"}</span></div>`+
    (z.k==="G"?`<p class="extra">Etter porten: YFF 1 i uke 44–45.</p>`:z.k==="R"?`<p class="extra">Etter porten: YFF 2 i uke 6–7.</p>`:z.k==="E"?`<p class="extra">Etter porten: YFF 3 rundt påske.</p>`:"");
  drawMap();
}

function deckFor(z){return [{t:"intro"},...z.r.map(r=>({t:"room",r})),{t:"res"}]}
function showSlide(){const z=Z[hall],d=dk[di];let h="";
  if(d.t==="intro")h=`<span class="k">${esc(z.k)}</span><h2>${esc(z.n)}</h2><p class="sub">${esc(z.w)}</p><ul><li>${esc(z.i)}</li><li>${z.r.length} rom: ${esc(z.r.map(r=>r[0]).join(", "))}</li><li>Port ${esc(z.k)}: ${esc(z.port)}</li></ul>`;
  else if(d.t==="room")h=`<p class="sub">${esc(z.n)} · rom ${di} av ${z.r.length}</p><h2>${esc(d.r[0])}</h2><ul>${(SL[d.r[0]]||[d.r[1]]).map(b=>`<li>${esc(b)}</li>`).join("")}</ul><p class="src">Oppdrag: ${esc(d.r[1])} · Kilde: ${esc(d.r[2])}</p>`;
  else h=`<p class="sub">${esc(z.n)}</p><h2>Filmer og ressurser</h2><ul class="res">${(RES[z.k]||[]).map(x=>`<li>${okUrl(x[1])?`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`:esc(x[0])}</li>`).join("")}</ul><p class="src">Loops krever innlogging. Filmene ligger i Loops under kapitlet som er nevnt.</p>`;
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
const h=location.hash.match(/^#([FAGBREV])$/);if(h)hall=Math.max(0,Z.findIndex(z=>z.k===h[1]));
render();

function bruk(d,kilde){
  if(!d||!Array.isArray(d.lag)||!d.lag.length)throw new Error("tom");
  LAG=d.lag.slice(0,8).map((t,i)=>({navn:String(t.navn||"Skiftlag "+(i+1)).slice(0,30),porter:Array.isArray(t.porter)?t.porter.map(String):[]}));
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
