/* ============================================================
   Série Ti Margo, multiplication CE1 — PAYSAGE 01 : « Les pots de l'apicultrice » (micro ce1_multiplication_sens), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-sens-paysage.json.
   Trois caisses de quatre pots de miel : 4 + 4 + 4 ; le même nombre trois fois : 3 fois 4 ; 4, 8, 12 ; 3 fois 4 = 12.
   Questions : 6 + 6 + 6 + 6 (4 boîtes de 6 œufs) → A (4 fois 6) ; 5 bancs de 3 enfants → C (15).
   Épisode 01 : « fois » écrit en toutes lettres, pas de signe. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formulePms1(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* L'apicultrice : combinaison blanche, gants jaunes, chapeau et voile ; (x, yBas) = les pieds ; ≈ 375 px de haut à s = 1 */
function apicultricePms1(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-32,-22,28,22,6); c.roundRect(4,-22,28,22,6); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-30,-120,26,100,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(4,-120,26,100,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-48,-262,96,160,24); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-255); c.lineTo(0,-110); c.stroke();
  /* les bras, gants jaunes ; le bras droit salue */
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#e9ecef'; c.lineWidth=24; c.lineCap='round';
  c.beginPath(); c.moveTo(-42,-240); c.lineTo(-64,-150); c.stroke();
  c.beginPath(); c.moveTo(42,-240); c.lineTo(42+30*Math.cos(-.9*a+1.2),-240+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3;
  c.beginPath(); c.arc(-66,-140,15,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(42+32*Math.cos(-.9*a+1.2),-240+96*Math.sin(1.2-1.9*a),15,0,7); c.fill(); c.stroke();
  /* la tête derrière le voile */
  c.fillStyle='#e0ac69'; c.beginPath(); c.arc(0,-300,32,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-304,4,0,7); c.arc(11,-304,4,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-292,11,.3,2.8); c.stroke();
  c.fillStyle='rgba(52,58,64,.45)'; c.strokeStyle='rgba(33,37,41,.8)'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-346,88,88,14); c.fill(); c.stroke();
  c.strokeStyle='rgba(33,37,41,.35)'; c.lineWidth=1.5; c.beginPath(); for(let i=-36;i<44;i+=10){ c.moveTo(i,-344); c.lineTo(i,-260); } for(let j=-336;j<-258;j+=10){ c.moveTo(-42,j); c.lineTo(42,j); } c.stroke();
  /* le chapeau */
  c.fillStyle='#e9d8a6'; c.strokeStyle='#a68a4c'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-34,-392,68,50,12); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-346,80,15,0,0,7); c.fill(); c.stroke();
  c.restore(); }
/* Une ruche (deux étages, toit gris, entrée) ; (x, yBas) ; w = la largeur */
function rucheePms1(c,x,yBas,w){ const h=w*.55;
  c.fillStyle='#8a5a2b'; c.fillRect(x-w*.42,yBas-14,10,14); c.fillRect(x+w*.42-10,yBas-14,10,14);
  [['#ffd43b',0],['#fab005',1]].forEach(([cl,k])=>{ c.fillStyle=cl; c.strokeStyle='#a85d00'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-14-h*(k+1),w,h,4); c.fill(); c.stroke(); });
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(x-w*.58,yBas-14-h*2-16,w*1.16,18,4); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.fillRect(x-w*.2,yBas-26,w*.4,7); }
/* Une abeille (petite) */
function abeillePms1(c,x,y,r=9){ c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x-r*.3,y-r*.9,r*.55,r*.8,-.4,0,7); c.ellipse(x+r*.3,y-r*.9,r*.55,r*.8,.4,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(x,y,r*1.2,r*.8,0,0,7); c.fill(); c.fillStyle='#212529'; c.fillRect(x-r*.2,y-r*.8,r*.35,r*1.6); }
/* Un pot de miel : (x, yBas) ; w = la largeur */
function potMielPms1(c,x,yBas,w,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; const h=w*1.95, y0=yBas-h;
  c.fillStyle='#f59f00'; c.strokeStyle='#a85d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y0+16,w,h-16,[8,8,14,14]); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-w/2+7,y0+24,7,h-40);
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(x-w*.36,y0+30,w*.72,24,5); c.fill();
  c.fillStyle='#f59f00'; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.lineTo(x+Math.cos(a)*8,y0+42+Math.sin(a)*8); } c.closePath(); c.fill();
  c.fillStyle='#c92a2a'; c.strokeStyle='#7d1515'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2-4,y0,w+8,20,6); c.fill(); c.stroke(); }
