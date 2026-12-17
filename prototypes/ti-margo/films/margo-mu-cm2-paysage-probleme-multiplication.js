/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 26 : « Les poulets du rôtisseur », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-probleme-multiplication-paysage.json.
   Karim : 7 broches de 6 poulets, 7 × 6 = 42 ; « chaque », « chacun », « fois plus » ; on n'ajoute pas les broches et les poulets.
   Q1 : mardi 24 poulets, samedi 3 fois plus : A 72, B 8, C 27 → A. Q2 : 35 poulets à 12 € : A 350, B 47, C 420 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU26P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU26P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU26P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneMU26P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU26P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,mains=[[-74,-250],[74,-250]]}={}){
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
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Un POULET rôti sur sa broche, (x, y) = le centre, ≈ 108 × 70 à s = 1 ; ph = la phase de rotation (le reflet passe) */
function pouletMU26P(c,x,y,s=1,ph=0,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,0,66,46,0,0,7); c.fill(); }
  const b=Math.sin(ph); for(const d of [-1,1]){ c.strokeStyle='#7a3e0c'; c.lineWidth=12; c.beginPath(); c.moveTo(30,d*10+b*3); c.lineTo(49,d*17+b*4); c.stroke(); c.strokeStyle='#fff4e0'; c.lineWidth=6; c.stroke(); c.fillStyle='#fff4e0'; c.beginPath(); c.arc(51,d*18+b*4,5,0,7); c.fill(); }
  c.fillStyle='#c8701c'; c.strokeStyle='#7a3e0c'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-46,0); c.bezierCurveTo(-46,-34,-10,-37,12,-30); c.bezierCurveTo(40,-28,42,28,12,30); c.bezierCurveTo(-10,37,-46,34,-46,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#eda244'; c.beginPath(); c.ellipse(-12,b*14,25,8+4*Math.abs(Math.cos(ph)),0,0,7); c.fill(); c.fillStyle='#a9560f'; c.beginPath(); c.ellipse(20,12-b*5,17,9,-.5,0,7); c.fill(); c.strokeStyle='#7a3e0c'; c.lineWidth=2.5; c.beginPath(); c.arc(-14,-4-b*8,17,.3,1.5); c.stroke(); c.restore(); }
/* Une BROCHE de n poulets, de x0 à x1 ; la manivelle à gauche */
function brocheMU26P(c,x0,x1,y,n,s,ph,{lueur=0,vide=0}={}){ const pas=(x1-x0)/n; c.strokeStyle='#343a40'; c.lineCap='round'; c.lineWidth=11*s+3; c.beginPath(); c.moveTo(x0-24,y); c.lineTo(x1+14,y); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=11*s-2; c.stroke();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2c12'; c.lineWidth=3; c.beginPath(); c.roundRect(x0-44,y-13,26,26,7); c.fill(); c.stroke(); if(!vide) for(let i=0;i<n;i++) pouletMU26P(c,x0+pas*(i+.5),y,s,ph+i*.5,{lueur}); }
/* Une étiquette de PRIX accrochée, (x, y) = son centre */
function prixMU26P(c,x,y,txt,t,{lueur=0}={}){ c.save(); c.translate(x,y); c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(txt).width+t*1.3, h=t*1.5; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h/2-12,w+24,h+24,18); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-w/2,0); c.lineTo(-w/2+t*.5,-h/2); c.lineTo(w/2,-h/2); c.lineTo(w/2,h/2); c.lineTo(-w/2+t*.5,h/2); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(-w/2+t*.48,0,t*.12,0,7); c.stroke();
  c.fillStyle='#c92a2a'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,t*.28,t*.04); c.restore(); }
/* Le fond rougeoyant de la rôtissoire */
function fourMU26P(c,x,y,w,h,T){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.roundRect(x-18,y-18,w+36,h+36,22); c.fill(); c.stroke(); const g=c.createLinearGradient(0,y,0,y+h), a=.5+.06*Math.sin(T*3); g.addColorStop(0,'#3b1d10'); g.addColorStop(1,`rgba(${200+20*Math.sin(T*2.3)},80,20,1)`); c.fillStyle=g; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); }

