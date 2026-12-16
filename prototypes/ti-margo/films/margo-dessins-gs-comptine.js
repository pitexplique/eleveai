/* ============================================================
   Dessins et cadre communs de la notion « La comptine des nombres » (GRANDE SECTION, épisodes 10 → 13, 16/12/2026).
   Chargé par films/margo-gs.js et films/margo-gs-paysage.js, après films/margo-dessins-gs.js. Suffixe CT.
   Règles GS : rien à lire ; un nombre n'est écrit que quand la voix le dit ; ardoise 1056 × 720.
   ============================================================ */

/* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
function phraseCT(txt,ts){ const t=[...ts], n=txt.split(' ').length; while(t.length<n) t.push(t[t.length-1]); return phraseE(txt,t); }

/* Le cadre d'un film : les clips, les instants, l'ardoise et les réglages de la carte (comme les épisodes 05 → 09) */
function kitCT(outils,DUR,apres,paysage){ const clips=enchainer(.4,Object.keys(DUR),DUR,apres), A=Object.fromEntries(clips), {mot}=voixDe(A);
  const m=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre du choix = la dernière fois qu'on l'entend (« à » et « a » se lisent aussi « A ») */
  const lettre=(clip,l)=>{ let k=1,t=null; for(;;k++){ try{ t=mot(clip,l,k); }catch(e){ break; } } if(t===null) throw new Error(clip+' : lettre introuvable '+l); return t; };
  let tab; if(paysage){ poserClasse(); tab=cadrePaysageE(); } else { poserClasse().pot.visible=false; tab=poserTableau({L:4.4,H:3,x:0,y:4.55}); }
  outils.panneau.style.display='none'; cssCartes(); if(!paysage){ carteCoteE(); finShortE(); }
  const css=document.createElement('style'); css.textContent=paysage
    ?'#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'
    :'#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}';
  document.head.append(css);
  const fin=x=>A[x]+DUR[x], dernier=clips[clips.length-1][0];
  /* Une question : choix = [[dessin, instant du contenu], …] ; ok = instant de la lettre de la réponse */
  const question=({qc,rc,bonne,finR,phrase,pause,choix,reponse})=>{ const tOk=mot(rc,'ABC'[bonne]);
    return { qc,rc,finR:finR??fin(rc)+.8,cpt:fin(qc)+.1,rebours:10,bonne,tBon:tOk-A[rc],phrase:[phrase],pause:[pause],
      choix:choix.map(([s,t],i)=>[s,lettre(qc,'ABC'[i])-A[qc],t-A[qc]]),
      tete:[[A[rc]+.1,'Réponse '],[tOk,'ABC'[bonne]+' !']],reponse:[reponse],suite:[] }; };
  return {clips,A,mot,m,lettre,tab,fin,question,t:clips.map(x=>x[1]),FIN:+(A[dernier]+DUR[dernier]+1.5).toFixed(2)}; }

/* Ti Margo dans un short : accroche, question, réponse, parents, fin */
function jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier,tEcrivez,special}){ return (P,T,cam)=>{ const g=gestes(P,T); dessiner(T);
  const dansF=T>=f, gros=T<finTitre; tab.g.visible=!gros&&!dansF&&!window.MINI; cadrer(cam,{gros,large:dansF}); if(T>=finTitre&&T<f) tiMargoCoteE();
  if(T<acc+1.4) g.salut(T-acc,1.4); else if(special&&special(P,T,g)){ /* geste propre au film */ }
  else if(gros) g.ouvre(); else if(T<q) g.montre(); else if(T<r) g.reflechit();
  else if(T<com){ T>=tFier?g.fier():g.montre(); } else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); } else g.ouvre();
  if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); } }; }
