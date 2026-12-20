/* MOYENNE SECTION, SHORT 24 « Les poupées en bois » (ms_longueur_ranger), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §7.
   Cinq poupées en bois rondes, rangées sur l'étagère de la plus petite à la plus grande : ça monte comme un escalier.
   Question : un trou à la troisième place ; sur le buffet, rose à gauche (plus grande que toutes), VERTE au milieu (la taille qui manque),
   bleue à droite (plus petite que toutes) → la verte, qui glisse dans le trou. */
FILMS['longueur-ranger']=function(outils){
  const RH=[140,195,250,305,360], RX=[110,245,410,610,850], RC=['#fab005','#e03131','#2f9e44','#f76707','#7048e8'], ET=585, BUF=1010;   /* relecture 4 : étagère un peu plus haute, la grande poupée rose ne la touche plus */
  const CH=[[195,380,'#e64980'],[540,250,'#2f9e44'],[880,115,'#1c7ed6']];        /* les choix : x, hauteur, couleur */
  const DUR={'00-accroche':11.536,'01-question':10.606,'01b-reponse':10.898,'02-jeu':13.647};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tPoupees0=a0('poupees'), tRange0=a0('range'), tMonte0=a0('monte'), tEsc0=a0('escalier');
  const mq=m('01-question'), tOh=mq('oh'), tTrou=mq('trou'), tQuelle=mq('quelle'), tMontre=mq('montrela');
  const mr=m('01b-reponse'), tVerte=mr('verte'), tGrande=mr('grande'), tAvant=mr('davant'), tPetite=mr('petite'), tApres=mr('dapres');
  const mj=m('02-jeu'), tChaus=mj('chaussures'), tPetiteJ=mj('petite'), tMoy=mj('moyenne'), tGrandeJ=mj('grande'), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1080,BUF); c.fillStyle='rgba(255,169,77,.12)'; for(let x=0;x<1080;x+=120) c.fillRect(x,0,60,BUF);
    /* l'étagère murale */
    c.fillStyle='#b5793f'; c.strokeStyle='#7c4f24'; c.lineWidth=6; c.beginPath(); c.roundRect(20,ET,1040,28,6); c.fill(); c.stroke();
    for(const x of [30,1010]){ /* relecture 4 : équerres aux bouts, loin de la tête de la grande poupée rose */ c.beginPath(); c.moveTo(x,ET+28); c.lineTo(x,ET+90); c.lineTo(x+40,ET+28); c.fill(); c.stroke(); }
    /* le buffet */
    c.fillStyle='#c08552'; c.fillRect(0,BUF,1080,910); c.fillStyle='#a86d3c'; c.fillRect(0,BUF,1080,34); c.strokeStyle='#7c4f24'; c.lineWidth=7; c.beginPath(); c.moveTo(0,BUF); c.lineTo(1080,BUF); c.stroke();
    c.lineWidth=6; for(const x of [40,560]){ c.beginPath(); c.roundRect(x,BUF+80,480,700,14); c.stroke(); c.fillStyle='#7c4f24'; c.beginPath(); c.arc(x+(x<300?440:40),BUF+430,16,0,7); c.fill(); } }

  /* une poupée en bois ronde : (x, yBas) le bas, h sa hauteur */
  function poupee(c,x,yBas,h,coul,{l=0,a=1}={}){ const w=h*.62; c.save(); c.globalAlpha*=a; c.translate(x,yBas);
    if(l>0){ lueurMS(c,0,-h/2,w*.75+30,h*.6+20,l*.8); haloMS(c,cc=>{ cc.ellipse(0,-h*.36,w/2+6,h*.36+6,0,0,7); },l*.9,{ep:14}); }
    c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=Math.max(3,h*.018);
    c.fillStyle=coul; c.beginPath(); c.ellipse(0,-h*.36,w/2,h*.36,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(0,-h*.3,w*.3,h*.22,0,0,7); c.fill();
    c.fillStyle=coul; for(let k=0;k<5;k++){ const t=k*1.2566; c.beginPath(); c.arc(Math.cos(t)*w*.09,-h*.3+Math.sin(t)*w*.09,w*.07,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-h*.3,w*.06,0,7); c.fill();
    c.fillStyle=coul; c.beginPath(); c.arc(0,-h*.76,h*.22,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe3c7'; c.beginPath(); c.arc(0,-h*.745,h*.15,0,7); c.fill(); c.stroke();
    c.fillStyle='#2b2b33'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*h*.05,-h*.76,h*.018+1,0,7); c.fill(); }
    c.fillStyle='rgba(235,110,90,.45)'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*h*.085,-h*.72,h*.025+1,0,7); c.fill(); }
    c.strokeStyle='#c92a2a'; c.lineWidth=Math.max(2,h*.012); c.beginPath(); c.arc(0,-h*.72,h*.035,.3,Math.PI-.3); c.stroke(); c.restore(); }
  /* la place vide : une silhouette en pointillé */
  function trou(c,x,yBas,h,l){ const w=h*.62; c.save(); c.translate(x,yBas); if(l>0) lueurMS(c,0,-h/2,w*.7+20,h*.6,l*.6);
    c.setLineDash([14,10]); c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.ellipse(0,-h*.36,w/2,h*.36,0,0,7); c.stroke(); c.beginPath(); c.arc(0,-h*.76,h*.22,0,7); c.stroke(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tChaus-.6,tChaus+.1); if(z>0){ fond.save(); fond.globalAlpha=z;
      [[170,1.4,'#e03131',tPetiteJ],[470,2,'#2f9e44',tMoy],[850,2.7,'#1c7ed6',tGrandeJ]].forEach(([x,s,co,t])=>{ const l=luMS(T,t-.3,t+1.1)*.9; if(l>0) lueurMS(fond,x,ET-40*s,90*s+40,50*s+30,l); chaussureMA(fond,x,ET-44*s,s,co); }); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ for(let k=0;k<5;k++){ const z=entreE(T,tPoupees0-.5+k*.15,tPoupees0+.2+k*.15); if(z<=0) continue; const l=Math.max(luMS(T,tMonte0-.3+k*.25,tEsc0+1.2+k*.25)*.9,0);
        fond.save(); fond.globalAlpha=z; poupee(fond,RX[k],ET,RH[k],RC[k],{l}); fond.restore(); }
      if(T<tPoupees0-.2) ceintureMS(fond,540,700,.7);
      K.nuit(T); return; }
    /* la question : la rangée avec un trou ; les trois choix sur le buffet */
    const R=T>=r, u=R?douxE(entreE(T,tVerte+.2,tVerte+1.3)):0;
    for(let k=0;k<5;k++){ if(k===2) continue; const l=R?(k===1?luMS(T,tGrande-.3,tGrande+1.6):k===3?luMS(T,tPetite-.3,tPetite+1.6):0)*.9:0; poupee(fond,RX[k],ET,RH[k],RC[k],{l}); }
    if(u<1) trou(fond,RX[2],ET,RH[2],!R?luMS(T,tTrou-.3,tQuelle)*.9:0);
    const zc=entreE(T,tQuelle-.6,tQuelle+.1), pale=!R&&T>=tMontre-.4?luMS(T,tMontre-.4)*.55:0;
    CH.forEach(([x,h,co],i)=>{ if(pale>0) lueurMS(fond,x,BUF-h/2,h*.4+70,h*.6+30,pale);
      if(i===1&&R){ const x1=x+(RX[2]-x)*u, y1=BUF+(ET-BUF)*u-Math.sin(Math.PI*u)*120; poupee(u<1?dev:fond,x1,y1,h,co,{l:luMS(T,tVerte-.3)*.95}); return; }
      if(zc>0) poupee(fond,x,BUF,h,co,{a:zc*(R?.5:1)}); });
    K.nuit(T); }

  miniMSv(tEsc0+.4,'<span style="color:#e8590c">De la plus petite<br>à la plus grande</span>',{y:670,fs:70,x:90,w:900});
  { const mm=window.tiMargoMiniature; window.tiMargoMiniature=()=>{ mm(); for(const d of document.querySelectorAll('div.cv')) if(d.textContent.startsWith('Moyenne section')) d.style.top='880px'; }; }   /* titre et bandeau sous l'étagère : en haut, ils cachaient les têtes des poupées */
  const f=K.film({ titre:'Les poupées en bois', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.y=0; scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tPoupees0-.3?g.ouvre():(T<tMonte0-.3?g.montre():g.fier());
      else if(T<r) T<tOh-.2?g.ouvre():T<tTrou+.6?g.reflechit():T<tQuelle-.3?g.regarde():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tVerte-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
