/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 54 : « Les pelotes de la fileuse » (micro ce2_donnees_double_entree), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-double-entree-paysage.json.
   Léonie, fileuse, compte ses pelotes : couleurs sur le côté (blanche, grise, brune), jours en haut (lundi, mardi, mercredi).
   blanche 4, 7, 5 ; grise 3, 6, 8 ; brune 9, 2, 5. Grise + mardi : la flèche orange suit la ligne, la bleue descend la colonne → 6.
   Q1 : brune, mardi ? A 6, B 2, C 9 → B (6 : ligne lâchée, 9 : colonne lâchée). Q2 : 8 pelotes grises, quel jour ? A lundi, B mardi, C mercredi → C.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd54P.
   ============================================================ */

/* Un tableau à double entrée (blanc, opaque) : lueurL (orange) / lueurC (bleu) / lueurK (jaune, la case) */
function tableauDd54PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]); c.fillRect(x,y,lc[0],H);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,146,43,${.4*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(77,171,247,${.4*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,212,59,${.95*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=8; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd54P(c,txt,x,y,t=46,coul='#212529',maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(txt).width; if(w>maxW){ t*=maxW/w; c.font=`800 ${t}px "Segoe UI"`; }
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd54P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Une flèche (pointe en x, y) : a = 0 vers la droite, π/2 vers le bas, −π/2 vers le haut */
function flecheDd54PE(c,x,y,s=1,a=0,coul='#ff922b',bord='#d9480f'){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(-50,-36); c.lineTo(-50,-16); c.lineTo(-108,-16); c.lineTo(-108,16); c.lineTo(-50,16); c.lineTo(-50,36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une pelote de laine (centre x, y ; r) */
function peloteDd54PE(c,x,y,r,coul,trait){ c.fillStyle=coul; c.strokeStyle=trait; c.lineWidth=Math.max(2,r*.09); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  for(const [a,k] of [[.5,.75],[-.4,.5],[1.3,.85]]){ c.beginPath(); c.ellipse(x,y,r*k,r*.95,a,0,7); c.stroke(); }
  c.beginPath(); c.moveTo(x+r*.7,y+r*.7); c.quadraticCurveTo(x+r*1.4,y+r*1.1,x+r*1.7,y+r*.9); c.stroke(); }
const LAINE_DD54P={blanche:['#f8f9fa','#adb5bd'],grise:['#adb5bd','#495057'],brune:['#8b5a2b','#4a2c14']};
/* Un panier de pelotes */
function panierDd54PE(c,x,y,w){ const h=w*.38; [['blanche',-.28],['grise',0],['brune',.28]].forEach(([k,dx],i)=>peloteDd54PE(c,x+dx*w,y-h-w*.06+(i%2)*8,w*.17,...LAINE_DD54P[k]));
  c.fillStyle='#c48a4a'; c.beginPath(); c.moveTo(x-w/2,y-h); c.lineTo(x+w/2,y-h); c.lineTo(x+w*.42,y); c.lineTo(x-w*.42,y); c.closePath(); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(x-w/2+w*.02*k,y-h+k*h/4); c.lineTo(x+w/2-w*.02*k,y-h+k*h/4); c.stroke(); } }
/* Le rouet : grande roue à rayons, pied, bobine */
function rouetDd54PE(c,x,y,R,a){ c.strokeStyle='#8a5a2b'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x-R*.7,y+R*1.5); c.moveTo(x,y); c.lineTo(x+R*.7,y+R*1.5); c.moveTo(x-R*.9,y+R*1.5); c.lineTo(x+R*1.6,y+R*1.5); c.stroke();
  c.lineWidth=10; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.lineWidth=4; for(let i=0;i<8;i++){ const t=a+i*Math.PI/4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+R*Math.cos(t),y+R*Math.sin(t)); c.stroke(); }
  c.fillStyle='#6b4423'; c.beginPath(); c.arc(x,y,R*.12,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(x+R*1.1,y+R*.2,R*.5,R*.3,8); c.fill();
  c.strokeStyle='rgba(248,249,250,.9)'; c.lineWidth=2; c.beginPath(); c.moveTo(x+R*1.35,y+R*.35); c.quadraticCurveTo(x+R*1.8,y-R*.2,x+R*2.1,y-R*.1); c.stroke(); }
/* L'atelier : murs chauds, poutres */
function atelierDd54PE(c){ c.fillStyle='#f3d9b1'; c.fillRect(-100,0,1220,720); c.fillStyle='#8a5a2b'; c.fillRect(-100,0,1220,40); for(let i=0;i<6;i++) c.fillRect(-100+i*240,0,30,560);
  c.fillStyle='#b97a3a'; c.fillRect(-100,560,1220,160); c.strokeStyle='#8a5a2b'; c.lineWidth=3; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-100,580+i*20); c.lineTo(1120,580+i*20); c.stroke(); } }
/* LÉONIE, la fileuse : foulard rouge, tablier, robe bleue, assise */
function leonieDd54PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#6b4423'; c.fillRect(-70,-200,140,24); c.fillRect(-60,-176,18,176); c.fillRect(42,-176,18,176);
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-62,-420,124,240,28); c.fill(); c.beginPath(); c.roundRect(-80,-220,160,60,20); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-70,-40,50,40,10); c.roundRect(20,-40,50,40,10); c.fill(); c.fillStyle='#364fc7'; c.fillRect(-64,-170,40,132); c.fillRect(24,-170,40,132);
  c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(-46,-360,92,190,14); c.fill();
  c.strokeStyle='#364fc7'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-50,-395); c.lineTo(-100,-300); c.moveTo(50,-395); c.lineTo(-30,-290); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-104,-294,16,0,7); c.arc(-34,-286,16,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-452,24,36); c.beginPath(); c.arc(0,-484,42,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-494,46,Math.PI*.95,Math.PI*2.05); c.fill(); c.beginPath(); c.moveTo(36,-480); c.lineTo(70,-440); c.lineTo(46,-436); c.closePath(); c.fill();
  c.fillStyle='#fff'; for(const [a,b] of [[-20,-520],[10,-528],[30,-506]]){ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-480,5,0,7); c.arc(14,-480,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-466,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['double-entree']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.975,'01-deux':4.92,'02-croiser':10.12,'03-tenir':5.115,'04-question':13.105,'04b-reponse':13.59,
    '05-question':13.355,'05b-reponse':9.61,'06-appris':8.565,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-deux':1.2,'02-croiser':1.2,'03-tenir':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,cr,te,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:56px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLeonie0=m0('Léonie'), tFileuse0=m0('fileuse'), tRouet0=m0('rouet'), tLaine0=m0('laine'), tFil0=m0('fil'), tPelotes0=m0('pelotes'), tTableau0=m0('tableau');
  const m1=(w,k=1)=>mot('01-deux',w,k), tTableau1=m1('tableau'), tDeux1=m1('deux'), tCouleurs1=m1('couleurs'), tJours1=m1('jours');
  const m2=(w,k=1)=>mot('02-croiser',w,k), tGrises2=m2('grises'), tMardi2=m2('mardi'), tLigne2=m2('ligne'), tDescend2=m2('descend'), tMardi2b=m2('mardi',2), tCroisent2=m2('croisent'), tSix2=m2('six');
  const m3=(w,k=1)=>mot('03-tenir',w,k), tLigne3=m3('ligne'), tColonne3=m3('colonne'), tBout3=m3('bout'), tLache3=m3('lâche');
  const mq1=(w,k=1)=>mot('04-question',w,k), tBrunesQ=mq1('brunes'), tMardiQ=mq1('mardi');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tLigneR=mr1('Ligne'), tColonneR=mr1('colonne'), tDeuxR=mr1('deux'), tPelotesR=mr1('pelotes'),
    tSixR=mr1('Six'), tLacheeR=mr1('lâchée'), tNeufR=mr1('Neuf'), tLacheeR2=mr1('lâchée',2);
  const mq2=(w,k=1)=>mot('05-question',w,k), tHuitQ=mq2('huit'), tGrisesQ=mq2('grises');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tLigne2r=mr2('ligne'), tTrois2=mr2('trois'), tSix2r=mr2('six'), tHuit2=mr2('huit'), tRemonte2=mr2('remonte'), tMercredi2=mr2('mercredi');
  const mA=(w,k=1)=>mot('06-appris',w,k), tLigneA=mA('ligne'), tColonneA=mA('colonne'), tCaseA=mA('case'), tCroisentA=mA('croisent');
  const finTitre=tLeonie0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BL='#74c0fc', OR='#ffa94d';
  const JOURS=['lundi','mardi','mercredi'], LIG=[['blanche',[4,7,5]],['grise',[3,6,8]],['brune',[9,2,5]]];
  /* le tableau de la leçon, celui des questions (x < 512) */
  const TL={x:40,y:110,lc:[240,240,240,240],lh:[100,112,112,112]}, TQ={x:-86,y:34,lc:[148,132,132,186],lh:[92,120,120,120]}; /* -ql p54b : colonne « mercredi » plus large → jours plus grands ; ≥ 25 px du panneau */ /* HD : colonnes égales, tableau des questions agrandi */
  /* HD : une seule taille pour les 3 jours, une seule pour les 3 couleurs, ≥ 12 px de marge dans chaque case */
  function tailleDd54P(c,mots,t,w){ c.font=`800 ${t}px "Segoe UI"`; const m=Math.max(...mots.map(s=>c.measureText(s).width)); return m>w?t*w/m:t; }
  function pelotes(c,G,{lL={},lC={},lK={},gros={},barre={},z=1}={}){ const k0=G.lh[1]/112;
    const tJ=Math.min(...JOURS.map((j,i)=>tailleDd54P(c,[j],54*k0,G.lc[i+1]-24))), tN=tailleDd54P(c,LIG.map(l=>l[0]),54*k0,G.lc[0]-46); /* -ql p54c : « blanche » ne remplit plus sa pastille */
    return tableauDd54PE(c,{...G,z,lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y,w,h)=>{
      if(ri===0){ if(k) encreDd54P(c,JOURS[k-1],x,y,tJ,'#1864ab'); return; }
      const [nom,ns]=LIG[ri-1];
      if(k===0){ const [fond,trait]=LAINE_DD54P[nom]; c.fillStyle=fond; c.strokeStyle=trait; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2+7,y-h/2+10,w-14,h-20,16); c.fill(); c.stroke();
        encreDd54P(c,nom,x,y,tN,nom==='brune'?'#fff':'#212529'); }
      else { const key=ri+','+k; encreDd54P(c,String(ns[k-1]),x,y,80*k0*(gros[key]||1),gros[key]>1?ROUGE:'#212529');
        if(barre[key]>0){ const u=Math.min(1,barre[key]); c.strokeStyle='#e03131'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-40*k0,y+32*k0); c.lineTo(x-40*k0+80*k0*u,y-32*k0); c.stroke(); } } }}); }
  /* flèche orange le long de la ligne ri (u de 0 à 1, jusqu'à la colonne k) ; flèche bleue dans la colonne k (u de 0 à 1, jusqu'à la ligne ri) */
  function flecheL(c,R,ri,k,u,s){ return; /* HD 13/12 : flèche retirée, le surlignage suffit */ const x0=R.cx(0)-30, x1=R.cx(k)+26*s/.5; flecheDd54PE(c,x0+(x1-x0)*douxE(Math.min(1,u)),R.cy(ri)+34*s/.45,s); }
  function flecheC(c,R,ri,k,u,s){ return; /* HD 13/12 : flèche retirée, le surlignage suffit */ const y0=R.cy(0)+10, y1=R.cy(ri)-8; flecheDd54PE(c,R.X(k)+34*s/.5,y0+(y1-y0)*douxE(Math.min(1,u)),s,Math.PI/2,'#4dabf7','#1864ab'); }
  function flecheMonte(c,R,ri,k,u,s){ return; /* HD 13/12 : flèche retirée, le surlignage suffit */ const y0=R.cy(ri)+30, y1=R.cy(0)+44*s/.5; flecheDd54PE(c,R.X(k)+34*s/.5,y0+(y1-y0)*douxE(Math.min(1,u)),s,-Math.PI/2,'#4dabf7','#1864ab'); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tLigneA) ecrireDd54P(c,'① un doigt sur la ligne',500,250,72,OR,900);
      if(T>=tColonneA) ecrireDd54P(c,'② un doigt sur la colonne',500,400,72,BL,900);
      if(T>=tCaseA) ecrireDd54P(c,'③ la case où ils se croisent',500,550,72,J,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=de){ /* 01 à 03 : deux entrées ; croiser ; tenir */
      const lC={}, lK={}, lL={}, gros={};
      if(T<cr){ if(T>=tCouleurs1&&T<tJours1+.2) lC[0]=Math.min(1,entreE(T,tCouleurs1-.2,tCouleurs1+.2)); if(T>=tJours1) lL[0]=Math.min(1,entreE(T,tJours1-.2,tJours1+.2)); }
      else { if(T>=tLigne2) lL[2]=Math.min(1,entreE(T,tLigne2,tLigne2+.5)); if(T>=tDescend2) lC[2]=Math.min(1,entreE(T,tDescend2,tDescend2+.5));
        if(T>=tCroisent2) lK['2,2']=1; if(T>=tSix2) gros['2,2']=1+.25*douxE(entreE(T,tSix2,tSix2+.4)); }
      const R=pelotes(c,TL,{lC,lK,lL,gros,z:zoom(T,tTableau1,.45)});
      if(T<cr&&T>=tDeux1) etiquetteME(c,'deux entrées',500,52,56,{z:zoom(T,tDeux1,.45),coul:BLEU});
      if(T<cr&&T>=tCouleurs1) etiquetteME(c,'les couleurs',205,640,52,{z:zoom(T,tCouleurs1,.45),coul:VERT});
      if(T<cr&&T>=tJours1) etiquetteME(c,'les jours, en haut',690,640,52,{z:zoom(T,tJours1,.45),coul:BLEU});
      if(T>=cr){ if(T>=tLigne2) flecheL(c,R,2,2,entreE(T,tLigne2,tCroisent2),.55); if(T>=tDescend2) flecheC(c,R,2,2,entreE(T,tDescend2,tCroisent2),.55);
        if(T<te&&T>=tGrises2) etiquetteME(c,`grise, mardi${T>=tSix2?' → 6':`${NBSP}?`}`,500,640,56,{z:zoom(T,tGrises2,.45),coul:T>=tSix2?BLEU:ROSE});
        if(T>=te&&T>=tLigne3) etiquetteME(c,'ligne ET colonne',290,52,52,{z:zoom(T,tLigne3,.45),coul:ORANGE});
        if(T>=te&&T>=tLache3) etiquetteME(c,`on ne lâche aucun doigt${NBSP}!`,500,640,52,{z:zoom(T,tLache3,.45),coul:ROUGE}); }
      tab.maj(); return; }
    /* l'accroche : l'atelier, Léonie au rouet, les paniers de pelotes */
    atelierDd54PE(c);
    rouetDd54PE(c,560,360,150,T*1.5); panierDd54PE(c,120,680,230); panierDd54PE(c,330,690,190);
    leonieDd54PE(c,860,700,.92);
    if(T>=tLeonie0) etiquetteME(c,'Léonie',860,86,62,{z:zoom(T,tLeonie0,.45),coul:BLEU});
    if(T>=tFileuse0) etiquetteME(c,'fileuse',300,86,58,{z:zoom(T,tFileuse0,.45),coul:ORANGE});
    if(T>=tLaine0&&T<tPelotes0) etiquetteME(c,T>=tFil0?'la laine → du fil':'la laine',300,190,54,{z:zoom(T,tLaine0,.45),coul:VERT});
    if(T>=tPelotes0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tPelotes0,tPelotes0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'ses pelotes',400,300,64,{z:zoom(T,tPelotes0,.45),coul:VERT}); }
    if(T>=tTableau0) etiquetteME(c,'dans un tableau',400,440,64,{z:zoom(T,tTableau0,.45),coul:BLEU});
    tab.maj();
  }
  /* Q1 : brune, mardi ? → 2 ; 6 = ligne lâchée (grise), 9 = colonne lâchée (lundi) */
  function question1(c,T){ const enR=T>=r1, lL={}, lK={}, lC={}, gros={}, barre={};
    if(enR){ if(T>=tLigneR) lL[3]=Math.min(1,entreE(T,tLigneR,tLigneR+.5)); if(T>=tColonneR) lC[2]=Math.min(1,entreE(T,tColonneR,tColonneR+.5));
      if(T>=tDeuxR){ lK['3,2']=1; gros['3,2']=1+.2*douxE(entreE(T,tDeuxR,tDeuxR+.4)); }
      if(T>=tSixR) barre['2,2']=entreE(T,tSixR,tSixR+.4); if(T>=tNeufR) barre['3,1']=entreE(T,tNeufR,tNeufR+.4); }
    const R=pelotes(c,TQ,{lL,lK,lC,gros,barre});
    if(!enR){ panierDd54PE(c,425,690,165); if(T>=tBrunesQ) etiquetteME(c,T>=tMardiQ?`brune, mardi${NBSP}?`:'brune',130,560,52,{z:zoom(T,tBrunesQ,.45),coul:ROSE,lueur:1}); return; }
    if(T>=tLigneR) flecheL(c,R,3,2,entreE(T,tLigneR,tDeuxR),.45); if(T>=tColonneR) flecheC(c,R,3,2,entreE(T,tColonneR,tDeuxR),.45);
    if(T>=tDeuxR) etiquetteME(c,'brune, mardi → 2',212,545,48,{z:zoom(T,tDeuxR,.45),coul:BLEU});
    if(T>=tSixR) ecrireDd54P(c,`✗ 6${NBSP}: ligne lâchée`,212,612,46,RG,560);
    if(T>=tNeufR) ecrireDd54P(c,`✗ 9${NBSP}: colonne lâchée`,212,672,46,RG,560);
  }
  /* Q2 : 8 pelotes grises, quel jour ? la ligne grise 3, 6, 8 ; je remonte la colonne du 8 : mercredi */
  function question2(c,T){ const enR=T>=r2, lL={}, lK={}, lC={}, gros={};
    if(enR){ if(T>=tLigne2r) lL[2]=Math.min(1,entreE(T,tLigne2r,tLigne2r+.5));
      [[tTrois2,1],[tSix2r,2],[tHuit2,3]].forEach(([t,k])=>{ if(T>=t&&(k===3||T<tHuit2)) lK['2,'+k]=Math.min(1,entreE(T,t,t+.25)); });
      if(T>=tRemonte2) lC[3]=Math.min(1,entreE(T,tRemonte2,tRemonte2+.5)); if(T>=tMercredi2) lK['0,3']=1; }
    const R=pelotes(c,TQ,{lL,lK,lC,gros});
    if(!enR){ panierDd54PE(c,425,690,165); if(T>=tHuitQ) etiquetteME(c,T>=tGrisesQ?'8 grises':'8',130,560,52,{z:zoom(T,tHuitQ,.45),coul:ROSE,lueur:1});
      if(T>=tGrisesQ+.6) ecrireDd54P(c,`quel jour${NBSP}?`,130,640,48,RG,300); return; }
    if(T>=tLigne2r) flecheL(c,R,2,T>=tHuit2?3:T>=tSix2r?2:1,entreE(T,tLigne2r,tHuit2),.45);
    if(T>=tRemonte2) flecheMonte(c,R,2,3,entreE(T,tRemonte2,tMercredi2),.45);
    if(T>=tHuit2) ecrireDd54P(c,`grise${NBSP}: 3, 6, 8`,212,550,50,OR,560);
    if(T>=tMercredi2) etiquetteME(c,'8 grises → mercredi',212,635,48,{z:zoom(T,tMercredi2,.45),coul:BLEU});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de pelotes brunes'),qa('Léonie a-t-elle'),qa(`filées mardi${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel jour Léonie a-t-elle'),qb('filé huit'),qb(`pelotes grises${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6',tqa('A'),tqa('six')],['2',tqa('B'),tqa('deux')],['9',tqa('C'),tqa('neuf')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('2 pelotes',[tDeuxR,tPelotesR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['lundi',tqb('A'),tqb('lundi')],['mardi',tqb('B'),tqb('mardi')],['mercredi',tqb('C'),tqb('mercredi')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`mercredi${NBSP}!`,[tMercredi2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSix2+.8,`Tableau à<br>double entrée`);
  return { clips,FIN,titre:'Les pelotes de la fileuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,cr,te,q1,r1,q2,r2,ap,f],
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