/* Une caisse de bois ouverte avec ses 4 pots de miel : (x, yBas) ; w = la largeur */
function caissePms1(c,T,x,yBas,w,{z=1,lueur=0,tPots=null}={}){ if(z<=0) return; const k=Math.min(1.1,z);
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w/2-22,-180,w+44,202,30); c.fill(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-110,w,110,8); c.fill(); c.stroke();
  const pw=w*.215; [-1.5,-.5,.5,1.5].forEach((u,i)=>{ if(tPots&&T<tPots+i*.1) return; potMielPms1(c,u*w*.235,-8,pw,{z:tPots?zoom(T,tPots+i*.1,.35):1}); });
  c.fillStyle='#c08550'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-40,w,40,8); c.fill(); c.stroke();
  c.strokeStyle='rgba(92,61,30,.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,-20); c.lineTo(w/2,-20); c.stroke();
  c.restore(); }
/* Une boîte de 6 œufs (3 × 2), vue de dessus */
function boite6Pms1(c,x,y,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), P=62;
  c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-P*1.5-28,-P-28,P*3+56,P*2+56,30); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-P*1.5-10,-P-10,P*3+20,P*2+20,14); c.fill(); c.stroke();
  for(let j=0;j<2;j++) for(let i=0;i<3;i++){ const ex=-P+i*P, ey=-P/2+j*P;
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(ex,ey,P*.42,0,7); c.fill();
    c.fillStyle='#fff4e6'; c.strokeStyle='#d9a066'; c.lineWidth=3; c.beginPath(); c.ellipse(ex,ey,P*.3,P*.37,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.arc(ex-P*.1,ey-P*.14,P*.07,0,7); c.fill(); }
  c.restore(); }
/* Un banc vu de face avec ses 3 enfants assis : (x, yBas) = le milieu, au sol */
function bancPms1(c,x,yBas,{z=1,lueur=0,k0=0}={}){ if(z<=0) return; const k=Math.min(1.1,z);
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-70,118,86,0,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.roundRect(-96,-112,192,16,5); c.fill(); c.stroke();
  [-64,0,64].forEach((dx,i)=>enfantE(c,dx,-34,.5,{k:k0+i}));
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(-100,-46,200,18,5); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.fillRect(-88,-30,12,30); c.fillRect(76,-30,12,30);
  c.restore(); }

