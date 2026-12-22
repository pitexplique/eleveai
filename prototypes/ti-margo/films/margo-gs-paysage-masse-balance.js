/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 45 : « La balance de la chocolatière » (notion « Les grandeurs », micro gs_masse_balance), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 45. Voix : manim/voix/margo-gs-masse-balance-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans la chocolaterie de Coline (toque, veste blanche, tablier), derrière son comptoir.
   La balance à DEUX plateaux : le fléau tourne autour de son axe, les plateaux pendent à leurs fils et restent horizontaux ;
   le côté le plus lourd DESCEND ; à vide, ou avec deux objets aussi lourds, le fléau est horizontal (l'aiguille au milieu du cadran).
   Les objets sont posés DANS les plateaux (le bord du plateau passe devant) : ils montent et descendent avec eux.
   « Je pose » : les mains vertes de Ti Margo (bras qui entrent par le haut) tiennent l'objet jusqu'au fond du plateau, puis le lâchent.
   Q1 : deux œufs de même taille, le rouge en haut, le bleu en bas → C (l'œuf bleu). Coline les ouvre : le bleu est plein, le rouge est vide.
   Q2 : un gros sac de guimauves et un petit lapin en chocolat, TENUS par les mains dans les plateaux (la balance reste droite tant qu'on les tient) ;
        A balance jaune (descend côté guimauves), B verte (descend côté lapin), C rose (droite) → B. À la réponse, les mains lâchent : le côté du lapin descend, le gros sac MONTE.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucun gramme.
   ============================================================ */
FILMS['masse-balance']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.965,'01-penche':12.165,'02-mains':9.32,'03-question':18.025,'03b-reponse':16.66,'04-question':24.365,'04b-reponse':13.79,'05-appris':8.77,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-penche':1.4,'02-mains':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tCol=m0('Coline'), tCol2=m0('Coline',2), tOeu=m0('œufs'), tLap=m0('lapins'), tBal0=m0('balance'), tPla=m0('plateaux'), tAuj=m0("Aujourd'hui"), tLou0=m0('lourd');
  const m1=m('01-penche'), tPose1=m1('pose'), tOeuf1=m1('œuf'), tCer1=m1('cerise'), tDesc1=m1('descend'), tLou1=m1('lourd'), tCer2=m1('cerise',2), tMon1=m1('monte'), tLeg1=m1('légère');
  const m2=m('02-mains'), tBras2=m2('bras'), tLou2=m2('lourd'), tDesc2=m2('descend'), tLeg2=m2('léger'), tMon2=m2('monte');
  const mq=m('03-question'), tTai=mq('taille'), tBalQ=mq('balance'), cq1=['rouge','pareils','bleu'].map(w=>mq(w));
  const mr=m('03b-reponse'), tDescR=mr('descend'), tBleuR=mr('bleu'), tLouR=mr('lourd'), tColR=mr('Coline'), tOuv=mr('ouvre'), tBleu2=mr('bleu',2), tPle=mr('plein'), tRou2=mr('rouge'), tVide=mr('vide'), tSils=mr("S'ils"), tBalR=mr('balance',2), tDroite=mr('droite');
  const mq2=m('04-question'), tVoici=mq2('Voici'), tSac=mq2('sac'), tLeg=mq2('léger'), tEt=mq2('Et'), tLapQ=mq2('lapin'), tLouQ=mq2('lourd'), tPoseQ=mq2('pose'), tQue=mq2('Que'), cq2=['jaune','verte','rose'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tDescS=ms('descend'), tLapS=ms('lapin'), tLouS=ms('lourd'), tGui=ms('guimauves'), tPlace=ms('place'), tLegS=ms('légères'), tGros=ms('Gros',2);
  const mA=m('05-appris'), tBalA=mA('balance'), tDescA=mA('descend'), tLouA=mA('lourd'), tAtt=mA('attention'), tGrosA=mA('gros'), tLouA2=mA('lourd',2);
  const finTitre=tCol-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const R1F=tColR-.45;   /* la carte de la question 1 s'en va : Coline arrive avec les deux œufs */

  /* ---------- les outils de dessin (suffixe CB) ---------- */
  const forme=(c,f,s,w,fn)=>{ c.beginPath(); fn(c); if(f){ c.fillStyle=f; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  /* une lueur dorée derrière un objet */
  function lueurCB(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(x,y,0,x,y,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.translate(-x,-y); c.fill(); c.restore(); }

  /* ---------- les objets : (0, 0) = le milieu du dessous ---------- */
  const oeufCh=c=>{ c.moveTo(0,-190); c.bezierCurveTo(50,-190,76,-112,76,-70); c.bezierCurveTo(76,-24,42,0,0,0); c.bezierCurveTo(-42,0,-76,-24,-76,-70); c.bezierCurveTo(-76,-112,-50,-190,0,-190); c.closePath(); };
  const OEUFS={rouge:['#f03e3e','#8f1111','#ffc9c9'],bleu:['#3b8ef0','#0b4a8f','#d0ebff'],choco:['#7a4520','#3d1f0a','#ff8fc0']};
  /* un œuf de Pâques dans son papier brillant ; morceau : 'tout', 'bas' (sous la coupe) ou 'haut' */
  function oeuf(c,x,y,s,coul,{lum=0,morceau='tout'}={}){ const [k,b,cl]=OEUFS[coul], YC0=-96; lueurCB(c,x,y-95*s,130*s,150*s,lum); c.save(); c.translate(x,y); c.scale(s*(1+.05*lum),s*(1+.05*lum)); c.lineJoin='round';
    if(morceau!=='tout'){ c.beginPath(); if(morceau==='bas') c.rect(-90,YC0,180,110); else c.rect(-90,-200,180,104); c.clip(); }
    forme(c,k,null,0,oeufCh); c.save(); c.beginPath(); oeufCh(c); c.clip();
    if(coul==='choco'){ forme(c,cl,null,0,boite(-90,-112,180,34,0)); for(const u of [-50,-16,18,52]) forme(c,'#ffd43b','#a86f00',2,ell(u,-95,7)); }
    else { c.fillStyle=cl; c.beginPath(); c.moveTo(-90,-88); for(let i=0;i<=12;i++) c.lineTo(-90+i*15,i%2?-108:-88); c.lineTo(90,-74); for(let i=12;i>=0;i--) c.lineTo(-90+i*15,i%2?-94:-74); c.closePath(); c.fill(); for(const [u,v] of [[-36,-150],[30,-140],[-44,-40],[40,-34],[0,-24]]) forme(c,cl,null,0,ell(u,v,9)); }
    const g=c.createRadialGradient(-28,-130,4,-20,-110,90); g.addColorStop(0,'rgba(255,255,255,.65)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.fillRect(-90,-200,180,200); c.restore();
    forme(c,null,b,6,oeufCh); c.restore(); }
  /* l'œuf ouvert : le bas, posé, et sa coupe vue d'en haut ; plein = du chocolat et des bonbons jusqu'en haut, vide = un creux sombre */
  function oeufOuvert(c,x,y,s,coul,plein,{lum=0}={}){ oeuf(c,x,y,s,coul,{lum,morceau:'bas'}); c.save(); c.translate(x,y); c.scale(s*(1+.05*lum),s*(1+.05*lum)); const yc=-96;
    forme(c,'#7a4520','#3d1f0a',4,ell(0,yc,75,15));
    if(plein){ forme(c,'#5c2c0c',null,0,ell(0,yc,66,11)); [[-44,-104,'#a0522d'],[-14,-108,'#fff4e6'],[18,-106,'#7a4520'],[46,-103,'#ffd43b'],[-28,-124,'#f8f0e3'],[4,-128,'#8b4513'],[32,-122,'#e8c07a'],[-10,-146,'#6b3a1a'],[18,-144,'#fff4e6']].forEach(([u,v,k])=>{ forme(c,k,'#3d1f0a',3.5,ell(u,v,17,15)); forme(c,'rgba(255,255,255,.4)',null,0,ell(u-5,v-5,5,4)); }); }
    else { const g=c.createRadialGradient(0,yc+4,2,0,yc,64); g.addColorStop(0,'#120804'); g.addColorStop(1,'#3d1f0a'); forme(c,g,null,0,ell(0,yc,64,10)); }
    c.restore(); }
  /* le haut de l'œuf, tenu par la main : (x, y) = le haut */
  function chapeauOeuf(c,x,y,s,coul,a=0){ c.save(); c.translate(x,y); c.rotate(a); oeuf(c,0,190*s,s,coul,{morceau:'haut'}); c.save(); c.translate(0,190*s); c.scale(s,s); forme(c,'#5c2c0c','#3d1f0a',4,ell(0,-96,75,14)); c.restore(); c.restore(); }
  const CERISE=[0,-100];   /* la queue, là où on la tient */
  function cerise(c,x,y,s,{lum=0,pend=0}={}){ c.save(); if(pend){ c.translate(x,y-100*s); c.rotate(pend); c.translate(-x,-(y-100*s)); } lueurCB(c,x,y-34*s,70*s,70*s,lum); c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
    for(const [k,w] of [['#2b5a12',10],['#5c940d',5]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(0,-56); c.quadraticCurveTo(-4,-84,0,-100); c.stroke(); }
    forme(c,'#51cf66','#2b8a3e',3.5,d=>{ d.moveTo(-1,-92); d.quadraticCurveTo(22,-112,44,-96); d.quadraticCurveTo(22,-80,-1,-92); d.closePath(); });
    forme(c,'#e03131','#7a0f0f',5,ell(0,-31,32,30)); forme(c,'rgba(255,255,255,.6)',null,0,ell(-11,-42,8,6,-.5)); c.restore(); c.restore(); }
  const SAC=[0,-232];
  function sacGuimauves(c,x,y,s,{lum=0}={}){ lueurCB(c,x,y-120*s,190*s,175*s,lum); c.save(); c.translate(x,y); c.scale(s*(1+.04*lum),s*(1+.04*lum)); c.lineJoin='round';
    const corps=d=>{ d.moveTo(-30,-206); d.bezierCurveTo(-90,-196,-128,-160,-126,-96); d.lineTo(-122,-20); d.quadraticCurveTo(-120,0,-96,0); d.lineTo(96,0); d.quadraticCurveTo(120,0,122,-20); d.lineTo(126,-96); d.bezierCurveTo(128,-160,90,-196,30,-206); d.closePath(); };
    forme(c,'rgba(240,248,255,.55)',null,0,corps); c.save(); c.beginPath(); corps(c); c.clip();
    const K=['#ffc9de','#ffffff','#fff3bf','#d3f9d8','#ffd8a8','#e5dbff'];   /* les guimauves : de gros cylindres doux */
    for(let j=0;j<5;j++) for(let i=0;i<6;i++){ const u=-112+i*44+(j%2)*22, v=-30-j*40; forme(c,K[(i+j*2)%6],'#c48aa0',3.5,boite(u-22,v-20,44,38,15)); forme(c,'rgba(255,255,255,.55)',null,0,boite(u-14,v-15,16,9,4)); }
    c.fillStyle='rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(-104,-150); c.quadraticCurveTo(-118,-80,-104,-20); c.lineTo(-88,-22); c.quadraticCurveTo(-100,-80,-86,-150); c.closePath(); c.fill(); c.restore();
    forme(c,null,'#7c8a99',5,corps); c.strokeStyle='rgba(124,138,153,.7)'; c.lineWidth=3; for(const u of [-16,0,16]){ c.beginPath(); c.moveTo(u*.6,-210); c.lineTo(u*1.6,-186); c.stroke(); }
    /* le haut froncé, le nœud rose */ forme(c,'rgba(240,248,255,.8)','#7c8a99',4,d=>{ d.moveTo(-22,-206); d.lineTo(-30,-246); d.quadraticCurveTo(0,-256,30,-246); d.lineTo(22,-206); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#f06595','#a61e4d',4,d=>{ d.moveTo(0,-214); d.bezierCurveTo(g*20,-248,g*58,-236,g*48,-212); d.bezierCurveTo(g*40,-196,g*16,-204,0,-214); d.closePath(); }); forme(c,'#f06595','#a61e4d',4,d=>{ d.moveTo(g*4,-210); d.lineTo(g*22,-176); d.lineTo(g*32,-184); d.lineTo(g*12,-212); d.closePath(); }); }
    forme(c,'#f06595','#a61e4d',4,ell(0,-212,11,10)); c.restore(); }
  const LAPIN=[0,-206];
  function lapin(c,x,y,s,{lum=0}={}){ lueurCB(c,x,y-90*s,110*s,140*s,lum); c.save(); c.translate(x,y); c.scale(s*(1+.05*lum),s*(1+.05*lum)); c.lineJoin='round'; const k='#7b4321', b='#3d1f0a', cl='#a0673a';
    for(const g of [-1,1]){ c.save(); c.translate(g*15,-146); c.rotate(g*.16); forme(c,k,b,5,ell(0,-30,13,36)); forme(c,cl,null,0,ell(0,-28,6,25)); c.restore(); }
    forme(c,k,b,5,ell(0,-52,54,52)); forme(c,cl,null,0,ell(0,-44,28,32)); for(const g of [-1,1]) forme(c,k,b,4,ell(g*40,-8,22,11));
    forme(c,k,b,5,ell(0,-116,38,34)); for(const g of [-1,1]){ forme(c,'#2b1206',null,0,ell(g*14,-122,5.5,6.5)); forme(c,'#fff',null,0,ell(g*14+2,-124,2,2)); forme(c,'rgba(255,140,140,.35)',null,0,ell(g*24,-106,7,5)); }
    forme(c,'#ff8fab','#8f1d52',2,ell(0,-108,6,4.5)); c.strokeStyle=b; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-104); c.lineTo(0,-98); c.moveTo(-8,-96); c.quadraticCurveTo(0,-92,8,-96); c.stroke();
    /* le nœud rouge au cou */ for(const g of [-1,1]) forme(c,'#e03131','#7a0f0f',3,d=>{ d.moveTo(0,-84); d.lineTo(g*22,-96); d.lineTo(g*22,-72); d.closePath(); }); forme(c,'#e03131','#7a0f0f',3,ell(0,-84,7));
    forme(c,'rgba(255,255,255,.28)',null,0,ell(-20,-128,9,6,-.5)); forme(c,'rgba(255,255,255,.22)',null,0,ell(-28,-64,8,18,.2)); c.restore(); }

  /* ---------- la balance ----------
     cx = le milieu ; a > 0 : le côté droit descend. G, D = ce qui est posé dans le plateau de gauche, de droite : (c, x, y) = le fond du plateau.
     lumP = les plateaux allumés ; lumF = toute la balance ; niv = le cadran allumé (« droite »). s = l'échelle (cadre (cx, YC)). */
  const YC=860, PY=270, LB=300, HB=350, WB=130, AMAX=.2, MET={acier:['#dde3e8','#56616c','#f8f9fa'],jaune:['#ffd43b','#a86f00','#fff3bf'],vert:['#51cf66','#1b6e2d','#d3f9d8'],rose:['#ff8fc0','#a61e5a','#ffe3ef']};
  const crochet=(cx,a,d)=>[cx+d*LB*Math.cos(a),PY+d*LB*Math.sin(a)];
  const fondPl=(cx,a,d)=>{ const [x,y]=crochet(cx,a,d); return [x,y+HB+20]; };
  function balanceCB(c,{cx,a=0,coul='acier',G=null,D=null,lumP=[0,0],lumF=0,niv=0,s=1,yb=YC}){ const [f,b,cl]=MET[coul]; c.save(); c.translate(cx,yb); c.scale(s,s); c.translate(-cx,-yb); c.lineJoin='round'; c.lineCap='round';
    const pied=d=>{ d.moveTo(cx-130,yb); d.lineTo(cx-78,yb-50); d.lineTo(cx+78,yb-50); d.lineTo(cx+130,yb); d.closePath(); }, colonne=boite(cx-17,PY,34,yb-50-PY,8);
    const fleau=d=>{ d.save(); d.translate(cx,PY); d.rotate(a); d.roundRect(-LB-16,-14,2*LB+32,28,13); d.restore(); };
    if(lumF>.01){ c.save(); c.globalAlpha=Math.min(1,lumF); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=30; for(const p of [pied,colonne,fleau]){ c.beginPath(); p(c); c.stroke(); } c.restore(); }
    /* le cadran : un éventail fixe, son repère du milieu */
    forme(c,'rgba(255,255,255,.9)',b,5,d=>{ d.moveTo(cx,PY); d.arc(cx,PY,100,-PI/2-.62,-PI/2+.62); d.closePath(); });
    c.strokeStyle=niv>.01?`rgba(47,154,58,${.4+.6*niv})`:b; c.lineWidth=niv>.01?10:6; c.beginPath(); c.moveTo(cx,PY-62); c.lineTo(cx,PY-100); c.stroke();
    forme(c,f,b,6,pied); forme(c,f,b,6,colonne); forme(c,'rgba(255,255,255,.45)',null,0,boite(cx-9,PY+30,7,yb-90-PY,3));
    /* les plateaux, pendus à leurs fils, toujours horizontaux */
    for(const d of [-1,1]){ const [hx,hy]=crochet(cx,a,d), ry=hy+HB, l=lumP[d<0?0:1], obj=d<0?G:D;
      c.strokeStyle=b; c.lineWidth=4; for(const e of [-1,1]){ c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+e*(WB-6),ry); c.stroke(); }
      forme(c,b,null,0,ell(hx,ry,WB,18)); forme(c,'rgba(255,255,255,.18)',null,0,ell(hx,ry+3,WB-14,12));
      if(obj) obj(c,hx,ry+20);
      const bol=dd=>{ dd.moveTo(hx+WB,ry); dd.ellipse(hx,ry,WB,18,0,0,PI); dd.quadraticCurveTo(hx-WB*.92,ry+50,hx,ry+50); dd.quadraticCurveTo(hx+WB*.92,ry+50,hx+WB,ry); dd.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); bol(c); c.stroke(); c.restore(); }
      const g=c.createLinearGradient(hx-WB,0,hx+WB,0); g.addColorStop(0,b); g.addColorStop(.3,f); g.addColorStop(.55,cl); g.addColorStop(1,f); forme(c,g,b,5,bol); }
    /* le fléau, l'aiguille, l'axe */
    c.save(); c.translate(cx,PY); c.rotate(a); forme(c,f,b,6,boite(-LB-16,-14,2*LB+32,28,13)); forme(c,'rgba(255,255,255,.5)',null,0,boite(-LB,-8,2*LB,6,3));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-9,-8); d.lineTo(0,-96); d.lineTo(9,-8); d.closePath(); }); for(const d of [-1,1]) forme(c,cl,b,5,ell(d*LB,0,13)); c.restore();
    forme(c,cl,b,5,ell(cx,PY,20)); forme(c,b,null,0,ell(cx,PY,6));
    if(niv>.01){ c.save(); c.globalAlpha=Math.min(1,niv); c.setLineDash([26,16]); c.lineCap='butt'; c.shadowColor='#2f9a3a'; c.shadowBlur=14; c.strokeStyle='#37b24d'; c.lineWidth=9; c.beginPath(); c.moveTo(cx-LB-70,PY); c.lineTo(cx+LB+70,PY); c.stroke(); c.restore(); }
    c.restore(); }
  /* la flèche qui dit « descend » (dir = 1) ou « monte » (dir = -1) */
  function flecheCB(c,x,y,dir,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.2,z),Math.min(1.2,z)*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }

  /* ---------- les bras de Ti Margo, qui entrent par le haut ; la main tient (x, y) par-dessus ---------- */
  function brasMargo(c,x0,y0,x,y){ const a=Math.atan2(y-y0,x-x0); c.save(); c.lineCap='round';
    for(const [k,w] of [['#2c6b1f',58],['#8cc81e',46]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x-Math.cos(a)*30,y-Math.sin(a)*30); c.stroke(); }
    const L=Math.hypot(x-x0,y-y0); c.fillStyle='#4aa02c'; for(let k=1;k*70<L-60;k++){ c.beginPath(); c.ellipse(x0+Math.cos(a)*k*70+Math.sin(a)*(k%2?10:-10),y0+Math.sin(a)*k*70-Math.cos(a)*(k%2?10:-10),8,11,a,0,7); c.fill(); }
    /* la main : la paume au-dessus, trois doigts qui descendent devant ce qu'elle tient */
    forme(c,'#8cc81e','#2c6b1f',5,ell(x,y-14,34,26)); for(const u of [-22,0,22]) forme(c,'#8cc81e','#2c6b1f',5,boite(x+u-10,y-18,20,46,10)); forme(c,'#8cc81e','#2c6b1f',5,boite(x+28,y-30,18,36,9)); c.restore(); }
  /* (x0, y0) = d'où vient le bras, au-dessus de l'écran ; u = 0 : la main est en haut, hors de l'écran ; u = 1 : elle tient l'objet */
  function tenu(c,u,x0,y0,x,y,prise,dessin){ if(u<=0) return; const X=mel(x0+.6*(x-x0),x,u), Y=mel(-260,y,u); dessin(X,Y); brasMargo(c,x0,y0,X+prise[0],Y+prise[1]); }

  /* ---------- Coline, chocolatière : pieds en (x, y) (cachés par le comptoir) ; mg, md = ses mains (unités locales), coucou = elle fait signe ---------- */
  const PEAU_C='#f2c49b', PEAU_CB='#a0612b';
  function coline(c,x,y,s,T,{mg=[-70,-150],md=[70,-150],coucou=0,bas=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    for(const g of [-1,1]) forme(c,'#495057','#212529',4,boite(g*6+(g<0?-28:0),-130,28,130,6));
    /* la veste blanche croisée, le tablier chocolat */ forme(c,'#fbfbfb','#8a919a',5,d=>{ d.moveTo(-46,-292); d.lineTo(46,-292); d.lineTo(60,-110); d.lineTo(-60,-110); d.closePath(); });
    for(const v of [-250,-215,-180]) for(const g of [-1,1]) forme(c,'#ced4da','#8a919a',2,ell(g*22,v,5)); forme(c,null,'#8a919a',3,d=>{ d.moveTo(-28,-292); d.lineTo(8,-200); });
    forme(c,'#8b4a22','#4d2610',5,d=>{ d.moveTo(-34,-226); d.lineTo(34,-226); d.lineTo(40,-168); d.lineTo(58,-160); d.lineTo(62,-100); d.lineTo(-62,-100); d.lineTo(-58,-160); d.lineTo(-40,-168); d.closePath(); }); forme(c,'#a65e30','#4d2610',3,boite(-24,-150,48,30,6));
    c.strokeStyle='#4d2610'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-226); c.lineTo(-24,-292); c.moveTo(32,-226); c.lineTo(24,-292); c.stroke();
    /* les bras : épaule → coude → main ; manches blanches cernées de gris */
    const bras=(g,[hx,hy])=>{ const sx=g*42, sy=-276, L1=98, L2=92, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      const Eo=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]).sort((p,q)=>g*q[0]-g*p[0]), Eb=[...Eo].sort((p,q)=>q[1]-p[1])[0], E=(bas&&g*Eb[0]>=g*sx)?Eb:Eo[0], ex=E[0], ey=E[1]; hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      c.lineCap='round'; for(const [k,w] of [['#8a919a',32],['#fbfbfb',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(ex,ey); c.lineTo(hx,hy); c.stroke(); } c.lineCap='butt'; forme(c,PEAU_C,PEAU_CB,3.5,ell(hx,hy,15,14)); };
    bras(-1,mg); const v=coucou>0?14*Math.sin(T*9)*coucou:0; bras(1,coucou>0?[mel(md[0],86+v,coucou),mel(md[1],-440,coucou)]:md);
    /* la tête, les cheveux, la toque */ c.save(); c.translate(0,h); forme(c,PEAU_C,PEAU_CB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU_C,PEAU_CB,3,ell(g*45,-334,8,11));
    forme(c,'#5c3317',null,0,d=>{ d.moveTo(-48,-322); d.quadraticCurveTo(-56,-364,-38,-380); d.lineTo(38,-380); d.quadraticCurveTo(56,-364,48,-322); d.quadraticCurveTo(40,-300,34,-322); d.lineTo(-34,-322); d.quadraticCurveTo(-40,-300,-48,-322); d.closePath(); });
    forme(c,PEAU_C,PEAU_CB,3,ell(0,-336,42,44)); forme(c,'#5c3317',null,0,d=>{ d.moveTo(-42,-340); d.quadraticCurveTo(-30,-370,0,-368); d.quadraticCurveTo(26,-372,42,-344); d.quadraticCurveTo(20,-352,4,-350); d.quadraticCurveTo(-20,-356,-42,-340); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff','#5c3317',2,ell(g*15,-334,8.5,9.5)); forme(c,'#3d2b1f',null,0,ell(g*15+1,-333,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-335.5,1.8)); forme(c,'rgba(255,120,120,.4)',null,0,ell(g*27,-318,8,6)); }
    c.strokeStyle='#5c3317'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.arc(g*15,-344,11,PI*1.25,PI*1.75); c.stroke(); } forme(c,'#c97b5a',null,0,ell(0,-322,4,3)); forme(c,'#fff','#a0412d',3,d=>{ d.arc(0,-312,13,.2,PI-.2); d.closePath(); });
    forme(c,'#ffffff','#8a919a',4,boite(-44,-404,88,30,6)); forme(c,'#ffffff','#8a919a',4,d=>{ d.moveTo(-42,-400); d.bezierCurveTo(-92,-420,-80,-498,-34,-486); d.bezierCurveTo(-26,-530,26,-530,34,-486); d.bezierCurveTo(80,-498,92,-420,42,-400); d.closePath(); });
    c.strokeStyle='rgba(138,145,154,.6)'; c.lineWidth=3; for(const u of [-20,20]){ c.beginPath(); c.moveTo(u,-404); c.quadraticCurveTo(u*1.3,-450,u*.9,-490); c.stroke(); } c.restore(); c.restore(); }
  /* une main de Coline au pixel (px, py) : en unités locales */
  const CO={x:1700,y:1132,s:1.9}, loc=(px,py)=>[(px-CO.x)/CO.s,(py-CO.y)/CO.s];

  /* ---------- la chocolaterie ---------- */
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YC); g.addColorStop(0,'#fbe3d4'); g.addColorStop(1,'#f6d2bd'); c.fillStyle=g; c.fillRect(0,0,1920,YC+40); c.fillStyle='rgba(232,170,140,.25)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,YC);
    /* une frise de petits cœurs, l'étagère du haut */ c.fillStyle='rgba(214,110,120,.35)'; for(let x=1380;x<1920;x+=90){ c.beginPath(); c.moveTo(x,46); c.bezierCurveTo(x-22,30,x-14,10,x,24); c.bezierCurveTo(x+14,10,x+22,30,x,46); c.fill(); }
    forme(c,'#a0673a','#5c3317',5,boite(370,140,940,20,5)); for(const x of [420,1260]) forme(c,'#8b5a2b','#5c3317',4,d=>{ d.moveTo(x-10,160); d.lineTo(x+10,160); d.lineTo(x,196); d.closePath(); }); },true);
  const COMPTOIR=decorGF(c=>{ forme(c,'#fff4e6','#a07a5a',5,boite(-10,YC,1940,34,6)); c.fillStyle='rgba(200,170,140,.35)'; for(let x=40;x<1920;x+=230){ c.beginPath(); c.moveTo(x,YC+6); c.quadraticCurveTo(x+60,YC+20,x+120,YC+8); c.lineWidth=3; c.strokeStyle='rgba(180,140,110,.4)'; c.stroke(); }
    const g=c.createLinearGradient(0,YC+34,0,1080); g.addColorStop(0,'#7a4520'); g.addColorStop(1,'#5c3317'); c.fillStyle=g; c.fillRect(0,YC+34,1920,1080-YC-34); c.fillStyle='#3d1f0a'; c.fillRect(0,YC+34,1920,8);
    for(let x=40;x<1920;x+=300) forme(c,'rgba(255,255,255,.07)','rgba(255,220,180,.35)',4,boite(x,YC+66,250,1080-YC-90,16)); },true);
  /* les petits œufs et lapins de l'étagère ; lo, ll = ils brillent */
  function etagere(c,lo,ll){ const P=[440,560,680,800,920,1040,1160,1260]; P.forEach((x,i)=>{ const s=.4; if(i%2){ lapin(c,x,140,s*1.05,{lum:ll}); } else oeuf(c,x,140,s,['rouge','bleu','choco','bleu'][i/2],{lum:lo}); }); }
  /* la fontaine de chocolat, sur le comptoir */
  function fontaine(c,T,x=200){ const y=YC; c.save(); c.lineJoin='round';
    forme(c,'#ced4da','#56616c',5,d=>{ d.moveTo(x-120,y); d.lineTo(x-90,y-40); d.lineTo(x+90,y-40); d.lineTo(x+120,y); d.closePath(); });
    forme(c,'#e9ecef','#56616c',5,boite(x-14,y-470,28,440,8)); const N=[[y-60,126],[y-250,92],[y-410,58]];
    N.forEach(([v,r],i)=>{ /* le rideau de chocolat qui coule vers l'étage du dessous */ const bas=i?N[i-1][0]-6:y-40; if(i){ c.save(); const g=c.createLinearGradient(x-r,0,x+r,0); g.addColorStop(0,'#5c2c0c'); g.addColorStop(.4,'#8b4a22'); g.addColorStop(1,'#5c2c0c'); c.fillStyle=g; c.beginPath(); c.moveTo(x-r+4,v+4); c.quadraticCurveTo(x-r-14,(v+bas)/2,x-r-4,bas); c.lineTo(x+r+4,bas); c.quadraticCurveTo(x+r+14,(v+bas)/2,x+r-4,v+4); c.closePath(); c.fill();
        c.strokeStyle='rgba(255,220,180,.35)'; c.lineWidth=4; for(let k=0;k<5;k++){ const u=(T*.9+k/5)%1, yy=v+8+u*(bas-v-16); c.beginPath(); c.moveTo(x-r*.7,yy); c.quadraticCurveTo(x,yy+8,x+r*.7,yy); c.stroke(); } c.restore(); }
      forme(c,'#e9ecef','#56616c',5,d=>{ d.moveTo(x-r-12,v-14); d.lineTo(x+r+12,v-14); d.quadraticCurveTo(x+r,v+20,x,v+22); d.quadraticCurveTo(x-r,v+20,x-r-12,v-14); d.closePath(); }); forme(c,'#6b3a1a','#3d1f0a',3,ell(x,v-14,r+10,10)); });
    forme(c,'#8b4a22','#3d1f0a',4,d=>{ d.arc(x,y-470,24,PI,0); d.closePath(); }); c.restore(); }

  /* ---------- 00 et 06 : toute la chocolaterie ---------- */
  const CX0=800;
  function accroche(c,T){ MUR(c); etagere(c,lumGF(T,tOeu,tLap+1.6),lumGF(T,tLap,tLap+1.7));
    coline(c,CO.x,CO.y,CO.s,T,{coucou:lumGF(T,tCol,tCol2+.7,.4,.4)}); COMPTOIR(c); fontaine(c,T);
    const lp=lumGF(T,tPla,tAuj-.3); balanceCB(c,{cx:CX0,lumF:lumGF(T,tBal0,tPla-.2),lumP:[lp,lp]}); if(T>=tLou0) demandeCT(c,CX0,470,64,zoom(T,tLou0,.4)); }
  function finale(c,T){ MUR(c); etagere(c,0,0); coline(c,CO.x,CO.y,CO.s,T,{coucou:1}); COMPTOIR(c); fontaine(c,T);
    balanceCB(c,{cx:CX0,a:AMAX,G:(d,x,y)=>sacGuimauves(d,x,y,1),D:(d,x,y)=>lapin(d,x,y,1)}); }

  /* ---------- 01 : un gros œuf, une cerise ---------- */
  const OE1=[tOeuf1-.95,tOeuf1+.05,tOeuf1+.5], CE1=[tCer1-.7,tCer1+.15,tCer1+.6];   /* la main arrive, l'objet est au fond, la main repart */
  function scene1(c,T){ MUR(c); etagere(c,0,0); coline(c,CO.x,CO.y,CO.s,T); COMPTOIR(c); fontaine(c,T);
    const a=-AMAX*passe(T,OE1[2],OE1[2]+.75), [gx,gy]=fondPl(CX0,a,-1), [dx,dy]=fondPl(CX0,a,1);
    /* chaque objet : la main l'apporte au-dessus du plateau, le descend jusqu'au fond, le lâche et repart */
    const uE=T<OE1[2]?passe(T,OE1[0],OE1[1]-.45):1-passe(T,OE1[2],OE1[2]+.7), hE=60*(1-passe(T,OE1[1]-.45,OE1[1])), inE=T>=OE1[1]-.45;
    const uC=T<CE1[2]?passe(T,CE1[0],CE1[1]-.4):1-passe(T,CE1[2],CE1[2]+.7), hC=60*(1-passe(T,CE1[1]-.4,CE1[1])), inC=T>=CE1[1]-.4;
    const lo=lumGF(T,tDesc1-.1,tLou1+1), lc=lumGF(T,tMon1-.1,tLeg1+1.2);
    balanceCB(c,{cx:CX0,a,G:inE?(d,x,y)=>oeuf(d,x,y-hE,1,'choco',{lum:lo}):null,D:inC?(d,x,y)=>cerise(d,x,y-hC,1.15,{lum:lc}):null,lumP:[lo,lc]});
    if(T>=OE1[0]&&uE>0) tenu(c,uE,gx-400,-160,gx,gy-hE,[0,-186],(X,Y)=>{ if(!inE) oeuf(c,X,Y,1,'choco'); });
    if(T>=CE1[0]&&uC>0) tenu(c,uC,dx+400,-160,dx,dy-hC,[CERISE[0],CERISE[1]*1.15+4],(X,Y)=>{ if(!inC) cerise(c,X,Y,1.15); });
    if(T>=tDesc1) flecheCB(c,gx+WB+70,gy-70,1,zoom(T,tDesc1,.4)*(1-passe(T,tLou1+.9,tLou1+1.2))); if(T>=tMon1) flecheCB(c,dx-WB-70,dy-70,-1,zoom(T,tMon1,.4)*(1-passe(T,tLeg1+1.1,tLeg1+1.4))); }

  /* ---------- 02 : fais la balance avec tes bras (les objets dans ses mains) ---------- */
  const D02=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#fbe3d4'); g.addColorStop(1,'#f3c9b0'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(232,170,140,.25)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    forme(c,'#a0673a','#5c3317',5,boite(120,300,420,20,5)); forme(c,'#a0673a','#5c3317',5,boite(1380,300,420,20,5)); g=c.createLinearGradient(0,880,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,880,1920,200); c.fillStyle='#a0673a'; c.fillRect(0,872,1920,10); },true);
  const TM2={x:960,sol:1040,ech:230,ry:0}, PENCHE2=T=>passe(T,tDesc2-.3,tDesc2+.4);
  /* les mains : la gauche (écran) tient l'œuf, la droite tient la cerise ; d = de combien les bras penchent */
  const mains2=(d,X=960,Y=520,E=242,V=105)=>[[X-E,Y+V*d],[X+E,Y-V*d]];
  function scene2(c,T){ D02(c); [[230,300],[350,300],[470,300]].forEach(([x,y],i)=>i%2?lapin(c,x,y,.5):oeuf(c,x,y,.48,i?'bleu':'rouge')); [[1460,300],[1580,300],[1700,300]].forEach(([x,y],i)=>i%2?oeuf(c,x,y,.48,'choco'):lapin(c,x,y,.5));
    const [G,D]=mains2(PENCHE2(T)); oeuf(c,G[0],G[1]+34,.92,'choco',{lum:lumGF(T,tLou2-.1,tDesc2+1.2)}); cerise(c,D[0]+4,D[1]-CERISE[1]*1.2-12,1.2,{lum:lumGF(T,tLeg2-.1,tMon2+1),pend:-.55});
    if(T>=tDesc2) flecheCB(c,G[0]-170,G[1]-20,1,zoom(T,tDesc2,.4)*(1-passe(T,tLeg2-.5,tLeg2-.2))); if(T>=tMon2) flecheCB(c,D[0]+170,D[1]-20,-1,zoom(T,tMon2,.4)); }

  /* ---------- Q1 : deux œufs de même taille, le rouge en haut, le bleu en bas ---------- */
  const CXQ=600, AQ1=AMAX;
    const PQ1=()=>{ const [gx,gy]=fondPl(CXQ,AQ1,-1), [dx,dy]=fondPl(CXQ,AQ1,1); return [{type:'disque',x:gx,y:gy-95,t:196},{type:'disque',x:CXQ,y:680,t:34},{type:'disque',x:dx,y:dy-95,t:196}]; }, P1=PQ1(), O1={dirs:[PI,PI/2,-.6],r:40,ep:8};
  function question1(c,T){ MUR(c); etagere(c,0,0); COMPTOIR(c); const l=cq1.map(t=>lumGF(T,t,t+1.05)), lb=lumGF(T,tBalQ-.1,tBalQ+1.3);
    balanceCB(c,{cx:CXQ,a:AQ1,G:(d,x,y)=>oeuf(d,x,y,1,'rouge',{lum:l[0]||l[1]}),D:(d,x,y)=>oeuf(d,x,y,1,'bleu',{lum:l[2]||l[1]}),lumF:lb});
    K.pastilles(c,T,0,P1,O1); }
  function reponse1(c,T){ MUR(c); etagere(c,0,0); COMPTOIR(c); const [dx,dy]=fondPl(CXQ,AQ1,1), lb=lumGF(T,tDescR-.1,tLouR+1);
    balanceCB(c,{cx:CXQ,a:AQ1,G:(d,x,y)=>oeuf(d,x,y,1,'rouge'),D:(d,x,y)=>oeuf(d,x,y,1,'bleu',{lum:lumGF(T,tBleuR-.1,tLouR+1)}),lumP:[0,lb]});
    if(T>=tDescR) flecheCB(c,dx+WB+90,dy-30,1,zoom(T,tDescR,.4)); K.pastilles(c,T,0,P1,O1); }
  /* Coline ouvre les deux œufs, sur le comptoir ; la balance, vide, est droite */
  const XB=CO.x-118, XR=CO.x+118;   /* l'œuf bleu, l'œuf rouge, juste sous les mains de Coline */
  function reponse1b(c,T){ MUR(c); etagere(c,0,0); const u=passe(T,tOuv-.25,tOuv+.55), hy=YC-190-6-60*u, ho=34*u, lb=lumGF(T,tBleu2-.1,tRou2-.3), lr=lumGF(T,tRou2-.1,tSils-.3);
    coline(c,CO.x,CO.y,CO.s,T,{mg:loc(XB-ho,hy+4),md:loc(XR+ho,hy+4),bas:u>.02?1:0}); COMPTOIR(c); fontaine(c,T);
    for(const [x,k,pl,l] of [[XB,'bleu',true,lb],[XR,'rouge',false,lr]]){ if(u<.02){ oeuf(c,x,YC+4,1,k); continue; } oeufOuvert(c,x,YC+4,1,k,pl,{lum:l}); chapeauOeuf(c,x+(x===XB?-ho:ho),hy,1,k,(x===XB?-1:1)*.3*u); }
    /* on garde la main par-dessus le haut de l'œuf */ for(const x of [XB-ho,XR+ho]) forme(c,PEAU_C,PEAU_CB,4,ell(x,hy+4,15*CO.s,14*CO.s));
    balanceCB(c,{cx:CX0,niv:lumGF(T,tBalR-.1,1e9,.5)}); }

  /* ---------- Q2 : le gros sac de guimauves, le petit lapin ; les mains les tiennent dans les plateaux ---------- */
  const SA=[tVoici-.1,tSac-.1], LA=[tEt-.15,tLapQ-.1], PO=[tPoseQ-.15,tPoseQ+.6], LACHE=[r2+.15,r2+.8], PEN=[r2+.85,r2+1.75];
  function etape2(T){ const tilt=AMAX*passe(T,PEN[0],PEN[1]); return {a:tilt,lache:passe(T,LACHE[0],LACHE[1])}; }
  function scene4(c,T,enR){ MUR(c); etagere(c,0,0); COMPTOIR(c); const {a,lache}=etape2(T), [gx,gy]=fondPl(CXQ,a,-1), [dx,dy]=fondPl(CXQ,a,1);
    const h=enR?0:70*(1-passe(T,PO[0],PO[1])), bob=enR?0:5*Math.sin(T*3.1)*lumGF(T,tLeg-.1,tLeg+1.2);
    const ls=enR?Math.max(lumGF(T,tGui-.1,tLegS+1.1),lumGF(T,tGros-.1)):lumGF(T,tSac-.1,tLeg+1), ll=enR?Math.max(lumGF(T,tLapS-.1,tLouS+1.4),lumGF(T,tGros+.5)):lumGF(T,tLapQ-.1,tLouQ+1);
    /* les mains les apportent, les posent au fond des plateaux et les TIENNENT : la balance reste droite ; à la réponse, elles les lâchent */
    const uS=enR?1-lache:passe(T,SA[0],SA[1]), uL=enR?1-lache:passe(T,LA[0],LA[1]), inS=enR||T>=SA[1], inL=enR||T>=LA[1];
    balanceCB(c,{cx:CXQ,a,G:inS?(d,x,y)=>sacGuimauves(d,x,y-h+bob,1,{lum:ls}):null,D:inL?(d,x,y)=>lapin(d,x,y-h,1,{lum:ll}):null,lumP:enR?[0,lumGF(T,tDescS-.1,tLouS+1)]:[0,0]});
    if(T>=SA[0]&&uS>0) tenu(c,uS,gx-400,-160,gx,gy-h+bob,SAC,(X,Y)=>{ if(!inS) sacGuimauves(c,X,Y,1,{lum:ls}); });
    if(T>=LA[0]&&uL>0) tenu(c,uL,dx+400,-160,dx,dy-h,[LAPIN[0],LAPIN[1]+4],(X,Y)=>{ if(!inL) lapin(c,X,Y,1,{lum:ll}); });
    if(enR){ if(T>=tDescS) flecheCB(c,dx+WB+80,dy-70,1,zoom(T,tDescS,.4)); if(T>=tLegS) flecheCB(c,gx-WB-80,gy-90,-1,zoom(T,tLegS,.4)); } }

  /* ---------- 05 : trois tableaux ---------- */
  const PAN=[[60,120,560,720],[680,120,560,720],[1300,120,560,720]];
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#fbe3d4'); g.addColorStop(1,'#f3c9b0'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(232,170,140,.25)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    for(const [x,y,w,h] of PAN){ forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fff9f0','#5c3317',4,boite(x,y,w,h,14)); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#a0673a'; c.fillRect(0,932,1920,10); },true);
  const TM5={x:960,sol:830,ech:150,ry:0}, mains5=()=>mains2(1,960,485,158,68);
  function appris(c,T){ D05(c); const L=[lumGF(T,tBalA-.1,tLouA+.1),lumGF(T,tLouA,tAtt-.1),lumGF(T,tGrosA-.1)];
    PAN.forEach(([x,y,w,h],i)=>{ if(L[i]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=16*L[i]; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,18); c.stroke(); c.restore(); } });
    /* les balances, à l'échelle .5, posées sur le bas du tableau */
    const B1=340, B3=1580; const yb=790;
    balanceCB(c,{cx:B1,a:-AMAX,s:.56,yb,G:(d,x,y)=>oeuf(d,x,y,1,'choco'),D:(d,x,y)=>cerise(d,x,y,1.15)});
    balanceCB(c,{cx:B3,a:AMAX,s:.56,yb,G:(d,x,y)=>sacGuimauves(d,x,y,1,{lum:lumGF(T,tGrosA-.1,tLouA2-.2)}),D:(d,x,y)=>lapin(d,x,y,1,{lum:lumGF(T,tLouA2-.1)})});
    const [px,py]=fondPl(B1,-AMAX,-1), ex=([x,y])=>[B1+(x-B1)*.56,yb+(y-yb)*.56]; if(T>=tDescA){ const [ax,ay]=ex([px+WB+70,py-70]); flecheCB(c,ax,ay,1,.62*zoom(T,tDescA,.4)); }
    const [G,D]=mains5(); oeuf(c,G[0],G[1]+30,.62,'choco'); cerise(c,D[0]+3,D[1]-CERISE[1]*.85-8,.85,{pend:-.55}); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:1430,sol:1066,ech:172,ry:-.22},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T>=s2&&T<q1) return TM2; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=r2) scene4(c,T,true); else if(T>=q2) scene4(c,T,false); else if(T>=R1F) reponse1b(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  /* ses deux mains au pixel voulu (même calcul que mainVersGF, pour les deux bras) */
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.gesteD='poing'; P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  function geste(P,T,g){ if(T>=f) return false;
    if(T>=ap){ const [G,D]=mains5(); mainsVers(P,G,D,TM5); return true; }
    if(T>=s2&&T<q1){ const [G,D]=mains2(PENCHE2(T)); mainsVers(P,G,D,TM2); P.tetZ=.06*PENCHE2(T); return true; }
    return false; }

  /* ---------- le chocolat sur le nez de Ti Margo (l'accroche) ---------- */
  const nez=new THREE.Group(); tete.add(nez); { const brun=toon(0x6b3416), CMz=[0,-.02,.34], RMz=[.48,.215,.44];
    for(const [d,r] of [[[.05,.62,.78],.16],[[-.22,.48,.85],.08],[[.26,.66,.72],.06]]){ const v=new THREE.Vector3(...d).normalize(), n=new THREE.Vector3(v.x/RMz[0],v.y/RMz[1],v.z/RMz[2]).normalize();
      const mm=new THREE.Mesh(new THREE.SphereGeometry(1,16,10).scale(r,r*.8,r*.28),brun); mm.position.set(CMz[0]+v.x*RMz[0]+n.x*.01,CMz[1]+v.y*RMz[1]+n.y*.01,CMz[2]+v.z*RMz[2]+n.z*.01); mm.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),n); nez.add(mm); } }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style'); let nPuce=0;
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=222; const d=u.getContext('2d'); d.lineJoin='round'; dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=[puce(d=>oeuf(d,165,206,.96,'rouge'),'cbA'),puce(d=>{ oeuf(d,86,206,.96,'rouge'); oeuf(d,244,206,.96,'bleu'); },'cbB'),puce(d=>oeuf(d,165,206,.96,'bleu'),'cbC')];
  const carteB=(coul,a)=>d=>{ const k=.36; d.save(); d.translate(165-CXQ*k,8-162*k); d.scale(k,k); balanceCB(d,{cx:CXQ,a,coul,G:(e,x,y)=>sacGuimauves(e,x,y,1),D:(e,x,y)=>lapin(e,x,y,1)}); d.restore(); };
  const C2=[puce(carteB('jaune',-AMAX),'cbD'),puce(carteB('vert',AMAX),'cbE'),puce(carteB('rose',0),'cbF')]; document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:R1F,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : la balance, le gros œuf en bas, la cerise en haut, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(0,4); c.scale(.56,.56); MUR(c); COMPTOIR(c); c.restore();
    c.save(); c.translate(0,4); c.scale(.56,.56); balanceCB(c,{cx:CX0,a:-AMAX,G:(d,x,y)=>oeuf(d,x,y,1,'choco'),D:(d,x,y)=>cerise(d,x,y,1.15)}); c.restore(); demandeCT(c,880,150,70,1); }
  miniPaysageGS(outils,s1+.5,`Le plus lourd${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,ap]],f,plein,geste});
  return { clips,FIN,titre:'La balance de la chocolatière',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,R1F,q2,r2,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ nez.visible=T<s1||!!window.MINI; joue(P,T,cam); } };
};
