/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 37 : « Le courrier de la concierge », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-defi-paysage.json.
   96 + 84 = 180 lettres, par paquets de 12 : 180 ÷ 12 = 15 ; je vérifie : 12 × 15 = 180.
   Q1 : 3 journaux × 120 boîtes, paquets de 40 : A 9, B 3, C 360 → A. Q2 : 9 ampoules à 15 €, 3 immeubles : A 135, B 45, C 405 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV37P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV37P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV37P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV37P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV37P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  if(gilet){ c.fillStyle=gilet; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,190,24); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-61,-290,122,18); c.fillRect(-61,-245,122,18); c.fillRect(-42,-384,14,94); c.fillRect(28,-384,14,94); c.beginPath(); c.moveTo(0,-382); c.lineTo(0,-197); c.stroke(); }
  if(rayures){ c.fillStyle=rayures; for(let k=-2;k<3;k++) c.fillRect(k*19-4,-304,8,186); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Une LETTRE, (x, y) = le centre, w */
function lettreDV37P(c,x,y,w,k=0){ const h=w*.64; c.fillStyle=['#ffffff','#fff3bf','#e7f5ff'][k%3]; c.strokeStyle='#5c636a'; c.lineWidth=Math.max(2,w*.04); c.lineJoin='round'; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x,y+h*.1); c.lineTo(x+w/2,y-h/2); c.stroke(); }
/* Un PAQUET de lettres ficelé, (x, y) = le centre, w ; n = écrit dessus */
function paquetDV37P(c,x,y,w,n='',{lueur=0}={}){ const h=w*.62; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-10,y-h/2-10,w+20,h+20,14); c.fill(); } for(let k=3;k>=0;k--){ c.fillStyle=k?'#dee2e6':'#fff'; c.strokeStyle='#5c636a'; c.lineWidth=Math.max(2,w*.02); c.beginPath(); c.rect(x-w/2+k*w*.025,y-h/2+w*.06-k*w*.03,w*.92,h*.86); c.fill(); c.stroke(); } c.strokeStyle='#c92a2a'; c.lineWidth=w*.045; c.beginPath(); c.moveTo(x-w/2,y+w*.04); c.lineTo(x+w*.42,y+w*.04); c.moveTo(x-w*.04,y-h/2+w*.06); c.lineTo(x-w*.04,y+h*.46); c.stroke(); if(n){ c.fillStyle='#fff9db'; c.strokeStyle='#c92a2a'; c.lineWidth=w*.025; c.beginPath(); c.arc(x-w*.04,y+w*.04,w*.2,0,7); c.fill(); c.stroke(); ecrire(c,n,x-w*.04,y+w*.05,w*.22,'#c92a2a'); } }
/* Un JOURNAL plié ; un PAQUET de journaux ficelé */
function journalDV37P(c,x,y,w){ const h=w*1.2; c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,w*.04); c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.fill(); c.stroke(); c.fillStyle='#212529'; c.fillRect(x-w*.38,y-h*.4,w*.76,h*.12); c.fillStyle='#74c0fc'; c.fillRect(x-w*.38,y-h*.2,w*.34,h*.28); c.fillStyle='#adb5bd'; for(let k=0;k<3;k++) c.fillRect(x+w*.04,y-h*.2+k*h*.11,w*.34,h*.05); for(let k=0;k<3;k++) c.fillRect(x-w*.38,y+h*.16+k*h*.1,w*.76,h*.05); }
function liasseDV37P(c,x,yBas,w,n){ const h=w*.72; c.strokeStyle='#495057'; c.lineWidth=Math.max(1.5,w*.018); for(let k=0;k<8;k++){ c.fillStyle=k%2?'#f1f3f5':'#ced4da'; c.beginPath(); c.roundRect(x-w/2+(k%2)*2,yBas-(k+1)*h/8,w-4,h/8,2); c.fill(); c.stroke(); } c.strokeStyle='#1971c2'; c.lineWidth=w*.06; c.beginPath(); c.moveTo(x-w*.3,yBas); c.lineTo(x-w*.3,yBas-h); c.moveTo(x+w*.3,yBas); c.lineTo(x+w*.3,yBas-h); c.stroke(); if(n){ c.fillStyle='#fff9db'; c.lineWidth=w*.03; c.beginPath(); c.arc(x,yBas-h/2,w*.23,0,7); c.fill(); c.stroke(); ecrire(c,n,x,yBas-h/2+1,w*.25,'#1971c2'); } }
/* Une BOÎTE aux lettres, (x, y) = le coin haut gauche */
function boiteDV37P(c,x,y,w,h,coul='#a9713f'){ c.fillStyle=coul; c.strokeStyle='#5c3317'; c.lineWidth=Math.max(1.5,w*.04); c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); c.fillStyle='#3d2210'; c.fillRect(x+w*.18,y+h*.22,w*.64,Math.max(2.5,h*.1)); if(w>40){ c.fillStyle='#ffe8cc'; c.fillRect(x+w*.28,y+h*.46,w*.44,h*.16); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w*.5,y+h*.8,w*.06,0,7); c.fill(); } }
/* Une AMPOULE, (x, y) = le centre du verre, r */
function ampouleDV37P(c,x,y,r){ c.fillStyle='rgba(255,224,102,.3)'; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); c.fillStyle='#ffe066'; c.strokeStyle='#b8860b'; c.lineWidth=Math.max(2.5,r*.1); c.beginPath(); c.arc(x,y,r,.75*Math.PI,.25*Math.PI); c.lineTo(x+r*.42,y+r*1.15); c.lineTo(x-r*.42,y+r*1.15); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(x-r*.42,y+r*1.15,r*.84,r*.6,r*.1); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.beginPath(); c.moveTo(x-r*.25,y+r*.9); c.lineTo(x-r*.3,y+r*.1); c.lineTo(x,y+r*.35); c.lineTo(x+r*.3,y+r*.1); c.lineTo(x+r*.25,y+r*.9); c.stroke(); }
/* Un IMMEUBLE, (x, yBas), w, h */
function immeubleDV37P(c,x,yBas,w,h,coul,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-9,yBas-h-18,w+18,h+26,10); c.fill(); } c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(x-w/2-6,yBas-h-10,w+12,12); const et=Math.round(h/52); for(let i=0;i<et;i++) for(let j=0;j<3;j++){ if(i===0&&j===1) continue; c.fillStyle=(i+j)%3?'#d0ebff':'#ffe066'; c.beginPath(); c.rect(x+(j-1)*w*.29-w*.09,yBas-(i+1)*h/et+h/et*.25,w*.18,h/et*.5); c.fill(); c.stroke(); } c.fillStyle='#5c3317'; c.beginPath(); c.rect(x-w*.1,yBas-h/et*.8,w*.2,h/et*.8); c.fill(); c.stroke(); }

