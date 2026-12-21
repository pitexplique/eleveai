/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 39 : « Les objets oubliés de l'hôtel » (notion « Se repérer dans l'espace », micro gs_espace_position), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-position-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans la même chambre d'hôtel : Denis, employé d'hôtel, des draps sur les deux bras.
   Chaque objet est une image (spriteHO) : la même dans la chambre, sur la carte et dans la miniature. DERRIÈRE = dessiné avant ce qui le cache.
   Une deuxième toile (AV) passe devant Ti Margo : à la réponse 1, il marche vraiment derrière le fauteuil.
   Q1 : « derrière le fauteuil » ? A le livre (sur), B le ballon (devant), C l'ours en peluche (derrière) → C.
   Q2 : « entre la lampe et le vase » ? étagère : livre, lampe, réveil, vase, chapeau ; A le chapeau, B le réveil, C le livre → B.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre. Aucun halo sur un choix avant que la voix le nomme.
   ============================================================ */
FILMS['position']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.045,'01-sur-sous':9.01,'02-devant':8.115,'03-question':17.88,'03b-reponse':13.66,'04-question':21.2,'04b-reponse':17.025,'05-appris':9.925,'06-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-sur-sous':1.4,'02-devant':1.8,'03-question':10.4,'03b-reponse':2.6,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tDen=m0('Denis'), tQq=m0('quelque'), tObj=m0('objets');
  const m1=m('01-sur-sous'), tCha=m1('chapeau'), tLit=m1('lit'), tPose=m1('posé'), tEtLa=m1('Et'), tPan=m1('pantoufles'), tSous=m1('sous');
  const m2=m('02-devant'), tVal=m2('valise'), tEnt=m2('entier'), tGui=m2('guitare'), tCac=m2('cache');
  const mq=m('03-question'), cq1=['livre','ballon',"l'ours"].map(w=>mq(w));
  const mr=m('03b-reponse'), tOur=mr("L'ours"), tCa1=mr('cache'), tLiv=mr('livre'), tBal=mr('ballon'), tJe=mr('Je'), tTro=mr('trouvé'), tPet=mr('petit');
  const mq2=m('04-question'), tD1=mq2('lampe',2), tD2=mq2('vase',2), tPuis=mq2('Puis'), cq2=['chapeau','réveil','livre'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tLam=ms('lampe'), tVas=ms('vase'), tRev=ms('réveil'), tDri=ms('Dring'), tLi2=ms('livre'), tLa2=ms('lampe',2), tCh2=ms('chapeau'), tVa2=ms('vase',2);
  const mA=m('05-appris'), tSu=mA('Sur'), tSo=mA('sous'), tDv=mA('devant'), tDe=mA('derrière'), tEn=mA('entre'), tAv=mA('avec');
  const finTitre=tDen-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe HO) ---------- */
  const forme=(c,f,s,w,fn)=>{ c.beginPath(); fn(c); if(f){ c.fillStyle=f; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const RS=1.6;
  /* un objet = une image ; [x0, y0, w, h] = son cadre autour de (0, 0), le milieu de sa base ; or, blanc = sa silhouette élargie */
  function spriteHO(dessin,[x0,y0,w,h]){ const M=26, im=document.createElement('canvas'); im.width=Math.ceil((w+2*M)*RS); im.height=Math.ceil((h+2*M)*RS); const d=im.getContext('2d'); d.setTransform(RS,0,0,RS,(M-x0)*RS,(M-y0)*RS); d.lineJoin='round'; d.lineCap='round'; dessin(d);
    const bord=(coul,ep)=>{ const b=document.createElement('canvas'); b.width=im.width; b.height=im.height; const e=b.getContext('2d'); for(let k=0;k<28;k++) e.drawImage(im,Math.cos(k*PI/14)*ep*RS,Math.sin(k*PI/14)*ep*RS); e.globalCompositeOperation='source-in'; e.fillStyle=coul; e.fillRect(0,0,b.width,b.height); return b; };
    return {im,or:bord('#ffd43b',12),blanc:bord('#ffffff',7),cadre:[x0-M,y0-M,im.width/RS,im.height/RS],boite:[x0,y0,w,h]}; }
  function poser(c,S,x,y,s=1,{a=0,lueur=0,alpha=1,blanc=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); const B=S.cadre;
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ff9d00'; c.shadowBlur=36; c.drawImage(S.or,...B); c.restore(); }
    if(blanc>.01){ c.save(); c.globalAlpha*=Math.min(1,blanc); c.drawImage(S.blanc,...B); c.restore(); }
    c.globalAlpha*=alpha; c.drawImage(S.im,...B); c.restore(); }
  const ombre=(c,x,y,w,h=14,k=.24)=>{ c.fillStyle=`rgba(60,34,12,${k})`; c.beginPath(); c.ellipse(x,y,w,h,0,0,7); c.fill(); };

  /* ---------- les objets oubliés ---------- */
  const livre=(k,b,clair)=>spriteHO(c=>{ forme(c,'#fff8e6','#8a6d3b',4,boite(-70,-196,150,190,6)); c.strokeStyle='#d8c39a'; c.lineWidth=2.5; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-60,-14+i*3.4); c.lineTo(76,-14+i*3.4); c.stroke(); }
    forme(c,k,b,6,boite(-80,-206,150,192,8)); forme(c,b,null,0,boite(-80,-206,26,192,6)); forme(c,k,b,6,boite(-80,-14,154,11,4)); forme(c,clair,null,0,boite(-38,-186,92,152,8));
    c.save(); c.translate(8,-112); forme(c,k,b,4,d=>{ for(let i=0;i<10;i++){ const r=i%2?15:35, a=-PI/2+i*PI/5; i?d.lineTo(r*Math.cos(a),r*Math.sin(a)):d.moveTo(r*Math.cos(a),r*Math.sin(a)); } d.closePath(); }); c.restore(); },[-84,-210,168,210]);
  const LIVRE1=livre('#f76fa5','#8f1d52','#ffe3ef'), LIVRE2=livre('#37b24d','#17612a','#d9f7df');
  const BALLON=spriteHO(c=>{ const r=100; c.translate(0,-r); forme(c,'#ffffff',null,0,ell(0,0,r)); c.save(); c.beginPath(); c.arc(0,0,r,0,7); c.clip();
      for(const [k,a,b] of [['#f03e3e',-1.02,-.52],['#ffd43b',-.14,.36],['#f03e3e',.72,1.2]]){ c.fillStyle=k; c.beginPath(); c.moveTo(-r*.2,-r*.95); c.quadraticCurveTo(a*r*1.45,0,-r*.05,r*1.02); c.lineTo(r*.05,r*1.02); c.quadraticCurveTo(b*r*1.45,0,-r*.12,-r*.95); c.closePath(); c.fill(); }
      const g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.45,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(90,20,20,.28)'); c.fillStyle=g; c.fillRect(-r,-r,2*r,2*r); c.restore();
      forme(c,'#ffffff','#8f1111',4,ell(-r*.16,-r*.86,r*.15,r*.08)); forme(c,null,'#8f1111',6,ell(0,0,r)); },[-104,-204,208,208]);
  /* l'ours en peluche, un bras levé */
  const OURS=spriteHO(c=>{ const B='#c98a4b', F='#6b3e1e', L='#f0d2a8', E=(x,y,rx,ry,k=B,a=0)=>forme(c,k,F,6,ell(x,y,rx,ry,a));
    E(-88,-150,26,52,B,.5); E(100,-196,27,56,B,.62); forme(c,L,null,0,ell(119,-228,14,15,.6));
    E(0,-112,84,92); forme(c,L,null,0,ell(0,-106,50,60)); for(const d of [-1,1]){ E(d*56,-32,38,32); forme(c,L,null,0,ell(d*58,-28,20,17)); }
    for(const d of [-1,1]){ E(d*62,-316,30,30); forme(c,L,null,0,ell(d*62,-315,15,15)); } E(0,-254,84,76); forme(c,L,'#b98a55',3,ell(0,-230,38,30));
    forme(c,'#2b2b33',null,0,ell(0,-246,13,9)); for(const d of [-1,1]){ forme(c,'#2b2b33',null,0,ell(d*33,-268,9.5)); forme(c,'#fff',null,0,ell(d*33+3,-271,3.4)); forme(c,'rgba(255,120,110,.4)',null,0,ell(d*54,-238,11)); }
    c.strokeStyle='#2b2b33'; c.lineWidth=4.5; c.beginPath(); c.arc(-9,-232,9,.2,PI-.5); c.stroke(); c.beginPath(); c.arc(9,-232,9,.5,PI-.2); c.stroke();
    forme(c,'#3b8ef0','#0b4a8f',4,d=>{ d.moveTo(0,-178); d.lineTo(-40,-198); d.lineTo(-40,-158); d.closePath(); d.moveTo(0,-178); d.lineTo(40,-198); d.lineTo(40,-158); d.closePath(); }); forme(c,'#3b8ef0','#0b4a8f',4,ell(0,-178,11)); },[-124,-350,276,354]);
  const PAILLE=spriteHO(c=>{ const calotte=d=>{ d.moveTo(-84,-30); d.bezierCurveTo(-82,-150,82,-150,84,-30); d.quadraticCurveTo(0,-8,-84,-30); d.closePath(); }; forme(c,'#f4cf7a','#a87420',6,ell(0,-24,150,22)); forme(c,'#f8dc97','#a87420',6,calotte);
    c.save(); c.beginPath(); calotte(c); c.clip(); c.strokeStyle='rgba(168,116,32,.45)'; c.lineWidth=3; for(let k=-8;k<=8;k++){ c.beginPath(); c.moveTo(k*17-40,-10); c.lineTo(k*17+30,-140); c.moveTo(k*17+40,-10); c.lineTo(k*17-30,-140); c.stroke(); } forme(c,'#ff6b9d',null,0,d=>{ d.moveTo(-100,-62); d.quadraticCurveTo(0,-38,100,-62); d.lineTo(100,-30); d.quadraticCurveTo(0,-6,-100,-30); d.closePath(); }); c.restore();
    forme(c,'#ff6b9d','#a61e5a',4,d=>{ d.moveTo(70,-44); d.lineTo(116,-62); d.lineTo(108,-42); d.lineTo(118,-20); d.closePath(); }); forme(c,'#ff6b9d','#a61e5a',4,ell(70,-42,12,10)); },[-154,-126,308,128]);
  const PANTOUFLES=spriteHO(c=>{ for(const [x,y] of [[82,-16],[-74,0]]){ c.save(); c.translate(x,y); forme(c,'#0b6573','#063f48',5,boite(-76,-18,152,18,9)); forme(c,'#8ce0ea','#0b6573',5,ell(34,-26,42,13)); forme(c,'#22b8cf','#0b6573',6,d=>{ d.moveTo(18,-16); d.bezierCurveTo(16,-86,-66,-86,-78,-34); d.quadraticCurveTo(-82,-14,-66,-14); d.closePath(); });
      forme(c,'#fff','#8aa4a8',4,d=>{ for(let k=0;k<7;k++){ const a=k*2*PI/7; d.moveTo(-18+13*Math.cos(a),-74+11*Math.sin(a)); d.arc(-28+13*Math.cos(a),-74+11*Math.sin(a),10,0,2*PI); } }); forme(c,'#fff',null,0,ell(-28,-74,17,15)); c.restore(); } },[-158,-116,320,120]);
  const VALISE=spriteHO(c=>{ for(const [k,w] of [['#5c3317',22],['#a9643a',12]]) forme(c,null,k,w,d=>{ d.moveTo(-56,-256); d.lineTo(-56,-288); d.quadraticCurveTo(0,-312,56,-288); d.lineTo(56,-256); });
    forme(c,'#f59f00','#7a4300',8,boite(-190,-258,380,246,26)); forme(c,'rgba(255,255,255,.25)',null,0,boite(-176,-246,352,24,12)); forme(c,null,'rgba(122,67,0,.55)',5,d=>{ d.moveTo(-188,-196); d.lineTo(188,-196); });
    for(const x of [-128,96]) forme(c,'#a9643a','#5c3317',5,boite(x,-258,34,246,4)); for(const x of [-111,113]) forme(c,'#ffe066','#7a4300',4,boite(x-20,-150,40,30,5)); for(const d of [-150,150]) forme(c,'#495057','#212529',4,boite(d-20,-14,40,13,6));
    /* deux autocollants : un soleil, un cœur */ c.save(); c.translate(-36,-92); forme(c,'#fff','#adb5bd',3,ell(0,0,38)); forme(c,'#ff922b',null,0,ell(0,0,16)); c.strokeStyle='#ff922b'; c.lineWidth=5; for(let k=0;k<8;k++){ const a=k*PI/4; c.beginPath(); c.moveTo(22*Math.cos(a),22*Math.sin(a)); c.lineTo(30*Math.cos(a),30*Math.sin(a)); c.stroke(); } c.restore();
    c.save(); c.translate(48,-112); c.rotate(.2); forme(c,'#e64980','#8f1d52',4,d=>{ d.moveTo(0,26); d.bezierCurveTo(-46,-8,-24,-38,0,-14); d.bezierCurveTo(24,-38,46,-8,0,26); d.closePath(); }); c.restore(); },[-196,-318,392,318]);
  /* la guitare, debout : le bas de la caisse en (0, 0), la tête en haut */
  const caisseHO=d=>{ d.moveTo(-20,-330); d.bezierCurveTo(-120,-350,-124,-230,-78,-206); d.bezierCurveTo(-168,-170,-160,0,0,-3); d.bezierCurveTo(160,0,168,-170,78,-206); d.bezierCurveTo(124,-230,120,-350,20,-330); };
  const GUITARE=spriteHO(c=>{ forme(c,'#e3a24f','#6b3e12',7,d=>{ caisseHO(d); d.closePath(); }); forme(c,'rgba(255,255,255,.22)',null,0,ell(-72,-90,22,56,.35));
    forme(c,'#4a2a12','#6b3e12',5,ell(0,-188,40)); forme(c,'#4a2a12','#2b1708',4,boite(-52,-82,104,20,5)); forme(c,'#7a4a22','#3b210c',5,boite(-19,-640,38,420,4)); c.strokeStyle='#e9d8a6'; c.lineWidth=3; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(-17,-616+k*36); c.lineTo(17,-616+k*36); c.stroke(); }
    forme(c,'#5c3317','#2b1708',5,d=>{ d.moveTo(-22,-634); d.lineTo(-36,-740); d.quadraticCurveTo(0,-760,36,-740); d.lineTo(22,-634); d.closePath(); }); for(const g of [-1,1]) for(const y of [-722,-692,-662]) forme(c,'#ffe066','#7a4300',3,ell(g*42,y,9,8));
    c.strokeStyle='#f8f9fa'; c.lineWidth=2.4; for(const x of [-11,-4,4,11]){ c.beginPath(); c.moveTo(x,-736); c.lineTo(x,-74); c.stroke(); } },[-150,-756,300,756]);
  const LAMPE=spriteHO(c=>{ forme(c,'#e8590c','#7a2d00',6,ell(0,-14,62,13)); forme(c,'#ff922b','#7a2d00',6,d=>{ d.moveTo(-16,-18); d.bezierCurveTo(-60,-60,-46,-120,-10,-136); d.lineTo(10,-136); d.bezierCurveTo(46,-120,60,-60,16,-18); d.closePath(); }); forme(c,'rgba(255,255,255,.35)',null,0,ell(-20,-84,8,22,.15));
    forme(c,'#fff0b3','#a07400',6,d=>{ d.moveTo(-52,-270); d.lineTo(52,-270); d.lineTo(96,-136); d.quadraticCurveTo(0,-120,-96,-136); d.closePath(); }); c.strokeStyle='rgba(160,116,0,.35)'; c.lineWidth=4; for(const k of [-.5,0,.5]){ c.beginPath(); c.moveTo(k*76,-264); c.lineTo(k*130,-150); c.stroke(); } forme(c,'#f7cf4a',null,0,d=>{ d.moveTo(-88,-152); d.quadraticCurveTo(0,-136,88,-152); d.lineTo(92,-139); d.quadraticCurveTo(0,-123,-92,-139); d.closePath(); }); },[-100,-274,200,274]);
  const REVEIL=spriteHO(c=>{ for(const g of [-1,1]) forme(c,'#8f1111','#5c0a0a',4,d=>{ d.moveTo(g*46,-34); d.lineTo(g*66,-34); d.lineTo(g*82,-3); d.lineTo(g*62,-3); d.closePath(); });
    c.strokeStyle='#495057'; c.lineWidth=9; c.beginPath(); c.moveTo(0,-196); c.lineTo(0,-222); c.stroke(); for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*44,-186); c.lineTo(g*52,-200); c.stroke(); } forme(c,'#adb5bd','#495057',4,boite(-16,-238,32,20,8));
    for(const g of [-1,1]){ c.save(); c.translate(g*54,-200); c.rotate(g*.55); forme(c,'#ffd43b','#7a4300',5,d=>{ d.arc(0,6,36,PI,0); d.closePath(); }); forme(c,'#7a4300',null,0,ell(0,-33,7)); c.restore(); }
    forme(c,'#f03e3e','#8f1111',7,ell(0,-104,96)); forme(c,'#fffdf5','#8f1111',5,ell(0,-104,72)); c.strokeStyle='#343a40'; for(let k=0;k<12;k++){ const a=k*PI/6, r=k%3?58:52; c.lineWidth=k%3?4:8; c.beginPath(); c.moveTo(r*Math.cos(a),-104+r*Math.sin(a)); c.lineTo(63*Math.cos(a),-104+63*Math.sin(a)); c.stroke(); }
    c.lineWidth=10; c.beginPath(); c.moveTo(0,-104); c.lineTo(-22,-126); c.stroke(); c.lineWidth=7; c.beginPath(); c.moveTo(0,-104); c.lineTo(30,-146); c.stroke(); forme(c,'#f03e3e','#343a40',4,ell(0,-104,9)); },[-104,-242,208,244]);
  const VASE=spriteHO(c=>{ const fl=(x,y,k)=>{ for(let j=0;j<6;j++) forme(c,k,'rgba(80,20,60,.55)',3,ell(x+19*Math.cos(j*PI/3),y+19*Math.sin(j*PI/3),14)); forme(c,'#ffd43b','#a86f00',3,ell(x,y,11)); }; c.strokeStyle='#2f9e44'; c.lineWidth=8; for(const [x,y] of [[-56,-222],[58,-226],[2,-254]]){ c.beginPath(); c.moveTo(0,-136); c.quadraticCurveTo(x*.35,-190,x,y); c.stroke(); } forme(c,'#51cf66','#2b8a3e',4,ell(-34,-172,10,24,-.7)); forme(c,'#51cf66','#2b8a3e',4,ell(36,-174,10,24,.7));
    fl(-58,-228,'#ff8fc0'); fl(60,-230,'#ffffff'); fl(2,-256,'#c084fc'); forme(c,'#3b8ef0','#0b4a8f',7,d=>{ d.moveTo(-36,-152); d.lineTo(36,-152); d.bezierCurveTo(20,-118,86,-104,78,-56); d.quadraticCurveTo(72,-14,40,-3); d.lineTo(-40,-3); d.quadraticCurveTo(-72,-14,-78,-56); d.bezierCurveTo(-86,-104,-20,-118,-36,-152); d.closePath(); });
    c.strokeStyle='#e7f5ff'; c.lineWidth=7; c.beginPath(); for(let k=0;k<=12;k++){ const x=-66+k*11, y=-56+(k%2?-12:12); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); forme(c,'rgba(255,255,255,.35)',null,0,ell(-44,-84,8,16,.5)); },[-100,-294,200,294]);
  const CHAPEAU=spriteHO(c=>{ const calotte=d=>{ d.moveTo(-72,-36); d.bezierCurveTo(-78,-120,-66,-166,-34,-160); d.quadraticCurveTo(0,-142,34,-160); d.bezierCurveTo(66,-166,78,-120,72,-36); d.closePath(); }; forme(c,'#8d5a3a','#3b210c',6,calotte); c.save(); c.beginPath(); calotte(c); c.clip(); forme(c,'#343a40',null,0,boite(-90,-74,180,36,0)); forme(c,'rgba(255,255,255,.16)',null,0,ell(-40,-116,12,34,.1)); c.restore();
    forme(c,'#8d5a3a','#3b210c',6,d=>{ d.moveTo(-122,-34); d.quadraticCurveTo(-108,-50,-74,-42); d.quadraticCurveTo(0,-30,74,-42); d.quadraticCurveTo(108,-50,122,-34); d.quadraticCurveTo(100,-4,0,-3); d.quadraticCurveTo(-100,-4,-122,-34); d.closePath(); }); },[-126,-168,252,168]);
  /* le fauteuil, base en (0, 0) */
  const FAUTEUIL=spriteHO(c=>{ const K0='#3f78c9', B='#173a73', K1='#5c93df'; for(const x of [-262,224]) forme(c,'#7a4a22','#3b210c',5,d=>{ d.moveTo(x,-44); d.lineTo(x+38,-44); d.lineTo(x+30,-3); d.lineTo(x+8,-3); d.closePath(); });
    forme(c,K0,B,8,d=>{ d.moveTo(-216,-220); d.lineTo(-224,-520); d.bezierCurveTo(-226,-610,-120,-606,0,-608); d.bezierCurveTo(120,-606,226,-610,224,-520); d.lineTo(216,-220); d.closePath(); }); forme(c,K1,null,0,d=>{ d.moveTo(-180,-330); d.lineTo(-186,-510); d.bezierCurveTo(-186,-574,-100,-570,0,-572); d.bezierCurveTo(100,-570,186,-574,186,-510); d.lineTo(180,-330); d.closePath(); });
    for(const x of [-94,0,94]) forme(c,'#ffd43b',B,4,ell(x,-540,10)); forme(c,K0,B,8,boite(-260,-226,520,190,18)); forme(c,K1,B,7,boite(-204,-336,408,118,30)); forme(c,'rgba(255,255,255,.2)',null,0,boite(-180,-326,360,18,9));
    for(const g of [-1,1]){ c.save(); c.scale(g,1); forme(c,K0,B,8,d=>{ d.moveTo(196,-36); d.lineTo(196,-350); d.bezierCurveTo(196,-424,300,-424,300,-350); d.lineTo(296,-36); d.closePath(); }); forme(c,K1,B,5,ell(248,-352,28)); c.restore(); } },[-306,-614,612,616]);

  /* ---------- la chambre ---------- */
  function murSol(c,y=760){ c.fillStyle='#d5ece6'; c.fillRect(0,0,1920,y); c.fillStyle='#c6e3dc'; for(let x=20;x<1920;x+=120) c.fillRect(x,0,60,y); c.fillStyle='#ffffff'; c.fillRect(0,y-46,1920,46); c.fillStyle='#b9cfc9'; c.fillRect(0,y-50,1920,6); c.fillRect(0,y-5,1920,5);
    const g=c.createLinearGradient(0,y,0,1080); g.addColorStop(0,'#cf9a63'); g.addColorStop(1,'#e5b981'); c.fillStyle=g; c.fillRect(0,y,1920,1080-y); c.strokeStyle='rgba(120,72,30,.35)'; c.lineWidth=4; for(let k=-10;k<=10;k++){ c.beginPath(); c.moveTo(960+k*130,y); c.lineTo(960+k*230,1080); c.stroke(); } }
  function tapis(c,x,y,rx,ry,k='#f7d6e0',b='#c9688a'){ forme(c,k,b,8,ell(x,y,rx,ry)); forme(c,null,b,4,ell(x,y,rx*.88,ry*.82)); }
  function tableau(c,x,y,w,h){ forme(c,'#c98a3f','#6b3e12',5,boite(x,y,w,h,6)); c.save(); c.beginPath(); c.rect(x+16,y+16,w-32,h-32); c.clip(); c.fillStyle='#8fd0f5'; c.fillRect(x,y,w,h); forme(c,'#ffd43b',null,0,ell(x+w*.72,y+h*.34,h*.1)); forme(c,'#5fb878',null,0,ell(x+w*.3,y+h*1.02,w*.46,h*.42)); forme(c,'#7fce8f',null,0,ell(x+w*.8,y+h*1.06,w*.44,h*.36)); c.restore(); forme(c,null,'#6b3e12',4,d=>d.rect(x+16,y+16,w-32,h-32)); }
  function fenetre(c,x,y,w,h){ forme(c,'#ffffff','#9db8b2',6,boite(x,y,w,h,6)); c.save(); c.beginPath(); c.rect(x+18,y+18,w-36,h-36); c.clip(); const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#6cc0f5'); g.addColorStop(1,'#dff3ff'); c.fillStyle=g; c.fillRect(x,y,w,h); c.fillStyle='#fff'; for(const [u,v,r] of [[.2,.24,26],[.3,.2,34],[.42,.25,26]]){ c.beginPath(); c.arc(x+u*w,y+v*h,r,0,7); c.fill(); }
      /* la ville */ [[-.02,.22,.5,'#f4b183'],[.2,.2,.64,'#f7d08a'],[.4,.24,.42,'#e89aa0'],[.64,.2,.58,'#c3b1e1'],[.84,.2,.46,'#f4b183']].forEach(([u,l,v,k])=>{ c.fillStyle=k; c.fillRect(x+u*w,y+h*(1-v),l*w,h*v); c.fillStyle='rgba(255,255,255,.75)'; for(let a=0;a<2;a++) for(let b=0;b<6;b++) c.fillRect(x+u*w+l*w*(.2+a*.38),y+h*(1-v)+18+b*46,l*w*.2,24); }); c.restore();
    c.strokeStyle='#ffffff'; c.lineWidth=14; c.beginPath(); c.moveTo(x+w/2,y+10); c.lineTo(x+w/2,y+h-10); c.moveTo(x+10,y+h*.42); c.lineTo(x+w-10,y+h*.42); c.stroke(); }
  /* la tringle, et un rideau qui tombe jusqu'au sol */
  function tringle(c,x0,x1,y){ c.lineCap='round'; for(const [k,w] of [['#6b3e12',20],['#c98a3f',12]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); } for(const x of [x0,x1]) forme(c,'#c98a3f','#6b3e12',5,ell(x,y,17)); c.lineCap='butt'; }
  function rideau(c,x0,x1,y0,y1){ const n=Math.max(2,Math.round((x1-x0)/62)), p=(x1-x0)/n; const bord=()=>{ c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y0); c.lineTo(x1,y1); for(let k=n;k>0;k--) c.quadraticCurveTo(x0+(k-.5)*p,y1+16,x0+(k-1)*p,y1); c.closePath(); }; c.save(); bord(); c.save(); c.clip();
      for(let k=0;k<n;k++){ const x=x0+k*p, g=c.createLinearGradient(x,0,x+p,0); g.addColorStop(0,'#9c2f52'); g.addColorStop(.45,'#dd6a8b'); g.addColorStop(1,'#9c2f52'); c.fillStyle=g; c.fillRect(x-.5,y0,p+1,y1-y0+30); } c.fillStyle='#ffd98a'; for(let k=0;k<n;k++) for(let j=0;j<6;j++){ c.beginPath(); c.arc(x0+(k+.45)*p,y0+70+j*((y1-y0-60)/6)+(k%2)*46,9,0,7); c.fill(); } c.restore();
    c.strokeStyle='#5f1730'; c.lineWidth=6; bord(); c.stroke(); c.restore(); for(let k=0;k<=n;k++) forme(c,null,'#6b3e12',6,ell(x0+4+k*(x1-x0-8)/n,y0-8,10,13)); }

  /* ---------- le lit, vu de côté : base en (0, 0), de -520 à 520 ; le dessous est vide ; LITH = le dessus du drap ---------- */
  const LITH=-336;
  function litHO(c,x,y,s,{fait=false,noir=.42,dessous=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; ombre(c,0,4,540,22);
    /* dessous, au fond : dans l'ombre */ c.fillStyle=`rgba(40,24,30,${noir})`; c.fillRect(-484,-176,968,160); if(dessous) dessous();
    forme(c,'#a9643a','#4d2c12',7,d=>{ d.moveTo(-520,0); d.lineTo(-520,-520); d.quadraticCurveTo(-520,-560,-496,-560); d.quadraticCurveTo(-470,-560,-470,-520); d.lineTo(-470,0); d.closePath(); }); forme(c,'#a9643a','#4d2c12',7,boite(470,-400,50,400,16));
    forme(c,'#ffffff','#8fa3b5',6,boite(-468,LITH,936,122,26)); forme(c,'#eef4fa',null,0,boite(-460,-262,920,40,18)); forme(c,'#c07a48','#4d2c12',7,boite(-474,-228,948,56,10));
    /* l'oreiller */ c.save(); c.translate(-350,LITH-6); c.rotate(fait?0:-.12); forme(c,'#fdf6e3','#b59f73',6,d=>{ d.moveTo(-96,0); d.quadraticCurveTo(-120,-44,-92,-84); d.quadraticCurveTo(0,-104,92,-84); d.quadraticCurveTo(120,-44,96,0); d.quadraticCurveTo(0,14,-96,0); d.closePath(); }); c.strokeStyle='rgba(181,159,115,.6)'; c.lineWidth=4; c.beginPath(); c.moveTo(-70,-20); c.quadraticCurveTo(0,-8,70,-22); c.stroke(); c.restore();
    const pois=L=>{ c.fillStyle='#e5dbff'; for(const [a,b] of L){ c.beginPath(); c.arc(a,b,11,0,7); c.fill(); } };
    if(fait){ forme(c,'#b197fc','#4a2aa8',7,d=>{ d.moveTo(-190,LITH-14); d.lineTo(440,LITH-14); d.quadraticCurveTo(476,LITH-8,474,-300); d.lineTo(474,-196); d.quadraticCurveTo(140,-184,-190,-196); d.closePath(); }); forme(c,'#ffffff','#8fa3b5',5,d=>{ d.moveTo(-226,LITH-16); d.lineTo(-150,LITH-16); d.lineTo(-150,-194); d.lineTo(-226,-198); d.closePath(); }); pois(Array.from({length:12},(_,k)=>[-90+(k%6)*96+Math.floor(k/6)*46,-302+Math.floor(k/6)*62])); }
    else { /* la couette en boule, au pied du lit */ c.strokeStyle='rgba(143,163,181,.7)'; c.lineWidth=5; for(const [a,b,d,e] of [[-220,-322,-130,-312],[-60,-318,20,-326],[-160,-296,-40,-290]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+d)/2,b+14,d,e); c.stroke(); }
      forme(c,'#b197fc','#4a2aa8',7,d=>{ d.moveTo(190,LITH+4); d.bezierCurveTo(170,-410,240,-470,296,-430); d.bezierCurveTo(330,-490,430,-480,440,-410); d.bezierCurveTo(490,-400,484,-330,474,-300); d.lineTo(470,-150); d.quadraticCurveTo(430,-128,396,-156); d.quadraticCurveTo(350,-130,312,-168); d.quadraticCurveTo(272,-160,260,-230); d.quadraticCurveTo(204,-270,190,LITH+4); d.closePath(); });
      c.strokeStyle='rgba(74,42,168,.6)'; c.lineWidth=5; for(const [a,b,u,v,d,e] of [[296,-430,276,-370,304,-320],[440,-410,400,-370,404,-300],[260,-300,324,-250,330,-190],[396,-156,410,-210,400,-250]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(u,v,d,e); c.stroke(); } pois([[238,-380],[356,-420],[430,-350],[300,-260],[372,-300],[430,-230],[350,-200],[236,-310]]); }
    c.restore(); }

  /* ---------- Denis, employé d'hôtel : pieds en (x, y) ; draps = la pile, tenue par les deux bras ; coucou = il fait signe ---------- */
  function denis(c,x,y,s,T,{draps=true,coucou=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; ombre(c,0,2,104,15); const h=1.5*Math.sin(T*2.1), PEAU='#8d5a3a', BP='#4d2c12';
    for(const g of [-1,1]){ forme(c,'#2b3553','#141a30',5,d=>{ d.moveTo(g*8,-250); d.lineTo(g*58,-250); d.lineTo(g*50,-14); d.lineTo(g*12,-14); d.closePath(); }); forme(c,'#212529','#000',3,d=>{ d.ellipse(g*36,-6,33,20,0,PI,0); d.closePath(); }); }
    const manche=(A,B,C)=>{ c.lineCap='round'; for(const [k,w] of [['#7d8fa3',48],['#ffffff',37]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...A); c.quadraticCurveTo(...B,...C); c.stroke(); } c.lineCap='butt'; };
    const main=(u,v)=>forme(c,PEAU,BP,5,ell(u,v,21,20));
    manche([-56,-420],[-126,-350],draps?[-106,-300]:[-94,-270]); if(draps) manche([56,-420],[126,-350],[106,-300]);
    /* chemise, gilet rouge, boutons dorés, nœud papillon */ forme(c,'#ffffff','#7d8fa3',5,boite(-70,-450,140,120,30)); forme(c,'#c92a2a','#6b0f0f',6,d=>{ d.moveTo(-68,-440); d.lineTo(-26,-448); d.lineTo(0,-372); d.lineTo(26,-448); d.lineTo(68,-440); d.lineTo(66,-232); d.lineTo(10,-222); d.lineTo(0,-238); d.lineTo(-10,-222); d.lineTo(-66,-232); d.closePath(); }); for(const v of [-340,-300,-262]) forme(c,'#ffd43b','#7a4300',3,ell(0,v,8));
    forme(c,'#212529','#000',3,d=>{ d.moveTo(0,-436); d.lineTo(-28,-450); d.lineTo(-28,-420); d.closePath(); d.moveTo(0,-436); d.lineTo(28,-450); d.lineTo(28,-420); d.closePath(); });
    if(!draps){ main(-92,-250); const v=16*Math.sin(T*8)*coucou, u=mel(94,138+v,coucou), w=mel(-270,-540,coucou); manche([56,-420],[mel(126,150,coucou),mel(-350,-430,coucou)],[u,w]); main(u,w+mel(20,-14,coucou)); if(coucou>.5) for(const k of [-1.5,-.5,.5,1.5]) forme(c,PEAU,BP,4,boite(u-6+k*12.5,w-68+Math.abs(k)*5,12,44,6)); }
    /* la tête, le calot */ c.save(); c.translate(0,h); for(const g of [-1,1]) forme(c,PEAU,BP,4,ell(g*62,-508,11,15)); forme(c,PEAU,BP,5,ell(0,-512,62,64)); forme(c,'#2b1a12',null,0,d=>{ d.moveTo(-63,-510); d.quadraticCurveTo(-70,-562,-42,-574); d.lineTo(42,-574); d.quadraticCurveTo(70,-562,63,-510); d.quadraticCurveTo(52,-548,0,-550); d.quadraticCurveTo(-52,-548,-63,-510); d.closePath(); });
    forme(c,'#c92a2a','#6b0f0f',5,d=>{ d.moveTo(-50,-556); d.lineTo(-44,-616); d.quadraticCurveTo(0,-628,44,-616); d.lineTo(50,-556); d.quadraticCurveTo(0,-572,-50,-556); d.closePath(); }); c.strokeStyle='#ffd43b'; c.lineWidth=9; c.beginPath(); c.moveTo(-47,-566); c.quadraticCurveTo(0,-582,47,-566); c.stroke();
    for(const g of [-1,1]){ forme(c,'#fff',BP,2.5,ell(g*23,-514,13,14)); forme(c,'#212529',null,0,ell(g*23+1,-512,7.5)); forme(c,'#fff',null,0,ell(g*23+4,-515,2.6)); c.strokeStyle='#2b1a12'; c.lineWidth=5; c.beginPath(); c.arc(g*23,-522,17,PI*1.22,PI*1.78); c.stroke(); } forme(c,'#74452a',null,0,ell(0,-494,9,7));
    forme(c,'#ffffff',BP,4,d=>{ d.arc(0,-482,22,.15,PI-.15); d.closePath(); }); c.restore();
    if(draps){ /* la pile est posée sur les avant-bras ; les mains la tiennent, les doigts devant */ [['#ffffff','#7d8fa3'],['#a5d8ff','#3a78a8'],['#ffffff','#7d8fa3'],['#ffec99','#a88a1f']].forEach(([k,b],i)=>{ const v=-312-i*29, w=108-i*3; forme(c,k,b,5,boite(-w,v,2*w,30,13)); c.save(); c.globalAlpha=.5; c.strokeStyle=b; c.lineWidth=3; c.beginPath(); c.moveTo(-w+16,v+15); c.lineTo(w-26,v+15); c.stroke(); c.restore(); });
      for(const g of [-1,1]){ manche([g*112,-300],[g*108,-264],[g*66,-262]); forme(c,PEAU,BP,5,ell(g*46,-266,23,19)); for(let k=0;k<4;k++) forme(c,PEAU,BP,4,boite(g*46-22+k*11.5,-300,12,32,6)); } }
    c.restore(); }

  /* ---------- la toile de devant : elle passe devant Ti Margo ---------- */
  const toileAV=document.createElement('canvas'); toileAV.pleinGF=true; toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;display:none;'; document.body.append(toileAV); const av=toileAV.getContext('2d');

  /* ---------- 00 et 06 : toute la chambre ---------- */
  const LIT0=[440,950,.8];
  const chambre=fait=>decorGF(c=>{ murSol(c,740); tableau(c,190,150,330,230); fenetre(c,800,120,400,470); tringle(c,700,1300,92); rideau(c,716,824,100,742); rideau(c,1176,1284,100,742); tapis(c,1190,985,560,80);
    litHO(c,...LIT0,{fait,noir:.34}); ombre(c,1690,942,215,18); poser(c,FAUTEUIL,1690,942,.74); },true);
  const CH0=chambre(false), CH1=chambre(true);
  function accroche(c,T){ CH0(c); poser(c,PAILLE,LIT0[0]+10,LIT0[1]+(LITH+14)*.8,.8); denis(c,985,1000,1.04,T); [[450,520],[770,330],[1690,380]].forEach(([x,y],i)=>demandeCT(c,x,y,56,zoom(T,tQq+i*.32,.35)*(1-passe(T,tObj+1.7,tObj+2.1)))); }
  function finale(c,T){ CH1(c); const y=LIT0[1]+(LITH-14)*.8; poser(c,OURS,LIT0[0]-20,y+8,.72); poser(c,PAILLE,LIT0[0]+220,y+4,.74); ombre(c,230,1014,150,14); poser(c,VALISE,230,1016,.74); ombre(c,520,1016,74,12); poser(c,BALLON,520,1018,.74); denis(c,985,1000,1.04,T,{draps:false,coucou:1}); }

  /* ---------- 01 : sur le lit, sous le lit ---------- */
  const LIT1=[655,962,1.14], D01=decorGF(c=>{ murSol(c,720); tableau(c,640,110,400,270); },true);
  function scene1(c,T){ D01(c); const vu=passe(T,tEtLa-.1,tEtLa+.7), [x,y,s]=LIT1, X=x+20, lp=Math.max(lumGF(T,tPan,tPan+1.3),lumGF(T,tSous-.1));
    litHO(c,x,y,s,{noir:.5-.34*vu,dessous:()=>{ ombre(c,20/s,6,170,13,.3); poser(c,PANTOUFLES,20/s,8,1,{lueur:lp}); if(vu<1){ c.fillStyle=`rgba(40,24,30,${.45*(1-vu)})`; c.fillRect(-484,-176,968,160); } }});
    const lc=Math.max(lumGF(T,tCha,tLit+.45),lumGF(T,tPose,tEtLa-.4)); ombre(c,X,y+(LITH+14)*s,150,13,.2); poser(c,PAILLE,X,y+(LITH+18)*s,1.12,{lueur:lc}); }

  /* ---------- 02 : devant le rideau, derrière le rideau ---------- */
  const R0=530, R1=1170, D02=decorGF(c=>{ murSol(c,760); fenetre(c,420,130,560,500); tringle(c,384,1240,84); },true), GUI=[906,858,.98,.6];
  function contourGuitare(c,l){ c.save(); c.globalAlpha=l; c.beginPath(); c.rect(R0,94,R1-R0,830); c.clip(); c.translate(GUI[0],GUI[1]); c.rotate(GUI[3]); c.scale(GUI[2],GUI[2]); c.strokeStyle='#ffffff'; c.lineWidth=8; c.setLineDash([22,16]); c.beginPath(); caisseHO(c); c.stroke(); for(const x of [-19,19]){ c.beginPath(); c.moveTo(x,-332); c.lineTo(x,-640); c.stroke(); } c.restore(); }
  function scene2(c,T){ D02(c); const lg=lumGF(T,tGui,tCac-.2), x=lumGF(T,tCac-.1,1e9,.4);
    poser(c,GUITARE,GUI[0],GUI[1],GUI[2],{a:GUI[3],lueur:lg}); rideau(c,R0,R1,94,908);
    if(x>.01){ /* on devine la partie cachée */ c.save(); c.beginPath(); c.rect(R0,94,R1-R0,840); c.clip(); poser(c,GUITARE,GUI[0],GUI[1],GUI[2],{a:GUI[3],alpha:.42*x}); c.restore(); contourGuitare(c,x); }
    const lv=Math.max(lumGF(T,tVal,tEnt-.6),lumGF(T,tEnt-.3,tGui-.5)); ombre(c,728,990,205,18); poser(c,VALISE,728,992,1,{lueur:lv}); denis(c,190,1010,1.04,T); }

  /* ---------- Q1 : le fauteuil ; sur, devant, derrière ---------- */
  const FA=[650,985,1.1], OU=[952,912,.98,.36], LI=[628,985-332*1.1+8,1], BA=[486,1040,1.02];
  const D03=decorGF(c=>{ murSol(c,760); tableau(c,40,120,240,180); tapis(c,650,985,610,92,'#ffe8b8','#d39a35'); },true);
  const TETE=[OU[0]+Math.sin(OU[3])*250*OU[2],OU[1]-Math.cos(OU[3])*250*OU[2]];
  const P1=[{type:'disque',x:LI[0],y:LI[1]-105,t:200},{type:'disque',x:BA[0],y:BA[1]-102,t:208},{type:'disque',x:TETE[0]+16,y:TETE[1],t:210}], O1={dirs:[-2.55,PI-.02,-.5],r:40,ep:10};
  function meubles(c,T,{lo=0,ll=0,lb=0,x=0,ours=null}={}){ const O=ours||{x:OU[0],y:OU[1],a:OU[3]}; if(!ours) ombre(c,OU[0]+40,OU[1]+2,110,13); poser(c,OURS,O.x,O.y,OU[2],{a:O.a,lueur:lo}); ombre(c,FA[0],FA[1]+2,330,20); poser(c,FAUTEUIL,...FA);
    if(x>.01){ /* on devine la partie cachée */ c.save(); c.beginPath(); c.rect(FA[0]-326,300,652,700); c.clip(); poser(c,OURS,O.x,O.y,OU[2],{a:O.a,alpha:.5*x,blanc:.55*x}); c.restore(); }
    poser(c,LIVRE1,...LI,{lueur:ll}); ombre(c,BA[0],BA[1]+2,96,13,.3); poser(c,BALLON,...BA,{lueur:lb}); }
  function question1(c,T){ D03(c); const l=cq1.map(t=>lumGF(T,t,t+1.05)); meubles(c,T,{ll:l[0],lb:l[1],lo:l[2]}); K.pastilles(c,T,0,P1,O1); }
  /* Ti Margo arrive par la gauche, passe derrière le fauteuil, prend l'ours et ressort à droite */
  const T0=tBal+.75, T1=tTro+.05, T2=tTro+.5, T3=tPet+1.25, TMX=T=>T<T1?mel(-220,880,entreE(T,T0,T1)):mel(880,1420,passe(T,T2,T3)), SOLB=918, ECHB=190, marche1=T=>(T>T0&&T<T1)||(T>T2&&T<T3-.05);
  const tient=T=>passe(T,T1,T2);
  function oursQ1(T){ if(T<T1) return null; const u=tient(T); return {x:mel(OU[0],TMX(T)-4,u),y:mel(OU[1],SOLB-64,u),a:mel(OU[3],T>T3?.05*Math.sin((T-T3)*3):0,u)}; }
  function reponse1(c,T){ D03(c); av.clearRect(0,0,1920,1080); meubles(av,T,{lo:lumGF(T,tOur,tLiv-.6),x:lumGF(T,tCa1-.55,tLiv-.6,.4),ll:lumGF(T,tLiv,tBal-.5),lb:lumGF(T,tBal,T0+.1),ours:oursQ1(T)}); if(T<T0+.15) K.pastilles(av,T,0,P1,O1); }

  /* ---------- Q2 : l'étagère, cinq objets à intervalles égaux ---------- */
  const YE=668, XE=[146,393,640,887,1134], OE=[[LIVRE2,1.06],[LAMPE,1],[REVEIL,.98],[VASE,1],[CHAPEAU,1]];
  const D04=decorGF(c=>{ murSol(c,900); ombre(c,640,1040,660,24); /* le meuble : la planche du haut, puis des cases avec des serviettes */ forme(c,'#7a4526','#4d2c12',8,d=>d.rect(18,YE+20,1244,352));
    [[80,['#e7f5ff','#74c0fc']],[486,['#fff9db','#ffd43b']],[880,['#ebfbee','#8ce99a']]].forEach(([x,k])=>{ for(let j=0;j<4;j++) forme(c,k[j%2],'rgba(60,40,30,.6)',4,boite(x+(j%2)*6,YE+276-j*50,316-(j%2)*12,48,20)); });
    for(const [x,w] of [[14,36],[424,30],[820,30],[1230,36]]) forme(c,'#a9643a','#4d2c12',6,d=>d.rect(x,YE+30,w,342)); forme(c,'#a9643a','#4d2c12',7,boite(10,YE+326,1260,46,6)); forme(c,'#c98a55','#4d2c12',8,boite(4,YE,1272,42,8)); forme(c,'rgba(255,255,255,.25)',null,0,boite(16,YE+6,1248,9,4)); tableau(c,500,34,280,196); },true);
  const P2=[4,2,0].map(k=>{ const [S,s]=OE[k], h=-S.boite[1]*s; return {type:'disque',x:XE[k],y:YE-h/2,t:h}; }), O2={dirs:[-PI/2,-PI/2,-PI/2],r:40,ep:8};
  function etagere(c,T,L,sonne=0){ D04(c); OE.forEach(([S,s],k)=>{ const v=k===2?sonne:0; ombre(c,XE[k],YE+4,S.boite[2]*s*.44,8,.3); if(k===1&&L[1]>.02){ const g=c.createRadialGradient(XE[1],YE-190,20,XE[1],YE-190,230); g.addColorStop(0,`rgba(255,240,150,${.8*L[1]})`); g.addColorStop(1,'rgba(255,240,150,0)'); c.fillStyle=g; c.fillRect(XE[1]-230,YE-420,460,420); }
      poser(c,S,XE[k]+4*v*Math.sin(T*52),YE+3-4*v*Math.abs(Math.sin(T*26)),s,{lueur:L[k],a:.05*v*Math.sin(T*45)}); });
    if(sonne>.01){ c.save(); c.strokeStyle='#f03e3e'; c.lineWidth=9; c.lineCap='round'; c.globalAlpha=Math.min(1,sonne); for(const g of [-1,1]) for(const k of [0,1]){ const r=116+k*19+4*Math.sin(T*20), a=.5+.12*k; c.beginPath(); if(g>0) c.arc(XE[2],YE-150,r,-a-.28,-a+.42); else c.arc(XE[2],YE-150,r,PI+a-.42,PI+a+.28); c.stroke(); } c.restore(); } }
  function doigts(c,T){ [[XE[1],tD1,-.1],[XE[3],tD2,.1]].forEach(([x,t,d])=>{ if(T<t-.7||T>tPuis+.6) return; const v=1-passe(T,t-.7,t)+passe(T,tPuis-.1,tPuis+.6); doigtGF(c,x+4,YE-58+640*v,1.02,PI/2+d,{qui:'enfant',manche:d<0?'#ff8787':'#4dabf7'}); }); }
  function question2(c,T){ const l=cq2.map(t=>lumGF(T,t,t+1.05)); etagere(c,T,[l[2],0,l[1],0,l[0]]); doigts(c,T); K.pastilles(c,T,1,P2,O2); }
  function reponse2(c,T){ const la=Math.max(lumGF(T,tLam,tDri+1.1),lumGF(T,tLa2,tCh2-.6)), va=Math.max(lumGF(T,tVas,tDri+1.1),lumGF(T,tVa2)); etagere(c,T,[lumGF(T,tLi2,tCh2-.6),la,lumGF(T,tRev,tDri+1.1),va,lumGF(T,tCh2)],lumGF(T,tDri,tDri+1.15,.08,.2)); K.pastilles(c,T,1,P2,O2); }

  /* ---------- 05 : le même ballon, la même boîte ---------- */
  const PB=[580,60,1310,960], CEL=[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>[PB[0]+34+i*628,PB[1]+34+j*455,614,437]);
  const BOITE=spriteHO(c=>{ forme(c,'#dca765','#7a4a1a',7,boite(-112,-172,224,170,6)); forme(c,'#efc68c',null,0,boite(-106,-166,212,30,4)); forme(c,null,'#7a4a1a',5,d=>{ d.moveTo(-112,-134); d.lineTo(112,-134); }); forme(c,'#c2874a','#7a4a1a',4,boite(-22,-172,44,70,3)); },[-116,-176,232,176]);
  const D05=decorGF(c=>{ murSol(c,820); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); CEL.forEach(([x,y,w,h])=>{ c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); c.fillStyle='#eaf6ff'; c.fillRect(x,y,w,h); c.fillStyle='#bfe3b4'; c.fillRect(x,y+h-120,w,120); c.fillStyle='#9ccf8e'; c.fillRect(x,y+h-120,w,6); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); }); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tSu,tSo-.1),lumGF(T,tSo,tDv-.1),lumGF(T,tDv,tEn-.15),lumGF(T,tEn,tAv+.1)], rb=.72, bz=1.1;
    CEL.forEach(([x,y,w,h],i)=>{ const X=x+w/2, S=y+h-44, l=L[i]; if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      const B=(bx,by,s=bz)=>{ ombre(c,bx,by+1,118*s,12); poser(c,BOITE,bx,by,s); }, b=(bx,by)=>poser(c,BALLON,bx,by,rb,{lueur:l}), o=(bx,by)=>ombre(c,bx,by+2,68,10);
      if(i===0){ B(X,S); b(X,S-170*bz); }
      if(i===1){ /* la boîte pend à une corde, le ballon est par terre, sous elle */ const yb=S-166; c.save(); c.beginPath(); c.rect(x+3,y+3,w-6,h-6); c.clip(); for(const [k,e] of [['#6b3e12',12],['#d9a55c',6]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); c.moveTo(X,y-10); c.lineTo(X,yb-168*bz); c.stroke(); } c.restore(); ombre(c,X,S+2,110,13); poser(c,BOITE,X,yb,bz); b(X,S); }
      if(i===2){ /* devant, puis il roule autour de la boîte et passe derrière */ const u=passe(T,tDe-.42,tDe+.02), bx=X+mel(-52,124,u)+150*Math.sin(u*PI), by=mel(S+30,S-34,u), der=u>.55; if(der){ o(bx,by); b(bx,by); } B(X,S); if(!der){ o(bx,by); b(bx,by); } }
      if(i===3){ B(X-196,S,.9); B(X+196,S,.9); o(X,S); b(X,S); } }); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:1300,sol:1004,ech:184,ry:-.12},lit:{x:1500,sol:1000,ech:186,ry:-.42},rideau:{x:1555,sol:1000,ech:186,ry:-.3},appris:{x:252,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM.appris; if(T>=q2) return TM.cache;
    if(T>=T0-.1) return {x:TMX(T),sol:SOLB,ech:ECHB,ry:T<T1-.1?mel(1.75,1.1,entreE(T,T0,T0+.8)):T>=T2-.1&&T<T3-.1?1.0:T<T2?.3:mel(1.0,-.3,passe(T,T3-.1,T3+.25))};
    if(T>=q1) return TM.cache; if(T>=s2) return TM.rideau; if(T>=s1) return TM.lit; return {...TM.salle,x:mel(1560,1300,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond; toileAV.style.display=!window.MINI&&T>=r1&&T<q2?'block':'none';
    if(T>=f) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){ if(T<1.05){ pasMarche(P,T); return true; }
    if(T>=ap){ g.pouce(); return true; }
    if(T>=r1&&T<q2){ if(marche1(T)) pasMarche(P,T); const u=tient(T); if(u>0){ P.gesteD='ouverte'; P.md.lerp(new THREE.Vector3(.5,1.42,.62),u); P.mg.lerp(new THREE.Vector3(-.5,1.42,.62),u); P.cd.lerp(new THREE.Vector3(.78,1.42,.2),u); P.cg.lerp(new THREE.Vector3(-.78,1.42,.2),u); } return true; }
    if(T>=s1&&T<s2){ /* il se baisse pour regarder sous le lit */ const u=passe(T,tEtLa-.15,tEtLa+.55)*(1-passe(T,s2-1.3,s2-.7)); g.ouvre(); P.hanche-=.34*u; P.tx+=.42*u; P.tetX+=.16*u; P.md.y-=.5*u; P.mg.y-=.45*u; P.cd.y-=.35*u; P.cg.y-=.35*u; return true; }
    if(T>=s2&&T<q1){ g.ouvre(); return true; }
    return false; }

  /* ---------- la carte : les mêmes images que dans la chambre ---------- */
  const css=document.createElement('style'), puce=(S,h,id)=>{ const [,,w,l]=S.cadre, k=h/l, u=document.createElement('canvas'); u.width=330; u.height=222; u.getContext('2d').drawImage(S.im,165-w*k/2,111-h/2,w*k,h); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=[puce(LIVRE1,226,'hoA'),puce(BALLON,222,'hoB'),puce(OURS,238,'hoC')], C2=[puce(CHAPEAU,200,'hoD'),puce(REVEIL,238,'hoE'),puce(LIVRE2,226,'hoF')]; document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:T0+.15,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:ap,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : le fauteuil, le ballon devant, et quelque chose derrière */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-330,-336); c.scale(.86,.86); murSol(c,860); c.restore(); c.lineJoin='round'; tapis(c,500,500,440,54,'#ffe8b8','#d39a35'); demandeCT(c,748,250,98,1); ombre(c,480,510,270,18); poser(c,FAUTEUIL,480,508,.82); ombre(c,300,540,96,12,.3); poser(c,BALLON,300,542,1.02); }
  miniPaysageGS(outils,s1+.5,`Où est-il${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"Les objets oubliés de l'hôtel",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,T0-.1,q2,r2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,ap]],f,plein,geste}) };
};
