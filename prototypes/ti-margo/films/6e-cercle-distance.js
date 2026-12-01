/* ============================================================
   Série Cercle 6e — ÉPISODE 03 : LE SANDWICH DE TI MARGO. Outils : films/6e-commun.js + 6e-cercle.js.
   Biscotte la chèvre a 4 m de corde ; le sandwich de Ti Margo est à 6 m du piquet. Ti Margo additionne
   « 4 devant + 4 derrière = 8 » (le diamètre !) et croit qu'elle l'atteint. Non : la corde, c'est le RAYON,
   6 > 4 (C). Mais le chapeau, à 3 m… Commentaire : corde de 5 m, plus grande distance entre deux brins ?
   ============================================================ */
/* L'ardoise fait 1056 × 720. Le pré vu de dessus à gauche (600 × 600), le texte à droite */
const DI_X=36, DI_Y=60, DI_L=600, DI_CX=DI_X+DI_L/2, DI_CY=DI_Y+DI_L/2, DI_XR=860;
const DI_CORDE='#ffe066';

function diPre(c){ c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(DI_X,DI_Y,DI_L,DI_L,20); c.fill();
  c.strokeStyle='#82c91e'; c.lineWidth=4; c.lineCap='round';
  for(let k=0;k<22;k++){ const x=DI_X+40+((k*137)%520), y=DI_Y+40+((k*251)%520);
    for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+14*Math.sin(a),y-16*Math.cos(a)); c.stroke(); } }
  c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.roundRect(DI_X,DI_Y,DI_L,DI_L,20); c.stroke(); }
