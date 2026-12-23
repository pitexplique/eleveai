/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 28 : « Mes pots de peinture » (micro ps_couleur_reconnaitre), 23/12/2026.
   Script : manim/SCRIPTS-ti-margo-maternelle-complements.md (§28, paysage). Chaque couleur a un nom ; je le dis tout haut,
   avec quelque chose qui a cette couleur. Aucun nombre dit ni montré, rien à lire.
   Le coin peinture : une grande feuille scotchée au mur ; devant, une table basse (toile de devant) et quatre gros pots ouverts :
   rouge, bleu, jaune, vert. Ti Margo tient un grand pinceau (dessiné derrière lui : son poing le tient). Pas de crayon (film des couleurs).
   01 : chaque pot s'allume (et grandit un peu) quand il est dit ; au-dessus de lui apparaît, au mot, la tomate, le ciel, le soleil, l'herbe.
   02 : Ti Margo passe derrière la table, trempe le pinceau dans le pot jaune, peint un grand soleil sur la feuille.
   Question : deux gros pots seulement → à GAUCHE le vert (la bonne), à droite le rouge ; sur la feuille, la place de l'herbe
   (pointillés gris). 12 s de silence, rien ne s'allume. Réponse : le vert s'allume au mot « pot-là » ; Ti Margo y trempe
   le pinceau et peint l'herbe sous le soleil ; « l'autre pot est rouge » : lumière pâle, la tomate revient au mot.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit, sans jeu.
   ============================================================ */
