/* ============================================================
   Série Ti Margo, problèmes CE1 — PAYSAGE 06 : « Les samoussas du cuisinier » (micro ce1_probleme_mixte), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-mixte-paysage.json.
   Hugo : 3 plateaux de 10 samoussas, puis 7 de plus. Étape 1 : 3 × 10 = 30 ; étape 2 : 30 + 7 = 37 (flèche entre les deux « 30 »).
   Questions : 4 filets de 5 oignons, il en utilise 6 → A (20 − 6 = 14) ; 2 boîtes de 6 œufs + 3 → B (12 + 3 = 15).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Hugo, le cuisinier : veste blanche, pantalon à carreaux, toque ; (x, yBas) = les pieds ; ≈ 400 px de haut à s = 1 */
function cuisinierOp6E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#495057'; c.fillRect(-30,-118,26,100); c.fillRect(4,-118,26,100);
  c.fillStyle='#f8f9fa'; for(let j=0;j<10;j++) for(let i=0;i<6;i++) if((i+j)%2) c.fillRect(-30+i*10+(i>2?8:0),-118+j*10,9,9);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-50,-268,100,160,22); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const [u,v] of [[-14,-230],[14,-230],[-14,-195],[14,-195],[-14,-160],[14,-160]]){ c.beginPath(); c.arc(u,v,4,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-26,-266); c.lineTo(26,-266); c.lineTo(0,-238); c.closePath(); c.fill();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e9ecef'; c.lineWidth=24; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-66,-156); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(-68,-146,14,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),14,0,7); c.fill();
  c.fillStyle='#c68642'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-14,-288); c.quadraticCurveTo(-6,-282,0,-288); c.quadraticCurveTo(6,-282,14,-288); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-30,-362,60,30,6); c.fill(); c.stroke();
  c.beginPath(); c.arc(-24,-376,22,0,7); c.arc(0,-392,26,0,7); c.arc(24,-376,22,0,7); c.fill(); c.stroke();
  c.fillRect(-28,-376,56,22);
  c.restore(); }
/* Un samoussa (triangle doré) : (x, y) = le centre, a = le côté */
function samoussaOp6E(c,x,y,a,{z=1,lueur=0,rot=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.rotate(rot); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(0,0,a*.75,0,7); c.fill(); }
  const h=a*.87; c.fillStyle='#f4a742'; c.strokeStyle='#b8651b'; c.lineWidth=2.5; c.lineJoin='round';
  c.beginPath(); c.moveTo(0,-h*.62); c.lineTo(a/2,h*.38); c.lineTo(-a/2,h*.38); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(184,101,27,.6)'; c.beginPath(); c.moveTo(0,-h*.62); c.lineTo(0,h*.38); c.stroke(); c.restore(); }
/* Un plateau de 10 samoussas (2 rangées de 5) et une assiette de n samoussas */
function plateauSamOp6E(c,x,y,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=210, H=130; c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-W/2-14,-H/2-14,W+28,H+28,22); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,14); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-W/2+8,-H/2+8,W-16,H-16,10); c.fill();
  for(let i=0;i<10;i++) samoussaOp6E(c,-76+(i%5)*38,-24+Math.floor(i/5)*50,40,{rot:(i%2)?Math.PI:0});
  c.restore(); }
function assietteSamOp6E(c,x,y,n,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,0,150,76,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,132,62,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,0,100,44,0,0,7); c.stroke();
  for(let i=0;i<n;i++) samoussaOp6E(c,-75+(i%4)*50+(i>=4?25:0),-16+Math.floor(i/4)*36,40,{rot:(i%2)?Math.PI:0});
  c.restore(); }
