/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 109 : « Le petit dragon » (micro algo_programme), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-lire-programme-short.json.
   Ti Margo a créé un petit dragon vert sur l'ordinateur et clique sur le drapeau vert. Programme : quand le drapeau est cliqué, devenir rouge, avancer de 10 pas, cracher du feu.
   Le premier bloc sous le drapeau : devenir rouge → B. Il avance en deuxième (A), crache du feu en dernier (C).
   Commentaire : où mettre « dire Bonjour ! » pour qu'il le dise à la fin ? Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa109(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
const lerpRa109=(a,b,f)=>a+(b-a)*f, douxRa109=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const VERT_BRa109='#2f9e44', BLBRa109='#4c6ef5', VIBRa109='#ae3ec9', FEURa109='#f76707';
/* mélange de deux couleurs « #rrggbb » (f = 0 → a, 1 → b) */
const mixRa109=(a,b,f)=>{ f=Math.max(0,Math.min(1,f)); const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); const A=p(a), B=p(b); return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*f)).join(',')+')'; };
/* Le DRAPEAU VERT (façon Scratch) : (x, y) le pied du mât, h la hauteur */
function drapeauRa109(c,x,y,h,{coul='#40c057',mat='#fff'}={}){ c.save(); c.strokeStyle=mat; c.lineWidth=Math.max(3,h*.08); c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#1b5e20'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y-h); c.quadraticCurveTo(x+h*.3,y-h*1.08,x+h*.62,y-h*.92); c.lineTo(x+h*.62,y-h*.52); c.quadraticCurveTo(x+h*.3,y-h*.68,x,y-h*.58); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le BLOC DÉCLENCHEUR « quand [drapeau] est cliqué », en chapeau : (x, y) le coin haut gauche du corps, w, h ; enCours = lueur ; z = apparition */
function blocDrapeauRa109(c,x,y,w,h,{enCours=0,z=1,taille=null}={}){ if(z<=0) return; const k=Math.min(1.06,z), t=taille||Math.round(h*.44); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k); c.translate(-w/2,-h/2);
  if(enCours>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,enCours)})`; c.beginPath(); c.roundRect(-12,-34,w+24,h+46,20); c.fill(); }
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,h,12); c.fill();
  c.fillStyle=VERT_BRa109; c.beginPath(); c.moveTo(0,12); c.quadraticCurveTo(0,0,12,0); c.quadraticCurveTo(w*.18,-30,w*.4,0); c.lineTo(w-12,0); c.quadraticCurveTo(w,0,w,12); c.lineTo(w,h-12); c.quadraticCurveTo(w,h,w-12,h); c.lineTo(12,h); c.quadraticCurveTo(0,h,0,h-12); c.closePath(); c.fill();
  c.font=`800 ${t}px "Segoe UI"`; const w1=c.measureText('quand').width; ecrire(c,'quand',22,h/2+2,t,'#fff','left'); drapeauRa109(c,22+w1+18,h/2+t*.55,t*1.1,{coul:'#b2f2bb'}); ecrire(c,'est cliqué',22+w1+18+t*.8,h/2+2,t,'#fff','left');
  c.restore(); }
/* L'ÉCRAN d'ordinateur : (x, y) le coin haut gauche, w, h ; une scène (ciel, estrade) ; drap = le bouton drapeau vert en haut à gauche (0 → 1 : allumé) ; pied = le pied de l'écran ; renvoie le sol de la scène [x, y, w] */
function ecranRa109(c,x,y,w,h,{drap=0,pied=true}={}){ c.save();
  if(pied){ c.fillStyle='#495057'; c.fillRect(x+w/2-26,y+h,52,46); c.beginPath(); c.roundRect(x+w/2-110,y+h+40,220,18,8); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill();
  const m=16, ix=x+m, iy=y+m, iw=w-2*m, ih=h-2*m; c.fillStyle='#d0ebff'; c.fillRect(ix,iy,iw,ih);
  c.fillStyle='#a5d8ff'; c.beginPath(); c.arc(ix+iw*.78,iy+ih*.3,ih*.16,0,7); c.fill(); c.fillStyle='#fff'; for(const [a,b,r] of [[.2,.28,.07],[.27,.25,.09],[.34,.29,.065]]){ c.beginPath(); c.arc(ix+iw*a,iy+ih*b,ih*r,0,7); c.fill(); }
  const sol=iy+ih*.8; c.fillStyle='#ffd8a8'; c.fillRect(ix,sol,iw,ih*.2); c.fillStyle='#e8a361'; c.fillRect(ix,sol,iw,6);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(ix+8,iy+8,58,46,10); c.fill(); if(drap>0){ c.fillStyle=`rgba(255,212,59,${.85*Math.min(1,drap)})`; c.beginPath(); c.roundRect(ix+4,iy+4,66,54,12); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(ix+8,iy+8,58,46,10); c.fill(); }
  drapeauRa109(c,ix+24,iy+48,32,{mat:'#ced4da'});
  c.restore(); return [ix,sol,iw]; }
/* Le PETIT DRAGON, de profil : (x, yBas) le pied, s ; dir = 1 regarde à droite, −1 à gauche ; rouge = 0 vert → 1 rouge ; feu = la flamme (0 → 1) ; pas = phase de marche ; T = le temps (flamme) */
function dragonRa109(c,x,yBas,s,{dir=1,rouge=0,feu=0,pas=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round'; c.lineCap='round';
  const V=mixRa109('#51cf66','#fa5252',rouge), VF=mixRa109('#2b8a3e','#a61e1e',rouge), VE=mixRa109('#d3f9d8','#ffe3e3',rouge);
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=5;
  c.beginPath(); c.moveTo(-60,-60); c.quadraticCurveTo(-130,-50,-150,-110); c.quadraticCurveTo(-120,-80,-55,-90); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-150,-110); c.lineTo(-172,-128); c.lineTo(-146,-132); c.closePath(); c.fill(); c.stroke();
  const pat=(lx,ph)=>{ const d=Math.sin(pas*Math.PI*2+ph)*10; c.fillStyle=V; c.beginPath(); c.roundRect(lx-15+d,-52,30,52,12); c.fill(); c.stroke(); };
  pat(-30,0); pat(30,Math.PI);
  c.beginPath(); c.ellipse(0,-90,72,56,0,0,7); c.fill(); c.stroke();
  c.fillStyle=VE; c.beginPath(); c.ellipse(16,-80,40,38,0,0,7); c.fill();
  c.fillStyle=mixRa109('#94d82d','#ffa94d',rouge); c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-130); c.quadraticCurveTo(-70,-210,-6,-176); c.quadraticCurveTo(-4,-150,-10,-136); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=mixRa109('#fcc419','#fff3bf',rouge); for(const [a,b] of [[-60,-138],[-30,-148],[-90,-118]]){ c.beginPath(); c.moveTo(a-12,b+6); c.lineTo(a,b-18); c.lineTo(a+12,b+6); c.closePath(); c.fill(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=5; c.beginPath(); c.ellipse(64,-160,50,42,-.15,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(104,-146,30,22,0,0,7); c.fill(); c.stroke();
  c.fillStyle=mixRa109('#fcc419','#fff3bf',rouge); for(const a of [44,72]){ c.beginPath(); c.moveTo(a-8,-196); c.lineTo(a-2,-222); c.lineTo(a+8,-198); c.closePath(); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(72,-170,15,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(76,-169,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(79,-172,3,0,7); c.fill();
  c.fillStyle=VF; c.beginPath(); c.arc(118,-150,3.5,0,7); c.arc(122,-142,3.5,0,7); c.fill();
  c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.arc(100,-142,14,.3,1.6); c.stroke();
  if(feu>0){ const k=Math.min(1,feu), fl=1+.12*Math.sin(T*30); c.save(); c.translate(132,-142); c.scale(k*fl,k);
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(0,-10); c.quadraticCurveTo(80,-60,190,-20); c.quadraticCurveTo(150,0,200,22); c.quadraticCurveTo(80,50,0,12); c.closePath(); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(0,-6); c.quadraticCurveTo(60,-30,130,-8); c.quadraticCurveTo(100,4,130,14); c.quadraticCurveTo(60,28,0,8); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
/* La SOURIS d'ordinateur, vue de dessus : (x, y) le centre, s */
function sourisRa109(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-34); c.quadraticCurveTo(10,-70,60,-80); c.stroke();
  c.fillStyle='#f1f3f5'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,26,36,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-6); c.lineTo(26,-6); c.moveTo(0,-36); c.lineTo(0,-6); c.stroke(); c.restore(); }
/* La CHAMBRE : mur, fenêtre, bureau en bois (dessus à y = 560) */
function chambreRa109(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe8cc'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,560);
  c.fillStyle='#a9744f'; c.fillRect(0,560,1056,26); c.fillStyle='#8c5e3c'; c.fillRect(0,586,1056,134); c.fillStyle='#74492b'; c.fillRect(0,586,1056,6); }
/* Le PROGRAMME du dragon à droite : (x, y) le haut du chapeau, w ; on = l'indice du bloc qui s'éclaire (−1 aucun, 0 le drapeau) ; tz = les instants d'apparition [drapeau, rouge, avancer, feu] */
function programmeRa109(c,T,x,y,w,{on=-1,tz=[-9,-9,-9,-9],z3}){ blocDrapeauRa109(c,x,y,w,96,{taille:42,enCours:on===0?1:0,z:z3(T,tz[0])});
  [['devenir rouge',VIBRa109],['avancer de 10 pas',BLBRa109],['cracher du feu',FEURa109]].forEach(([s,co],i)=>blocRSA(c,x,y+106+i*100,w,90,s,{coul:co,taille:42,enCours:on===i+1?1:0,z:z3(T,tz[i+1])})); }

FILMS['lire-programme']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.735, '01-question':20.85, '01b-reponse':14.85, '02-commentaire':7.98, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['lire-programme'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;} #carte .q{font-size:54px!important;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0("J'ai")-.08, tDr=m0('dragon'), tCl=m0('clique'), tDp=m0('drapeau'), tQv=m0('Que');
  const qDr=mq('Drapeau'), qDe=mq('Devenir'), qDx=mq('dix'), qCr=mq('Cracher'), qQu=mq('Que'), qPr=mq('premier');
  const rB=lettreT('01b-reponse','B'), rPr=mr('premier'), rSo=mr('sous'), rRo=mr('rouge'), rIl=mr('il',2), rAv=mr('avance'), rDe=mr('deuxième'), rCr=mr('crache'), rDr=mr('dernier'), rAt=mr('Attention'), rMo=mr('moustaches'), rNo=mr('non');
  const cBo=mc('bonjour'), cFi=mc('fin'), cOu=mc('Où');
  const PX=530, PY=200, PW=510;
  const sceneDr=(c,T,x,y,w,h,s,o={})=>{ const [ix,sol,iw]=ecranRa109(c,x,y,w,h,{drap:o.drap||0,pied:false}); const av=o.av||0; dragonRa109(c,ix+iw*.36+av*iw*.3,sol+6,s,{rouge:o.rouge||0,feu:o.feu||0,pas:o.pas||0,T}); };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la chambre, l'écran, le dragon ; Ti Margo et la souris */
      chambreRa109(c); const [ix,sol,iw]=ecranRa109(c,380,150,600,350,{drap:T>=tDp?1:0}); dragonRa109(c,ix+iw*.32,sol+6,.62,{T});
      sourisRa109(c,320,640,1); margoRa109(c,170,705,.9,{});
      if(T<tCl) et(c,T,tDr,'mon petit dragon',528,72,62,VERT); else if(T<tQv) et(c,T,tDp,'le drapeau vert',528,72,62,VERT,1); else et(c,T,tQv,`que va-t-il faire${NBSP}?`,528,72,62,ORANGE); }
    else if(T>=com){ /* à toi : où mettre « dire Bonjour ! » ? */
      ardoise(c); programmeRa109(c,T,PX,PY,PW,{z3});
      if(T<cOu) et(c,T,com+.2,`À toi${NBSP}!`,528,84,66,ORANGE); else et(c,T,cOu,`où mettre ce bloc${NBSP}?`,528,84,60,ORANGE);
      blocRSA(c,20,300+10*Math.sin(Math.max(0,T-cBo-.5)*3),480,90,`dire «${NBSP}Bonjour${NBSP}!${NBSP}»`,{coul:VIBRa109,taille:38,z:z3(T,cBo)});
      if(T>=cFi) et(c,T,cFi,'à la fin',260,450,52,BLEU);
      dragonRa109(c,240,700,.55,{T}); }
    else if(T>=rAt-.12){ /* la blague : attention à mes moustaches */
      ardoise(c); dragonRa109(c,760,690,1.05,{dir:-1,rouge:1,feu:1,T}); margoRa109(c,200,705,.85,{});
      if(T<rNo) et(c,T,rAt,`attention à mes moustaches${NBSP}!`,528,84,56,ORANGE); else et(c,T,rNo,`je n’en ai pas${NBSP}!`,528,84,62,ROSE); }
    else if(T>=rIl-.12){ /* les deux pièges ; le programme continue */
      ardoise(c); programmeRa109(c,T,PX,PY,PW,{on:T>=rCr-.1?3:2,z3}); et(c,T,rIl,`d’abord, il devient rouge`,528,84,54,VERT,1);
      piegeTA(c,T,'A',60,300,['il avance','en deuxième'],rAv,rDe,rDe+.7,{taille:58,r:38,maxW:470}); piegeTA(c,T,'C',60,520,['le feu,','en dernier'],rCr,rDr,rDr+.6,{taille:58,r:38,maxW:470}); }
    else if(T>=r){ /* drapeau → le premier bloc sous le drapeau : il devient rouge */
      ardoise(c); const on=T<rPr?0:1; programmeRa109(c,T,PX,PY,PW,{on,z3}); sceneDr(c,T,20,200,490,410,.76,{drap:1,rouge:douxRa109((T-rRo)/.6)});
      if(T<rSo) et(c,T,r,`B${NBSP}!`,528,84,66,VERT,1); else if(T<rRo) et(c,T,rSo,'sous le drapeau',528,84,60,BLEU); else et(c,T,rRo,`il devient rouge${NBSP}!`,528,84,62,VERT,1); }
    else { /* le programme, bloc par bloc ; que fait-il en premier ? */
      ardoise(c); programmeRa109(c,T,PX,PY,PW,{tz:[qDr,qDe,qDx-.12,qCr],z3}); sceneDr(c,T,20,200,490,410,.76,{});
      if(T>=qQu) et(c,T,qQu,`que fait-il en premier${NBSP}?`,528,84,56,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
    phrase:[ph(`Que fait‑il en${NBSP}premier${NBSP}?`,qQu,mq('fait-il'),mq('en'))],pause:pauseQ,
    choix:[['Il avance de 10\u00a0pas','avance'],['Il devient rouge','devient'],['Il crache du feu','crache']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:[ph('il devient rouge',mr('il'),mr('devient'),rRo)],suite:[] };
  poserMiniature(outils,q+4,'Que fait-il<br>en premier ?',ardoiseMini([['Drapeau vert,','#8ce99a'],['rouge, avancer, feu…'],['quoi en premier ?']],560,310));
  return { clips,FIN,titre:"Le petit dragon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
