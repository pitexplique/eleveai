/* MOYENNE SECTION, SHORT 21 « Les cerceaux » (ms_rang_avancer), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §4.
   Six cerceaux (rouge, orange, jaune, vert, bleu, violet) ; Ti Margo saute lui-même : rouge + 2 = jaune.
   Question : « recule de deux » depuis le jaune ; ROUGE à gauche, orange au milieu, bleu à droite → le rouge. 12 s de silence. */
FILMS['rang-avancer']=function(outils){
  /* relecture 6 : les cerceaux un peu plus à droite, le poing gauche de Ti Margo n'est plus au bord */
  const HX=[195,357,519,681,843,1005], HY=1650, LEVE=13, TM=.73,   /* relecture 4 : Ti Margo un peu plus petit (0,75) et pieds rapprochés pendant les cerceaux : ses pieds ne touchent plus les cerceaux voisins ; bras jamais coupé, bas des cerceaux dans la zone sûre */
    COUL=['#e03131','#f76707','#fab005','#2f9e44','#1c7ed6','#7950f2'];
  const DUR={'00-accroche':16.437,'01-question':10.326,'01b-reponse':9.195,'02-jeu':13.665};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tCerceaux=a0('cerceaux'), tRouge0=a0('rouge'), tMaitresse=a0('maitresse'), s0=[a0('un'),a0('un',2)], tJaune0=a0('jaune');
  const mq=m('01-question'), tRecule=mq('recule'), tQuel=mq('quel'), tMontre=mq('montrele');
  const mr=m('01b-reponse'), sr=[mr('un'),mr('un',2)], tRougeR=mr('rouge');
  const mj=m('02-jeu'), tFeuilles=mj('feuilles'), tDeuxJ=mj('deux'), tUnJ=mj('un',2), tBye=mj('bientot');
  const SAUTS=[[s0[0],0,1],[s0[1],1,2],[sr[0],2,1],[sr[1],1,0]], DS=.7;
  function ouEst(T){ let p=HX[0], h=0, ici=0; for(const [t,a,b] of SAUTS){ if(T<t) break; const u=entreE(T,t,t+DS); p=HX[a]+(HX[b]-HX[a])*douxE(u); h=Math.sin(Math.PI*u)*170; ici=u>=1?b:a; } return {p,h,ici}; }

  function decor(c){ const g=c.createLinearGradient(0,0,0,700); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,700); nuageMS(c,800,200,.6);
    c.fillStyle='#ffe8cc'; c.strokeStyle='#c08552'; c.lineWidth=6; c.fillRect(80,380,640,320); c.strokeRect(80,380,640,320);
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(50,386); c.lineTo(400,250); c.lineTo(750,386); c.closePath(); c.fill();
    c.fillStyle='#d0ebff'; c.strokeStyle='#c08552'; for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(120+k*150,440,100,100,10); c.fill(); c.stroke(); }
    c.fillStyle='#8d5524'; c.fillRect(900,420,30,280); c.fillStyle='#40c057'; for(const [a,b,rr] of [[915,370,96],[852,430,66],[978,430,66]]){ c.beginPath(); c.arc(a,b,rr,0,7); c.fill(); }
    const h=c.createLinearGradient(0,700,0,1920); h.addColorStop(0,'#dee2e6'); h.addColorStop(1,'#ced4da'); c.fillStyle=h; c.fillRect(0,700,1080,1220);
    c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=10; c.beginPath(); c.moveTo(0,800); c.lineTo(1080,800); c.stroke(); }
  /* un cerceau posé par terre */
  function lueurC(c,i,{l=0,pale=0}={}){ const x=HX[i]; if(pale>0) lueurMS(c,x,HY,84,50,pale); if(l>0){ lueurMS(c,x,HY,88,52,l*.8); haloMS(c,cc=>cc.ellipse(x,HY,58,28,0,0,7),l*.9,{ep:16}); } }
  function cerceau(c,i){ const x=HX[i];
    c.save(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=20; c.beginPath(); c.ellipse(x,HY,52,26,0,0,7); c.stroke(); c.strokeStyle=COUL[i]; c.lineWidth=15; c.stroke(); c.restore(); }
  /* le devant du cerceau, repeint devant les pieds de Ti Margo */
  function devant(c,i){ const x=HX[i]; c.save(); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=18; c.beginPath(); c.ellipse(x,HY,52,26,0,.15,Math.PI-.15); c.stroke(); c.strokeStyle=COUL[i]; c.lineWidth=13; c.stroke(); c.restore(); }
  function arc(c,a,b,u,al){ if(al<=0) return; const x0=HX[a], x1=HX[b], top=HY-40; c.save(); c.globalAlpha=al; c.setLineDash([16,12]); c.strokeStyle='#fff'; c.lineWidth=8; c.lineCap='round';
    c.beginPath(); const n=24; for(let k=0;k<=n*u;k++){ const v=k/n, x=x0+(x1-x0)*v, y=top-Math.sin(Math.PI*v)*170; k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ /* relecture 4 : un grand tapis bleu, les six feuilles blanches bien visibles dessus */
      { const z=entreE(T,tFeuilles-1,tFeuilles-.4); if(z>0){ fond.save(); fond.globalAlpha=z; fond.fillStyle='#4dabf7'; fond.strokeStyle='#1971c2'; fond.lineWidth=8; fond.beginPath(); fond.roundRect(40,840,1000,200,30); fond.fill(); fond.stroke(); fond.restore(); } }
      for(let k=0;k<6;k++){ const z=entreE(T,tFeuilles-.6+k*.12,tFeuilles+k*.12); if(z<=0) continue; const x=140+k*160, l=k===2?luMS(T,tDeuxJ-.3,tUnJ-.4)*.9:k===1?luMS(T,tUnJ-.3,tBye)*.9:k===0?luMS(T,tFeuilles-.3,tDeuxJ-.4)*.6:0;
        if(l>0){ lueurMS(fond,x,940,90,72,l); haloMS(fond,cc=>cc.roundRect(x-74,886,148,108,10),l,{ep:14}); } fond.save(); fond.globalAlpha=z; fond.fillStyle='#fff'; fond.strokeStyle='#495057'; fond.lineWidth=5; fond.beginPath(); fond.roundRect(x-70,890,140,100,8); fond.fill(); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    const R=T>=r, Q=T>=q, {ici,h}=ouEst(T);
    const LC=[]; for(let i=0;i<6;i++){ let l=0, pale=0;
      if(!Q){ if(i===0) l=luMS(T,tRouge0-.3,tMaitresse)*.9; if(i===2) l=luMS(T,tJaune0-.3)*1; if(T<tRouge0) l=Math.max(l,luMS(T,tCerceaux-.3,tRouge0-.3)*.45); }
      else if(!R){ if(i===2) l=luMS(T,tRecule-.3,tQuel)*.7; pale=[0,1,4].includes(i)?luMS(T,tQuel-.4)*.55:0; }
      else if(i===0) l=luMS(T,tRougeR-.3)*1;
      LC.push({l,pale}); }
    LC.forEach((o,i)=>lueurC(fond,i,o)); LC.forEach((o,i)=>cerceau(fond,i));   /* relecture 4 : les lueurs d'abord, puis les cerceaux */
    if(h<2) devant(dev,ici);
    for(const [t,a,b] of SAUTS){ if(T<t) continue; const fin=(t<q?q:jeu)-.2; arc(dev,a,b,entreE(T,t,t+DS),1-entreE(T,fin-.6,fin)); }
    if(T<tCerceaux+2) ceintureMS(fond,540,900,.7);
    K.nuit(T); }

  miniMSv(tJaune0+.5,'J\'avance de <span style="color:#e8590c">deux</span> !',{y:825,fs:80,x:90,w:900});
  { const mm=window.tiMargoMiniature; window.tiMargoMiniature=()=>{ mm(); for(const d of document.querySelectorAll('div.cv')) if(d.textContent.startsWith('Moyenne section')) d.style.top='1000px'; }; }   /* titre et bandeau dans la cour vide (relecture 4 : en haut, ils couvraient le toit et l'arbre ; en bas, les cerceaux) */
  const f=K.film({ titre:'Les cerceaux', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); const o=ouEst(T), dans=T<jeu; placerV(dans?o.p:540,.15); scene.y=dans?H_V(o.h+LEVE):0; scene.taille=dans?TM:.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(dans&&o.h>1) g.fier();
      else if(T<q) T<tMaitresse-.3?g.ouvre():(T<tJaune0-.3?g.montre():g.fier());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tRougeR-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier();
      if(dans){ P.pg.x=-.21; P.pd.x=.21; } else { P.pg.x=-.33; P.pd.x=.31; } } });   /* pieds rapprochés dans les cerceaux (relecture 4) */
  f.question.rebours=12; return f;
};
