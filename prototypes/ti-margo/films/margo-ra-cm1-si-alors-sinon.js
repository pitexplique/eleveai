/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — SHORT 107 : « Le distributeur de la perruche » (micro algo_logique), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-si-alors-sinon-short.json.
   Ti Margo (un tournevis à la main) a programmé un distributeur de graines pour sa perruche verte à tête jaune : si la mangeoire est vide, alors verser des graines, sinon ne rien faire.
   La mangeoire est à moitié pleine : pas vide, la condition est fausse → la machine ne fait rien → A.
   Commentaire : si le nombre est plus grand que 10, dire « Bravo ! », sinon dire « Encore ! » ; le nombre est 7. Ceinture blanche.
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoRa107(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
const lerpRa107=(a,b,f)=>a+(b-a)*f, douxRa107=f=>{ f=Math.max(0,Math.min(1,f)); return f*f*(3-2*f); };
const ORBRa107='#f08c00', BLBRa107='#4c6ef5', VIBRa107='#ae3ec9';
/* Le BLOC « si … alors … sinon » (façon Scratch) : (x, y) le coin haut gauche, w ; tete = lignes de l'en-tête, chacune [[texte, instant, couleur], …] ;
   alors = [texte, instant, couleur du bloc], sinon = idem ; tSinon = l'instant où paraît la rangée « sinon » ; lA, lS = lueur ; z = apparition. Renvoie la hauteur. */
function blocSiRa107(c,T,x,y,w,{tete,alors,sinon,tSinon,lA=0,lS=0,z=1,taille=40,hb=74}={}){ const ht=taille*1.3, hT=tete.length*ht+26, hS=taille*1.6, H=hT+12+hb+12+hS+12+hb+12+30; if(z<=0) return H;
  const k=Math.min(1.06,z); c.save(); c.translate(x+w/2,y+H/2); c.scale(k,k); c.translate(-w/2,-H/2);
  const yS=hT+12+hb+12; c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(4,6,w,T>=tSinon?H:yS+30,14); c.fill();
  c.fillStyle=ORBRa107; c.beginPath(); c.roundRect(0,0,w,hT,[14,14,0,0]); c.fill(); c.fillRect(0,hT-2,34,yS-hT+4);
  if(T>=tSinon){ c.beginPath(); c.roundRect(0,yS,w*.5,hS,[0,10,10,0]); c.fill(); c.fillRect(0,yS+hS-2,34,H-yS-hS-28); c.beginPath(); c.roundRect(0,H-30,w*.5,30,[0,0,14,14]); c.fill(); ecrire(c,'sinon',22,yS+hS/2+2,taille,'#fff','left'); }
  else { c.beginPath(); c.roundRect(0,yS,w*.5,30,[0,0,14,14]); c.fill(); }
  tete.forEach((parts,i)=>ligneTA(c,T,22,ht*(i+.5)+13,parts,taille,{align:'left',maxW:w-40}));
  if(T>=alors[1]) blocRSA(c,42,hT+12,w-58,hb,alors[0],{coul:alors[2],taille,enCours:lA,z:Math.min(1,zoom(T,alors[1],.35))});
  if(T>=sinon[1]&&T>=tSinon) blocRSA(c,42,yS+hS+12,w-58,hb,sinon[0],{coul:sinon[2],taille,enCours:lS,z:Math.min(1,zoom(T,sinon[1],.35))});
  c.restore(); return H; }
/* La PERRUCHE ondulée, de profil, tournée vers la gauche : corps vert, tête jaune barrée de vagues noires, tache violette à la joue, bec crochu, longue queue bleue ;
   (x, y) les pattes sur le perchoir, s ; tape = le bec penché en avant (0 → 1) ; triste = la tête basse */
function perrucheRa107(c,x,y,s,{tape=0,triste=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#1971c2'; c.beginPath(); c.moveTo(20,-30); c.lineTo(78,110); c.lineTo(52,116); c.lineTo(4,-24); c.closePath(); c.fill();
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(4,-70,46,70,.25,0,7); c.fill(); c.stroke();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(26,-74,24,56,.35,0,7); c.fill(); c.strokeStyle='#1b5e20'; c.lineWidth=3; for(const d of [-30,-10,10]){ c.beginPath(); c.moveTo(14,-74+d); c.quadraticCurveTo(28,-70+d,40,-80+d); c.stroke(); }
  c.save(); c.translate(-12,-136); c.rotate(-.5*tape+.35*triste);
  c.fillStyle='#ffe066'; c.strokeStyle='#e8b500'; c.lineWidth=4; c.beginPath(); c.arc(0,0,40,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=4; for(const d of [-14,0,14]){ c.beginPath(); c.moveTo(16,d-20); c.quadraticCurveTo(26,d-14,36,d-22); c.stroke(); }
  c.fillStyle='#9c36b5'; c.beginPath(); c.ellipse(-10,22,9,7,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-10,-8,10,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-8,5,0,7); c.fill();
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(-34,-6,8,6,0,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.strokeStyle='#a17a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-36,0); c.quadraticCurveTo(-60,6,-48,34); c.quadraticCurveTo(-40,18,-26,16); c.closePath(); c.fill(); c.stroke();
  if(triste){ c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-20); c.lineTo(-2,-16); c.stroke(); } c.restore();
  c.strokeStyle='#adb5bd'; c.lineWidth=6; for(const d of [-12,10]){ c.beginPath(); c.moveTo(d,-8); c.lineTo(d-4,6); c.moveTo(d-4,6); c.lineTo(d-14,8); c.moveTo(d-4,6); c.lineTo(d+8,8); c.stroke(); } c.restore(); }
/* Le DISTRIBUTEUR : (x, yBas) le pied, s ; une réserve transparente pleine de graines, un tuyau, la MANGEOIRE en bas (niveau de 0 = vide à 1 = pleine) ;
   bec = le bout du tuyau, verse = des graines qui tombent ; renvoie le bord de la mangeoire [x, y] où pose la perruche */
function distributeurRa107(c,x,yBas,s,{niveau=.5,verse=0,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#868e96'; c.fillRect(-14,-300,28,300); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-70,-12,140,12,6); c.fill();
  c.fillStyle='rgba(208,235,255,.7)'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.moveTo(-80,-480); c.lineTo(80,-480); c.lineTo(80,-370); c.lineTo(20,-320); c.lineTo(-20,-320); c.lineTo(-80,-370); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(-76,-420); c.lineTo(76,-420); c.lineTo(76,-372); c.lineTo(18,-324); c.lineTo(-18,-324); c.lineTo(-76,-372); c.closePath(); c.fill();
  c.fillStyle='#a17a1e'; for(let i=0;i<22;i++){ const a=(i*37)%140-70, b=-410+((i*53)%80); if(b<-372+Math.abs(a)*.0) { c.beginPath(); c.ellipse(a,b,4,3,i,0,7); c.fill(); } }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-34,-326,68,40,8); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.arc(0,-306,9,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(20,-300); c.lineTo(110,-250); c.lineTo(110,-200); c.stroke();
  if(verse>0) { c.fillStyle='#a17a1e'; for(let i=0;i<6;i++){ const yy=-190+((T*240+i*22)%60); c.beginPath(); c.arc(110+(i%2?6:-6),yy,4,0,7); c.fill(); } }
  c.fillStyle='#495057'; c.fillRect(-14,-140,140,14);
  c.fillStyle='#fff'; c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(10,-210); c.lineTo(210,-210); c.lineTo(196,-140); c.lineTo(24,-140); c.closePath(); c.fill(); c.stroke();
  if(niveau>0){ const h=70*niveau; c.save(); c.beginPath(); c.moveTo(10,-210); c.lineTo(210,-210); c.lineTo(196,-140); c.lineTo(24,-140); c.closePath(); c.clip(); c.fillStyle='#e9c46a'; c.fillRect(0,-140-h,220,h); c.fillStyle='#a17a1e'; for(let i=0;i<24;i++){ const a=28+((i*29)%164), b=-144-((i*17)%Math.max(6,h-6)); c.beginPath(); c.ellipse(a,b,4,3,i,0,7); c.fill(); } c.restore(); c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(10,-210); c.lineTo(210,-210); c.lineTo(196,-140); c.lineTo(24,-140); c.closePath(); c.stroke(); }
  c.restore(); return [x+210*s,yBas-210*s]; }
/* Le TOURNEVIS dans la main de Ti Margo (dessinée par margoRa107 aux mêmes x, yBas, s) */
function tournevisRa107(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.translate(72,-142); c.rotate(-.9); c.fillStyle='#fa5252'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-12,-8,40,16,7); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(28,-3,48,6); c.restore(); }
/* La VOLIÈRE : grillage, branches, plantes */
function voliereRa107(c){ c.fillStyle='#e6fcf5'; c.fillRect(-50,-50,1160,830); c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2; for(let x=-60;x<1120;x+=36){ c.beginPath(); c.moveTo(x,-50); c.lineTo(x+300,780); c.stroke(); c.beginPath(); c.moveTo(x+300,-50); c.lineTo(x,780); c.stroke(); }
  c.fillStyle='#d9a066'; c.fillRect(-50,640,1160,140); c.fillStyle='#2f9e44'; for(const [x,y] of [[40,600],[1000,590]]){ for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(x+(k-2)*22,y-k%2*30,16,60,(k-2)*.3,0,7); c.fill(); } }
  c.strokeStyle='#8c6239'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-40,170); c.quadraticCurveTo(300,140,520,190); c.stroke(); }

FILMS['si-alors-sinon']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.62, '01-question':22.2, '01b-reponse':16.665, '02-commentaire':13.06, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['si-alors-sinon'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0("J'ai")-.08, tDi=m0('distributeur'), tPe=m0('perruche'), tMa=m0('manger');
  const qSi=mq('Si'), qVi=mq('vide'), qAl=mq('alors'), qVe=mq('verser'), qSn=mq('Sinon'), qRi=mq('rien'), qMg=mq('mangeoire',2), qMo=mq('moitié'), qQu=mq('Que');
  const rVi=mr('vide'), rFa=mr('fausse'), rRi=mr('rien'), rB=lettreT('01b-reponse','B'), rSe=mr('seulement'), rVi2=mr('vide',2), rC=lettreT('01b-reponse','C'), rNe=mr("n'est",2), rPr=mr('programme'), rDe=mr('Désolée');
  const cSi=mc('si'), cDx=mc('dix'), cBr=mc('bravo'), cSn=mc('Sinon'), cEn=mc('encore'), cSe=mc('sept'), cQu=mc('Que');
  const BX=30, BY=170, BW=580;
  const regle=(T,{lA=0,lS=0,t0=null}={})=>({ tete:[[['si la mangeoire',t0??qSi]],[['est vide,',t0??qVi,J],['alors',t0??qAl]]], alors:['verser des graines',t0??qVe,BLBRa107], sinon:['ne rien faire',t0??qRi,VIBRa107], tSinon:t0??qSn, lA, lS, taille:46, hb:80 });
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la volière, la perruche tape sur la machine */
      voliereRa107(c); const P=distributeurRa107(c,700,640,1,{niveau:0}); perrucheRa107(c,P[0]-24,P[1],.8,{tape:Math.max(0,Math.sin(T*9))}); margoRa107(c,240,700,.95,{}); tournevisRa107(c,240,700,.95);
      if(T<tPe) et(c,T,tDi,'un distributeur de graines',528,72,60,BLEU); else if(T<tMa) et(c,T,tPe,'pour ma perruche',528,72,62,VERT); else et(c,T,tMa,`manger toute la journée${NBSP}!`,528,72,58,ORANGE); }
    else if(T>=com){ /* à toi : le nombre est 7 */
      ardoise(c); if(T<cQu) et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE); else et(c,T,cQu,`que dit la machine${NBSP}?`,528,72,62,ORANGE);
      blocSiRa107(c,T,BX,BY,BW,{tete:[[['si le nombre est plus',cSi]],[['grand que',cSi],['10,',cDx,J],['alors',cDx+.2]]],alors:[`dire «${NBSP}Bravo${NBSP}!${NBSP}»`,cBr,VIBRa107],sinon:[`dire «${NBSP}Encore${NBSP}!${NBSP}»`,cEn,VIBRa107],tSinon:cSn,taille:46,hb:80,z:z3(T,cSi-.1)});
      if(T>=cSe){ et(c,T,cSe,'le nombre',830,300,56,BLEU); ecrire(c,'7',830,420,140*Math.min(1,zoom(T,cSe,.35))*(1+.07*Math.sin(Math.max(0,T-cSe-.4)*4)),J); } }
    else if(T>=rDe-.12){ /* désolée, ma belle */
      ardoise(c); const P=distributeurRa107(c,520,700,1.05,{niveau:.5}); perrucheRa107(c,P[0]-24,P[1],.85,{triste:1}); margoRa107(c,170,700,.8,{}); tournevisRa107(c,170,700,.8);
      et(c,T,rDe,`désolée, ma belle${NBSP}!`,528,90,66,ROSE); }
    else if(T>=rB-.12){ /* les deux pièges */
      ardoise(c); et(c,T,rB,'elle n’est pas vide',528,90,66,VERT,1);
      piegeTA(c,T,'B',110,320,['seulement si','elle est vide'],rB,rSe,rVi2+.3,{taille:80,r:44,maxW:800}); piegeTA(c,T,'C',110,560,['pas dans','le programme'],rC,rNe,rPr+.4,{taille:80,r:44,maxW:800}); }
    else if(T>=r){ /* à moitié pleine : pas vide, faux → sinon : rien */
      ardoise(c); blocSiRa107(c,T,BX,BY,BW,regle(T,{t0:-9,lS:T>=rRi?1:0})); const P=distributeurRa107(c,780,700,.78,{niveau:.5}); perrucheRa107(c,P[0]-16,P[1],.62,{});
      ligneTA(c,T,528,84,[[`vide${NBSP}?`,rVi,J],['faux',rFa,RG]],72); }
    else { /* la règle de la machine, la mangeoire à moitié pleine */
      ardoise(c); blocSiRa107(c,T,BX,BY,BW,{...regle(T),z:z3(T,qSi-.1)});
      if(T>=qMg){ const z=Math.min(1,zoom(T,qMg,.35)); const P=distributeurRa107(c,780,700,.78*z,{niveau:.5}); perrucheRa107(c,P[0]-16,P[1],.62*z,{}); }
      if(T>=qMo&&T<qQu) et(c,T,qMo,'à moitié pleine',840,84,56,BLEU); if(T>=qQu) et(c,T,qQu,`que fait la machine${NBSP}?`,528,84,60,ORANGE); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Que fait la machine${NBSP}?`,qQu,mq('fait'),mq('la',3),mq('machine'))],pause:pauseQ,
    choix:[['Rien','rien',2],['Elle verse des graines','verse'],['Elle vide la mangeoire','vide',2]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph('pas vide : rien',mr('pas'),rVi,rRi)],suite:[] };
  poserMiniature(outils,q+12,'Que fait<br>la machine ?',ardoiseMini([['Si la mangeoire','#ffd43b'],['est vide, alors…'],['que fait-elle ?']],560,310));
  return { clips,FIN,titre:"Le distributeur de la perruche",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
