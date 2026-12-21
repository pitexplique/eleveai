/* MOYENNE SECTION 37 « La leçon de musique » (ms_motif_sonore), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot5.md §4.
   Un motif, ça s'entend : Ti Margo tape dans ses mains (clap = une main dessinée), Rita la musicienne tape sur son tambour (boum = un tambour dessiné).
   Clap, clap, boum (× 2). Question : clap, boum, boum ; cartes rouge (main, main, tambour) à gauche, verte (main, tambour, main) au milieu,
   BLEUE (main, tambour, tambour) à droite → la bleue. 12 s de silence. Aucun bruitage ajouté (la voix dit « Clap », « Boum »). */
FILMS['sonore']=function(){
  const SOLR=760, RX=1650, RY=700, RS=.9, CX=1000, CY=[160,420,680], CW=680, CH=230, ROW=k=>650+k*182+(k>=3?40:0), YROW=165;
  const MO=['C','C','B','C','C','B'], CARTES=[['rouge',['C','C','B']],['vert',['C','B','C']],['bleu',['C','B','B']]];
  const K=kitMS({'00-accroche':12.559,'01-sons':12.812,'02-motif':12.782,'03-question':15.754,'03b-reponse':15.28,'04-jeu':18.992},
    {salle:decorSalle,jeu:decorJeu},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,sons,motif]=K.t;
  const m0=K.m('00-accroche'), tRita0=m0('rita',1), tMusi=m0('musicienne'), tMotif0=m0('motif'), tMains0=m0('mains'), tTamb0=m0('tambour');
  const m1=K.m('01-sons'), tClap1=m1('clap'), tMain1=m1('main'), tTamb1=m1('tambour',1), tBoum1=m1('boum'), tTamb1b=m1('tambour',2);
  const m2=K.m('02-motif'), c2=[m2('clap',1),m2('clap',2),m2('boum',1),m2('clap',3),m2('clap',4),m2('boum',2)], tPareil=m2('pareil'), tDeux2=m2('deux'), tTamb2=m2('tambour');
  const mq=K.m('03-question'), cq=[mq('clap',1),mq('boum',1),mq('boum',2),mq('clap',2),mq('boum',3),mq('boum',4)], tQuelle=mq('quelle'), tCarte=mq('carte'), tMontre=mq('montrela');
  const mr=K.m('03b-reponse'), cr=[mr('clap',1),mr('boum',1),mr('boum',2),mr('clap',2),mr('boum',3),mr('boum',4)], tBleue=mr('bleue');
  const mj=K.m('04-jeu'), tMainsJ=mj('mains'), tTable=mj('table'), cj=[mj('clap',1),mj('clap',2),mj('toc',1),mj('clap',3),mj('clap',4),mj('toc',2)], tInv=mj('dinventer'), tBye=mj('bientot');
  /* les instants des « clap » (Ti Margo) et des « boum » (Rita) */
  const CLAPS=[tClap1,c2[0],c2[1],c2[3],c2[4],cq[0],cq[3],cr[0],cr[3]], BOUMS=[tBoum1,c2[2],c2[5],cq[1],cq[2],cq[4],cq[5],cr[1],cr[2],cr[4],cr[5]];

  /* ---------- décors ---------- */
  function mur(c){ c.fillStyle='#f4effc'; c.fillRect(0,0,1920,SOLR); c.fillStyle='rgba(177,151,252,.16)'; for(let x=30;x<1920;x+=170) c.fillRect(x,0,84,SOLR); plancherMS(c,SOLR); }
  function decorSalle(c){ mur(c); fenetreMS(c,70,36,300,250); tapisMS(c,RX,930,240,84,'#ffe8cc','#e8590c'); }  /* relecture 4 : fenêtre plus petite (loin de la tête de Ti Margo), tapis entier */
  /* relecture 6 : dans le jeu, c'est Rita, assise derrière la table, qui tape (plus de mains seules) ; son tambour est rangé sur le tapis */
  function decorJeu(c){ mur(c); fenetreMS(c,70,36,300,250); tapisMS(c,RX+10,960,200,70,'#ffe8cc','#e8590c'); tambour(c,RX+10,700,280); }
  /* la table de la cuisine (peinte par-dessus Rita) */
  function table(c){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=7; for(const x of [760,1300]){ c.beginPath(); c.roundRect(x,740,44,220,8); c.fill(); c.stroke(); }
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(680,700,720,56,12); c.fill(); c.stroke(); c.restore(); }
  /* les deux bras de Rita dans le jeu : ec = l'écart des mains (0 : elles se touchent, clap), bas = les mains sur la table (toc), sal = au revoir de la main */
  const JX=1040, JY=722;
  function brasJeu(c,T,{ec,bas,sal}){ const s=RS; c.save(); c.lineCap='round'; c.lineJoin='round';
    for(const d of [-1,1]){ const w=d>0?sal:0; let hx=JX+d*(24+(86-10*bas)*(ec+(1-ec)*bas)), hy=590+72*bas, a=d*(.12+.3*ec)*(1-bas), pl0=1-1.5*bas, pl=Math.abs(pl0)<.35?(pl0<0?-.35:.35):pl0;   /* sur la table, les mains sont à plat, doigts vers nous */
      hx+=(JX+178-hx)*w; hy+=(430-hy)*w; a+=(.15+Math.sin(T*9)*.25-a)*w;
      const sx=JX+d*88*s, sy=JY-162*s, ex=JX+d*(150+30*w), ey=(sy+hy)/2+(70-26*bas)*(1-w)+20*w;
      for(const [k,e] of [['#4a2fa8',50*s],['#7048e8',42*s]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(ex,ey,hx,hy+26-22*bas); c.stroke(); }
      /* la main : la paume, quatre doigts serrés, le pouce */
      c.save(); c.translate(hx,hy+14); c.rotate(a); c.scale(d,pl); c.fillStyle='#8d5a35'; c.strokeStyle='#4a2c18'; c.lineWidth=4;
      c.beginPath(); c.roundRect(-34,-46,20,44,10); c.fill(); c.stroke();
      for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(-22+k*11.5,-82+Math.abs(k-1.4)*7,13,56,6.5); c.fill(); c.stroke(); }
      c.beginPath(); c.roundRect(-24,-42,50,54,18); c.fill(); c.stroke(); c.restore(); }
    c.restore(); }

  /* ---------- un tambour (djembé) vu de face : (x, yHaut) = le milieu de la peau, w = sa largeur ---------- */
  function tambour(c,x,yH,w,l=0){ const h=w*.92, ry=w*.17; if(l>0) lueurMS(c,x,yH+h*.45,w*.85,h*.8,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='#e03131'; c.strokeStyle='#7a1f1f'; c.lineWidth=Math.max(3,w*.03); c.beginPath(); c.moveTo(x-w/2,yH); c.bezierCurveTo(x-w*.5,yH+h*.5,x-w*.3,yH+h*.6,x-w*.28,yH+h); c.lineTo(x+w*.28,yH+h); c.bezierCurveTo(x+w*.3,yH+h*.6,x+w*.5,yH+h*.5,x+w/2,yH); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#ffe066'; c.lineWidth=Math.max(2,w*.028); c.beginPath(); for(let k=0;k<=8;k++){ const u=k/8, xx=x-w*.42+w*.84*u, yy=yH+(k%2?h*.48:h*.1); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
    c.fillStyle='#ffd43b'; c.strokeStyle='#7a1f1f'; c.lineWidth=Math.max(3,w*.03); c.beginPath(); c.roundRect(x-w*.3,yH+h-w*.08,w*.6,w*.1,w*.04); c.fill(); c.stroke();
    c.fillStyle='#fff4dc'; c.strokeStyle='#8a6a42'; c.beginPath(); c.ellipse(x,yH,w/2,ry,0,0,7); c.fill(); c.stroke(); c.restore(); }
  /* les dessins du motif : C = une main (clap), B = un tambour (boum) ; (x, y) = le centre, sz = la taille */
  function dessin(c,k,x,y,sz,l=0){ if(l>0) lueurMS(c,x,y,sz*.75,sz*.75,l);
    if(k==='C') mainDoigtsMA(c,x,y+sz*.44,sz/205,5,'#f59f00'); else tambour(c,x,y-sz*.36,sz*.7); }
  /* une tuile blanche avec un dessin */
  function tuile(c,k,x,y,sz,{l=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.translate(-x,-y); if(l>0) lueurMS(c,x,y,sz*.8,sz*.8,l);
    c.fillStyle='#fff'; c.strokeStyle=k==='C'?'#f08c00':'#c92a2a'; c.lineWidth=7; c.beginPath(); c.roundRect(x-sz/2,y-sz/2,sz,sz,sz*.18); c.fill(); c.stroke(); dessin(c,k,x,y,sz*.86); c.restore(); }
  /* une carte de choix : trois dessins dans un cadre de couleur */
  function carte(c,i,{lueur=0,pale=0,L=()=>0}={}){ const [co,M]=CARTES[i], [cl,cf]=DE_MS[co], x=CX, y=CY[i], f=cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,30);
    haloMS(c,f,lueur); haloMS(c,f,pale,{pale:true}); c.save(); c.fillStyle='#fff'; c.strokeStyle=cf; c.lineWidth=14; c.beginPath(); f(c); c.fill(); c.stroke();
    c.fillStyle=cl; c.globalAlpha=.25; c.beginPath(); c.roundRect(x-CW/2+10,y-CH/2+10,CW-20,CH-20,22); c.fill(); c.restore();
    M.forEach((k,n)=>dessin(c,k,x+(n-1)*215,y,185,L(n))); }

  /* ---------- Rita, la musicienne, assise derrière son tambour ; ses mains tapent à chaque « boum » ---------- */
  const leve=T=>{ let u=0; for(const t of BOUMS){ const d=t-T; if(d>0&&d<.42) u=Math.max(u,Math.sin(Math.PI*d/.42)); } return u; };
  const vibre=T=>{ let v=0; for(const t of BOUMS){ const d=T-t; if(d>=0&&d<.55) v=Math.max(v,1-d/.55); } return v; };
  /* relecture 4 : dans le jeu, Rita est assise sur un tabouret en bois (posé sur le tapis) */
  function tabouret(c,x,y,s){ c.save(); c.lineJoin='round'; c.fillStyle='#c08552'; c.strokeStyle='#6b4226'; c.lineWidth=6;
    for(const d of [-1,1]){ c.beginPath(); c.moveTo(x+d*s*112,y+s*40); c.lineTo(x+d*s*160,y+s*252); c.lineTo(x+d*s*124,y+s*252); c.lineTo(x+d*s*84,y+s*40); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(x-s*130,y+s*150,s*260,s*20,6); c.fill(); c.stroke();
    c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(x-s*165,y-s*2,s*330,s*46,14); c.fill(); c.stroke(); c.restore(); }
  function rita(c,T,{jeu=false}={}){ const s=RS, x=jeu?JX:RX, y=jeu?JY:RY;
    if(jeu) tabouret(c,x,y,s);
    personneMS(c,x,y,s,{coul:'#7048e8',peau:'#8d5a35',chev:'#2a1c14',coupe:'boucles',assis:true,pantalon:'#343a40'});
    /* un foulard orange dans les cheveux */
    c.save(); c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y-s*392,s*92,s*20,0,Math.PI,0); c.fill(); c.stroke(); c.restore();
    if(jeu) return;
    const yH=y-6*s, w=330*s; tambour(c,x,yH,w,vibre(T)*.7);
    /* les bras posés sur la peau, les mains qui se lèvent puis tapent */
    const up=leve(T)*58*s; c.save(); c.lineCap='round'; for(const d of [-1,1]){ c.strokeStyle='#7048e8'; c.lineWidth=40*s; c.beginPath(); c.moveTo(x+d*92*s,y-150*s); c.quadraticCurveTo(x+d*120*s,y-40*s,x+d*64*s,yH-up-6*s); c.stroke();
      c.fillStyle='#8d5a35'; c.strokeStyle='#6b432a'; c.lineWidth=5; c.beginPath(); c.ellipse(x+d*58*s,yH-up-8*s,34*s,22*s,0,0,7); c.fill(); c.stroke(); }
    /* le son qui part : deux petits arcs de chaque côté */
    const v=vibre(T); if(v>0){ c.globalAlpha=v; c.strokeStyle='#e8590c'; c.lineWidth=7; for(const d of [-1,1]) for(const k of [0,1]){ c.beginPath(); c.arc(x,yH,w*.62+k*34,d<0?Math.PI-.5:-.5,d<0?Math.PI+.5:.5); c.stroke(); } }
    c.restore(); }

  function dessiner(T){
    if(T>=j){ K.debut('jeu'); { const li=luMS(T,tInv-.3,tBye); if(li>0) lueurMS(fond,JX,590,270,190,li*.9); } rita(fond,T,{jeu:true});
      haloMS(fond,c=>c.roundRect(680,700,720,56,12),luMS(T,tTable-.3,tTable+1.2)); table(fond);
      /* les mains de Rita, au-dessus de la table : clap, clap (elles se touchent), toc (elles tapent la table) */
      { let ec=1, bas=0; [tMainsJ,...cj,tTable].forEach((t,k)=>{ const u=douxE(Math.min(1,Math.max(0,1-Math.abs(T-t)/.3)*1.5)); if(k===7||(k>0&&k%3===0)) bas=Math.max(bas,u); else ec=Math.min(ec,1-u); });
        brasJeu(fond,T,{ec,bas,sal:douxE(luMS(T,tBye-.3))}); }
      K.nuit(T); return; }
    K.debut('salle'); rita(fond,T);
    if(T<q){
      if(T<motif){ /* « Je dessine une main », « je dessine un tambour » : deux grandes tuiles */
        const z1=zoom(T,tMain1-.3,.4), z2=zoom(T,tTamb1b-.3,.4);
        tuile(fond,'C',860,240,250,{z:z1,l:lueurMA(T,tMain1-.2,tMain1+1.4)}); tuile(fond,'B',1240,240,250,{z:z2,l:lueurMA(T,tTamb1b-.2,tTamb1b+1.4)}); }
      else { /* le motif : chaque dessin arrive à son bruit ; « deux mains, un tambour » */
        MO.forEach((k,n)=>{ const t=c2[n], l=Math.max(lueurMA(T,t-.1,t+.7),k==='C'?luMS(T,tDeux2-.3,tTamb2-.4)*.8:luMS(T,tTamb2-.3,tTamb2+1.6)*.8);
          tuile(fond,k,ROW(n),YROW,160,{z:zoom(T,t-.15,.4),l}); });
        if(T>=tPareil-.3){ fond.save(); fond.globalAlpha=luMS(T,tPareil-.3); fond.strokeStyle='#5f3dc4'; fond.lineWidth=8; fond.setLineDash([20,14]); for(const a of [0,3]){ fond.beginPath(); fond.roundRect(ROW(a)-100,YROW-100,ROW(a+2)-ROW(a)+200,200,30); fond.stroke(); } fond.restore(); } }
      if(T<acc+7) ceintureMS(fond,1050,250,1.1);
      K.nuit(T); return; }
    /* la question, puis la réponse : les trois cartes ; dans la réponse, chaque dessin de la bleue brille à son bruit */
    const R=T>=r;
    CARTES.forEach((_,i)=>{ const pa=!R?luMS(T,tCarte-.4)*.7:0, lu=R&&i===2?luMS(T,tBleue-.3):0;
      carte(fond,i,{pale:pa,lueur:lu,L:R&&i===2?(n=>Math.max(lueurMA(T,cr[n]-.1,cr[n]+1.1),lueurMA(T,cr[n+3]-.1,cr[n+3]+.6))):(()=>0)}); });
    K.nuit(T); }

  /* Ti Margo tape dans ses mains : elles se touchent à chaque « clap » */
  const POING=GESTES.poing, MAIN_PLATE={d:[.05,.03,.03,.05],pz:-1.0,px:0,ppos:[-.13,-.01,.03]};   /* la main gauche est un poing dans le cadre commun : ouverte le temps d'un clap */
  function claque(P,T){ let u=1; for(const t of CLAPS) u=Math.min(u,Math.abs(T-t)/.26); u=Math.min(1,u);
    /* relecture 8 : devant la poitrine, sous le menton (les doigts ne traversent plus la bouche), les deux mains ouvertes */
    const x=.13+.46*u; GESTES.poing=MAIN_PLATE; P.gesteD='ouverte'; P.md.set(x,1.98,.9); P.mg.set(-x,1.98,.9); P.cd.set(.74,1.6,.36); P.cg.set(-.74,1.6,.36); P.tetY=.18; P.regY=.2; P.jaw=.25; }
  const pres=(T,L)=>L.some(t=>T>t-.75&&T<t+.45);

  miniMS(c2[5]+.8,'Clap, clap, <span style="color:#c92a2a">boum</span> !',{x:590,w:840,y:520,fs:96,bas:22,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); GESTES.poing=POING; scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<sons) T<tRita0-.3?g.ouvre():T<tMotif0-.3?g.regarde():g.ouvre();
      else if(T<motif){ if(pres(T,[tClap1])) claque(P,T); else T<tClap1?g.ouvre():T<tTamb1-.3?g.montre():T<tTamb1b-.3?g.regarde():g.montre(); }
      else if(T<q){ if(pres(T,CLAPS)) claque(P,T); else T<c2[0]?g.ouvre():T<tPareil-.3?g.regarde():g.fier(); }
      else if(T<r){ if(pres(T,CLAPS)) claque(P,T); else T<cq[0]?g.ouvre():T<tQuelle-.3?g.regarde():T<K.finQ?g.montre():g.ecoute(); }
      else if(T<j){ if(pres(T,CLAPS)) claque(P,T); else T<tBleue-.3?g.regarde():g.fier(); }
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.5; } } });
  f.question.rebours=12; return f;
};
