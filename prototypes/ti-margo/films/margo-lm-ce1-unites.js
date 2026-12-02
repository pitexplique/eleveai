/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 01 : « La corde à sauter » (micro ce1_longueur_unites), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-unites-short.json.
   Je déroule ma corde à sauter dans la cour. Combien mesure-t-elle ? A 2 m (bonne réponse), B 2 km, C 2 cm.
   Réponse : deux grands pas d'une copine le long de la corde, « 2 m ».
   Commentaire : un crayon de couleur en grand, « 15 ? » : cm, m ou km ? Ceinture blanche.
   ============================================================ */

const NBlm1=' ';
/* La cour : ciel, mur de briques claires, sol gris (on joue dessus) */
function courLm1E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,300);
  c.fillStyle='#ffe8cc'; c.fillRect(0,170,1056,200); c.strokeStyle='rgba(166,107,58,.35)'; c.lineWidth=3;
  for(let j=0;j<5;j++){ const y=170+j*40; c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke();
    for(let i=0;i<14;i++){ const x=i*80+(j%2)*40; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+40); c.stroke(); } }
  c.fillStyle='#ced4da'; c.fillRect(0,370,1056,350); c.fillStyle='#adb5bd'; c.fillRect(0,370,1056,10);
  c.fillStyle='rgba(255,255,255,.35)'; for(const [x,y] of [[90,620],[300,690],[760,650],[980,600]]){ c.beginPath(); c.ellipse(x,y,36,8,0,0,7); c.fill(); } }
