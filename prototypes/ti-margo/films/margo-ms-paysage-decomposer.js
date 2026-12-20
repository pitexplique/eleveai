/* MOYENNE SECTION 17 « Les cinq moutons » (ms_compo_decomposer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot2.md §8.
   Cinq, c'est quatre et un, c'est aussi trois et deux : Ti Margo aide Zoé, la bergère (métier : seule personne à prénom, accord de Frédéric).
   Cinq moutons dans le pré ; un entre dans la bergerie ouverte (quatre et un), puis un autre (trois et deux) : toujours cinq.
   Question, le soir : trois images, cadre ROUGE (2 + 2) à gauche, BLEU (3 + 3) au milieu, JAUNE (1 + 4) à droite → la jaune. 12 s de silence. */
FILMS['decomposer']=function(){
  const SM=1.3, PRE=[[690,720],[920,720],[1150,720],[805,930],[1035,930]], BERG=[[1690,930],[1450,930]], QUI=[4,2];   /* QUI[k] : le mouton qui entre en k-ième */
  const BX0=1290, BX1=1870, BY=560, FY=930;                 /* la bergerie : de BX0 à BX1, le mur du fond à partir de BY, la paille en FY */
  const ZX=960, ZY=540, ZS=.62, BAR=[470,512];              /* Zoé derrière la barrière du pré ; les deux lisses */
  const CX=[800,1235,1670], CW=390, CH=740, CY=540, SQ=.9;   /* les trois images du soir (20/12, relecture 4 : plus hautes, moutons plus grands, en rangées de deux) */
  const IMG=[{coul:'#e03131',pre:2,berg:2},{coul:'#1c7ed6',pre:3,berg:3},{coul:'#fab005',pre:1,berg:4}];
  const K=kitMS({'00-accroche':10.221,'01-cinq':17.907,'02-quatre-un':12.747,'03-trois-deux':13.103,'04-question':13.617,'04b-reponse':22.005,'05-jeu':17.441},
    {pre:decorPre,soir:decorSoir,chambre:decorChambre},{'04-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,cinq,qun,tdeux]=K.t;
  const m0=K.m('00-accroche'), tZoe0=m0('zoe'), tBee=m0('beee');
  const m1=K.m('01-cinq'), c1=[m1('un',1),m1('encore',1),m1('encore',2),m1('encore',3),m1('encore',4)], t5=m1('cinq',1), tZoe1=m1('zoe');
  const m2=K.m('02-quatre-un'), tUn2=m2('un',1), tQuatre2=m2('quatre',1), tBerg2=m2('un',2), tQuatreEt=m2('quatre',2), tToujours2=m2('toujours');
  const m3=K.m('03-trois-deux'), tEncore3=m3('encore'), tTrois3=m3('trois',1), tDeux3=m3('deux',1), tTroisEt=m3('trois',2), tToujours3=m3('toujours'), tTous3=m3('tous');
  const mq=K.m('04-question'), tImages=mq('images'), tCinqQ=mq('cinq'), tMontre=mq('montre');
  const mr=K.m('04b-reponse'), tJaune=mr('jaune'), tUnR=mr('un',1), tQuatreR=mr('quatre',1), tCinqR=mr('cinq'), tRouge=mr('rouge'), tDeuxR1=mr('deux',1), tDeuxR2=mr('deux',2),
    tBleue=mr('bleue'), tTroisR1=mr('trois',1), tTroisR2=mr('trois',2);
  const mj=K.m('05-jeu'), tLit=mj('lit'), tTapis=mj('tapis'), tIci=mj('ici'), tLa=mj('la'), tBye=mj('bientot');
  /* les deux entrées : le mouton trotte de 1,9 s, juste après « Un mouton » (02) et « Encore un mouton » (03) */
  const ENTRE=[[tUn2+.1,tUn2+2.4],[tEncore3+.45,tEncore3+2.35]];

  /* ---------- décors ---------- */
  function ciel(c,h,a='#74c0fc',b='#d0ebff'){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.fillRect(0,0,1920,h); }
  function montagnes(c){ for(const [x,w,h,k] of [[380,620,330,'#a5b4c4'],[1000,720,390,'#8fa3b8'],[1650,640,300,'#a5b4c4']]){ c.fillStyle=k; c.beginPath(); c.moveTo(x-w/2,470); c.lineTo(x,470-h); c.lineTo(x+w/2,470); c.closePath(); c.fill();
      c.fillStyle='#fff'; c.beginPath(); c.moveTo(x,470-h); c.lineTo(x-w*.13,470-h*.74); c.lineTo(x-w*.04,470-h*.8); c.lineTo(x+w*.04,470-h*.72); c.lineTo(x+w*.13,470-h*.74); c.closePath(); c.fill(); } }
  function bergerie(c){ c.save(); c.lineJoin='round';
    /* le mur du fond, en planches */
    c.fillStyle='#c08552'; c.strokeStyle='#7c4a1e'; c.lineWidth=7; c.fillRect(BX0+20,BY,BX1-BX0-40,FY-BY); c.strokeStyle='rgba(124,74,30,.45)'; c.lineWidth=4;
    for(let x=BX0+80;x<BX1-30;x+=70){ c.beginPath(); c.moveTo(x,BY+8); c.lineTo(x,FY-6); c.stroke(); }
    /* la petite fenêtre du fond */
    c.fillStyle='#ffe8a3'; c.strokeStyle='#7c4a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(1560,BY+50,120,90,10); c.fill(); c.stroke(); c.beginPath(); c.moveTo(1620,BY+50); c.lineTo(1620,BY+140); c.stroke();
    /* la paille */
    c.fillStyle='#ffd43b'; c.strokeStyle='#e0a800'; c.lineWidth=5; c.beginPath(); c.roundRect(BX0+10,FY-26,BX1-BX0-20,46,18); c.fill(); c.stroke();
    c.strokeStyle='#e0a800'; c.lineWidth=3; for(let x=BX0+40;x<BX1-30;x+=46){ c.beginPath(); c.moveTo(x,FY-14); c.lineTo(x+18,FY-30); c.stroke(); }
    /* les deux poteaux d'angle et le toit rouge */
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=6; for(const x of [BX0,BX1-34]){ c.beginPath(); c.roundRect(x,BY-6,34,FY-BY+26,6); c.fill(); c.stroke(); }
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=8; c.beginPath(); c.moveTo(BX0-30,BY+4); c.lineTo((BX0+BX1)/2,BY-230); c.lineTo(BX1+4,BY+4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=5; for(const k of [.35,.6]){ c.beginPath(); c.moveTo(BX0-30+((BX0+BX1)/2-BX0+30)*k,BY+4-234*k); c.lineTo(BX1+4-(BX1+4-(BX0+BX1)/2)*k,BY+4-234*k); c.stroke(); } c.restore(); }
  function barriere(c){ c.save(); c.fillStyle='#b5834f'; c.strokeStyle='#7c4a1e'; c.lineWidth=4; for(let x=575;x<1270;x+=115){ c.beginPath(); c.roundRect(x,BAR[0]-26,20,BAR[1]-BAR[0]+60,5); c.fill(); c.stroke(); }
    for(const y of BAR){ c.beginPath(); c.roundRect(560,y,710,16,5); c.fill(); c.stroke(); } c.restore(); }
  function zoe(c){ c.save();
    /* son bâton de bergère, crosse en haut, posé derrière la barrière */
    c.lineCap='round'; for(const [k,w] of [['#5c3a1e',18],['#a0682e',11]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(1052,BAR[1]+30); c.lineTo(1052,236); c.arc(1078,236,26,Math.PI,0); c.lineTo(1104,252); c.stroke(); }
    personneMS(c,ZX,ZY,ZS,{coul:'#2f9e44',coupe:'long',chev:'#7a4a1e',peau:'#e0ac7a',pantalon:'#5c3a1e'});
    /* le grand chapeau de paille */
    const hy=ZY-372*ZS; c.fillStyle='#f4d58d'; c.strokeStyle='#b07d2b'; c.lineWidth=6; c.beginPath(); c.ellipse(ZX,hy,128*ZS*1.25,22,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(ZX-70*ZS*1.1,hy); c.quadraticCurveTo(ZX-70*ZS,hy-92*ZS,ZX,hy-96*ZS); c.quadraticCurveTo(ZX+70*ZS,hy-92*ZS,ZX+70*ZS*1.1,hy); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.fillRect(ZX-70*ZS*1.08,hy-24,140*ZS*1.08,14); c.restore(); }
  function decorPre(c){ ciel(c,480); nuageMS(c,330,120,.7); nuageMS(c,1400,90,.6); montagnes(c);
    const g=c.createLinearGradient(0,440,0,1080); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,440,1920,640);
    c.strokeStyle='#40c057'; c.lineWidth=4; for(let k=0;k<30;k++){ const x=40+(k*211)%1240, y=600+(k*83)%420; if(x>560&&x<1280&&y<960) continue; c.beginPath(); c.moveTo(x-8,y-12); c.lineTo(x,y); c.lineTo(x+8,y-12); c.stroke(); }
    zoe(c); barriere(c); bergerie(c); }
  function decorSoir(c){ ciel(c,560,'#5f3dc4','#ffa94d'); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(470,100,44,0,7); c.fill(); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(490,86,40,0,7); c.fill();   /* (relecture 4) la lune à gauche, loin des images */
    c.fillStyle='#6b7fa6'; for(const [x,w,h] of [[300,700,300],[1100,800,340],[1800,700,280]]){ c.beginPath(); c.moveTo(x-w/2,560); c.lineTo(x,560-h); c.lineTo(x+w/2,560); c.closePath(); c.fill(); }
    const g=c.createLinearGradient(0,540,0,1080); g.addColorStop(0,'#5c940d'); g.addColorStop(1,'#2b8a3e'); c.fillStyle=g; c.fillRect(0,540,1920,540); }
  function decorChambre(c){ chambreMS(c,{sol:600,fenetre:[1360,120,420,300]});
    /* le lit : tête, pied, matelas bleu, oreiller */
    c.save(); c.lineJoin='round'; c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=7;
    c.beginPath(); c.roundRect(640,470,44,360,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(1216,560,44,270,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(660,688,580,40,8); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#1c7ed6'; c.beginPath(); c.roundRect(680,624,540,68,20); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.beginPath(); c.roundRect(696,586,104,44,20); c.fill(); c.stroke(); c.restore();
    tapisMS(c,1570,900,300,92); }

  /* ---------- un gros mouton blanc, de profil (tête à droite) : (x, yBas) = les pattes ; hauteur ≈ 122 s ; pas = il trotte ---------- */
  function mouton(c,x,yBas,s,{l=0,T=0,k=0,pas=0}={}){ if(l>0) lueurMS(c,x+6*s,yBas-64*s,120*s,96*s,l); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#5c4a3d'; [-38,-16,16,36].forEach((dx,i)=>{ const lv=pas?Math.max(0,Math.sin(T*14+i*1.7))*8:0; c.fillRect(dx-5,-34-lv,10,34); });
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; for(const [a,b,d] of [[-50,-62,24],[-30,-86,26],[4,-94,28],[36,-82,25],[52,-58,22],[30,-40,24],[-4,-36,26],[-36,-40,24]]){ c.beginPath(); c.arc(a,b,d,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-64,54,34,0,0,7); c.fill();
    const h=Math.sin(T*1.6+k)*3; c.save(); c.translate(66,-84+h); c.fillStyle='#f1d9c0'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(-20,-8,15,7,.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,0,19,25,-.25,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(-6,-22,14,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(5,-4,5.5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(6,-4,3,0,7); c.fill();
    c.strokeStyle='#7a4a2a'; c.lineWidth=2.5; c.beginPath(); c.arc(7,8,6,.3,2.2); c.stroke(); c.restore(); c.restore(); }
  /* la carte de la main : n doigts levés (1 → 5) */
  function carteMain(c,n,l){ carteMS(c,330,150,260,230,{lueur:l}); mainMS(c,330,250,1.15,n,'#51cf66',{lueur:l*.5,index:true}); }
  /* une image du soir : le pré en haut (une rangée), la bergerie en bas (4 moutons = deux rangées de deux) ; lp, lb = les lumières */
  function image(c,i,{halo=0,pale=0,lp=0,lb=0}={}){ const {coul,pre,berg}=IMG[i], x=CX[i], x0=x-CW/2, y0=CY-CH/2;
    if(pale>0) haloMS(c,cc=>cc.roundRect(x0-8,y0-8,CW+16,CH+16,40),pale,{pale:true}); if(halo>0) haloMS(c,cc=>cc.roundRect(x0-8,y0-8,CW+16,CH+16,40),halo);
    c.save(); c.beginPath(); c.roundRect(x0,y0,CW,CH,34); c.clip();
    const g=c.createLinearGradient(0,y0,0,y0+90); g.addColorStop(0,'#7048e8'); g.addColorStop(1,'#ffa94d'); c.fillStyle=g; c.fillRect(x0,y0,CW,90);
    c.fillStyle='#8ce99a'; c.fillRect(x0,y0+80,CW,CH-80);
    /* la bergerie en bas : un toit bas, le mur de planches, la paille */
    const by=y0+400, fy=y0+CH-22; c.fillStyle='#c08552'; c.fillRect(x0+12,by,CW-24,fy-by); c.fillStyle='#ffd43b'; c.fillRect(x0+12,fy-14,CW-24,30);
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=5; c.beginPath(); c.moveTo(x0-4,by+6); c.lineTo(x,by-40); c.lineTo(x0+CW+4,by+6); c.closePath(); c.fill(); c.stroke(); c.restore();
    /* deux par rangée : celle du fond d'abord ; (d, y) = le décalage et les pattes */
    const pl=(n,yb,ya)=>n===1?[[0,yb]]:n===2?[[-85,yb],[85,yb]]:n===3?[[-85,ya],[85,ya],[0,yb]]:[[-85,ya],[85,ya],[-85,yb],[85,yb]];
    pl(pre,y0+340,y0+215).forEach(([d,y],k)=>mouton(c,x+d-6,y,SQ,{l:lp,k}));
    pl(berg,fy-4,fy-134).forEach(([d,y],k)=>mouton(c,x+d-6,y,SQ,{l:lb,k:k+3}));
    c.save(); c.strokeStyle=coul; c.lineWidth=16; c.beginPath(); c.roundRect(x0,y0,CW,CH,34); c.stroke(); c.restore(); }
  const nb=(T,L)=>L.filter(t=>T>=t-.1).length;

  function dessiner(T){
    if(T>=j){ K.debut('chambre');
      const D=[[900,628,'ours',tLit],[1100,628,'lapin',tLit+.25],[1380,900,'elephant',tTapis],[1570,900,'chat',tTapis+.25],[1760,900,'ours',tTapis+.5]];
      D.forEach(([x,y,ty,t],k)=>{ const u=entreE(T,t-.5,t+.2); if(u<=0) return; const l=k<2?luMS(T,tIci-.3,tLa-.4)*.9:luMS(T,tLa-.3,tBye)*.9; const [a,b]=volMA([x,y-160],[x,y],u,0);
        fond.save(); fond.globalAlpha=Math.min(1,u*1.5); doudouMA(fond,a,b,1.05,ty,{lueur:l}); fond.restore(); });
      K.nuit(T); return; }
    if(T<q){ K.debut('pre');
      /* où est chaque mouton : dans le pré, en train de trotter, ou dans la bergerie */
      const place=i=>{ const e=QUI.indexOf(i); if(e<0) return {p:PRE[i],pas:0,dedans:false}; const [a,b]=ENTRE[e], u=entreE(T,a,b);
        if(u<=0) return {p:PRE[i],pas:0,dedans:false}; if(u>=1) return {p:BERG[e],pas:0,dedans:true};
        const v=douxE(u); return {p:[PRE[i][0]+(BERG[e][0]-PRE[i][0])*v,PRE[i][1]+(BERG[e][1]-PRE[i][1])*v-Math.abs(Math.sin(u*Math.PI*5))*12],pas:1,dedans:false}; };
      const P=PRE.map((_,i)=>({i,...place(i)})).sort((a,b)=>a.p[1]-b.p[1]||a.p[0]-b.p[0]);
      for(const o of P){ const {i}=o; let l=0;
        if(T>=cinq&&T<qun){ const n=nb(T,c1); if(T>=c1[0]-.1) l=i<n?(i===n-1&&T<c1[i]+.9?1:.4):0; if(T>=t5-.3) l=Math.max(l,luMS(T,t5-.3,tZoe1+1.2)*.9); }
        if(T>=qun&&T<tdeux){ l=o.dedans?Math.max(luMS(T,tBerg2-.3,tQuatreEt-.2)*.9,luMS(T,tQuatreEt+.3,tToujours2-.2)*.8):(i!==4?Math.max(luMS(T,tQuatre2-.3,tBerg2-.3)*.9,luMS(T,tQuatreEt-.3,tQuatreEt+.5)*.8):0);
          if(T>=tToujours2-.3) l=Math.max(l,luMS(T,tToujours2-.3)*.9); }
        if(T>=tdeux){ const ent=T>=ENTRE[1][1]; if(ent){ l=o.dedans?Math.max(luMS(T,tDeux3-.3,tTroisEt+.2)*.9,luMS(T,tTroisEt+.4,tToujours3-.2)*.8):Math.max(luMS(T,tTrois3-.3,tDeux3-.3)*.9,luMS(T,tTroisEt-.3,tTroisEt+.5)*.8);
          if(T>=tToujours3-.3) l=Math.max(l,luMS(T,tToujours3-.3)*.9); } }
        mouton(fond,o.p[0],o.p[1],SM,{l,T,k:i,pas:o.pas}); }
      /* le doigt qui compte, et la carte de la main */
      if(T>=cinq&&T<qun){ const n=nb(T,c1); if(n>0&&T<c1[n-1]+.9&&T<t5-.3){ const [x,y]=PRE[n-1]; mainMA(dev,x+4,y-70*SM,1,1); }
        if(n>0) carteMain(dev,n,Math.max(luMS(T,t5-.3,tZoe1+1.2),n<5&&T<c1[n-1]+.9?.4:0)); }
      /* « Bêêê ! » : les têtes se lèvent un peu (le petit dodelinement est déjà dans mouton) */
      if(T<acc+4) ceintureMS(fond,1120,1010,.7);
      K.nuit(T); return; }
    /* le soir : les trois images */
    K.debut('soir'); const R=T>=r;
    for(let i=0;i<3;i++){ const pale=!R?luMS(T,tImages-.4)*.6:0;
      let halo=0, lp=0, lb=0;
      if(R){ if(i===2){ lp=luMS(T,tUnR-.3)*.9; lb=luMS(T,tQuatreR-.3)*.9; halo=luMS(T,tCinqR-.3)*1; }
        if(i===0){ const v=luMS(T,tRouge-.4,tBleue-.6); lp=v*luMS(T,tDeuxR1-.3)*.8; lb=v*luMS(T,tDeuxR2-.3)*.8; }
        if(i===1){ const v=luMS(T,tBleue-.4); lp=v*luMS(T,tTroisR1-.3)*.8; lb=v*luMS(T,tTroisR2-.3)*.8; } }
      const vu=R&&i<2?(i===0?luMS(T,tRouge-.4,tBleue-.6):luMS(T,tBleue-.4))*.55:0;
      image(fond,i,{halo,pale:Math.max(pale,vu),lp,lb}); }
    K.nuit(T); }

  miniMS(tToujours2+.6,'Cinq, c\'est <span style="color:#e8590c">quatre et un</span> !',{x:560,w:1320,y:10,fs:78,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<cinq) T<tZoe0-.3?g.ouvre():(T<tBee-.3?g.montre():g.fier());
      else if(T<qun) T<c1[0]-.3?g.reflechit():(T<t5-.2?g.regarde():g.fier());
      else if(T<tdeux) T<tQuatre2-.3?g.montre():(T<tToujours2-.3?g.regarde():g.fier());
      else if(T<q) T<tTrois3-.3?g.montre():(T<tToujours3-.3?g.regarde():g.fier());
      else if(T<r) T<tImages-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tCinqR-.3?g.regarde():(T<tRouge-.3?g.fier():g.regarde());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
