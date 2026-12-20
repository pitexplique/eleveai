/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 26 : « Le phare » (micro ps_temps_jour_nuit), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§26, short). Le jour, il fait clair ; la nuit, il fait noir, le phare s'allume.
   Mot nouveau : la nuit. Aucun nombre dit ni montré.
   Le grand phare au bord de la mer ; le ciel passe lentement du bleu au bleu nuit (jamais noir), la lampe s'allume et tourne.
   Question : deux images de la petite maison au bord de la mer → à GAUCHE, le jour (la bonne) ; à droite, la nuit. 12 s de silence.
   ============================================================ */
FILMS['jour-nuit']=function(outils){
  const DUR={'00-accroche':12.111,'01-question':9.413,'01b-reponse':11.174,'02-jeu':13.804};
  const K=kitPSv(outils,DUR,{decor:()=>{}}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tPhare0=m0('phare'), tJour0=m0('jour'), tClair0=m0('clair'), tDort=m0('dort'), tNuit0=m0('nuit'), tNoir0=m0('noir'), tAllume0=m0('sallume');
  const mq=m('01-question'), tMaison=mq('maison'), tImages=mq('images'), tMontre=mq('montre');
  const mr=m('01b-reponse'), tIci=mr('ici'), tSoleilR=mr('soleil'), tEtR=mr('et'), tLuneR=mr('lune');
  const mj=m('02-jeu'), tLampes=mj('lampes'), tAllumeJ=mj('allume'), tNuitJ=mj('nuit'), tBye=mj('bientot');

  const mix=(a,b,u)=>{ const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const A=h(a),B=h(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
  function ciel(c,x,y,w,h,u){ const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,mix('#4dabf7','#1b2a5e',u)); g.addColorStop(1,mix('#d0ebff','#34508f',u)); c.fillStyle=g; c.fillRect(x,y,w,h); }
  function soleil(c,x,y,R,z,l=0){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,R*1.9,R*1.9,l); c.strokeStyle='#fab005'; c.lineWidth=R*.12; c.lineCap='round';
    for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*R*1.2,y+Math.sin(a)*R*1.2); c.lineTo(x+Math.cos(a)*R*1.55,y+Math.sin(a)*R*1.55); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=R*.07; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.lineCap='butt'; c.restore(); }
  function lune(c,x,y,R,z,l=0){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,R*1.9,R*1.9,l); c.shadowColor='#fff3bf'; c.shadowBlur=R*.6;
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.shadowBlur=0; c.fillStyle='rgba(230,200,120,.45)';
    for(const [a,b,rr] of [[-.35,-.2,.2],[.3,.25,.16],[.1,-.45,.11],[-.15,.45,.12]]){ c.beginPath(); c.arc(x+a*R,y+b*R,rr*R,0,7); c.fill(); } c.restore(); }
  function etoiles(c,pts,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#fff9db'; for(const [x,y,rr] of pts){ c.beginPath(); for(let k=0;k<10;k++){ const a=k*Math.PI/5-Math.PI/2, q_=k%2?rr*.45:rr; c.lineTo(x+Math.cos(a)*q_,y+Math.sin(a)*q_); } c.closePath(); c.fill(); } c.restore(); }
  const ETO=[[120,560,14],[460,250,12],[580,480,16],[960,300,13],[1000,640,10],[380,700,11]];

  /* le phare : x milieu, bas y ; on = la lampe allumée ; T pour faire tourner le faisceau */
  function phare(c,x,y,on,T,l=0){ c.save(); lueurPS(c,x,y-420,260,480,l);
    if(on>0){ const a=T*.9, Y=y-740; c.save(); for(const sg of [0,Math.PI]){ const cx=Math.cos(a+sg), L=(cx<0?420:900)*cx;  /* vers la gauche, 420 : s'efface avant la lune */ if(Math.abs(cx)<.08) continue;
        const g=c.createLinearGradient(x,Y,x+L,Y); g.addColorStop(0,`rgba(255,240,170,${.85*on})`); g.addColorStop(1,'rgba(255,240,170,0)'); c.fillStyle=g;
        c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x+L,Y-170*Math.abs(cx)); c.lineTo(x+L,Y+170*Math.abs(cx)); c.lineTo(x,Y+18); c.closePath(); c.fill(); } c.restore(); }
    c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(x-120,y); c.lineTo(x-80,y-660); c.lineTo(x+80,y-660); c.lineTo(x+120,y); c.closePath(); c.fill(); c.stroke();
    c.save(); c.clip(); c.fillStyle='#e03131'; for(const yy of [y-160,y-420]) c.fillRect(x-140,yy-70,280,110); c.restore(); c.beginPath(); c.moveTo(x-120,y); c.lineTo(x-80,y-660); c.lineTo(x+80,y-660); c.lineTo(x+120,y); c.closePath(); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x-26,y-110,52,110,[26,26,0,0]); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.fillRect(x-110,y-680,220,24);
    c.fillStyle=on>0?mix('#ced4da','#ffe066',on):'#ced4da'; c.strokeStyle='#343a40'; c.beginPath(); c.rect(x-62,y-800,124,120); c.fill(); c.stroke();
    if(on>0){ c.save(); c.globalAlpha=on; c.shadowColor='#ffe066'; c.shadowBlur=60; c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y-740,34,0,7); c.fill(); c.restore(); }
    c.strokeStyle='#343a40'; c.lineWidth=6; for(const dx of [-20,20]){ c.beginPath(); c.moveTo(x+dx,y-800); c.lineTo(x+dx,y-680); c.stroke(); }
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.beginPath(); c.moveTo(x-90,y-800); c.lineTo(x,y-880); c.lineTo(x+90,y-800); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* toute la scène du phare : u = la nuit (0 → 1), on = la lampe */
  function rivage(c,T,u,on,lS=0,lP=0){ ciel(c,0,0,1080,980,u); soleil(c,250,330,90,1-u,lS);
    c.fillStyle=mix('#339af0','#1d3a75',u); c.fillRect(0,900,1080,230); c.strokeStyle=mix('#a5d8ff','#4c6ef5',u); c.lineWidth=6;
    for(let k=0;k<6;k++){ const y=940+k*34, d=(T*30+k*60)%200; c.beginPath(); for(let x=-200+d;x<1080;x+=200){ c.moveTo(x,y); c.quadraticCurveTo(x+50,y-14,x+100,y); } c.stroke(); }
    c.fillStyle=mix('#868e96','#4a5170',u); c.beginPath(); c.moveTo(560,1100); c.quadraticCurveTo(620,960,780,950); c.quadraticCurveTo(960,950,1040,1100); c.closePath(); c.fill();
    const g=c.createLinearGradient(0,1080,0,1920); g.addColorStop(0,mix('#ffe8a8','#7c6a4a',u)); g.addColorStop(1,mix('#f4c58f','#5e4e36',u)); c.fillStyle=g; c.fillRect(0,1090,1080,830);
    phare(c,800,1095,on,T,lP);
    if(u>0){ lune(c,250,330,86,u); etoiles(c,ETO,u); } }
  /* la petite maison au bord de la mer : i = 0 le jour, 1 la nuit */
  function maison(c,i,z,l,pale,lA){ if(z<=0) return; const x=[280,800][i], y0=300, w=460, h=640; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,34),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,34); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,30); c.clip(); ciel(c,x-w/2,y0,w,h,i);
    if(i){ lune(c,x+130,y0+110,52,1,lA); etoiles(c,[[x-150,y0+80,13],[x-40,y0+150,10],[x+20,y0+60,11]],1); } else soleil(c,x+130,y0+110,52,1,lA);
    c.fillStyle=i?'#1d3a75':'#339af0'; c.fillRect(x-w/2,y0+330,w,90); c.fillStyle=i?'#7c6a4a':'#ffe8a8'; c.fillRect(x-w/2,y0+420,w,h-420);
    const mx=x-70, my=y0+560; c.fillStyle=i?'#8d8aa6':'#fff'; c.strokeStyle='#495057'; c.lineWidth=6; c.fillRect(mx-110,my-170,220,170); c.strokeRect(mx-110,my-170,220,170);
    c.fillStyle=i?'#7a2a2a':'#e03131'; c.beginPath(); c.moveTo(mx-135,my-170); c.lineTo(mx,my-260); c.lineTo(mx+135,my-170); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=i?'#ffe066':'#a5d8ff'; c.fillRect(mx+20,my-130,62,62); c.strokeRect(mx+20,my-130,62,62);
    if(i){ c.fillStyle='rgba(255,224,102,.35)'; c.fillRect(mx+4,my-146,94,94); }
    c.fillStyle=i?'#364fc7':'#1c7ed6'; c.fillRect(mx-80,my-100,56,100); c.strokeRect(mx-80,my-100,56,100);
    if(!i){ /* le linge qui sèche */ c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x+70,my-150); c.lineTo(x+70,my); c.moveTo(x+210,my-150); c.lineTo(x+210,my); c.moveTo(x+70,my-140); c.quadraticCurveTo(x+140,my-120,x+210,my-140); c.stroke();
      for(const [dx,co] of [[90,'#f06595'],[130,'#ffd43b'],[170,'#4dabf7']]){ c.fillStyle=co; c.fillRect(x+dx-14,my-132,30,44); } }
    c.restore(); c.restore(); }
  /* le jeu : la chambre et la lampe de chevet */
  function chambre(c,T){ const u=entreE(T,tNuitJ-.4,tNuitJ+.8)*.7, on=entreE(T,tAllumeJ-.2,tAllumeJ+.4), z=entreE(T,tLampes-.6,tLampes);
    c.fillStyle=mix('#fff3d6','#3b4a7a',u); c.fillRect(0,0,1080,1920); c.fillStyle=`rgba(255,212,120,${.22*(1-u)})`; for(let x=0;x<1080;x+=90) c.fillRect(x,0,38,1010);
    c.fillStyle=mix('#d8a36c','#6b5540',u); c.fillRect(0,1010,1080,910);
    c.fillStyle=mix('#e0a96d','#7a5a3c',u); c.strokeStyle='#5c3a1e'; c.lineWidth=7; c.beginPath(); c.roundRect(420,760,380,40,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(440,800,340,210,10); c.fill(); c.stroke();
    if(z>0){ c.save(); c.globalAlpha=z; if(on>0){ const g=c.createRadialGradient(610,560,20,610,600,420); g.addColorStop(0,`rgba(255,236,153,${.8*on})`); g.addColorStop(1,'rgba(255,236,153,0)'); c.fillStyle=g; c.fillRect(150,150,920,860); }
      c.fillStyle='#868e96'; c.fillRect(600,560,20,200); c.fillStyle='#495057'; c.beginPath(); c.ellipse(610,756,80,16,0,0,7); c.fill();
      c.fillStyle=on>0?mix('#ffd8a8','#fff3bf',on):'#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=7; c.beginPath(); c.moveTo(510,580); c.lineTo(710,580); c.lineTo(670,420); c.lineTo(550,420); c.closePath(); c.fill(); c.stroke(); c.restore(); } }

  function dessiner(T){ K.debut();
    if(T>=jeu){ chambre(fond,T); K.nuit(T); return; }
    if(T<q){ const u=douxE(entreE(T,tNuit0-.4,tNoir0+.2)), on=entreE(T,tAllume0-.3,tAllume0+.5);
      rivage(fond,T,u,on,luPS(T,tJour0-.2,tClair0+1.2),Math.max(luPS(T,tPhare0-.2,tPhare0+1.2)*.6,luPS(T,tDort-.3,tDort+1)*.4));
      if(T<acc+3.5) ceinturePS(fond,320,800,.6); }
    else { /* corr-3 : l'écran repeint en entier (fond clair, sable) : ni soleil ni phare autour des deux images */
      { let g=fond.createLinearGradient(0,0,0,1090); g.addColorStop(0,'#f8f0fc'); g.addColorStop(1,'#eebefa'); fond.fillStyle=g; fond.fillRect(0,0,1080,1090);
        g=fond.createLinearGradient(0,1080,0,1920); g.addColorStop(0,'#ffe8a8'); g.addColorStop(1,'#f4c58f'); fond.fillStyle=g; fond.fillRect(0,1090,1080,830); }
      const enR=T>=r, z=enR?1:entreE(T,q+.2,q+.9);
      const lI=enR?[luPS(T,tIci-.3),luPS(T,tEtR-.2,tLuneR+1.6)*.9]:[luPS(T,tImages-.2,tImages+1.2)*.5,luPS(T,tImages-.2,tImages+1.2)*.5];
      maison(fond,0,z,lI[0],false,enR?luPS(T,tSoleilR-.2,tSoleilR+1.4):0); maison(fond,1,z,lI[1],enR,enR?luPS(T,tLuneR-.2,tLuneR+1.4):0); }
    K.nuit(T); }

  miniPSv(tAllume0+1.2,'Le jour…<br>la <span style="color:#1b2a5e">nuit</span> !',{y:1120,fs:62,x:560,w:480});
  const f=K.film({ titre:'Le phare', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(T<q?300:540,.15);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tAllume0-.3?g.fier():(T>=tPhare0-.4&&T<tJour0?g.montre():g.regarde());
      else if(T<r) T<K.fin('01-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tIci-.3&&T<tEtR-.2?g.fier():g.montre();
      else if(T<tBye-.2) T>=tLampes-.5&&T<tNuitJ+.8?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
