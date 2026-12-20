/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 102 : « Le plan de l'agent de voyages », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-cases-quadrillage-paysage.json.
   Sacha, agent de voyages : un plan quadrillé, colonnes D → H (lettres en haut), lignes 1 → 5 (nombres à gauche, 1 en bas) ; la case E3.
   Q1 la statue du lion : quelle case ? → C F2 ; Q2 musée G5, fontaine G2 : en commun ? → A la même colonne.
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR102P). Plan : case 100 px, coin haut gauche (-50, 140).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR102P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR102P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR102P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR102P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR102P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR102P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR102P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR102P(c,txt,0,0,taille,'','',false); texteSR102P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR102P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR102P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR102P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR102P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR102P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR102P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR102P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* LE PLAN QUADRILLÉ : colonnes D → H, lignes 1 → 5 ; teinte(col, ligne) → couleur ou null ; lettres / nombres affichés ou non */
function planSR102P(c,x0,y0,s,{teinte=()=>null,lettres=true,nombres=true}={}){ c.fillStyle='#f4fce3'; c.fillRect(x0,y0,5*s,5*s);
  c.fillStyle='#ced4da'; c.fillRect(x0,y0+2.42*s,5*s,.16*s); c.fillRect(x0+1.42*s,y0,.16*s,5*s);
  for(let i=0;i<5;i++) for(let r=1;r<=5;r++){ const t=teinte(i,r); if(t){ c.fillStyle=t; c.fillRect(x0+i*s,y0+(5-r)*s,s,s); } }
  c.strokeStyle='#495057'; c.lineWidth=3; for(let k=0;k<=5;k++){ c.beginPath(); c.moveTo(x0+k*s,y0); c.lineTo(x0+k*s,y0+5*s); c.stroke(); c.beginPath(); c.moveTo(x0,y0+k*s); c.lineTo(x0+5*s,y0+k*s); c.stroke(); }
  c.font=`800 ${s*.42}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  if(lettres){ c.fillStyle='#1c7ed6'; for(let i=0;i<5;i++) c.fillText('DEFGH'[i],x0+(i+.5)*s,y0-s*.32); }
  if(nombres){ c.fillStyle='#e67700'; for(let r=1;r<=5;r++) c.fillText(String(r),x0-s*.32,y0+(5-r+.5)*s); } }
/* relecture 4 (20/12) : une vraie tête de lion (crinière en festons, oreilles, museau) sur son socle, entière dans sa case */
function lionSR102P(c,x,y,s){ c.fillStyle='#868e96'; c.fillRect(x-s*.3,y+s*.22,s*.6,s*.16); c.fillStyle='#adb5bd'; c.fillRect(x-s*.22,y+s*.17,s*.44,s*.07);
  const hy=y-s*.05; c.fillStyle='#b35c00'; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.arc(x+Math.cos(a)*s*.24,hy+Math.sin(a)*s*.24,s*.07,0,7); c.fill(); }
  c.beginPath(); c.arc(x,hy,s*.25,0,7); c.fill(); c.fillStyle='#ffc078'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*s*.11,hy-s*.12,s*.05,0,7); c.fill(); }
  c.beginPath(); c.arc(x,hy+s*.01,s*.15,0,7); c.fill(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(x,hy+s*.07,s*.08,s*.055,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(x+d*s*.055,hy-s*.03,s*.022,0,7); c.fill(); } c.beginPath(); c.moveTo(x-s*.03,hy+s*.035); c.lineTo(x+s*.03,hy+s*.035); c.lineTo(x,hy+s*.065); c.closePath(); c.fill(); }
function museeSR102P(c,x,y,s){ c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(x-s*.38,y-s*.12); c.lineTo(x,y-s*.38); c.lineTo(x+s*.38,y-s*.12); c.closePath(); c.fill(); c.fillStyle='#dee2e6'; c.fillRect(x-s*.34,y-s*.1,s*.68,s*.42);
  c.fillStyle='#868e96'; for(let k=-2;k<=2;k++) c.fillRect(x+k*s*.14-s*.03,y-s*.06,s*.06,s*.32); }
function fontaineSR102P(c,x,y,s){ c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(x,y+s*.18,s*.36,s*.14,0,0,7); c.fill(); c.strokeStyle='#1c7ed6'; c.lineWidth=s*.05; for(const d of [-1,1]){ c.beginPath(); c.moveTo(x,y+s*.1); c.quadraticCurveTo(x+d*s*.18,y-s*.4,x+d*s*.3,y+s*.08); c.stroke(); } }

FILMS['cases-quadrillage']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.06,"01-colonnes-lignes":4.935,"02-case":8.99,"03-ordre":4.555,"04-question":12.435,"04b-reponse":8.745,"05-question":16.555,"05b-reponse":9.74,"06-appris":11.905,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-colonnes-lignes":1.2,"02-case":1.2,"03-ordre":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['cases-quadrillage'];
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
  const m0=M('00-accroche'), m1=M('01-colonnes-lignes'), m2=M('02-case'), m3=M('03-ordre'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Sacha')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const X0=-20, Y0=140, S=100, /* 19/12 : plans décalés à droite, les numéros de ligne ne sont plus coupés par le cadre */ ctr=(i,r)=>[X0+(i+.5)*S,Y0+(5-r+.5)*S], QX=-62, QY=150, QS=66, /* 19/12 (2) : plan plus petit, les étiquettes de droite ne mordent plus la colonne H */ cq=(i,r)=>[QX+(i+.5)*QS,QY+(5-r+.5)*QS];
  const VERTC='rgba(105,219,124,.5)', ORC='rgba(255,169,77,.5)', ROSEC='rgba(240,101,149,.8)';
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR102P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR102P(c,T,mA('case'),'case = lettre de la colonne, puis nombre de la ligne',-60,200,46,CRAIE.jaune,1180);
      ligneSR102P(c,T,mA('lettre',2),'même lettre : même colonne',-60,350,52,CR,1180);
      ligneSR102P(c,T,mA('nombre',2),'même nombre : même ligne',-60,500,52,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : musée G5, fontaine G2 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      planSR102P(c,QX,QY,QS,{teinte:(i,l)=>rep&&T>=p2('colonne')&&i===3?VERTC:null}); museeSR102P(c,...cq(3,5),QS); fontaineSR102P(c,...cq(3,2),QS); /* relecture 4 : musée et fontaine entiers dans leur case */
      et(n2('musée'),'musée : G5',90,676,32,BLEU,{fond:'#fff'}); et(n2('fontaine'),'fontaine : G2',330,676,32,BLEU,{fond:'#fff'});
      if(!rep) et(n2('commun'),`en commun${NBSP}?`,200,60,40,ROSE,{lueur:1,maxW:560}); /* corr-3 (20/12) : halo loin du cadre haut */
      else { et(p2('lettre'),'même lettre G : même colonne',200,60,36,VERT,{lueur:1,maxW:540}); /* corr-3 : loin du cadre haut et du bord gauche */
        if(T>=p2("l'une")) et(p2("l'une"),`l'une au-dessus de l'autre`,200,576,36,VERT,{maxW:600}); /* relecture 4 : sur une ligne, sous le plan, à la taille des autres */
        if(T>=p2('confond')) et(p2('confond'),['B : lettre','≠ nombre'],396,450,32,ROUGE,{maxW:220}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : la statue du lion */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      const tc=rep?p1('Colonne'):1e9, tl=rep?p1('ligne'):1e9, tf=rep?p1('F',2):1e9;
      planSR102P(c,QX,QY,QS,{teinte:(i,l)=>T>=tf&&i===2&&l===2?ROSEC:T>=tl&&l===2?ORC:T>=tc&&i===2?VERTC:null}); lionSR102P(c,...cq(2,2),QS);
      if(!rep) et(n1('quelle'),`dans quelle case${NBSP}?`,200,660,40,ROSE,{lueur:1,maxW:600}); /* corr-3b : halo loin du cadre du bas */
      else { et(p1('Colonne'),'colonne F, puis ligne 2',200,676,36,VERT,{maxW:600}); if(T>=tf) et(tf,'F2',392,150,52,ROSE,{lueur:1,fond:'#fff'});
        if(T>=p1('premier')) et(p1('premier'),['A : nombre','en premier'],396,300,32,ROUGE,{maxW:220}); /* relecture 4 : lignes courtes, plus de texte rétréci */
        if(T>=p1('trompe')) et(p1('trompe'),['B : erreur','de ligne'],396,450,32,ROUGE,{maxW:220}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720);
      const tc=T>=l2?m2('E'):1e9, tl=T>=l2?m2('trois'):1e9, te=T>=l2?m2('E',2):1e9;
      planSR102P(c,X0,Y0,S,{lettres:T>=m1('lettre'),nombres:T>=m1('nombre'),teinte:(i,l)=>T>=te&&i===1&&l===3?ROSEC:T>=tl&&l===3?ORC:T>=tc&&i===1?VERTC:null});
      if(T>=te) et(te,'E3',ctr(1,3)[0],ctr(1,3)[1],40,ROSE,{fond:'#fff'});
      if(T>=l3){ et(m3('lettre'),[`1. d'abord la lettre`,'de la colonne'],880,220,44,BLEU,{maxW:480}); et(m3('nombre'),['2. ensuite le nombre','de la ligne'],880,440,44,ORANGE,{lueur:1,maxW:480}); }
      else if(T>=l2){ et(m2('E'),'colonne E',880,170,48,VERT,{maxW:480}); et(m2('trois'),'ligne 3',880,340,48,ORANGE,{maxW:480}); et(m2('E',2),'la case E3',880,510,54,ROSE,{lueur:1,maxW:480}); }
      else { et(m1('lettre'),['chaque colonne :','une lettre'],880,220,46,BLEU,{maxW:480}); et(m1('nombre'),['chaque ligne :','un nombre'],880,440,46,ORANGE,{maxW:480}); }
    } else { /* l'accroche : l'agence de voyages */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; c.fillRect(420,90,300,200); c.fillStyle='#74c0fc'; c.fillRect(430,100,280,180);
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(640,150,30,0,7); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(430,280); c.lineTo(530,190); c.lineTo(620,280); c.closePath(); c.fill();
      persoSR102P(c,200,720,.95,{peau:'#e0ac69',cheveux:'#3b2314',haut:'#1c7ed6',bas:'#343a40',mains:[[130,-250],[190,-240]]});
      c.fillStyle='#a9713a'; c.fillRect(-120,520,1300,40); c.fillStyle='#8a5a2b'; c.fillRect(-120,560,1300,160);
      c.save(); c.translate(780,330); c.rotate(-.05); planSR102P(c,0,0,36,{}); c.restore();
      et(m0('Sacha'),'Sacha',200,50,52,BLEU); et(m0('agent'),'agent de voyages',870,50,44,VERT,{maxW:600}); et(m0('quadrillé'),'un plan quadrillé',870,640,48,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Dans quelle case est la statue du lion${NBSP}?`,[n1('Dans'),n1('quelle'),n1('case'),n1('est'),n1('la'),n1('statue'),n1('du'),n1('lion')])],
      ['2F','F3','F2'],
      [phraseE('colonne F,',[p1('Colonne'),p1('F')]),phraseE('ligne 2 : F2',[p1('ligne'),p1('deux'),p1('deux'),p1('F',2)])] /* corr-3b : « F2 » n'est plus seul sur sa ligne */),
    question('05-question','05b-reponse','A',[phraseE('Le musée est en G5, la fontaine en G2.',[n2('Le'),n2('musée'),n2('est'),n2('en'),n2('G'),n2('la'),n2('fontaine'),n2('en',2),n2('G',2)]),phraseE(`Qu'ont-elles en commun${NBSP}?`,[n2("Qu'ont-elles"),n2('en',3),n2('commun')])],
      ['<span class="deux">la même colonne</span>','<span class="deux">la même ligne</span>','<span class="deux">rien du tout</span>'],
      [phraseE('même lettre G :',[p2('Même'),p2('lettre'),p2('G'),p2('G')]),phraseE('même colonne',[p2('même',2),p2('colonne')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Quelle<br>case&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le plan de l'agent de voyages",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
