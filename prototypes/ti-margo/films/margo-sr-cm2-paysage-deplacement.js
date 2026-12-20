/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 105 : « Les colis de la pilote de drone », 19/12/2026 (mère n° 19).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-deplacement-paysage.json.
   Léonie, pilote de drone : de (1 ; 1), → 3 puis ↑ 2, arrivée (4 ; 3) ; vers la droite ou le haut j'ajoute, vers la gauche ou le bas j'enlève.
   Q1 de (2 ; 1) à (5 ; 4) : quel déplacement ? → C 3 vers la droite, 3 vers le haut ; Q2 de (6 ; 5), ← 2 puis ↓ 3 → B (4 ; 2).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR105P). Champs vus d'en haut : carreau 90, origine (-40, 640) ; questions : carreau 64, origine (-60, 610).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR105P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR105P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR105P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR105P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR105P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR105P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR105P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR105P(c,txt,0,0,taille,'','',false); texteSR105P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR105P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR105P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function polySR105P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR105P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR105P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR105P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR105P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* LE REPÈRE : origine (ox, oy), carreau s, n carreaux vers la droite, m vers le haut ; axes fléchés, nombres sous l'axe du bas et à gauche */
function repereSR105P(c,ox,oy,s,n,m,{trait='#adb5bd',axe='#343a40',num='#343a40'}={}){ c.save(); c.lineCap='round';
  c.strokeStyle=trait; c.lineWidth=2.5; for(let i=1;i<=n;i++){ c.beginPath(); c.moveTo(ox+i*s,oy); c.lineTo(ox+i*s,oy-m*s-s*.2); c.stroke(); }
  for(let j=1;j<=m;j++){ c.beginPath(); c.moveTo(ox,oy-j*s); c.lineTo(ox+n*s+s*.2,oy-j*s); c.stroke(); }
  c.strokeStyle=axe; c.fillStyle=axe; c.lineWidth=5; const X=ox+n*s+s*.5, Y=oy-m*s-s*.5;
  c.beginPath(); c.moveTo(ox,oy); c.lineTo(X,oy); c.moveTo(ox,oy); c.lineTo(ox,Y); c.stroke();
  c.beginPath(); c.moveTo(X+14,oy); c.lineTo(X-6,oy-11); c.lineTo(X-6,oy+11); c.closePath(); c.fill(); c.beginPath(); c.moveTo(ox,Y-14); c.lineTo(ox-11,Y+6); c.lineTo(ox+11,Y+6); c.closePath(); c.fill();
  c.fillStyle=num; c.font=`800 ${s*.38}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=n;i++) c.fillText(String(i),i?ox+i*s:ox-s*.26,oy+s*.4); for(let j=1;j<=m;j++) c.fillText(String(j),ox-s*.36,oy-j*s); c.restore(); }
/* Une flèche de (x1, y1) vers (x2, y2), tracée jusqu'à la fraction k */
function flecheSR105P(c,x1,y1,x2,y2,coul,k=1,lw=9){ if(k<=0) return; const x=x1+(x2-x1)*k, y=y1+(y2-y1)*k, a=Math.atan2(y2-y1,x2-x1); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*lw,y-Math.sin(a)*lw); c.stroke(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(lw*1.2,0); c.lineTo(-lw*1.6,-lw*1.5); c.lineTo(-lw*1.6,lw*1.5); c.closePath(); c.fill(); c.restore(); }
/* Un point sur un croisement (rond blanc bordé) */
function pointSR105P(c,x,y,coul,r=11){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r+4,0,7); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
/* Le drone vu d'en haut, son colis au centre = (x, y) ; t fait tourner les hélices */
function droneSR105P(c,x,y,s,t=0){ c.save(); c.translate(x,y); c.strokeStyle='#343a40'; c.lineWidth=s*.08; c.beginPath(); c.moveTo(-s*.42,-s*.42); c.lineTo(s*.42,s*.42); c.moveTo(s*.42,-s*.42); c.lineTo(-s*.42,s*.42); c.stroke();
  for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ c.fillStyle='rgba(173,181,189,.55)'; c.beginPath(); c.arc(a*s*.42,b*s*.42,s*.24,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=s*.04; c.beginPath(); const r=t*20; c.moveTo(a*s*.42+Math.cos(r)*s*.22,b*s*.42+Math.sin(r)*s*.22); c.lineTo(a*s*.42-Math.cos(r)*s*.22,b*s*.42-Math.sin(r)*s*.22); c.stroke(); }
  c.fillStyle='#c0874f'; c.fillRect(-s*.2,-s*.2,s*.4,s*.4); c.strokeStyle='#8a5a2b'; c.lineWidth=s*.04; c.strokeRect(-s*.2,-s*.2,s*.4,s*.4); c.beginPath(); c.moveTo(0,-s*.2); c.lineTo(0,s*.2); c.stroke(); c.restore(); }
/* Une maison vue de face (le village livré), posée au-dessus de (x, y) */
function maisonSR105P(c,x,y,s){ c.fillStyle='#fff3bf'; c.fillRect(x-s*.3,y-s*.62,s*.6,s*.4); c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-s*.4,y-s*.6); c.lineTo(x,y-s*.92); c.lineTo(x+s*.4,y-s*.6); c.closePath(); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(x-s*.07,y-s*.42,s*.14,s*.2); }

FILMS['deplacement']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.17,"01-decrire":9.195,"02-ajouter":6.205,"03-enlever":3.17,"04-question":21.665,"04b-reponse":12.465,"05-question":19.515,"05b-reponse":14.555,"06-appris":8.75,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-decrire":1.2,"02-ajouter":1.2,"03-enlever":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['deplacement'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-decrire'), m2=M('02-ajouter'), m3=M('03-enlever'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Léonie')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const VIOLET='#7048e8', X0=-40, Y0=640, S=90, pt=(i,j)=>[X0+i*S,Y0-j*S], QX=-60, QY=610, QS=64, cq=(i,j)=>[QX+i*QS,QY-j*QS], pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const CHAMP=(c,w)=>{ c.fillStyle='#b2f2bb'; c.fillRect(-120,0,w,720); c.fillStyle='rgba(47,158,68,.18)'; for(let k=0;k<12;k++) c.fillRect(-120+k*110,0,55,720); };
  const le=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR105P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR105P(c,T,mA('compte'),'je compte les carreaux',-60,200,54,CR,1180);
      ligneSR105P(c,T,mA("j'ajoute"),`→ ou ↑ : j'ajoute`,-60,350,58,CRAIE.jaune,1180);
      ligneSR105P(c,T,mA("j'enlève"),`← ou ↓ : j'enlève`,-60,500,58,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, t6=rep?p2('six'):1e9, t5=rep?p2('cinq'):1e9, ta=rep?p2('Arrivée'):1e9; /* question 2 : de (6 ; 5), ← 2 puis ↓ 3 */
      CHAMP(c,640); repereSR105P(c,QX,QY,QS,6,5); const D=cq(6,5), M=cq(4,5), Ar=cq(4,2);
      flecheSR105P(c,...D,...M,ROSE,rep?pr(T,t6):0,8); flecheSR105P(c,...M,...Ar,VIOLET,rep?pr(T,t5):0,8); pointSR105P(c,...D,BLEU);
      if(T>=ta) pointSR105P(c,...Ar,VERT); const kd=pr(T,ta,1.4); droneSR105P(c,...(kd<.5?le(D,M,kd*2):le(M,Ar,(kd-.5)*2)),QS*.9,T);
      et(n2('drone'),`départ (6${NBSP};${NBSP}5)`,200,50,38,BLEU,{fond:'#fff',maxW:600});
      if(!rep){ et(n2('gauche'),'← 2',QX+4.5*QS,QY-5.95*QS,30,ROSE,{fond:'#fff'}); /* corr-3 (20/12) : loin de l'hélice du drone ; étiquettes de droite à ≥ 12 px de la ligne x = 6 et du bord */ et(n2('bas'),'↓ 3',428,QY-3.5*QS,32,VIOLET,{fond:'#fff',maxW:160}); }
      else { /* 19/12 : « 5 − 3 = 2 » plus bas, il cachait le départ (6 ; 5) */ et(t6,'6 − 2 = 4',428,216,34,ROSE,{fond:'#fff',maxW:150}); /* corr-3b : colonne de droite en 353 → 503, loin du bout des lignes et du bord */ /* 19/12 (2) : sous le halo d'« arrivée » */ if(T>=t5) et(t5,'5 − 3 = 2',428,375,34,VIOLET,{fond:'#fff',maxW:150});
        if(T>=ta) et(ta,`arrivée (4${NBSP};${NBSP}2)`,200,140,40,VERT,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p2('tout')) et(p2('tout'),['A : tout','ajouté'],428,455,28,ROUGE,{maxW:160});
        if(T>=p2('descendant')) et(p2('descendant'),['C : ajouté','vers le bas'],430,545,28,ROUGE,{maxW:160}); /* relecture 4 (20/12) : lignes courtes, même taille que « A : tout ajouté » */ } /* 19/12 (2) : remonté, la flèche de l'axe ne le touche plus */
    } else if(T>=q1){ const rep=T>=r1, t5=rep?p1('cinq'):1e9, t4=rep?p1('quatre'):1e9; /* question 1 : de (2 ; 1) à (5 ; 4) */
      CHAMP(c,640); repereSR105P(c,QX,QY,QS,6,5); const D=cq(2,1), M=cq(5,1), Ar=cq(5,4);
      flecheSR105P(c,...D,...M,ORANGE,pr(T,t5),8); flecheSR105P(c,...M,...Ar,VERT,pr(T,t4),8);
      maisonSR105P(c,...Ar,QS*1.2); pointSR105P(c,...D,BLEU); pointSR105P(c,...Ar,VERT);
      const kd=rep?pr(T,t4+.6,1.4):0; droneSR105P(c,...(kd<.5?le(D,M,kd*2):le(M,Ar,(kd-.5)*2)),QS*.9,T);
      if(!rep){ et(n1('part'),`départ (2${NBSP};${NBSP}1)`,200,50,36,BLEU,{fond:'#fff',maxW:600}); et(n1('arriver'),`arrivée (5${NBSP};${NBSP}4)`,200,130,36,VERT,{fond:'#fff',maxW:600}); }
      else { et(t5,'5 − 2 = 3 →',200,50,40,ORANGE,{fond:'#fff',maxW:600}); if(T>=t4) et(t4,'4 − 1 = 3 ↑',200,130,40,VERT,{fond:'#fff',maxW:600});
        if(T>=p1('trop')) et(p1('trop'),['A et B :','1 carreau','de trop →'],420,420,28,ROUGE,{maxW:190}); }
    } else if(T>=l1){ CHAMP(c,1300); repereSR105P(c,X0,Y0,S,7,5); const D=pt(1,1), M=pt(4,1), Ar=pt(4,3);
      const tr=m1('trois'), td=m1('deux'), tq=m1('quatre');
      flecheSR105P(c,...D,...M,ORANGE,pr(T,tr,.9)); flecheSR105P(c,...M,...Ar,VERT,pr(T,td,.9)); pointSR105P(c,...D,BLEU); if(T>=tq) pointSR105P(c,...Ar,VERT);
      if(T>=l3){ flecheSR105P(c,...Ar,...pt(2,3),ROSE,pr(T,m3('gauche'),.6)); flecheSR105P(c,...pt(6,4),...pt(6,2),VIOLET,pr(T,m3('bas'),.6)); }
      const kd=T>=l2?1:pr(T,tr,2.4); droneSR105P(c,...(kd<.5?le(D,M,kd*2):le(M,Ar,(kd-.5)*2)),S*.85,T);
      if(T>=l3){ et(m3('gauche'),'← ou ↓',880,220,58,ROSE,{maxW:480}); et(m3("j'enlève"),`j'enlève`,880,420,58,ROSE,{lueur:1,maxW:480}); }
      else if(T>=l2){ et(m2("j'ajoute"),'→ : 1 + 3 = 4',880,220,54,ORANGE,{maxW:480}); et(m2("j'ajoute",2),'↑ : 1 + 2 = 3',880,420,54,VERT,{maxW:480}); et(m2("j'ajoute"),`j'ajoute`,880,580,44,BLEU,{lueur:1,maxW:480}); }
      else { et(m1('part'),`départ (1${NBSP};${NBSP}1)`,880,130,46,BLEU,{maxW:480}); et(tr,'→ 3',880,260,50,ORANGE,{maxW:480}); et(td,'↑ 2',880,390,50,VERT,{maxW:480}); if(T>=tq) et(tq,`arrivée (4${NBSP};${NBSP}3)`,880,540,50,ROSE,{lueur:1,maxW:480}); }
    } else { /* l'accroche : le champ, les villages */
      c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); c.fillStyle='#8ce99a'; c.fillRect(-120,470,1300,250);
      for(const [x,s] of [[760,90],[880,110],[1010,80]]) maisonSR105P(c,x,500,s);
      persoSR105P(c,200,720,.95,{peau:'#8d5524',cheveux:'#1b1b1b',coupe:'queue',haut:'#e67700',bas:'#343a40',mains:[[60,-260],[120,-260]]});
      c.fillStyle='#343a40'; c.fillRect(250,440,80,44); c.fillStyle='#fa5252'; c.beginPath(); c.arc(270,462,8,0,7); c.fill();
      const dx=560+Math.sin(T*.8)*60, dy=230+Math.sin(T*1.6)*16; droneSR105P(c,dx,dy,110,T); c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(dx,dy+22); c.lineTo(dx,dy+70); c.stroke(); c.fillStyle='#c0874f'; c.fillRect(dx-22,dy+70,44,36);
      et(m0('Léonie'),'Léonie',200,50,52,BLEU); et(m0('drone'),'pilote de drone',870,50,46,VERT,{maxW:600}); et(m0('quadrillage'),'sur un quadrillage',870,640,48,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Le drone part de (2${NBSP};${NBSP}1)`,[n1('Le'),n1('drone'),n1('part'),n1('de'),n1('deux')]),phraseE(`et doit arriver en (5${NBSP};${NBSP}4).`,[n1('et'),n1('doit'),n1('arriver'),n1('en'),n1('cinq')]),phraseE(`Quel déplacement${NBSP}?`,[n1('Quel'),n1('déplacement')])],
      ['<span class="deux">3 vers le haut,<br>4 vers la droite</span>','<span class="deux">4 vers la droite,<br>3 vers le haut</span>','<span class="deux">3 vers la droite,<br>3 vers le haut</span>'],
      [phraseE(`de 2 à 5 : 3${NBSP}vers${NBSP}la${NBSP}droite`,[p1('De'),p1('deux'),p1('à'),p1('cinq'),p1('cinq'),p1('trois')]), /* corr-3b (20/12) : « 3 vers la droite » ensemble, « droite » n'est plus seul sur sa ligne */phraseE('de 1 à 4 : je monte de 3',[p1('De',3),p1('un'),p1('à',2),p1('quatre'),p1('quatre'),p1('je'),p1('monte'),p1('de',4),p1('trois',2)])]),
    question('05-question','05b-reponse','B',[phraseE(`Le drone est en (6${NBSP};${NBSP}5).`,[n2('Le'),n2('drone'),n2('est'),n2('en'),n2('six')]),phraseE(`Il va de 2${NBSP}vers la${NBSP}gauche,`,[n2('Il'),n2('va'),n2('de'),n2('deux'),n2('la')]) /* relecture 4 : « gauche, » n'est plus seul sur sa ligne */,phraseE('puis de 3 vers le bas.',[n2('puis'),n2('de',2),n2('trois'),n2('vers',2),n2('le'),n2('bas')]),phraseE(`Où arrive-t-il${NBSP}?`,[n2('Où'),n2('arrive-t-il')])],
      [`(8${NBSP};${NBSP}8)`,`(4${NBSP};${NBSP}2)`,`(4${NBSP};${NBSP}8)`],
      [phraseE('6 − 2 = 4 ; 5 − 3 = 2',[p2('six'),p2('moins'),p2('deux'),p2('quatre'),p2('quatre'),p2('cinq'),p2('cinq'),p2('moins',2),p2('trois'),p2('trois'),p2('deux',2)]),phraseE(`arrivée : (4${NBSP};${NBSP}2)`,[p2('Arrivée'),p2('Arrivée'),p2('quatre',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Quel<br>déplacement&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les colis de la pilote de drone",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();
      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
