/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 08 : « Les pommes de pin » (micro ce1_entier_comparer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-comparer-short.json.
   Dans la forêt, deux paniers de pommes de pin : le mien « 87 », celui de ma sœur « 112 ». Qui en a le plus ? Bonne réponse A (ma sœur).
   Réponse : 112 = une plaque de 100 (elle brille) + 1 barre + 2 cubes ; 87 = 8 barres + 7 cubes, pas de plaque ; « 112 > 87 ».
   Commentaire : « 430 ○ 403 » : quel signe ? Ceinture blanche.
   ============================================================ */

/* Un signe tracé à la craie : type '>' '<' ou '=' ; (x, y) = le centre ; h = la hauteur ; pointe 0 → 1 : la pointe clignote (orange) */
function signeCo8E(c,x,y,h,type,{coul=CRAIE.blanc,z=1,pointe=0,T=0}={}){ if(z<=0) return; h*=Math.min(1.15,z);
  const a=h*.36, b=h*.42; c.strokeStyle=coul; c.lineWidth=h*.13; c.lineCap='round'; c.lineJoin='round'; c.beginPath();
  if(type==='='){ c.moveTo(x-a,y-h*.17); c.lineTo(x+a,y-h*.17); c.moveTo(x-a,y+h*.17); c.lineTo(x+a,y+h*.17); }
  else { const s=type==='>'?1:-1; c.moveTo(x-s*a,y-b); c.lineTo(x+s*a,y); c.lineTo(x-s*a,y+b); }
  c.stroke(); c.lineCap='butt'; c.lineJoin='miter';
  if(pointe>0&&type!=='='){ const s=type==='>'?1:-1, k=.5+.5*Math.sin(T*9);
    c.strokeStyle=`rgba(255,146,43,${.4+.6*k})`; c.lineWidth=7; c.beginPath(); c.arc(x+s*a,y,h*(.2+.06*k),0,7); c.stroke(); } }
/* Une pomme de pin : (x, y) = le centre ; r ; a = l'angle */
function pommePinCo8E(c,x,y,r,a=0){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='#8b5a2b'; c.strokeStyle='#5c3a1a'; c.lineWidth=Math.max(1.5,r*.08); c.beginPath(); c.ellipse(0,0,r*.62,r,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#5c3a1a'; c.lineWidth=Math.max(1.2,r*.07);
  for(let j=-2;j<=2;j++){ const yy=j*r*.36; c.beginPath(); c.moveTo(-r*.55,yy-r*.12); c.quadraticCurveTo(0,yy+r*.2,r*.55,yy-r*.12); c.stroke(); }
  c.fillStyle='#a9714b'; for(let j=-2;j<=2;j++) for(const dx of [-.25,.25]){ c.beginPath(); c.arc(dx*r,j*r*.36+r*.02,r*.1,0,7); c.fill(); }
  c.restore(); }
/* Un panier d'osier rempli de pommes de pin : (x, yBas) = le milieu du bas ; w */
function panierCo8E(c,x,yBas,w){ const h=w*.48;
  const P=[[-.3,-.98],[-.08,-1.05],[.15,-.99],[.34,-.92],[-.4,-.84],[-.18,-.88],[.04,-.9],[.25,-.85],[.42,-.8]];
  for(const [u,v] of P) pommePinCo8E(c,x+u*w,yBas+v*h,w*.1,u*.8);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-h*.82); c.lineTo(x+w/2,yBas-h*.82); c.lineTo(x+w*.4,yBas); c.lineTo(x-w*.4,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#a9714b'; c.lineWidth=3; for(let k=1;k<4;k++){ const yy=yBas-h*.82+k*h*.205, dx=w*(.5-.1*k*.82/.82*.25); c.beginPath(); c.moveTo(x-dx,yy); c.lineTo(x+dx,yy); c.stroke(); }
  for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(x+k*w*.11,yBas-h*.82); c.lineTo(x+k*w*.088,yBas); c.stroke(); }
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.beginPath(); c.ellipse(x,yBas-h*.82,w*.5,h*.1,0,0,7); c.stroke(); }
/* Un pin : (x, yBas) ; s */
function pinCo8E(c,x,yBas,s,coul='#2b8a3e'){ c.fillStyle='#8a5a2b'; c.fillRect(x-12*s,yBas-70*s,24*s,70*s); c.fillStyle=coul;
  for(let k=0;k<3;k++){ const yb=yBas-60*s-k*70*s, w=(130-k*30)*s; c.beginPath(); c.moveTo(x-w,yb); c.lineTo(x,yb-120*s); c.lineTo(x+w,yb); c.closePath(); c.fill(); } }
/* Ma sœur : robe verte, deux couettes ; (x, yBas) = les pieds ; s */
function soeurCo8E(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#495057'; c.fillRect(-22,-95,16,95); c.fillRect(6,-95,16,95);
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(-34,-205); c.lineTo(34,-205); c.lineTo(52,-90); c.lineTo(-52,-90); c.closePath(); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-195); c.lineTo(-58,-135); c.moveTo(30,-195); c.lineTo(58,-135); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.beginPath(); c.arc(-58,-131,10,0,7); c.arc(58,-131,10,0,7); c.fill();
  c.beginPath(); c.arc(0,-245,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-258,37,Math.PI*1.02,-.02); c.fill(); c.beginPath(); c.arc(-42,-250,14,0,7); c.arc(42,-250,14,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.arc(-42,-264,7,0,7); c.arc(42,-264,7,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-244,4.5,0,7); c.arc(12,-244,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-235,12,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }

FILMS['comparer']=function(outils){
  const DUR={'00-accroche':7.41,'01-question':12.025,'01b-reponse':8.905,'02-commentaire':7.995,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJai0=m0("J'ai"), tQVS0=m0('quatre-vingt-sept'), tPommes0=m0('pommes'), tMa0=m0('Ma'), tCent0=m0('cent');
  const mq=(w,n=1)=>mot('01-question',w,n), tQui=mq('Qui');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tCentR=mr('Cent'), tCentaine=mr('centaine'), tQVS_R=mr('quatre-vingt-sept'), tPas=mr('pas'), tCentR2=mr('Cent',2), tPlusR=mr('plus'), tQVS_R2=mr('quatre-vingt-sept',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tSigneC=mc('signe'), tQuatreC=mc('quatre'), tQuatreC2=mc('quatre',2), tDis=mc('Dis-le');
  const finTitre=tJai0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* « 430 ○ 403 » : quel signe ? */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      if(T>=tQuatreC) ecrire(c,'430',300,320,150*zz(T,tQuatreC),CRAIE.jaune);
      if(T>=tQuatreC){ c.strokeStyle=CRAIE.blanc; c.lineWidth=7; c.beginPath(); c.arc(560,320,70,0,7); c.stroke(); }
      if(T>=tQuatreC2) ecrire(c,'403',820,320,150*zz(T,tQuatreC2),CRAIE.jaune);
      if(T>=tSigneC) ecrire(c,'quel signe ?',560,560,76*zz(T,tSigneC),'#ffa94d');
      tab.maj(); return; }

    if(T>=r){ /* 112 : une plaque de 100, 1 barre, 2 cubes ; 87 : 8 barres, 7 cubes ; 112 > 87 */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      if(T>=tCentR){ ecrire(c,'112',290,90,100*zz(T,tCentR),CRAIE.jaune);
        plaqueCentE(c,280,450,24,zoom(T,tCentR+.1,.35),T>=tCentaine?1:0);
        barreDixE(c,440,450,24,zoom(T,tCentR+.25,.35));
        for(let k=0;k<2;k++) cubeUniteE(c,490+k*34,450,24,zoom(T,tCentR+.35+k*.08,.35)); }
      if(T>=tCentaine) ecrire(c,'une centaine',290,180,58*zz(T,tCentaine),CRAIE.r2);
      if(T>=tQVS_R){ ecrire(c,'87',800,90,100*zz(T,tQVS_R),CRAIE.jaune);
        for(let k=0;k<8;k++) barreDixE(c,640+k*36,450,24,zoom(T,tQVS_R+.1+k*.06,.35));
        for(let k=0;k<7;k++) cubeUniteE(c,945,450-k*30,24,zoom(T,tQVS_R+.6+k*.05,.35)); }
      if(T>=tPas) ecrire(c,'pas de centaine',800,180,58*zz(T,tPas),'#ffa94d');
      if(T>=tCentR2){ bandeauE(c,560,610,640,140,entreE(T,tCentR2-.2,tCentR2+.1));
        ecrire(c,'112',400,610,100,CRAIE.blanc);
        signeCo8E(c,560,610,100,'>',{coul:CRAIE.ok,z:zz(T,tPlusR)});
        if(T>=tQVS_R2) ecrire(c,'87',710,610,100*zz(T,tQVS_R2),CRAIE.blanc); }
      tab.maj(); return; }

    /* la forêt : mon panier « 87 », celui de ma sœur « 112 » */
    c.fillStyle='#e6fcf5'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,560,1056,160);
    pinCo8E(c,60,600,1.1,'#2f9e44'); pinCo8E(c,1000,600,1.2,'#2b8a3e'); pinCo8E(c,860,560,.75,'#37b24d'); pinCo8E(c,190,560,.7,'#37b24d');
    if(T>=tPommes0) panierCo8E(c,330,690,330);
    if(T>=tMa0-.3) soeurCo8E(c,962,700,1.3);
    if(T>=tCent0) panierCo8E(c,690,690,330);
    if(T>=tQVS0) rondNombreE(c,'87',330,280,82,{z:zz(T,tQVS0)});
    if(T>=tCent0) rondNombreE(c,'112',690,280,82,{z:zz(T,tCent0)});
    if(T>=q&&T>=tQui) ecrire(c,'?',510,280,130*zz(T,tQui),'#e8590c');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Qui en a le plus ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('112 > 87',[tCentR2,tPlusR,tQVS_R2]);

  poserMiniature(outils,q-.3,'Qui en a<br>le plus ?',ardoiseMini([['87 et 112','#ffd43b'],['qui a le plus ?']]));
  return { clips,FIN,titre:'Les pommes de pin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      /* ⚠ le 1er « a » (« en a ») compte pour A : le choix A est le 2e */
      choix:[['ma sœur',tq('A',2),tq('sœur')],['moi',tq('B'),tq('moi')],['autant',tq('C'),tq('autant')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tPlusR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
