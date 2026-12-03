/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 04 : « Les pâtes de papa » (micro ce1_duree_unites_h_min), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-heures-minutes-short.json.
   Sur le paquet de pâtes : « cuisson : 10 ». Dix quoi ? 10 h, c'est beaucoup trop long ; 10 cm, c'est pour les longueurs : 10 min.
   Bonne réponse B. Commentaire : combien de minutes dans une heure ? Ceinture blanche.
   ============================================================ */

/* La cuisine : carrelage, plan de travail, la plaque de cuisson */
function cuisineDo4E(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(250,176,5,.25)'; c.lineWidth=2; for(let x=0;x<1056;x+=80){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,540); c.stroke(); }
  for(let y=0;y<540;y+=80){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#868e96'; c.fillRect(0,540,1056,26); c.fillStyle='#dee2e6'; c.fillRect(0,566,1056,154); }
/* La casserole sur le feu, avec la vapeur qui monte (et des pâtes qui dépassent si pates) ; (x, yBas) = le milieu du fond */
function casseroleDo4E(c,x,yBas,w,T,{pates=true}={}){ const h=w*.55;
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,yBas+8,w*.55,14,0,0,7); c.fill();
  c.fillStyle='#ff6b6b'; for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(x-w*.36+k*w*.18,yBas+4,10,5,0,0,7); c.fill(); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,[6,6,24,24]); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+w/2-4,yBas-h+16,w*.4,22,10); c.fill();
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(x,yBas-h,w/2-4,16,0,0,7); c.fill();
  if(pates){ c.strokeStyle='#fcc419'; c.lineWidth=6; for(let k=0;k<7;k++){ const a=-.5+k*.16; c.beginPath(); c.moveTo(x-w*.25+k*w*.08,yBas-h+6); c.lineTo(x-w*.25+k*w*.08+Math.sin(a)*w*.3,yBas-h-w*.32); c.stroke(); } }
  c.strokeStyle='rgba(206,212,218,.9)'; c.lineWidth=10; c.lineCap='round';
  for(let k=0;k<3;k++){ const u=(T*.5+k/3)%1, xx=x-w*.25+k*w*.25, yy=yBas-h-30-u*180; c.globalAlpha=1-u; c.beginPath(); c.moveTo(xx,yy); c.quadraticCurveTo(xx+30,yy-30,xx,yy-60); c.stroke(); }
  c.globalAlpha=1; c.lineCap='butt'; }