/* Ti Margo dans un paysage : qs = [[début question, début réponse], …] */
function jouerPaysageCT(tab,dessiner,{acc,finTitre,qs,ap,f}){ return (P,T,cam)=>{ const g=gestes(P,T); dessiner(T);
  const dansF=T>=f, gros=T<finTitre; tab.g.visible=!gros&&!dansF&&!window.MINI; camPaysageE(cam,{gros,fin:dansF}); if(dansF) scene.x+=.32;
  if(T<acc+1.4) g.salut(T-acc,1.4); else if(gros) g.ouvre(); else if(T<qs[0][0]) g.montre(); else if(qs.some(([a,b])=>T>=a&&T<b)) g.reflechit();
  else if(T<ap) g.fier(); else if(T<f) g.montre(); else g.ouvre();
  if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); } }; }

function haloCT(c,x,y,rx,ry,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }

/* La bande des nombres de a à b, cases de largeur w à partir de x0, centrée sur y.
   vus = {nombre: instant où la voix le dit} : la case reste vide avant ; le dernier dit brille. lum(k) remplace la lueur. */
function bandeCT(c,T,x0,y,a,b,w,vus={},lum=null){ let der=null,tD=-1; for(const k in vus) if(T>=vus[k]&&vus[k]>tD){ tD=vus[k]; der=+k; }
  for(let k=a;k<=b;k++){ const x=x0+(k-a)*w, vu=vus[k]!==undefined&&T>=vus[k], l=lum?lum(k):(k===der?1:vu?.3:0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,l)})`; c.beginPath(); c.roundRect(x-5,y-w*.5-7,w+4,w+14,14); c.fill(); }
    c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y-w*.5,w-6,w,10); c.fill(); c.stroke();
    if(vu){ c.fillStyle=l>=.9?'#c2255c':'#1c7ed6'; c.font=`900 ${Math.round(w*(k>9?.5:.62))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(k),x+(w-6)/2,y+2); } } }
const caseCT=(x0,a,w,k)=>x0+(k-a)*w+(w-6)/2;
/* Une flèche en arc, de xa à xb (dans les deux sens), au-dessus de y ; u = 0 → 1 */
function flecheCT(c,xa,xb,y,u,{coul='#e8590c',h=46}={}){ if(u<=0) return; const v=Math.min(1,u), xe=xa+(xb-xa)*v, s=Math.sign(xb-xa);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y); c.quadraticCurveTo((xa+xe)/2,y-h*2*v,xe,y-(v>=1?6:0)); c.stroke(); c.lineCap='butt';
  if(v>=1){ c.beginPath(); c.moveTo(xb,y+6); c.lineTo(xb-s*24,y-10); c.lineTo(xb-s*2,y-26); c.closePath(); c.fill(); } }

