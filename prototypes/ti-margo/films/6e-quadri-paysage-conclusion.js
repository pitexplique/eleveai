/* ============================================================
   Série Quadrilatères 6e — PAYSAGE 07 : « Conclure avec les propriétés » (conclusion), ceinture verte, 04/12/2026.
   Voix validée : manim/voix/6e-quadri-conclusion.json. Socle : films/6e-quadri-paysage.js (filmQuadriP).
   Robin, contrôleur qualité dans une usine de carrelage : chaque carreau a une fiche ; il dit ce qui est SÛR.
   Fiche 1 : 4 angles droits → rectangle, sûr. Fiche 2 : 4 côtés égaux → pas sûr que ce soit un carré : losange.
   Contre-exemple : un losange aplati. Q1 → A (seulement un rectangle) ; piège : une paire de côtés égaux ne suffit pas ;
   Q2 → C (carré) ; défi : 3 fiches, la fiche 3 (2 côtés égaux) → seulement un quadrilatère. Questions à x < 480.
   ============================================================ */
/* PROPRIÉTÉS (05/12) : barré LISIBLE (un trait fin au milieu, pas la grosse croix du socle) et carte de question
   un peu plus petite (elle débordait en bas). Locaux à ce film : le socle 6e-quadri-paysage.js n'est pas touché. */
function ppTexteBarre(c,T,tB,s,x,y,taille=60,coul=CRAIE.blanc){ ecrire(c,s,x,y,taille,coul); if(T<tB) return;
  c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(s).width+24, u=borne01((T-tB)/.4);
  c.strokeStyle=QD_FAUX; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y+2); c.lineTo(x-w/2+w*u,y+2); c.stroke(); }
function ppCss(){ if(document.getElementById('pp-css')) return; const s=document.createElement('style'); s.id='pp-css';
  s.textContent='body #carte .q{font-size:38px!important;} body #carte .choix{font-size:52px!important;min-height:80px!important;}'; document.head.append(s); }

const CF_PAPIER='#fff3bf', CF_ENCRE='#5c3d1e', CF_CARREAU='#f08c00';
/* Une fiche : titre + une ou deux lignes, posée en (x, y) */
function cfFiche(c,x,y,titre,lignes,z=1,w=400,bord='#c0803f'){ if(z<=0) return; const h=(64+52*lignes.length)*z;
  c.fillStyle=CF_PAPIER; c.globalAlpha=.95; c.beginPath(); c.roundRect(x-w*z/2,y-h/2,w*z,h,12); c.fill(); c.globalAlpha=1; c.strokeStyle=bord; c.lineWidth=5; c.stroke();
  ecrire(c,titre,x,y-h/2+32*z,38*z,'#a0642c'); lignes.forEach((s,i)=>ecrire(c,s,x,y-h/2+(86+52*i)*z,44*z,CF_ENCRE)); }
/* Un carreau : la figure pleine (orange), contour craie */
function cfCarreau(c,P,op=.35){ c.globalAlpha=op; c.fillStyle=CF_CARREAU; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.globalAlpha=1; qdTrace(c,P,1,QD_FIG,7); }
/* Robin, contrôleur qualité : casque jaune, gilet orange, un bloc-notes à la main */
function cfRobin(c,x,yBas,s,T,bras='bas'){ qdPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#343a40',coiffure:'court',haut:'#fd7e14',bas:'#343a40',bras,T,
  tete:c=>{ c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-300,40,Math.PI,2*Math.PI); c.fill(); c.fillRect(-46,-304,92,10); },
  outil:(c,x,y)=>{ c.fillStyle='#8a5a2b'; c.fillRect(x-20,y-26,40,52); c.fillStyle='#f8f9fa'; c.fillRect(x-15,y-18,30,40); }}); }
/* Le losange de côté L dont le demi-angle (avec l'horizontale) vaut a degrés : 45° = un carré posé sur la pointe */
const cfLos=(cx,cy,L,a)=>qdLosange(cx,cy,L*Math.cos(a*Math.PI/180),L*Math.sin(a*Math.PI/180));

