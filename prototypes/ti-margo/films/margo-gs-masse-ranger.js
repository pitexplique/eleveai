/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 46 : « Les cailloux de la loutre » (notion « Les grandeurs », micro gs_masse_ranger), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 46. Voix : manim/voix/margo-gs-masse-ranger-short.json.
   Tout le film en PLEIN ÉCRAN, sur la mer calme, entre de grandes algues. Ti Margo, SEUL, debout dans une petite barque (l'avant de la barque
   est peint PAR-DESSUS lui : ses jambes sont dans la barque). Une loutre flotte sur le dos, un coquillage sur le ventre ; toc, toc avec un caillou
   tenu dans ses deux pattes (le caillou touche les pattes, il tape le haut du coquillage).
   Question : sur un grand rocher plat, deux balances à deux plateaux (celle du 45) : la 1re, le gris en bas, le blanc en haut ;
   la 2de, le brun en haut, le gris en bas. Les cailloux sont DANS les plateaux. A le blanc, B le brun, C le gris → C.
   Réponse : le gris s'allume en bas sur les deux balances ; puis la loutre tape avec le caillou gris : crac, le coquillage s'ouvre.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucun gramme.
   ============================================================ */
FILMS['masse-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.87,'01-question':16.63,'01b-reponse':17.455,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tLou=m0('loutre'), tFlo=m0('flotte'), tDos=m0('dos'), tCai0=m0('caillou'), tCoq0=m0('coquillages'), TOC0=[m0('Toc'),m0('toc'),m0('toc',2)];
  const mq=m('01-question'), tLouQ=mq('loutre'), tCaiQ=mq('caillou'), noms=['blanc','brun','gris'].map(w=>mq(w));
  const mr=m('01b-reponse'), tGriR=mr('gris'), tDesR=mr('descend'), tBalR=mr('balances'), tLourd=mr('lourd'), tBlaR=mr('blanc'), tBruR=mr('brun'), tMon=mr('montent'), tLeg=mr('légers'), TOC1=[mr('Toc'),mr('toc')], tCrac=mr('crac'), tCoqR=mr('coquillage'), tOuv=mr('ouvert'), tBon=mr('Bon'), tLouR=mr('loutre');
  const tCam=TOC1[0]-.55, finTitre=tLou-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,rr=8)=>c=>c.roundRect(x,y,w,h,rr);
  function lueurLO(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,240,140,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,205,50,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- les cailloux : (x, y) = le milieu du dessous ; tous de la même forme et de la même taille ---------- */
  const CAI={blanc:['#f1f3f5','#6c757d','#ffffff','#ced4da'],brun:['#9c6b3c','#4a2c12','#c4955f','#7a4f28'],gris:['#868e96','#2b3035','#adb5bd','#5c636a'],sable:['#d9b99b','#7a5a3c','#ecd5bc','#b8956f']};
  function caillouLO(c,x,y,coul,s=1,{lum=0}={}){ const [k,b,cl,fo]=CAI[coul]; lueurLO(c,x,y-40*s,100*s,74*s,lum); c.save(); c.translate(x,y); const z=s*(1+.05*Math.min(1,lum)); c.scale(z,z); c.lineJoin='round';
    const corps=d=>{ d.moveTo(-62,0); d.bezierCurveTo(-78,-26,-56,-82,-2,-84); d.bezierCurveTo(50,-86,78,-50,66,-14); d.quadraticCurveTo(62,0,46,0); d.closePath(); };
    forme(c,k,b,6,corps); c.save(); c.beginPath(); corps(c); c.clip(); forme(c,cl,null,0,ell(-14,-56,44,20,-.15)); for(const [u,v,rr] of [[-34,-26,7],[22,-20,5],[40,-46,6],[-6,-62,4]]) forme(c,fo,null,0,ell(u,v,rr)); forme(c,'rgba(0,0,0,.16)',null,0,boite(-80,-14,160,14,0)); c.restore();
    forme(c,'rgba(255,255,255,.6)',null,0,ell(-30,-60,13,6,-.4)); forme(c,null,b,6,corps); c.restore(); }

  /* ---------- la balance (celle du 45), plus étroite : deux côte à côte ---------- */
  const G0={PY:470,LB:140,HB:220,WB:90,yb:880}, AMAX=.36, BX=[270,810], ACIER=['#dde3e8','#56616c','#f8f9fa'];
  const crochet=(cx,a,d)=>[cx+d*G0.LB*Math.cos(a),G0.PY+d*G0.LB*Math.sin(a)], fondPl=(cx,a,d)=>{ const [x,y]=crochet(cx,a,d); return [x,y+G0.HB+20]; };
  function balanceLO(c,{cx,a=0,G=null,D=null,lumP=[0,0],lumF=0}){ const [f,b,cl]=ACIER, {PY,LB,HB,WB,yb}=G0; c.save(); c.lineJoin='round'; c.lineCap='round';
    const pied=d=>{ d.moveTo(cx-120,yb); d.lineTo(cx-72,yb-46); d.lineTo(cx+72,yb-46); d.lineTo(cx+120,yb); d.closePath(); }, colonne=boite(cx-16,PY,32,yb-46-PY,8);
    const fleau=d=>{ d.save(); d.translate(cx,PY); d.rotate(a); d.roundRect(-LB-15,-13,2*LB+30,26,12); d.restore(); };
    c.fillStyle='rgba(30,20,10,.25)'; c.beginPath(); c.ellipse(cx,yb+4,138,13,0,0,7); c.fill();
    if(lumF>.01){ c.save(); c.globalAlpha=Math.min(1,lumF); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=28; for(const p of [pied,colonne,fleau]){ c.beginPath(); p(c); c.stroke(); } c.restore(); }
    forme(c,'rgba(255,255,255,.9)',b,5,d=>{ d.moveTo(cx,PY); d.arc(cx,PY,84,-PI/2-.62,-PI/2+.62); d.closePath(); }); c.strokeStyle=b; c.lineWidth=6; c.beginPath(); c.moveTo(cx,PY-52); c.lineTo(cx,PY-84); c.stroke();
    forme(c,f,b,6,pied); forme(c,f,b,6,colonne); forme(c,'rgba(255,255,255,.45)',null,0,boite(cx-8,PY+28,7,yb-84-PY,3));
    for(const d of [-1,1]){ const [hx,hy]=crochet(cx,a,d), ry=hy+HB, l=lumP[d<0?0:1], obj=d<0?G:D;
      c.strokeStyle=b; c.lineWidth=4; for(const e of [-1,1]){ c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+e*(WB-6),ry); c.stroke(); }
      forme(c,b,null,0,ell(hx,ry,WB,16)); forme(c,'rgba(255,255,255,.18)',null,0,ell(hx,ry+3,WB-12,10));
      if(obj) obj(c,hx,ry+18);
      const bol=dd=>{ dd.moveTo(hx+WB,ry); dd.ellipse(hx,ry,WB,16,0,0,PI); dd.quadraticCurveTo(hx-WB*.92,ry+46,hx,ry+46); dd.quadraticCurveTo(hx+WB*.92,ry+46,hx+WB,ry); dd.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); bol(c); c.stroke(); c.restore(); }
      const gr=c.createLinearGradient(hx-WB,0,hx+WB,0); gr.addColorStop(0,b); gr.addColorStop(.3,f); gr.addColorStop(.55,cl); gr.addColorStop(1,f); forme(c,gr,b,5,bol); }
    c.save(); c.translate(cx,PY); c.rotate(a); forme(c,f,b,6,boite(-LB-15,-13,2*LB+30,26,12)); forme(c,'rgba(255,255,255,.5)',null,0,boite(-LB,-7,2*LB,6,3));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-8,-7); d.lineTo(0,-80); d.lineTo(8,-7); d.closePath(); }); for(const d of [-1,1]) forme(c,cl,b,5,ell(d*LB,0,12)); c.restore();
    forme(c,cl,b,5,ell(cx,PY,18)); forme(c,b,null,0,ell(cx,PY,5)); c.restore(); }
  function flecheLO(c,x,y,dir,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1,z)*.8,Math.min(1,z)*.8*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }
  const flechePl=(c,cx,a,d,dir,z)=>{ const [x,y]=fondPl(cx,a,d); flecheLO(c,x,y+(dir>0?82:72),dir,z); };

  /* ---------- le coquillage, couché sur le ventre : (x, y) = le milieu du dessous ; ouvert = 0 → 1 ---------- */
  function coquillage(c,x,y,s,{ouvert=0,lum=0}={}){ lueurLO(c,x,y-34*s,80*s,60*s,lum); c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    const bas=d=>{ d.moveTo(-50,-30); d.quadraticCurveTo(-52,0,0,2); d.quadraticCurveTo(52,0,50,-30); d.closePath(); };
    forme(c,'#e8b9a0','#8a4b32',4,bas);
    if(ouvert>0){ forme(c,'#ffd8c2','#c0704f',3,ell(0,-30,46,10)); forme(c,'#ff9f6b','#c0563a',3,ell(4,-34,26,9)); forme(c,'#fff',null,0,ell(-4,-37,8,3)); }
    c.save(); c.translate(50,-30); c.rotate(1.35*ouvert); c.translate(-50,30);
    const haut=d=>{ d.moveTo(-50,-30); d.bezierCurveTo(-48,-74,48,-74,50,-30); d.quadraticCurveTo(0,-22,-50,-30); d.closePath(); };
    forme(c,'#f3c6ae','#8a4b32',4,haut); c.save(); c.beginPath(); haut(c); c.clip(); c.strokeStyle='rgba(138,75,50,.55)'; c.lineWidth=3.5; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*4,-28); c.lineTo(k*13,-74); c.stroke(); } c.restore();
    forme(c,null,'#8a4b32',4,haut); c.restore(); c.restore(); }

  /* ---------- la loutre, sur le dos : (x, y) = le milieu du ventre, à fleur d'eau ; tape = 0 (caillou levé) → 1 (il touche le coquillage) ---------- */
  function loutre(c,x,y,s,T,{caillou='sable',tape=0,ouvert=0,lum=0,lumC=0,lumCq=0,joie=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; lueurLO(c,-20,-40,300,110,lum);
    const roule=1.5*Math.sin(T*1.6), k='#7a5236', kb='#3f2817', cl='#c9a27a';
    c.rotate(.02*roule);
    /* la queue, plate, dans l'eau ; les pattes arrière dressées */ forme(c,k,kb,4,d=>{ d.moveTo(150,-6); d.quadraticCurveTo(250,-22,312,-4); d.quadraticCurveTo(250,14,150,14); d.closePath(); });
    for(const [u,a] of [[136,-.25],[166,.15]]){ c.save(); c.translate(u,-46); c.rotate(a+.05*Math.sin(T*2+u)); forme(c,k,kb,4,boite(-12,-44,24,50,11)); forme(c,'#4a2f1c',kb,3,ell(0,-48,17,11)); for(const v of [-9,0,9]) forme(c,'#4a2f1c',null,0,ell(v,-58,4.5,4)); c.restore(); }
    forme(c,k,kb,5,ell(10,-12,176,56)); forme(c,cl,null,0,ell(-6,-42,128,20,-.02));
    /* la tête, à gauche, le museau vers le haut */ c.save(); c.translate(-186,-40); c.rotate(-.18+.06*joie*Math.sin(T*8));
      forme(c,k,kb,5,ell(0,0,60,54)); forme(c,k,kb,4,ell(30,-46,14,12)); forme(c,'#e7d3b5','#8a6a48',3,ell(-22,-6,40,34));
      forme(c,'#1b120b',null,0,ell(-50,-22,13,10)); forme(c,'#fff',null,0,ell(-53,-25,3.5)); c.strokeStyle='#1b120b'; c.lineWidth=4; if(joie>.5){ c.beginPath(); c.arc(2,-24,9,PI+.3,-.3); c.stroke(); } else { forme(c,'#1b120b',null,0,ell(2,-26,7,8)); forme(c,'#fff',null,0,ell(4,-29,2.5)); }
      c.lineWidth=3.5; c.beginPath(); c.moveTo(-50,-12); c.quadraticCurveTo(-42,4,-26,2); c.stroke(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2.5; for(const [a,b] of [[-30,-4],[-28,6]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+34,b+(b>0?14:-2)); c.stroke(); c.beginPath(); c.moveTo(a-6,b); c.lineTo(a-34,b+(b>0?20:6)); c.stroke(); }
      forme(c,'rgba(255,140,140,.4)',null,0,ell(-6,8,9,6)); c.restore();
    /* le coquillage sur le ventre, le caillou tenu par les deux pattes */
    const XC=-40, YB=-56; coquillage(c,XC,YB,.8,{ouvert,lum:lumCq}); const yc=YB-62-28*(1-tape);
    /* les bras partent de la poitrine, près de la tête, en biais ; les pattes serrent le caillou de chaque côté */
    for(const [sx,sy,g] of [[-132,-58,-1],[-100,-50,1]]){ const px=XC+g*44, py=yc-24; c.strokeStyle=kb; c.lineWidth=26; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo((sx+px)/2,Math.min(sy,py)-26,px,py); c.stroke(); c.strokeStyle=k; c.lineWidth=18; c.stroke(); }
    caillouLO(c,XC,yc,caillou,.62,{lum:lumC});
    for(const g of [-1,1]) forme(c,'#4a2f1c',kb,3.5,ell(XC+g*42,yc-26,14,17,g*.3));
    /* l'eau qui couvre le bas du corps, les ronds autour */ c.save(); c.beginPath(); c.rect(-330,8,700,120); c.clip(); c.fillStyle='rgba(28,126,176,.6)'; c.beginPath(); c.ellipse(10,-12,180,60,0,0,7); c.ellipse(-186,-40+0,62,56,0,0,7); c.fill(); c.restore();
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; for(const [u,w] of [[-250,46],[-90,80],[90,90],[250,60]]){ c.beginPath(); c.moveTo(u-w,10+2*Math.sin(T*2+u)); c.quadraticCurveTo(u,22,u+w,10+2*Math.sin(T*2+u)); c.stroke(); }
    c.restore(); }
  /* toc : le caillou touche le coquillage à chaque instant de la liste */
  const tapeA=(T,L)=>{ let v=0; for(const t of L) v=Math.max(v,1-Math.min(1,Math.abs(T-t)/.28)); return douxE(v); };
  function etincelle(c,x,y,T,L,s=1){ for(const t of L){ const u=(T-t)/.35; if(u<0||u>1) continue; c.save(); c.translate(x,y); c.scale(s,s); c.globalAlpha=1-u; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.lineCap='round'; for(const a of [PI-.35,PI,PI+.35,-.35,0,.35]){ c.beginPath(); c.moveTo(Math.cos(a)*(30+40*u),Math.sin(a)*(30+40*u)); c.lineTo(Math.cos(a)*(56+52*u),Math.sin(a)*(56+52*u)); c.stroke(); } c.restore(); } }

  /* ---------- la mer, les algues, le rocher ---------- */
  const MER=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1080,430);
    c.fillStyle='rgba(255,255,255,.92)'; for(const [x,y,s] of [[200,150,1],[820,110,.8]]) for(const [u,v,rr] of [[-50,10,40],[0,-10,54],[55,8,42],[100,18,30]]){ c.beginPath(); c.arc(x+u*s,y+v*s,rr*s,0,7); c.fill(); }
    g=c.createLinearGradient(0,420,0,1920); g.addColorStop(0,'#74c0fc'); g.addColorStop(.35,'#3a9fd8'); g.addColorStop(1,'#1c6fa8'); c.fillStyle=g; c.fillRect(0,420,1080,1500);
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let k=0;k<26;k++){ const x=(k*211)%1080, y=470+(k*137)%1400, w=40+(k%4)*16; c.beginPath(); c.moveTo(x-w,y); c.quadraticCurveTo(x,y+10,x+w,y); c.stroke(); } },true);
  function algues(c,T){ c.save(); c.lineCap='round'; for(const [x,hh,ph,k] of [[40,760,0,'#2b8a3e'],[110,620,1.3,'#5c940d'],[990,700,2.1,'#2b8a3e'],[1050,560,.7,'#5c940d'],[170,420,2.6,'#40c057'],[920,440,1.8,'#40c057']]){
      const yb=1960, yh=yb-hh; c.strokeStyle=k; c.lineWidth=30; c.beginPath(); c.moveTo(x,yb); for(let i=1;i<=10;i++){ const v=yb-(yb-yh)*i/10; c.lineTo(x+Math.sin(T*1.1+ph+i*.7)*14*i/10+i*2,v); } c.stroke();
      c.fillStyle=k; for(let i=2;i<=10;i+=2){ const v=yb-(yb-yh)*i/10, u=x+Math.sin(T*1.1+ph+i*.7)*14*i/10+i*2; c.beginPath(); c.ellipse(u+(i%4?20:-20),v,26,11,i%4?.5:-.5,0,7); c.fill(); } } c.restore(); }
  const ROCHER=decorGF(c=>{ c.fillStyle='rgba(10,40,70,.3)'; c.beginPath(); c.ellipse(540,972,560,34,0,0,7); c.fill();
    forme(c,'#7d6b5d','#3d3128',6,d=>{ d.moveTo(-20,968); d.lineTo(-20,900); d.quadraticCurveTo(80,866,260,870); d.lineTo(820,866); d.quadraticCurveTo(1000,864,1100,898); d.lineTo(1100,968); d.closePath(); });
    forme(c,'#988573',null,0,d=>{ d.moveTo(0,898); d.quadraticCurveTo(100,872,260,876); d.lineTo(820,872); d.quadraticCurveTo(990,870,1080,900); d.lineTo(1080,912); d.quadraticCurveTo(540,890,0,912); d.closePath(); });
    for(const [x,y,rx] of [[120,930,40],[420,940,60],[700,928,46],[960,936,50]]) forme(c,'rgba(61,49,40,.35)',null,0,ell(x,y,rx,9)); },true);

  /* ---------- la barque : le fond derrière Ti Margo, l'avant peint par-dessus lui ---------- */
  const BQ={x0:390,x1:990,y:1470};
  function barqueFond(c){ forme(c,'#6b3a14',null,0,ell((BQ.x0+BQ.x1)/2,BQ.y,(BQ.x1-BQ.x0)/2-6,30)); forme(c,'#8a4b1f',null,0,ell((BQ.x0+BQ.x1)/2,BQ.y+6,(BQ.x1-BQ.x0)/2-30,20)); }
  function barqueAvant(c,T){ const {x0,x1,y}=BQ, b=4*Math.sin(T*1.7); c.save(); c.translate(0,b); c.lineJoin='round';
    const coque=d=>{ d.moveTo(x0-14,y-6); d.quadraticCurveTo(x0+10,y+150,x0+120,y+170); d.lineTo(x1-120,y+170); d.quadraticCurveTo(x1-10,y+150,x1+14,y-6); d.quadraticCurveTo((x0+x1)/2,y+34,x0-14,y-6); d.closePath(); };
    forme(c,'#c0763c','#5c3010',6,coque); c.save(); c.beginPath(); coque(c); c.clip(); c.strokeStyle='rgba(92,48,16,.5)'; c.lineWidth=4; for(const v of [60,100,140]){ c.beginPath(); c.moveTo(x0-20,y+v-30); c.quadraticCurveTo((x0+x1)/2,y+v+20,x1+20,y+v-30); c.stroke(); } c.restore();
    forme(c,'#e8a35c','#5c3010',5,d=>{ d.moveTo(x0-18,y-10); d.quadraticCurveTo((x0+x1)/2,y+30,x1+18,y-10); d.quadraticCurveTo((x0+x1)/2,y+48,x0-18,y-10); d.closePath(); });
    c.restore(); forme(c,'rgba(28,111,168,.5)',null,0,ell((x0+x1)/2,y+168+b,(x1-x0)/2-70,22)); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=5; for(const [u,w] of [[x0-30,70],[(x0+x1)/2,140],[x1+30,70]]){ c.beginPath(); c.moveTo(u-w,y+152+b); c.quadraticCurveTo(u,y+166+b,u+w,y+152+b); c.stroke(); } }

  /* ---------- les scènes ---------- */
  const LO={x:470,y:780,s:1.55}, LOq={x:540,y:300,s:.62}, LOr={x:500,y:790,s:1.62};
  const devant=document.createElement('canvas'); devant.width=LARGEUR; devant.height=HAUTEUR; devant.style.cssText='position:fixed;left:0;top:0;z-index:3;pointer-events:none;display:none;'; document.body.append(devant); const av=devant.getContext('2d');
  const PQ=[0,1,2], FQ=[{type:'disque',x:0,y:0,t:156},{type:'disque',x:0,y:0,t:156},{type:'disque',x:0,y:0,t:156}], OQ={dirs:[PI/2,PI/2,0],r:40,ep:8};
  const A1=AMAX, A2=-AMAX;   /* la 1re : le gris (à droite) descend ; la 2de : le gris (à gauche) descend : les deux gris au milieu */
  function scQ(c,T,enR){ MER(c); algues(c,T); loutre(c,LOq.x,LOq.y,LOq.s,T,{caillou:'sable'}); ROCHER(c);
    const l=noms.map(t=>lumGF(T,t,t+1.05)), lq=lumGF(T,tCaiQ-.1,tCaiQ+1.1);
    const lg=enR?lumGF(T,tGriR-.1,tLourd+1.2):Math.max(l[2],lq), lb=enR?lumGF(T,tBlaR-.1,tLeg+1):Math.max(l[0],lq), lr=enR?lumGF(T,tBruR-.1,tLeg+1):Math.max(l[1],lq);
    const lpg=enR?lumGF(T,tDesR-.1,tLourd+1.2):0, lpm=enR?lumGF(T,tMon-.1,tLeg+1):0;
    balanceLO(c,{cx:BX[0],a:A1,G:(d,x,y)=>caillouLO(d,x,y,'blanc',1.12,{lum:lb}),D:(d,x,y)=>caillouLO(d,x,y,'gris',1.12,{lum:lg}),lumP:[lpm,lpg]});
    balanceLO(c,{cx:BX[1],a:A2,G:(d,x,y)=>caillouLO(d,x,y,'gris',1.12,{lum:lg}),D:(d,x,y)=>caillouLO(d,x,y,'brun',1.12,{lum:lr}),lumP:[lpg,lpm]});
    if(enR&&T>=tDesR){ flechePl(c,BX[0],A1,1,1,zoom(T,tDesR,.4)); flechePl(c,BX[1],A2,-1,1,zoom(T,tDesR,.4)); }
    const pos=[[BX[0],A1,-1],[BX[1],A2,1],[BX[0],A1,1]]; pos.forEach(([cx,a,d],i)=>{ const [x,y]=fondPl(cx,a,d); FQ[i].x=x; FQ[i].y=y-46; }); K.pastilles(c,T,0,FQ,OQ); }
  function mer(c,T){ MER(c); algues(c,T); barqueFond(c);
    if(T<q){ loutre(c,LO.x,LO.y,LO.s,T,{tape:tapeA(T,TOC0),lum:lumGF(T,tLou-.1,tDos+.8),lumC:lumGF(T,tCai0-.1,tCai0+1.1),lumCq:lumGF(T,tCoq0-.1,tCoq0+1.2)});
      const yc=LO.y+LO.s*(-56-60); etincelle(c,LO.x-40*LO.s,yc,T,TOC0,LO.s*.8); return; }
    const ouv=passe(T,tCrac-.05,tCrac+.35), fin=T>=f;
    loutre(c,LOr.x,LOr.y,LOr.s,T,{caillou:'gris',tape:fin?0:tapeA(T,[...TOC1,tCrac]),ouvert:ouv,lumC:lumGF(T,tCam,TOC1[0]-.1),lumCq:lumGF(T,tCoqR-.1,tOuv+1.2),joie:lumGF(T,tBon-.1,1e9,.3)});
    if(!fin) etincelle(c,LOr.x-40*LOr.s,LOr.y+LOr.s*(-56-60),T,[...TOC1,tCrac],LOr.s*.8); }
  function dessiner(T){ const c=K.fond, vu=!window.MINI&&(T<q||T>=tCam); devant.style.display=vu?'block':'none'; av.clearRect(0,0,LARGEUR,HAUTEUR);
    if(T>=q&&T<tCam){ scQ(c,T,T>=r); return; } mer(c,T); if(vu) barqueAvant(av,T); }

  /* la carte : les mêmes cailloux */
  const css=document.createElement('style'); const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=186; const d=u.getContext('2d'); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=['blanc','brun','gris'].map((k,i)=>puce(d=>caillouLO(d,165,160,k,1.62),'lo'+'ABC'[i])); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question0();
  function question0(){ return K.question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:tCam,choix:C.map((s,i)=>[s,noms[i]])}); }
  /* la miniature : la loutre sur le dos, et les trois cailloux sur le rocher */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-40,-470); MER(c); algues(c,0); c.restore();
    c.save(); c.translate(0,-380); ROCHER(c); c.restore(); loutre(c,500,250,1.15,0,{tape:.2}); caillouLO(c,230,520,'blanc',1.1); caillouLO(c,500,520,'brun',1.1); caillouLO(c,770,520,'gris',1.1); }
  miniShortGS(outils,q-.3,`Quel caillou${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:680,sol:1592,ech:196,ry:-.08}, CACHE={x:-1500,sol:1700,ech:150,ry:0};
  const plein=T=>T>=q&&T<tCam?CACHE:GRAND;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,geste:(P,T,g)=>{ if(T>=tOuv&&T<f){ g.fier(); return true; } return false; }});
  return { clips,FIN,titre:'Les cailloux de la loutre',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); scene.cacherOmbre=!window.MINI; if(window.MINI) scene.taille=.485; } };
};
