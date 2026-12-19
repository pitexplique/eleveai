/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 20 : « Le radeau » (micro ps_longueur_pareil), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§19). Même départ, même bout : c'est aussi long. Mot nouveau : aussi long.
   Une clairière ; le DÉPART = le gros tronc couché, à gauche des bâtons ; les bâtons l'un SOUS l'autre. Le petit radeau à droite.
   Question : quel bâton est aussi long que celui de Ti Margo (au milieu, au ruban rouge) ? → le BLANC, en haut ; le brun, en bas, dépasse.
   12 s de silence.
   ============================================================ */
FILMS['longueur-pareil']=function(outils){
  const DUR={'00-accroche':12.256,'01-trop-court':10.643,'02-aussi-long':7.995,'03-question':11.82,'03b-reponse':12.186,'04-jeu':13.078};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,cou,aus,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tRadeau=m0('radeau'), tBaton0=m0('baton'), tAussi0=m0('aussi');
  const m1=m('01-trop-court'), tDepart1=m1('depart'), tTronc=m1('tronc'), tAvant=m1('avant'), tCourt=m1('court');
  const m2=m('02-aussi-long'), tCelui=m2('celui-la'), tBout2=m2('bout'), tLong2=m2('long');
  const mq=m('03-question'), tMilieu=mq('milieu'), tLongQ=mq('long'), tBrunQ=mq('brun');
  const mr=m('03b-reponse'), tBlanc=mr('blanc'), tBoutR=mr('bout'), tLongR=mr('long'), tDepR=mr('depasse'), tLongR2=mr('long',2);
  const mj=m('04-jeu'), tCuil=mj('cuilleres'), tDepartJ=mj('depart'), tBye=mj('bientot');

  function decor(c){ /* le ciel, la forêt au loin */
    let g=c.createLinearGradient(0,0,0,620); g.addColorStop(0,'#d3f9d8'); g.addColorStop(1,'#ebfbee'); c.fillStyle=g; c.fillRect(0,0,1920,620);
    for(const [x,s,co] of [[80,1.1,'#2b8a3e'],[420,.9,'#37b24d'],[760,1,'#2f9e44'],[1150,1.15,'#2b8a3e'],[1500,.95,'#37b24d'],[1840,1.1,'#2f9e44']]){
      c.fillStyle='#8a5a2b'; c.fillRect(x-22*s,330,44*s,300); c.fillStyle=co; for(const [dx,dy,r] of [[0,-40,150],[-90,60,110],[90,60,110],[0,120,120]]){ c.beginPath(); c.arc(x+dx*s,200+dy*s,r*s,0,7); c.fill(); } }
    /* la clairière : l'herbe */
    g=c.createLinearGradient(0,600,0,1080); g.addColorStop(0,'#94d82d'); g.addColorStop(1,'#74b816'); c.fillStyle=g; c.fillRect(0,600,1920,480);
    c.strokeStyle='#5c940d'; c.lineWidth=4; for(let k=0;k<90;k++){ const x=(k*211)%1920, y=640+(k*89)%430; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-16); c.moveTo(x,y); c.lineTo(x+7,y-14); c.stroke(); }
    /* des champignons et des fleurs */
    for(const [x,y] of [[520,700],[1880,690]]){ c.fillStyle='#fff'; c.fillRect(x-8,y,16,26); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(x,y,30,20,0,Math.PI,0); c.fill(); }
    for(const [x,y] of [[1460,660],[1700,1040],[120,1050]]){ c.fillStyle='#fff'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(x+Math.cos(k*1.26)*12,y+Math.sin(k*1.26)*12,9,0,7); c.fill(); } c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); } }

  /* le gros tronc couché : le départ (vu de haut, il descend vers nous) */
  const TX=740;
  function tronc(c,l=0){ if(l>0) haloPS(c,cc=>cc.roundRect(TX-86,610,96,390,40),l*.95,{ep:34}); ombrePS(c,TX-40,1000,70,14,.3);
    c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.roundRect(TX-80,620,80,370,34); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,58,30,.5)'; c.lineWidth=5; for(const y of [680,760,850,930]){ c.beginPath(); c.moveTo(TX-70,y); c.quadraticCurveTo(TX-40,y+10,TX-10,y); c.stroke(); }
    c.fillStyle='#e0a96d'; c.beginPath(); c.ellipse(TX-40,630,36,16,0,0,7); c.fill(); c.stroke(); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(TX-58,760,16,10,.4,0,7); c.fill(); }
  /* un gros bâton couché, de x0 à x0 + L */
  const HB=56;
  function baton(c,x0,y,L,co,{l=0,ruban=false,z=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=z; ombrePS(c,x0+L/2,y+HB/2+6,L*.5,10,.22); lueurPS(c,x0+L/2,y,L*.6,HB*1.8,l);
    c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y-HB/2,L,HB,HB/2); c.fill(); c.stroke();
    c.strokeStyle=co[1]; c.lineWidth=4; for(let x=x0+60;x<x0+L-40;x+=110){ c.beginPath(); c.moveTo(x,y-HB/2+8); c.lineTo(x+24,y-HB/2+14); c.stroke(); }
    if(co[2]){ c.fillStyle=co[2]; for(let x=x0+40;x<x0+L-30;x+=70){ c.fillRect(x,y-8,22,7); } }
    c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(x0+L-8,y,10,HB/2-4,0,0,7); c.fill();
    if(ruban){ c.fillStyle='#e03131'; c.fillRect(x0+L/2-16,y-HB/2-2,32,HB+4); c.beginPath(); c.moveTo(x0+L/2,y-HB/2); c.lineTo(x0+L/2-30,y-HB/2-30); c.lineTo(x0+L/2-6,y-HB/2-34); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x0+L/2,y-HB/2); c.lineTo(x0+L/2+30,y-HB/2-30); c.lineTo(x0+L/2+6,y-HB/2-34); c.closePath(); c.fill(); }
    c.restore(); }
  const zone=(c,xa,xb,y,l,pale=false)=>haloPS(c,cc=>cc.roundRect(xa,y-HB/2-14,xb-xa,HB+28,30),l*.95,{pale,ep:34});
  const boutL=(c,x,ys,l)=>{ for(const y of ys) lueurPS(c,x,y,95,95,l); };
  /* le petit radeau ; fini = le dernier bâton est là ; eau = il flotte sur une flaque */
  function radeau(c,T,fini,eau,l=0){ const x0=1570, y0=eau?820+Math.sin(T*2.4)*5:850; lueurPS(c,x0+160,y0,230,120,l);
    if(eau){ c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(x0+160,y0+40,250,70,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.ellipse(x0+160,y0+40,200,48,0,.2,1.4); c.stroke(); }
    else ombrePS(c,x0+160,y0+60,190,18,.3);
    for(let k=0;k<5;k++){ if(k===4&&!fini) continue; c.fillStyle=k%2?'#c98a4b':'#a0703f'; c.strokeStyle='#5c3a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0+k*64,y0-80,56,150,24); c.fill(); c.stroke(); }
    c.strokeStyle='#f1e3c8'; c.lineWidth=8; for(const y of [y0-50,y0+40]){ c.beginPath(); c.moveTo(x0-6,y); c.lineTo(x0+(fini?316:252),y); c.stroke(); } }
  const MON=['#d9a066','#8a5a2b'], GRISB=['#a0703f','#5c3a1e'], BEIGE=['#c98a4b','#6b4423'], BLANC=['#f8f9fa','#868e96','#343a40'], BRUN=['#6b4423','#3b2412'];
  const X0=TX+4, L=620, Y1=720, Y2=850, YA=670, YM=790, YC=910;
  /* le jeu : deux cuillères en bois contre le mur */
  function cuillere(c,x0,y,L){ c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y-14,L-140,28,14); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x0+L-80,y,80,48,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(138,90,43,.25)'; c.beginPath(); c.ellipse(x0+L-80,y,56,30,0,0,7); c.fill(); }
  function mur(c,l){ if(l>0) haloPS(c,cc=>cc.roundRect(TX-56,616,66,388,16),l*.95,{ep:30}); c.fillStyle='#fff4e6'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(TX-50,622,54,376,10); c.fill(); c.stroke(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tCuil-.7,tCuil); mur(fond,luPS(T,tDepartJ-.3,tDepartJ+1.6)); fond.save(); fond.globalAlpha=z; cuillere(fond,TX+4,760,560); cuillere(fond,TX+4,890,560); fond.restore();
      boutL(fond,TX+4+560,[760,890],luPS(T,tCuil+.3,tDepartJ-.5)*.8); }
    else if(T>=q){ const enR=T>=r; tronc(fond,enR?luPS(T,tBoutR-1.3,tBoutR-.4)*.8:0); radeau(fond,T,enR&&T>tLongR2+.3,enR&&T>tLongR2+.3,enR?luPS(T,tLongR2+.3):0);
      const lB=enR?luPS(T,tBlanc-.2,tDepR-.5):0;
      if(enR) zone(fond,X0+L-10,X0+L+150,YC,luPS(T,tDepR-.2,tLongR2+.3),true);
      baton(fond,X0,YA,L,BLANC,{l:lB*.6}); baton(fond,X0,YM,L,MON,{ruban:true,l:luPS(T,tMilieu-.6,tLongQ+.6)*.7}); baton(fond,X0,YC,L+150,BRUN);
      if(enR) boutL(fond,X0+L,[YA,YM],luPS(T,tBoutR-.2,tDepR-.5)); }
    else { const en1=T>=cou, en2=T>=aus; tronc(fond,en1&&!en2?luPS(T,tTronc-.2,tTronc+1.2):0); radeau(fond,T,false,false,T<cou?luPS(T,tRadeau-.2,tRadeau+1.4):0);
      baton(fond,X0,Y1,L,MON,{ruban:true,l:T<cou?luPS(T,tBaton0-.2,tAussi0+.8):(en2?luPS(T,tLong2-.3):0)});
      if(en1&&!en2){ const u=douxE(entreE(T,cou+.1,tDepart1+.2)); baton(fond,X0+(1-u)*500,Y2,460,GRISB,{z:Math.min(1,u*2)}); zone(fond,X0+460,X0+L,Y2,luPS(T,tAvant-.4,tCourt+.8)); }
      if(en2){ const u=douxE(entreE(T,aus+.1,tCelui+.6)); baton(fond,X0+(1-u)*500,Y2,L,BEIGE,{z:Math.min(1,u*2),l:luPS(T,tLong2-.3)}); boutL(fond,X0+L,[Y1,Y2],luPS(T,tBout2-.2,tLong2-.5)); }
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1700,640,.7); }
    K.nuit(T); }

  miniPS(tBout2+.4,'Même départ, même bout :<br>c\'est <span style="color:#d9480f">aussi long</span> !',{y:20,fs:70,x:560,w:1240});
  const f=K.film({ titre:'Le radeau', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<cou) T>=tRadeau-.4?g.montre():g.ouvre();
      else if(T<aus) T<tDepart1+.2?g.donne():g.montre();
      else if(T<q) T<tCelui+.6?g.donne():(T>=tBout2-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('03-question')?(T<tBrunQ+.4?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tBoutR-.3&&T<tDepR-.5?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
