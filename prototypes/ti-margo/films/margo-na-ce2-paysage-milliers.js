/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 02 : « Les rivets du chaudronnier »
   (micro ce2_entier_milliers), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-milliers-paysage.json.
   Marc, chaudronnier (gants épais, marteau), assemble une cuve en cuivre avec des rivets. Une caisse = 1 000 rivets, une boîte = 100, un sachet = 10, un rivet = 1.
   Stock : 3 caisses, 4 boîtes, 2 sachets, 5 rivets = 3 425. Le piège : le chiffre des centaines (4) n'est pas le nombre de centaines (30 + 4 = 34).
   Q1 : 5 817, le chiffre des centaines : A 8, B 58, C 5 → A. Q2 : combien de boîtes de cent en tout : A 581, B 8, C 58 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na02P).
   ============================================================ */

/* Une CAISSE en bois de 1 000 rivets : (x, yBas) = le milieu du bas, w = la largeur ; etiq = le texte de sa plaque ('' = vierge) ;
   ouvre (0 → 1) : le couvercle se lève et ses 10 boîtes paraissent au-dessus (lueurB = leur lueur) */
function caisseNa02P(c,x,yBas,w,{z=1,lueur=0,etiq='',tEtiq=60,ouvre=0,lueurB=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.72;
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(ouvre>0){ const bw=w*.17, bh=bw*.75; for(let r=0;r<2;r++) for(let i=0;i<5;i++){ const bx=-w*.43+i*w*.215, by=-h-bh*(r+1)*1.05*Math.min(1,ouvre)+bh*.1;
      boiteNa02P(c,bx+bw/2,by+bh,bw,{lueur:lueurB,mini:true}); } }
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-14,-h-14,w+28,h+28,18); c.fill(); }
  c.fillStyle='#c8873e'; c.strokeStyle='#7a4a1e'; c.lineWidth=Math.max(3,w*.025); c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,74,30,.55)'; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(-w/2,-h+i*h/4); c.lineTo(w/2,-h+i*h/4); c.stroke(); }
  c.strokeStyle='#7a4a1e'; c.lineWidth=Math.max(4,w*.045); c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,0); c.moveTo(w/2,-h); c.lineTo(-w/2,0); c.stroke();
  if(ouvre<=0){ c.fillStyle='#a86a2c'; c.fillRect(-w/2-4,-h-w*.08,w+8,w*.08); }
  if(etiq){ c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.36,-h*.72,w*.72,h*.42,8); c.fill(); c.stroke();
    ecrire(c,etiq,0,-h*.5,tEtiq,'#5f3dc4'); }
  c.restore(); }
/* Une BOÎTE en carton de 100 rivets : (x, yBas), w ; mini = sans rabats (dans une caisse ouverte) */
function boiteNa02P(c,x,yBas,w,{z=1,lueur=0,etiq='',tEtiq=50,mini=false}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.75;
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-(mini?4:12),-h-(mini?4:12),w+(mini?8:24),h+(mini?8:24),8); c.fill(); }
  c.fillStyle='#e9b872'; c.strokeStyle='#8a5a2b'; c.lineWidth=mini?2:4; c.beginPath(); c.rect(-w/2,-h,w,h); c.fill(); c.stroke();
  if(!mini){ c.fillStyle='#d9a35b'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w*.32,-h-w*.16); c.lineTo(0,-h); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(w/2,-h); c.lineTo(w*.32,-h-w*.16); c.lineTo(0,-h); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle='rgba(138,90,43,.5)'; c.fillRect(-w*.06,-h,w*.12,h);
  if(etiq){ c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.36,-h*.7,w*.72,h*.45,8); c.fill(); c.stroke(); ecrire(c,etiq,0,-h*.47,tEtiq,'#c2255c'); }
  c.restore(); }