FILMS['conclusion']=function(outils){
  const DUR={'00-garde':6.375,'01-situation':12.355,'02-suffit':8.255,'03-manque':12.455,'04-contre-exemple':11.675,'05-question':18.755,'05b-reponse':8.095,
    '06-piege':9.925,'07-question':17.88,'07b-reponse':6.445,'08-defi':19.05,'08b-correction':10.47,'09-finale':15.775,'10-abonne':6.1};
  const K=(cl,i)=>S0.k(cl,i); let S0=null;
  const RE=qdRect(330,450,420,230), LO=qdLosange(330,450,230,150), QR=qdRect(250,400,400,170), QC=qdCarre(250,400,260);
  const TZ=[[110,560],[490,560],[390,330],[210,330]], TC=[[150,620],[450,620],[370,440],[230,440]];
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  qdVerifier(RE,[0,1,2,3],[],'conclusion rectangle'); qdVerifier(LO,[],[1,1,1,1],'conclusion losange'); qdVerifier(TZ,[],[0,1,0,1],'conclusion trapèze'); qdVerifier(TC,[],[0,1,0,1],'conclusion fiche 3');

  const film=filmQuadriP(outils,{ DUR, titre:'Conclure avec les propriétés', ceinture:3,
    mini:'4 angles droits…<br>un carré ?', tMini:S=>S.e2+4,
    questions:[
      { choix:['<span class="long">non : un rectangle, à coup sûr</span>','<span class="long">oui, forcément</span>','<span class="long">non, pas un quadrilatère</span>'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Une fiche dit : 4 angles droits.'),d('Est-ce forcément un carré ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('4 angles droits : c’est sûr,'),d('c’est un rectangle.'),d('Mais un rectangle allongé'),d('n’est pas un carré.')]; } },
      { choix:['un losange, pas un carré','on ne peut rien dire','c’est un carré'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Une fiche dit : 4 côtés égaux'),d('et 4 angles droits.'),d('Que conclut Robin ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d('Les deux propriétés ensemble :'),d('c’est un carré, c’est sûr.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',19)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S; ppCss();
      if(T>=S.ap){ /* ce que tu as appris */
        const P=cfLos(240,420,190,24); cfCarreau(c,P); qdCotes(c,P,[1,1,1,1]);
        const L=[[5,'On conclut seulement',CRAIE.blanc,170],[8,'si les informations suffisent',CRAIE.blanc,225],[12,'4 angles droits → rectangle',CRAIE.ok,330],
          [16,'4 côtés égaux → losange',QD_COTE,410],[20,'Pour dire non :',CRAIE.blanc,520],[24,'une figure qui contredit',QD_FAUX,580]];
        L.forEach(([w,s,col,y])=>{ const t=K('09-finale',w); if(T>=t) ecrire(c,s,725,y,42*zz(T,t),col); });
        return; }
      if(T>=S.co){ /* correction : fiche 3, seulement un quadrilatère */
        cfFiche(c,300,200,'Fiche 3',['2 côtés égaux'],1.1); cfCarreau(c,TC); qdCotes(c,TC,[0,1,0,1]);
        if(T>=K('08b-correction',9)) ppTexteBarre(c,T,K('08b-correction',9)+.3,'rectangle',XT,220,56,CRAIE.blanc);
        if(T>=K('08b-correction',13)) ppTexteBarre(c,T,K('08b-correction',13)+.3,'losange',XT,330,56,CRAIE.blanc);
        if(T>=K('08b-correction',18)){ const z=zz(T,K('08b-correction',18)); ecrire(c,'seulement',XT,460,54*z,CRAIE.ok); ecrire(c,'un quadrilatère',XT,530,54*z,CRAIE.ok); }
        return; }
      if(T>=S.de){ /* le défi : trois fiches */
        qdBandeauDefi(c,T,S.de);
        /* FIGURE (05/12) : fiches écartées (centres 180 / 528 / 876) et grossissement doux (k = .15) : elles ne se touchent plus */
        [[8,180,'Fiche 1',['4 côtés égaux']],[13,528,'Fiche 2',['4 angles droits']],[18,876,'Fiche 3',['2 côtés égaux']]].forEach(([w,x,t,l])=>{ const tt=K('08-defi',w); if(T>=tt) cfFiche(c,x,250,t,l,zoom(T,tt,.15)*.78,390); });
        if(T>=K('08-defi',23)) ecrire(c,'Ni rectangle, ni losange ?',528,450,52*zz(T,K('08-defi',23)),CF_PAPIER);
        return; }
      if(T>=S.q2){ /* question 2 : 4 côtés égaux et 4 angles droits (à gauche) */
        cfCarreau(c,QC); if(T>=K('07-question',4)) qdCotes(c,QC,[1,1,1,1]); if(T>=K('07-question',8)) qdCoins(c,QC,[0,1,2,3],26);
        if(T>=S.r2&&T>=K('07b-reponse',8)) ecrire(c,'un carré',250,610,54*zz(T,K('07b-reponse',8)),CRAIE.ok);
        return; }
      if(T>=S.pi){ /* le piège : une seule paire de côtés égaux */
        qdBandeauPiege(c,T,S.pi); cfCarreau(c,TZ); if(T>=K('06-piege',5)) qdCotes(c,TZ,[0,1,0,1]);
        if(T>=K('06-piege',5)) ecrire(c,'1 paire de côtés égaux',XT,220,48*zz(T,K('06-piege',5)),QD_COTE);
        if(T>=K('06-piege',5)) ppTexteBarre(c,T,K('06-piege',9),'→ losange',XT,310,56,CRAIE.blanc);
        if(T>=K('06-piege',12)) ecrire(c,'Losange :',XT,440,52*zz(T,K('06-piege',12)),CRAIE.blanc);
        if(T>=K('06-piege',19)) ecrire(c,'les 4 côtés égaux',XT,515,52*zz(T,K('06-piege',19)),CRAIE.ok);
        return; }
      if(T>=S.q1){ /* question 1 : 4 angles droits (rectangle allongé, à gauche) */
        cfCarreau(c,QR); if(T>=K('05-question',4)) qdCoins(c,QR,[0,1,2,3],26);
        if(T>=S.r1&&T>=K('05b-reponse',9)) ecrire(c,'un rectangle',250,560,52*zz(T,K('05b-reponse',9)),CRAIE.ok);
        if(T>=S.r1&&T>=K('05b-reponse',13)) ecrire(c,'allongé : pas un carré',250,625,40*zz(T,K('05b-reponse',13)),QD_FAUX);
        return; }
      if(T>=S.e3){ /* le contre-exemple : directement le losange APLATI (25°), 4 côtés codés égaux, pas un carré (relecture 05/12 : plus de carré sur la pointe au début) */
        const P=cfLos(330,440,220,25);
        cfCarreau(c,P); qdCotes(c,P,[1,1,1,1]);
        if(T>=K('04-contre-exemple',2)) ecrire(c,'Pour dire non :',XT,170,52*zz(T,K('04-contre-exemple',2)),CRAIE.blanc);
        if(T>=K('04-contre-exemple',4)) ecrire(c,'je dessine une figure',XT,240,46*zz(T,K('04-contre-exemple',4)),CRAIE.blanc);
        if(T>=K('04-contre-exemple',17)) ecrire(c,'un losange aplati',XT,370,52*zz(T,K('04-contre-exemple',17)),CF_PAPIER);
        if(T>=K('04-contre-exemple',20)) ecrire(c,'4 côtés égaux',XT,450,52*zz(T,K('04-contre-exemple',20)),QD_COTE);
        if(T>=K('04-contre-exemple',23)) ecrire(c,'mais pas un carré',XT,530,52*zz(T,K('04-contre-exemple',23)),QD_FAUX);
        return; }
      if(T>=S.e2){ /* fiche 2 : 4 côtés égaux → pas sûr que ce soit un carré : un losange */
        cfFiche(c,XT,170,'Fiche 2',['4 côtés égaux'],zz(T,K('03-manque',0))||.001);
        cfCarreau(c,LO); if(T>=K('03-manque',2)) qdCotes(c,LO,[1,1,1,1]);
        if(T>=K('03-manque',10)) ecrire(c,'un carré ?',XT,320,54*zz(T,K('03-manque',10)),CRAIE.blanc);
        if(T>=K('03-manque',11)) ecrire(c,'Non !',XT,400,60*zz(T,K('03-manque',11)),QD_FAUX);
        if(T>=K('03-manque',17)) ecrire(c,'rien sur les angles',XT,475,46*zz(T,K('03-manque',17)),CRAIE.blanc);
        if(T>=K('03-manque',23)) ecrire(c,'sûr : un losange',XT,560,54*zz(T,K('03-manque',23)),CRAIE.ok);
        return; }
      if(T>=S.e1){ /* fiche 1 : 4 angles droits → rectangle, c'est sûr */
        cfFiche(c,XT,170,'Fiche 1',['4 angles droits'],zz(T,K('02-suffit',0))||.001);
        cfCarreau(c,RE); if(T>=K('02-suffit',2)) qdCoins(c,RE,[0,1,2,3],30);
        if(T>=K('02-suffit',9)) ecrire(c,'un rectangle ?',XT,330,54*zz(T,K('02-suffit',9)),CRAIE.blanc);
        if(T>=K('02-suffit',11)) ecrire(c,'Oui, c’est sûr !',XT,420,56*zz(T,K('02-suffit',11)),CRAIE.ok);
        return; }
      if(T>=S.sit){ /* Robin, le tapis roulant de carreaux, les fiches */
        cfRobin(c,55,745,1.3,T,T>=K('01-situation',19)?'leve':'bas');
        const tu=K('01-situation',8), tf=K('01-situation',15), ts=K('01-situation',21);
        if(T>=tu){ c.fillStyle='#495057'; c.fillRect(360,470,680,50); c.fillStyle='#868e96'; for(let x=380;x<1040;x+=60){ c.beginPath(); c.arc(x,530,12,0,7); c.fill(); }
          const dx=((T-tu)*60)%200; [0,1,2,3].forEach(k=>{ const x=380+k*200+dx; if(x<1000) cfCarreau(c,qdCarre(x,420,90)); }); }
        if(T>=tf) cfFiche(c,700,220,'Fiche',['informations'],zz(T,tf));
        if(T>=ts) ecrire(c,'Ce qui est sûr ?',700,640,54*zz(T,ts),CRAIE.ok);
        return; }
    } });
  return film;
};
