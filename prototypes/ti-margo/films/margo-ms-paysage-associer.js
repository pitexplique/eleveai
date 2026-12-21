/* MOYENNE SECTION 09 « Le loto des nombres » (ms_quantite_associer), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §6.
   Les points, le mot qu'on dit et le chiffre montrent le même nombre. Premier film MS avec des chiffres écrits (1 à 6, TRACÉS comme en GS :
   chiffreCH). Le carton de loto : en haut 4 (vert), 2 (orange), 6 (rose) ; en bas 3, 1, 5. On tire trois, puis cinq ; jeton à côté du chiffre.
   Question : la carte de six points ; les cases verte (4) à gauche, orange (2) au milieu, ROSE (6) à droite → la rose. 12 s de silence. */
FILMS['associer']=function(){
  const K=kitMS({'00-accroche':12.095,'01-trois':14.893,'02-cinq':18.077,'03-question':9.65,'03b-reponse':19.605,'04-jeu':14.622},
    {salon:decorSalon,salonJeu:c=>{ decorSalon(c); ephemeride(c); }},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,trois,cinq]=K.t;
  const m0=K.m('00-accroche'), tPleut=m0('pleut'), tLoto=m0('loto'), tTire=m0('tire'), tChiffre0=m0('chiffre'), tCarton0=m0('carton');
  const m1=K.m('01-trois'), tRet=m1('retourne'), p1=[m1('un',1),m1('encore',1)+.4,m1('encore',2)+.4], tDis3=m1('trois',1), tCh3=m1('trois',2), tJ3=m1('jeton');
  const m2=K.m('02-cinq'), tCarte2=m2('carte'), tDe=m2('de'), tDis5=m2('cinq',1), tPts5=m2('cinq',2), tMot5=m2('cinq',3), tCh5=m2('cinq',4), tMeme=m2('meme'), tJ5=m2('jeton');
  const mq=K.m('03-question'), tCarteQ=mq('carte'), tCombien=mq('combien'), tChiffreQ=mq('chiffre'), tCartonQ=mq('carton');
  const mr=K.m('03b-reponse'), tT1=mr('trois',1), tT2=mr('trois',2), tSix=mr('six',1), tCh6=mr('six',2), tRose=mr('rose'), tBoucle=mr('boucle'), tJ6=mr('jeton'), tRemplit=mr('remplit');
  const mj=K.m('04-jeu'), tLance=mj('lance'), tNombre=mj('nombre'), tMaison=mj('maison'), tBye=mj('bientot');

  function decorSalon(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1920,640); c.fillStyle='rgba(255,192,120,.18)'; for(let x=0;x<1920;x+=150) c.fillRect(x,0,64,640); plancherMS(c,640);
    /* la fenêtre : un ciel gris de pluie (les gouttes tombent, dessinées à chaque image) */
    c.save(); c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=7; c.beginPath(); c.roundRect(600,50,320,250,14); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(620,70,280,210); c.fillStyle='#ced4da'; nuageMS(c,740,120,.6,'#dee2e6'); c.fillStyle='#fff'; c.fillRect(752,50,16,250); c.restore();
    /* la table, sous le carton */
    c.fillStyle='#a9744f'; c.strokeStyle='#6b4226'; c.lineWidth=7; c.beginPath(); c.roundRect(640,820,1260,46,12); c.fill(); c.stroke(); for(const x of [690,1840]){ c.beginPath(); c.roundRect(x,864,40,220,8); c.fill(); c.stroke(); } }
  /* relecture 6 : « cherche ce chiffre dans la maison » : un calendrier à feuilles, avec un très gros 4 (le nombre du dé), à la place de l'horloge sans chiffre */
  function ephemeride(c){ c.save(); c.lineJoin='round'; c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.roundRect(1388,92,240,300,18); c.fill();
    c.fillStyle='#fff'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.roundRect(1380,82,240,300,18); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.roundRect(1384,86,232,62,[14,14,0,0]); c.fill(); c.fillStyle='#fff'; for(const x of [1440,1560]){ c.beginPath(); c.arc(x,117,11,0,7); c.fill(); }
    c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(1396,366); c.lineTo(1604,366); c.stroke(); c.restore();
    chiffreCH(c,4,1500,256,170,'#343a40',{ep:.15}); }
  function pluie(c,T){ c.save(); c.beginPath(); c.rect(620,70,280,210); c.clip(); c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=4; for(let k=0;k<16;k++){ const x=630+(k*67)%270, y=70+((k*53+T*360)%240); c.beginPath(); c.moveTo(x,y); c.lineTo(x-8,y+26); c.stroke(); } c.restore(); }

  /* le carton de loto : 2 rangées de 3 cases, un très gros chiffre tracé dans chacune */
  const CASES=[[4,'#d3f9d8','#2b8a3e'],[2,'#ffe8cc','#e8590c'],[6,'#ffdeeb','#c2255c'],[3,'#d0ebff','#1864ab'],[1,'#fff3bf','#b08000'],[5,'#f3d9fa','#862e9c']];
  /* relecture 4 : le carton est POSÉ sur la table (bas à 818) et s'écarte du bord droit */
  const CW=270, CH=250, CX0=1125, CY0=401, pos=i=>[CX0+(i%3)*(CW+22),CY0+Math.floor(i/3)*(CH+22)];
  const caseDe=n=>CASES.findIndex(x=>x[0]===n);
  function carton(c,T,{allume={},jetons=[],lueurs={},pale=0}={}){ c.save(); c.fillStyle='#e9d8b6'; c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.roundRect(CX0-CW/2-30,CY0-CH/2-30,3*CW+44+60,2*CH+22+60,30); c.fill(); c.stroke(); c.restore();
    CASES.forEach(([n,cl,cf],i)=>{ const [x,y]=pos(i), l=allume[n]||0; if(l>0) haloMS(c,cc=>cc.roundRect(x-CW/2,y-CH/2,CW,CH,22),l);
      c.save(); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.roundRect(x-CW/2,y-CH/2,CW,CH,22); c.fill(); c.stroke(); c.restore();
      chiffreCH(c,n,x-45,y,160,'#343a40',{lueur:lueurs[n]||{},ep:.15});
      if(pale>0&&!(n in allume)){ c.save(); c.fillStyle=`rgba(240,236,226,${.55*pale})`; c.beginPath(); c.roundRect(x-CW/2-3,y-CH/2-3,CW+6,CH+6,22); c.fill(); c.restore(); } });
    jetons.forEach(([n,u])=>{ if(u<=0) return; const [x,y]=pos(caseDe(n)), v=douxE(bornMA(u)), jx=x+80, jy=y+70-140*(1-v); c.save(); c.globalAlpha=Math.min(1,u*2); c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=6; c.beginPath(); c.arc(jx,jy,38,0,7); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.arc(jx,jy,24,0,7); c.stroke(); c.restore(); }); }
  /* la pile de cartes retournées, et la carte tirée (qui se retourne) */
  const PX=790, PY=584, PS=200;   /* relecture 4 : la pile posée sur la table, la carte tirée debout sur la pile */
  function pile(c,k=3){ for(let i=0;i<k;i++){ c.save(); c.fillStyle='#4c6ef5'; c.strokeStyle='#283c9c'; c.lineWidth=6; c.beginPath(); c.roundRect(PX-PS*.55+i*5,818-PS*.55-i*7,PS*1.1,PS*1.1*.5,16); c.fill(); c.stroke(); c.restore(); } }
  function tiree(c,n,u,opts={}){ if(u<=0) return; const v=douxE(bornMA(u)); c.save(); c.translate(PX,PY); c.scale(Math.abs(Math.cos(Math.PI*(1-v)))||.02,1);
    if(v<.5){ c.fillStyle='#4c6ef5'; c.strokeStyle='#283c9c'; c.lineWidth=6; c.beginPath(); c.roundRect(-PS*.55,-PS*.55,PS*1.1,PS*1.1,16); c.fill(); c.stroke(); }
    else cartePointsMS(c,0,0,PS,n,'rouge',opts); c.restore(); }
  /* le fil doré : la carte, la bouche de Ti Margo, le chiffre (relecture 6 : il arrive à la bouche ; il passe entre les deux rangées de cases, sur aucun autre chiffre) */
  function fil(c,x,y,l){ if(l<=0) return; c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#fab005'; c.shadowColor='#ffc400'; c.shadowBlur=20; c.lineWidth=11; c.setLineDash([22,14]); c.lineCap='round';
    c.beginPath(); c.moveTo(PX,PY-120); c.quadraticCurveTo(570,230,335,488); c.stroke(); const yl=y-CH/2-11; c.beginPath(); c.moveTo(PX+118,yl); c.lineTo(x-90,yl); c.quadraticCurveTo(x-45,yl,x-45,y-88); c.stroke(); c.restore(); lueurMS(c,300,505,90,56,l*.75); }

  /* relecture 4 : le dé du jeu, avec les coins de l'arrière cachés par les coins ronds de la face (la face du dessus ne dépasse plus) */
  function deLoto(c,x,y,s,coul,n,{a=0,L=()=>0}={}){ const [cl,cf,cm]=DE_MS[coul], e=s*.2, r=s*.14;
    c.save(); c.translate(x,y); c.rotate(a); c.lineJoin='round'; c.lineWidth=Math.max(4,s*.025); c.strokeStyle=cf;
    c.fillStyle=cm; c.beginPath(); c.moveTo(-s/2+r,-s/2); c.lineTo(-s/2+r+e,-s/2-e*.8); c.lineTo(s/2+e-r*.3,-s/2-e*.8); c.quadraticCurveTo(s/2+e,-s/2-e*.8,s/2+e,-s/2-e*.8+r*.3); c.lineTo(s/2+e,s/2-e*.8-r*.3); c.lineTo(s/2,s/2-r); c.lineTo(s/2-r*.3,-s/2+r*.3); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(s/2-r*.3,-s/2+r*.3); c.lineTo(s/2+e-r*.3,-s/2-e*.8+r*.3); c.stroke();
    c.fillStyle=cl; c.beginPath(); c.roundRect(-s/2,-s/2,s,s,r); c.fill(); c.stroke();
    if(n) pointsMS(c,0,0,s,n,{pt:'#343a40',bord:'#343a40',L}); c.restore(); }
  function dessiner(T){
    if(T>=j){ K.debut('salonJeu'); pluie(fond,T); { const l=luMS(T,tMaison-.4,tBye); if(l>0){ haloMS(fond,c=>c.roundRect(1380,82,240,300,18),l); ephemeride(fond); } }
      const u=entreE(T,tLance-.1,tLance+1.1), [x,y]=volMA([1000,690],[1260,690],u,180);
      ombreMS(fond,x+16,820,150*(1-.4*Math.sin(Math.PI*u)),16); deLoto(fond,x,y,240,'blanc',u<1?1+Math.floor(u*11)%6:4,{a:4*Math.PI*douxE(u),L:()=>luMS(T,tNombre-.4,tBye-.4)});
      K.nuit(T); return; }
    K.debut('salon'); pluie(fond,T);
    const tous=T>=q, R=T>=r;
    const jetons=[[3,T>=trois?(T-tJ3+.1)/.5:0],[5,T>=cinq?(T-tJ5+.1)/.5:0],[6,R?(T-tJ6+.1)/.5:0]];
    const allume={}, lueurs={};
    if(T<trois){ if(T>=tCarton0-.4) for(const n of [1,2,3,4,5,6]) allume[n]=luMS(T,tCarton0-.4+n*.1,tCarton0+.8+n*.1)*.45; }
    else if(T<cinq) allume[3]=luMS(T,tCh3-.3,tJ3+1);
    else if(T<q) allume[5]=Math.max(luMS(T,tCh5-.3,tJ5+1),0);
    else if(!R) Object.assign(allume,{4:luMS(T,tChiffreQ-.3)*.55+.25,2:luMS(T,tChiffreQ-.3)*.55+.25,6:luMS(T,tChiffreQ-.3)*.55+.25});
    else { allume[6]=luMS(T,tCh6-.3); lueurs[6]={ventre:luMS(T,tBoucle-.3,tJ6)}; allume[4]=0; allume[2]=0; }
    carton(fond,T,{allume,jetons,lueurs,pale:tous?1:0});
    pile(fond);
    /* la carte du moment */
    if(T>=tTire-.2&&T<trois) tiree(fond,3,(T-tTire)/.4);
    else if(T>=trois&&T<cinq) tiree(fond,3,1,{L:k=>k<p1.filter(t=>T>=t-.1).length?Math.max(.5,lueurMA(T,p1[k]-.1,p1[k]+.6)):0,lueur:luMS(T,tDis3-.3,tDis3+1.2)});
    else if(T>=cinq&&T<q) tiree(fond,5,(T-tCarte2+.2)/.5,{L:()=>Math.max(luMS(T,tDe-.3,tDe+1)*.6,luMS(T,tPts5-.3,tPts5+1.4)),lueur:luMS(T,tDis5-.3,tDis5+1)});
    else if(T>=q) tiree(fond,6,(T-q-.3)/.5,{L:k=>R?Math.max(k<3?luMS(T,tT1-.25):luMS(T,tT2-.25),luMS(T,tSix-.2,tSix+1.2)*.6):luMS(T,tCombien-.3,tCombien+1.2)*.5});
    if(T>=cinq&&T<q){ const [x,y]=pos(caseDe(5)); fil(dev,x,y,luMS(T,tMot5-.4,tJ5-.3)); }
    if(T<acc+4) ceintureMS(fond,1500,52,.8);
    K.nuit(T); }

  miniMS(tMeme+.3,'Les points,<br>le mot,<br>le <span style="color:#862e9c">chiffre</span> !',{x:40,w:520,y:24,fs:70,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(270); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<trois) T<tTire-.3?g.ouvre():g.donne();
      else if(T<cinq) T<tDis3-.3?g.montre():(T<tCh3-.3?g.reflechit():(T<tJ3-.4?g.montre():g.donne()));
      else if(T<q) T<tDis5-.3?g.regarde():(T<tMeme-.3?g.montre():(T<tJ5-.4?g.fier():g.donne()));
      else if(T<r) T<tChiffreQ-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tCh6-.3?g.montre():(T<tJ6-.4?g.montre():(T<tRemplit-.3?g.donne():g.fier()));
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
  f.question.rebours=12; return f;
};