FILMS['division-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.645,'01-etape1':8.65,'02-etape2':6.495,'03-verifier':4.035,'04-question':20.775,'04b-reponse':15.74,'05-question':21.71,'05b-reponse':15.405,'06-appris':9.73,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-defi'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}#carte .q{font-size:42px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-etape1'), m2=M('02-etape2'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Lucie')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV37P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV37P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      const L=[[mA('découpe'),'1. je découpe le défi en étapes',CRAIE.jaune],[mA('choisis'),"2. je choisis l'opération à chaque étape",CRAIE.r0],[mA('vérifie'),'3. je vérifie par une multiplication',CRAIE.ok]]; L.forEach((l,i)=>ligneDV37P(c,T,l[0],l[1],-60,90+i*115,60,l[2],1180));
      if(T>=mA('découpe')) for(let k=0;k<3;k++) lettreDV37P(c,-40+k*62,510,54,k); fo([[mA('choisis'),'96 + 84 = 180'],[mA("l'opération"),' → '],[mA('chaque'),'180 ÷ 12 = 15',ORANGE]],630,510,66,{maxW:900}); if(T>=mA('vérifie')) paquetDV37P(c,20,638,150,'12'); fo([[mA('vérifie'),'12 × 15'],[mA('multiplication'),' = 180 ✔',VERT]],630,638,72,{lueur:1});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t9=n2('neuf'); if(T>=t9) for(let k=0;k<9;k++) ampouleDV37P(c,-45+k*62,165,21); et(t9,T>=n2('quinze')?`9 ampoules à 15${NBSP}€ l'une`:'9 ampoules',205,62,48,BLEU,{maxW:580}); if(T>=n2('Trois')) for(let k=0;k<3;k++) immeubleDV37P(c,20+k*185,500,130,208,['#e8a87c','#a5c882','#c9a7d8'][k]); et(n2('même'),'la même part chacun',205,562,46,ORANGE,{maxW:580}); et(n2('Combien'),`1 immeuble : ?${NBSP}€`,205,660,52,ROSE,{lueur:1}); }
      else { const t1=p2('Neuf'), tc=p2('cent'), tP=p2('Partagés'), td=p2('cent',2), t4=p2('quarante-cinq'); if(T<tP) for(let k=0;k<9;k++) ampouleDV37P(c,-45+k*62,200,21); fo([[t1,'9'],[p2('fois'),' × '],[p2('quinze'),'15'],[tc,` = 135${NBSP}€`,ORANGE]],205,65,66,{maxW:580});
        if(T>=tP) for(let k=0;k<3;k++){ immeubleDV37P(c,20+k*185,345,122,200,['#e8a87c','#a5c882','#c9a7d8'][k],{lueur:T>=t4&&T<p2("s'arrête")?1:0}); if(T>=t4) ecrire(c,`45${NBSP}€`,20+k*185,382,50,CRAIE.ok); }
        fo([[td,'135'],[p2('divisé'),' ÷ '],[p2('trois',2),'3'],[t4,` = 45${NBSP}€`,VERT]],205,470,64,{maxW:580,lueur:T>=t4&&T<p2("s'arrête")?1:0}); et(p2("s'arrête")-.2,'✗ A : étape 2 oubliée',205,580,46,ROUGE); et(p2('multiplie')-.2,'✗ C : 135 × 3',205,666,46,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const tb=n1('cent'); if(T>=tb) for(let i=0;i<120;i++) boiteDV37P(c,-84+(i%20)*29,105+Math.floor(i/20)*27,26,24); et(tb,'120 boîtes aux lettres',205,55,46,BLEU,{maxW:580}); if(T>=n1('trois')) for(let k=0;k<3;k++) journalDV37P(c,-50+k*72,350,56); et(n1('trois'),'3 par boîte',335,350,50,ORANGE); if(T>=n1('paquets')) liasseDV37P(c,20,555,165,T>=n1('quarante')?'40':''); et(n1('quarante'),'40 par paquet',330,497,50,VERT,{maxW:325}); et(n1('Combien'),`combien de paquets${NBSP}?`,205,656,46,ROSE,{lueur:1,maxW:545}); }
      else { const t1=p1('cent'), t3=p1('trois',2), t2=p1('trois',3), t9=p1('neuf'); fo([[t1,'120'],[p1('fois'),' × '],[p1('trois'),'3'],[t3,' = 360 journaux',ORANGE]],205,65,60,{maxW:580}); if(T<t2-.3&&T>=t3) for(let k=0;k<3;k++) journalDV37P(c,85+k*120,260,95);
        fo([[t2,'360'],[p1('divisé'),' ÷ '],[p1('quarante'),'40'],[t9,' = 9 paquets',VERT]],205,180,60,{maxW:545,lueur:T>=t9&&T<p1('oublie')?1:0}); if(T>=t9-.4) for(let k=0;k<9;k++) if(T>=t9-.4+k*.08) liasseDV37P(c,(k<5?-27:31)+(k%5)*116,k<5?350:455,100,'40');
        et(p1('oublie')-.2,'✗ B : étape 1 oubliée',205,560,48,ROUGE); et(p1('oublie',2)-.2,'✗ C : étape 2 oubliée',205,658,48,ROUGE); }
    } else if(T>=l3){
      const t18=m3('cent'); for(let k=0;k<15;k++) paquetDV37P(c,95+(k%5)*215,325+Math.floor(k/5)*140,165,'12',{lueur:T>=m3('quinze')+k*.03?1:0});
      if(T<m3('douze')) et(m3('vérifie'),'je vérifie',528,110,76,BLEU); fo([[m3('douze'),'12'],[m3('fois'),' × '],[m3('quinze'),'15'],[t18,' = 180 ✔',VERT]],528,110,100,{lueur:T>=t18?1:0});
    } else if(T>=l2){
      const tq=m2('quinze'), tp=m2('paquets'), u=entreE(T,tp,tp+1.6); if(T<tq-.2){ for(let i=Math.floor(u*15)*12;i<180;i++) lettreDV37P(c,-52+(i%20)*61,240+Math.floor(i/20)*47,44,i); }
      if(T>=tp) for(let k=0;k<15;k++) if(u*15>=k+1){ if(T<tq-.2) continue; paquetDV37P(c,95+(k%5)*215,325+Math.floor(k/5)*140,165,'12',{lueur:T>=tq+k*.03?1:0}); }
      et(m2('paquets'),'étape 2 : des paquets de 12',528,52,56,ORANGE); fo([[m2('Cent'),'180'],[m2('divisé'),' ÷ '],[m2('douze',2),'12'],[tq,' = 15 paquets',VERT]],528,180,78,{lueur:T>=tq?1:0});
    } else if(T>=l1){
      const a=m1('quatre-vingt-seize'), b=m1('quatre-vingt-quatre'), tt=m1('cent'); if(T>=a) for(let i=0;i<96;i++) lettreDV37P(c,-58+(i%12)*47,205+Math.floor(i/12)*42,39,i); if(T>=b) for(let i=0;i<84;i++) lettreDV37P(c,596+(i%12)*47,205+Math.floor(i/12)*42,39,i);
      et(m1('matin'),T>=a?'matin : 96 lettres':'matin',200,100,60,BLEU,{maxW:590}); et(m1("l'après-midi"),T>=b?'après-midi : 84 lettres':'après-midi',850,100,60,ORANGE,{maxW:590});
      if(T<tt) et(m1('En'),'étape 1 : en tout',528,625,66,VERT); fo([[tt,'96 + 84'],[tt+.3,' = 180 lettres',VERT]],528,625,86,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#f5ead8'; c.fillRect(-120,0,1300,720); c.fillStyle='#e6d3b3'; c.fillRect(-120,430,1300,140); c.fillStyle='#cdd5db'; c.fillRect(-120,566,1300,154); c.fillStyle='#b9c3ca'; for(let k=0;k<14;k++) if(k%2) c.fillRect(-120+k*95,566,95,77); else c.fillRect(-120+k*95,643,95,77);
      c.strokeStyle='#b59a6d'; c.lineWidth=12; c.strokeRect(505,145,600,384); for(let i=0;i<24;i++) boiteDV37P(c,511+(i%6)*98,151+Math.floor(i/6)*93,97,92,'#a9713f'); if(T>=m0('courrier')) for(const i of [1,8,9,16,22]) lettreDV37P(c,511+(i%6)*98+49,151+Math.floor(i/6)*93+20,58,i);
      /* la porte vitrée, le balai contre le mur */
      c.fillStyle='#bfe3ff'; c.strokeStyle='#7a5230'; c.lineWidth=14; c.beginPath(); c.rect(-100,190,150,376); c.fill(); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(-25,190); c.lineTo(-25,566); c.stroke();
      c.strokeStyle='#c98f4b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(105,225); c.lineTo(135,610); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(108,600,60,24,6); c.fill(); c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(108,622); c.lineTo(168,622); c.lineTo(186,690); c.lineTo(94,690); c.closePath(); c.fill(); c.strokeStyle='#a67c2e'; c.lineWidth=3; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(108+k*10,624); c.lineTo(94+k*15.3,688); c.stroke(); }
      const g=Math.sin(T*2)*10; persoDV37P(c,345,706,1.04,{peau:'#f1c27d',haut:'#4dabf7',bas:'#343a40',tablier:'#1971c2',coupe:'chignon',cheveux:'#8b4a1d',mains:[[-86,-235],[158+g,-322]]}); lettreDV37P(c,345+(158+g)*1.04+30,706-330*1.04,66,1); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(345+(158+g)*1.04,706-322*1.04,17,0,7); c.fill();
      /* le trousseau de clés à la ceinture */
      c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.arc(292,506,15,0,7); c.stroke(); for(const [d,k] of [[-.4,'#f59f00'],[.1,'#adb5bd'],[.6,'#e8b923']]){ c.save(); c.translate(292,520); c.rotate(-d); c.strokeStyle=k; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(0,42); c.moveTo(0,32); c.lineTo(10,32); c.moveTo(0,41); c.lineTo(10,41); c.stroke(); c.restore(); }
      if(T>=m0('ampoules')){ ampouleDV37P(c,180,170,32); }
      et(m0('Lucie'),'Lucie',30,70,60,BLEU); et(m0('concierge'),'concierge',345,70,56,VERT); et(m0('courrier'),'le courrier',800,70,54,ORANGE); if(T>=m0('défi')) et(m0('défi'),T>=m0('deux')?'un défi en 2 étapes !':'un défi',800,630,60,ROSE,{lueur:1,maxW:690});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('3 journaux par boîte.',[n1('trois'),n1('journaux'),n1('boîtes'),n1('boîtes')]),phraseE('Paquets de 40.',[n1('paquets'),n1('paquets'),n1('quarante')]),phraseE(`Combien de paquets${NBSP}?`,[n1('Combien'),n1('Combien'),n1('paquets',2)])],['9','3','360'],[phraseE('360 ÷ 40 = 9 paquets',[p1('trois',3),p1('divisé'),p1('quarante'),p1('neuf'),p1('neuf'),p1('neuf')])]),
    question('05-question','05b-reponse','B',[phraseE('9 ampoules à 15 €,',[n2('neuf'),n2('ampoules'),n2('quinze'),n2('quinze'),n2('euros')]),phraseE('3 immeubles.',[n2('Trois'),n2('immeubles')]),qb('Combien paie'),qb(`un immeuble${NBSP}?`)],['135','45','405'],[phraseE('135 ÷ 3 = 45 €',[p2('cent',2),p2('divisé'),p2('trois',2),p2('quarante-cinq'),p2('quarante-cinq'),p2('euros',2)])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-etape2')-.3,'Un défi<br>en 2 étapes&nbsp;:<br>tu le relèves&nbsp;?');
  return { clips,FIN,titre:"Le courrier de la concierge",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
