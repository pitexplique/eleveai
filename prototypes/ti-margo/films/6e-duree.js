/* ============================================================
   Série Durées 6e (série « 6e fin », lot 6, 09/12/2026) : les 3 SHORTS en dessin animé (ceinture blanche),
   et les outils de craie relus par les 5 PAYSAGES (films/6e-duree-paysage.js).
   Épisodes : calculer 01, convertir 02 (paysage seule), decimale 03, probleme 04, defi 05 (paysage seule, ceinture bleue).
   Voix : manim/voix/6e-duree-temps-<ep>[-short].json (voix du lot 0 validées le 17/11, + phrase de fin).
   Outils : films/6e-commun.js (voix mot à mot, ardoise, miniature « Dessin animé ») et films/6e-algebre.js (relu ici, NON
   modifié : etiqCraie, alProg, alAp, alZ, alTexteBarre, alSansVide, finShortAl…).
   Chaque film vit dans son fichier, films/6e-duree-<épisode>.js (short) et films/6e-duree-paysage-<épisode>.js.
   Code couleur (celui des durées CM1 et du coach) : petite aiguille et HEURES en BLEU, grande aiguille et MINUTES en ROUGE ;
   les bonds de la frise en orange, leur durée en jaune ; le juste vert, le faux rouge pâle.
   ⛔ À l'écran : « 8 h 50 », « 2 h 35 min » (insécables) quand la voix dit « 8 heures 50 » ; division « ÷ ».
   ⛔ Un dessin propre à un seul film va dans le fichier du film, pas ici.
   ============================================================ */
if(typeof alBarre==='undefined'){ const x=new XMLHttpRequest(); x.open('GET','films/6e-algebre.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); }

const DU_H='#74c0fc', DU_M='#ff8787', DU_BOND='#ffa94d', DU_DUREE='#ffd43b', DU_OK='#8ce99a', DU_FAUX='#ff8787', DU_BLANC='#f8f9fa', DU_RET='#ff922b';

/* Espaces insécables dans les légendes et la carte : après un nombre, un signe, « h » ou « min » (« 8 h 50 » ne se coupe pas). */
function duInsecables(){ const re=/^(\d+([,.]\d+)?|[÷×+−=→]|h|min|s) $/;
  for(const id of ['legende','carte']){ const el=document.getElementById(id); if(!el) continue;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(re.test(sp.textContent)) sp.textContent=sp.textContent.slice(0,-1)+' '; });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); } }
/* Un fragment dit, écrit en abrégé : « h » est dit « heures », « min » « minutes », « s » « secondes », « ÷ » « divisé par ».
   d = dit(clip) ; duPh(d,'8 h 50 à 9 h,') → [t0, t1, texte écrit, instants] */
function duPh(d,txt){ const ws=txt.split(' '), sp=[], n=[];
  const dico={h:['heure'],min:['minute'],s:['seconde'],'÷':['divisé','par']};
  for(const w of ws){ const m=w.match(/^(h|min|s)([,.:!?…]*)$/); if(m){ sp.push(dico[m[1]][0]+m[2]); n.push(1); }
    else if(w==='÷'){ sp.push('divisé','par'); n.push(2); } else { sp.push(w); n.push(1); } }
  const r=d(sp.join(' ')), tm=[]; let i=0; for(const k of n){ tm.push(r[3][i]); i+=k; } return [r[0],r[1],txt,tm]; }
/* Une heure écrite : duHm(8,50) → « 8 h 50 » ; duHm(9,0) → « 9 h » ; duHm(0,15,true) → « 0 h 15 » */
const duHm=(h,m)=>m?`${h} h ${String(m).padStart(2,'0')}`:`${h} h`;

/* ── L'HORLOGE, grande, à la craie ── centre (x, y), rayon r ; h et m (m peut dépasser 60 : l'heure avance avec) ; z = zoom.
   o.secteur = [m0, m1, couleur, u] : la part du cadran colorée de la minute m0 à m1 (tracée de u = 0 à 1) ;
   o.chiffres : les 12 nombres (sinon 12, 3, 6, 9) ; o.min : les graduations des minutes ; o.parts = n : le cadran coupé en n parts
   égales (pointillés) ; o.aiguilles = false : sans aiguilles (une part du cadran seulement). */