/* Le GRAND tableau M C D U de la réponse Q1 (colonnes w, en-tête 85, cases 210) : (x0, yHaut) = le coin haut gauche ; renvoie le milieu des colonnes */
function mcduGrandNa02P(c,x0,yH,w,chiffres,lueurs={}){ const X={}, hE=85, h=210; c.save();
  ['m','c','d','u'].forEach((r,i)=>{ X[r]=x0+w*(i+.5); const l=lueurs[r]||0;
    c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,yH+hE,w,h);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.32*l})`; c.fillRect(x0+i*w,yH,w,hE+h); }
    ecrire(c,r.toUpperCase(),X[r],yH+hE/2,58,coulRangNA(r)); ecrire(c,chiffres[i],X[r],yH+hE+h/2+4,140,coulRangNA(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=5; c.strokeRect(x0,yH,4*w,hE+h);
  c.beginPath(); c.moveTo(x0,yH+hE); c.lineTo(x0+4*w,yH+hE); for(let i=1;i<4;i++){ c.moveTo(x0+i*w,yH); c.lineTo(x0+i*w,yH+hE+h); } c.stroke();
  c.restore(); return X; }
/* Un RIVET : la tête bombée et la tige ; (x, y) = le haut de la tête ; r = le rayon de la tête */
function rivetNa02P(c,x,y,r,{lueur=0}={}){ c.save(); if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.arc(x,y+r*.8,r*1.6,0,7); c.fill(); }
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.rect(x-r*.32,y+r*.55,r*.64,r*1.5); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(x,y+r*.6,r,r*.65,0,Math.PI,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(x-r*.35,y+r*.2,r*.22,r*.13,-.5,0,7); c.fill(); c.restore(); }
/* Un SACHET transparent de 10 rivets, noué en haut : (x, yBas), w */
function sachetNa02P(c,x,yBas,w,{z=1,lueur=0,etiq='',tEtiq=44}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*1.25;
  c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-12,-h-30,w+24,h+42,16); c.fill(); }
  c.fillStyle='rgba(208,235,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=3; c.beginPath(); c.moveTo(-w*.18,-h); c.lineTo(-w/2,-h*.7); c.lineTo(-w/2,0); c.lineTo(w/2,0); c.lineTo(w/2,-h*.7); c.lineTo(w*.18,-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-w*.2,-h-6,w*.4,10);
  const r=w*.1; for(let i=0;i<10;i++){ const cx=-w*.32+(i%4)*w*.21+(Math.floor(i/4)%2)*w*.1, cy=-h*.18-Math.floor(i/4)*h*.2; rivetNa02P(c,cx,cy-r,r); }
  if(etiq){ c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.42,-h*.92,w*.84,h*.28,8); c.fill(); c.stroke(); ecrire(c,etiq,0,-h*.78,tEtiq,'#e8590c'); }
  c.restore(); }
/* MARC, le chaudronnier : bleu de travail, gants épais orange, un marteau ; (x, yBas) = les pieds ; ≈ 460 px à s = 1 */
function marcNa02P(c,x,yBas,s=1,{T=0,tape=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-46,-220,42,206,12); c.roundRect(4,-220,42,206,12); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-56,-24,54,24,8); c.roundRect(2,-24,54,24,8); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-62,-410,124,210,28); c.fill(); c.fillStyle='#1864ab'; c.fillRect(-20,-380,40,40);
  const a=tape*.5*Math.max(0,Math.sin(T*9));
  c.strokeStyle='#1c7ed6'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-58,-390); c.lineTo(-80,-300); c.stroke();
  c.beginPath(); c.moveTo(58,-390); c.lineTo(100,-330-60*a); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(-82,-290,20,0,7); c.arc(104,-322-60*a,20,0,7); c.fill();
  c.save(); c.translate(104,-322-60*a); c.rotate(-.4-a); c.fillStyle='#8a5a2b'; c.fillRect(-6,-90,12,90); c.fillStyle='#495057'; c.fillRect(-26,-110,52,28); c.restore();
  c.fillStyle=PEAU; c.fillRect(-15,-440,30,34); c.beginPath(); c.arc(0,-476,46,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-490,47,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-480,5.5,0,7); c.arc(16,-480,5.5,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-24,-466,48,8);
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-454,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La cuve en cuivre et ses rangées de rivets */
function cuveNa02P(c,x,yBas,w,h,T){ c.save(); const g=c.createLinearGradient(x-w/2,0,x+w/2,0); g.addColorStop(0,'#a8552a'); g.addColorStop(.45,'#e8925a'); g.addColorStop(1,'#a8552a');
  c.fillStyle=g; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,30); c.fill(); c.fillStyle='#c46a3a'; c.beginPath(); c.ellipse(x,yBas-h,w/2,30,0,0,7); c.fill();
  c.fillStyle='#ffd8a8'; for(const yy of [yBas-h*.7,yBas-h*.35]) for(let i=0;i<9;i++){ c.beginPath(); c.arc(x-w*.42+i*w*.105,yy,7,0,7); c.fill(); }
  c.restore(); }
/* L'atelier du chaudronnier : mur de briques claires, sol de béton, étagère de caisses */
function atelierNa02P(c){ c.fillStyle='#f3d9c4'; c.fillRect(-120,0,1300,720);
  c.strokeStyle='rgba(160,90,50,.18)'; c.lineWidth=3; for(let y=30;y<600;y+=44){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); for(let x=-120+((y/44)%2)*50;x<1180;x+=100){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+44); c.stroke(); } }
  c.fillStyle='#adb5bd'; c.fillRect(-120,600,1300,120); c.fillStyle='#868e96'; c.fillRect(-120,600,1300,8); }
/* Un établi (fond clair) pour les explications */
function etabliNa02P(c){ c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720); c.fillStyle='#d9a35b'; c.fillRect(-120,560,1300,160);
  c.strokeStyle='rgba(122,74,30,.3)'; c.lineWidth=3; for(const y of [600,650,700]){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); } }

FILMS['milliers']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.835,'01-paquets':10.235,'02-stock':7.215,'03-piege':12.185,'04-question':15.97,'04b-reponse':10.345,
    '05-question':17.155,'05b-reponse':8.535,'06-appris':11.005,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-paquets':1.2,'02-stock':1.2,'03-piege':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pq,st,pi,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMarc0=m0('Marc'), tChaud0=m0('chaudronnier'), tCuves0=m0('cuves'), tRivets0=m0('rivets'), tMilliers0=m0('milliers');
  const m1=(w,n=1)=>mot('01-paquets',w,n), tCaisse1=m1('caisse'), tMille1=m1('mille'), tBoite1=m1('boîte'), tCent1=m1('cent'), tSachet1=m1('sachet'), tDix1=m1('dix'),
    tRivet1=m1('rivet'), tUnite1=m1('unité');
  const m2=(w,n=1)=>mot('02-stock',w,n), tTrois2=m2('trois'), tQuatre2=m2('quatre'), tDeux2=m2('deux'), tCinq2=m2('cinq'), tTrois2b=m2('trois',2);
  const m3=(w,n=1)=>mot('03-piege',w,n), tChiffre3=m3('chiffre'), tQuatre3=m3('quatre'), tOuvre3=m3("j'ouvre"), tDix3=m3('dix'), tTrente3=m3('Trente'), tPlus3=m3('plus'),
    tQuatre3b=m3('quatre',2), t34=m3('trente-quatre'), tCent3=m3('centaines',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tCommandeQ=mq1('commande'), tCinqQ=mq1('cinq'), tQuelQ=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tDroite1=mr1('droite'), tU1=mr1('unités'), tD1=mr1('dizaines'), tC1=mr1('centaines'), tHuit1=mr1('huit');
  const mq2=(w,n=1)=>mot('05-question',w,n), tCinqQ2=mq2('cinq'), tBoitesQ2=mq2('boîtes'), tToutQ2=mq2('tout'), tCaissesQ2=mq2('caisses');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCinq2r=mr2('Cinq'), t50=mr2('cinquante'), tPlus2=mr2('Plus'), tHuit2=mr2('huit'), t58=mr2('cinquante-huit');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMillierA=mA('millier'), tDixA=mA('dix'), tChiffreA=mA('chiffre'), tPlaceA=mA('place'), tNombreA=mA('nombre'), tCellesA=mA('celles'), tMilliersA=mA('milliers');
  const finTitre=tMarc0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', VIOLET='#5f3dc4';
  const lu=(T,a,b)=>T>=a&&T<b?.9:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,'left'); };
      L(tMillierA,'1 millier',90,150,CRAIE.r3,54); L(tDixA,`= 10 centaines`,410,150,CRAIE.r2,54);
      L(tChiffreA,`le chiffre des centaines${NBSP}:`,90,285,CRAIE.blanc,54); L(tPlaceA,'une seule place',190,370,CRAIE.jaune,54);
      L(tNombreA,`le nombre de centaines${NBSP}:`,90,505,CRAIE.blanc,54); L(tCellesA,'aussi celles',190,590,CRAIE.jaune,54); L(tMilliersA,'des milliers',600,590,CRAIE.r3,54);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 5 caisses et 8 boîtes ; réponse : les caisses s'ouvrent, 50 boîtes ; 50 + 8 = 58 */
      etabliNa02P(c); const rep=T>=r2;
      if(T>=tCinqQ2) ecrire(c,'5'+NBSP+'817 rivets',215,60,68*zoom(T,tCinqQ2,.4),'#212529');
      const ouv=rep?entreE(T,tCinq2r,tCinq2r+.6):0, lB=rep&&T>=t50&&T<tPlus2?1:(rep&&T>=t58?.6:0);
      [[55,355],[215,355],[375,355],[135,505],[295,505]].forEach(([x,y])=>caisseNa02P(c,x,y,140,{ouvre:ouv,lueurB:lB}));
      const lb=rep&&T>=tHuit2?1:0;
      [-35,35,105,175,245,315,385,455].forEach(x=>boiteNa02P(c,x,688,64,{lueur:lb}));
      if(!rep&&T>=tToutQ2) etiquetteME(c,`boîtes de 100${NBSP}?`,215,160,56,{z:zoom(T,tToutQ2,.45),coul:ROSE,lueur:1});
      if(rep){ if(T>=t50&&T<t58) etiquetteME(c,'50 boîtes',215,148,58,{z:zoom(T,t50,.45),coul:VIOLET,lueur:T<tPlus2?1:0});
        if(T>=tPlus2) etiquetteME(c,`+${NBSP}8 boîtes`,215,570,52,{z:zoom(T,tPlus2,.45),coul:'#c2255c'});
        if(T>=t58){ bandeauE(c,215,150,500,90,1); ecrire(c,`50 + 8 = 58`,215,152,70*zoom(T,t58,.4),CRAIE.ok); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le bon de commande 5 817 ; réponse : M C D U, je compte depuis la droite */
      etabliNa02P(c); const rep=T>=r1;
      if(!rep){ c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-10,80,470,420); c.fillStyle='#fffdf3'; c.fillRect(-20,70,470,420);
        c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let y=150;y<480;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(430,y); c.stroke(); }
        if(T>=tCommandeQ) ecrire(c,'Commande',215,125,52*zoom(T,tCommandeQ,.4),BLEU);
        if(T>=tCinqQ) ecrire(c,'5'+NBSP+'817',215,280,130*zoom(T,tCinqQ,.4),'#212529');
        if(T>=tCinqQ) ecrire(c,'rivets',215,400,56*zoom(T,tCinqQ,.4),'#495057');
        if(T>=tQuelQ){ etiquetteME(c,'chiffre des',215,565,54,{z:zoom(T,tQuelQ,.45),coul:ROSE,lueur:1}); etiquetteME(c,`centaines${NBSP}?`,215,650,54,{z:zoom(T,tQuelQ,.45),coul:ROSE,lueur:1}); }
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(-74,28,586,664,28); c.fill();
      const X=mcduGrandNa02P(c,-50,50,135,['5','8','1','7'],{u:lu(T,tU1,tD1),d:lu(T,tD1,tC1),c:T>=tC1?.9:0});
      if(T>=tDroite1){ const u=entreE(T,tDroite1,tC1); c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=7; const xa=X.u+45, xb=xa-(X.u-X.c+90)*u;
        c.beginPath(); c.moveTo(xa,378); c.lineTo(xb,378); c.stroke(); c.beginPath(); c.moveTo(xb-16,378); c.lineTo(xb+6,362); c.lineTo(xb+6,394); c.closePath(); c.fill(); }
      [['unités',tU1,390,CRAIE.r0],['dizaines',tD1,X.d,CRAIE.r1],['centaines',tC1,X.c,CRAIE.r2]].forEach(([s,t,x,col],i)=>{ if(T>=t) ecrire(c,s,x,430+i*60,56*zoom(T,t,.4),col); });
      if(T>=tHuit1){ bandeauE(c,220,640,500,84,1); ecrire(c,`centaines${NBSP}: 8`,220,642,60*zoom(T,tHuit1,.4),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=pi){ /* 03 : le chiffre des centaines (4) ; j'ouvre les 3 caisses : 30 boîtes, + 4 = 34 centaines */
      etabliNa02P(c);
      graverChiffresNa02P(c,T,190,95,124,['3','4','2','5'],T>=tChiffre3?1:-1);
      if(T>=tChiffre3) etiquetteME(c,`chiffre des centaines${NBSP}: 4`,715,95,50,{z:zoom(T,tChiffre3,.45),coul:ROSE,lueur:T>=tQuatre3&&T<tOuvre3?1:0});
      const ouv=entreE(T,tDix3-.3,tDix3+.4), lB=T>=tTrente3&&T<tPlus3+.2?1:0;
      [135,395,655].forEach(x=>caisseNa02P(c,x,480,230,{ouvre:T>=tOuvre3?ouv:0,lueurB:lB}));
      for(let i=0;i<4;i++) boiteNa02P(c,880+(i%2)*122,i<2?480:340,110,{lueur:T>=tQuatre3b&&T<t34?1:0});
      if(T>=tTrente3) ecrire(c,'30',395,535,80*zoom(T,tTrente3,.4),VIOLET);
      if(T>=tPlus3) ecrire(c,`+${NBSP}4`,940,535,80*zoom(T,tPlus3,.4),ROSE);
      if(T>=t34) etiquetteME(c,`30 + 4 = 34`,255,640,64,{z:zoom(T,t34,.45),coul:VERT,lueur:1});
      if(T>=tCent3) etiquetteME(c,'34 centaines en tout',790,640,50,{z:zoom(T,tCent3,.45),coul:VERT});
      tab.maj(); return; }

    if(T>=st){ /* 02 : 3 caisses, 4 boîtes, 2 sachets, 5 rivets ; M C D U 3 4 2 5 ; 3 425 */
      etabliNa02P(c);
      const X={m:170,c:420,d:650,u:870};
      if(T>=tTrois2){ const z=zoom(T,tTrois2,.4), l=lu(T,tTrois2,tQuatre2); caisseNa02P(c,X.m-62,215,120,{z,lueur:l}); caisseNa02P(c,X.m+62,215,120,{z,lueur:l}); caisseNa02P(c,X.m,125,120,{z,lueur:l}); }
      if(T>=tQuatre2){ const z=zoom(T,tQuatre2,.4), l=lu(T,tQuatre2,tDeux2); [[-56,215],[56,215],[-56,110],[56,110]].forEach(([dx,y])=>boiteNa02P(c,X.c+dx,y,102,{z,lueur:l})); }
      if(T>=tDeux2){ const z=zoom(T,tDeux2,.4), l=lu(T,tDeux2,tCinq2); sachetNa02P(c,X.d-56,215,96,{z,lueur:l}); sachetNa02P(c,X.d+56,215,96,{z,lueur:l}); }
      if(T>=tCinq2){ const l=lu(T,tCinq2,tTrois2b); [[-62,60],[62,60],[0,110],[-62,160],[62,160]].forEach(([dx,y])=>rivetNa02P(c,X.u+dx,y,30,{lueur:l})); }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(110,350,800,332,26); c.fill();
      mcduNA(c,T,510,572,180,['3','4','2','5'],{tCh:[tTrois2,tQuatre2,tDeux2,tCinq2],lueurs:{m:lu(T,tTrois2,tQuatre2),c:lu(T,tQuatre2,tDeux2),d:lu(T,tDeux2,tCinq2),u:lu(T,tCinq2,tTrois2b)}});
      if(T>=tTrois2b){ bandeauE(c,510,280,420,64,1); ecrire(c,'3'+NBSP+'425 rivets',510,282,52*zoom(T,tTrois2b,.4),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=pq){ /* 01 : une caisse = 1 000, une boîte = 100, un sachet = 10, un rivet = 1 */
      etabliNa02P(c);
      if(T>=tCaisse1) caisseNa02P(c,135,545,320,{z:zoom(T,tCaisse1,.4),etiq:T>=tMille1?'1'+NBSP+'000':'',tEtiq:70,lueur:lu(T,tMille1,tBoite1)});
      if(T>=tBoite1) boiteNa02P(c,470,545,260,{z:zoom(T,tBoite1,.4),etiq:T>=tCent1?'100':'',tEtiq:70,lueur:lu(T,tCent1,tSachet1)});
      if(T>=tSachet1) sachetNa02P(c,760,545,190,{z:zoom(T,tSachet1,.4),etiq:T>=tDix1?'10':'',tEtiq:62,lueur:lu(T,tDix1,tRivet1)});
      if(T>=tRivet1){ rivetNa02P(c,975,400,62,{lueur:T>=tUnite1?1:0}); }
      if(T>=tUnite1) etiquetteME(c,'1',975,610,70,{z:zoom(T,tUnite1,.45),coul:BLEU});
      tab.maj(); return; }

    /* l'accroche : l'atelier ; Marc assemble la cuve en cuivre avec des rivets ; des caisses sur l'étagère */
    atelierNa02P(c);
    c.fillStyle='#8a5a2b'; c.fillRect(-90,250,330,14); caisseNa02P(c,-20,250,110); caisseNa02P(c,110,250,110);
    cuveNa02P(c,640,610,380,360,T);
    marcNa02P(c,920,690,.95,{T,tape:T<tMilliers0?1:0});
    if(T>=tMarc0) etiquetteME(c,'Marc',100,370,56,{z:zoom(T,tMarc0,.45),coul:BLEU});
    if(T>=tChaud0) etiquetteME(c,'chaudronnier',150,460,48,{z:zoom(T,tChaud0,.45),coul:VERT});
    if(T>=tRivets0){ etiquetteME(c,'rivets',640,90,50,{z:zoom(T,tRivets0,.45),coul:ROSE}); rivetNa02P(c,470,160,26); }
    if(T>=tMilliers0) etiquetteME(c,`des milliers${NBSP}!`,150,560,50,{z:zoom(T,tMilliers0,.45),coul:ORANGE,lueur:1});
    tab.maj();
  }
  /* 3 425 écrit en grand, le chiffre des centaines éclairé (lu ≥ 0) */
  function graverChiffresNa02P(c,T,x,y,t,ch,luC){ const pas=t*.6, xs=[x-1.65*pas,x-.35*pas,x+.65*pas,x+1.65*pas];
    if(luC>=0){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(xs[1]-pas*.6,y-t*.62,pas*1.2,t*1.24,14); c.fill(); }
    ch.forEach((d,i)=>ecrire(c,d,xs[i],y,t,i===1&&luC>=0?ROSE:'#212529')); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quel'); const phrase1=[qa('Quel est le chiffre'),qa(`des centaines${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('combien'); const phrase2=[qb('combien de boîtes'),qb('de cent en tout,'),qb('si Marc ouvre'),qb(`les caisses${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse A${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse C${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit',2)],['58',tqa('B'),tqa('cinquante-huit')],['5',tqa('C'),tqa('cinq',2)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Je compte les places'),ra(`depuis la droite${NBSP}:`),ra('unités, dizaines,'),ra('centaines.'),ra('Le chiffre des centaines,'),ra(`c'est huit.`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['581',tqb('A'),tqb('quatre-vingt-un')],['8',tqb('B'),tqb('huit',2)],['58',tqb('C'),tqb('cinquante-huit')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Cinq caisses,'),rb(`c'est cinquante boîtes.`),rb('Plus huit boîtes${NBSP}:'.replace('${NBSP}',NBSP)),rb('cinquante-huit boîtes'),rb('de cent.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-stock')-.2,'Milliers,<br>centaines,<br>dizaines,<br>unités');
  return { clips,FIN,titre:'Les rivets du chaudronnier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pq,st,pi,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tTrois2b&&T<pi)||T>=tCent3?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