FILMS['mult-sens']=function(outils){
  const DUR={'00-accroche':11.79,'01-repete':6.53,'02-fois':4.16,'03-resultat':5.35,'04-question':15.08,'04b-reponse':6.495,
    '05-question':14.635,'05b-reponse':8.405,'06-appris':10.01,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-repete':1,'02-fois':1,'03-resultat':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rp,fo,rs,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:58px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), tApi=m0("l'apicultrice"), tPots0=m0('pots'), tCaisses0=m0('caisses'), tTrois0=m0('Trois'),
    tCaisses0b=m0('caisses',2), tQuatre0=m0('quatre'), tPots0b=m0('pots',2), tDans0=m0('dans',2), tChaque0=m0('chaque'), tCaisse0=m0('caisse'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-repete',w,n), tR4=[m1('Quatre'),m1('quatre',2),m1('quatre',3)], tA4=[m1('Quatre',4),m1('quatre',5),m1('quatre',6)], tAp=[m1('plus'),m1('plus',2)];
  const m2=(w,n=1)=>mot('02-fois',w,n), tMeme=m2('même'), tTroisF=m2('trois'), tFoisF=m2('fois'), tQuatreF=m2('quatre');
  const m3=(w,n=1)=>mot('03-resultat',w,n), tN3=[m3('Quatre'),m3('huit'),m3('douze')], tTrois3=m3('Trois'), tFois3=m3('fois'), tQuatre3=m3('quatre',2), tDouze3=m3('douze',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tS6=[1,2,3,4].map(n=>mq1('six',n)), tSp=[1,2,3].map(n=>mq1('plus',n));
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tRevient=mr1('revient'), tQuatreR1=mr1('quatre'), tCest1=mr1("C'est"), tQ1b=mr1('quatre',2), tFois1=mr1('fois',2), tSix1=mr1('six',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinqQ=mq2('Cinq'), tBancs=mq2('bancs'), tTroisQ=mq2('trois'), tEnfantsQ=mq2('enfants'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tT5=[1,2,3,4,5].map(n=>mr2(n===1?'Trois':'trois',n)), tP5=[1,2,3,4].map(n=>mr2('plus',n)),
    tCinq2=mr2('Cinq'), tFois2=mr2('fois'), tTrois2=mr2('trois',6), tQuinze=mr2('quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n);
  const finTitre=tAide-.08;

  /* le pré : ciel, ruches au loin, herbe ; trois caisses de 4 pots ; l'apicultrice à droite */
  const CX=[160,430,700], CY=600, CW=250;
  function pre(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720);
    c.fillStyle='#b2f2bb'; c.beginPath(); c.moveTo(0,330); c.quadraticCurveTo(400,280,1056,320); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.fillStyle='#8ce99a'; c.fillRect(0,470,1056,250);
    rucheePms1(c,838,322,74); rucheePms1(c,930,326,74);
    [[812,232],[880,210],[950,238]].forEach(([x,y],k)=>abeillePms1(c,x+10*Math.sin(T*2+k),y+6*Math.cos(T*3+k)));
    if(T>=tApi) apicultricePms1(c,972,650,1.02,{z:zoom(T,tApi,.4),salut:T<tPots0?1:0,T}); }
  function caisses(c,T){
    CX.forEach((x,k)=>{ const t=tCaisses0+k*.2; if(T<t) return;
      const luR=T>=rp&&T<fo&&T>=tR4[k]&&T<tA4[0]?.8:0, lu3=T>=rs&&T<q1&&T>=tN3[k]&&T<tDouze3+.6?.8:0, lu0=T>=tChaque0&&T<tCaisse0+.6?.4:0;
      caissePms1(c,T,x,CY,CW,{z:zoom(T,t,.4),lueur:Math.max(luR,lu3,lu0),tPots:T>=rp?null:tQuatre0+k*.25});
      if(T>=rs&&T>=tN3[k]) rondNombreE(c,['4','8','12'][k],x,CY+56,40,{z:zoom(T,tN3[k],.5),coul:CRAIE.ok});
      else if(T>=tQuatre0+k*.25){ const vert=T>=rp&&T>=tR4[k]; rondNombreE(c,'4',x,CY+56,38,{z:zoom(T,vert&&T<fo?tR4[k]:tQuatre0+k*.25,.5),coul:T>=fo&&T>=tMeme&&T<rs?CRAIE.jaune:(vert?CRAIE.ok:CRAIE.jaune)}); } }); }

  /* question 1 : quatre boîtes de six œufs */
  const BX=[130,350], BY=[320,540];
  function oeufs(c,T){ const rep=T>=r1;
    for(let k=0;k<4;k++){ const x=BX[k%2], y=BY[k>>1], t=tS6[k]; if(T<t&&!rep) continue;
      const lu=rep&&T>=tRevient+k*.15&&T<tCest1+.8?.7:0;
      boite6Pms1(c,x,y,{z:rep?1:zoom(T,t,.4),lueur:lu});
      rondNombreE(c,'6',x,y+104,30,{z:rep?1:zoom(T,t,.5)});
      if(rep&&T>=tRevient+k*.15) ecrire(c,String(k+1),x-62,y+104,44*zoom(T,tRevient+k*.15,.4),CRAIE.jaune); }
    bandeauE(c,240,70,460,96,rep?1:entreE(T,tS6[0]-.2,tS6[0]+.1));
    formulePms1(c,T,240,70,['6','+','6','+','6','+','6'],[tS6[0],tSp[0],tS6[1],tSp[1],tS6[2],tSp[2],tS6[3]],66,
      [CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    if(rep&&T>=tCest1){ bandeauE(c,240,178,360,84,entreE(T,tCest1-.2,tCest1+.1));
      formulePms1(c,T,240,178,['4','fois','6'],[tQ1b,tFois1,tSix1],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.ok]); } }

  /* question 2 : cinq bancs, trois enfants sur chaque banc */
  const BC=[[125,372],[355,372],[125,537],[355,537],[125,702]];
  function bancs(c,T){ const rep=T>=r2;
    BC.forEach(([x,y],k)=>{ const t=tCinqQ+k*.15; if(T<t&&!rep) return;
      const lu=rep&&T>=tT5[k]&&T<tQuinze+.8?.75:0;
      bancPms1(c,x,y,{z:rep?1:zoom(T,t,.4),lueur:lu,k0:k}); });
    if(!rep){
      if(T>=tCinqQ){ bandeauE(c,240,66,330,92,entreE(T,tCinqQ-.2,tCinqQ+.1)); formulePms1(c,T,240,66,['5','bancs'],[tCinqQ,tBancs],64,[CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tTroisQ){ bandeauE(c,240,162,360,80,entreE(T,tTroisQ-.2,tTroisQ+.1)); formulePms1(c,T,240,162,['3','enfants'],[tTroisQ,tEnfantsQ],56,[CRAIE.jaune,CRAIE.jaune]); }
      if(T>=tCombienQ2) ecrire(c,'?',355,640,140*zoom(T,tCombienQ2,.5),CRAIE.jaune);
    } else {
      bandeauE(c,240,66,470,92,entreE(T,tT5[0]-.2,tT5[0]+.1));
      formulePms1(c,T,240,66,['3','+','3','+','3','+','3','+','3'],[tT5[0],tP5[0],tT5[1],tP5[1],tT5[2],tP5[2],tT5[3],tP5[3],tT5[4]],50,
        [CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      if(T>=tCinq2){ bandeauE(c,240,162,440,80,entreE(T,tCinq2-.2,tCinq2+.1));
        formulePms1(c,T,240,162,['5','fois','3','=','15'],[tCinq2,tFois2,tTrois2,tQuinze,tQuinze],56,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=mA('plusieurs')){ ecrire(c,'1.',95,230,66*zoom(T,mA('plusieurs'),.4),CRAIE.jaune); ecrire(c,'le même nombre plusieurs fois',150,230,58*zoom(T,mA('plusieurs'),.12),CRAIE.blanc,'left'); }
      const L2=['2.','4','+','4','+','4','=','3','fois','4'], t2=[mA('Quatre'),mA('Quatre'),mA('plus'),mA('quatre',2),mA('plus',2),mA('quatre',3),mA("c'est"),mA('trois'),mA('fois',2),mA('quatre',4)];
      formulePms1(c,T,528,380,L2,t2,70,L2.map((s,k)=>k===0||s==='fois'?CRAIE.jaune:CRAIE.blanc));
      const L3=['3.','3','fois','4','=','12'], t3=L3.map(()=>mA('Douze'));
      formulePms1(c,T,528,530,L3,t3,70,L3.map((s,k)=>k===0||s==='fois'?CRAIE.jaune:(k===5?CRAIE.ok:CRAIE.blanc)));
      tab.maj(); return; }
    if(T>=q2){ bancs(c,T); tab.maj(); return; }
    if(T>=q1){ oeufs(c,T); tab.maj(); return; }

    pre(c,T); caisses(c,T);
    const X=430;
    if(T<rp){
      if(T>=tTrois0){ bandeauE(c,X,80,420,104,entreE(T,tTrois0-.2,tTrois0+.1)); formulePms1(c,T,X,80,['3','caisses'],[tTrois0,tCaisses0b],76,[CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tQuatre0){ bandeauE(c,X,190,660,90,entreE(T,tQuatre0-.2,tQuatre0+.1));
        formulePms1(c,T,X,190,['4','pots','dans','chaque','caisse'],[tQuatre0,tPots0b,tDans0,tChaque0,tCaisse0],50,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tCombien0) ecrire(c,'?',X,330,130*zoom(T,tCombien0,.5),CRAIE.jaune);
    } else {
      const deb=T<fo?tA4[0]:rp;
      if(T>=deb){ bandeauE(c,X,80,T>=tN3[2]&&T>=rs?640:480,104,T<fo?entreE(T,tA4[0]-.2,tA4[0]+.1):1);
        const jaune=T>=fo&&T<rs&&T>=tMeme, cq=jaune?CRAIE.jaune:CRAIE.blanc;
        const toks=T>=rs&&T>=tN3[2]?['4','+','4','+','4','=','12']:['4','+','4','+','4'];
        const ts=T<fo?[tA4[0],tAp[0],tA4[1],tAp[1],tA4[2]]:[rp,rp,rp,rp,rp,tN3[2],tN3[2]];
        formulePms1(c,T,X,80,toks,ts,84,toks.map((s,k)=>k===6?CRAIE.ok:(s==='4'?cq:CRAIE.blanc))); }
      if(T>=fo&&T>=tTroisF){ const res=T>=rs&&T>=tTrois3;
        bandeauE(c,X,200,res?560:420,100,entreE(T,tTroisF-.2,tTroisF+.1));
        const toks=res?['3','fois','4','=','12']:['3','fois','4'], ts=res?[tTrois3,tFois3,tQuatre3,tDouze3,tDouze3]:[tTroisF,tFoisF,tQuatreF];
        formulePms1(c,T,X,200,toks,ts,80,res?[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]:[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]); } }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb("Combien d'enfants ?")]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[phraseE('6 + 6 + 6 + 6, c\'est…',[tS6[0],tSp[0],tS6[1],tSp[1],tS6[2],tSp[2],tS6[3],mq1("c'est")])],pause:pause1,
      choix:[['4 fois 6',tqa('A'),tqa('six',5)],['6 fois 6',tqa('B'),tqa('six',7)],['4 + 6',tqa('C'),tqa('six',8)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('4 fois 6',[tQ1b,tFois1,tSix1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A'),tqb('huit')],['18',tqb('B'),tqb('dix-huit')],['15',tqb('C'),tqb('quinze')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('5 fois 3 = 15',[tCinq2,tFois2,tTrois2,tQuinze,tQuinze])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-fois')-.3,'3 fois 4,<br>c\'est quoi ?');
  return { clips,FIN,titre:"Les pots de l'apicultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rp,fo,rs,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tDouze3&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
