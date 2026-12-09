/* ============================================================
   Série Durées 6e — PAYSAGE 02 : « Convertir des durées » (duree_convertir), ceinture verte, 09/12/2026. (Pas de short : le short
   « diagonale » existe déjà.) Voix : manim/voix/6e-duree-temps-convertir.json (NOUVELLE, go du 09/12). Socle : films/6e-duree-paysage.js.
   Maëlle, boulangère : sa pâte repose 150 min. Les durées ne comptent pas par 10 (1 h = 60 min, 1 min = 60 s, 1 jour = 24 h,
   1 semaine = 7 jours). Vers les minutes : × 60 (3 h 20 min = 180 + 20 = 200 min, trois cadrans pleins et un tiers).
   Vers les heures : des PAQUETS de 60 (la barre de 150 min se coupe en 60 | 60 | 30 → 2 h 30 min).
   Q1 → B (900 s ÷ 60 = 15 min) ; piège : 150 min n'est pas 1 h 50 ; Q2 → A (72 h = 3 paquets de 24 h = 3 jours) ;
   défi : la bûche, 2 h 45 + 35 min → 165 + 35 = 200 min = 3 h 20 min.
   ⛔ Les barres ont des longueurs JUSTES (k px par minute) : alVerifier. Questions à x < 500.
   ============================================================ */
/* Maëlle, boulangère : tablier blanc fariné, calot blanc, une baguette dans la main */
function cvMaelle(c,x,yBas,s,T,bras='bas'){ duPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#a0522d',coiffure:'chignon',haut:'#ffe8cc',bas:'#495057',tablier:'#f8f9fa',chaussures:'#343a40',bras,T,
  tete:c=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-338,76,30,10); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-20,-258,5,0,7); c.arc(14,-262,4,0,7); c.fill(); },
  outil:(c,x,y)=>{ c.save(); c.translate(x,y); c.rotate(-.9); c.fillStyle='#e8a33d'; c.strokeStyle='#9c5a12'; c.lineWidth=4; c.beginPath(); c.roundRect(-20,-14,150,28,14); c.fill(); c.stroke();
    c.strokeStyle='#fff3bf'; c.lineWidth=3; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(6+i*30,-8); c.lineTo(24+i*30,8); c.stroke(); } c.restore(); } }); }
/* Un pain (boule) : centre (x, y), rayon r */
function cvBoule(c,x,y,r){ c.fillStyle='#d9892b'; c.strokeStyle='#8a4b0f'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,r,r*.72,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#ffe8cc'; c.lineWidth=4; for(const d of [-.35,0,.35]){ c.beginPath(); c.moveTo(x+d*r-r*.18,y-r*.3); c.lineTo(x+d*r+r*.18,y+r*.3); c.stroke(); } }
/* La pâte dans son bol : (x, yBas), largeur w */
function cvBol(c,x,yBas,w){ c.fillStyle='#f3d9a4'; c.beginPath(); c.ellipse(x,yBas-w*.42,w*.42,w*.2,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-w*.4); c.quadraticCurveTo(x-w/2,yBas,x,yBas); c.quadraticCurveTo(x+w/2,yBas,x+w/2,yBas-w*.4); c.closePath(); c.fill(); c.stroke(); }
/* La bûche de Noël : (x, yBas), longueur w */
function cvBuche(c,x,yBas,w){ const h=w*.36; c.fillStyle='#6b3e1e'; c.strokeStyle='#3b2412'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,h*.45); c.fill(); c.stroke();
  c.strokeStyle='#a0612c'; c.lineWidth=4; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(x-w*.4+i*w*.18,yBas-h*.8); c.quadraticCurveTo(x-w*.3+i*w*.18,yBas-h*.5,x-w*.38+i*w*.18,yBas-h*.2); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(x+w/2-6,yBas-h/2,h*.32,h*.44,0,0,7); c.fill(); c.strokeStyle='#a0612c'; c.beginPath(); c.arc(x+w/2-6,yBas-h/2,h*.18,0,7); c.stroke();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x-w*.1,yBas-h-8,22,10,-.4,0,7); c.ellipse(x+w*.02,yBas-h-8,22,10,.4,0,7); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x-w*.04,yBas-h-12,9,0,7); c.fill(); }
/* Des PAQUETS posés bout à bout sur une barre : (x, y) = coin haut gauche, k px par unité, h = épaisseur ;
   paquets = [[valeur, couleur, texte dedans, instant d'apparition, texte dessous]] */