function duHorloge(c,x,y,r,h,m,o={}){ const {z=1,secteur=null,chiffres=true,min=true,alpha=1,parts=0,coulParts='#f8f9fa',aiguilles=true}=o; if(z<=0||alpha<=0) return;
  const k=Math.min(1.12,z); c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k);
  c.fillStyle='#16302a'; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  if(secteur){ const [m0,m1,coul,u=1]=secteur; if(u>0){ const a0=m0/60*2*Math.PI-Math.PI/2, a1=a0+(m1-m0)/60*2*Math.PI*Math.min(1,u);
    c.fillStyle=coul; c.globalAlpha=alpha*.55; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.9,a0,a1); c.closePath(); c.fill(); c.globalAlpha=alpha; } }
  c.strokeStyle=DU_BLANC; c.lineCap='round';
  if(min) for(let j=0;j<60;j++){ if(j%5===0) continue; const a=j/60*2*Math.PI; c.lineWidth=2;
    c.beginPath(); c.moveTo(Math.sin(a)*r*.86,-Math.cos(a)*r*.86); c.lineTo(Math.sin(a)*r*.92,-Math.cos(a)*r*.92); c.stroke(); }
  for(let j=0;j<12;j++){ const a=j/12*2*Math.PI, l=j%3?r*.1:r*.16; c.lineWidth=j%3?4:7;
    c.beginPath(); c.moveTo(Math.sin(a)*(r*.92-l),-Math.cos(a)*(r*.92-l)); c.lineTo(Math.sin(a)*r*.92,-Math.cos(a)*r*.92); c.stroke(); }
  c.lineWidth=Math.max(6,r*.05); c.beginPath(); c.arc(0,0,r,0,7); c.stroke();
  c.fillStyle=DU_BLANC; c.font=`800 ${Math.round(r*(chiffres?.2:.28))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let n=1;n<=12;n++){ if(!chiffres&&n%3) continue; const t=n/12*2*Math.PI; c.fillText(String(n),Math.sin(t)*r*.64,-Math.cos(t)*r*.64+2); }
  if(parts>1){ c.strokeStyle=coulParts; c.lineWidth=4; c.setLineDash([12,8]); for(let j=0;j<parts;j++){ const a=j/parts*2*Math.PI;
    c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*r*.9,-Math.cos(a)*r*.9); c.stroke(); } c.setLineDash([]); }
  if(!aiguilles){ c.restore(); return; }
  const tot=h*60+m, am=(tot%60)/60*2*Math.PI, ah=((tot/60)%12)/12*2*Math.PI;
  c.strokeStyle=DU_H; c.lineWidth=r*.11; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(ah)*r*.46,-Math.cos(ah)*r*.46); c.stroke();
  c.strokeStyle=DU_M; c.lineWidth=r*.065; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(am)*r*.8,-Math.cos(am)*r*.8); c.stroke();
  c.fillStyle=DU_BLANC; c.beginPath(); c.arc(0,0,r*.08,0,7); c.fill(); c.restore(); }

/* ── LA FRISE DU TEMPS ── une ligne de x1 à x2 (tracée de u = 0 à 1), des jalons {x, txt, t, coul} (le texte dessous, au mot dit),
   et des BONDS {a, b, h, txt, t, tt} : la flèche de a à b (hauteur h) se trace à partir de t, sa durée (jaune) paraît à tt.
   T = l'instant ; taille = la taille des heures écrites. */
function duFrise(c,T,{x1,x2,y,u=1,jalons=[],bonds=[],taille=50,tailleB=50,coul=DU_BLANC}){ if(u<=0) return;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*Math.min(1,u),y); c.stroke();
  /* une pointe au bout : le temps avance vers la droite */
  if(u>=1){ c.beginPath(); c.moveTo(x2-22,y-16); c.lineTo(x2,y); c.lineTo(x2-22,y+16); c.stroke(); }
  for(const j of jalons){ if(j.t!=null&&T<j.t) continue; const z=j.t!=null?alZ(T,j.t):1;
    c.strokeStyle=j.coul||coul; c.lineWidth=8; c.beginPath(); c.moveTo(j.x,y-24); c.lineTo(j.x,y+24); c.stroke();
    if(j.txt) ecrire(c,j.txt,j.x,y+62+(j.dy||0),(j.taille||taille)*z,j.coul||coul); }
  for(const b of bonds){ if(T<b.t) continue; duBond(c,b.a,b.b,y,b.h,borne01((T-b.t)/(b.d||.8)),b.coul||DU_BOND);
    if(b.txt&&T>=(b.tt??b.t+.8)) etiqCraie(c,b.txt,(b.a+b.b)/2,y-b.h-34,(b.taille||tailleB)*alZ(T,b.tt??b.t+.8),b.coulT||DU_DUREE,'#1f3b2c'); } }
/* Un bond de xa à xb au-dessus de la ligne y (hauteur h), tracé de u = 0 à 1, pointe de flèche à l'arrivée */
function duBond(c,xa,xb,y,h,u=1,coul=DU_BOND){ if(u<=0) return; u=Math.min(1,u); const mx=(xa+xb)/2, cy=y-2*h, n=40, sg=xb>=xa?1:-1;
  const P=s=>[(1-s)*(1-s)*xa+2*(1-s)*s*mx+s*s*xb,(1-s)*(1-s)*y+2*(1-s)*s*cy+s*s*y];
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(xa,y-6);
  for(let i=1;i<=Math.round(n*u);i++){ const [px,py]=P(i/n); c.lineTo(px,py-6); } c.stroke();
  if(u>=1){ const [px,py]=P(.92), a=Math.atan2(y-6-(py-6),xb-px); c.beginPath();
    c.moveTo(xb-Math.cos(a-.5)*26,y-6-Math.sin(a-.5)*26); c.lineTo(xb,y-6); c.lineTo(xb-Math.cos(a+.5)*26,y-6-Math.sin(a+.5)*26); c.stroke(); }
  void sg; }

/* ── LE CALCUL POSÉ en colonnes h | min ── (x, y) = le haut de la 1re ligne, au trait vertical qui sépare les heures des minutes.
   o = { lignes:[{s:'−'|'+'|'', h, m, t, hB:[t, nouveau], mB:[t, nouveau]}], trait:t, res:{h, m, th, tm, coul}, taille, pas,
         entete:t (les titres « heures » / « minutes » en couleur), sep: le trait vertical pointillé }
   Un nombre « cassé » (hB / mB) est barré d'un trait fin, le nouveau écrit au-dessus, en orange (la retenue de 60 se voit). */
function duPose(c,T,x,y,o){ const {lignes=[],trait=null,res=null,taille=64,pas=96,entete=null,wH=taille*2.2,wM=taille*2.5,uniteH='h',uniteM='min'}=o;
  const yL=i=>y+i*pas;
  if(entete!=null&&T>=entete){ const z=alZ(T,entete); const yE=y-pas*.45-taille*1.1, te=Math.max(36,taille*.5); ecrire(c,'heures',x-wH*.55,yE,te*z,DU_H); ecrire(c,'minutes',x+wM*.55,yE,te*z,DU_M); }
  const nL=lignes.length+(res?1:0);
  if(entete!=null&&T>=entete){ c.save(); c.strokeStyle='rgba(248,249,250,.35)'; c.lineWidth=4; c.setLineDash([10,12]);
    c.beginPath(); c.moveTo(x,y-pas*.45); c.lineTo(x,yL(nL-1)+pas*.45); c.stroke(); c.restore(); }
  const cell=(s,xd,yy,coul,t,barre,unite,coulU)=>{ if(t!=null&&T<t) return; const z=t!=null?alZ(T,t):1;
    ecrire(c,s,xd,yy,taille*z,coul,'right'); if(unite) ecrire(c,unite,xd+taille*.16,yy+taille*.1,taille*.6*z,coulU||coul,'left');
    if(barre&&T>=barre[0]){ c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width;
      alBarreTrait(c,T,barre[0],xd-w/2,yy,w+8); if(T>=barre[0]+.3) ecrire(c,barre[1],xd-w/2,yy-taille*.86+(barre[2]||0),taille*.66*alZ(T,barre[0]+.3),DU_RET); } };
  lignes.forEach((L,i)=>{ const yy=yL(i);
    if(L.s&&(L.t==null||T>=L.t)) ecrire(c,L.s,x-wH-taille*.55,yy,taille,DU_BLANC);
    cell(String(L.h),x-wH*.42,yy,DU_BLANC,L.t,L.hB,uniteH,DU_H);
    cell(String(L.m).padStart(2,'0'),x+wM*.62,yy,DU_BLANC,L.t,L.mB,uniteM,DU_M); });
  if(trait!=null&&T>=trait){ const yt=yL(lignes.length)-pas*.5; segCraie(c,x-wH-taille*.95,yt,x+wM+taille*.5,yt,borne01((T-trait)/.4),DU_BLANC,7); }
  if(res){ const yy=yL(lignes.length);
    if(res.th!=null&&T>=res.th) cell(String(res.h),x-wH*.42,yy,res.coul||DU_OK,res.th,res.hB,uniteH,DU_H);
    if(res.tm!=null&&T>=res.tm) cell(String(res.m).padStart(2,'0'),x+wM*.62,yy,res.coul||DU_OK,res.tm,res.mB,uniteM,DU_M); } }

/* ── Un personnage du métier : copie de alPerso (films/6e-algebre-paysage.js, lot 5) ── (x, yBas) = les pieds, s = l'échelle
   (1 → 360 px de haut). o = { peau, cheveux, coiffure ('court' | 'chignon' | 'long' | 'queue' | 'boucles'), haut, bas, tablier,
   chaussures, bras ('bas' | 'leve' | 'montre'), T, outil(c, xMain, yMain), tete(c) (repère : centre (0, −286), rayon 35) } */
function duPerso(c,x,yBas,s=1,o={}){ const {peau='#c68e5a',cheveux='#212529',coiffure='court',haut='#4dabf7',bas='#343a40',tablier=null,
    chaussures='#212529',bras='bas',T=0,outil=null,tete=null,corps=null}=o;
  c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle=bas; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle=chaussures; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  if(coiffure==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-40,-306,80,96,22); c.fill(); }
  const b=Math.sin(T*2)*6, hd=bras==='leve'?[70,-330+b]:bras==='montre'?[110,-215+b]:[48,-140+b*.3];
  c.strokeStyle=haut; c.lineWidth=17; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-62,-180); c.lineTo(-44,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); if(bras==='bas') c.lineTo(52,-185); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(-36,-212,72,172,10); c.fill(); c.stroke();
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(-22,-150,44,30,5); c.fill();
    c.strokeStyle=tablier; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-212); c.lineTo(-20,-250); c.moveTo(30,-212); c.lineTo(20,-250); c.stroke(); }
  if(corps) corps(c);
  c.fillStyle=peau; c.fillRect(-9,-262,18,14); c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-296,37,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill();
  if(coiffure==='chignon'){ c.beginPath(); c.arc(0,-330,20,0,7); c.fill(); }
  if(coiffure==='queue'){ c.beginPath(); c.ellipse(36,-292,12,30,-.4,0,7); c.fill(); }
  if(coiffure==='boucles'){ for(let k=0;k<7;k++){ const a=Math.PI*(1.05+k*.15); c.beginPath(); c.arc(Math.cos(a)*36,-292+Math.sin(a)*36,14,0,7); c.fill(); } }
  if(coiffure==='long'){ c.fillRect(-40,-300,12,70); c.fillRect(28,-300,12,70); }
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-283,4,5,0,0,7); c.ellipse(12,-283,4,5,0,0,7); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-268,10,.15*Math.PI,.85*Math.PI); c.stroke();
  if(tete) tete(c);
  c.fillStyle=peau; c.beginPath(); c.arc(-44,-140,12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  if(outil) outil(c,hd[0],hd[1]);
  c.restore(); }

/* Une montre / un afficheur numérique : (x, y) = le centre, texte en vert d'écran ; z = zoom */
function duEcran(c,s,x,y,taille=60,{z=1,coul='#8ce99a',fond='#0b1a12',bord='#adb5bd'}={}){ if(z<=0) return; const k=Math.min(1.15,z);
  c.save(); c.translate(x,y); c.scale(k,k); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+48, h=taille*1.45;
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=6; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,16); c.fill(); c.stroke();
  ecrire(c,s,0,2,taille,coul); c.restore(); }

/* La fin des shorts : finShortAl / majFinAl (films/6e-algebre.js) ; jamais de légende vide : alSansVide. */

/* Un nombre à virgule dit en plusieurs mots (« zéro virgule soixante-quinze ») a une marque par mot, toutes au même texte (« 0,75 ») :
   voixDe n'en saute qu'une. Appelé en tête des films « decimale » (AVANT tout dit / k), ceci les fusionne en UNE marque (la première).
   ⚠ Les numéros de mots (k) se comptent APRÈS la fusion (duree-ctl/mots.js … fus). */
function duFusionnerDecimaux(){ const CL=(window.CUES||{})[VIDEO]||{};
  for(const k in CL){ const res=[]; for(const [t,w] of CL[k]){ const s=w.trim(), der=res[res.length-1];
      if(der&&/^\d+,\d+$/.test(s)&&der[1].trim()===s) continue; res.push([t,w]); } CL[k]=res; } }
