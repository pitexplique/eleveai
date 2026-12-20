/* MOYENNE SECTION 21 « Les pierres du ruisseau » (ms_rang_avancer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §4.
   Avancer de deux, c'est faire deux sauts ; je ne compte pas la pierre où je suis. Ti Margo SAUTE lui-même de pierre en pierre.
   Pierres : feuille, fleur, escargot, papillon, grenouille, oiseau. feuille +2 = escargot ; +1 = papillon ; −2 = fleur.
   Question : sur la fleur, j'avance de deux ; escargot à gauche, PAPILLON au milieu, grenouille à droite → le papillon. 12 s de silence. */
FILMS['rang-avancer']=function(){
  const SX=[255,545,835,1125,1415,1705], SY=938,   /* (20/12, relecture 4) la 6e pierre entière dans l'image */ DESS=['feuille','fleur','escargot','papillon','grenouille','oiseau'];
  const K=kitMS({'00-accroche':10.417,'01-avance':13.319,'02-recule':16.305,'03-question':12.38,'03b-reponse':13.36,'04-jeu':16.486},
    {ruisseau:decorRuisseau,chambre:decorChambre},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,avc,rec]=K.t;
  const m0=K.m('00-accroche'), tRuisseau=m0('ruisseau'), tPierres=m0('pierres'), tSauter=m0('sauter');
  const m1=K.m('01-avance'), tCompte1=m1('compte'), s1=[m1('un'),m1('un',2)], tDeux1=m1('deux',2), tEscargot=m1('lescargot');
  const m2=K.m('02-recule'), s2a=m2('un',2), tPapillon2=m2('papillon'), tRecule=m2('recule'), s2b=[m2('un',3),m2('un',4)], tFleur2=m2('fleur');
  const mq=K.m('03-question'), tFleurQ=mq('fleur'), tDeuxQ=mq('deux'), tQuelle=mq('quelle');
  const mr=K.m('03b-reponse'), tCompteR=mr('compte'), sr=[mr('un'),mr('un',2)], tDeuxR=mr('deux'), tPapillonR=mr('papillon');
  const mj=K.m('04-jeu'), tCoussins=mj('coussins'), tPremJ=mj('premier'), tDeuxJ=mj('deux'), tUnJ=mj('un',2), tBye=mj('bientot');
  /* les sauts : [début, de, vers] ; un saut dure 0,7 s */
  const SAUTS=[[s1[0],0,1],[s1[1],1,2],[s2a,2,3],[s2b[0],3,2],[s2b[1],2,1],[sr[0],1,2],[sr[1],2,3]], DS=.7;
  function ouEst(T){ let p=SX[0], h=0, pierre=0; for(const [t,a,b] of SAUTS){ if(T<t) break; const u=entreE(T,t,t+DS); p=SX[a]+(SX[b]-SX[a])*douxE(u); h=Math.sin(Math.PI*u)*150; pierre=u>=1?b:a; } return {p,h,pierre}; }

  /* ---------- décors ---------- */
  function sapin(c,x,y,s,k='#2b8a3e'){ c.fillStyle='#6b4226'; c.fillRect(x-12*s,y-60*s,24*s,60*s); c.fillStyle=k; for(const [w,h,d] of [[150,120,60],[120,110,140],[86,100,210]]){ c.beginPath(); c.moveTo(x-w*s/2,y-d*s+20*s); c.lineTo(x,y-d*s-h*s+20*s); c.lineTo(x+w*s/2,y-d*s+20*s); c.closePath(); c.fill(); } }
  function decorRuisseau(c){ const g=c.createLinearGradient(0,0,0,600); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e3fafc'); c.fillStyle=g; c.fillRect(0,0,1920,600);
    for(let k=0;k<14;k++) sapin(c,40+k*145,560+(k%3)*18,1.1+(k%2)*.25,k%2?'#2f9e44':'#2b8a3e');
    c.fillStyle='#69db7c'; c.fillRect(0,580,1920,500); c.fillStyle='#51cf66'; c.fillRect(0,580,1920,60);
    /* le ruisseau, de gauche à droite, sous les pierres */
    const w=c.createLinearGradient(0,800,0,1080); w.addColorStop(0,'#74c0fc'); w.addColorStop(1,'#1c7ed6'); c.fillStyle=w; c.beginPath(); c.moveTo(0,820); c.bezierCurveTo(600,790,1300,850,1920,810); c.lineTo(1920,1080); c.lineTo(0,1080); c.closePath(); c.fill();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=6; for(const [x,y] of [[160,880],[450,1050],[760,870],[1050,1040],[1350,880],[1660,1050],[1880,900]]){ c.beginPath(); c.moveTo(x-50,y); c.quadraticCurveTo(x,y-14,x+50,y); c.stroke(); }
    for(const [x,y,r] of [[520,700,40],[1380,690,34],[1760,720,44]]){ c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(x,y,r*1.4,r,0,0,7); c.fill(); }
    c.fillStyle='#ffd43b'; for(const [x,y] of [[700,660],[1100,700],[1600,650]]){ c.beginPath(); c.arc(x,y,10,0,7); c.fill(); } }
  function decorChambre(c){ chambreMS(c,{sol:600,fenetre:[1450,110,360,280]}); }

  /* ---------- une grosse pierre plate, son dessin sur le devant ---------- */
  function pierre(c,i,{l=0,pale=0}={}){ const x=SX[i], y=SY, rx=128;
    const contour=cc=>{ cc.ellipse(x,y,rx,36,0,Math.PI,0); cc.lineTo(x+rx,y+58); cc.quadraticCurveTo(x,y+136,x-rx,y+58); cc.closePath(); };
    if(pale>0) lueurMS(c,x,y+30,rx*1.4,110,pale); if(l>0){ lueurMS(c,x,y+30,rx*1.4,110,l*.8); haloMS(c,contour,l*.9,{ep:20}); }
    c.save(); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); contour(c); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,y,rx,36,0,0,7); c.fill(); c.stroke(); c.restore();
    dessin(c,DESS[i],x,y+64,1.5); }
  function dessin(c,ty,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.lineWidth=4; c.strokeStyle='#343a40';
    if(ty==='feuille'){ c.fillStyle='#40c057'; c.beginPath(); c.moveTo(-34,14); c.quadraticCurveTo(-30,-30,30,-20); c.quadraticCurveTo(26,26,-34,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,12); c.lineTo(22,-16); c.stroke(); }
    if(ty==='fleur'){ c.fillStyle='#f06595'; for(let a=0;a<5;a++){ c.beginPath(); c.arc(Math.cos(a*1.26)*17,Math.sin(a*1.26)*17,13,0,7); c.fill(); c.stroke(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,11,0,7); c.fill(); c.stroke(); }
    if(ty==='escargot'){ c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(-36,20); c.lineTo(34,20); c.quadraticCurveTo(44,4,30,-2); c.lineTo(30,14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e8590c'; c.beginPath(); c.arc(-4,0,22,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-4,0,11,0,5); c.stroke(); c.beginPath(); c.moveTo(34,0); c.lineTo(40,-18); c.stroke(); }
    if(ty==='papillon'){ c.fillStyle='#7950f2'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*18,-8,18,14,d*.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(d*14,12,12,10,-d*.5,0,7); c.fill(); c.stroke(); } c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,2,5,20,0,0,7); c.fill(); }
    if(ty==='grenouille'){ c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(0,6,32,20,0,0,7); c.fill(); c.stroke(); for(const d of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(d*14,-12,10,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(d*14,-12,4,0,7); c.fill(); } c.beginPath(); c.arc(0,8,10,.3,2.8); c.stroke(); }
    if(ty==='oiseau'){ c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(0,4,28,20,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(20,-14,14,0,7); c.fill(); c.stroke(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(32,-16); c.lineTo(46,-12); c.lineTo(32,-8); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(24,-17,4,0,7); c.fill(); }
    c.restore(); }
  /* l'arc pointillé d'un saut, de la pierre a à la pierre b */
  function arc(c,a,b,u,al){ if(al<=0) return; const x0=SX[a], x1=SX[b], top=SY-60; c.save(); c.globalAlpha=al; c.setLineDash([18,14]); c.strokeStyle='#fff'; c.lineWidth=9; c.lineCap='round';
    c.beginPath(); const n=30; for(let k=0;k<=n*u;k++){ const v=k/n, x=x0+(x1-x0)*v, y=top-Math.sin(Math.PI*v)*190; k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    if(u>=1){ c.setLineDash([]); c.fillStyle='#fff'; const d=Math.sign(x1-x0); c.beginPath(); c.moveTo(x1,top+4); c.lineTo(x1-d*30,top-22); c.lineTo(x1-d*6,top-30); c.closePath(); c.fill(); } c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('chambre'); const C=['#e03131','#1c7ed6','#fab005','#2f9e44','#f76707','#7950f2'];
      for(let k=0;k<6;k++){ const z=entreE(T,tCoussins-.6+k*.15,tCoussins+k*.15); if(z<=0) continue; const l=k===0?luMS(T,tPremJ-.3,tDeuxJ-.4)*.9:k===2?luMS(T,tDeuxJ-.3,tUnJ-.4)*.9:k===1?luMS(T,tUnJ-.3,tBye)*.9:0;
        fond.save(); fond.globalAlpha=z; coussinMA(fond,720+k*210,860,180,C[k],{lueur:l}); fond.restore(); }
      K.nuit(T); return; }
    K.debut('ruisseau'); const R=T>=r, Q=T>=q, {pierre:ici}=ouEst(T);
    for(let i=0;i<6;i++){ let l=0, pale=0;
      if(T<avc) l=luMS(T,tPierres-.3,tSauter)*.5;
      else if(!Q){ if(i===ici&&!SAUTS.some(([t])=>T>t&&T<t+DS)) l=.35; if(i===2&&T<rec) l=Math.max(l,luMS(T,tEscargot-.3)*1); if(i===3&&T>=rec) l=Math.max(l,luMS(T,tPapillon2-.3,tRecule-.3)*1); if(i===1&&T>=rec) l=Math.max(l,luMS(T,tFleur2-.3)*1); }
      else if(!R){ if(i===1) l=luMS(T,tFleurQ-.3,tQuelle)*.8; pale=[2,3,4].includes(i)?luMS(T,tQuelle-.4)*.55:0; }
      else { if(i===1) l=luMS(T,tCompteR-.3,sr[0])*.6; if(i===3) l=luMS(T,tPapillonR-.3)*1; }
      pierre(fond,i,{l,pale}); }
    /* les arcs des sauts du moment */
    for(const [t,a,b] of SAUTS){ if(T<t) continue; const fin=(t<q?(t<rec?rec:q):j)-.2; if(T>fin) continue; arc(dev,a,b,entreE(T,t,t+DS),1-entreE(T,fin-.6,fin)); }
    if(T<acc+4) ceintureMS(fond,1100,700,.7);
    K.nuit(T); }

  miniMS(tDeux1+.4,'J\'avance de <span style="color:#e8590c">deux</span> !',{x:560,w:1320,y:24,fs:96,bas:786,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); const o=ouEst(T), dans=T<j;
      scene.x=X_MS(dans?o.p:225); scene.y=dans?H_MS(o.h):0; scene.ry=.2; dessiner(T); const saute=dans&&o.h>1;
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(saute) g.fier();
      else if(T<avc) T<tRuisseau-.3?g.ouvre():g.montre();
      else if(T<rec) T<tCompte1-.3?g.montre():(T<tEscargot-.3?g.regarde():g.fier());
      else if(T<q) T<tPapillon2-.3?g.regarde():(T<tFleur2-.3?g.reflechit():g.fier());
      else if(T<r) T<tQuelle-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tPapillonR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