function diPiquet(c,x=DI_CX,y=DI_CY){ c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2c0f'; c.lineWidth=5; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); c.stroke(); }
function diCorde(c,x2,y2,x1=DI_CX,y1=DI_CY){ c.strokeStyle=DI_CORDE; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
/* Biscotte de profil (dir = 1 : tête à droite) */
function diChevre(c,x,y,dir=1,s=1){ c.save(); c.translate(x,y); c.scale(dir*s,s);
  c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round';
  for(const px of [-26,-12,14,28]){ c.beginPath(); c.moveTo(px,8); c.lineTo(px,38); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,44,22,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-42,-6); c.lineTo(-54,-20); c.stroke();
  c.beginPath(); c.ellipse(46,-20,18,13,-.4,0,7); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; for(const dx of [0,8]){ c.beginPath(); c.arc(40+dx,-38,10,Math.PI*1.1,Math.PI*1.8); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(50,-23,3.5,0,7); c.fill();
  c.fillStyle='#dee2e6'; c.beginPath(); c.moveTo(50,-9); c.lineTo(58,-9); c.lineTo(54,4); c.fill();
  c.restore(); }
function diSandwich(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=4; c.strokeStyle='#8a5a2b';
  c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(-34,14); c.lineTo(34,14); c.lineTo(0,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#69db7c'; c.fillRect(-30,8,60,8); c.fillStyle='#ff8787'; c.fillRect(-26,15,52,6);
  c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(-34,22); c.lineTo(34,22); c.lineTo(28,32); c.lineTo(-28,32); c.closePath(); c.fill(); c.stroke();
  c.restore(); }
function diChapeau(c,x,y,s=1){ if(s<=0) return; c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=4; c.strokeStyle='#a0522d';
  c.fillStyle='#ffe8a1'; c.beginPath(); c.ellipse(0,8,44,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-6,24,20,0,Math.PI,0); c.lineTo(24,6); c.lineTo(-24,6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-24,-2,48,7); c.restore(); }
function diHerbe(c,x,y){ c.strokeStyle='#d8f5a2'; c.lineWidth=6; c.lineCap='round';
  for(const a of [-.6,-.2,.2,.6]){ c.beginPath(); c.moveTo(x,y+14); c.lineTo(x+26*Math.sin(a),y+14-30*Math.cos(a)); c.stroke(); } }
/* Une flèche de craie de (x1, y1) à (x2, y2) */
function diFleche(c,x1,y1,x2,y2,u,coul,lw=7){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u;
  segCraie(c,x1,y1,x,y,1,coul,lw); if(u<1) return; const a=Math.atan2(y2-y1,x2-x1);
  c.fillStyle=coul; c.beginPath(); c.moveTo(x2,y2); c.lineTo(x2-26*Math.cos(a-.4),y2-26*Math.sin(a-.4)); c.lineTo(x2-26*Math.cos(a+.4),y2-26*Math.sin(a+.4)); c.fill(); }

FILMS['distance']=function(outils){
  const DUR={'00-accroche':8.28,'01-calculer':8.98,'02-question':21.27,'02b-reponse':11.6,'03-ouf':5.8,'04-commentaire':9.88,'05-abonne':6.10};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-calculer':.7,'02-question':3.3,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,cal,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortCercle();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#carte .choix{font-size:48px!important;}#pause{font-size:52px!important;line-height:1.12;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-calculer',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const tCorde=m0(7), t4=m0(9), tJai=m0(11), tSand=m0(14), t6=m0(16);
  const cDev=m1(3), cDer=m1(7), cPlus=m1(10), c8=m1(13), cAtt=m1(15);
  const tC=mr(1), rDans=mr(9), rRayon=mr(15), r6=mr(19), rHors=mr(22);
  const oSauve=m3(4), oMais=m3(5), o3=m3(10);
  const k5=m4(6), kDist=m4(13), kBrins=m4(16), tRep=m4(22);
  const finTitre=tJai-.08, finR=rDans-.08;
  const S=45, R=4*S;          /* 1 m = 45 px : la corde de 4 m = 180 px */
  const xS=DI_CX+6*S, yS=DI_CY;  /* le sandwich, à 6 m à droite du piquet */
  const xH=DI_CX-3*S*.7, yH=DI_CY-3*S*.71;  /* le chapeau, à 3 m en haut à gauche */

  function cote(c,x1,y1,x2,y2,txt,coul,dy=-34,z=1){ segCraie(c,x1,y1,x2,y2,1,coul,5); ecrire(c,txt,(x1+x2)/2,(y1+y2)/2+dy,58*z,coul); }
  function zone(c,u){ if(u<=0) return; c.fillStyle=CE_DISQUE; c.beginPath(); c.moveTo(DI_CX,DI_CY);
    c.arc(DI_CX,DI_CY,R,0,-Math.min(1,u)*Math.PI*2,true); c.closePath(); c.fill(); arcCraie(c,DI_CX,DI_CY,R,u,CE_BORD,8); }

  function dessiner(T){ const c=tab.c; tab.effacer(); diPre(c);
    if(T>=com){ /* le défi : une corde de 5 m, deux brins aux deux bouts du disque */
      const R5=5*S; diPiquet(c);
      if(T>=k5){ const u=(T-k5)/.9; c.fillStyle=CE_DISQUE; c.beginPath(); c.arc(DI_CX,DI_CY,R5,0,7); if(u>=1) c.fill();
        arcCraie(c,DI_CX,DI_CY,R5,u,CE_BORD,8); diCorde(c,DI_CX+R5*Math.cos(1.1),DI_CY-R5*Math.sin(1.1));
        diChevre(c,DI_CX+R5*Math.cos(1.1),DI_CY-R5*Math.sin(1.1)-6,1,1.2);
        ecrire(c,'Corde :',DI_XR,130,70,DI_CORDE); ecrire(c,'5 m',DI_XR,215,80,DI_CORDE); }
      if(T>=kBrins){ diHerbe(c,DI_CX-R5+16,DI_CY+60); diHerbe(c,DI_CX+R5-16,DI_CY+60); }
      if(T>=kDist){ const z=zoom(T,kDist,.4); diFleche(c,DI_CX-R5+30,DI_CY+110,DI_CX+R5-30,DI_CY+110,(T-kDist)/.6,CRAIE.jaune,6);
        diFleche(c,DI_CX+R5-30,DI_CY+110,DI_CX-R5+30,DI_CY+110,(T-kDist)/.6,CRAIE.jaune,6);
        ecrire(c,'?',DI_CX,DI_CY+160,80*z,CRAIE.jaune); ecrire(c,'La plus',DI_XR,350,68*z,CRAIE.jaune); ecrire(c,'grande',DI_XR,425,68*z,CRAIE.jaune); ecrire(c,'distance ?',DI_XR,500,68*z,CRAIE.jaune); }
      tab.maj(); return; }
    diPiquet(c);
    if(T<q){ /* l'accroche puis le faux calcul : 4 devant + 4 derrière */
      if(T<cal){ const xg=DI_CX+R*Math.cos(.9), yg=DI_CY-R*Math.sin(.9);
        if(T>=tCorde) diCorde(c,xg,yg); diChevre(c,xg,yg-6,1,1.3); diPiquet(c);
        if(T>=t4){ ecrire(c,'Corde :',DI_XR,130,70,DI_CORDE); ecrire(c,'4 m',DI_XR,215,84*zoom(T,t4,.4),DI_CORDE); }
        if(T>=tSand) diSandwich(c,xS,yS,1.3);
        if(T>=t6){ segCraie(c,DI_CX,DI_CY+60,xS,yS+60,Math.min(1,(T-t6)/.5),'#fff',4); ecrire(c,'6 m',(DI_CX+xS)/2,DI_CY+100,58,CRAIE.blanc);
          ecrire(c,'Sandwich :',DI_XR,330,64,CRAIE.blanc); ecrire(c,'6 m',DI_XR,410,84*zoom(T,t6,.4),CRAIE.blanc); }
        tab.maj(); return; }
      /* « 4 m devant… et 4 m derrière… » : la chèvre va et vient sur le diamètre */
      diSandwich(c,xS,yS,1.3);
      let xg=DI_CX+R; if(T>=cDer) xg=DI_CX+R-2*R*Math.min(1,(T-cDer)/.8);
      if(T<cDev) xg=DI_CX+R*Math.max(0,Math.min(1,(T-cal)/.5));
      diCorde(c,xg,DI_CY); diChevre(c,xg,DI_CY-30,T>=cDer?-1:1,1.3); diPiquet(c);
      if(T>=cDev) cote(c,DI_CX,DI_CY+70,DI_CX+R,DI_CY+70,'4 m',DI_CORDE,34);
      if(T>=cDer) cote(c,DI_CX-R,DI_CY+70,DI_CX,DI_CY+70,'4 m',DI_CORDE,34);
      if(T>=cPlus) ecrire(c,'4 + 4',DI_XR,170,84*zoom(T,cPlus,.4),CRAIE.blanc);
      if(T>=c8){ ecrire(c,'= 8 m',DI_XR,270,84*zoom(T,c8,.4),CRAIE.jaune); cote(c,DI_CX-R,DI_CY+150,DI_CX+R,DI_CY+150,'8 m',CRAIE.jaune,34); }
      if(T>=cAtt){ ecrire(c,'Elle va',DI_XR,420,72*zoom(T,cAtt,.4),CRAIE.faux); ecrire(c,'l’atteindre !',DI_XR,500,72*zoom(T,cAtt,.4),CRAIE.faux); }
      tab.maj(); return; }
    if(T<ouf){ /* la réponse : la corde, c'est le rayon ; le disque de 4 m n'atteint pas 6 m */
      const u=Math.max(0,(T-rDans)/1.4), a=.9+u*Math.PI*2, xg=DI_CX+R*Math.cos(a), yg=DI_CY-R*Math.sin(a);
      zone(c,u); diSandwich(c,xS,yS,1.3); diCorde(c,xg,yg); diChevre(c,xg,yg-6,Math.cos(a)>0?1:-1,1.25); diPiquet(c);
      if(T>=rRayon){ segCraie(c,DI_CX,DI_CY,DI_CX+R*Math.cos(1.9),DI_CY-R*Math.sin(1.9),1,CE_RAYON,7);
        ecrire(c,'Rayon :',DI_XR,130,70,CE_RAYON); ecrire(c,'4 m',DI_XR,215,84*zoom(T,rRayon,.4),CE_RAYON); }
      if(T>=r6){ segCraie(c,DI_CX,DI_CY+60,xS,yS+60,1,'#fff',4); ecrire(c,'6 m',(DI_CX+xS)/2+60,DI_CY+100,58,CRAIE.blanc);
        ecrire(c,'6 > 4',DI_XR,340,84*zoom(T,r6,.4),CRAIE.jaune); }
      if(T>=rHors){ ecrire(c,'Hors du',DI_XR,460,70*zoom(T,rHors,.4),CRAIE.ok); ecrire(c,'disque !',DI_XR,540,70*zoom(T,rHors,.4),CRAIE.ok); }
      tab.maj(); return; }
    /* ouf : le sandwich est sauvé… mais le chapeau, à 3 m, est dans le disque */
    zone(c,1); diSandwich(c,xS,yS,1.3); coche(c,xS-40,yS-70,.55);
    let xg=DI_CX+R*Math.cos(-1.35), yg=DI_CY-R*Math.sin(-1.35);
    const kH=T>=o3?Math.min(1,(T-o3)/.6):0;
    if(kH>0){ xg=xg+(xH+40-xg)*kH; yg=yg+(yH+10-yg)*kH; }
    if(T>=oMais) diChapeau(c,xH,yH,T>=o3+1.2?Math.max(0,1-(T-o3-1.2)/.6)*1.2:1.2);
    diCorde(c,xg,yg); diChevre(c,xg,yg-6,kH>0?-1:1,1.25); diPiquet(c);
    ecrire(c,'Sauvé !',DI_XR,150,84*zoom(T,oSauve,.4),CRAIE.ok);
    if(T>=oMais){ ecrire(c,'Chapeau :',DI_XR,320,64,CRAIE.faux); }
    if(T>=o3){ segCraie(c,DI_CX,DI_CY,xH,yH,1,'#fff',4); ecrire(c,'3 m',DI_XR,400,84*zoom(T,o3,.4),CRAIE.faux);
      ecrire(c,'Miam !',DI_XR,520,76*zoom(T,o3+.6,.4),CRAIE.faux); }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-calculer'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  qd('Question !');
  const phraseQ=[qd('Le sandwich est à 6 mètres du piquet.'),qd('Avec 4 mètres de corde,'),qd('Biscotte peut-elle l’atteindre ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.saute(2); const rep=[dr('Biscotte va jusqu’à 4 mètres du piquet,')];
  const groupes=[
    groupe(acc+.1,finTitre,330,62,a0('Biscotte la chèvre est attachée'),a0('avec une corde de 4 mètres.')),
    ...suiteDe(cal,60,62,[a0('J’ai posé mon sandwich'),a0('à 6 mètres du piquet.')]),
    ...suiteDe(q,60,62,[a1('Elle va à 4 mètres devant…'),a1('et 4 mètres derrière…')],[a1('4 plus 4, 8 mètres.')],[a1('Elle va l’atteindre !')]),
    ...suiteDe(ouf,60,62,[dr('dans toutes les directions :'),dr('c’est le rayon.')],[dr('Le sandwich, à 6 mètres,'),dr('est hors du disque.')]),
    ...suiteDe(com,60,62,[a3('Ouf, mon sandwich est sauvé !')],[a3('Mais pas mon chapeau,'),a3('à 3 mètres…')]),
    ...suiteDe(f,60,60,[a4('À toi : avec une corde'),a4('de 5 mètres,')],[a4('quelle est la plus grande distance'),a4('entre deux brins d’herbe'),a4('que Biscotte peut brouter ?')],
      [a4('Réponds en commentaire !')])
  ];
  const tq=k=>mq(k)-q;
  const choix=[['oui, 4 + 4 = 8',tq(17),tq(18)],['oui, si elle tire fort',tq(24),tq(25)],['non, 6 > 4',tq(30),tq(31)]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="30" y="30" width="190" height="190" rx="10" fill="#5c940d"/><circle cx="105" cy="125" r="60" fill="rgba(116,192,252,.45)" stroke="#ff922b" stroke-width="5"/>`+
    `<circle cx="105" cy="125" r="8" fill="#8a5a2b"/><line x1="105" y1="125" x2="148" y2="85" stroke="#ffe066" stroke-width="5"/>`+
    `<polygon points="180,140 210,140 195,115" fill="#ffd8a8" stroke="#8a5a2b" stroke-width="3"/>`+
    `<text x="272" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,acc+1,'Corde de 4 m :<br>elle l’atteint ?'+PARI,mini);
  return { clips,FIN,titre:'Le sandwich',ceinture:0,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,cal,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinCercle(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF});

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<cal) g.fier();
      else if(T<q){ T<cAtt?g.reflechit():g.fier(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tC?g.ouvre():g.pouce(); }
      else if(T<ouf){ T<rHors?g.montre():g.pouce(); }
      else if(T<com){ T<oMais?g.fier():g.oups(); }
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
