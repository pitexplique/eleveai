/* ============================================================
   Série Ti Margo, problèmes CE2 — PAYSAGE 07 : « Les tenues de la costumière » (micro ce2_probleme_produit_cartesien), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-tableau-paysage.json.
   3 chapeaux, 2 capes : un tableau (chapeaux en haut, capes sur le côté), 6 cases : 2 × 3 = 6 ; piège : 3 + 2 = 5 (faux).
   Questions : 4 robes × 3 paires de chaussures → B (12) ; 3 jus × 5 gâteaux → C (15).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Une pastille arrondie à la taille du texte (fond sombre, bord coloré) */
function pastilleDe7p(c,txt,x,y,h=100,{z=1,coul=CRAIE.jaune}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.font=`800 ${h*.68}px "Segoe UI"`; const w=c.measureText(txt).width+h*.55; c.fillStyle='rgba(33,37,41,.8)'; c.strokeStyle=coul; c.lineWidth=5;
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h/2); c.fill(); c.stroke(); ecrire(c,txt,0,h*.04,h*.68,coul); c.restore(); }
const CAPES_7p=[['#e03131','#862e1c'],['#1c7ed6','#0b4f8a']];
/* Un chapeau (centre bas x, y ; largeur w) : 0 haut-de-forme, 1 couronne, 2 chapeau à plume */
function chapeauDe7p(c,x,y,w,i){ c.save(); c.translate(x,y);
  if(i===0){ c.fillStyle='#212529'; c.fillRect(-w*.5,-w*.1,w,w*.12); c.fillRect(-w*.3,-w*.7,w*.6,w*.62); c.fillStyle='#e03131'; c.fillRect(-w*.3,-w*.24,w*.6,w*.1); }
  else if(i===1){ c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.42,0); c.lineTo(-w*.42,-w*.45); c.lineTo(-w*.21,-w*.22); c.lineTo(0,-w*.55); c.lineTo(w*.21,-w*.22); c.lineTo(w*.42,-w*.45); c.lineTo(w*.42,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e64980'; c.beginPath(); c.arc(0,-w*.14,w*.07,0,7); c.fill(); }
  else { c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(0,-w*.05,w*.5,w*.12,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,-w*.2,w*.3,w*.24,0,Math.PI,0); c.fill();
    c.strokeStyle='#e64980'; c.lineWidth=w*.08; c.lineCap='round'; c.beginPath(); c.moveTo(w*.15,-w*.3); c.quadraticCurveTo(w*.5,-w*.7,w*.6,-w*.45); c.stroke(); c.lineCap='butt'; }
  c.restore(); }
/* Une cape (haut x, y ; largeur w ; sorte j) */
function capeDe7p(c,x,y,w,j){ const [f,b]=CAPES_7p[j]; c.fillStyle=f; c.strokeStyle=b; c.lineWidth=3;
  c.beginPath(); c.moveTo(x-w*.18,y); c.lineTo(x+w*.18,y); c.lineTo(x+w*.5,y+w*1.1); c.quadraticCurveTo(x,y+w*1.2,x-w*.5,y+w*1.1); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y+w*.06,w*.07,0,7); c.fill(); }
/* Un petit acteur habillé : une cape j et un chapeau i (centre x, y = la tête ; s) */
function acteurDe7p(c,x,y,s,i,j,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z)*s; c.save(); c.translate(x,y); c.scale(k,k);
  capeDe7p(c,0,18,90,j); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,0,24,0,7); c.fill(); c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*8,0,3.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=2.5; c.beginPath(); c.arc(0,6,8,.2*Math.PI,.8*Math.PI); c.stroke();
  chapeauDe7p(c,0,-18,62,i); c.restore(); }