/* Un oignon (centre, rayon) et un filet (5 oignons) */
function oignonOp6E(c,x,y,r,{z=1,lueur=0,terne=0}={}){ if(z<=0) return; r*=Math.min(1.12,z); c.globalAlpha=terne?.25:1;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.arc(x,y,r*1.4,0,7); c.fill(); }
  c.fillStyle='#c2793b'; c.strokeStyle='#7a4a2a'; c.lineWidth=2; c.beginPath(); c.moveTo(x,y-r*1.25); c.quadraticCurveTo(x+r*1.15,y-r*.4,x+r*.9,y+r*.5); c.quadraticCurveTo(x,y+r*1.15,x-r*.9,y+r*.5); c.quadraticCurveTo(x-r*1.15,y-r*.4,x,y-r*1.25); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,74,42,.5)'; c.beginPath(); c.moveTo(x,y-r); c.quadraticCurveTo(x+r*.4,y,x,y+r*.9); c.stroke(); c.globalAlpha=1; }
/* Un œuf (centre, hauteur) et une boîte de 6 œufs ouverte (centre) */
function oeufOp6E(c,x,y,h,{z=1,lueur=0}={}){ if(z<=0) return; h*=Math.min(1.12,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.ellipse(x,y,h*.6,h*.72,0,0,7); c.fill(); }
  c.fillStyle='#fff4e6'; c.strokeStyle='#c08550'; c.lineWidth=2.5; c.beginPath(); c.ellipse(x,y,h*.38,h*.5,0,0,7); c.fill(); c.stroke(); }
function boiteOeufsOp6E(c,x,y,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), W=180, H=110; c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-W/2-12,-H/2-12,W+24,H+24,16); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,12); c.fill(); c.stroke();
  for(let i=0;i<6;i++) oeufOp6E(c,-56+(i%3)*56,-24+Math.floor(i/3)*50,46);
  c.restore(); }
/* Une marmite */
function marmiteOp6E(c,x,yBas,w){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-w*.6,w,w*.6,[6,6,w*.2,w*.2]); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.fillRect(x-w/2-18,yBas-w*.5,18,12); c.fillRect(x+w/2,yBas-w*.5,18,12);
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x,yBas-w*.6,w/2,12,0,0,7); c.fill(); }
/* Deux calculs l'un sous l'autre : le résultat de la ligne 1 juste au-dessus du 1er nombre de la ligne 2 (flèche) */
const posTokOp6=(toks,x0,taille)=>{ const w=toks.map(s=>s.length>1?taille*(.42+.5*s.length):taille*.98), L=w.reduce((a,b)=>a+b,0); let x=x0-L/2; return w.map(v=>{ const cx=x+v/2; x+=v; return cx; }); };
function deuxLignesOp6E(c,T,x1,y1,y2,l1,l2,taille,{lab1=-1,lab2=-1,fleche=-1,labX=null}={}){
  const p1=posTokOp6(l1.toks,x1,taille), x2=x1, p2=posTokOp6(l2.toks,x2,taille);
  if(lab1>=0&&T>=lab1) ecrire(c,'étape 1',labX!=null?labX:x1-330*taille/80,y1,44*taille/80*zoom(T,lab1,.4),CRAIE.jaune);
  if(T>=l1.ts[0]) formuleE(c,T,x1,y1,l1.toks,l1.ts,taille,l1.cols);
  if(lab2>=0&&T>=lab2) ecrire(c,'étape 2',labX!=null?labX:x1-330*taille/80,y2,44*taille/80*zoom(T,lab2,.4),CRAIE.jaune);
  if(l2.ts&&T>=l2.ts[0]) formuleE(c,T,x2,y2,l2.toks,l2.ts,taille,l2.cols);
  if(fleche>=0&&T>=fleche){ /* le résultat de la ligne 1 descend vers le 1er nombre de la ligne 2 */
    const u=entreE(T,fleche,fleche+.5), xa=p1[p1.length-1]-taille*.25, ya=y1+taille*.5, xb=p2[0]+taille*.25, yb=y2-taille*.62;
    const xu=xa+(xb-xa)*u, yu=ya+(yb-ya)*u;
    c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=5; c.beginPath(); c.moveTo(xa,ya); c.lineTo(xu,yu); c.stroke();
    if(u>=1){ const an=Math.atan2(yb-ya,xb-xa); c.beginPath(); c.moveTo(xb+Math.cos(an)*6,yb+Math.sin(an)*6);
      c.lineTo(xb-Math.cos(an-.45)*20,yb-Math.sin(an-.45)*20); c.lineTo(xb-Math.cos(an+.45)*20,yb-Math.sin(an+.45)*20); c.closePath(); c.fill(); } } }