/* Une bulle de pensée : nuage centré sur (x, y), petits ronds vers (qx, qy), le nombre dedans */
function penseeCT(c,x,y,r,txt,qx,qy,{z=1,coul='#1c7ed6'}={}){ if(z<=0) return; const k=Math.min(1.1,z);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5;
  for(const [u,rr] of [[.62,.2],[.82,.14],[1,.09]]){ c.beginPath(); c.arc(x+(qx-x)*u,y+(qy-y)*u,r*rr*k,0,7); c.fill(); c.stroke(); }
  const L=[[-.75,.1,.5],[-.35,-.4,.55],[.3,-.45,.55],[.78,0,.5],[.35,.4,.52],[-.35,.42,.5]];
  for(const [dx,dy,rr] of L){ c.beginPath(); c.arc(x+dx*r*k,y+dy*r*k,r*rr*k,0,7); c.fill(); c.stroke(); }
  for(const [dx,dy,rr] of L){ c.beginPath(); c.arc(x+dx*r*k,y+dy*r*k,r*rr*k-3,0,7); c.fill(); } c.beginPath(); c.arc(x,y,r*.6*k,0,7); c.fill();
  if(txt){ c.fillStyle=coul; c.font=`900 ${Math.round(r*.95*k)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(txt),x,y+4); } }

/* Deux mains qui ne bougent pas : n doigts levés (10 → 0), la première main pleine d'abord ; (x, yBas) = le milieu */
function mainsCT(c,x,yBas,n,s=1,manche='#1c7ed6'){ mainLeveeE(c,x-66*s,yBas,s,Math.min(5,n),manche); mainLeveeE(c,x+66*s,yBas,s,Math.max(0,n-5),manche,{droite:false}); }

/* Un « ? » dans sa bulle */
function demandeCT(c,x,y,r,z){ if(z>0) bulleNbGS(c,x,y,'?',{r,z,coul:'#c2255c'}); }

/* Les parents : fond de cuisine et table */
function tableCT(c,y=470){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe8cc'; for(let x=-40;x<1100;x+=120) c.fillRect(x,0,60,y);
  c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,y,1136,400,12); c.fill(); c.stroke(); }

/* Les dessins des choix : un nombre sur un ticket, une feuille, un dossard, une botte */
const nbSvgCT=(forme,n,x,y,w,h,coul='#17452a',t=56)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="vertical-align:middle">${forme}<text x="${x}" y="${y}" font-family="Segoe UI" font-weight="900" font-size="${t}" fill="${coul}" text-anchor="middle">${n}</text></svg>`;
const ticketSvgCT=(n,coul)=>nbSvgCT(`<path d="M6 6 H134 V32 A12 12 0 0 0 134 56 V82 H6 V56 A12 12 0 0 0 6 32 Z" fill="${coul}" stroke="#343a40" stroke-width="4"/>`,n,70,64,140,88,'#212529');
const feuilleSvgCT=(n,coul)=>nbSvgCT(`<path d="M8 46 C30 -4 110 -4 138 46 C110 96 30 96 8 46 Z" fill="${coul}" stroke="#2b8a3e" stroke-width="4"/><path d="M138 46 H152" stroke="#2b8a3e" stroke-width="6"/>`,n,73,65,156,92,'#17452a');
const dossardSvgCT=(n,coul)=>nbSvgCT(`<rect x="6" y="6" width="104" height="80" rx="8" fill="#fff" stroke="${coul}" stroke-width="8"/><circle cx="16" cy="16" r="4" fill="#495057"/><circle cx="100" cy="16" r="4" fill="#495057"/>`,n,58,66,116,92,coul);
const botteSvgCT=(n,coul)=>`<svg width="84" height="92" viewBox="0 0 84 92" style="vertical-align:middle"><path d="M14 6 H50 V50 Q78 54 78 84 H14 Z" fill="${coul}" stroke="#343a40" stroke-width="4"/><path d="M12 84 H80" stroke="#343a40" stroke-width="8"/></svg><span style="font-weight:900;margin-left:16px">${n}</span>`;

/* ---------- MINIATURES À GRAND DESSIN (16/12/2026, Frédéric : « trop petites ! ce sont des enfants de 3 à 6 ans ») ----------
   miniShortGS : mêmes arguments que poserMiniature ; le dessin (svg) passe de 330 px dans un coin à 1000 × 560 au plus, centré.
   miniPaysageGS : mêmes arguments que miniPaysageE ; les images du cadre passent de 150 à 290 px. */
function miniShortGS(outils,t,html,dessin){ poserMiniature(outils,t,html,dessin); const avant=window.tiMargoMiniature;
  window.tiMargoMiniature=()=>{ avant(); outils.$('echelle').style.top='350px';
    const d=[...document.querySelectorAll('.cv')].find(x=>x.style.top==='740px'), s=d.querySelector('svg'), w=+s.getAttribute('width'), h=+s.getAttribute('height'), k=Math.min(1000/w,560/h);
    s.setAttribute('width',w*k); s.setAttribute('height',h*k); d.style.left=(1080-w*k)/2+'px'; d.style.top='505px'; }; }
function miniPaysageGS(outils,t,html){ miniPaysageE(outils,t,html.replace(/font-size:1\d\dpx/g,'font-size:290px;line-height:1.15')); }
