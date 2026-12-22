/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 46 : « Les valises du bagagiste » (notion « Les grandeurs », micro gs_masse_ranger), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 46. Voix : manim/voix/margo-gs-masse-ranger-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans le hall de l'aéroport : un avion derrière la grande vitre ; Idir, bagagiste (gilet orange, casque sur les oreilles).
   La balance à DEUX plateaux (celle du 45) : le fléau tourne autour de son axe, les plateaux pendent à leurs fils ; le côté le plus lourd DESCEND,
   à vide le fléau est horizontal. Les valises sont posées DANS les plateaux. Deux balances côte à côte = deux pesées. Aucun gramme, aucun chiffre.
   « Je pose », « je range » : les bras verts de Ti Margo (qui entrent par le haut) tiennent la valise par sa poignée, la posent, la lâchent.
   01 : balance 1 rouge en bas / bleue en haut ; balance 2 bleue en bas / verte en haut. 02 : trois marches : verte, bleue, rouge.
   Q1 : balance 1 jaune en bas / violette en haut ; balance 2 jaune en bas / orange en haut → B (la jaune), qui va tout en bas de la pile du chariot.
   Q2 : balance 1 la grise, TOUTE PETITE, en bas / la bleue en haut ; balance 2 la bleue en bas / la rose, ÉNORME, en haut → A (la rose).
        Réponse : marches rose, bleue, grise ; la rose s'ouvre : un gros oreiller.
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['masse-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.485,'01-deux-pesees':13.86,'02-ranger':10.505,'03-question':18.015,'03b-reponse':16.59,'04-question':21.425,'04b-reponse':18.71,'05-appris':11.075,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-deux-pesees':1.4,'02-ranger':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':1.6,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tAer=m0("l'aéroport"), tId=m0('Idir'), tId2=m0('Idir',2), tVal0=m0('valises'), tAvi=m0("l'avion"), tLds=m0('lourdes'), tBas0=m0('bas'), tAuj=m0("Aujourd'hui"), tLeg0=m0('légère'), tLou0=m0('lourde');
  const m1=m('01-deux-pesees'), tRou1=m1('rouge'), tBle1=m1('bleue'), tDes1=m1('descend'), tLou1=m1('lourde'), tBle1b=m1('bleue',2), tBle2=m1('bleue',3), tVer2=m1('verte'), tDes2=m1('descend',2), tLou2=m1('lourde',2), tVer2b=m1('verte',2);
  const m2=m('02-ranger'), tVer=m2('verte'), tBle=m2('bleue'), tRou=m2('rouge');
  const mq=m('03-question'), tBalQ=mq('balances'), tValQ=mq('valises'), tQue=mq('Quelle'), cq1=['violette','jaune',"l'orange"].map(w=>mq(w));
  const mr=m('03b-reponse'), tJauR=mr('jaune'), tDesR=mr('descend'), tElle=mr('elle'), tDesR2=mr('descend',2), tLouR=mr('lourde'), tVioR=mr('violette'), tOraR=mr("l'orange"), tMon=mr('montent'), tLegR=mr('légères'), tHop=mr('Hop'), tBasR=mr('bas');
  const mq2=m('04-question'), tGriQ=mq2('grise'), tBleQ=mq2('bleue'), tBleQ2=mq2('bleue',2), tRosQ=mq2('rose'), tQue2=mq2('Quelle'), tBalQ2=mq2('balances'), cq2=[mq2('rose',2),mq2('bleue',3),mq2('grise',2)];
  const ms=m('04b-reponse'), tRosS=ms('rose'), tLegS=ms('légère'), tBleS=ms('bleue'), tBleS2=ms('bleue',2), tLegS2=ms('légère',2), tGriS=ms('grise'), tAlors=ms('Alors'), tLegS3=ms('légère',3), tRosS2=ms('rose',2), tGros=ms('grosse'), tDedans=ms('Dedans'), tOreil=ms('oreiller'), tGriS2=ms('grise',2), tPet=ms('petite'), tLouS=ms('lourde');
  const mA=m('05-appris'), tComp5=mA('compare'), tPar5=mA('deux',2), tRang5=mA('range'), tLeg5=mA('léger'), tMil5=mA('milieu'), tLou5=mA('lourd');
  const finTitre=tId-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const R1F=tHop-.6, R2F=tAlors-.3;   /* les cartes s'en vont : le chariot, puis les marches */

  /* ---------- les outils de dessin ---------- */
  const forme=(c,f,s,w,fn)=>{ c.beginPath(); fn(c); if(f){ c.fillStyle=f; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurVR(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- les valises : (x, y) = le milieu du dessous ; poignée sur le dessus ---------- */
  const VAL={rouge:['#f03e3e','#8f1111','#c92a2a'],bleu:['#3b8ef0','#0b4a8f','#1c6fd1'],vert:['#40c057','#1b6e2d','#2f9e44'],jaune:['#ffd43b','#a86f00','#f2b705'],violet:['#9775fa','#4a2aa8','#7950f2'],
    orange:['#ff922b','#a84300','#f76707'],rose:['#ff8fc0','#a61e5a','#f06595'],gris:['#868e96','#2b3035','#5c636a'],marron:['#a9744f','#5c3317','#8b5a2b'],beige:['#e9d8a6','#8a6d2b','#d4b96a'],ciel:['#74c0fc','#1864ab','#4dabf7'],turquoise:['#3bc9db','#0b7285','#15aabf']};
  const TV={moy:[170,128],petite:[84,64],enorme:[240,210],mini:[118,88]};
  const prise=(w,h)=>[0,-h-Math.max(14,h*.16)+4];   /* où la main tient la poignée */
  function valiseVR(c,x,y,coul,{w=170,h=128,lum=0,ouvre=0,oreiller=0}={}){ const [f,b,k]=VAL[coul]; lueurVR(c,x,y-h/2,w*.8+30,h*.85+34,lum); c.save(); c.translate(x,y); const z=1+.05*Math.min(1,lum); c.scale(z,z); c.lineJoin='round'; c.lineCap='round';
    const r=Math.min(18,w*.13), hp=Math.max(14,h*.16), wp=Math.max(30,w*.3), lw=Math.max(3.5,w*.028), yc=-h*.74;
    const poignee=(cx,cy)=>{ c.strokeStyle='#212529'; c.lineWidth=Math.max(7,w*.05); c.beginPath(); c.moveTo(cx-wp/2,cy+2); c.lineTo(cx-wp/2,cy-hp+6); c.quadraticCurveTo(cx-wp/2,cy-hp,cx-wp/2+6,cy-hp); c.lineTo(cx+wp/2-6,cy-hp); c.quadraticCurveTo(cx+wp/2,cy-hp,cx+wp/2,cy-hp+6); c.lineTo(cx+wp/2,cy+2); c.stroke();
      forme(c,'#343a40',null,0,boite(cx-wp/2-6,cy-4,12,8,3)); forme(c,'#343a40',null,0,boite(cx+wp/2-6,cy-4,12,8,3)); };
    const sangles=(y0,y1)=>{ for(const g of [-1,1]) forme(c,k,null,0,boite(g*w*.27-w*.045,y0,w*.09,y1-y0,0)); };
    if(ouvre<=0){ poignee(0,-h); forme(c,f,b,lw,boite(-w/2,-h,w,h,r)); c.save(); c.beginPath(); c.roundRect(-w/2,-h,w,h,r); c.clip(); sangles(-h,0); c.strokeStyle=b; c.lineWidth=lw*.8; c.beginPath(); c.moveTo(-w/2,yc); c.lineTo(w/2,yc); c.stroke();
        forme(c,'rgba(255,255,255,.32)',null,0,boite(-w/2+r*.6,-h+h*.07,w*.32,h*.09,h*.04)); c.restore(); forme(c,null,b,lw,boite(-w/2,-h,w,h,r)); }
    else { /* le couvercle s'ouvre vers la gauche, l'oreiller sort */
      const rise=oreiller*h*.62; if(oreiller>0){ c.save(); const ow=w*.86, oy=yc-rise; forme(c,'#f8f9fa','#868e96',4,d=>{ d.moveTo(-ow/2,yc+20); d.lineTo(-ow/2,oy+26); d.quadraticCurveTo(-ow/2-10,oy-6,-ow/2+24,oy); d.quadraticCurveTo(0,oy-12,ow/2-24,oy); d.quadraticCurveTo(ow/2+10,oy-6,ow/2,oy+26); d.lineTo(ow/2,yc+20); d.closePath(); });
        c.strokeStyle='rgba(116,192,252,.8)'; c.lineWidth=5; for(const u of [-.25,0,.25]){ c.beginPath(); c.moveTo(u*ow-14,oy+18); c.quadraticCurveTo(u*ow,oy+30,u*ow+14,oy+18); c.stroke(); } forme(c,'rgba(255,255,255,.9)',null,0,ell(-ow*.22,oy+14,ow*.12,6)); c.restore(); }
      forme(c,'#3d2433',null,0,boite(-w/2+lw,yc-8,w-2*lw,12,4));
      forme(c,f,b,lw,boite(-w/2,yc,w,-yc,[0,0,r,r])); c.save(); c.beginPath(); c.roundRect(-w/2,yc,w,-yc,[0,0,r,r]); c.clip(); sangles(yc,0); c.restore(); forme(c,null,b,lw,boite(-w/2,yc,w,-yc,[0,0,r,r]));
      c.save(); c.translate(-w/2,yc); c.rotate(-1.95*ouvre); const lh=h*.26; c.save(); c.translate(w/2,-lh); poignee(0,0); c.restore(); forme(c,f,b,lw,boite(0,-lh,w,lh,[r,r,0,0])); c.save(); c.beginPath(); c.roundRect(0,-lh,w,lh,[r,r,0,0]); c.clip(); c.translate(w/2,0); sangles(-lh,0); c.restore(); forme(c,null,b,lw,boite(0,-lh,w,lh,[r,r,0,0])); c.restore(); }
    c.restore(); }

  /* ---------- la balance (celle du 45) : g = la géométrie ; a > 0 : le côté droit descend ; G, D = (c, x, y) au fond du plateau ---------- */
  const G0={PY:400,LB:170,HB:290,WB:105,yb:930}, AMAX=.34, MET={acier:['#dde3e8','#56616c','#f8f9fa']};
  const crochet=(cx,a,d,g=G0)=>[cx+d*g.LB*Math.cos(a),g.PY+d*g.LB*Math.sin(a)];
  const fondPl=(cx,a,d,g=G0)=>{ const [x,y]=crochet(cx,a,d,g); return [x,y+g.HB+20]; };
  function balanceVR(c,{cx,a=0,G=null,D=null,lumP=[0,0],lumF=0,s=1,g=G0}){ const [f,b,cl]=MET.acier, {PY,LB,HB,WB,yb}=g; c.save(); c.translate(cx,yb); c.scale(s,s); c.translate(-cx,-yb); c.lineJoin='round'; c.lineCap='round';
    const pied=d=>{ d.moveTo(cx-130,yb); d.lineTo(cx-78,yb-50); d.lineTo(cx+78,yb-50); d.lineTo(cx+130,yb); d.closePath(); }, colonne=boite(cx-17,PY,34,yb-50-PY,8);
    const fleau=d=>{ d.save(); d.translate(cx,PY); d.rotate(a); d.roundRect(-LB-16,-14,2*LB+32,28,13); d.restore(); };
    c.fillStyle='rgba(60,70,80,.18)'; c.beginPath(); c.ellipse(cx,yb+4,150,14,0,0,7); c.fill();
    if(lumF>.01){ c.save(); c.globalAlpha=Math.min(1,lumF); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=30; for(const p of [pied,colonne,fleau]){ c.beginPath(); p(c); c.stroke(); } c.restore(); }
    forme(c,'rgba(255,255,255,.9)',b,5,d=>{ d.moveTo(cx,PY); d.arc(cx,PY,96,-PI/2-.62,-PI/2+.62); d.closePath(); });
    c.strokeStyle=b; c.lineWidth=6; c.beginPath(); c.moveTo(cx,PY-60); c.lineTo(cx,PY-96); c.stroke();
    forme(c,f,b,6,pied); forme(c,f,b,6,colonne); forme(c,'rgba(255,255,255,.45)',null,0,boite(cx-9,PY+30,7,yb-90-PY,3));
    for(const d of [-1,1]){ const [hx,hy]=crochet(cx,a,d,g), ry=hy+HB, l=lumP[d<0?0:1], obj=d<0?G:D;
      c.strokeStyle=b; c.lineWidth=4; for(const e of [-1,1]){ c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+e*(WB-6),ry); c.stroke(); }
      forme(c,b,null,0,ell(hx,ry,WB,18)); forme(c,'rgba(255,255,255,.18)',null,0,ell(hx,ry+3,WB-14,12));
      if(obj) obj(c,hx,ry+20);
      const bol=dd=>{ dd.moveTo(hx+WB,ry); dd.ellipse(hx,ry,WB,18,0,0,PI); dd.quadraticCurveTo(hx-WB*.92,ry+50,hx,ry+50); dd.quadraticCurveTo(hx+WB*.92,ry+50,hx+WB,ry); dd.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); bol(c); c.stroke(); c.restore(); }
      const gr=c.createLinearGradient(hx-WB,0,hx+WB,0); gr.addColorStop(0,b); gr.addColorStop(.3,f); gr.addColorStop(.55,cl); gr.addColorStop(1,f); forme(c,gr,b,5,bol); }
    c.save(); c.translate(cx,PY); c.rotate(a); forme(c,f,b,6,boite(-LB-16,-14,2*LB+32,28,13)); forme(c,'rgba(255,255,255,.5)',null,0,boite(-LB,-8,2*LB,6,3));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-9,-8); d.lineTo(0,-90); d.lineTo(9,-8); d.closePath(); }); for(const d of [-1,1]) forme(c,cl,b,5,ell(d*LB,0,13)); c.restore();
    forme(c,cl,b,5,ell(cx,PY,20)); forme(c,b,null,0,ell(cx,PY,6)); c.restore(); }
  function flecheVR(c,x,y,dir,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1,z)*.82,Math.min(1,z)*.82*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }
  /* la flèche sous un plateau : dir = 1 descend, -1 monte */
  const flechePl=(c,cx,a,d,dir,z)=>{ const [x,y]=fondPl(cx,a,d); flecheVR(c,x,y+(dir>0?92:78),dir,z); };
  /* une valise APPARAÎT à sa place (elle grandit depuis le fond, sans bras ni main sans corps) ; elle est entière à t1 */
  function porte(c,T,[t0,t1],x0,[x,y],coul,o={}){ const pose=T>=t1-.02; if(pose||T<t1-.45) return pose;
    const u=passe(T,t1-.45,t1), s=1-Math.pow(1-u,3); c.save(); c.translate(x,y); c.scale(s,s); c.translate(-x,-y); valiseVR(c,x,y,coul,o); c.restore(); return pose; }

  /* ---------- Idir, bagagiste : pieds en (x, y) ; mg, md = ses mains (unités locales), coucou = il fait signe ---------- */
  const PEAU_I='#b5794a', PEAU_IB='#6b4426';
  function idir(c,x,y,s,T,{mg=[-58,-98],md=[58,-98],coucou=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    c.fillStyle='rgba(40,50,60,.2)'; c.beginPath(); c.ellipse(0,2,78,12,0,0,7); c.fill();
    for(const g of [-1,1]) forme(c,'#2b3a67','#141d3a',4,boite(g<0?-34:4,-146,30,130,6));
    for(const g of [-1,1]) forme(c,'#343a40','#16181b',4,boite(g<0?-46:2,-22,44,22,[10,10,4,4]));
    forme(c,'#3b4f8a','#1c2650',5,d=>{ d.moveTo(-46,-292); d.lineTo(46,-292); d.lineTo(54,-126); d.lineTo(-54,-126); d.closePath(); });
    /* le gilet orange, ses bandes grises qui brillent */
    forme(c,'#ff7a1a','#a84300',5,d=>{ d.moveTo(-45,-291); d.lineTo(-16,-291); d.lineTo(-6,-232); d.lineTo(6,-232); d.lineTo(16,-291); d.lineTo(45,-291); d.lineTo(57,-132); d.lineTo(-57,-132); d.closePath(); });
    for(const v of [-206,-168]) forme(c,'#e9ecef','#868e96',2.5,boite(-52,v,104,14,2)); for(const g of [-1,1]) forme(c,'#e9ecef','#868e96',2.5,boite(g*30-6,-290,12,84,2));
    const bras=(g,[hx,hy])=>{ const sx=g*42, sy=-276, L1=98, L2=92, dx=hx-sx, dy=hy-sy, Dd=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+Dd*Dd-L2*L2)/(2*L1*Dd)));
      const E=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]).sort((p,q)=>g*q[0]-g*p[0])[0]; hx=sx+dx*Math.min(1,Dd/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,Dd/Math.hypot(dx,dy));
      c.lineCap='round'; for(const [k,w] of [['#1c2650',32],['#3b4f8a',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); } c.lineCap='butt'; forme(c,PEAU_I,PEAU_IB,3.5,ell(hx,hy,15,14)); };
    bras(-1,mg); const v=coucou>0?14*Math.sin(T*9)*coucou:0; bras(1,coucou>0?[mel(md[0],86+v,coucou),mel(md[1],-440,coucou)]:md);
    c.save(); c.translate(0,h); forme(c,PEAU_I,PEAU_IB,3,boite(-12,-306,24,22,4));
    forme(c,PEAU_I,PEAU_IB,3,ell(0,-336,42,44)); forme(c,'#1b1410',null,0,d=>{ d.moveTo(-43,-338); d.quadraticCurveTo(-44,-378,0,-382); d.quadraticCurveTo(44,-378,43,-338); d.quadraticCurveTo(30,-360,0,-362); d.quadraticCurveTo(-30,-360,-43,-338); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff','#3d2b1f',2,ell(g*15,-334,8.5,9.5)); forme(c,'#2b1d12',null,0,ell(g*15+1,-333,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-335.5,1.8)); forme(c,'rgba(220,110,90,.35)',null,0,ell(g*27,-318,8,6)); }
    c.strokeStyle='#1b1410'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*8,-350); c.lineTo(g*24,-352); c.stroke(); } forme(c,'#8a5232',null,0,ell(0,-322,4.5,3.5)); forme(c,'#fff','#7a2d1e',3,d=>{ d.arc(0,-312,13,.2,PI-.2); d.closePath(); });
    /* le casque sur les oreilles : l'arceau par-dessus la tête, deux grosses coquilles jaunes */
    c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.arc(0,-338,50,PI*1.06,PI*1.94); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(0,-338,50,PI*1.1,PI*1.9); c.stroke();
    for(const g of [-1,1]){ forme(c,'#212529',null,0,boite(g*50-8,-352,16,32,6)); forme(c,'#ffd43b','#7a5a00',4,ell(g*54,-334,15,24)); forme(c,'#fab005',null,0,ell(g*54,-334,7,13)); }
    c.restore(); c.restore(); }
  const ID={x:1620,y:1040,s:1.62};

  /* ---------- le hall de l'aéroport ---------- */
  const CIEL=decorGF(c=>{ let g=c.createLinearGradient(0,60,0,470); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,480);
    for(const [x,y,s] of [[220,150,1],[760,110,.8],[1700,170,1.1]]){ c.fillStyle='rgba(255,255,255,.9)'; for(const [u,v,r] of [[-50,10,40],[0,-10,54],[55,8,42],[100,18,30]]){ c.beginPath(); c.arc(x+u*s,y+v*s,r*s,0,7); c.fill(); } }
    g=c.createLinearGradient(0,470,0,620); g.addColorStop(0,'#9aa3ab'); g.addColorStop(1,'#7d868e'); c.fillStyle=g; c.fillRect(0,470,1920,150); c.fillStyle='#ffd43b'; for(let x=20;x<1920;x+=150) c.fillRect(x,560,80,8); },true);
  function avion(c,lum=0){ const y=360; c.save(); c.lineJoin='round';
    if(lum>.01){ c.save(); c.globalAlpha=Math.min(1,lum); c.shadowColor='#ffb700'; c.shadowBlur=50; c.strokeStyle='#ffd43b'; c.lineWidth=26; c.beginPath(); c.roundRect(300,y-64,1320,128,64); c.stroke(); c.restore(); }
    /* le train d'atterrissage, posé sur la piste */ for(const x of [560,1010,1060]){ forme(c,'#495057',null,0,boite(x-5,y+50,10,70,3)); forme(c,'#212529',null,0,ell(x,y+122,20)); forme(c,'#868e96',null,0,ell(x,y+122,7)); }
    c.fillStyle='rgba(40,40,40,.25)'; c.beginPath(); c.ellipse(1000,y+142,420,12,0,0,7); c.fill();
    forme(c,'#1971c2','#0b3d75',5,d=>{ d.moveTo(1420,y-50); d.lineTo(1530,y-210); d.lineTo(1600,y-210); d.lineTo(1580,y-40); d.closePath(); });
    forme(c,'#f8f9fa','#868e96',5,d=>{ d.moveTo(380,y-62); d.lineTo(1520,y-62); d.quadraticCurveTo(1620,y-50,1640,y-20); d.lineTo(1560,y+40); d.quadraticCurveTo(1500,y+62,1440,y+62); d.lineTo(380,y+62); d.bezierCurveTo(330,y+62,296,y+30,296,y); d.bezierCurveTo(296,y-34,330,y-62,380,y-62); d.closePath(); });
    forme(c,'#1971c2',null,0,boite(330,y+18,1180,14,4));
    forme(c,'#343a40',null,0,d=>{ d.moveTo(322,y-26); d.lineTo(372,y-38); d.lineTo(380,y-14); d.lineTo(318,y-8); d.closePath(); });
    for(let x=470;x<1400;x+=46) forme(c,'#4dabf7','#1864ab',2.5,boite(x,y-28,20,26,8)); forme(c,null,'#868e96',4,boite(420,y-46,44,84,8));
    forme(c,'#ced4da','#495057',5,d=>{ d.moveTo(860,y+20); d.lineTo(1140,y+20); d.lineTo(980,y+112); d.lineTo(760,y+112); d.closePath(); });
    forme(c,'#adb5bd','#495057',5,boite(800,y+84,150,56,26)); forme(c,'#343a40',null,0,ell(800,y+112,10,26));
    forme(c,'#ced4da','#495057',4,d=>{ d.moveTo(1470,y-20); d.lineTo(1560,y-20); d.lineTo(1610,y+8); d.lineTo(1500,y+8); d.closePath(); }); c.restore(); }
  const HALL=decorGF(c=>{ c.fillStyle='#e9ecef'; c.fillRect(0,0,1920,64); c.fillStyle='#dee2e6'; c.fillRect(0,612,1920,100);
    c.fillStyle='rgba(255,255,255,.22)'; for(const x of [120,560,1000,1440]){ c.beginPath(); c.moveTo(x,64); c.lineTo(x+120,64); c.lineTo(x-40,612); c.lineTo(x-160,612); c.closePath(); c.fill(); }
    for(let x=0;x<=1920;x+=384){ forme(c,'#495057','#343a40',3,boite(x-9,56,18,566,0)); } forme(c,'#495057',null,0,boite(0,52,1920,16,0)); forme(c,'#495057',null,0,boite(0,606,1920,16,0));
    const g=c.createLinearGradient(0,712,0,1080); g.addColorStop(0,'#e9ecef'); g.addColorStop(1,'#cfd4da'); c.fillStyle=g; c.fillRect(0,712,1920,368); c.fillStyle='#adb5bd'; c.fillRect(0,708,1920,8);
    c.strokeStyle='rgba(134,142,150,.35)'; c.lineWidth=3; for(const y of [770,850,950,1070]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(960+k*170,716); c.lineTo(960+k*420,1080); c.stroke(); } },true);
  const decor=(c,la=0)=>{ CIEL(c); avion(c,la); HALL(c); };

  /* ---------- le chariot : une plate-forme sur roues, une barre pour pousser ; (x, y) = au sol ; dessus = y - 66 ---------- */
  function chariot(c,x,y,w){ c.save(); c.lineJoin='round'; c.fillStyle='rgba(40,50,60,.2)'; c.beginPath(); c.ellipse(x,y+2,w*.56,13,0,0,7); c.fill();
    const xr=x+w/2-10; forme(c,'#adb5bd','#495057',4,boite(xr-8,y-380,16,330,6)); forme(c,'#343a40','#16181b',4,boite(xr-30,y-394,60,24,11));
    for(const u of [-1,1]){ const wx=x+u*(w/2-46); forme(c,'#868e96','#495057',3,boite(wx-7,y-50,14,16,2)); forme(c,'#343a40','#16181b',4,ell(wx,y-24,24)); forme(c,'#adb5bd',null,0,ell(wx,y-24,9)); }
    forme(c,'#ced4da','#495057',5,boite(x-w/2,y-66,w,24,6)); forme(c,'rgba(255,255,255,.5)',null,0,boite(x-w/2+10,y-61,w-20,5,2)); c.restore(); }
  /* ---------- les trois marches (caisses de bois), de gauche à droite ---------- */
  const MAR={x0:200,base:990,w:340,dh:[110,250,390]}, dessusM=(i,M=MAR)=>[M.x0+M.w*(i+.5),M.base-M.dh[i]];
  function marches(c,M=MAR){ c.save(); c.lineJoin='round'; c.fillStyle='rgba(40,50,60,.18)'; c.beginPath(); c.ellipse(M.x0+1.5*M.w,M.base+4,1.6*M.w,16,0,0,7); c.fill();
    M.dh.forEach((h,i)=>{ const x=M.x0+i*M.w, y=M.base-h; forme(c,'#e0b47e','#8a5a2b',5,boite(x,y,M.w,h,8)); forme(c,'#c99558',null,0,boite(x+5,y+5,M.w-10,Math.min(18,h*.16),4));
      c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=3; for(let v=y+Math.max(40,h*.3);v<M.base-14;v+=Math.max(40,h*.3)){ c.beginPath(); c.moveTo(x+12,v); c.lineTo(x+M.w-12,v); c.stroke(); } forme(c,null,'#8a5a2b',5,boite(x,y,M.w,h,8)); }); c.restore(); }

  /* ---------- 00 et 06 : le hall, Idir, le chariot, la balance vide ---------- */
  const CX0=400, MAINV=[812,792], CH0={x:1720,y:1030,w:290};
  const pileAcc=(c,T,lb,lh)=>{ const y=CH0.y-66; valiseVR(c,CH0.x-10,y,'marron',{w:222,h:150,lum:lb}); valiseVR(c,CH0.x-10,y-150,'beige',{w:160,h:112}); valiseVR(c,CH0.x-10,y-262,'ciel',{w:112,h:84,lum:lh}); };
  function accroche(c,T){ decor(c,Math.max(lumGF(T,tAer-.1,tAer+1),lumGF(T,tAvi-.1,tAvi+1.3)));
    balanceVR(c,{cx:CX0});
    chariot(c,CH0.x,CH0.y,CH0.w); pileAcc(c,T,Math.max(lumGF(T,tVal0-.1,tAvi+.2),lumGF(T,tLds-.1,tBas0+1.3),lumGF(T,tLou0-.1,tLou0+1.2)),Math.max(lumGF(T,tVal0-.1,tAvi+.2),lumGF(T,tLeg0-.1,tLeg0+.75)));
    idir(c,ID.x-230,ID.y,ID.s,T,{coucou:lumGF(T,tId,tId2+.8,.4,.4)});
    valiseVR(c,MAINV[0],MAINV[1]+TV.mini[1]+6,'turquoise',{w:TV.mini[0],h:TV.mini[1]}); }
  function finale(c,T){ decor(c); balanceVR(c,{cx:CX0}); chariot(c,CH0.x,CH0.y,CH0.w); pileAcc(c,T,0,0); idir(c,ID.x-230,ID.y,ID.s,T,{coucou:1}); valiseVR(c,800,1050,'turquoise',{w:TV.mini[0],h:TV.mini[1]}); }

  /* ---------- 01 : deux pesées ---------- */
  const BX=[330,950];
  const P1A=[tRou1-.9,tRou1,tBle1+.12,tBle1+.62], P1B=[tBle1-.85,tBle1,tBle1+.12,tBle1+.62], P2A=[tBle2-.85,tBle2,tVer2+.12,tVer2+.62], P2B=[tVer2-.85,tVer2,tVer2+.12,tVer2+.62];
  const pen1=T=>-AMAX*passe(T,tBle1+.3,tDes1+.2), pen2=T=>-AMAX*passe(T,tVer2+.3,tDes2+.2);
  /* une balance où l'on pose deux valises : quand elles sont tenues, la balance reste droite */
  function pesee(c,T,cx,a,[PA,PB],[ka,kb],[la,lb],lp){ const pa=T>=PA[1]-.02, pb=T>=PB[1]-.02;
    balanceVR(c,{cx,a,G:pa?(d,x,y)=>valiseVR(d,x,y,ka,{lum:la}):null,D:pb?(d,x,y)=>valiseVR(d,x,y,kb,{lum:lb}):null,lumP:lp});
    porte(c,T,PA,fondPl(cx,a,-1)[0]-380,fondPl(cx,a,-1),ka); porte(c,T,PB,fondPl(cx,a,1)[0]+380,fondPl(cx,a,1),kb); }
  function scene1(c,T){ decor(c); idir(c,ID.x,ID.y,ID.s,T);
    const a1=pen1(T), lr=lumGF(T,tDes1-.1,tLou1+1.1), lb=lumGF(T,tBle1b-.1,tBle1b+1.2);
    pesee(c,T,BX[0],a1,[P1A,P1B],['rouge','bleu'],[lr,lb],[lr,lb]);
    if(T>=tDes1) flechePl(c,BX[0],a1,-1,1,zoom(T,tDes1,.4)); if(T>=tBle1b) flechePl(c,BX[0],a1,1,-1,zoom(T,tBle1b,.4));
    if(T>=P2A[0]){ const a2=pen2(T), l2=lumGF(T,tDes2-.1,tLou2+1.1), lv=lumGF(T,tVer2b-.1,tVer2b+1.2);
      pesee(c,T,BX[1],a2,[P2A,P2B],['bleu','vert'],[l2,lv],[l2,lv]); if(T>=tDes2) flechePl(c,BX[1],a2,-1,1,zoom(T,tDes2,.4)); if(T>=tVer2b) flechePl(c,BX[1],a2,1,-1,zoom(T,tVer2b,.4)); }
    else balanceVR(c,{cx:BX[1]}); }

  /* ---------- 02 : je les range sur les marches ---------- */
  const RG=[[tVer,'vert',0],[tBle,'bleu',1],[tRou,'rouge',2]].map(([t,k,i])=>({k,i,t,P:[t-.95,t,t+.35,t+.85]}));
  function scene2(c,T){ decor(c); idir(c,ID.x,ID.y,ID.s,T); marches(c);
    for(const {k,i,t,P} of RG){ const pose=dessusM(i); if(T>=P[1]-.02) valiseVR(c,pose[0],pose[1],k,{lum:lumGF(T,t-.1,t+1.6)}); porte(c,T,P,pose[0]+330,pose,k); } }

  /* ---------- Q1 : la jaune descend sur les deux balances ---------- */
  const fondV=(cx,a,d,[w,h])=>{ const [x,y]=fondPl(cx,a,d); return {type:'disque',x,y:y-h/2,t:w+12}; };
  const PQ1=[fondV(BX[0],-AMAX,1,TV.moy),fondV(BX[0],-AMAX,-1,TV.moy),fondV(BX[1],-AMAX,1,TV.moy)], O1={dirs:[0,-2.25,-.95],r:32,ep:8};
  function question1(c,T,enR){ decor(c); const a=-AMAX;
    const lv=enR?lumGF(T,tVioR-.1,tLegR+1):lumGF(T,cq1[0],cq1[0]+1.05), lj=enR?Math.max(lumGF(T,tJauR-.1,tLouR+1.2)):lumGF(T,cq1[1],cq1[1]+1.05), lo=enR?lumGF(T,tOraR-.1,tLegR+1):lumGF(T,cq1[2],cq1[2]+1.05);
    const lj2=enR?lumGF(T,tElle-.1,tLouR+1.2):lj, lt=enR?0:lumGF(T,tValQ-.1,tValQ+1.1), lb=enR?0:lumGF(T,tBalQ-.1,tBalQ+1.1);
    balanceVR(c,{cx:BX[0],a,lumF:lb,G:(d,x,y)=>valiseVR(d,x,y,'jaune',{lum:Math.max(lj,lt)}),D:(d,x,y)=>valiseVR(d,x,y,'violet',{lum:Math.max(lv,lt)}),lumP:enR?[lumGF(T,tDesR-.1,tLouR+1.2),lumGF(T,tMon-.1,tLegR+1)]:[0,0]});
    balanceVR(c,{cx:BX[1],a,lumF:lb,G:(d,x,y)=>valiseVR(d,x,y,'jaune',{lum:Math.max(lj2,lt)}),D:(d,x,y)=>valiseVR(d,x,y,'orange',{lum:Math.max(lo,lt)}),lumP:enR?[lumGF(T,tDesR2-.1,tLouR+1.2),lumGF(T,tMon-.1,tLegR+1)]:[0,0]});
    if(enR){ if(T>=tDesR) flechePl(c,BX[0],a,-1,1,zoom(T,tDesR,.4)); if(T>=tDesR2) flechePl(c,BX[1],a,-1,1,zoom(T,tDesR2,.4)); if(T>=tMon) for(const cx of BX) flechePl(c,cx,a,1,-1,zoom(T,tMon,.4)); }
    K.pastilles(c,T,0,PQ1,O1); }
  /* la jaune va tout en bas du chariot ; la violette, puis l'orange, par-dessus */
  const CH1={x:760,y:1000,w:330}, yP=CH1.y-66, hM=TV.moy[1];
  const PJ=[R1F+.05,tHop+.05,tHop+.35,tHop+.8], PV=[tHop+.55,tBasR-.25,tBasR+.05,tBasR+.5], PO=[tBasR+.15,tBasR+.85,tBasR+1.15,tBasR+1.6];
  function reponse1b(c,T){ decor(c); idir(c,ID.x-80,ID.y,ID.s,T); chariot(c,CH1.x,CH1.y,CH1.w);
    const pile=[['jaune',PJ,lumGF(T,tBasR-.1,1e9,.3)],['violet',PV,0],['orange',PO,0]];
    pile.forEach(([k,P,l],i)=>{ const pose=[CH1.x-12,yP-i*hM]; if(T>=P[1]-.02) valiseVR(c,pose[0],pose[1],k,{lum:l}); });
    pile.forEach(([k,P],i)=>{ const pose=[CH1.x-12,yP-i*hM]; porte(c,T,P,pose[0]+(i===1?-360:360),pose,k); });
    if(T>=tBasR) flecheVR(c,CH1.x-280,yP-60,1,zoom(T,tBasR,.4)); }

  /* ---------- Q2 : la grise, toute petite, descend ; la rose, énorme, monte ---------- */
  const PQ2=[fondV(BX[1],-AMAX,1,TV.enorme),fondV(BX[0],-AMAX,1,TV.moy),fondV(BX[0],-AMAX,-1,TV.petite)], O2={dirs:[PI/2,0,-PI/2],r:32,ep:8};
  const [WP,HP]=TV.petite, [WE,HE]=TV.enorme;
  function question2(c,T,enR){ decor(c); const a=-AMAX;
    const lr=enR?lumGF(T,tRosS-.1,tBleS-.2):Math.max(lumGF(T,tRosQ-.1,tRosQ+1.1),lumGF(T,cq2[0],cq2[0]+1.05));
    const lb2=enR?lumGF(T,tBleS-.1,tBleS2-.2):Math.max(lumGF(T,tBleQ2-.1,tBleQ2+1.1),lumGF(T,cq2[1],cq2[1]+1.05)), lb1=enR?lumGF(T,tBleS2-.1,tGriS-.2):Math.max(lumGF(T,tBleQ-.1,tBleQ+1.1),lumGF(T,cq2[1],cq2[1]+1.05));
    const lg=enR?lumGF(T,tGriS-.1,R2F+.2):Math.max(lumGF(T,tGriQ-.1,tGriQ+1.1),lumGF(T,cq2[2],cq2[2]+1.05)), lb=enR?0:lumGF(T,tBalQ2-.1,tBalQ2+1.1);
    balanceVR(c,{cx:BX[0],a,lumF:lb,G:(d,x,y)=>valiseVR(d,x,y,'gris',{w:WP,h:HP,lum:lg}),D:(d,x,y)=>valiseVR(d,x,y,'bleu',{lum:lb1}),lumP:enR?[lg,lb1]:[0,0]});
    balanceVR(c,{cx:BX[1],a,lumF:lb,G:(d,x,y)=>valiseVR(d,x,y,'bleu',{lum:lb2}),D:(d,x,y)=>valiseVR(d,x,y,'rose',{w:WE,h:HE,lum:lr}),lumP:enR?[lb2,lr]:[0,0]});
    K.pastilles(c,T,1,PQ2,O2); }
  /* les marches : rose, bleue, grise ; la rose s'ouvre, un gros oreiller */
  const OUV=[tDedans-.1,tDedans+.6], ORE=[tDedans+.35,tOreil+.1];
  function reponse2b(c,T){ decor(c); idir(c,ID.x,ID.y,ID.s,T); marches(c);
    const [x0,y0]=dessusM(0), [x1,y1]=dessusM(1), [x2,y2]=dessusM(2);
    valiseVR(c,x1,y1,'bleu');
    valiseVR(c,x2,y2,'gris',{w:WP,h:HP,lum:Math.max(lumGF(T,tGriS2-.1,tPet+.9),lumGF(T,tLouS-.1))});
    valiseVR(c,x0+8,y0,'rose',{w:WE,h:HE,lum:Math.max(lumGF(T,tLegS3-.1,tRosS2+1.1),lumGF(T,tGros-.1,tGros+1.1)),ouvre:passe(T,...OUV),oreiller:passe(T,...ORE)}); }

  /* ---------- 05 : trois tableaux ---------- */
  const PAN=[[40,130,430,640],[500,130,430,640],[960,130,430,640]];
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#e7f5ff'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    for(const [x,y,w,h] of PAN){ forme(c,'#868e96','#495057',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fff','#495057',4,boite(x,y,w,h,14)); }
    g=c.createLinearGradient(0,930,0,1080); g.addColorStop(0,'#e9ecef'); g.addColorStop(1,'#cfd4da'); c.fillStyle=g; c.fillRect(0,930,1920,150); c.fillStyle='#adb5bd'; c.fillRect(0,924,1920,8); },true);
  const G5={PY:400,LB:170,HB:270,WB:105,yb:930}, MAR5={x0:977,base:730,w:132,dh:[70,160,250]};
  function appris(c,T){ D05(c); const L=[lumGF(T,tComp5-.1,tPar5-.3),lumGF(T,tPar5-.15,tRang5-.3),lumGF(T,tRang5-.1)];
    PAN.forEach(([x,y,w,h],i)=>{ if(L[i]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=16*L[i]; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,18); c.stroke(); c.restore(); } });
    c.save(); c.translate(255-330*.72,730-930*.72); c.scale(.72,.72); balanceVR(c,{cx:330,a:-AMAX,g:G5,G:(d,x,y)=>valiseVR(d,x,y,'rouge'),D:(d,x,y)=>valiseVR(d,x,y,'bleu')}); c.restore();
    c.save(); c.translate(715-330*.72,730-930*.72); c.scale(.72,.72); balanceVR(c,{cx:330,a:-AMAX,g:G5,G:(d,x,y)=>valiseVR(d,x,y,'bleu'),D:(d,x,y)=>valiseVR(d,x,y,'vert')}); c.restore();
    marches(c,MAR5); [['vert',tLeg5],['bleu',tMil5],['rouge',tLou5]].forEach(([k,t],i)=>{ const [x,y]=dessusM(i,MAR5); valiseVR(c,x,y,k,{w:112,h:84,lum:lumGF(T,t-.1,t+1.3)}); }); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:960,sol:1066,ech:172,ry:0},cache:{x:-1500,sol:1000,ech:184,ry:0},appris:{x:1580,sol:1035,ech:168,ry:-.1}};
  const plein=T=>{ if(T>=f||T<s1) return TM.salle; if(T>=ap) return TM.appris; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=R2F) reponse2b(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=R1F) reponse1b(c,T); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) */
  function mainGaucheVR(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,(((Y+(HAUTEUR/2-py)/ech*k)/tl)+1.62)/2,.2); }
  function geste(P,T,g){ if(T>=f) return false;
    if(T<s1){ if(T<acc+1.4) g.salut(T-acc,1.4); else g.ouvre(); mainGaucheVR(P,...MAINV,TM.salle); return true; }
    if(T>=ap){ g.fier(); return true; }
    return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=222; const d=u.getContext('2d'); d.lineJoin='round'; dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const vCarte=(coul,[w,h],k)=>d=>{ d.save(); d.translate(165,111+(h*k)/2+10*k); d.scale(k,k); valiseVR(d,0,0,coul,{w,h}); d.restore(); };
  const C1=[puce(vCarte('violet',TV.moy,1.08),'vrA'),puce(vCarte('jaune',TV.moy,1.08),'vrB'),puce(vCarte('orange',TV.moy,1.08),'vrC')];
  const C2=[puce(vCarte('rose',TV.enorme,.78),'vrD'),puce(vCarte('bleu',TV.moy,.78),'vrE'),puce(vCarte('gris',TV.petite,.78),'vrF')]; document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:1,finR:R1F,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:0,finR:R2F,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : les deux pesées du début, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-40,-40); c.scale(.62,.62); CIEL(c); avion(c); HALL(c);
    balanceVR(c,{cx:BX[0],a:-AMAX,G:(d,x,y)=>valiseVR(d,x,y,'rouge'),D:(d,x,y)=>valiseVR(d,x,y,'bleu')}); balanceVR(c,{cx:BX[1]+60,a:-AMAX,G:(d,x,y)=>valiseVR(d,x,y,'bleu'),D:(d,x,y)=>valiseVR(d,x,y,'vert')}); idir(c,ID.x-200,ID.y,ID.s,0,{coucou:1}); c.restore(); }
  miniPaysageGS(outils,s1+.5,`Du léger au lourd<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  return { clips,FIN,titre:'Les valises du bagagiste',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,R1F,q2,r2,R2F,ap,f],question:questions[0],questions,jouer:joue };
};
