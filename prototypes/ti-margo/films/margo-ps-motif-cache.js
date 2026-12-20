/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 23 : « Le chat de la fleuriste » (micro ps_motif_cache), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§22, numéro 23 à la suite du lot 2). Je dis les couleurs tout haut, et je devine celle qui est cachée.
   Six gros pots sur la grande marche : rose, orange, rose, orange, rose, orange. Le chat roux s'assoit devant le quatrième.
   Question : quelle fleur est cachée ? → l'ORANGE, à gauche ; la rose, à droite. 12 s de silence.
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['motif-cache']=function(outils){
  const DUR={'00-accroche':11.742,'01-question':13.799,'01b-reponse':14.265,'02-jeu':16.404};
  const XP=[110,282,454,626,798,970], YM=650;         /* les six pots ; le dessus de la grande marche */
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tFleur0=m0('fleuriste'), tRang=m0('rangees'), tA=[m0('rose',1),m0('orange',1),m0('rose',2),m0('orange',2)];
  const mq=m('01-question'), tChat=mq('chat'), tCacheQ=mq('cache'), tQ=[mq('rose',1),mq('orange',1),mq('rose',2)], tQuelle=mq('quelle');
  const mr=m('01b-reponse'), tPr=[mr('rose',1),mr('orange',1),mr('rose',2),mr('orange',2),mr('rose',3),mr('orange',3)], tOr=mr('orange',4), tCoucou=mr('coucou');
  const mj=m('02-jeu'), tJ=[mj('coussin',1),mj('chaussure',1),mj('coussin',2),mj('chaussure',2)], tCacheJ=mj('cache'), tDevine=mj('devine'), tBye=mj('bientot');

  const CO={rose:['#f783ac','#c2255c','#fcc2d7'],orange:['#ffa94d','#d9480f','#ffd8a8']};

  function decor(c){ /* le mur rose pâle de la boutique, des seaux de fleurs tout en haut */
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1080,1010); c.fillStyle='rgba(247,131,172,.12)'; for(let x=0;x<1080;x+=80) c.fillRect(x,0,36,1010);
    c.fillStyle='#a0703f'; c.fillRect(0,250,1080,16);
    for(let k=0;k<7;k++){ const x=80+k*155; c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(x-40,250); c.lineTo(x+40,250); c.lineTo(x+32,190); c.lineTo(x-32,190); c.closePath(); c.fill();
      for(const [dx,co] of [[-22,'#ffe066'],[0,'#b197fc'],[22,'#ff8787']]){ c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.moveTo(x+dx*.5,190); c.lineTo(x+dx,140); c.stroke(); c.fillStyle=co; c.beginPath(); c.arc(x+dx,136,16,0,7); c.fill(); } }
    /* la grande marche de bois */
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.rect(-10,YM,1100,70); c.fill(); c.stroke(); c.fillStyle='#b87a3f'; c.fillRect(-10,YM+70,1100,24);
    /* le carrelage */
    const g=c.createLinearGradient(0,1010,0,1920); g.addColorStop(0,'#e9ecef'); g.addColorStop(1,'#ced4da'); c.fillStyle=g; c.fillRect(0,1010,1080,910);
    c.strokeStyle='rgba(134,142,150,.3)'; c.lineWidth=4; for(let y=1090;y<1920;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } for(let x=0;x<1080;x+=135){ c.beginPath(); c.moveTo(x,1010); c.lineTo(x,1920); c.stroke(); }
    c.fillStyle='#adb5bd'; c.fillRect(0,1002,1080,12); }

  /* un pot de terre et sa grosse fleur : milieu x, bas du pot yb */
  function pot(c,x,yb,co,l=0){ const [cl,cf,cc]=CO[co]; lueurPS(c,x,yb-210,110,110,l); c.save(); c.lineJoin='round';
    c.strokeStyle='#2b8a3e'; c.lineWidth=10; c.beginPath(); c.moveTo(x,yb-110); c.lineTo(x,yb-200); c.stroke();
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x+26,yb-150,26,12,-.5,0,7); c.fill(); c.beginPath(); c.ellipse(x-26,yb-140,26,12,.5,0,7); c.fill();
    c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=5; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.ellipse(x+40*Math.cos(a),yb-230+40*Math.sin(a),34,26,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle=cc; c.beginPath(); c.arc(x,yb-230,30,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.arc(x,yb-230,17,0,7); c.fill();
    c.fillStyle='#e8590c'; c.strokeStyle='#a0410d'; c.lineWidth=6; c.beginPath(); c.moveTo(x-62,yb-116); c.lineTo(x+62,yb-116); c.lineTo(x+48,yb); c.lineTo(x-48,yb); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-68,yb-126,136,26,6); c.fill(); c.stroke(); c.restore(); }
  /* le gros chat roux assis, vu de face : milieu x, bas yb */
  function chat(c,x,yb,l=0,s=1){ lueurPS(c,x,yb-170*s,130*s,170*s,l); c.save(); c.translate(x,yb); c.scale(s,s); c.lineJoin='round'; c.lineWidth=6; c.strokeStyle='#a0410d';
    c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(50,-8); c.quadraticCurveTo(100,-15,92,-100); c.lineWidth=22; c.strokeStyle='#ff922b'; c.stroke(); c.lineWidth=6; c.strokeStyle='#a0410d';
    c.beginPath(); c.ellipse(0,-105,95,112,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(0,-80,52,72,0,0,7); c.fill();
    c.fillStyle='#ff922b'; for(const dx of [-40,40]){ c.beginPath(); c.ellipse(dx,-8,30,18,0,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(0,-260,82,0,7); c.fill(); c.stroke();
    for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*70,-300); c.lineTo(sx*62,-362); c.lineTo(sx*22,-330); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.moveTo(sx*58,-310); c.lineTo(sx*56,-344); c.lineTo(sx*34,-328); c.closePath(); c.fill(); c.fillStyle='#ff922b'; }
    c.strokeStyle='rgba(160,65,13,.6)'; c.lineWidth=7; for(const [a,b] of [[-30,-325],[0,-332],[30,-325]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a,b+26); c.stroke(); }
    c.fillStyle='#2b8a3e'; for(const dx of [-30,30]){ c.beginPath(); c.ellipse(dx,-268,14,18,0,0,7); c.fill(); } c.fillStyle='#000'; for(const dx of [-30,30]){ c.beginPath(); c.ellipse(dx,-268,5,13,0,0,7); c.fill(); }
    c.fillStyle='#f06595'; c.beginPath(); c.moveTo(-10,-240); c.lineTo(10,-240); c.lineTo(0,-228); c.closePath(); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=3; for(const sx of [-1,1]) for(const dy of [-6,6]){ c.beginPath(); c.moveTo(sx*24,-232+dy*.4); c.lineTo(sx*80,-238+dy*2); c.stroke(); }
    c.strokeStyle='#a0410d'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-228); c.quadraticCurveTo(-12,-214,-22,-220); c.moveTo(0,-228); c.quadraticCurveTo(12,-214,22,-220); c.stroke(); c.restore(); }
  /* un pot par terre, à .8 : sa fleur reste sous la marche */
  function potBas(x,co,l=0){ fond.save(); fond.translate(x,1004); fond.scale(.8,.8); pot(fond,0,0,co,l); fond.restore(); }
  /* le saut du chat, d'un point à l'autre */
  function chatVole(c,[x0,y0],[x1,y1],u,l,s0=.9,s1=.9){ const v=douxE(u); chat(c,x0+(x1-x0)*v,y0+(y1-y0)*v-200*Math.sin(Math.PI*v),l,s0+(s1-s0)*v); }
  function couverture(c,x,y,u){ if(u<=0) return; const v=douxE(u); c.save(); c.translate(x,y-260*(1-v)); c.scale(.85,1); c.globalAlpha=Math.min(1,u*2); c.fillStyle='#748ffc';  /* .85 : loin du coussin voisin */ c.strokeStyle='#364fc7'; c.lineWidth=7;
    c.beginPath(); c.moveTo(-135,-120); c.quadraticCurveTo(0,-170,135,-120); c.lineTo(150,90); c.quadraticCurveTo(0,80,-150,90);  /* bas à 90 : ne dépasse pas sous la marche */ c.closePath(); c.fill(); c.stroke(); c.save(); c.clip();
    c.fillStyle='rgba(255,255,255,.35)'; for(let k=-150;k<160;k+=70){ c.beginPath(); c.arc(k,-20,16,0,7); c.fill(); c.beginPath(); c.arc(k+35,60,16,0,7); c.fill(); } c.restore(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const xs=[140,380,620,860], Y=640;
      xs.forEach((x,i)=>{ const z=entreE(T,tJ[i]-.6,tJ[i]); if(z<=0) return; fond.save(); fond.globalAlpha=z;
        if(i%2) chaussureMA(fond,x,Y+20,1.35,'#ff8787'); else coussinMA(fond,x,Y,190,'#ffd43b',{lueur:0}); fond.restore(); });
      couverture(fond,xs[3],Y,entreE(T,tCacheJ-.8,tCacheJ)); }
    else { const cols=['rose','orange','rose','orange','rose','orange'], enQ=T>=q, enR=T>=r;
      cols.forEach((co,i)=>{ let l=0;
        if(!enQ) l=i<4?luPS(T,tA[i]-.2,tA[i]+.6):0;
        else if(!enR) l=i<3?luPS(T,tQ[i]-.2,tQ[i]+.6):0;
        else l=Math.max(i!==3?luPS(T,tPr[i]-.15,tPr[i]+.5)*.95:0,i===3?luPS(T,tCoucou-.2):0);
        if(i===3&&enQ&&T<(enR?tCoucou-.5:Infinity)&&T>=tCacheQ+.5) return; /* caché derrière le chat : rien ne dépasse */
        pot(fond,XP[i],YM,co,l); });
      if(!enQ){ if(T<acc+3.5) ceinturePS(fond,540,860,.8); }
      else { /* le chat saute sur la marche, devant le 4e pot ; à la fin, il redescend au milieu, par terre */
        const POS=[XP[3],YM+4], BAS=[540,1004], ARR=[1180,1004];
        const lc=enR?luPS(T,tPr[3]-.15,tPr[3]+.5)*.95:0;
        if(!enR){ const u=entreE(T,tChat-.3,tCacheQ+.5); if(u<1) chatVole(fond,ARR,POS,u,0); else chat(fond,POS[0],POS[1],0,.9); }
        else { const u=entreE(T,tCoucou-.5,tCoucou+.4); if(u<=0) chat(fond,POS[0],POS[1],lc,.9); else if(u<1) chatVole(fond,POS,BAS,u,0,.9,.65); else chat(fond,BAS[0],BAS[1],0,.65); }  /* .65 en bas : les oreilles restent sous la marche */
        /* les deux fleurs à choisir, par terre : orange à gauche, rose à droite */
        const zc=enR?1:entreE(T,tCacheQ+.6,tCacheQ+1.2); if(zc>0){ fond.save(); fond.globalAlpha=zc; potBas(230,'orange',enR?luPS(T,tOr-.3):0); potBas(850,'rose'); fond.restore(); } } }
    K.nuit(T); }

  miniPSv(tCacheQ+.55,'Rose, orange…<br>Quelle fleur est <span style="color:#d9480f">cachée</span> ?',{y:755,fs:56,x:60,w:960});  /* plus bas : loin de la planche */
  const f=K.film({ titre:'Le chat de la fleuriste', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tRang-.4&&T<tA[0]-.3?g.ouvre():(T>=tA[0]-.3?g.montre():g.regarde());
      else if(T<r) T<K.fin('01-question')?(T<tQuelle?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tOr-.3?g.fier():g.montre();
      else if(T<tBye-.2) (T>=tCacheJ-.4&&T<tDevine+.6)?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
