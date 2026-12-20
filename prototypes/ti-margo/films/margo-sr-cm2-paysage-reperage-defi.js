/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 106 : « Les capteurs du volcanologue », 19/12/2026 (mère n° 19).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-reperage-defi-paysage.json.
   Ethan, volcanologue : défi = je dessine, je compte, je vérifie ; capteurs (1 ; 1), (5 ; 1), (5 ; 5) → 4e coin du carré (1 ; 5).
   Q1 capteurs (1 ; 3) et (7 ; 3), le centre du cratère au milieu → B (4 ; 3) ; Q2 robot de (3 ; 2), → 4, ↑ 3, ← 1 → C (6 ; 5).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR106P). Repère : carreau 80, origine (-20, 650) ; questions : carreau 56, origine (-60, 600).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR106P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR106P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR106P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR106P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR106P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR106P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR106P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR106P(c,txt,0,0,taille,'','',false); texteSR106P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR106P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR106P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR106P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR106P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR106P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR106P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR106P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* LE REPÈRE : origine (ox, oy), carreau s, n carreaux vers la droite, m vers le haut ; axes fléchés, nombres sous l'axe du bas et à gauche */
function repereSR106P(c,ox,oy,s,n,m,{trait='#adb5bd',axe='#343a40',num='#343a40'}={}){ c.save(); c.lineCap='round';
  c.strokeStyle=trait; c.lineWidth=2.5; for(let i=1;i<=n;i++){ c.beginPath(); c.moveTo(ox+i*s,oy); c.lineTo(ox+i*s,oy-m*s-s*.2); c.stroke(); }
  for(let j=1;j<=m;j++){ c.beginPath(); c.moveTo(ox,oy-j*s); c.lineTo(ox+n*s+s*.2,oy-j*s); c.stroke(); }
  c.strokeStyle=axe; c.fillStyle=axe; c.lineWidth=5; const X=ox+n*s+s*.5, Y=oy-m*s-s*.5;
  c.beginPath(); c.moveTo(ox,oy); c.lineTo(X,oy); c.moveTo(ox,oy); c.lineTo(ox,Y); c.stroke();
  c.beginPath(); c.moveTo(X+14,oy); c.lineTo(X-6,oy-11); c.lineTo(X-6,oy+11); c.closePath(); c.fill(); c.beginPath(); c.moveTo(ox,Y-14); c.lineTo(ox-11,Y+6); c.lineTo(ox+11,Y+6); c.closePath(); c.fill();
  c.fillStyle=num; c.font=`800 ${s*.38}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=n;i++) c.fillText(String(i),i?ox+i*s:ox-s*.26,oy+s*.4); for(let j=1;j<=m;j++) c.fillText(String(j),ox-s*.36,oy-j*s); c.restore(); }
/* Une flèche de (x1, y1) vers (x2, y2), tracée jusqu'à la fraction k */
function flecheSR106P(c,x1,y1,x2,y2,coul,k=1,lw=9){ if(k<=0) return; const x=x1+(x2-x1)*k, y=y1+(y2-y1)*k, a=Math.atan2(y2-y1,x2-x1); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*lw,y-Math.sin(a)*lw); c.stroke(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(lw*1.2,0); c.lineTo(-lw*1.6,-lw*1.5); c.lineTo(-lw*1.6,lw*1.5); c.closePath(); c.fill(); c.restore(); }
/* Un capteur (boîtier jaune et son antenne) posé sur le croisement (x, y) */
function capteurSR106P(c,x,y,s){ c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x+s*.12,y-s*.1); c.lineTo(x+s*.12,y-s*.5); c.stroke(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(x+s*.12,y-s*.52,s*.07,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-s*.16,y-s*.16,s*.32,s*.32,4); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(x,y,s*.05,0,7); c.fill(); }
/* Le petit robot (roues et antenne) centré sur (x, y) */
function robotSR106P(c,x,y,s){ c.fillStyle='#495057'; c.beginPath(); c.arc(x-s*.2,y+s*.2,s*.1,0,7); c.arc(x+s*.2,y+s*.2,s*.1,0,7); c.fill(); c.fillStyle='#74c0fc'; c.strokeStyle='#1c7ed6'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-s*.28,y-s*.24,s*.56,s*.42,6); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x-s*.1,y-s*.05,s*.07,0,7); c.arc(x+s*.1,y-s*.05,s*.07,0,7); c.fill(); c.strokeStyle='#343a40'; c.beginPath(); c.moveTo(x,y-s*.24); c.lineTo(x,y-s*.4); c.stroke(); c.fillStyle='#fa5252'; c.beginPath(); c.arc(x,y-s*.42,s*.05,0,7); c.fill(); }

FILMS['reperage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.12,"01-methode":7.94,"02-trois-coins":9.85,"03-quatrieme":6.095,"04-question":20.395,"04b-reponse":17.255,"05-question":21.785,"05b-reponse":15.43,"06-appris":9.445,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-methode":1.2,"02-trois-coins":1.2,"03-quatrieme":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['reperage-defi'];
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
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-trois-coins'), m3=M('03-quatrieme'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Ethan')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const X0=-20, Y0=650, S=80, pt=(i,j)=>[X0+i*S,Y0-j*S], QX=-60, QY=610, QS=52, /* relecture 4 (20/12) : repère un peu plus petit, une colonne libre à droite pour les étiquettes d'erreur */ cq=(i,j)=>[QX+i*QS,QY-j*QS], pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const VIOLET='#7048e8', le=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];
  const ROCHE=(c,w)=>{ c.fillStyle='#fff4e6'; c.fillRect(-120,0,w,720); };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR106P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR106P(c,T,mA('dessine'),'1. je dessine',-60,190,56,CR,1180);
      ligneSR106P(c,T,mA('compte'),'2. je compte les carreaux',-60,330,56,CR,1180);
      ligneSR106P(c,T,mA('vérifie'),`3. je vérifie : d'abord →, ensuite ↑`,-60,470,52,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, tq=rep?p2('quatre'):1e9, ta=rep?p2('arrive'):1e9; /* question 2 : le robot */
      ROCHE(c,640); repereSR106P(c,QX,QY,QS,7,5); const D=cq(3,2), P1=cq(7,2), P2=cq(7,5), Ar=cq(6,5);
      flecheSR106P(c,...D,...P1,ORANGE,pr(T,tq,.8),7); flecheSR106P(c,...P1,...P2,VERT,pr(T,tq+.9,.8),7); flecheSR106P(c,...P2,...Ar,ROSE,pr(T,tq+1.8,.6),7);
      const kr=pr(T,ta,1.8); robotSR106P(c,...(kr<.45?le(D,P1,kr/.45):kr<.85?le(P1,P2,(kr-.45)/.4):le(P2,Ar,(kr-.85)/.15)),QS*1.2);
      et(n2('part'),`départ (3${NBSP};${NBSP}2)`,200,50,36,BLEU,{fond:'#fff',maxW:600});
      if(!rep) et(n2('gauche'),`→ 4, ↑ 3, puis ← 1`,200,130,36,ORANGE,{fond:'#fff',maxW:600});
      else { if(T>=p2('six')) et(p2('six'),'3 + 4 − 1 = 6',200,130,36,ORANGE,{fond:'#fff',maxW:600}); if(T>=p2('cinq')) et(p2('cinq'),'2 + 3 = 5',200,205,36,VERT,{fond:'#fff',maxW:600});
        if(T>=ta) et(ta,`(6${NBSP};${NBSP}5)`,420,240,40,ROSE,{lueur:1,fond:'#fff',maxW:190});
        if(T>=p2('oublie')) et(p2('oublie'),['A : oublie','le pas ←'],428,390,28,ROUGE,{maxW:168}); if(T>=p2("l'ajoute")) et(p2("l'ajoute"),['B : + 1 au','lieu de − 1'],428,520,28,ROUGE,{maxW:168}); } /* relecture 4 : étiquettes d'erreur dans la colonne de droite, plus grandes, loin du bas */
    } else if(T>=q1){ const rep=T>=r1, ts=rep?p1('sept'):1e9, tc=rep?p1('quatre',2):1e9; /* question 1 : le centre du cratère */
      ROCHE(c,640); const C1=cq(1,3), C2=cq(7,3), M=cq(4,3);
      /* 19/12 : le cœur du cratère (son centre) n'apparaît qu'avec la réponse, et le cratère s'arrête avant les capteurs */ c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(M[0],M[1],2.5*QS,1.5*QS,0,0,7); c.fill(); if(T>=tc){ c.fillStyle='rgba(250,82,82,.55)'; c.beginPath(); c.ellipse(M[0],M[1],1.4*QS,.75*QS,0,0,7); c.fill(); }
      repereSR106P(c,QX,QY,QS,7,5); capteurSR106P(c,...C1,QS*1.2); capteurSR106P(c,...C2,QS*1.2);
      if(T>=ts){ c.strokeStyle=ORANGE; c.lineWidth=5; for(let i=1;i<7;i++){ if(T<ts+i*.12) break; c.beginPath(); c.moveTo(QX+(i+.25)*QS,C1[1]); c.lineTo(QX+(i+.75)*QS,C1[1]); c.stroke(); /* relecture 4 : les 6 carreaux comptés SUR la ligne 3, entre les capteurs */ } }
      if(T>=tc){ c.fillStyle='#fff'; c.beginPath(); c.arc(...M,15,0,7); c.fill(); c.fillStyle=ROSE; c.beginPath(); c.arc(...M,11,0,7); c.fill(); }
      if(!rep){ et(n1('capteurs'),`capteurs : (1${NBSP};${NBSP}3) et (7${NBSP};${NBSP}3)`,200,50,30,BLEU,{fond:'#fff',maxW:620}); et(n1('milieu'),`le centre, pile au milieu${NBSP}?`,200,130,34,ROSE,{lueur:1,fond:'#fff',maxW:620}); }
      else { et(ts,'de 1 à 7 : 6 carreaux',200,50,34,ORANGE,{fond:'#fff',maxW:620}); if(T>=p1('moitié')) et(p1('moitié'),'moitié : 6 ÷ 2 = 3',200,120,34,VERT,{fond:'#fff',maxW:620});
        if(T>=p1("j'avance")) et(p1("j'avance"),'1 + 3 = 4',200,190,34,BLEU,{fond:'#fff',maxW:620}); if(T>=tc) et(tc,`(4${NBSP};${NBSP}3)`,M[0],M[1]-48,32,ROSE,{fond:'#fff'});
        if(T>=p1('oublie')) et(p1('oublie'),['A : oublie','le départ 1'],428,330,28,ROUGE,{maxW:168}); if(T>=p1('double')) et(p1('double'),['C : double','la hauteur'],428,560,28,ROUGE,{maxW:168}); } /* relecture 4 : idem */
    } else if(T>=l2){ ROCHE(c,1300); repereSR106P(c,X0,Y0,S,7,6); const A1=pt(1,1), A2=pt(5,1), A3=pt(5,5), A4=pt(1,5);
      const t1=m2('un'), t2=m2('cinq'), t3=m2('cinq',2), td=m2('dessinent');
      c.strokeStyle=ORANGE; c.lineWidth=7; c.lineCap='round'; if(T>=td){ const k=pr(T,td,1.2); c.beginPath(); c.moveTo(...A1); c.lineTo(...le(A1,A2,Math.min(1,k*2))); if(k>.5) c.lineTo(...le(A2,A3,(k-.5)*2)); c.stroke(); }
      if(T>=l3){ c.save(); c.setLineDash([14,10]); c.strokeStyle=VIOLET; c.lineWidth=5; c.beginPath(); c.moveTo(...A1); c.lineTo(...le(A1,A4,pr(T,m3('au-dessus'),.9))); c.stroke(); c.beginPath(); c.moveTo(...A3); c.lineTo(...le(A3,A4,pr(T,m3('hauteur'),.9))); c.stroke(); c.restore(); }
      for(const [p,t] of [[A1,t1],[A2,t2],[A3,t3]]) if(T>=t) capteurSR106P(c,...p,S*1.1);
      if(T>=l3&&T>=m3('cinq')) capteurSR106P(c,...A4,S*1.1);
      if(T>=t1) et(t1,`(1${NBSP};${NBSP}1)`,A1[0]+20,A1[1]+47,26,BLEU,{fond:'#fff'}); if(T>=t2) et(t2,`(5${NBSP};${NBSP}1)`,A2[0]+20,A2[1]+47,26,BLEU,{fond:'#fff'}); if(T>=t3) et(t3,`(5${NBSP};${NBSP}5)`,A3[0]+80,A3[1]-34,26,BLEU,{fond:'#fff'});
      if(T>=l3){ et(m3('au-dessus'),['au-dessus du 1er :','1er nombre 1'],880,170,40,VIOLET,{maxW:480}); et(m3('hauteur'),['à la hauteur du 3e :','2e nombre 5'],880,340,40,VIOLET,{maxW:480});
        if(T>=m3('cinq')){ et(m3('cinq'),`(1${NBSP};${NBSP}5)`,880,520,58,ROSE,{lueur:1,maxW:480}); et(m3('cinq'),`(1${NBSP};${NBSP}5)`,A4[0]+80,A4[1]-34,26,ROSE,{fond:'#fff'}); } } /* corr-3b (20/12) : (1 ; 5) à droite de l'antenne comme (5 ; 5), plus sur la boule rouge ; (1 ; 1) et (5 ; 1) plus bas, loin des capteurs */
      else { et(m2('exemple'),'un exemple',880,150,46,BLEU,{maxW:480}); et(td,['trois coins','d\'un carré'],880,340,50,ORANGE,{lueur:1,maxW:480}); }
    } else if(T>=l1){ /* la méthode du défi */
      ligneSR106P(c,T,m1('défi'),'Défi de repérage :',-60,150,60,CRAIE.jaune,1180);
      ligneSR106P(c,T,m1('dessine'),'1. je dessine sur le quadrillage',-60,300,52,CR,1180);
      ligneSR106P(c,T,m1('compte'),'2. je compte les carreaux',-60,430,52,CR,1180);
      ligneSR106P(c,T,m1('vérifie'),'3. je vérifie mes coordonnées',-60,560,52,CR,1180);
    } else { /* l'accroche : le volcan */
      c.fillStyle='#ffd8a8'; c.fillRect(-120,0,1300,720); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(520,560); c.lineTo(760,200); c.lineTo(900,200); c.lineTo(1180,560); c.closePath(); c.fill();
      c.fillStyle='#fa5252'; c.beginPath(); c.ellipse(830,204,70,14,0,0,7); c.fill(); for(let k=0;k<5;k++){ const u=((T*30+k*40)%200)/200, y=170-u*100; c.fillStyle=`rgba(73,80,87,${.5*(1-u*.5)})`; c.beginPath(); c.arc(830+Math.sin(T+k)*30,y,24+u*26,0,7); c.fill(); } /* corr-3 (20/12) : la fumée reste dans le tableau, loin de « volcanologue » */
      c.fillStyle='#5c3d1e'; c.fillRect(-120,560,1300,160);
      persoSR106P(c,200,720,.95,{peau:'#e0ac69',cheveux:'#3b2314',haut:'#f76707',bas:'#f76707',bottes:1,mains:[[80,-200],[130,-210]]});
      capteurSR106P(c,330,530,80); capteurSR106P(c,700,540,70);
      et(m0('Ethan'),'Ethan',200,50,52,BLEU); et(m0('volcanologue'),'volcanologue',520,60,46,ROUGE,{maxW:500}); et(m0('capteurs'),'des capteurs',460,420,40,ORANGE,{fond:'#fff',maxW:400}); et(m0('repère'),'sur un repère',870,640,48,BLEU,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Deux capteurs sont en (1${NBSP};${NBSP}3) et en (7${NBSP};${NBSP}3).`,[n1('Deux'),n1('capteurs'),n1('sont'),n1('en'),n1('un'),n1('et'),n1('en',2),n1('sept')]),phraseE('Le centre du cratère est pile au milieu.',[n1('Le'),n1('centre'),n1('du'),n1('cratère'),n1('est'),n1('pile'),n1('au'),n1('milieu')]),phraseE(`Quelles sont ses coordonnées${NBSP}?`,[n1('Quelles'),n1('sont',2),n1('ses'),n1('coordonnées')])],
      [`(3${NBSP};${NBSP}3)`,`(4${NBSP};${NBSP}3)`,`(4${NBSP};${NBSP}6)`],
      [phraseE('de 1 à 7 : 6 carreaux',[p1('De'),p1('un'),p1('à'),p1('sept'),p1('sept'),p1('six'),p1('carreaux')]),phraseE('moitié : 3 ; 1 + 3 = 4',[p1('moitié'),p1('moitié'),p1('trois'),p1('trois'),p1('un',2),p1('un',2),p1('trois',2),p1('trois',2),p1('quatre')]),phraseE(`centre : (4${NBSP};${NBSP}3)`,[p1('centre'),p1('centre'),p1('quatre',2)])]),
    question('05-question','05b-reponse','C',[phraseE(`Le robot d'Ethan part de (3${NBSP};${NBSP}2).`,[n2('Le'),n2('robot'),n2("d'Ethan"),n2('part'),n2('de'),n2('trois')]),phraseE('Il va de 4 vers la droite,',[n2('Il'),n2('va'),n2('de',2),n2('quatre'),n2('vers'),n2('la'),n2('droite')]),phraseE('de 3 vers le haut,',[n2('de',3),n2('trois',2),n2('vers',2),n2('le',2),n2('haut')]),phraseE(`puis d'un${NBSP}vers la${NBSP}gauche.`,[n2('puis'),n2("d'un"),n2('la',2)]) /* relecture 4 : « gauche. » n'est plus seul sur sa ligne */,phraseE(`Où arrive-t-il${NBSP}?`,[n2('Où'),n2('arrive-t-il')])],
      [`(7${NBSP};${NBSP}5)`,`(8${NBSP};${NBSP}5)`,`(6${NBSP};${NBSP}5)`],
      [phraseE('3 + 4 − 1 = 6',[p2('Trois'),p2('plus'),p2('quatre'),p2('moins'),p2('un'),p2('six'),p2('six')]),phraseE('2 + 3 = 5',[p2('deux'),p2('plus',2),p2('trois',2),p2('cinq'),p2('cinq')]),phraseE(`arrivée : (6${NBSP};${NBSP}5)`,[p2('arrive'),p2('arrive'),p2('six',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Défi de<br>repérage&nbsp;!');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les capteurs du volcanologue",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
