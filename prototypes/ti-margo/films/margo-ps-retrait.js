/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 13 : « Le panier du pique-nique » (micro ps_pb_retrait), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§12). Au bord du lagon, sous les filaos (seul film à La Réunion du lot).
   Trois mangues, j'en enlève une. Question : le panier est fermé, combien de mangues dedans ?
   → la carte BLEUE, à droite (deux doigts) ; la rouge en a trois. 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['retrait']=function(outils){
  const DUR={'00-accroche':11.219,'01-question':11.788,'01b-reponse':10.741,'02-jeu':14.288};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tLagon=m0('lagon'), tM=[m0('mangue'),m0('une',2),m0('une',3)], tTrois=m0('Trois');
  const mq=m('01-question'), tEnl=mq('mangue'), tFerme=mq('ferme'), tComb=mq('Combien');
  const mr=m('01b-reponse'), tOuvre=mr('ouvre'), tR1=mr('Une'), tR2=mr('encore'), tRD=mr('deux'), tDD=mr('Deux'), tCarte=mr('carte');
  const mj=m('02-jeu'), tJ3=mj('trois'), tJE=mj('pomme',1), tJC=mj('Combien'), tBye=mj('bientot');

  /* un filao : tronc fin, branches qui retombent en longues aiguilles */
  function filao(c,x,yBas,h,dir){ c.lineCap='round'; c.strokeStyle='#5c3d2e'; c.lineWidth=34; c.beginPath(); c.moveTo(x,yBas); c.quadraticCurveTo(x+dir*30,yBas-h*.5,x+dir*10,yBas-h); c.stroke();
    for(let k=0;k<6;k++){ const y=yBas-h+k*h*.12, bx=x+dir*(10+k*6), L=150+k*20;
      c.fillStyle=['#2b8a3e','#37b24d','#2f9e44'][k%3]; c.beginPath(); c.ellipse(bx+dir*L*.3,y+30,L*.62,48,dir*.12,0,7); c.fill();
      c.strokeStyle=['#2b8a3e','#37b24d','#237a35'][k%3]; c.lineWidth=7; for(let j=-6;j<=8;j++){ const x0=bx+dir*j*L*.075; c.beginPath(); c.moveTo(x0,y+30); c.quadraticCurveTo(x0+dir*8,y+90,x0+dir*4,y+130+(j%3)*16); c.stroke(); } }
    c.lineCap='butt'; }
  function decor(c){ let g=c.createLinearGradient(0,0,0,330); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,330);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(820,150,62,0,7); c.fill(); nuagePS(c,330,170,.8,'#f8fbff');
    /* le lagon, la barrière de corail */
    g=c.createLinearGradient(0,330,0,560); g.addColorStop(0,'#1c9bb8'); g.addColorStop(1,'#63e6be'); c.fillStyle=g; c.fillRect(0,330,1080,230);
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=8; c.beginPath(); for(let x=0;x<=1080;x+=40) c.lineTo(x,352+6*Math.sin(x/30)); c.stroke();
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=5; for(const y of [420,480,530]){ c.beginPath(); for(let x=0;x<=1080;x+=30) c.lineTo(x,y+5*Math.sin(x/40+y)); c.stroke(); }
    /* le sable */
    g=c.createLinearGradient(0,560,0,1920); g.addColorStop(0,'#fff3d6'); g.addColorStop(1,'#f1d9a7'); c.fillStyle=g; c.fillRect(0,556,1080,1364);
    c.fillStyle='rgba(200,160,100,.25)'; for(let k=0;k<90;k++){ const x=(k*397)%1080, y=600+(k*613)%1300; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    filao(c,60,1180,1000,1); filao(c,1030,1120,900,-1);
    /* la natte tressée */
    c.save(); c.translate(540,690); c.fillStyle='#e9c46a'; c.strokeStyle='#a07a2c'; c.lineWidth=7; c.beginPath(); c.moveTo(-430,-70); c.lineTo(430,-70); c.lineTo(470,90); c.lineTo(-470,90); c.closePath(); c.fill(); c.stroke();
    c.clip(); c.strokeStyle='rgba(160,122,44,.45)'; c.lineWidth=5; for(let x=-500;x<500;x+=36){ c.beginPath(); c.moveTo(x,-70); c.lineTo(x*1.09,90); c.stroke(); }
    for(let y=-50;y<90;y+=32){ c.beginPath(); c.moveTo(-500,y); c.lineTo(500,y); c.stroke(); } c.restore(); }

  /* une grosse mangue : (x, y) le milieu */
  function manguePS(c,x,y,s=1,l=0){ lueurPS(c,x,y,120*s,100*s,l); c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.25);
    const g=c.createLinearGradient(-80,0,80,0); g.addColorStop(0,'#69db7c'); g.addColorStop(.45,'#ffd43b'); g.addColorStop(1,'#ff6b3d'); c.fillStyle=g; c.strokeStyle='#8f5b16'; c.lineWidth=5;
    c.beginPath(); c.ellipse(0,0,84,62,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-20,-30,26,10,-.2,0,7); c.fill();
    c.strokeStyle='#6b4f3a'; c.lineWidth=6; c.beginPath(); c.moveTo(70,-34); c.lineTo(84,-52); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(104,-56,24,10,-.4,0,7); c.fill(); c.restore(); }
  /* LE PANIER en osier : devant 600 → 720 ; couvercle dressé derrière quand il est ouvert ; fermé = 440 → 720 */
  const PX=520, PW=480, PB=720, YF=440, PL=[[400,575],[525,560],[650,575]], DEHORS=[890,640];
  const panierTrace=c=>c.roundRect(PX-PW/2-16,YF-80,PW+32,PB-YF+96,40);
  const osier=(c,x,y,w,h,r)=>{ c.fillStyle='#d9a25f'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x,y,w,h,r); c.clip(); c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5;
    for(let yy=y+18;yy<y+h;yy+=24){ c.beginPath(); for(let xx=x;xx<=x+w;xx+=30) c.lineTo(xx,yy+((xx-x)/30%2?5:-5)); c.stroke(); } c.restore(); };
  function panierDerriere(c,ouv){ if(ouv<=0) return; const h=230*ouv; osier(c,PX-PW/2,600-h,PW,h+10,[26,26,4,4]); c.fillStyle='#7a4a1e'; c.fillRect(PX-PW/2,600,PW,30); }
  function panierDevant(c,ferme){ osier(c,PX-PW/2,600,PW,PB-600,[4,4,26,26]);
    if(ferme>0){ const k=douxE(Math.min(1,ferme)), yT=YF-150*(1-k); c.save(); c.globalAlpha=Math.min(1,ferme/.08); osier(c,PX-PW/2,yT,PW,604-yT,[26,26,4,4]);
      c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(PX-110,yT); c.quadraticCurveTo(PX,yT-120,PX+110,yT); c.stroke(); c.lineCap='butt';
      c.fillStyle='#e03131'; c.beginPath(); c.roundRect(PX-PW/2+10,yT+70,PW-20,30,8); c.fill(); c.restore(); }
    ombrePS(c,PX,PB+6,PW*.6,18,.3); }

  /* les deux grandes cartes à main */
  const CR=[240,930,'#ff8787','#c92a2a',3], CB=[840,930,'#74c0fc','#1864ab',2], WC=300, HC=430;
  const carteTrace=(x,y)=>c=>c.roundRect(x-WC/2,y-HC/2,WC,HC,34);
  function cartePS(c,[x,y,coul,bord,n],z,doigts=[]){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); carteTrace(x,y)(c); c.fill(); c.stroke();
    const s=2.3, hx=x+46, hy=y+HC/2-70, B=[[-72,-63],[-46,-121],[-16,-142]];
    doigts.forEach((l,i)=>lueurPS(c,hx+B[i][0]*s,hy+B[i][1]*s,58,58,l));
    mainDoigtsMA(c,hx,hy,s,n,'#ffffff'); c.restore(); }

  /* le jeu : une corbeille ronde et trois pommes */
  function pommePS(c,x,y,l=0){ lueurPS(c,x,y,100,100,l); c.save(); c.translate(x,y); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=5;
    c.beginPath(); c.moveTo(0,-40); c.bezierCurveTo(50,-70,90,-10,60,40); c.bezierCurveTo(40,72,10,66,0,58); c.bezierCurveTo(-10,66,-40,72,-60,40); c.bezierCurveTo(-90,-10,-50,-70,0,-40); c.fill(); c.stroke();
    c.strokeStyle='#6b4f3a'; c.lineWidth=6; c.beginPath(); c.moveTo(0,-40); c.lineTo(6,-66); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(26,-64,22,9,-.3,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(-30,-16,10,18,.3,0,7); c.fill(); c.restore(); }
  const JP=[[420,575],[540,555],[660,575]], JDEH=[880,705];
  function corbeille(c){ c.fillStyle='#7a4a1e'; c.beginPath(); c.ellipse(540,610,250,30,0,0,7); c.fill(); }
  function corbeilleDevant(c){ c.fillStyle='#d9a25f'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(290,610); c.quadraticCurveTo(300,730,400,740); c.lineTo(680,740); c.quadraticCurveTo(780,730,790,610); c.quadraticCurveTo(540,650,290,610); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=5; for(const y of [660,700]){ c.beginPath(); c.moveTo(310,y); c.quadraticCurveTo(540,y+30,770,y); c.stroke(); } ombrePS(c,540,744,280,16,.3); }

  const vol=(a,b,u,h=220)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return [a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v-h*Math.sin(Math.PI*v)]; };
  function dessiner(T){ K.debut();
    if(T>=jeu){ const uE=entreE(T,tJE-.2,tJE+.7), lC=luPS(T,tJC-.2);
      corbeille(fond); JP.forEach((p,i)=>{ const z=entreE(T,tJ3-.5+.3*i,tJ3+.1+.3*i); if(z<=0) return; if(i===1&&uE>0) return; pommePS(fond,p[0],p[1]-200*(1-douxE(z)),Math.max(lC,0)); });
      corbeilleDevant(fond); if(uE>0) pommePS(fond,...vol(JP[1],JDEH,uE)); }
    else { const enR=T>=r, enQ=T>=q;
      const ouv=enR?entreE(T,tOuvre+.2,tOuvre+.8):(enQ?1-entreE(T,tFerme-.1,tFerme+.6):1), ferme=enR?1-entreE(T,tOuvre-.1,tOuvre+.15):(enQ?entreE(T,tFerme+.4,tFerme+1.1):0);
      const uE=enQ?(enR?1:entreE(T,tEnl-.7,tEnl+.2)):0;
      const lM=i=>!enQ?Math.max(luPS(T,tM[i]-.1,tM[i]+1.1),luPS(T,tTrois-.1)):(enR?(i===0?0:Math.max(i===1?luPS(T,tR1-.1,tR2-.3):luPS(T,tR2-.1,tRD-.4),luPS(T,tRD-.1))):0);
      panierDerriere(fond,ouv);
      if(ferme<.98) PL.forEach((p,i)=>{ if(i===0&&uE>0) return; manguePS(fond,...p,1,lM(i)); });
      panierDevant(fond,ferme);
      if(uE>0) manguePS(fond,...vol(PL[0],DEHORS,uE),1,enQ&&!enR?luPS(T,tEnl-.1,tEnl+1.2):0);
      if(enQ){ const zc=entreE(T,tComb-.4,tComb+.4); haloPS(fond,carteTrace(CB[0],CB[1]),enR?luPS(T,tCarte-.1):0,{ep:40}); haloPS(fond,carteTrace(CR[0],CR[1]),enR?luPS(T,tCarte+.2):0,{pale:true});
        if(!enR) haloPS(fond,panierTrace,luPS(T,tComb-.3,tComb+1.8)*.8);
        cartePS(fond,CR,zc); cartePS(fond,CB,zc,enR?[0,1].map(i=>luPS(T,tDD-.1+.25*i)):[]); }
      if(T<acc+3.5) ceinturePS(fond,820,1260,.75); }
    K.nuit(T); }

  miniPSv(tRD+.5,'Trois, j\'en enlève une :<br>il en reste <span style="color:#1864ab">deux</span> !',{y:214,fs:58,x:90,w:900});
  const f=K.film({ titre:'Le panier du pique-nique', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tLagon-.2&&T<tM[0]-.3?g.ouvre():(T>=tTrois-.2?g.fier():g.montre());
      else if(T<r) (T>=tEnl-.7&&T<tEnl+.3)||(T>=tFerme-.1&&T<tFerme+.9)?g.donne():(T<K.fin('01-question')?(T<tComb?g.regarde():g.ouvre()):g.ecoute());
      else if(T<jeu) T>=tCarte-.2?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
