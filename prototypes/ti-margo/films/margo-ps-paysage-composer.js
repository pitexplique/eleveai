/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 14 : « Les bateaux du port » (micro ps_compo_composer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§13). Deux d'un côté, un de l'autre ; ensemble, ça fait trois. Mot nouveau : ensemble.
   Question : un crabe sur un rocher, deux crabes sur l'autre ; ensemble, combien ? → la carte VERTE, à droite (trois doigts) ;
   la jaune en a deux. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();

/* un gros crabe rouge, de face : (x, yBas) ; ≈ 190 × s de large ; pas = le mouvement des pattes */
function crabePS(c,x,yBas,s=1,{l=0,pas=0}={}){ lueurPS(c,x,yBas-60*s,140*s,100*s,l); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.strokeStyle='#a51111'; c.lineWidth=10; for(const d of [-1,1]) for(let k=0;k<3;k++){ const b=Math.sin(pas*9+k*2+(d>0?1.5:0))*8; c.beginPath(); c.moveTo(d*50,-40+k*12); c.quadraticCurveTo(d*92,-58+k*16+b,d*104,-4+k*4+b); c.stroke(); }
  c.lineWidth=12; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*52,-62); c.quadraticCurveTo(d*84,-96,d*78,-128); c.stroke(); }
  c.fillStyle='#f03e3e'; c.strokeStyle='#a51111'; c.lineWidth=5;
  for(const d of [-1,1]){ c.save(); c.translate(d*78,-140); c.rotate(d*.3); c.beginPath(); c.ellipse(0,0,30,24,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.moveTo(-4*d,-22); c.lineTo(10*d,-6); c.lineTo(22*d,-24); c.fill(); c.restore(); c.fillStyle='#f03e3e'; }
  c.beginPath(); c.ellipse(0,-52,70,46,0,0,7); c.fill(); c.stroke();
  c.lineWidth=5; for(const d of [-1,1]){ c.beginPath(); c.moveTo(d*18,-92); c.lineTo(d*22,-118); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(d*22,-124,13,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(d*22,-123,6,0,7); c.fill(); }
  c.strokeStyle='#5c0b0b'; c.lineWidth=4; c.beginPath(); c.arc(0,-50,18,.3,Math.PI-.3); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-26,-70,16,8,-.3,0,7); c.fill(); c.restore(); }