/* Clémence, la costumière (≈ 320 px à s = 1) : tablier, mètre ruban autour du cou, une aiguille piquée sur la manche */
function costumiereDe7p(c,x,yBas,s=1,{T=0,bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-34,-14,30,14,6); c.roundRect(4,-14,30,14,6); c.fill();
  c.fillStyle='#f3c9a0'; c.fillRect(-26,-70,20,58); c.fillRect(6,-70,20,58);
  c.fillStyle='#9c36b5'; c.beginPath(); c.moveTo(-40,-250); c.lineTo(40,-250); c.lineTo(62,-66); c.lineTo(-62,-66); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-34,-200,68,136,10); c.fill(); c.fillStyle='#f783ac'; c.fillRect(-20,-150,40,30);
  c.strokeStyle='#9c36b5'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-238); c.lineTo(-58,-165); c.stroke();
  const a=-.4-1.3*bras+Math.sin(T*3)*.05*bras; c.beginPath(); c.moveTo(38,-238); c.lineTo(38+Math.sin(a+1.6)*80,-238-Math.cos(a+1.6)*80); c.stroke(); c.lineCap='butt';
  c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.moveTo(-56,-210); c.lineTo(-40,-188); c.stroke();
  c.fillStyle='#f3c9a0'; c.beginPath(); c.arc(38+Math.sin(a+1.6)*86,-238-Math.cos(a+1.6)*86,11,0,7); c.arc(-60,-162,11,0,7); c.fill();
  c.fillStyle='#f3c9a0'; c.fillRect(-10,-270,20,22); c.beginPath(); c.arc(0,-294,36,0,7); c.fill();
  c.strokeStyle='#fcc419'; c.lineWidth=7; c.beginPath(); c.moveTo(-22,-262); c.lineTo(-26,-180); c.moveTo(22,-262); c.lineTo(26,-180); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-304,38,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-340,18,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*13,-294,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0a'; c.lineWidth=3; c.beginPath(); c.arc(0,-284,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Grille (x0, y0 = coin haut gauche ; nc × nr cases de cw × ch) */
function grilleDe7p(c,x0,y0,nc,nr,cw,ch,{u=1,lw=5}={}){ c.strokeStyle=CRAIE.blanc; c.lineWidth=lw; c.globalAlpha=Math.min(1,u);
  for(let i=0;i<=nc;i++){ c.beginPath(); c.moveTo(x0+i*cw,y0); c.lineTo(x0+i*cw,y0+nr*ch); c.stroke(); }
  for(let j=0;j<=nr;j++){ c.beginPath(); c.moveTo(x0,y0+j*ch); c.lineTo(x0+nc*cw,y0+j*ch); c.stroke(); } c.globalAlpha=1; }
const ROBES_7p=['#e64980','#4dabf7','#fcc419','#69db7c'], CHAUSS_7p=['#c92a2a','#b07444','#f8f9fa'], JUS_7p=['#ff922b','#c0eb75','#9c36b5'], GATO_7p=['#ffc9c9','#8b5a2b','#fff3bf','#d0bfff','#ffd8a8'];
function robeDe7p(c,x,y,w,i){ c.fillStyle=ROBES_7p[i]; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-w*.18,y-w*.5); c.lineTo(x+w*.18,y-w*.5); c.lineTo(x+w*.14,y-w*.1); c.lineTo(x+w*.42,y+w*.5); c.lineTo(x-w*.42,y+w*.5); c.lineTo(x-w*.14,y-w*.1); c.closePath(); c.fill(); c.stroke(); }
function chaussureDe7p(c,x,y,w,j){ c.fillStyle=CHAUSS_7p[j]; c.strokeStyle='#495057'; c.lineWidth=2; c.beginPath(); c.moveTo(x-w*.45,y-w*.3); c.lineTo(x-w*.1,y-w*.3); c.quadraticCurveTo(x+w*.1,y,x+w*.5,y); c.lineTo(x+w*.5,y+w*.15); c.lineTo(x-w*.45,y+w*.15); c.closePath(); c.fill(); c.stroke(); }
function jusDe7p(c,x,y,w,j){ c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(x-w*.3,y-w*.45); c.lineTo(x+w*.3,y-w*.45); c.lineTo(x+w*.22,y+w*.45); c.lineTo(x-w*.22,y+w*.45); c.closePath(); c.fill();
  c.fillStyle=JUS_7p[j]; c.beginPath(); c.moveTo(x-w*.27,y-w*.25); c.lineTo(x+w*.27,y-w*.25); c.lineTo(x+w*.21,y+w*.42); c.lineTo(x-w*.21,y+w*.42); c.closePath(); c.fill(); }
