/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 13 : « La boîte de crayons » (micro ps_pb_retrait), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§12). J'en enlève ; il y en a moins dedans, et je sais combien. Mot nouveau : j'enlève.
   Seule micro de PS qui monte à quatre. Question : la boîte est fermée, combien de crayons dedans ?
   → la carte VIOLETTE, à gauche (deux doigts) ; la verte en a quatre. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

FILMS['retrait']=function(outils){
  const DUR={'00-accroche':9.031,'01-quatre':13.051,'02-enlever':9.628,'03-question':8.549,'03b-reponse':11.122,'04-jeu':17.201};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,qua,enl,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBoite=m0('boite');
  const m1=m('01-quatre'), tC=[m1('crayon'),m1('un',2),m1('un',3),m1('un',4)], tN=[m1('crayon'),m1('deux'),m1('trois'),m1('quatre')], tQ4=m1('Quatre',2);
  const m2=m('02-enlever'), tE=[m2('crayon',1),m2('crayon',2)], tFerme=m2('ferme');
  const mq=m('03-question'), tFermee=mq('fermee'), tComb=mq('Combien');
  const mr=m('03b-reponse'), tOuvre=mr('ouvre'), tR1=mr('Un'), tR2=mr('encore'), tRD=mr('deux'), tDD=mr('Deux'), tCarte=mr('carte');
  const mj=m('04-jeu'), tJ4=mj('quatre'), tJE=mj('deux'), tJF=mj('Ferme'), tJC=mj('Combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#fff6d8'); g.addColorStop(1,'#ffedb8'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    /* les dessins des élèves, punaisés au mur */
    const papier=(x,y,a,f)=>{ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.rect(-80,-60,160,120); c.fill(); c.stroke(); f(); c.fillStyle='#e03131'; c.beginPath(); c.arc(0,-52,8,0,7); c.fill(); c.restore(); };
    papier(660,170,-.06,()=>{ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,4,30,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=6; for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(40*Math.cos(a),4+40*Math.sin(a)); c.lineTo(54*Math.cos(a),4+54*Math.sin(a)); c.stroke(); } });
    papier(880,150,.05,()=>{ c.fillStyle='#ff8787'; c.fillRect(-36,-6,72,52); c.fillStyle='#845ef7'; c.beginPath(); c.moveTo(-46,-6); c.lineTo(0,-46); c.lineTo(46,-6); c.closePath(); c.fill(); });
    papier(1100,175,-.04,()=>{ c.strokeStyle='#40c057'; c.lineWidth=6; c.beginPath(); c.moveTo(0,50); c.lineTo(0,0); c.stroke(); c.fillStyle='#f783ac'; for(let k=0;k<5;k++){ const a=k*1.2566; c.beginPath(); c.arc(16*Math.cos(a),-10+16*Math.sin(a),13,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-10,10,0,7); c.fill(); });
    /* une grande fenêtre, à droite */
    c.fillStyle='#fff'; c.strokeStyle='#74a7c9'; c.lineWidth=10; c.beginPath(); c.roundRect(1380,70,440,300,14); c.fill(); c.stroke();
    g=c.createLinearGradient(0,80,0,360); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(1394,84,412,272);
    nuagePS(c,1530,190,.6); c.strokeStyle='#74a7c9'; c.lineWidth=10; c.beginPath(); c.moveTo(1600,84); c.lineTo(1600,356); c.stroke();
    /* le sol de la classe */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#c5d6e4'); g.addColorStop(1,'#9fb6c9'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(80,110,140,.25)'; c.lineWidth=4; for(let y=830;y<1080;y+=64){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#e9c46a'; c.fillRect(0,772,1920,12); }

  /* la table basse, vue un peu d'en haut : plateau 640 → 760 */
  function tablePS(c){ ombrePS(c,1200,950,680,30,.3); c.fillStyle='#ffa94d'; c.strokeStyle='#c2570c'; c.lineWidth=6; c.lineJoin='round';
    for(const x of [560,1820]){ c.beginPath(); c.roundRect(x-20,740,40,200,8); c.fill(); c.stroke(); }
    c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(580,640); c.lineTo(1820,640); c.lineTo(1860,740); c.lineTo(540,740); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffa94d'; c.beginPath(); c.roundRect(540,740,1320,28,6); c.fill(); c.stroke(); }
  /* une grande feuille blanche posée à plat */
  const FE=[[665,705],[1180,705]];
  function feuillePS(c,x,y){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(x-100,y-28); c.lineTo(x+100,y-28); c.lineTo(x+108,y+28); c.lineTo(x-108,y+28); c.closePath(); c.fill(); c.stroke(); }
  /* un très gros crayon : (x, y) le milieu, a = l'angle (0 = debout, pointe en haut), L = la longueur */
  const COUL=[['#e03131','#a51111'],['#1c7ed6','#0b4d8a'],['#fcc419','#c99a06'],['#37b24d','#1b6e2c']];
  function crayonPS(c,x,y,a,i,{L=300,l=0}={}){ const [co,bo]=COUL[i], w=70; lueurPS(c,x,y,a===0?90:L*.6,a===0?L*.6:90,l); c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.lineWidth=5;
    const h=L/2, tip=L*.24; c.fillStyle=co; c.strokeStyle=bo; c.beginPath(); c.rect(-w/2,-h+tip,w,L-tip-26); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-w/2+8,-h+tip+6,10,L-tip-38);
    c.fillStyle='#f3d9b1'; c.strokeStyle='#a07a4c'; c.beginPath(); c.moveTo(-w/2,-h+tip); c.lineTo(0,-h); c.lineTo(w/2,-h+tip); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=co; c.beginPath(); c.moveTo(-w*.18,-h+tip*.36); c.lineTo(0,-h); c.lineTo(w*.18,-h+tip*.36); c.closePath(); c.fill();
    c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.beginPath(); c.rect(-w/2,h-26,w,16); c.fill(); c.stroke();
    c.fillStyle='#ffa8a8'; c.strokeStyle='#c92a2a'; c.beginPath(); c.roundRect(-w/2,h-12,w,14,[0,0,8,8]); c.fill(); c.stroke(); c.restore(); }
  /* LA BOÎTE : ouverte = bas 600 → 700 (les crayons dépassent) ; fermée = 370 → 700 */
  const BX=915, BW=380, BB=700, YF=370, FENTE=[765,855,945,1035].map(x=>x+(BX-900));
  const boiteTrace=c=>c.roundRect(BX-BW/2-16,YF-56,BW+32,BB-YF+72,36);
  function boiteFond(c){ c.fillStyle='#5f3dc4'; c.beginPath(); c.ellipse(BX,600,BW/2,22,0,0,7); c.fill(); }
  function boiteDevant(c,ferme){ c.lineJoin='round'; c.fillStyle='#9775fa'; c.strokeStyle='#4c2a9e'; c.lineWidth=7;
    c.beginPath(); c.roundRect(BX-BW/2,600,BW,BB-600,[4,4,16,16]); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(BX,650,20,0,7); c.fill();
    if(ferme>0){ const k=douxE(Math.min(1,ferme)), yT=YF-160*(1-k); c.save(); c.globalAlpha=Math.min(1,ferme/.25);
      c.fillStyle='#9775fa'; c.strokeStyle='#4c2a9e'; c.lineWidth=7; c.beginPath(); c.roundRect(BX-BW/2,yT+70,BW,BB-yT-70,[4,4,16,16]); c.fill(); c.stroke();
      c.fillStyle='#7048e8'; c.beginPath(); c.roundRect(BX-BW/2-14,yT,BW+28,84,[22,22,8,8]); c.fill(); c.stroke();
      c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); for(let k2=0;k2<10;k2++){ const a=k2*Math.PI/5-Math.PI/2, rr=k2%2?22:50; c.lineTo(BX+rr*Math.cos(a),yT+240+rr*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
    ombrePS(c,BX,BB+6,BW*.6,16,.3); }
  /* la pile de crayons couchés, à droite sur la table (le rouge en haut) */
  const PILE=[[1560,538],[1560,594],[1560,650],[1560,706]], DEB=i=>[FENTE[i],540,0], COU=([x,y])=>[x,y,Math.PI/2];
  const vol=(a,b,u,haut=200)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-haut*Math.sin(Math.PI*v),a[2]+(b[2]-a[2])*v]; };

  /* une grande carte de couleur avec une main dessinée ; doigts = la lumière de chaque doigt levé */
  const CVi=[1440,560,'#b197fc','#6741d9',2], CVe=[1770,560,'#69db7c','#2b8a3e',4], WC=290, HC=470;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.4, hx=x+46, hy=y+HC/2-82, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,60,60,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* le jeu : une boîte à chaussures et quatre grosses cuillères */
  function cuillerePS(c,x,y,a,l=0){ lueurPS(c,x,y,110,140,l); c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5;
    c.beginPath(); c.roundRect(-11,-10,22,170,10); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-70,44,66,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-14,-86,10,24,0,0,7); c.fill(); c.restore(); }
  const JX=1000, JC=[880,960,1040,1120], JSORT=[[1480,960],[1700,960]];
  function chaussuresFond(c){ c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(JX,720,300,24,0,0,7); c.fill(); }
  function chaussuresDevant(c,ferme){ c.lineJoin='round'; c.fillStyle='#e8a15a'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(JX-300,720,600,210,[4,4,14,14]); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.roundRect(JX-90,780,180,70,10); c.fill();
    if(ferme>0){ const k=douxE(Math.min(1,ferme)), yT=640-160*(1-k); c.save(); c.globalAlpha=Math.min(1,ferme/.25); c.fillStyle='#e8a15a'; c.strokeStyle='#8a5a2b'; c.lineWidth=7;
      c.beginPath(); c.roundRect(JX-300,yT+80,600,930-yT-80,[4,4,14,14]); c.fill(); c.stroke();
      c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(JX-318,yT,636,90,[14,14,6,6]); c.fill(); c.stroke(); c.restore(); }
    ombrePS(c,JX,936,340,20,.3); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const ferme=entreE(T,tJF-.1,tJF+.8), lC=luPS(T,tJC-.2);
      chaussuresFond(fond);
      JC.forEach((x,i)=>{ const z=entreE(T,tJ4-.4+.3*i,tJ4+.2+.3*i), s=i>=2?entreE(T,tJE-.2+.35*(i-2),tJE+.6+.35*(i-2)):0; if(z<=0||s>0||ferme>=.98) return;
        cuillerePS(fond,x,740-220*douxE(z)+(1-douxE(z))*-200,0); });
      if(ferme>0) lueurPS(fond,JX,760,380,260,lC); chaussuresDevant(fond,ferme);
      [2,3].forEach(i=>{ const s=entreE(T,tJE-.2+.35*(i-2),tJE+.6+.35*(i-2)); if(s<=0) return; cuillerePS(fond,...vol([JC[i],520,0],[...JSORT[i-2],Math.PI/2],s,160),0); }); }
    else if(T>=q){ const enR=T>=r, ouv=enR?entreE(T,tOuvre+.2,tOuvre+.8):0, ferme=enR?1-entreE(T,tOuvre-.1,tOuvre+.5):1;
      const lC=i=>enR?Math.max(i===2?luPS(T,tR1-.1,tR2-.3):luPS(T,tR2-.1,tRD-.4),luPS(T,tRD-.1)):0;
      tablePS(fond); FE.forEach(([x,y])=>feuillePS(fond,x,y)); crayonPS(fond,FE[0][0],FE[0][1]-6,Math.PI/2,0,{L:200}); crayonPS(fond,FE[1][0],FE[1][1]-6,-Math.PI/2,1,{L:200});
      haloPS(fond,carteTrace(CVi[0],CVi[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CVe[0],CVe[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
      if(!enR) haloPS(fond,boiteTrace,luPS(T,tFermee-.3,tComb+1.6)*.8);
      boiteFond(fond); if(ouv>0) [2,3].forEach(i=>crayonPS(fond,...DEB(i),i,{l:lC(i)})); boiteDevant(fond,ferme);
      const zc=entreE(T,tComb-.4,tComb+.4);
      cartePS(fond,CVi,zc,enR?[0,1].map(i=>luPS(T,tDD-.1+.25*i)):[]); cartePS(fond,CVe,zc); }
    else { tablePS(fond); FE.forEach(([x,y])=>feuillePS(fond,x,y));
      const uI=i=>entreE(T,tC[i]-.8,tC[i]+.1), uS=i=>i<2?entreE(T,tE[i]-.7,tE[i]+.3):0;
      const ferme=T>=enl?entreE(T,tFerme+.1,tFerme+.9):0;
      const lI=i=>T>=enl?0:Math.max(...tN.map((t,k)=>k>=i?luPS(T,t-.1,(k<3?tN[k+1]:tQ4)-.5):0),luPS(T,tQ4-.1));
      boiteFond(fond);
      [0,1,2,3].forEach(i=>{ if(uI(i)>=1&&uS(i)<=0&&ferme<.98) crayonPS(fond,...DEB(i),i,{l:lI(i)}); });
      boiteDevant(fond,ferme);
      [0,1].forEach(i=>{ const u=uS(i); if(u>0){ const b=[FE[i][0],FE[i][1]-6,i?-Math.PI/2:Math.PI/2]; crayonPS(fond,...vol(DEB(i),b,u,180),i,{L:300-100*douxE(u),l:luPS(T,tE[i]-.1,tE[i]+1.2)}); } });
      [0,1,2,3].forEach(i=>{ const u=uI(i); if(u>=1) return; crayonPS(fond,...vol(COU(PILE[i]),DEB(i),u),i,{l:T<qua?luPS(T,tBoite-.1,tBoite+1.4):0}); }); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1780,470,.9);
    K.nuit(T); }

  miniPS(tRD+.5,'Quatre, j\'en enlève deux :<br>il en reste <span style="color:#6741d9">deux</span> !',{y:22,fs:72,x:560,w:1300});
  const f=K.film({ titre:'La boîte de crayons', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(250); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<qua) T>=tBoite-.3?g.montre():g.ouvre();
      else if(T<enl) tC.some(t=>T>=t-.8&&T<t+.2)?g.donne():(T>=tQ4-.2?g.fier():g.regarde());
      else if(T<q) tE.some(t=>T>=t-.7&&T<t+.3)||(T>=tFerme-.1&&T<tFerme+.9)?g.donne():g.regarde();
      else if(T<r) T<K.fin('03-question')?(T<tComb?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
