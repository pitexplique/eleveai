/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 16 : « Les coussins » (micro ps_forme_ranger), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot2.md (§15). Je range d'après la forme, pas d'après la couleur. Mot nouveau : je range.
   La chambre de Ti Margo ; deux grands paniers : le VIOLET à gauche (les carrés), le VERT à droite (les ronds).
   Question : dans quel panier ranger le coussin rond jaune ? → le panier VERT, à droite ; le violet a un coussin jaune, mais carré (le piège).
   12 s de silence. Devant des paniers BAS : les coussins rangés se voient.
   ============================================================ */
FILMS['forme-ranger']=function(outils){
  const DUR={'00-accroche':7.062,'01-deux-paniers':10.057,'02-la-forme':8.946,'03-question':11.88,'03b-reponse':12.264,'04-jeu':12.261};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,deu,forme,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCous0=m0('coussins');
  const m1=m('01-deux-paniers'), tRond1=m1('rond'), tVert1=m1('vert'), tCarre1=m1('carre'), tViolet1=m1('violet');
  const m2=m('02-la-forme'), tEnc=m2('coussin'), tRouge=m2('rouge'), tRond2=m2('rond'), tVert2=m2('vert'), tRonds2=m2('ronds');
  const mq=m('03-question'), tJauneQ=mq('jaune'), tFormeQ=mq('forme'), tPanQ=mq('panier');
  const mr=m('03b-reponse'), tVertR=mr('vert'), tRondR=mr('rond'), tRondsR=mr('ronds'), tViolR=mr('violet'), tCarresR=mr('carres');
  const mj=m('04-jeu'), tTas=mj('tas'), tRondsJ=mj('ronds'), tCarresJ=mj('carres'), tBye=mj('bientot');

  function decor(c){ /* le mur lilas de la chambre */
    let g=c.createLinearGradient(0,0,0,780); g.addColorStop(0,'#f3f0ff'); g.addColorStop(1,'#e5dbff'); c.fillStyle=g; c.fillRect(0,0,1920,780);
    c.fillStyle='rgba(255,255,255,.55)'; for(let x=40;x<1920;x+=150) for(let y=50;y<760;y+=150){ c.beginPath(); c.arc(x+(y%300?75:0),y,10,0,7); c.fill(); }
    /* la fenêtre et le ciel du matin */
    c.fillStyle='#a5d8ff'; c.strokeStyle='#f8f9fa'; c.lineWidth=18; c.beginPath(); c.roundRect(1240,110,340,300,16); c.fill(); c.stroke();
    nuagePS(c,1350,220,.55); nuagePS(c,1490,320,.4);
    c.strokeStyle='#f8f9fa'; c.lineWidth=12; c.beginPath(); c.moveTo(1410,110); c.lineTo(1410,410); c.moveTo(1240,260); c.lineTo(1580,260); c.stroke();
    c.fillStyle='#ffa8a8'; c.beginPath(); c.roundRect(1200,96,60,340,12); c.fill(); c.beginPath(); c.roundRect(1560,96,60,340,12); c.fill();
    /* une étagère : un petit ours et une boîte */
    c.fillStyle='#c98a4b'; c.fillRect(640,300,380,18);
    c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; for(const [x,y,r] of [[720,250,40],[692,212,16],[748,212,16],[720,205,30]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#343a40'; for(const x of [710,730]){ c.beginPath(); c.arc(x,200,4,0,7); c.fill(); }
    c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.beginPath(); c.roundRect(880,220,100,80,10); c.fill(); c.stroke();
    /* le sol : un parquet clair */
    g=c.createLinearGradient(0,780,0,1080); g.addColorStop(0,'#e9c48f'); g.addColorStop(1,'#d39e5e'); c.fillStyle=g; c.fillRect(0,780,1920,300);
    c.strokeStyle='rgba(120,75,30,.22)'; c.lineWidth=4; for(let y=820;y<1080;y+=46){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.fillRect(0,772,1920,12); }

  /* LES COUSSINS, vus de face. co = [couleur, bord] ; s = l'échelle ; l = la lueur */
  const BLEU=['#4dabf7','#1864ab'], ROUGE=['#ff6b6b','#c92a2a'], JAUNE=['#ffd43b','#e67700'];
  const R0=104, S0=200;
  const rondT=(x,y,s=1)=>c=>c.arc(x,y,R0*s+16,0,7), carreT=(x,y,s=1)=>c=>c.roundRect(x-(S0*s)/2-16,y-(S0*s)/2-16,S0*s+32,S0*s+32,36*s);
  function coussinRond(c,[x,y,s=1],co,l=0){ const R=R0*s; lueurPS(c,x,y,R*1.5,R*1.5,l); c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6;
    c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.arc(x,y,R*.72,0,7); c.stroke(); c.setLineDash([]);
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-R*.35,y-R*.4,R*.28,R*.16,-.6,0,7); c.fill();
    c.fillStyle=co[1]; c.beginPath(); c.arc(x,y,R*.12,0,7); c.fill(); c.restore(); }
  function coussinCarre(c,[x,y,s=1],co,l=0){ const S=S0*s, h=S/2; lueurPS(c,x,y,S*.85,S*.85,l); c.save(); c.fillStyle=co[0]; c.strokeStyle=co[1]; c.lineWidth=6; c.lineJoin='round';
    c.beginPath(); c.roundRect(x-h,y-h,S,S,20*s); c.fill(); c.stroke(); c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.roundRect(x-h*.72,y-h*.72,S*.72,S*.72,10*s); c.stroke(); c.setLineDash([]);
    c.fillStyle=co[1]; for(const [dx,dy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ c.beginPath(); c.arc(x+dx*h*.86,y+dy*h*.86,6*s,0,7); c.fill(); }
    c.beginPath(); c.arc(x,y,S*.06,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(x-h*.45,y-h*.5,h*.3,h*.13,-.4,0,7); c.fill(); c.restore(); }

  /* LES DEUX PANIERS : derrière (le fond d'osier), puis les coussins, puis le devant BAS */
  const PV=900, PG=1520, BORD=710, LARG=560;
  const VL=[PV-130,628], VR=[PV+130,628], GL=[PG-130,634], GR=[PG+130,634], GM=[PG,548];
  function panierFond(c,x,co){ ombrePS(c,x,852,320,26,.3); c.fillStyle=co[2]; c.beginPath(); c.ellipse(x,BORD,LARG/2,34,0,0,7); c.fill(); }
  function panierDevant(c,x,co,l=0){ const h=LARG/2; lueurPS(c,x,780,h*1.25,110,l); c.save(); c.lineJoin='round';
    c.beginPath(); c.moveTo(x-h,BORD); c.lineTo(x+h,BORD); c.lineTo(x+h-34,850); c.quadraticCurveTo(x,866,x-h+34,850); c.closePath(); c.fillStyle=co[0]; c.fill();
    c.save(); c.clip(); c.strokeStyle='rgba(0,0,0,.16)'; c.lineWidth=6; for(let y=BORD+26;y<870;y+=28){ c.beginPath(); c.moveTo(x-h,y); c.quadraticCurveTo(x,y+12,x+h,y); c.stroke(); }
    for(let k=-h+30;k<h;k+=46){ c.beginPath(); c.moveTo(x+k,BORD); c.lineTo(x+k*.88,866); c.stroke(); } c.restore();
    c.beginPath(); c.moveTo(x-h,BORD); c.lineTo(x+h,BORD); c.lineTo(x+h-34,850); c.quadraticCurveTo(x,866,x-h+34,850); c.closePath();
    c.strokeStyle=co[1]; c.lineWidth=7; c.stroke(); c.fillStyle=co[1]; c.beginPath(); c.roundRect(x-h-10,BORD-14,LARG+20,28,14); c.fill(); c.restore(); }
  const VIOLET=['#9775fa','#5f3dc4','#5f3dc4'], VERT=['#51cf66','#2b8a3e','#2b8a3e'];

  /* un trajet : [instant d'arrivée, [x, y, échelle]] ; on y va pendant d s avant l'instant */
  const lerp3=(a,b,u)=>{ const v=douxE(Math.max(0,Math.min(1,u))); return a.map((x,i)=>x+((b[i]??1)-x)*v); };
  function traj(T,kf,d=.8){ let p=kf[0][1]; for(let i=1;i<kf.length;i++){ const [t,b,dd=d]=kf[i]; if(T<t-dd) return p; if(T<t) return lerp3(p,b,(T-(t-dd))/dd); p=b; } return p; }
  const MONTRE=[1180,390,1.3];
  const B0=[720,952,1], C0=[990,952,1], R0p=[1260,956,1], YC0=[1530,950,1], YR0=[1790,952,1];

  /* le jeu : une assiette et un couvercle (les ronds), deux livres (les carrés), en deux tas */
  function assietteJeu(c,x,y,R,l){ lueurPS(c,x,y,R*1.4,R*1.4,l); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=10; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=6; c.beginPath(); c.arc(x,y,R*.7,0,7); c.stroke(); }
  function couvercleJeu(c,x,y,R,l){ lueurPS(c,x,y,R*1.4,R*1.4,l); c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.lineWidth=10; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.fillStyle='#d9480f'; c.beginPath(); c.roundRect(x-34,y-12,68,24,12); c.fill(); }
  function livreJeu(c,x,y,S,co,l){ lueurPS(c,x,y,S*.85,S*.85,l); c.save(); c.lineJoin='round'; c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.roundRect(x-S/2+12,y-S/2+12,S,S,12); c.fill(); c.stroke();
    c.fillStyle=co; c.beginPath(); c.roundRect(x-S/2,y-S/2,S,S,12); c.fill(); c.stroke(); c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(x-S/2+4,y-S/2+4,26,S-8);
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x+12,y,S*.18,0,7); c.fill(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tTas-.7,tTas), lR=luPS(T,tRondsJ-.1,tCarresJ-.3), lC=luPS(T,tCarresJ-.1);
      fond.save(); fond.globalAlpha=z; ombrePS(fond,920,876,260,22,.3); ombrePS(fond,1460,876,260,22,.3);
      haloPS(fond,c=>{ c.arc(870,720,150,0,7); },lR*.9); assietteJeu(fond,870,720,140,0); couvercleJeu(fond,985,770,104,0);
      haloPS(fond,c=>c.roundRect(1300,560,300,300,24),lC*.9); livreJeu(fond,1430,690,250,'#e64980',0); livreJeu(fond,1500,770,200,'#4c6ef5',0);
      fond.restore(); }
    else { const enQ=T>=q, enR=T>=r;
      panierFond(fond,PV,VIOLET); panierFond(fond,PG,VERT);
      /* où sont les coussins */
      let pB=traj(T,[[0,B0],[tRond1,MONTRE,.7],[tVert1,[...GL,1],1]]), pC=traj(T,[[0,C0],[tCarre1,MONTRE,.7],[tViolet1,[...VL,1],1]]);
      let pR=traj(T,[[0,R0p],[tEnc,MONTRE,.8],[tVert2,[...GR,1],1]]);
      let pYC=enQ?[...VR,1]:YC0, pYR=enQ?traj(T,[[0,[1210,958,1]],[tVertR,[...GM,1],1.1]]):YR0; /* 19/12 : posé par terre ENTRE les paniers (plus au-dessus du violet) */
      if(enQ){ pB=[...GL,1]; pC=[...VL,1]; pR=[...GR,1]; }
      const dansPanier=p=>p[1]<760&&p[1]>500&&p[2]<1.05;
      /* les lueurs */
      const lB=enQ?(enR?luPS(T,tRondsR-.2):0):Math.max(luPS(T,tRond1-.2,tRond1+1.6),forme<=T?luPS(T,tRonds2-.2):0);
      const lC=enQ?0:luPS(T,tCarre1-.2,tCarre1+1.6);
      const lR=enQ?(enR?luPS(T,tRondsR-.2):0):Math.max(luPS(T,tRouge-.2,tVert2-.6)*.5,luPS(T,tRond2-.2,tVert2-.6),luPS(T,tRonds2-.2));
      const lY=enQ?Math.max(luPS(T,tJauneQ-.2,tPanQ),enR?luPS(T,tRondsR-.2):0):0;
      const lVio=enR?luPS(T,tViolR-.2):0;
      /* les halos des coussins rangés, puis ceux qui sont dans les paniers, puis le devant des paniers */
      const ranges=[], libres=[];
      const ajoute=(p,f,co,l,pale=false)=>(dansPanier(p)?ranges:libres).push([p,f,co,l,pale]);
      ajoute(pC,'carre',BLEU,lC); ajoute(pYC,'carre',JAUNE,0); ajoute(pB,'rond',BLEU,lB); ajoute(pR,'rond',ROUGE,lR); ajoute(pYR,'rond',JAUNE,lY);
      for(const [p,f,co,l] of ranges) haloPS(fond,(f==='rond'?rondT:carreT)(...p),l*.9);
      if(lVio>0) for(const p of [pC,pYC]) haloPS(fond,carreT(...p),lVio,{pale:true});
      for(const [p,f,co] of ranges) (f==='rond'?coussinRond:coussinCarre)(fond,p,co,0);
      panierDevant(fond,PV,VIOLET); panierDevant(fond,PG,VERT);
      for(const [p,f,co,l] of libres){ if(p[1]>900) ombrePS(fond,p[0],p[1]+86,110,14,.25); haloPS(fond,(f==='rond'?rondT:carreT)(...p),l*.9); (f==='rond'?coussinRond:coussinCarre)(fond,p,co,0); }
      if(T<acc+DUR['00-accroche']) ceinturePS(fond,1760,560,.85); }
    K.nuit(T); }

  miniPS(tRonds2+.4,'Il est rouge, mais il est rond :<br>je le range avec les <span style="color:#2b8a3e">ronds</span> !',{y:20,fs:70,x:560,w:1320});
  const f=K.film({ titre:'Les coussins', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(290); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<deu) T>=tCous0-.4?g.montre():g.ouvre();
      else if(T<forme) [tVert1,tViolet1].some(t=>T>=t-1.1&&T<t+.2)?g.donne():g.regarde();
      else if(T<q) T>=tVert2-1&&T<tVert2+.2?g.donne():(T>=tRonds2-.3?g.fier():g.montre());
      else if(T<r) T<K.fin('03-question')?(T<tPanQ?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tVertR-1.1&&T<tVertR+.2?g.donne():(T>=tRondsR-.3&&T<tViolR-.5?g.fier():g.montre());
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