FILMS['couleur-reconnaitre']=function(outils){
  const DUR={'00-accroche':8.454,'01-noms':10.739,'02-peindre':8.582,'03-question':8.092,'03b-reponse':12.486,'04-fin':3.484};
  /* constantes lues par le décor : AVANT kitPS */
  const FE={x:840,y:80,w:940,h:390}, SOLEIL=[1520,262], RS=100;              /* la feuille au mur ; le soleil peint dessus */
  const HERBE={x0:1000,x1:1750,y0:410,y1:464};                                 /* la place de l'herbe : tout le bas de la feuille */
  const PX=[800,1080,1360,1640], YT=850, PW=240, PH=190;                        /* les quatre pots sur la table */
  const QX=[860,1500], QW=300, QH=240;                                          /* la question : vert à gauche, rouge à droite */
  const COUL={rouge:['#e03131','#a51d1d','#ff6b6b'],bleu:['#1c7ed6','#0b4f8a','#4dabf7'],jaune:['#ffd43b','#c99700','#ffe066'],vert:['#2f9e44','#1b5e2a','#51cf66']};
  const ORDRE=['rouge','bleu','jaune','vert'];
  const XH=250, XJ=1080, XV=600;                                                /* Ti Margo : chez lui ; au pot jaune ; au pot vert (le poing loin de sa tête) */
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,noms,pei,q,r,fin]=K.t;
  const m0=m('00-accroche'), tFais=m0('fais'), tVoici=m0('voici'), tPots=m0('pots'), tCouleur0=m0('couleur'), tNom=m0('nom');
  const m1=m('01-noms'), tC=[m1('rouge'),m1('bleu'),m1('jaune'),m1('vert')], tO=[m1('tomate'),m1('ciel'),m1('soleil'),m1('lherbe')];
  const m2=m('02-peindre'), tTrempe=m2('trempe'), tJaune2=m2('jaune',1), tPeins2=m2('peins'), tSoleil2=m2('soleil',1), tJaune2b=m2('jaune',2), tSoleil2b=m2('soleil',2);
  const mq=m('03-question'), tToi=mq('toi'), tHerbeQ=mq('lherbe'), tPotQ=mq('pot'), tVertQ=mq('vert'), tMontre=mq('montre');
  const mr=m('03b-reponse'), tCest=mr('cest'), tPotla=mr('potla'), tVertR=mr('vert'), tPeinsR=mr('peins'), tLautre=mr('lautre'), tRouge=mr('rouge'), tTomate=mr('tomate');
  const mf=m('04-fin'), tBye=mf('bientot');

  /* ---------- les instants des gestes ---------- */
  const W1=[noms+10.5,pei+.45];                                   /* il va au pot jaune (derrière la table) */
  const TR=[pei+.5,pei+.9,pei+2.05,pei+2.55];                     /* le pinceau descend dans le jaune, y reste, remonte */
  const PS1=[tPeins2-.1,tPeins2+1.75], FINS=pei+6.0;              /* le soleil se peint ; le pinceau redescend */
  const W2=[tPotla+.6,tPotla+1.6], TV=[tPotla+1.7,tPotla+2.05,tVertR+1.2,tVertR+1.6];   /* au pot vert ; trempe */
  const W3=[tVertR+1.65,tPeinsR+.1], PS2=[tPeinsR+.15,tPeinsR+2.15];                     /* le pinceau va à l'herbe ; il peint en marchant */

  function decor(c){ /* le coin peinture : mur crème, plinthe, parquet */
    c.fillStyle='#fff5e1'; c.fillRect(0,0,1920,790); c.fillStyle='rgba(255,236,200,.55)'; for(let x=0;x<1920;x+=120) c.fillRect(x,0,56,790);
    c.fillStyle='#e9d6b8'; c.fillRect(0,770,1920,22);
    const g=c.createLinearGradient(0,790,0,1080); g.addColorStop(0,'#e7c29a'); g.addColorStop(1,'#c99a6b'); c.fillStyle=g; c.fillRect(0,790,1920,290);
    c.strokeStyle='rgba(120,80,40,.25)'; c.lineWidth=3; for(let y=840;y<1080;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    feuille(c); }
  /* la grande feuille blanche, scotchée */
  function feuille(c){ const {x,y,w,h}=FE; c.save(); c.fillStyle='rgba(0,0,0,.08)'; c.fillRect(x+10,y+12,w,h);
    c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=5; c.fillRect(x,y,w,h); c.strokeRect(x,y,w,h);
    c.fillStyle='rgba(230,214,170,.85)'; for(const [a,b,ro] of [[x+10,y+6,-.5],[x+w-10,y+6,.5],[x+10,y+h-6,.5],[x+w-10,y+h-6,-.5]]){ c.save(); c.translate(a,b); c.rotate(ro); c.fillRect(-40,-13,80,26); c.restore(); }
    c.restore(); }
  /* le soleil peint : u = la part déjà peinte (balayage depuis le haut) */
  function soleil(c,u,l=0){ if(u<=0) return; const [x,y]=SOLEIL; if(l>0) lueurPS(c,x,y,RS*1.9,RS*1.9,l);
    c.save(); if(u<1){ c.beginPath(); c.moveTo(x,y); c.arc(x,y,RS*1.7,-Math.PI/2,-Math.PI/2+u*2*Math.PI); c.closePath(); c.clip(); }
    c.strokeStyle='#ffd43b'; c.lineWidth=20; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*Math.PI/5; c.beginPath(); c.moveTo(x+Math.cos(a)*(RS+20),y+Math.sin(a)*(RS+20)); c.lineTo(x+Math.cos(a)*(RS+46),y+Math.sin(a)*(RS+46)); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#fab005'; c.lineWidth=5; c.beginPath(); c.arc(x,y,RS,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-34,y-36,26,16,-.6,0,7); c.fill(); c.restore(); }
  /* l'herbe peinte sur la feuille, de gauche à droite jusqu'à xMax */
  function herbePeinte(c,xMax){ if(xMax<=HERBE.x0) return; c.save(); c.beginPath(); c.rect(HERBE.x0-20,HERBE.y0-40,xMax-HERBE.x0+20,140); c.clip();
    c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(HERBE.x0,HERBE.y1-24,HERBE.x1-HERBE.x0,24,10); c.fill();
    c.strokeStyle='#2f9e44'; c.lineWidth=13; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
    for(let x=HERBE.x0+10, k=0; x<=HERBE.x1-10; x+=26, k++){ c.moveTo(x,HERBE.y1-12); c.lineTo(x+(k%2?8:-6),HERBE.y0+(k%3)*8); } c.stroke();
    c.strokeStyle='#51cf66'; c.lineWidth=6; c.beginPath(); for(let x=HERBE.x0+23, k=0; x<=HERBE.x1-20; x+=52, k++){ c.moveTo(x,HERBE.y1-14); c.lineTo(x+4,HERBE.y0+16); } c.stroke(); c.restore(); }
  /* la place de l'herbe : des pointillés gris (rien de vert) */
  function placeHerbe(c,z,l=0){ if(z<=0) return; c.save(); c.globalAlpha=z; if(l>0) lueurPS(c,(HERBE.x0+HERBE.x1)/2,(HERBE.y0+HERBE.y1)/2,(HERBE.x1-HERBE.x0)/2+40,70,l);
    c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([18,14]); c.beginPath(); c.roundRect(HERBE.x0-10,HERBE.y0-6,HERBE.x1-HERBE.x0+20,HERBE.y1-HERBE.y0+8,14); c.stroke(); c.restore(); }

  /* ---------- la table et les pots (toile de devant) ---------- */
  function table(c,x0,x1){ c.save(); c.lineJoin='round'; c.fillStyle='#a8703f'; c.strokeStyle='#6b4226'; c.lineWidth=7;
    for(const x of [x0+50,x1-74]){ c.beginPath(); c.roundRect(x,920,26,158,6); c.fill(); c.stroke(); }
    c.fillStyle='#c98f58'; c.beginPath(); c.roundRect(x0,YT+12,x1-x0,70,10); c.fill(); c.stroke();
    c.fillStyle='#ddb07a'; c.beginPath(); c.roundRect(x0-14,YT-6,x1-x0+28,26,10); c.fill(); c.stroke(); c.restore(); }
  const contourPot=(c,x,w,h)=>{ const yb=YT-4, yt=yb-h, a=w/2, b=w*.11; c.moveTo(x-a,yt); c.lineTo(x-a+12,yb-14); c.quadraticCurveTo(x-a+16,yb,x-a+34,yb); c.lineTo(x+a-34,yb); c.quadraticCurveTo(x+a-16,yb,x+a-12,yb-14); c.lineTo(x+a,yt); c.ellipse(x,yt,a,b,0,0,Math.PI,true); c.closePath(); };
  /* un pot ouvert : x le milieu, w la largeur, h la hauteur ; l = halo doré, pa = lumière pâle, s = il grandit un peu */
  function pot(c,x,w,h,nom,{l=0,pa=0,s=1,z=1}={}){ if(z<=0) return; const [co,tr,cl]=COUL[nom], yb=YT-4, yt=yb-h, a=w/2, b=w*.11;
    ombrePS(c,x,YT+2,a*1.05,16,.3); c.save(); c.globalAlpha=z; c.translate(x,yb); c.scale(s,s); c.translate(-x,-yb);
    if(l>0){ lueurPS(c,x,yt+h*.45,a*1.75,h*.95,l*.8); haloPS(c,cc=>contourPot(cc,x,w,h),l,{ep:28}); }
    if(pa>0) haloPS(c,cc=>contourPot(cc,x,w,h),pa,{pale:true,ep:24});
    c.lineJoin='round'; c.fillStyle=co; c.strokeStyle=tr; c.lineWidth=7; c.beginPath(); contourPot(c,x,w,h); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.roundRect(x-a+30,yt+b+22,w*.12,h-b-48,12); c.fill();
    c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yt+h*.2,a-3,b,0,0,Math.PI); c.stroke();
    /* le bord de métal, la peinture dedans */
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(x,yt,a+4,b+6,0,0,7); c.fill(); c.stroke();
    c.fillStyle=cl; c.beginPath(); c.ellipse(x,yt+2,a-12,b-2,0,0,7); c.fill(); c.strokeStyle=tr; c.lineWidth=3; c.stroke();
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-a*.35,yt-1,a*.18,b*.3,0,0,7); c.fill(); c.restore(); }

  /* ---------- les images qui disent la couleur (rond blanc au-dessus du pot) ---------- */
  function image(c,i,x,y,R,z,l=0){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); if(l>0) lueurPS(c,0,0,R*1.7,R*1.7,l);
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.arc(0,0,R-3,0,7); c.clip(); const k=R/74;
    if(i===0){ c.fillStyle='#e03131'; c.strokeStyle='#a51d1d'; c.lineWidth=5; c.beginPath(); c.ellipse(0,10*k,48*k,42*k,0,0,7); c.fill(); c.stroke();
      c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-18*k,-4*k,10*k,7*k,-.5,0,7); c.fill();
      c.fillStyle='#2b8a3e'; c.beginPath(); for(let j=0;j<10;j++){ const a=-Math.PI/2+j*Math.PI/5, rr=j%2?6*k:20*k; c.lineTo(Math.cos(a)*rr,-30*k+Math.sin(a)*rr*.6); } c.closePath(); c.fill(); }
    if(i===1){ c.fillStyle='#339af0'; c.fillRect(-R,-R,2*R,2*R); c.fillStyle='#fff'; for(const [a,b,rr] of [[-26,12,20],[-4,0,26],[22,10,20]]){ c.beginPath(); c.arc(a*k,b*k,rr*k,0,7); c.fill(); } c.fillRect(-44*k,12*k,86*k,18*k); }
    if(i===2){ c.strokeStyle='#fcc419'; c.lineWidth=8*k; c.lineCap='round'; for(let j=0;j<8;j++){ const a=j*Math.PI/4; c.beginPath(); c.moveTo(Math.cos(a)*40*k,Math.sin(a)*40*k); c.lineTo(Math.cos(a)*58*k,Math.sin(a)*58*k); c.stroke(); }
      c.fillStyle='#ffd43b'; c.strokeStyle='#f59f00'; c.lineWidth=4; c.beginPath(); c.arc(0,0,32*k,0,7); c.fill(); c.stroke(); }
    if(i===3){ c.strokeStyle='#2f9e44'; c.lineWidth=9*k; c.lineCap='round'; for(let j=-4;j<=4;j++){ c.beginPath(); c.moveTo(j*15*k,60*k); c.quadraticCurveTo(j*15*k+6*k,10*k,j*15*k+(j%2?10:-8)*k,(-24+Math.abs(j)*8)*k); c.stroke(); }
      c.strokeStyle='#51cf66'; c.lineWidth=5*k; for(let j=-3;j<=3;j+=2){ c.beginPath(); c.moveTo(j*15*k,60*k); c.lineTo(j*15*k+4*k,0); c.stroke(); } }
    c.restore(); c.restore(); }

  /* ---------- le pinceau : (x, y) = l'endroit du poing ; a = l'angle (0 : poils en haut, π : poils en bas) ; co = la peinture ---------- */
  const SP=1.15, LP=196*SP;
  function pinceau(c,x,y,a,co){ c.save(); c.translate(x,y); c.rotate(a); c.scale(SP,SP); c.lineJoin='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=5;
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-11,-96,22,170,10); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(-20,-130,40,40,5); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-20,-128); c.lineTo(-24,-170); c.quadraticCurveTo(0,-200,24,-170); c.lineTo(20,-128); c.closePath(); c.fill();
    if(co){ c.fillStyle=co; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.moveTo(-24,-162); c.quadraticCurveTo(0,-206,24,-162); c.quadraticCurveTo(0,-150,-24,-162); c.fill(); c.stroke(); }
    c.restore(); }
  const mainPx=()=>{ const v=mainD.g.getWorldPosition(new THREE.Vector3()).project(camera); return [(v.x+1)*960,(1-v.y)*540]; };
  /* la couleur au bout des poils */
  const peinture=T=>T<TR[1]+.25?null:(T<q?'#ffd43b':(T<r||T<TV[1]+.25?'#ffd43b':'#2f9e44'));
  /* l'angle du pinceau et le point où va le poing (null : le geste de Ti Margo décide) */
  const A_MAIN=.35, A_SOL=.75, A_HERBE=1.05;
  const centreSol=[SOLEIL[0]-LP*Math.sin(A_SOL),SOLEIL[1]+LP*Math.cos(A_SOL)];
  const mix=(a,b,u)=>a+(b-a)*u;
  const h0=[HERBE.x0-LP*Math.sin(A_HERBE),(HERBE.y0+HERBE.y1)/2+LP*Math.cos(A_HERBE)];   /* le poing quand les poils touchent le début de l'herbe */
  const XG0=XV, XG1=XV+HERBE.x1-HERBE.x0-100;                                 /* Ti Margo marche avec son pinceau, le poing loin devant sa tête */
  function geste(T){ /* → [x, y, angle] */
    if(T>=W1[0]&&T<q){ const potJ=[PX[2],YT-4-PH+38-LP], repos=[ouEst(T)[0]+270,540,A_MAIN];   /* en marchant : pinceau tenu devant lui, loin du museau */
      if(T<TR[0]) return repos;
      if(T<TR[1]){ const u=douxE(entreE(T,TR[0],TR[1])), v=Math.min(1,u*1.6); return [mix(repos[0],potJ[0],v),mix(repos[1],potJ[1]-60,v)+60*u,mix(A_MAIN,Math.PI,u)]; }
      if(T<TR[2]) return [potJ[0]+Math.sin((T-TR[1])*9)*10,potJ[1],Math.PI];
      const s0=[centreSol[0],centreSol[1]-40];
      if(T<TR[3]){ const u=douxE(entreE(T,TR[2],TR[3])); return [mix(potJ[0],s0[0],u),mix(potJ[1],s0[1],u)-60*Math.sin(Math.PI*u),mix(Math.PI,A_SOL,u)]; }
      if(T<PS1[0]) return [...s0,A_SOL];
      if(T<PS1[1]){ const u=entreE(T,PS1[0],PS1[1]), th=-Math.PI/2+u*2*Math.PI; return [centreSol[0]+40*Math.cos(th),centreSol[1]+40*Math.sin(th),A_SOL]; }
      if(T<FINS) return [...s0,A_SOL];
      { const u=douxE(entreE(T,FINS,FINS+.5)); return [mix(s0[0],repos[0],u),mix(s0[1],repos[1],u),mix(A_SOL,A_MAIN,u)]; } }
    if(T>=r&&T<fin){ const potV=[QX[0],YT-4-QH+38-LP], repos=[ouEst(T)[0]+270,540,A_MAIN];   /* pinceau tenu devant lui, au-dessus des pots */
      if(T<W2[0]) return null;
      if(T<TV[0]) return repos;
      if(T<TV[1]){ const u=douxE(entreE(T,TV[0],TV[1])), v=Math.min(1,u*1.6); return [mix(repos[0],potV[0],v),mix(repos[1],potV[1]-60,v)+60*u,mix(A_MAIN,Math.PI,u)]; }
      if(T<TV[2]) return [potV[0]+Math.sin((T-TV[1])*9)*10,potV[1],Math.PI];
      const pl=[potV[0]+40,potV[1]-80];
      if(T<TV[3]){ const u=douxE(entreE(T,TV[2],TV[3])); return [potV[0]+40*u,potV[1]-80*u,mix(Math.PI,A_MAIN,u)]; }
      if(T<PS2[0]){ const u=douxE(entreE(T,W3[0],W3[1])); return [mix(pl[0],h0[0],u),mix(pl[1],h0[1],u)-50*Math.sin(Math.PI*u),mix(A_MAIN,A_HERBE,u)]; }
      if(T<PS2[1]){ const u=entreE(T,PS2[0],PS2[1]); return [h0[0]+(HERBE.x1-HERBE.x0)*u,h0[1]+Math.sin(u*Math.PI*6)*14,A_HERBE]; }
      const he=[h0[0]+HERBE.x1-HERBE.x0,h0[1]];
      if(T<PS2[1]+.3) return [...he,A_HERBE];
      { const u=douxE(entreE(T,PS2[1]+.3,PS2[1]+.8)); return [mix(he[0],repos[0],u),mix(he[1],repos[1],u),mix(A_HERBE,A_MAIN,u)]; } }
    return null; }

  /* où est Ti Margo : [x, il marche ?] */
  function ouEst(T){ const va=(w,a,b)=>T>=w[0]&&T<w[1]?[a+(b-a)*entreE(T,w[0],w[1]),true]:null;
    if(T<q) return va(W1,XH,XJ)||[T<W1[0]?XH:XJ,false];
    if(T<r) return [XH,false];
    return va(W2,XH,XV)||va(PS2,XG0,XG1)||[T<W2[0]?XH:(T<PS2[0]?XV:XG1),false]; }

  function dessiner(T){ K.debut();
    if(T<q){
      /* le soleil se peint (02) */
      soleil(fond,T<PS1[0]?0:entreE(T,PS1[0],PS1[1]),Math.max(luPS(T,tSoleil2-.2,tSoleil2+1.2)*.6,luPS(T,tSoleil2b-.3,tSoleil2b+1.4)));
      /* les images au-dessus des pots : elles arrivent au mot, partent quand Ti Margo se met en route */
      const zI=1-entreE(T,W1[0]+.3,W1[0]+.9);
      if(zI>0) for(let i=0;i<4;i++){ const z=Math.min(zI,douxE(entreE(T,tO[i]-.25,tO[i]+.1))*(1+.15*Math.sin(Math.PI*entreE(T,tO[i]-.25,tO[i]+.35)))); image(fond,i,PX[i],548,76,z,luPS(T,tO[i]-.1,tO[i]+.8,.3)*.7); }
      if(T<acc+3.5) ceinturePS(fond,560,150,.6);
      table(dev,650,1890);
      ORDRE.forEach((n,i)=>{ let l=0, s=1;
        if(T<noms) l=luPS(T,tPots-.2,tPots+1.3)*.55;
        else if(T<pei){ const fin_=i<3?tC[i+1]-.35:noms+9.9; l=luPS(T,tC[i]-.2,fin_); s=1+.08*Math.sin(Math.PI*entreE(T,tC[i]-.2,tC[i]+.5)); }
        else if(i===2) l=Math.max(luPS(T,tJaune2-.2,tJaune2+1.3),luPS(T,tJaune2b-.2,tJaune2b+1.4));
        pot(dev,PX[i],PW,PH,n,{l,s}); }); }
    else { const R=T>=r;
      soleil(fond,1,0);
      const xh=R&&T>=PS2[0]?HERBE.x0+(HERBE.x1-HERBE.x0)*entreE(T,PS2[0]+.12,PS2[1]+.12):0;   /* + 0,12 s : la main suit avec un léger retard */
      if(!(R&&T>=PS2[1]+.1)) placeHerbe(fond,1-(R?entreE(T,PS2[1]-.2,PS2[1]+.1):0),R?0:luPS(T,tHerbeQ-.2,tHerbeQ+1.3));
      herbePeinte(fond,xh);
      if(R&&T>=tTomate-.3) image(fond,0,1745,700,62,douxE(entreE(T,tTomate-.3,tTomate+.1)),luPS(T,tTomate-.1,tTomate+1));
      table(dev,650,1890);
      const z=R?1:entreE(T,q+.15,q+.75);
      /* question : les deux pots, la même lumière pâle au mot « pot » ; puis plus rien pendant le silence */
      const pq=R?0:luPS(T,tPotQ-.2,tMontre+1.1)*.5;
      const lV=R?luPS(T,tPotla-.25):0, pR=R?luPS(T,tLautre-.2,tTomate+1.5):0;
      pot(dev,QX[0],QW,QH,'vert',{l:lV,pa:pq,z,s:R?1+.07*Math.sin(Math.PI*entreE(T,tPotla-.25,tPotla+.45)):1});
      pot(dev,QX[1],QW,QH,'rouge',{pa:Math.max(pq,pR*.9),z}); }
    /* le pinceau, derrière Ti Margo : son poing le tient (rien juste après la coupe, le temps que la main arrive) */
    if(!(T>=q&&T<q+.1)){ const [hx,hy]=mainPx(), gs=geste(T); pinceau(fond,hx,hy,gs?gs[2]:A_MAIN,peinture(T)); }
    K.nuit(T); }

  /* la main droite 3D au pixel (px, py) (même calcul que gestesMS().vers) */
  function vers(P,px,py){ const tl=scene.taille, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=1;
    for(let i=0;i<3;i++){ const z=tl*(mz*co-mx*si), k=(8.4-z)/8.4; mx=((X_PS(px)*k-scene.x)/tl-mz*si)/co; P.md.set(mx,((2.265+(540-py)/PPU_PS*k)-scene.y)/tl,mz); }
    P.cd.set(.31+(P.md.x-.31)*.5+.16,Math.min(2.1,P.md.y*.5+.75),.2); P.tetY=.3; P.regY=.3; }

  miniPS(noms+10.5,'<span style="color:#e03131">Rouge</span>, <span style="color:#1c7ed6">bleu</span>,<br><span style="color:#e8a400">jaune</span>, <span style="color:#2f9e44">vert</span> !',{x:860,w:900,y:30,fs:92});
  const f=K.film({ titre:'Mes pots de peinture', cuts:[q],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); scene.sansCrayon=true; dessiner(T);
      const [x,va]=window.MINI?[XH,false]:ouEst(T); scene.x=X_PS(x); scene.y=0; scene.taille=1; scene.ry=va?.6:.2;   /* il marche de trois quarts, le pinceau devant lui : la main reste loin du museau et le bras ne s'étire pas à l'arrêt */
      if(va){ marcher(T,P); const gs=geste(T); if(gs) vers(P,gs[0],gs[1]); return; }   /* en peignant l'herbe, il marche le pinceau tendu */
      if(window.MINI){ g.fier(); P.gesteD='poing'; return; }
      if(T<acc+1.6){ g.salut(T-acc,1.6); P.md.x+=.3; }   /* le salut, le pinceau en main : la main un peu plus loin de la joue */
      else if(T<noms) T>=tVoici-.3&&T<tCouleur0-.3?g.montre():(T<tVoici?g.fier():g.ouvre());
      else if(T<pei) T<W1[0]?g.regarde():g.ouvre();
      else if(T<q){ if(T<FINS) g.regarde(); else T>=tJaune2b-.3?g.fier():g.regarde(); }
      else if(T<r) T<K.fin('03-question')?(T<tToi+.6?g.ouvre():g.montre()):(g.regarde(),P.tetZ=-.13,P.paupiere=-1.1);
      else if(T<fin) T<tCest-.3?g.ouvre():(T<W2[0]?g.montre():g.regarde());
      else if(T<tBye-.2) g.fier(); else { g.salut(T-tBye+.2,3.4); P.md.x+=.3; }
      const gs=geste(T); if(gs) vers(P,gs[0],gs[1]);
      P.gesteD='poing'; } });
  f.question.rebours=12; return f;
};
