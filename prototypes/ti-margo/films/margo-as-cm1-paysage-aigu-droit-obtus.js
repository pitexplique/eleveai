/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 84 : « Les transats de la fabricante de transats » (micro angle_type), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-aigu-droit-obtus-paysage.json.
   Clémence fabrique des transats ; un carlin à lunettes de soleil. Le transat vu de côté : assise, dossier, pieds en X ; le coin d'une feuille posé dans l'angle.
   Droit = rentre pile ; obtus = dépasse la feuille ; aigu = caché sous la feuille.
   Q1 : transat presque replié, la feuille cache tout l'angle → C aigu (A obtus dépasserait ; B droit rentrerait pile).
   Q2 : un côté dépasse du coin de la feuille → A obtus (B aigu serait caché ; C droit rentrerait pile).
   Questions et réponses à x < 512. Ceinture blanche. Aucun degré. Dessins propres à l'épisode (suffixe As84P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs84P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisAs84P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const eaAs84P=u=>u<=0?0:u>=1?1:u*u*(3-2*u), radAs84P=d=>d*Math.PI/180;
/* Le coin d'une FEUILLE : son coin en S, un bord vers « a » degrés (long de w), l'autre vers a + 90 (long de h) */
function feuilleAs84P(c,S,a,w,h,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(S[0],S[1]); c.rotate(-radAs84P(a)); c.fillStyle='#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.rect(0,-h,w,h); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=-h+34;y<-14;y+=30){ c.beginPath(); c.moveTo(10,y); c.lineTo(w-10,y); c.stroke(); } c.restore(); }
/* Une BANDE de toile rayée sur son cadre de bois : part de P vers « a » degrés, longue de len ; épaisseur ep (négative : à gauche du sens de marche) */
function bandeAs84P(c,P,a,len,ep){ c.save(); c.translate(P[0],P[1]); c.rotate(-radAs84P(a)); const y0=Math.min(0,ep), h=Math.abs(ep);
  c.save(); c.beginPath(); c.rect(0,y0,len,h); c.clip(); for(let x=0,i=0;x<len;x+=h*1.1,i++){ c.fillStyle=i%2?'#fff5f5':'#e03131'; c.fillRect(x,y0,h*1.1+1,h); } c.restore();
  c.strokeStyle='#8a5a2b'; c.lineWidth=Math.max(3,h*.22); c.lineCap='round'; c.beginPath(); c.moveTo(0,y0); c.lineTo(len,y0); c.moveTo(0,y0+h); c.lineTo(len,y0+h); c.stroke(); c.restore(); }
/* Le TRANSAT vu de côté : S = le sommet (la charnière, au fond de l'assise) ; l'assise part vers la droite, le dossier vers « dos » degrés ;
   pieds en X ; k l'échelle (assise 340 k, dossier 300 k, pieds 150 k) ; lueurDos = le dossier s'allume */
function transatAs84P(c,S,dos,k,{lueurDos=0}={}){ const [x,y]=S, g=y+150*k; c.save(); c.lineCap='round';
  c.strokeStyle='#8a5a2b'; c.lineWidth=13*k; c.beginPath(); c.moveTo(x+30*k,y+14*k); c.lineTo(x+290*k,g); c.moveTo(x+300*k,y+14*k); c.lineTo(x+50*k,g); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x+170*k,y+14*k+(g-y-14*k)*.5,7*k,0,7); c.fill(); c.restore();
  bandeAs84P(c,S,0,340*k,26*k);
  if(lueurDos>0){ c.save(); c.translate(x,y); c.rotate(-radAs84P(dos)); c.fillStyle=`rgba(255,212,59,${.8*Math.min(1,lueurDos)})`; c.beginPath(); c.roundRect(-8*k,-42*k,316*k,50*k,14*k); c.fill(); c.restore(); }
  c.save(); c.beginPath(); c.rect(x-400,y-800,1600,800); c.clip(); bandeAs84P(c,S,dos,300*k,dos<90?26*k:-26*k); c.restore(); /* aigu : l'épaisseur du dossier à l'intérieur ; coupé au ras de l'assise, rien ne traverse les rayures */
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(x,y,7*k,0,7); c.fill(); }
/* L'angle du transat marqué par un arc (r) */
function arcAs84P(c,S,dos,r,u=1){ angleFA(c,S,0,dos,{L:1,coul:'rgba(0,0,0,0)',arc:u,r,sommet:false}); }
/* CLÉMENCE, fabricante de transats : tablier d'atelier orange, mètre jaune à la ceinture, crayon */
function clemenceAs84P(c,x,yBas,s,o={}){ persoAs84P(c,x,yBas,s,{haut:'#f783ac',bas:'#364fc7',tablier:'#e67700',peau:'#8d5524',cheveux:'#1a1008',coupe:'long',bottes:'#343a40',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fcc419'; c.strokeStyle='#7a5200'; c.lineWidth=3; c.beginPath(); c.roundRect(14,-250,34,34,8); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(31,-233,6,0,7); c.fill();
  c.fillStyle='#fab005'; c.fillRect(-28,-300,8,42); c.fillStyle='#212529'; c.fillRect(-28,-306,8,6); c.restore(); }
/* Le CARLIN assis, de face, avec ses LUNETTES DE SOLEIL : poil fauve, masque noir, rides, oreilles noires repliées, queue en tire-bouchon ; dort = il s'endort */
function carlinAs84P(c,T,x,yBas,s,{dort=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const F='#e3c08d', FS='#8c6a3f';
  c.strokeStyle=F; c.lineWidth=16; c.beginPath(); c.arc(92,-70,20,Math.PI*.9,Math.PI*2.4); c.stroke(); c.strokeStyle=FS; c.lineWidth=3; c.beginPath(); c.arc(92,-70,28,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.fillStyle=F; c.strokeStyle=FS; c.lineWidth=4; c.beginPath(); c.ellipse(0,-100,92,100,0,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*40-18,-70,36,68,14); c.fill(); c.stroke(); c.fillStyle='#d9b07a'; c.beginPath(); c.ellipse(sg*40,-6,22,11,0,0,7); c.fill(); c.stroke(); c.fillStyle=F; }
  c.save(); c.translate(0,-210); c.rotate(dort*.18);
  for(const sg of [-1,1]){ c.fillStyle='#2b2118'; c.beginPath(); c.moveTo(sg*50,-58); c.quadraticCurveTo(sg*98,-70,sg*94,-24); c.quadraticCurveTo(sg*80,-40,sg*62,-36); c.closePath(); c.fill(); }
  c.fillStyle=F; c.strokeStyle=FS; c.lineWidth=4; c.beginPath(); c.arc(0,0,78,0,7); c.fill(); c.stroke();
  c.strokeStyle='#9c7a4b'; c.lineWidth=4; for(const [yy,w] of [[-52,28],[-40,40]]){ c.beginPath(); c.moveTo(-w,yy); c.quadraticCurveTo(0,yy-9,w,yy); c.stroke(); }
  c.fillStyle='#2b2118'; c.beginPath(); c.ellipse(0,22,50,40,0,0,7); c.fill();
  c.strokeStyle='#5c4a36'; c.lineWidth=3; c.beginPath(); c.moveTo(-34,8); c.quadraticCurveTo(0,-4,34,8); c.stroke();
  c.fillStyle='#111'; c.beginPath(); c.ellipse(0,10,16,10,0,0,7); c.fill(); c.strokeStyle='#111'; c.lineWidth=3; c.beginPath(); c.moveTo(0,18); c.lineTo(0,32); c.moveTo(-16,38); c.quadraticCurveTo(0,46,16,38); c.stroke();
  c.fillStyle='#1b1b1f'; c.strokeStyle='#495057'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*32,-16,26,20,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(sg*32-8,-22,8,4,-.4,0,7); c.fill(); c.fillStyle='#1b1b1f'; }
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-8,-18); c.quadraticCurveTo(0,-24,8,-18); c.moveTo(-58,-18); c.lineTo(-76,-24); c.moveTo(58,-18); c.lineTo(76,-24); c.stroke();
  c.restore();
  if(dort>0){ c.globalAlpha=Math.min(1,dort); ecrire(c,'z',96,-300,40,'#74c0fc'); ecrire(c,'z',124,-336,52,'#74c0fc'); ecrire(c,'Z',158,-380,64,'#74c0fc'); }
  c.restore(); }
/* La TERRASSE au soleil : ciel, mer, soleil, dalles, parasol */
function terrasseAs84P(c){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffe066'; c.beginPath(); c.arc(120,110,62,0,7); c.fill(); c.fillStyle='#4dabf7'; c.fillRect(-140,330,1340,90);
  c.fillStyle='#e9d5b5'; c.fillRect(-140,420,1340,400); c.strokeStyle='#cbb08a'; c.lineWidth=3; for(let y=470;y<760;y+=60){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } for(let x=-140;x<1200;x+=120){ c.beginPath(); c.moveTo(x,420); c.lineTo(x,760); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(1024,150,12,560); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(936,170); c.quadraticCurveTo(1030,60,1124,170); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(996,170); c.quadraticCurveTo(1030,72,1064,170); c.closePath(); c.fill(); }

FILMS['aigu-droit-obtus']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.92, '01-droit':9.835, '02-obtus':9.805, '03-aigu':8.46, '04-question':16.895, '04b-reponse':13.345, '05-question':16.365, '05b-reponse':12.675, '06-appris':11.475, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['aigu-droit-obtus'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:56px!important;min-height:92px;}'; document.head.append(s2); }
  const finTitre=m0('Clémence')-.08, tTr=m0('transats'), tDo=m0('dossier'), tInc=m0("s'incline"), tLi=m0('lire'), tMa=m0('manger'), tDor=m0('dormir'), tTout=m0('Tout'), tAng=m0("l'angle");
  const uDo=m1('dossier'), uDr=m1('droit'), uAs=m1("l'assise"), uAn=m1('angle'), uDr2=m1('droit',2), uMa=m1('manger'), uFe=m1('feuille'), uPile=m1('pile');
  const vPa=m2('part'), vAr=m2('arrière'), vOu=m2("s'ouvre"), vPl=m2('plus'), vGr=m2('grand'), vOb=m2('obtus'), vCa=m2('carlin'), vEn=m2("s'endort");
  const wRe=m3('replie'), wFe=m3('ferme'), wPl=m3('plus'), wPe=m3('petit'), wAi=m3('aigu');
  const aTr=mq1('transat'), aRe=mq1('replié'), aFe=mq1('feuille'), aQu=mq1('Quel');
  const rep1=mr1("L'angle")-.12, cCa=mr1('caché'), cPe=mr1('petit'), cAi=mr1('aigu'), cOb=mr1('obtus'), cDep=mr1('dépasserait'), cDr=mr1('droit',2), cPile=mr1('pile');
  const dTr=mq2('transat'), dDe=mq2('dépasse'), dFe=mq2('feuille'), dQu=mq2('Quel');
  const rep2=mr2('dépasse')-.12, eDe=mr2('dépasse'), eGr=mr2('grand'), eOb=mr2('obtus'), eAi=mr2('aigu'), eCa=mr2('caché'), eDr=mr2('droit',2), ePile=mr2('pile');
  const tA1=mA('Aigu'), tA2=mA('Droit',2), tA3=mA('Obtus');
  /* le dossier de l'accroche : s'incline, se redresse pour manger, se couche pour dormir */
  const dosAcc=T=>T<tInc?100:T<tMa?100+15*eaAs84P((T-tInc)/.8):T<tDor?115-25*eaAs84P((T-tMa)/.6):90+55*eaAs84P((T-tDor)/.8);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.05,'aigu, droit, obtus',520,62,60,ORANGE);
      apprisAs84P(c,T,1,-30,170,['aigu : plus petit','qu’un angle droit'],tA1,{taille:60,coul:'#74c0fc'});
      apprisAs84P(c,T,2,-30,370,['droit : comme le coin','de la feuille'],tA2,{taille:60,coul:'#8ce99a'});
      apprisAs84P(c,T,3,-30,570,['obtus : plus grand'],tA3,{taille:60,coul:'#ffd43b'});
      [[tA1,45,250],[tA2,90,450],[tA3,130,640]].forEach(([t,a,y],i)=>{ if(T<t+.3) return; const S=[880,y], u=Math.min(1,(T-t-.3)/.4); angleFA(c,S,0,a,{L:i===2?150:170,coul:B,lw:8,u,arc:i===1?0:u,r:60}); if(i===1) codeFA(c,S,[880,300],[1000,450],{t:40,u:(T-t-.8)/.4}); }); }
    else if(T>=rep2){ /* il dépasse : un angle obtus */
      const S=[110,300], k=.62; transatAs84P(c,S,125,k,{lueurDos:T>=eDe?.6+.4*Math.sin((T-eDe)*6):0}); feuilleAs84P(c,S,0,340*k,300*k,.9); arcAs84P(c,S,125,52);
      if(T>=eDe) et(c,T,eDe,`ça dépasse${NBSP}!`,340,60,50,ROSE); if(T>=eOb) et(c,T,eOb,'obtus',432,362,48,VERT,1);
      piegeTA(c,T,'B',-54,470,['un aigu serait','caché'],eAi,eAi+.1,eCa+.3,{taille:50}); piegeTA(c,T,'C',-54,620,['un droit','rentrerait pile'],eDr,eDr+.1,ePile+.3,{taille:50}); }
    else if(T>=q2){ /* un autre transat : un côté dépasse du coin de la feuille */
      const S=[100,480], k=.9, p=eaAs84P((T-(dFe-.7))/.7); transatAs84P(c,S,125,k); if(T>=dFe-.7) feuilleAs84P(c,[S[0]+170*(1-p),S[1]],0,340*k,300*k,.95);
      clemenceAs84P(c,472,708,.52);
      if(T<dQu) et(c,T,dTr,'un autre transat',230,70,52,BLEU); else et(c,T,dQu,`quel angle${NBSP}?`,230,70,54,ORANGE); }
    else if(T>=rep1){ /* la feuille devient transparente : l'angle est caché dessous */
      const S=[60,320], k=.74, tr=T<cCa?1:1-.82*Math.min(1,(T-cCa)/.6); transatAs84P(c,S,40,k); if(T>=cPe) arcAs84P(c,S,40,66,Math.min(1,(T-cPe)/.5)); feuilleAs84P(c,[S[0]-10,S[1]+10],0,340*k+10,300*k+10,tr);
      if(T<cAi) et(c,T,cCa,'caché dessous',400,56,50,BLEU); else et(c,T,cAi,'aigu',440,250,58,VERT,1);
      piegeTA(c,T,'A',-54,470,['un obtus','dépasserait'],cOb,cOb+.1,cDep+.3,{taille:50}); piegeTA(c,T,'B',-54,620,['un droit','rentrerait pile'],cDr,cDr+.1,cPile+.3,{taille:50}); }
    else if(T>=q1){ /* un transat presque replié ; la feuille cache tout l'angle */
      const S=[60,470], p=eaAs84P((T-(aFe-.7))/.7); transatAs84P(c,S,40,1); if(T>=aFe-.7) feuilleAs84P(c,[S[0]-10+170*(1-p),S[1]+10],0,350,310,1);
      clemenceAs84P(c,472,708,.52);
      if(T<aQu) et(c,T,aRe,'presque replié',230,70,52,BLEU); else et(c,T,aQu,`quel angle${NBSP}?`,230,70,54,ORANGE); }
    else if(T>=l3){ /* replié : l'angle se ferme, il se cache sous la feuille */
      const S=[380,470], k=1.3, d=90-45*eaAs84P((T-wRe)/1.2), p=eaAs84P((T-(wPl-.7))/.7);
      transatAs84P(c,S,d,k); if(T>=wFe) arcAs84P(c,S,d,90,Math.min(1,(T-wFe)/.5)); carlinAs84P(c,T,1010,690,.55,{dort:1});
      if(T>=wPl-.7) feuilleAs84P(c,[S[0]-10+300*(1-p),S[1]+10],0,340*k+10,260*k+10,1);
      if(T>q1-.06){} else if(T<wFe) et(c,T,wRe,'elle le replie',720,60,56,BLEU); else if(T<wPe) et(c,T,wFe,'l’angle se ferme',720,60,56,ORANGE); else if(T<wAi) et(c,T,wPe,`plus petit${NBSP}: caché`,720,60,56,ROSE); else et(c,T,wAi,'un angle aigu',720,60,60,VERT,1); }
    else if(T>=l2){ /* le dossier part en arrière : l'angle s'ouvre, il dépasse */
      const S=[380,470], k=1.3, d=90+45*eaAs84P((T-vPa)/1.2), p=eaAs84P((T-(vPl-.7))/.7);
      transatAs84P(c,S,d,k,{lueurDos:T>=vGr&&T<vOb+1?.6+.4*Math.sin((T-vGr)*6):0}); if(T>=vOu) arcAs84P(c,S,d,90,Math.min(1,(T-vOu)/.5));
      if(T>=vPl-.7) feuilleAs84P(c,[S[0]+300*(1-p),S[1]],0,340*k,260*k,.85);
      const dz=T<vCa?0:Math.min(1,(T-vEn)/.8); carlinAs84P(c,T,1010,690,.55,{dort:Math.max(0,dz)});
      if(T<vOu) et(c,T,vAr,'en arrière',720,60,56,BLEU); else if(T<vGr) et(c,T,vOu,'l’angle s’ouvre',720,60,56,ORANGE); else if(T<vOb) et(c,T,vGr,`plus grand${NBSP}: ça dépasse`,720,60,56,ROSE); else et(c,T,vOb,'un angle obtus',720,60,60,VERT,1); }
    else if(T>=l1){ /* le dossier tout droit : un angle droit */
      const S=[380,470], k=1.3, p=eaAs84P((T-(uFe-.7))/.7); transatAs84P(c,S,90,k);
      if(T>=uDo&&T<uAs) et(c,T,uDo,'le dossier',170,200,54,BLEU); if(T>=uAs&&T<uFe-.8) et(c,T,uAs,'l’assise',700,400,54,BLEU);
      if(T>=uFe-.7) feuilleAs84P(c,[S[0]+300*(1-p),S[1]],0,340*k,260*k);
      if(T>=uAn) codeFA(c,S,[380,300],[600,470],{t:60,u:(T-uAn)/.4});
      carlinAs84P(c,T,1010,690,.55);
      if(T<uDr2) et(c,T,uDr,'tout droit',720,60,56,ORANGE); else if(T<uMa) et(c,T,uDr2,'un angle droit',720,60,58,VERT,1); else if(T<uPile) et(c,T,uMa,'parfait pour manger',720,60,56,BLEU); else et(c,T,uPile,`ça rentre pile${NBSP}!`,720,60,58,VERT,1); }
    else { /* l'accroche : la terrasse au soleil */
      terrasseAs84P(c); const S=[560,560], d=dosAcc(T); transatAs84P(c,S,d,.85); if(T>=tAng) arcAs84P(c,S,d,70,Math.min(1,(T-tAng)/.5));
      clemenceAs84P(c,395,708,.8,{brasD:[[110,-300],[190,-330]]}); carlinAs84P(c,T,940,700,.62);
      if(T>=finTitre+.08) et(c,T,finTitre+.08,'Clémence',380,200,56,BLEU);
      if(T<tDo) et(c,T,tTr,'des transats',640,60,54,ORANGE); else if(T<tLi) et(c,T,tDo,'le dossier s’incline',640,60,54,ORANGE); else if(T<tMa) et(c,T,tLi,'lire',640,60,58,BLEU); else if(T<tDor) et(c,T,tMa,'manger',640,60,58,BLEU); else if(T<tTout) et(c,T,tDor,'dormir',640,60,58,BLEU); else et(c,T,tTout,'tout dépend de l’angle',640,60,56,VERT,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph(`Quel est cet angle${NBSP}?`,mq1('Quel'),mq1('est',2),mq1('cet'),mq1('angle'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Obtus','obtus'],['Droit','droit'],['Aigu','aigu']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph('un angle aigu',mr1('un'),mr1('angle'),mr1('aigu'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Quel est cet angle${NBSP}?`,mq2('Quel'),mq2('est'),mq2('cet',2),mq2('angle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Obtus','obtus'],['Aigu','aigu'],['Droit','droit']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('un angle obtus',mr2('un'),mr2('angle'),mr2('obtus'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,uPile+1,'Aigu, droit<br>ou obtus ?');
  return { clips,FIN,titre:"Les transats de la fabricante de transats",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