FILMS['composer']=function(outils){
  const DUR={'00-accroche':6.881,'01-deux-et-un':8.581,'02-ensemble':10.891,'03-question':13.392,'03b-reponse':14.06,'04-jeu':14.112};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,deu,ens,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tBat=m0('bateaux');
  const m1=m('01-deux-et-un'), tRouges=m1('deux',1), tD2=m1('deux',2), tBleu=m1('un',1), tD1=m1('un',2);
  const m2=m('02-ensemble'), tRang=m2('rangent'), tDeux=m2('Deux'), tBat2=m2('bateau'), tTrois=m2('trois',1), tT2=m2('trois',2);
  const mq=m('03-question'), tC1=mq('crabe'), tC2=mq('deux'), tEns=mq('Ensemble');
  const mr=m('03b-reponse'), tReg=mr('regarde'), tU=[mr('Un'),mr('un',1),mr('un',2)], tRT=mr('trois',1), tTd=mr('trois',2), tCarte=mr('carte');
  const mj=m('04-jeu'), tJ2=mj('deux'), tJ1=mj('un',2), tJE=mj('Ensemble'), tJC=mj('combien'), tBye=mj('bientot');

  function decor(c){ let g=c.createLinearGradient(0,0,0,440); g.addColorStop(0,'#8fd3fe'); g.addColorStop(1,'#e3f6ff'); c.fillStyle=g; c.fillRect(0,0,1920,440);
    nuagePS(c,1180,120,.7,'#fff'); nuagePS(c,520,90,.5,'#fff');
    /* la jetée et le phare, au fond à droite */
    c.fillStyle='#adb5bd'; c.fillRect(1600,410,320,40); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(1790,410); c.lineTo(1810,230); c.lineTo(1850,230); c.lineTo(1870,410); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.fillRect(1802,290,56,30); c.fillRect(1796,350,68,30); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(1806,200,48,32,6); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.moveTo(1800,200); c.lineTo(1830,176); c.lineTo(1860,200); c.fill();
    /* la mer calme du port */
    g=c.createLinearGradient(0,440,0,790); g.addColorStop(0,'#3b9fd6'); g.addColorStop(1,'#74c7ec'); c.fillStyle=g; c.fillRect(0,440,1920,350);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=5; for(const y of [500,580,660,730]){ c.beginPath(); for(let x=0;x<=1920;x+=40) c.lineTo(x,y+6*Math.sin(x/50+y)); c.stroke(); }
    /* le quai en bois */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#b07a46'); g.addColorStop(1,'#8a5a2b'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(60,35,15,.35)'; c.lineWidth=5; for(let y=820;y<1080;y+=56){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#6b4423'; c.fillRect(0,776,1920,18);
    /* les bittes d'amarrage */
    for(const x of [620,1250,1880]){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x-22,730,44,62,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-34,722,68,18,8); c.fill(); c.stroke(); } }

  /* les bateaux : (x, y) au ras de l'eau */
  const BS=2.2, YB=715;
  const BR=[[720,YB],[980,YB]], BBl=[1650,YB], RANG=[[820,YB],[1090,YB],[1360,YB]];
  /* les deux grandes mains, en haut */
  const MG=[820,420], MD=[1600,420], MGr=[1010,420], MDr=[1260,420];
  function grandeMain(c,x,y,n,l,z,droite){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); mainDoigtsMA(c,x,y,2.05,n,'#ffa94d',{droite,lueur:l}); c.restore(); }

  /* les rochers et les crabes de la question */
  const RG=[720,790], RD=[1070,790];
  function rocher(c,x,yBas,w){ ombrePS(c,x,yBas+6,w*.55,16,.3); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x-w/2+10,yBas-150,x-w*.15,yBas-170); c.quadraticCurveTo(x+w*.25,yBas-185,x+w/2-14,yBas-110); c.quadraticCurveTo(x+w/2+10,yBas-40,x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(x-w*.18,yBas-130,w*.16,18,-.2,0,7); c.fill(); c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(x+w*.3,yBas-12,w*.12,10,0,0,7); c.fill(); }
  const Y_ROC=790-160, CR1=[720,Y_ROC], CR23=[[1000,Y_ROC+6],[1140,Y_ROC+6]], CR1fin=[[935,Y_ROC+4],[1065,Y_ROC-8],[1195,Y_ROC+4]];

  /* une grande carte de couleur avec une main dessinée */
  const CJ=[1440,560,'#ffe066','#c99a06',2], CV=[1770,560,'#69db7c','#2b8a3e',3], WC=290, HC=470;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.4, hx=x+46, hy=y+HC/2-82, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,60,60,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }
  const lerp=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]; };

  function dessiner(T){ K.debut();
    if(T>=jeu){ const u=entreE(T,tJE-.2,tJE+.9), lC=luPS(T,tJC-.2);
      grandeMain(fond,...lerp([850,700],[1020,700],u),2,Math.max(luPS(T,tJ2-.1,tJ2+1.2),lC),entreE(T,tJ2-.5,tJ2),false);
      grandeMain(fond,...lerp([1560,700],[1280,700],u),1,Math.max(luPS(T,tJ1-.1,tJ1+1.2),lC),entreE(T,tJ1-.5,tJ1),true); }
    else if(T>=q){ const enR=T>=r, w=enR?entreE(T,tReg-.2,tU[0]-.4):0;
      const lK=i=>enR?Math.max(luPS(T,tU[i]-.1,(i<2?tU[i+1]:tRT)-.3),luPS(T,tRT-.1)):0;
      haloPS(fond,carteTrace(CV[0],CV[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CJ[0],CJ[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
      rocher(fond,...RG,280); rocher(fond,...RD,400);
      const z1=entreE(T,tC1-.6,tC1), z2=entreE(T,tC2-.6,tC2);
      /* le crabe seul marche de côté jusqu'à l'autre rocher (il passe par-dessus le creux) */
      if(z1>0){ const [x,y]=enR?lerp(CR1,CR1fin[0],w):CR1, saut=enR?-90*Math.sin(Math.PI*Math.min(1,w)):0; fond.save(); fond.globalAlpha=z1; crabePS(fond,x,y+saut,.85,{l:enR?lK(0):luPS(T,tC1-.1,tC1+1.2),pas:w>0&&w<1?T:0}); fond.restore(); }
      CR23.forEach((p,i)=>{ if(z2<=0) return; const [x,y]=enR?lerp(p,CR1fin[i+1],w):p; fond.save(); fond.globalAlpha=z2; crabePS(fond,x,y,.85,{l:enR?lK(i+1):luPS(T,tC2-.1,tC2+1.2)}); fond.restore(); });
      const zc=entreE(T,tEns-.4,tEns+.4);
      cartePS(fond,CJ,zc); cartePS(fond,CV,zc,enR?[0,1,2].map(i=>luPS(T,tTd-.1+.25*i)):[]); }
    else { const vR=T>=deu?entreE(T,deu-.4,tRouges):0, vB=T>=deu?entreE(T,tBleu-1.4,tBleu-.2):0, uR=T>=ens?entreE(T,tRang-.4,tRang+1.4):0;
      const lR=T>=ens?Math.max(luPS(T,tDeux-.1,tBat2-.4),luPS(T,tTrois-.1,tTrois+1.4),luPS(T,tT2-.1)):luPS(T,tRouges-.1,tRouges+1.4);
      const lB=T>=ens?Math.max(luPS(T,tBat2-.1,tTrois-.3),luPS(T,tTrois-.1,tTrois+1.4),luPS(T,tT2-.1)):luPS(T,tBleu-.1,tBleu+1.4);
      /* au début, les bateaux rentrent au loin */
      if(T<deu){ const z=entreE(T,tBat-.6,tBat); if(z>0){ fond.save(); fond.globalAlpha=z; [[760,'#e03131'],[900,'#e03131'],[1500,'#1c7ed6']].forEach(([x,co],i)=>bateauMA(fond,x+Math.sin(T+i)*4,505,.75,co)); fond.restore(); } }
      else { const bob=i=>Math.sin(T*1.6+i)*5;
        BR.forEach((p,i)=>{ const a=[p[0]-260*(1-douxE(vR)),p[1]], [x,y]=lerp(a,RANG[i],uR); if(vR>0) bateauMA(fond,x,y+bob(i),BS,'#e03131',{lueur:lR}); });
        { const a=[BBl[0]+260*(1-douxE(vB)),BBl[1]], [x,y]=lerp(a,RANG[2],uR); if(vB>0) bateauMA(fond,x,y+bob(2),BS,'#1c7ed6',{lueur:lB}); }
        const zM=entreE(T,tD2-.6,tD2-.1), zN=entreE(T,tD1-.6,tD1-.1);
        grandeMain(fond,...lerp(MG,MGr,uR),2,T<ens?luPS(T,tD2-.1,tD2+1.3):Math.max(luPS(T,tDeux-.1,tBat2-.4),luPS(T,tT2-.1)),zM,false);
        grandeMain(fond,...lerp(MD,MDr,uR),1,T<ens?luPS(T,tD1-.1,tD1+1.3):Math.max(luPS(T,tBat2-.1,tTrois-.3),luPS(T,tT2-.1)),zN,true); } }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1500,560,.9);
    K.nuit(T); }

  miniPS(tT2+.4,'Deux et un,<br>ensemble : <span style="color:#d9480f">trois</span> !',{y:22,fs:76,x:560,w:1100});
  const f=K.film({ titre:'Les bateaux du port', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<deu) T>=tBat-.4?g.montre():g.ouvre();
      else if(T<ens) g.montre();
      else if(T<q) T>=tT2-.3?g.fier():g.regarde();
      else if(T<r) T<K.fin('03-question')?(T<tEns?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