FILMS['probleme-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.995,'01-groupes':11.89,'02-mots':6.26,'03-piege':6.53,'04-question':18.83,'04b-reponse':10.065,'05-question':19.145,'05b-reponse':18.985,'06-appris':11.4,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-groupes':1.2,'02-mots':1.2,'03-piege':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-multiplication'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-groupes'), m2=M('02-mots'), m3=M('03-piege'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Karim')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqMU26P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU26P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneMU26P(c,T,mA('même'),'même nombre dans chaque groupe → ×',-30,115,56,CRAIE.jaune);
      if(T>=mA('même')) for(let j=0;j<3;j++) brocheMU26P(c,30+j*390,30+j*390+250,212,3,.72,T*1.2);
      ligneMU26P(c,T,mA('Trois'),'3 fois plus → × 3',-30,330,56,CRAIE.jaune);
      if(T>=mA('Trois')){ pouletMU26P(c,640,330,.85,T); c.fillStyle='#fff'; ecrire(c,'→',745,328,56); for(let i=0;i<3;i++) pouletMU26P(c,850+i*112,330,.85,T+i*.4); }
      ligneMU26P(c,T,mA('prix'),"prix total = prix d'un objet × nombre d'objets",-50,465,56,CRAIE.jaune,1135);
      if(T>=mA('prix',2)){ pouletMU26P(c,180,600,1.25,T); prixMU26P(c,360,600,'12 €',48); }
      if(T>=mA('nombre',2)){ ecrire(c,'×',540,598,76); for(let i=0;i<5;i++) pouletMU26P(c,660+i*104,600,.85,T+i*.4); }
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('poulet')) pouletMU26P(c,60,120,1.75,T); if(T>=n2('douze')) prixMU26P(c,325,120,`12${NBSP}€`,66,{lueur:T<n2('Dimanche')?1:0});
        et(n2('Dimanche'),['dimanche :'],205,265,46,BLEU); if(T>=n2('trente-cinq')) for(let i=0;i<35;i++) pouletMU26P(c,-38+(i%7)*81,345+Math.floor(i/7)*52,.64,T+i*.3);
        if(T>=n2('trente-cinq')) et(n2('Dimanche'),'dimanche : 35 poulets',205,265,46,BLEU,{maxW:580});
        et(n2('Combien'),`combien d'euros${NBSP}?`,205,658,50,ROSE,{lueur:1}); }
      else { const tP=p2('Prix'), tN=p2('nombre'); pouletMU26P(c,-28,75,1.15,T); prixMU26P(c,125,75,`12${NBSP}€`,46,{lueur:T>=tP&&T<tN?1:0}); ecrire(c,'×',228,73,58); et(r2,'35 poulets',378,75,40,BLEU,{lueur:T>=tN&&T<p2('trente-cinq')?1:0,maxW:205});
        fo([[p2('trente-cinq'),'35'],[p2('fois',2),' × '],[p2('douze'),'12']],205,182,56);
        fo([[p2('Trente-cinq',2),'35'],[p2('fois',3),' × '],[p2('dix'),'10'],[p2('trois'),' = 350',ORANGE]],205,277,56);
        fo([[p2('trente-cinq',3),'35'],[p2('fois',4),' × '],[p2('deux'),'2'],[p2('soixante-dix'),' = 70',ORANGE]],205,372,56);
        fo([[p2('soixante-dix')+.5,'350 + 70'],[p2('quatre'),` = 420${NBSP}€`,VERT]],205,490,60,{maxW:555,lueur:T>=p2('quatre')&&T<p2("s'arrête")?1:0});
        et(p2("s'arrête"),'✗ A : × 10 seulement',205,596,44,ROUGE); et(p2('ajoute')-.3,'✗ B : 35 + 12',205,672,44,ROUGE); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ et(n1('Mardi'),T>=n1('vingt-quatre')?'mardi : 24 poulets':'mardi',205,70,50,BLEU,{maxW:580}); if(T>=n1('vingt-quatre')) for(let i=0;i<24;i++) pouletMU26P(c,-45+(i%8)*72,155+Math.floor(i/8)*62,.6,T+i*.3);
        if(T>=n1('Samedi')) et(n1('Samedi'),T>=n1('trois')?'samedi : 3 fois plus':'samedi',205,390,50,ORANGE,{maxW:580});
        if(T>=n1('trois')) for(let j=0;j<3;j++){ c.fillStyle='rgba(255,192,120,.16)'; c.strokeStyle='#ffc078'; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath(); c.roundRect(-70+j*190,455,170,110,16); c.fill(); c.stroke(); c.setLineDash([]); ecrire(c,'?',15+j*190,513,76,'#ffc078'); }
        et(n1('Combien'),`combien samedi${NBSP}?`,205,655,50,ROSE,{lueur:1}); }
      else { fo([[p1('Trois'),'3 fois plus'],[p1('fois',2),' : × 3',ORANGE]],205,65,54);
        const tt=[p1('Trois'),p1('fois'),p1('plus')]; for(let j=0;j<3;j++) if(T>=tt[j]){ const y=130+j*112; c.fillStyle='rgba(255,192,120,.16)'; c.strokeStyle='#ffc078'; c.lineWidth=5; c.beginPath(); c.roundRect(-92,y,594,98,14); c.fill(); c.stroke(); for(let i=0;i<24;i++) pouletMU26P(c,-62+(i%12)*48.5,y+28+Math.floor(i/12)*43,.42,T+i*.3); }
        fo([[p1('vingt-quatre'),'24'],[p1('fois',3),' × '],[p1('trois',3),'3'],[p1('soixante-douze'),' = 72',VERT]],205,530,68,{lueur:T>=p1('soixante-douze')&&T<p1('divise')?1:0});
        et(p1('divise')-.2,'✗ B : divisé',52,652,41,ROUGE); et(p1('ajoute')-.3,'✗ C : 24 + 3',350,652,41,ROUGE); }
    } else if(T>=l3){
      for(let k=0;k<7;k++) brocheMU26P(c,40,430,160+k*28,1,.6,T,{vide:1});
      for(let i=0;i<6;i++) pouletMU26P(c,715+(i%3)*130,195+Math.floor(i/3)*98,1,T+i*.5); ecrire(c,'+',555,238,110,CRAIE.jaune);
      et(m3('broches'),'7 broches',240,75,60,BLEU); et(m3('poulets'),'6 poulets',845,75,60,ORANGE);
      fo([[m3('Treize'),`7 + 6 = 13${NBSP}?`]],528,435,104);
      if(T>=m3('rien')){ const u=entreE(T,m3('rien'),m3('rien')+.5); c.strokeStyle='#e03131'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(190,490); c.lineTo(190+676*u,490-110*u); c.stroke(); }
      et(m3('rien'),'ça ne veut rien dire !',528,600,66,ROUGE);
    } else if(T>=l2){
      fourMU26P(c,-40,470,1136,190,T); brocheMU26P(c,50,1050,565,6,1.35,T*1.2);
      et(m2('chaque'),'chaque',125,130,84,BLEU); et(m2('chacun'),'chacun',510,130,84,VERT); et(m2('fois'),'fois plus',920,130,84,ORANGE);
      et(m2('multiplication'),'souvent : ×',528,325,92,ROSE,{lueur:1});
    } else if(T>=l1){
      fourMU26P(c,-70,178,790,505,T); const tS=m1('sept'), tB=m1('quarante-deux'); for(let j=0;j<7;j++) if(T>=tS-.3+j*.14) brocheMU26P(c,-5,680,213+j*72,6,.92,T*1.2+j*.4,{lueur:T>=m1('chaque')&&T<m1('Le')&&j===0?1:0});
      et(tS,'7 broches',950,235,66,BLEU); et(m1('six'),['6 poulets','par broche'],950,390,60,ORANGE,{maxW:400}); et(m1('multiplie'),'je multiplie',950,545,58,VERT,{maxW:400});
      fo([[m1('Sept',2),'7'],[m1('fois'),' × '],[m1('six',2),'6'],[tB,' = 42 poulets',VERT]],528,82,66,{lueur:T>=tB?1:0});
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffe8cc'; c.fillRect(-120,170,1300,400); c.fillStyle='#e8590c'; for(const [x,w,h] of [[-120,170,220],[60,150,170],[900,290,200]]){ c.fillStyle='#ffd8a8'; c.fillRect(x,330-h,w,h+200); c.fillStyle='#c0623a'; c.beginPath(); c.moveTo(x-12,330-h); c.lineTo(x+w/2,270-h); c.lineTo(x+w+12,330-h); c.fill(); }
      c.fillStyle='#b9a58c'; c.fillRect(-120,560,1300,160); c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=3; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(-120+k*160,560); c.lineTo(-180+k*175,720); c.stroke(); }
      c.fillStyle='#8a5a2b'; c.fillRect(-90,150,16,500); c.fillRect(690,150,16,500); for(let k=0;k<10;k++){ c.fillStyle=k%2?'#fff':'#e03131'; c.beginPath(); c.moveTo(-110+k*84,130); c.lineTo(-26+k*84,130); c.lineTo(-26+k*84,190); c.arc(-68+k*84,190,42,0,Math.PI); c.closePath(); c.fill(); }
      fourMU26P(c,-30,266,620,264,T); for(let j=0;j<3;j++) brocheMU26P(c,30,560,315+j*83,6,.8,T*1.6+j*.5);
      c.fillStyle='#6b4a2b'; c.fillRect(-30,548,620,20); c.fillRect(-10,568,26,40); c.fillRect(544,568,26,40);
      const b=.5+.5*Math.sin(T*2.2), mx=-138, my=-262+b*36; persoMU26P(c,850,700,1.04,{peau:'#8d5524',cheveux:'#1a1008',haut:'#fff',tablier:'#c92a2a',coiffe:'toque',bas:'#343a40',mains:[[mx,my],[92,-238]]});
      c.save(); c.translate(850+mx*1.04,700+my*1.04); c.rotate(-.25); c.strokeStyle='#868e96'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(16,0); c.lineTo(-92,0); c.stroke(); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(-104,0,22,0,Math.PI); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.fillStyle='#f08c00'; for(let k=0;k<3;k++){ const u=(T*1.3+k/3)%1; c.beginPath(); c.ellipse(598-k*8,my*1.04+730+u*60-k*4,4,7,0,0,7); c.fill(); }
      et(m0('Karim'),'Karim',705,52,52,BLEU); et(m0('rôtisseur'),'rôtisseur',1008,52,50,VERT); et(m0('marché'),'le marché',230,60,54,GRIS); et(m0('poulets'),'poulets',60,658,48,ORANGE); et(m0('broches'),'longues broches',435,658,48,ROSE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); const pa=qa(`Combien de poulets`), pa2=qa(`samedi${NBSP}?`); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Samedi : 3 fois plus.',[n1('Samedi'),n1('Samedi'),n1('trois'),n1('fois'),n1('plus')]),pa,pa2],['72','8','27'],[phraseE('24 × 3 = 72',[p1('vingt-quatre'),p1('fois',3),p1('trois',3),p1('soixante-douze'),p1('soixante-douze')])]),
    question('05-question','05b-reponse','C',[phraseE('1 poulet : 12 €.',[n2('Un'),n2('poulet'),n2('poulet'),n2('douze'),n2('euros')]),phraseE('Il en vend 35.',[n2('en'),n2('en'),n2('vend'),n2('trente-cinq')]),qb("Combien d'euros"),qb(`reçoit-il${NBSP}?`)],['350','47','420'],[phraseE('35 × 12 = 420 €',[p2('trente-cinq'),p2('fois',2),p2('douze'),p2('quatre'),p2('quatre'),p2('euros')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-groupes')-.3,'Chaque,<br>fois plus&nbsp;:<br>je multiplie&nbsp;!');
  return { clips,FIN,titre:"Les poulets du rôtisseur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