function gateauDe7p(c,x,y,w,i){ c.fillStyle=GATO_7p[i]; c.strokeStyle='#8a5a2b'; c.lineWidth=2; c.beginPath(); c.moveTo(x-w*.45,y+w*.3); c.lineTo(x+w*.45,y+w*.3); c.lineTo(x+w*.45,y-w*.1); c.lineTo(x-w*.1,y-w*.35); c.lineTo(x-w*.45,y-w*.1); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x+w*.05,y-w*.32,w*.09,0,7); c.fill(); }

FILMS['tableau']=function(outils){
  const DUR={'00-accroche':12.79,'01-tableau':8.0,'02-compter':6.88,'03-piege':6.44,'04-question':16.2,'04b-reponse':10.265,
    '05-question':18.135,'05b-reponse':7.14,'06-appris':10.065,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-compter':1.4,'03-piege':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ta,co,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tClem=m0('Clémence'), tTrois0=m0('trois'), tDeux0=m0('deux'), tCombien0=m0('Combien');
  const m1=(w,n=1)=>mot('01-tableau',w,n), tFais=m1('fais'), tChap1=m1('chapeaux'), tCapes1=m1('capes'), tCase1=m1('case'), tTenue1=m1('tenue');
  const m2=(w,n=1)=>mot('02-compter',w,n), tCape2=m2('cape'), tLignes=m2('lignes'), t2c=m2('deux',2), tFoisC=m2('fois'), t3c=m2('trois',3), t6c=m2('six');
  const m3=(w,n=1)=>mot('03-piege',w,n), t3p=m3('trois'), tPlusP=m3('plus'), t2p=m3('deux'), tCompte=m3('compte'), t6p=m3('six');
  const mq1=(w,n=1)=>mot('04-question',w,n), tQuatreQ=mq1('quatre'), tTroisQ=mq1('trois'), tCombienQ1=mq1('combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tColonnes=mr1('colonnes'), tLignes1=mr1('lignes'), t4r=mr1('Quatre',2), tFoisR1=mr1('fois'), t3r=mr1('trois',2), t12r=mr1('douze'), tA1=mr1('A');
  const mq2=(w,n=1)=>mot('05-question',w,n), tTroisQ2=mq2('trois'), tCinqQ2=mq2('cinq'), tCombienQ2=mq2('combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tLignes2=mr2('lignes'), t3r2=mr2('Trois',2), tFoisR2=mr2('fois'), t5r2=mr2('cinq',2), t15r=mr2('quinze');
  const mA=(w,n=1)=>mot('06-appris',w,n), tTableauA=mA('tableau'), tCaseA=mA('case'), tMultiplie=mA('multiplie'), tColonnesA=mA('colonnes');
  const finTitre=tAu-.08;

  /* le grand tableau : 3 chapeaux en haut, 2 capes sur le côté */
  const GX=330, GY=210, CW=190, CH=170;
  function grandTableau(c,T,{tCh,tCa,tGr,remplir=-1,toutes=false,cocher=-1}){
    for(let i=0;i<3;i++) if(T>=tCh+i*.15) chapeauDe7p(c,GX+CW*(i+.5),GY-24,90*Math.min(1.1,zoom(T,tCh+i*.15,.4)),i);
    for(let j=0;j<2;j++) if(T>=tCa+j*.15){ const z=Math.min(1.1,zoom(T,tCa+j*.15,.4)); capeDe7p(c,GX-80,GY+CH*j+24,100*z,j); }
    if(T>=tGr) grilleDe7p(c,GX,GY,3,2,CW,CH,{u:entreE(T,tGr,tGr+.5)});
    for(let j=0;j<2;j++) for(let i=0;i<3;i++){ const t=remplir+(j*3+i)*.3; if(toutes||(remplir>=0&&T>=t)) acteurDe7p(c,GX+CW*(i+.5),GY+CH*(j+.5)-14,1.05,i,j,{z:toutes?1:zoom(T,t,.4)});
      if(cocher>=0&&T>=cocher+(j*3+i)*.12) ecrire(c,'✓',GX+CW*(i+1)-26,GY+CH*(j+1)-28,44,CRAIE.ok); }
  }
  /* un petit tableau de question (x < 480) : nc colonnes, nr lignes */
  function petitTableau(c,T,{nc,nr,x0,y0,cw,ch,tCol,tLig,haut,cote,cell,remplir=-1,pas=.2}){
    for(let i=0;i<nc;i++) if(T>=tCol+i*.08) haut(c,x0+cw*(i+.5),y0-44,i);
    for(let j=0;j<nr;j++) if(T>=tLig+j*.08) cote(c,x0-40,y0+ch*(j+.5),j);
    if(T>=tLig) grilleDe7p(c,x0,y0,nc,nr,cw,ch,{u:entreE(T,tLig,tLig+.5),lw:4});
    if(remplir>=0) for(let j=0;j<nr;j++) for(let i=0;i<nc;i++){ const t=remplir+(j*nc+i)*pas; if(T>=t){ const z=Math.min(1.12,zoom(T,t,.4)); c.save(); c.translate(x0+cw*(i+.5),y0+ch*(j+.5)); c.scale(z,z); cell(c,i,j); c.restore(); } }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){
      if(T>=tTableauA) grandTableau(c,T,{tCh:tTableauA,tCa:tTableauA,tGr:tTableauA,toutes:true});
      if(T>=tCaseA&&T<tMultiplie){ const u=entreE(T,tCaseA,tCaseA+.4); c.strokeStyle=CRAIE.jaune; c.lineWidth=9; c.globalAlpha=u; c.beginPath(); c.roundRect(GX+CW+6,GY+6,CW-12,CH-12,12); c.stroke(); c.globalAlpha=1; }
      if(T>=tMultiplie) ecrire(c,'lignes × colonnes',528,620,72*zoom(T,tMultiplie,.4),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q2){ /* 3 jus (lignes) × 5 gâteaux (colonnes) */
      petitTableau(c,T,{nc:5,nr:3,x0:128,y0:130,cw:69,ch:112,tCol:tCinqQ2,tLig:tTroisQ2,haut:(c,x,y,i)=>gateauDe7p(c,x,y,62,i),cote:(c,x,y,j)=>jusDe7p(c,x,y,64,j),
        cell:(c,i,j)=>{ jusDe7p(c,-14,-14,46,j); gateauDe7p(c,12,26,46,i); },remplir:T>=r2?tLignes2:-1,pas:.13});
      if(T>=tTroisQ2) pastilleDe7p(c,'3 jus',118,540,62,{z:zoom(T,tTroisQ2,.5)});
      if(T>=tCinqQ2) pastilleDe7p(c,'5 gâteaux',348,540,62,{z:zoom(T,tCinqQ2,.5)});
      if(T<r2){ if(T>=tCombienQ2) ecrire(c,'?',260,640,120*zoom(T,tCombienQ2,.5),CRAIE.jaune); }
      else if(T>=t3r2) formuleE(c,T,260,640,['3','×','5','=','15'],[t3r2,tFoisR2,t5r2,t15r,t15r],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      tab.maj(); return; }
    if(T>=q1){ /* 4 robes (colonnes) × 3 paires de chaussures (lignes) */
      petitTableau(c,T,{nc:4,nr:3,x0:130,y0:130,cw:86,ch:112,tCol:tQuatreQ,tLig:tTroisQ,haut:(c,x,y,i)=>robeDe7p(c,x,y,70,i),cote:(c,x,y,j)=>chaussureDe7p(c,x-4,y+8,76,j),
        cell:(c,i,j)=>{ robeDe7p(c,-12,-12,62,i); chaussureDe7p(c,18,34,42,j); },remplir:T>=r1?tColonnes:-1,pas:.18});
      if(T>=tQuatreQ) pastilleDe7p(c,'4 robes',126,540,62,{z:zoom(T,tQuatreQ,.5)});
      if(T>=tTroisQ) pastilleDe7p(c,'3 paires',366,540,62,{z:zoom(T,tTroisQ,.5)});
      if(T<r1){ if(T>=tCombienQ1) ecrire(c,'?',260,640,120*zoom(T,tCombienQ1,.5),CRAIE.jaune); }
      else {
        if(T>=t4r) formuleE(c,T,260,630,['4','×','3','=','12'],[t4r,tFoisR1,t3r,t12r,t12r],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
        if(T>=tA1) ecrire(c,'A : on a ajouté, faux !',260,698,38*zoom(T,tA1,.4),CRAIE.gris);
      }
      tab.maj(); return; }

    if(T<ta){ /* les coulisses : rideau, portant, Clémence */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#c92a2a'; c.fillRect(0,0,120,720); c.fillRect(936,0,120,720); c.fillRect(0,0,1056,60);
      c.fillStyle='#a61e1e'; for(let k=0;k<4;k++){ c.fillRect(15+k*28,60,8,660); c.fillRect(950+k*28,60,8,660); }
      c.fillStyle='#d9a066'; c.fillRect(0,640,1056,80);
      c.fillStyle='#8a5a2b'; c.fillRect(160,230,380,16); for(let i=0;i<3;i++){ const t=tTrois0+i*.2; if(T>=t){ const z=Math.min(1.1,zoom(T,t,.4)); chapeauDe7p(c,230+i*125,228,100*z,i); } }
      c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(170,330); c.lineTo(530,330); c.moveTo(190,330); c.lineTo(190,640); c.moveTo(510,330); c.lineTo(510,640); c.stroke();
      for(let j=0;j<2;j++){ const t=tDeux0+j*.2; if(T>=t){ const z=Math.min(1.1,zoom(T,t,.4)); capeDe7p(c,280+j*150,334,190*z,j); } }
      costumiereDe7p(c,720,690,1,{T,bras:T>=tClem&&T<tClem+1.5?1:0});
      if(T>=tTrois0) pastilleDe7p(c,'3 chapeaux',350,130,80,{z:zoom(T,tTrois0,.5)});
      if(T>=tDeux0) pastilleDe7p(c,'2 capes',700,130,80,{z:zoom(T,tDeux0,.5)});
      if(T>=tCombien0) ecrire(c,'?',880,300,130*zoom(T,tCombien0,.5),'#e8590c');
      tab.maj(); return; }

    grandTableau(c,T,{tCh:tChap1,tCa:tCapes1,tGr:tFais,remplir:T>=co?tCape2:-1,toutes:T>=pi,cocher:T>=pi?tCompte:-1});
    if(T>=ta&&T<co&&T>=tCase1){ const u=entreE(T,tCase1,tCase1+.4); c.fillStyle=`rgba(255,212,59,${.3*u})`; c.fillRect(GX+4,GY+4,CW-8,CH-8);
      if(T>=tTenue1) acteurDe7p(c,GX+CW/2,GY+CH/2-14,1.05,0,0,{z:zoom(T,tTenue1,.4)}); }
    if(T>=co&&T<pi&&T>=t2c){ bandeauE(c,528,630,520,110,1); formuleE(c,T,528,630,['2','×','3','=','6'],[t2c,tFoisC,t3c,t6c,t6c],90,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    if(T>=pi){
      if(T>=t3p){ formuleE(c,T,300,630,['3','+','2'],[t3p,tPlusP,t2p],90,[CRAIE.gris,CRAIE.gris,CRAIE.gris]);
        const u=entreE(T,t2p+.3,t2p+.8); croixE(c,300,630,150,u); }
      if(T>=t6p) pastilleDe7p(c,'6 tenues ✓',780,630,96,{z:zoom(T,t6p,.5),coul:CRAIE.ok});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('combien'); const phrase1=[qa('Combien de tenues différentes ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('combien'); const phrase2=[qb('Combien de goûters différents ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A',2),tqa('sept')],['12',tqa('B'),tqa('douze')],['4',tqa('C'),tqa('quatre',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE('4 × 3 = 12',[t4r,tFoisR1,t3r,t12r,t12r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['8',tqb('A',2),tqb('huit')],['5',tqb('B'),tqb('cinq',2)],['15',tqb('C'),tqb('quinze')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('3 × 5 = 15',[t3r2,tFoisR2,t5r2,t15r,t15r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-compter'),'Toutes les<br>façons');
  return { clips,FIN,titre:'Les tenues de la costumière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ta,co,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=t6c&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