function cvPaquets(c,T,x,y,k,h,paquets,taille=50,tailleS=42){ let xx=x;
  for(const [v,coul,txt,t,sous] of paquets){ const w=v*k; if(T>=t){ alBarre(c,xx,y,w,h,{u:alAp(T,t,.4),coul,txt,taille});
      if(sous&&T>=t+.3) ecrire(c,sous,xx+w/2,y+h+40,tailleS*alZ(T,t+.3),coul); } xx+=w; } }

FILMS['convertir']=function(outils){
  const DUR={'00-garde':10.865,'01-situation':12.16,'02-unites':14.82,'03-vers-minutes':13.175,'04-vers-heures':15.825,'05-question':16.965,'05b-reponse':9.875,
    '06-piege':14.515,'07-question':16.15,'07b-reponse':7.665,'08-defi':15.61,'08b-correction':20.655,'09-finale':19.29,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* barres : 150 min à k = 6 px/min (900 px) ; Q1 900 s à k1 = 0,5 px/s (450) ; Q2 72 h à k2 = 6,5 px/h (468) ; correction 200 min à k3 = 4,8 (960) */
  const k=6, k1=.5, k2=6.5, k3=4.8;
  alVerifier(k,[[60*k,60,'paquet'],[30*k,30,'reste'],[150*k,150,'total']],'convertir 150');
  alVerifier(k3,[[200*k3,200,'défi total'],[60*k3,60,'défi paquet']],'convertir défi');

  const film=filmDureeP(outils,{ DUR, titre:'Convertir des durées', ceinture:3,
    mini:'150 min,<br>combien d’heures&nbsp;?', tMini:S=>S.e3+8,
    questions:[
      { choix:['9 min','15 min','90 min'], bonne:1,
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Le four de Maëlle chauffe'),duPh(d,'pendant 900 s.'),d('Combien de minutes ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('Des secondes vers les minutes :'),d('des paquets de 60.'),duPh(d,'900 ÷ 60, 15 min.')]; } },
      { choix:['3 jours','7 jours','2 jours'], bonne:0,
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [duPh(d,'Le levain de Maëlle se garde 72 h'),d('au frais.'),d('Combien de jours ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [duPh(d,'1 jour, c’est 24 h.'),duPh(d,'72 ÷ 24, 3 jours.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const t1=S.ap+.1, tP=K('09-finale',17), tG=K('09-finale',24), tJ=K('09-finale',32);
        ecrire(c,'1 h = 60 min',140,180,56*zz(T,t1),DU_H); ecrire(c,'1 min = 60 s',528,180,56*zz(T,K('09-finale',9)),DU_M); ecrire(c,'1 jour = 24 h',915,180,56*zz(T,K('09-finale',13)),DU_BOND);
        if(T>=tP){ etiqCraie(c,'vers plus petit : on multiplie',528,310,60*zz(T,tP),DU_BOND); if(T>=K('09-finale',22)) ecrire(c,'h → min : × 60',528,395,54*zz(T,K('09-finale',22)),DU_BOND); }
        if(T>=tG){ etiqCraie(c,'vers plus grand : des paquets',528,500,60*zz(T,tG),DU_OK); if(T>=K('09-finale',29)) ecrire(c,'min → h : paquets de 60',528,585,54*zz(T,K('09-finale',29)),DU_OK); }
        if(T>=tJ) ecrire(c,'jamais par 100 !',528,665,54*zz(T,tJ),DU_FAUX);
        return; }
      if(T>=S.co){ /* correction : 2 h 45 = 165 min ; + 35 = 200 min ; 200 = 3 paquets de 60 + 20 → 3 h 20 min */
        duBandeauDefi(c,T,S.co,'Correction');
        const k8=i=>K('08b-correction',i), t165=k8(11), t200=k8(16), t3p=k8(22), t20=k8(30), tF=k8(31);
        alProg(c,[[k8(1),'2 h 45 :'],[k8(4),'2 h 45 : 2 × 60'],[k8(7),'2 h 45 : 2 × 60 = 120'],[k8(9),'2 h 45 : 120 + 45'],[t165,'2 h 45 : 120 + 45 = 165 min']],T,528,165,58,DU_BLANC);
        alProg(c,[[k8(14),'165 + 35'],[t200,'165 + 35 = 200 min']],T,528,255,58,DU_DUREE);
        cvPaquets(c,T,48,330,k3,110,[[60,AL_BAR,'60',t3p,'1 h'],[60,AL_BAR,'60',t3p+.4,'1 h'],[60,AL_BAR,'60',t3p+.8,'1 h'],[20,DU_RET,'20',t20,'20 min']],56,44);
        if(T>=tF) etiqCraie(c,'200 min = 3 h 20 min',528,605,66*zz(T,tF),DU_OK);
        return; }
      if(T>=S.de){ /* le défi : la bûche de Noël, 2 h 45 au frais, puis 35 min de décoration */
        duBandeauDefi(c,T,S.de);
        const t2=K('08-defi',9), t35=K('08-defi',19), tC=K('08-defi',21), tE=K('08-defi',26);
        { const u=ap(T,S.de+.2,.6); c.globalAlpha=u; cvBuche(c,200,540,470); c.globalAlpha=1; }
        if(T>=t2) ecrire(c,'au frais : 2 h 45',750,200,58*zz(T,t2),DU_H);
        if(T>=t35) ecrire(c,'décoration : 35 min',750,300,58*zz(T,t35),DU_M);
        if(T>=tC) etiqCraie(c,'en tout : ? min',750,420,60*zz(T,tC),DU_DUREE);
        if(T>=tE) etiqCraie(c,'soit ? h ? min',750,530,60*zz(T,tE),DU_DUREE);
        return; }
      if(T>=S.q2){ /* question 2 : 72 h au frais → 3 paquets de 24 h = 3 jours */
        const t72=K('07-question',7), tJ=K('07-question',11), t24=K('07b-reponse',2), t3=K('07b-reponse',11);
        if(T>=t72){ etiqCraie(c,'72 h au frais',210,150,66*zz(T,t72),DU_BLANC); }
        if(T<S.r2){ if(T>=t72) alBarre(c,-34,270,72*k2,130,{u:ap(T,t72,.6),txt:'72 h',taille:66});
          if(T>=tJ) etiqCraie(c,'? jours',210,520,70*zz(T,tJ),DU_DUREE);
          return; }
        cvPaquets(c,T,-34,270,k2,130,[[24,AL_BAR,'24 h',S.r2+.2,'1 jour'],[24,AL_BAR,'24 h',t24+.3,'1 jour'],[24,AL_BAR,'24 h',t24+.6,'1 jour']],50,44);
        alProg(c,[[K('07b-reponse',7),'72 ÷'],[K('07b-reponse',10),'72 ÷ 24'],[t3,'72 ÷ 24 = 3 jours']],T,210,560,60,DU_OK);
        return; }
      if(T>=S.pi){ /* le piège : 150 min n'est pas 1 h 50 ; 150 = 60 + 60 + 30 → 2 h 30 */
        duBandeauPiege(c,T,S.pi);
        const tP=K('06-piege',8), t100=K('06-piege',12), t60=K('06-piege',18), tOk=K('06-piege',23);
        if(T>=K('06-piege',3)) alTexteBarre(c,T,tP+.2,'150 min = 1 h 50',528,165,66,DU_BLANC);
        if(T>=t100) ecrire(c,'on ne compte pas par 100 !',528,255,56*zz(T,t100),DU_FAUX);
        cvPaquets(c,T,78,320,k,120,[[60,AL_BAR,'60',S.pi+.3,'1 h'],[60,AL_BAR,'60',S.pi+.5,'1 h'],[30,DU_RET,'30',S.pi+.7,'30 min']],58,48);
        if(T>=t60) ecrire(c,'1 h = 60 min',528,545,56*zz(T,t60),DU_OK);
        if(T>=tOk) etiqCraie(c,'150 min = 2 h 30',528,635,68*zz(T,tOk),DU_OK);
        return; }
      if(T>=S.q1){ /* question 1 : le four chauffe 900 s → paquets de 60 s */
        const t900=K('05-question',7), tM=K('05-question',10), tP=K('05b-reponse',7), t15=K('05b-reponse',16);
        duEcran(c,T>=t15?'15 min':'900 s',210,170,92,{z:ap(T,S.q1+.1,.4),coul:T>=t15?DU_OK:'#ffd43b'});
        if(T>=t900) alBarre(c,-25,320,900*k1,120,{u:ap(T,t900,.6),txt:T>=tP?'':'900 s',taille:62});
        if(T>=tP) for(let i=0;i<15;i++){ const t=tP+.08*i; if(T>=t) alBarre(c,-25+i*60*k1,320,60*k1,120,{coul:i%2?AL_BAR:'#4dd4ac',op:.55,lw:3}); }
        if(T<S.r1){ if(T>=tM) etiqCraie(c,'? min',210,540,72*zz(T,tM),DU_DUREE); return; }
        if(T>=tP) ecrire(c,'60 s = 1 min',210,495,56*zz(T,tP),DU_BLANC);
        alProg(c,[[K('05b-reponse',11),'900 ÷'],[K('05b-reponse',15),'900 ÷ 60'],[t15,'900 ÷ 60 = 15 min']],T,210,595,60,DU_OK);
        return; }
      if(T>=S.e3){ /* vers les heures : des paquets de 60 ; 150 min = 60 + 60 + 30 → 2 h 30 min */
        const t150=K('04-vers-heures',11), t2p=K('04-vers-heures',14), tR=K('04-vers-heures',21), tF=K('04-vers-heures',25);
        ecrire(c,'min → h : des paquets de 60',528,70,62*zz(T,S.e3),DU_OK);
        if(T<t2p){ if(T>=t150-.4) alBarre(c,78,210,150*k,130,{u:ap(T,t150-.4,.7),txt:'150 min',taille:68}); }
        else cvPaquets(c,T,78,210,k,130,[[60,AL_BAR,'60',t2p,'1 h'],[60,AL_BAR,'60',t2p+.5,'1 h'],[30,DU_RET,'30',tR,'30 min']],66,56);
        if(T>=K('04-vers-heures',18)) ecrire(c,'2 × 60 = 120 min',528,470,60*zz(T,K('04-vers-heures',18)),DU_H);
        if(T>=tR) ecrire(c,'il reste 30 min',528,555,60*zz(T,tR),DU_RET);
        if(T>=tF) etiqCraie(c,'150 min = 2 h 30 min',528,650,66*zz(T,K('04-vers-heures',29)),DU_OK);
        return; }
      if(T>=S.e2){ /* vers les minutes : × 60 ; 3 h 20 min = 3 cadrans pleins + 20 min = 200 min */
        const t3h=K('03-vers-minutes',12), t3f=K('03-vers-minutes',16), t180=K('03-vers-minutes',19), t200=K('03-vers-minutes',24);
        ecrire(c,'h → min : on multiplie par 60',528,70,62*zz(T,S.e2),DU_BOND);
        if(T>=K('03-vers-minutes',9)) ecrire(c,'le levain pousse 3 h 20 min',528,150,56*zz(T,K('03-vers-minutes',9)),DU_BLANC);
        if(T>=t3h){ for(let i=0;i<3;i++){ const t=t3h+.35*i; if(T>=t){ duHorloge(c,25+i*265,310,120,0,0,{z:zz(T,t),secteur:[0,60,DU_H,1],chiffres:false,min:false}); ecrire(c,'60 min',25+i*265,470,50*zz(T,t),DU_H); } }
          const t4=K('03-vers-minutes',14); if(T>=t4){ duHorloge(c,820,310,120,0,20,{z:zz(T,t4),secteur:[0,20,DU_M,ap(T,t4,.6)],chiffres:false,min:false}); ecrire(c,'20 min',820,470,50*zz(T,t4),DU_M); } }
        alProg(c,[[t3f,'3 × 60'],[t180,'3 × 60 = 180 min']],T,528,545,60,DU_H);
        if(T<t200+1.2) alProg(c,[[K('03-vers-minutes',22),'180 + 20'],[t200,'180 + 20 = 200 min']],T,528,620,60,DU_OK);
        else etiqCraie(c,'3 h 20 min = 200 min',528,620,60*zz(T,t200+1.2),DU_OK);
        return; }
      if(T>=S.e1){ /* les unités : pas par 10 ! */
        const kk=i=>K('02-unites',i);
        ecrire(c,'Les durées ne comptent pas par 10 !',528,70,54*zz(T,S.e1),DU_DUREE);
        const L=[['1 h = 60 min',kk(7)],['1 min = 60 s',kk(12)],['1 jour = 24 h',kk(17)],['1 semaine = 7 jours',kk(22)]];
        L.forEach(([s,t],i)=>{ if(T>=t) etiqCraie(c,s,528,200+i*140,82*zz(T,t),[DU_H,DU_M,DU_BOND,DU_OK][i]); });
        return; }
      if(T>=S.sit){ /* Maëlle, sa pâte qui repose 150 min, sa minuterie */
        const tB=K('01-situation',4), tP=K('01-situation',6), t150=K('01-situation',11), tMi=K('01-situation',17);
        cvMaelle(c,0,745,1.7,T,T>=tB&&T<tB+2?'leve':'bas');
        if(T>=tB) ecrire(c,'boulangère',560,60,64*zz(T,tB),DU_DUREE);
        cvBoule(c,880,630,100); cvBoule(c,1070,630,88);
        if(T>=tP){ const u=ap(T,tP,.5); c.globalAlpha=u; cvBol(c,490,660,330); c.globalAlpha=1; }
        if(T>=t150) etiqCraie(c,'repos : 150 min',490,410,64*zz(T,t150),DU_M);
        if(T>=tMi){ duEcran(c,'? h ? min',880,250,84,{z:zz(T,tMi)}); ecrire(c,'minuterie',880,140,52*zz(T,tMi),DU_BLANC); }
        return; }
    } });
  return film;
};
