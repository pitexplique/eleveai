/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 05 : « Les oiseaux à la fenêtre » (micro ps_quantite_compter), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§3). Et encore un : deux oiseaux, puis trois.
   Question : ça fait combien d'oiseaux ? → trois, la carte JAUNE à gauche (trois doigts) ; la rouge = deux doigts. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['compter']=function(outils){
  const DUR={'00-accroche':9.47,'01-question':9.581,'01b-reponse':10.457,'02-jeu':10.992};
  const FX=120, FY=250, FW=840, FH=470;   /* la fenêtre */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFen=m0('fenêtre'), tO=[m0('oiseau',1),m0('oiseau',2)], tDeux=m0('deux');
  const mq=m('01-question'), tO3=mq('oiseau'), tToi=mq('toi');
  const mr=m('01b-reponse'), tDeuxR=mr('Deux'), tUn=mr('oiseau'), tTroisR=mr('trois'), tDoigts=mr('Trois',2), tJaune=mr('jaune');
  const mj=m('02-jeu'), tTroisJ=mj('trois'), tLit=mj('lit'), tBye=mj('bientôt');

  function decor(c){ c.fillStyle='#fff4e0'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(255,212,140,.35)'; for(let x=30;x<1080;x+=120) c.fillRect(x,0,40,1150);
    let g=c.createLinearGradient(0,FY,0,FY+FH); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(FX,FY,FW,FH);
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(FX+FW-150,FY+150,70,0,7); c.fill(); nuagePS(c,FX+220,FY+110,.9,'#ffffff');
    c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(FX+FW/2,FY+FH+40,FW*.7,150,0,Math.PI,0); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#c9a27a'; c.lineWidth=8; c.beginPath(); c.rect(FX-30,FY-30,FW+60,FH+60); c.rect(FX,FY,FW,FH); c.fill('evenodd'); c.stroke();
    c.beginPath(); c.rect(FX,FY,FW,FH); c.stroke(); c.fillStyle='#fff'; c.fillRect(FX+FW/2-10,FY,20,FH);
    c.fillStyle='#e8d5bc'; c.beginPath(); c.roundRect(FX-60,FY+FH+30,FW+120,36,10); c.fill(); c.stroke();
    g=c.createLinearGradient(0,1150,0,1920); g.addColorStop(0,'#d9a066'); g.addColorStop(1,'#b97d45'); c.fillStyle=g; c.fillRect(0,1150,1080,770);
    c.strokeStyle='rgba(122,74,30,.35)'; c.lineWidth=4; for(let y=1230;y<1920;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } }
  /* la branche derrière la vitre (dessinée dans la fenêtre seulement) */
  const YB=FY+FH-110;
  function branche(c){ c.save(); c.beginPath(); c.rect(FX,FY,FW,FH); c.clip(); c.strokeStyle='#7a4a1e'; c.lineCap='round'; c.lineWidth=30;
    c.beginPath(); c.moveTo(FX-20,YB+30); c.quadraticCurveTo(FX+FW/2,YB-10,FX+FW+20,YB+20); c.stroke();
    c.fillStyle='#69a84f'; for(const [x,y,a] of [[FX+70,YB-10,-.5],[FX+FW-60,YB+5,.6],[FX+FW/2+40,YB+28,2.6]]){ c.save(); c.translate(x,y); c.rotate(a); c.beginPath(); c.ellipse(0,-30,18,40,0,0,7); c.fill(); c.restore(); } c.restore(); }
  /* un gros oiseau rond, posé : (x, y) les pattes ; arrivée u de 0 à 1 */
  function oiseauPS(c,x,y,coul,u,l){ if(u<=0) return; const k=douxE(Math.min(1,u)), X=x+(1-k)*260, Y=y-(1-k)*260;
    c.save(); c.beginPath(); c.rect(FX,FY,FW,FH); c.clip(); if(l>0) lueurPS(c,X,Y-80,130,120,l); c.translate(X,Y); c.lineJoin='round';
    c.strokeStyle='#e8590c'; c.lineWidth=7; for(const dx of [-20,20]){ c.beginPath(); c.moveTo(dx,-20); c.lineTo(dx,6); c.stroke(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=5; c.beginPath(); c.arc(0,-95,88,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-70,54,50,0,0,7); c.fill();
    const aile=u<1?Math.sin(u*30)*.6:0; c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(62,-100,26,48,.5+aile,0,7); c.fill();
    c.fillStyle='#fff'; for(const dx of [-30,30]){ c.beginPath(); c.arc(dx,-130,17,0,7); c.fill(); } c.fillStyle='#212529'; for(const dx of [-27,33]){ c.beginPath(); c.arc(dx,-128,9,0,7); c.fill(); }
    c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.moveTo(-14,-106); c.lineTo(14,-106); c.lineTo(0,-84); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  const OIS=[[FX+170,YB+2,'#ff8787'],[FX+FW/2,YB-8,'#74c0fc'],[FX+FW-170,YB+2,'#ffd43b']];
  /* les deux grandes cartes à main */
  const CJ=[240,900,'#ffe066','#c99a06',3], CR=[840,900,'#ff8787','#c92a2a',2], WC=300, HC=430;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    mainDoigtsMA(c,x+46,y+HC/2-70,2.3,n,'#ffffff'); c.restore(); }
  /* le jeu : le lit et trois doudous */
  function lit(c){ c.fillStyle='#d0bfff'; c.strokeStyle='#7048e8'; c.lineWidth=8; c.lineJoin='round'; c.beginPath(); c.roundRect(40,620,80,560,20); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(60,900,960,170,30); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(120,860,880,70,30); c.fill(); c.stroke();
    c.fillStyle='#d0bfff'; for(const x of [100,980]){ c.beginPath(); c.roundRect(x-20,1060,40,120,10); c.fill(); c.stroke(); } }

  function dessiner(T){ K.debut();
    if(T>=jeu){ lit(fond); ['ours','lapin','chat'].forEach((ty,i)=>{ const t=tTroisJ-.3+i*.8, z=entreE(T,t,t+.5); if(z<=0) return;
        fond.save(); fond.globalAlpha=Math.min(1,z*1.6); doudouMA(fond,300+i*240,880-90*(1-douxE(z)),1.25,ty,{lueur:Math.max(luPS(T,t+.3,t+1.6),luPS(T,tLit-.1))}); fond.restore(); }); }
    else { branche(fond); const enR=T>=r;
      OIS.forEach(([x,y,co],i)=>{ const u=i<2?entreE(T,tO[i]-1.1,tO[i]-.1):entreE(T,tO3-1.1,tO3-.1);
        const l=T<q?Math.max(luPS(T,(i<2?tO[i]:0)-.1,(i<2?tO[i]:0)+1.3),luPS(T,tDeux-.1)):(enR?Math.max(i<2?luPS(T,tDeuxR-.2,tTroisR-.3):luPS(T,tUn-.3,tTroisR-.3),luPS(T,tTroisR-.1,tJaune+1)):luPS(T,tO3-.1,tO3+1.3));
        oiseauPS(fond,x,y,co,u,l); });
      if(T>=q){ const zc=entreE(T,tToi-.4,tToi+.3); haloPS(fond,carteTrace(CJ[0],CJ[1]),enR?luPS(T,tDoigts-.1):0,{ep:40});
        cartePS(fond,CJ,zc); cartePS(fond,CR,zc); }
      if(T<acc+3.5) ceinturePS(fond,900,1230,.8); }
    K.nuit(T); }

  miniPSv(r+tTroisR-r+.6,'Et encore un :<br>ça fait <span style="color:#d9480f">trois</span> !',{y:218,fs:70});
  const f=K.film({ titre:'Les oiseaux à la fenêtre', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tDeux?g.fier():g.montre();
      else if(T<r) T<K.fin('01-question')?(T<tToi?g.ouvre():g.montre()):g.ecoute();
      else if(T<jeu) T>=tDoigts&&T<tJaune+1.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