FILMS['mixte']=function(outils){
  const DUR={'00-accroche':14.42,'01-etape1':5.865,'02-etape2':6.385,'03-deux':8.2,'04-question':17.425,'04b-reponse':12.01,
    '05-question':16.2,'05b-reponse':8.415,'06-appris':8.955,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-etape1':1.2,'02-etape2':1.2,'03-deux':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,e1,e2,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tHugo0=m0('Hugo'), tTrois0=m0('trois'), tDix0=m0('dix'), tSept0=m0('sept'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-etape1',w,n), tEtape1=m1('Étape'), tPlateaux1=m1('plateaux'), tTrois1=m1('Trois'), tFois1=m1('fois'), tDix1=m1('dix'), tTrente1=m1('trente');
  const m2=(w,n=1)=>mot('02-etape2',w,n), tEtape2=m2('Étape'), tSept2=m2('sept'), tTrente2=m2('Trente'), tPlus2=m2('plus'), tSept2b=m2('sept',2), tTrenteS2=m2('trente-sept');
  const m3=(w,n=1)=>mot('03-deux',w,n), tMulti3=m3('multiplication'), tAddition3=m3('addition'), tResultat3=m3('résultat');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('quatre'), tCinqQ=mq1('cinq'), tSixQ=mq1('six');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tEtape1r=mr1('Étape'), tQuatre1=mr1('quatre'), tFois1r=mr1('fois'), tCinq1=mr1('cinq'), tVingt1=mr1('vingt'), tEtape2r=mr1('Étape',2), tVingt1b=mr1('vingt',2), tMoins1=mr1('moins'), tSix1=mr1('six'), tQuatorze1=mr1('quatorze'), tB1=mr1('B');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ=mq2('deux'), tSixQ2=mq2('six'), tTroisQ=mq2('trois');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tEtape1r2=mr2('Étape'), tDeux2=mr2('deux'), tFois2=mr2('fois'), tSix2=mr2('six'), tDouze2=mr2('douze'), tEtape2r2=mr2('Étape',2), tDouze2b=mr2('douze',2), tPlus2r=mr2('plus'), tTrois2=mr2('trois'), tQuinze2=mr2('quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPareilsA=mA('pareils'), tChoseA=mA('chose'), tMultiplieA=mA('multiplie'), tAjouteA=mA("j'ajoute"), tEnleveA=mA("j'enlève");
  const finTitre=tJe-.08;

  /* les 3 plateaux et l'assiette de 7 */
  const PL=[[410,395],[650,395],[890,395]], AS=[650,575];
  function cuisine(c,T){
    PL.forEach(([x,y],i)=>{ const t=tTrois0+i*.15; if(T<t&&T<e1) return;
      plateauSamOp6E(c,x,y,{z:T>=e1?1:zoom(T,t,.4),lueur:(T>=e1&&T<e2&&T>=tPlateaux1)||(T>=de&&T>=tMulti3&&T<tAddition3)?.8:0}); });
    if(T>=tSept0||T>=e1){ let [x,y]=AS; if(T>=e2&&T>=tSept2){ const u=entreE(T,tSept2,tSept2+.8); y=y-30*u; }
      assietteSamOp6E(c,x,y,7,{z:T>=e1?1:zoom(T,tSept0,.4),lueur:(T>=e2&&T<de&&T>=tSept2)||(T>=de&&T>=tAddition3&&T<tResultat3)?.8:0}); }
    if(T>=tDix0&&T<e1) PL.forEach(([x,y])=>ecrire(c,'10',x,y+90,40,'#e67700'));
    if(T>=e1) PL.forEach(([x,y])=>ecrire(c,'10',x,y+90,40,'#e67700'));
    if(T>=tSept0) ecrire(c,'7',AS[0]+175,AS[1],48,'#e67700');
  }

  /* question 1 : 4 filets de 5 oignons ; 6 vont dans la marmite */
  const FX=[70,180,290,400];
  function oignons(c,T){
    FX.forEach((x,i)=>{ const t=tQuatreQ+i*.15; if(T<t) return; const z=T>=r1?1:zoom(T,t,.4);
      c.strokeStyle='rgba(255,146,43,.8)'; c.lineWidth=2; c.beginPath(); c.roundRect(x-48,135,96,170,18); c.stroke();
      for(let j=0;j<5;j++){ const n=i*5+j, parti=T>=r1&&n>=14&&T>=tSix1+(n-14)*.06; const ox=x-22+(j%2)*44, oy=170+Math.floor(j/2)*55+(j===4?0:0);
        oignonOp6E(c,j===4?x:ox,oy,22,{z,terne:parti,lueur:T>=r1&&n<14&&T>=tQuatorze1?.8:(T>=r1&&T>=tFois1r&&T<tVingt1b?.5:0)}); if(parti) croixE(c,j===4?x:ox,oy,30,1); } });
    marmiteOp6E(c,380,470,110);
    if(T>=tQuatreQ) ecrire(c,'4 filets de 5',200,80,46*zoom(T,tQuatreQ,.4),CRAIE.jaune);
    if(T>=tSixQ) rondNombreE(c,'−6',230,430,38,{z:zoom(T,tSixQ,.5),coul:'#ff8787'});
    if(T>=r1) deuxLignesOp6E(c,T,290,545,630,{toks:['4','×','5','=','20'],ts:[tQuatre1,tFois1r,tCinq1,tVingt1,tVingt1],cols:[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.jaune]},
      {toks:['20','−','6','=','14'],ts:T>=tVingt1b?[tVingt1b,tMoins1,tSix1,tQuatorze1,tQuatorze1]:null,cols:[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]},
      54,{fleche:tVingt1b,lab1:tEtape1r,lab2:tEtape2r,labX:60});
    if(T>=r1&&T>=tB1){ bandeauE(c,240,690,440,52,1); ecrire(c,'B : la 1re étape seulement',240,690,32,'#ced4da'); }
  }
  /* question 2 : 2 boîtes de 6 œufs, et 3 œufs à côté */
  function oeufs(c,T){
    [[125,250],[345,250]].forEach(([x,y],i)=>{ const t=tDeuxQ+i*.15; if(T>=t) boiteOeufsOp6E(c,x,y,{z:T>=r2?1:zoom(T,t,.4),lueur:T>=r2&&T>=tDeux2&&T<tDouze2b?.8:(T>=r2&&T>=tQuinze2?.6:0)}); });
    for(let i=0;i<3;i++){ const t=tTroisQ+i*.1; if(T>=t) oeufOp6E(c,165+i*75,420,62,{z:T>=r2?1:zoom(T,t,.35),lueur:T>=r2&&T>=tTrois2?.8:0}); }
    if(T>=tSixQ2) ecrire(c,'2 boîtes de 6',235,110,46*zoom(T,tSixQ2,.4),CRAIE.jaune);
    if(T>=tTroisQ) rondNombreE(c,'+3',410,420,36,{z:zoom(T,tTroisQ,.5),coul:CRAIE.ok});
    if(T>=r2) deuxLignesOp6E(c,T,290,545,630,{toks:['2','×','6','=','12'],ts:[tDeux2,tFois2,tSix2,tDouze2,tDouze2],cols:[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.jaune]},
      {toks:['12','+','3','=','15'],ts:T>=tDouze2b?[tDouze2b,tPlus2r,tTrois2,tQuinze2,tQuinze2]:null,cols:[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]},
      54,{fleche:tDouze2b,lab1:tEtape1r2,lab2:tEtape2r2,labX:60});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* je multiplie d'abord, puis j'ajoute ou j'enlève */
      if(T>=tPareilsA) ecrire(c,'des groupes pareils',528,120,62*zoom(T,tPareilsA,.4),CRAIE.blanc);
      if(T>=tChoseA) ecrire(c,'+ ou − quelque chose',528,205,56*zoom(T,tChoseA,.4),'#ffa94d');
      if(T>=tMultiplieA) ecrire(c,"1. je multiplie d'abord",528,350,66*zoom(T,tMultiplieA,.4),CRAIE.jaune);
      if(T>=tAjouteA) ecrire(c,"2. puis j'ajoute",528,470,66*zoom(T,tAjouteA,.4),CRAIE.ok);
      if(T>=tEnleveA) ecrire(c,"ou j'enlève",528,570,66*zoom(T,tEnleveA,.4),'#ff8787');
      tab.maj(); return; }
    if(T>=q2){ oeufs(c,T); tab.maj(); return; }
    if(T>=q1){ oignons(c,T); tab.maj(); return; }

    /* la cuisine du restaurant, casseroles brillantes */
    c.fillStyle='#f1f3f5'; c.fillRect(0,0,1056,720); c.strokeStyle='#dee2e6'; c.lineWidth=2; c.save(); c.beginPath(); c.rect(0,0,1056,300); c.clip(); for(let x=0;x<1056;x+=60) for(let y=0;y<300;y+=60) c.strokeRect(x,y,60,60); c.restore();
    c.fillStyle='#adb5bd'; c.fillRect(270,300,786,24); c.fillStyle='#ced4da'; c.fillRect(270,324,786,396);
    if(T<e1) for(const [x,w] of [[330,70],[440,90],[960,80]]){ /* 30/11 : les casseroles du mur transparaissaient sous le bandeau des étapes */ c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,250-w*.5,w,w*.5,6); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(x-w*.35,250-w*.42,w*.12,w*.3); }
    cuisinierOp6E(c,130,700,1.12,{z:zoom(T,tHugo0-.3,.4),salut:T>=tHugo0&&T<tHugo0+1.6?1:0,T});
    cuisine(c,T);
    if(T<e1){
      if(T>=tTrois0) rondNombreE(c,'3',560,90,46,{z:zoom(T,tTrois0,.5)});
      if(T>=tDix0) ecrire(c,'plateaux de 10',800,90,50*zoom(T,tDix0,.4),'#1864ab');
      if(T>=tSept0) rondNombreE(c,'+7',560,190,46,{z:zoom(T,tSept0,.5),coul:CRAIE.ok});
      if(T>=tCombien0) rondNombreE(c,'?',760,190,46,{z:zoom(T,tCombien0,.5),coul:'#e8590c'}); }
    else { bandeauE(c,640,135,820,240,1);
      deuxLignesOp6E(c,T,660,80,190,{toks:['3','×','10','=','30'],ts:[tTrois1,tFois1,tDix1,tTrente1,tTrente1],cols:[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.jaune]},
        {toks:['30','+','7','=','37'],ts:T>=e2&&T>=tTrente2?[tTrente2,tPlus2,tSept2b,tTrenteS2,tTrenteS2]:null,cols:[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.ok]},
        72,{lab1:tEtape1,lab2:T>=e2?tEtape2:-1,fleche:T>=de?tResultat3:-1,labX:330}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Combien'); const phrase1=[qa("Combien d'oignons lui reste‑t‑il ?")]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien d'œufs ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['14',tqa('A'),tqa('quatorze')],['20',tqa('B'),tqa('vingt')],['15',tqa('C'),tqa('quinze')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('4 × 5 = 20',[tQuatre1,tFois1r,tCinq1,tVingt1,tVingt1]),phraseE('20 − 6 = 14',[tVingt1b,tMoins1,tSix1,tQuatorze1,tQuatorze1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['11',tqb('A'),tqb('onze')],['15',tqb('B'),tqb('quinze')],['36',tqb('C'),tqb('trente-six')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('2 × 6 = 12',[tDeux2,tFois2,tSix2,tDouze2,tDouze2]),phraseE('12 + 3 = 15',[tDouze2b,tPlus2r,tTrois2,tQuinze2,tQuinze2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-deux')-.5,'×, puis<br>+ ou −');
  return { clips,FIN,titre:'Les samoussas du cuisinier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,e1,e2,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=e2&&T>=tTrenteS2)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