/* Le paquet de pâtes : carton bleu, fenêtre sur les pâtes, l'étiquette « cuisson » ; (x, y) = coin haut-gauche */
function paquetDo4E(c,x,y,w,h,txt,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-20,y-20,w+40,h+40,24); c.fill(); }
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.font=`900 ${Math.round(w*.16)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('PÂTES',x+w/2,y+h*.12);
  c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(x+w*.15,y+h*.22,w*.7,h*.34,14); c.fill();
  c.strokeStyle='#fab005'; c.lineWidth=7; c.lineCap='round'; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(x+w*.24+k*w*.1,y+h*.27); c.lineTo(x+w*.2+k*w*.1,y+h*.51); c.stroke(); } c.lineCap='butt';
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+w*.06,y+h*.62,w*.88,h*.32,12); c.fill();
  c.fillStyle='#495057'; c.font=`700 ${Math.round(w*.13)}px "Segoe UI"`; c.fillText('cuisson :',x+w/2,y+h*.7);
  if(txt){ c.fillStyle='#c2255c'; c.font=`900 ${Math.round(w*.21)}px "Segoe UI"`; c.fillText(txt,x+w/2,y+h*.855); } }
/* Papa : grand, chemise verte, tablier blanc ; (x, yBas) = les pieds */
function papaDo4E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68e5a';
  c.fillStyle='#343a40'; c.fillRect(-30,-150,26,150); c.fillRect(4,-150,26,150);
  c.strokeStyle='#2f9e44'; c.lineWidth=19; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-260); c.lineTo(-70,-190); c.lineTo(-44,-150); c.moveTo(40,-260); c.lineTo(88,-205); c.lineTo(120,-230); c.stroke(); c.lineCap='butt';
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-48,-282,96,160,18); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-232,76,190,10); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-318,38,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-330,38,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(-13,-318,4,5,0,0,7); c.ellipse(13,-318,4,5,0,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-18,-302,36,8,4); c.fill();
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,10,.2*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-44,-150,12,0,7); c.arc(120,-230,12,0,7); c.fill(); c.restore(); }
/* Une croix rouge qui se trace (u 0 → 1) sur une zone de demi-largeur w, demi-hauteur h */
function croixDo4E(c,x,y,w,h,u){ if(u<=0) return; c.strokeStyle='#e03131'; c.lineWidth=10; c.lineCap='round';
  const a=Math.min(1,u*2), b=Math.max(0,u*2-1); c.beginPath(); c.moveTo(x-w,y-h); c.lineTo(x-w+2*w*a,y-h+2*h*a); c.stroke();
  if(b>0){ c.beginPath(); c.moveTo(x+w,y-h); c.lineTo(x+w-2*w*b,y-h+2*h*b); c.stroke(); } c.lineCap='butt'; }

FILMS['heures-minutes']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.06,'01-question':12.235,'01b-reponse':8.785,'02-commentaire':6.99,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPapa0=m0('Papa'), tPates0=m0('pâtes'), tPaquet0=m0('paquet'), tDix0=m0('dix'), tQuoi0=m0('quoi');
  const mq=(w,n=1)=>mot('01-question',w,n), tCuisQ=mq('cuisent');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDixR=mr('Dix'), tLongR=mr('long'), tDixMinR=mr('minutes'), tCmR=mr('centimètres'), tLongueursR=mr('longueurs');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tMinC=mc('minutes'), tHeureC=mc('heure'), tDis=mc('Dis-le');
  const finTitre=tPapa0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 1 h = ? min */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,90,80*zoom(T,tToiC,.4),ROSE);
      horlogeDO(c,250,420,200,{h:12,m:0,nombres:'tous'});
      if(T>=tHeureC) ecrire(c,`1${NBSP}h =`,700,330,120*zoom(T,tHeureC,.4),FONCE);
      if(T>=tHeureC+.3){ rondNombreE(c,'?',640,500,62,{z:zoom(T,tHeureC+.3,.5),coul:ORANGE}); ecrire(c,'min',850,500,96*zoom(T,tHeureC+.3,.4),BLEU); }
      if(T>=tMinC&&T<tHeureC) ecrire(c,'min',850,500,96*zoom(T,tMinC,.4),BLEU);
      tab.maj(); return; }

    if(T>=r){ /* la réponse : 10 min */
      cuisineDo4E(c);
      paquetDo4E(c,60,90,330,500,T>=tDixMinR?`10${NBSP}min`:`10`,{lueur:T>=tDixMinR?1:0});
      if(T>=tDixR){ etiquetteME(c,`10${NBSP}h`,620,140,70,{z:zoom(T,tDixR,.45),coul:'#868e96'}); croixDo4E(c,620,140,110,50,entreE(T,tLongR,tLongR+.5)); }
      if(T>=tLongR) ecrire(c,'trop long',880,140,52*zoom(T,tLongR,.4),'#e03131');
      if(T>=tDixMinR) etiquetteME(c,`10${NBSP}min`,620,320,84,{z:zoom(T,tDixMinR,.45),coul:ROSE,lueur:1});
      if(T>=tCmR){ etiquetteME(c,`10${NBSP}cm`,620,500,70,{z:zoom(T,tCmR,.45),coul:'#868e96'}); croixDo4E(c,620,500,120,50,entreE(T,tLongueursR,tLongueursR+.5)); }
      if(T>=tLongueursR) ecrire(c,'longueurs',890,500,50*zoom(T,tLongueursR,.4),BLEU);
      tab.maj(); return; }

    if(T>=q){ /* la question : la casserole fumante, le paquet en grand */
      cuisineDo4E(c);
      casseroleDo4E(c,330,560,330,T);
      paquetDo4E(c,640,60,330,500,'10');
      if(T>=tCuisQ) rondNombreE(c,'?',560,130,56,{z:zoom(T,tCuisQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* la cuisine : papa et moi, la casserole, le paquet */
    cuisineDo4E(c);
    papaDo4E(c,150,700,1.45);
    if(T>=tPates0-.3) casseroleDo4E(c,470,560,250,T,{pates:T>=tPates0});
    if(T>=tPaquet0-.3) paquetDo4E(c,720,140,240,360,T>=tDix0?'10':'');
    if(T>=tQuoi0) rondNombreE(c,'?',840,72,52,{z:zoom(T,tQuoi0,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Les pâtes cuisent :')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Dix heures,'),rd('c\'est beaucoup'),rd('trop long :'),rd('dix minutes !'),rd('Et les centimètres,'),rd('c\'est pour'),rd('les longueurs.')];

  const miniC=`<svg width="250" height="330" viewBox="0 0 250 330"><rect x="10" y="10" width="230" height="310" rx="14" fill="#1c7ed6" stroke="#1864ab" stroke-width="6"/>`+
    `<text x="125" y="62" font-family="Segoe UI" font-weight="900" font-size="40" fill="#fff" text-anchor="middle">PÂTES</text>`+
    `<rect x="24" y="190" width="202" height="116" rx="12" fill="#fff"/><text x="125" y="228" font-family="Segoe UI" font-weight="700" font-size="28" fill="#495057" text-anchor="middle">cuisson :</text>`+
    `<text x="125" y="285" font-family="Segoe UI" font-weight="900" font-size="54" fill="#c2255c" text-anchor="middle">10&#160;?</text></svg>`;
  poserMiniature(outils,q-.3,'Dix quoi&nbsp;?<br>h, min ou cm&nbsp;?',miniC);
  return { clips,FIN,titre:'Les pâtes de papa',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`10${NBSP}h`,tq('A'),tq('heures')],[`10${NBSP}min`,tq('B'),tq('minutes')],[`10${NBSP}cm`,tq('C'),tq('centimètres')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tDixMinR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