/* La corde à sauter posée par terre : de xa à xb (u = 0 → 1 : elle se déroule), y = la hauteur au sol */
function cordeLm1E(c,xa,xb,y,{u=1,lueur=0}={}){ const xe=xa+(xb-xa)*Math.max(0,Math.min(1,u));
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.55*lueur})`; c.lineWidth=40; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y); c.lineTo(xe,y); c.stroke(); }
  c.strokeStyle='#7048e8'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y);
  for(let x=xa;x<=xe;x+=8) c.lineTo(x,y+4*Math.sin((x-xa)/45)); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=4; c.setLineDash([14,18]); c.beginPath(); c.moveTo(xa,y-3); c.lineTo(xe,y-3); c.stroke(); c.setLineDash([]); c.lineCap='butt';
  for(const [x,s] of [[xa,-1],[xe,1]]){ c.fillStyle='#e03131'; c.strokeStyle='#862e1c'; c.lineWidth=5; c.beginPath(); c.roundRect(x+(s<0?-104:4),y-25,100,50,22); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(x+(s<0?-90:18),y-15,56,10,5); c.fill(); }
  if(u<1){ c.fillStyle='#7048e8'; c.beginPath(); c.arc(xe+10,y-28,34,0,7); c.fill(); c.strokeStyle='#5f3dc4'; c.lineWidth=5; c.beginPath(); c.arc(xe+10,y-28,20,0,7); c.stroke(); } }
/* Un grand pas : un arc pointillé de a à b au-dessus de la corde, avec ses deux empreintes */
function pasLm1E(c,xa,xb,y,u=1,h=150){ if(u<=0) return; c.save(); c.strokeStyle='#e8590c'; c.lineWidth=8; c.setLineDash([16,12]); c.beginPath();
  const n=40, m=Math.round(n*Math.min(1,u)); for(let k=0;k<=m;k++){ const v=k/n, x=xa+(xb-xa)*v, yy=y-h*Math.sin(Math.PI*v); k?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke(); c.restore();
  for(const x of u>=1?[xa,xb]:[xa]){ c.fillStyle='#495057'; c.beginPath(); c.ellipse(x,y+50,22,34,0,0,7); c.fill(); c.beginPath(); c.ellipse(x,y+92,16,14,0,0,7); c.fill(); } }
/* Un crayon de couleur couché, en grand : (x, y) = le milieu, L = la longueur */
function crayonCoucheLm1E(c,x,y,L,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=120; c.save(); c.translate(x,y); c.scale(k,k);
  const xa=-L/2, xb=L/2, pt=h*1.4;
  c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0,h*.85,L*.5,14,0,0,7); c.fill();
  c.fillStyle='#ff6b6b'; c.fillRect(xa+40,-h/2,L-40-pt,h); c.fillStyle='#ffa8a8'; c.fillRect(xa+40,-h/2,L-40-pt,h*.28);
  c.fillStyle='#c92a2a'; c.fillRect(xa+40,h*.18,L-40-pt,h*.32);
  c.fillStyle='#ced4da'; c.fillRect(xa,-h/2,46,h); c.fillStyle='#f783ac'; c.beginPath(); c.roundRect(xa-28,-h/2,40,h,[16,0,0,16]); c.fill();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(xb-pt,-h/2); c.lineTo(xb,0); c.lineTo(xb-pt,h/2); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(xb-pt*.35,-h*.18); c.lineTo(xb,0); c.lineTo(xb-pt*.35,h*.18); c.closePath(); c.fill();
  c.restore(); }

FILMS['unites']=function(outils){
  const DUR={'00-accroche':5.57,'01-question':13.095,'01b-reponse':6.99,'02-commentaire':9.445,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tDeroule0=m0('déroule'), tLongue0=m0('longue');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDeuxR=mr('deux'), tGrands=mr('grands'), tPas=mr('pas'), tMetres=mr('mètres'), tHop=mr('Hop');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCrayonC=mc('crayon'), tQuinze=mc('quinze'), tCmC=mc('centimètres'), tMC=mc('mètres'), tKmC=mc('kilomètres'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const XA=170, XB=900, YC=480, XM=(XA+XB)/2;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* mon crayon : 15 quoi ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,470,1056,250); c.fillStyle='#a67c2e'; c.fillRect(0,470,1056,12);
      crayonCoucheLm1E(c,528,320,840,{z:zz(T,tCrayonC)});
      if(T>=tQuinze){ bandeauE(c,528,110,330,130,1); ecrire(c,`15${NBlm1}?`,528,114,96*zz(T,tQuinze),'#ffa94d'); }
      [[tCmC,'cm',260],[tMC,'m',528],[tKmC,'km',796]].forEach(([t,s,x])=>{ if(T>=t) etiquetteME(c,s,x,590,72,{z:zz(T,t)}); });
      tab.maj(); return; }

    courLm1E(c);
    const u=T>=finTitre?douxE(entreE(T,tDeroule0,tDeroule0+2.2)):0;
    if(T>=finTitre) cordeLm1E(c,XA,XB,YC,{u,lueur:T>=r&&T>=tMetres?1:0});
    if(T>=q&&T<r&&T>=tCombien) rondNombreE(c,'?',XM,300,64,{z:zz(T,tCombien),coul:'#e8590c'});
    if(T>=r){ /* deux grands pas d'une copine : deux mètres */
      pasLm1E(c,XA,XM,YC-40,entreE(T,tDeuxR,tGrands+.2)); pasLm1E(c,XM,XB,YC-40,entreE(T,tGrands+.2,tPas+.5));
      if(T>=tGrands) etiquetteME(c,`1${NBlm1}pas`,(XA+XM)/2,250,58,{z:zz(T,tGrands),fond:'#fff4e6'});
      if(T>=tPas) etiquetteME(c,`1${NBlm1}pas`,(XM+XB)/2,250,58,{z:zz(T,tPas),fond:'#fff4e6'});
      const v=douxE(entreE(T,tDeuxR,tPas+.5)); enfantE(c,XA+60+(XB-XA-60)*v,712,1.75,{k:1,T:T*(v<1?1:0)});
      if(T>=tMetres){ bandeauE(c,XM,95,330,130,1); ecrire(c,`2${NBlm1}m`,XM,99,100*zz(T,tMetres),CRAIE.ok); } }
    if(T>=tLongue0&&T<q) etiquetteME(c,'longue !',XM,290,60,{z:zz(T,tLongue0),fond:'#fff4e6',coul:'#7048e8'});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien mesure'),qd(`ma corde${NBlm1}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBlm1}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBlm1}!`); const rep1=[rd(`Ma corde fait deux grands pas${NBlm1}:`),rd('deux mètres.'),rd(`Hop, je saute${NBlm1}!`)];

  poserMiniature(outils,tLongue0+.6,'Combien mesure<br>ma corde ?',ardoiseMini([[`2${NBlm1}m ?`,'#ffd43b'],[`2${NBlm1}km ?`,'#ffd43b']]));
  return { clips,FIN,titre:'La corde à sauter',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`2${NBlm1}m`,tq('A'),tq('mètres')],[`2${NBlm1}km`,tq('B'),tq('kilomètres')],[`2${NBlm1}cm`,tq('C'),tq('centimètres')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tHop?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
