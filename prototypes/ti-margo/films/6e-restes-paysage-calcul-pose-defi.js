/* ============================================================
   « 6e fin » lot 6 — PAYSAGE 02 : « Défis de calcul posé » (entier_calcul_pose_defi), ceinture BLEUE, 09/12/2026.
   Voix : manim/voix/6e-calcul-pose-defi.json. Socle : films/6e-restes-paysage.js (filmAlgebreP du lot 5).
   Lison, maçonne : 1 250 parpaings, 40 par palette → division POSÉE 1 250 ÷ 40 : quotient 31, reste 10 → 32 palettes ;
   le prix : 32 × 85 = 2 720 (posée), + 60 = 2 780 (posée). Q1 → B (845 − 378 = 467, posée) ; piège : 31 palettes = 1 240,
   il manque 10 → une palette de plus ; Q2 → C (36 × 18 = 648, posée ; le muret dessiné brique par brique : 18 × 36) ;
   défi : 7 × 12 + 3 × 9 = 111 ; 150 − 111 = 39. « ÷ » toujours. Pendant une question, x < 520.
   ============================================================ */
/* Lison, maçonne : t-shirt orange, salopette grise, casque blanc, une truelle */
function cpLison(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#5c2d0e',coiffure:'queue',haut:'#f76707',bas:'#495057',tablier:'#868e96',chaussures:'#343a40',bras,T,
  tete:c=>{ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-300,40,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-50,-304,100,10,4); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.strokeStyle='#8c6239'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+6,y-30); c.stroke();
    c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x+6,y-30); c.lineTo(x-20,y-80); c.lineTo(x+34,y-74); c.closePath(); c.fill(); c.stroke(); }}); }
/* Un mur de parpaings en appareil (rangs décalés) : coin haut gauche (x, y), rangs × cols, bloc w × h ; u = part montée (rang par rang, du bas) */
function cpMur(c,x,y,rangs,cols,w,h,u=1){ const n=Math.ceil(rangs*Math.min(1,u)); for(let r=0;r<n;r++){ const yy=y+(rangs-1-r)*h, dec=r%2?w/2:0;
  for(let k=0;k<cols;k++){ const xx=x+k*w+dec; if(xx+w>x+cols*w+.1){ rsParpaing(c,xx,yy,w/2,h); continue; } rsParpaing(c,xx,yy,w,h); } if(r%2) rsParpaing(c,x,yy,w/2,h); } }
/* Un muret de briques : rangs × cols, briques w × h, coin haut gauche (x, y), rangs montés du bas jusqu'à u */
function cpMuret(c,x,y,rangs,cols,w,h,u=1){ const n=Math.round(rangs*Math.min(1,u)); for(let r=0;r<n;r++){ const yy=y+(rangs-1-r)*h, dec=r%2?w/2:0;
  for(let k=0;k<cols;k++){ const xx=x+k*w+dec; rsBrique(c,xx,yy,Math.min(w,x+cols*w-xx),h); } if(r%2) rsBrique(c,x,yy,w/2,h); } }

FILMS['calcul-pose-defi']=function(outils){
  const DUR={'00-garde':7.2,'01-situation':15.48,'02-choisir':11.98,'03-reste':13.645,'04-deux-etapes':18.315,'05-question':23.55,'05b-reponse':11.065,
    '06-piege':13.93,'07-question':19.44,'07b-reponse':10.455,'08-defi':13.945,'08b-correction':18.635,'09-finale':21.45,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, OR=AL_ECART, RO=AL_FAUX;
  /* Muret de Q2 : 18 rangées de 36 briques, briques de 15 × 13 px (540 × 234) : on compte vraiment 18 × 36 */
  const MB=15, MH=13;

  /* La division posée 1 250 ÷ 40 (à la française), étape par étape */
  function division(c,T,{tP,tA,tB,t1,t31,tR}){
    rsColonnes(c,T,{xd:420,y:150,cw:58,rh:80,taille:70,
      lignes:[{s:'1250',t:tA},{s:'120',dec:1,signe:'−',t:t1},{s:'50',dec:0,t:t1},{s:'40',dec:0,signe:'−',t:t31},{s:'10',dec:0,t:tR??t31,coul:OR}],
      barres:[{apres:1,t:t1,de:3},{apres:3,t:t31,de:1}]});
    rsPotence(c,T,{xv:470,y:150,rh:80,taille:70,diviseur:'40',quotient:[[t1,'3'],[t31,'31']],nb:5,larg:190,u:ap(T,tP,.5),tDiv:tB});
    if(tR!=null&&T>=tR){ c.strokeStyle=OR; c.lineWidth=6; c.beginPath(); c.ellipse(391,470,66,44,0,0,7); c.stroke(); } }

  const film=filmAlgebreP(outils,{ DUR, titre:'Défis de calcul posé', ceinture:4,
    mini:'1 250 ÷ 40 :<br>combien de palettes ?', tMini:S=>S.e2+3,
    questions:[
      { choix:['1 223 €','467 €','533 €'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Lison a 845 euros'),d('pour acheter du ciment.'),d('Elle a déjà dépensé 378 euros.'),d('Combien lui reste-t-il ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('« Combien reste-t-il ? » :'),d('c’est une soustraction.'),(d.jusque('845'),d('845 − 378 = 467 €.'))]; } },
      { choix:['54 briques','548 briques','648 briques'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Pour un muret, Lison pose'),d('18 rangées de 36 briques.'),d('Combien de briques en tout ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d('Des rangées identiques :'),d('c’est une multiplication.'),(d.jusque('36'),d('36 × 18 = 648 briques.'))]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : la question choisit l'opération */
        const kf=i=>K('09-finale',i);
        if(T>=S.ap+.1) ecrire(c,'la question choisit l’opération',528,170,50*(T>=kf(5)?zz(T,kf(5)):1),JA);
        rsLigne(c,T,[{s:'un total',t:kf(9)},{s:'→',t:kf(11)},{s:'+',t:kf(12),coul:OK}],528,265,54);
        rsLigne(c,T,[{s:'ce qui reste',t:kf(13)},{s:'→',t:kf(16)},{s:'−',t:kf(17),coul:OK}],528,350,54);
        rsLigne(c,T,[{s:'des paquets identiques',t:kf(18)},{s:'→',t:kf(21)},{s:'×',t:kf(22),coul:OK}],528,435,54);
        rsLigne(c,T,[{s:'un partage',t:kf(23)},{s:'→',t:kf(25)},{s:'÷',t:kf(26),coul:OK},{s:'+ le reste !',t:kf(29),coul:OR}],528,520,54);
        if(T>=kf(32)) etiqCraie(c,'on calcule étape par étape',528,625,50*zz(T,kf(32)),AL_BAR_T);
        return; }
      if(T>=S.co){ /* correction : 7 × 12 = 84 ; 3 × 9 = 27 ; 84 + 27 = 111 ; 150 − 111 = 39 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        rsLigne(c,T,[{s:'sacs :',t:kc(1)},{s:'7',t:kc(3)},{s:'×',t:kc(4)},{s:'12',t:kc(5)},{s:'=',t:kc(6)},{s:'84 €',t:kc(6),coul:OK}],528,175,58);
        rsLigne(c,T,[{s:'seaux :',t:kc(8)},{s:'3',t:kc(10)},{s:'×',t:kc(11)},{s:'9',t:kc(12)},{s:'=',t:kc(13)},{s:'27 €',t:kc(13),coul:OK}],528,275,58);
        rsLigne(c,T,[{s:'en tout :',t:kc(15)},{s:'84',t:kc(17)},{s:'+',t:kc(18)},{s:'27',t:kc(19)},{s:'=',t:kc(20)},{s:'111 €',t:kc(20),coul:OK}],528,375,58);
        rsLigne(c,T,[{s:'on rend :',t:kc(22)},{s:'150',t:kc(25)},{s:'−',t:kc(26)},{s:'111',t:kc(27)},{s:'=',t:kc(28)},{s:'39 €',t:kc(28),coul:OK}],528,475,58);
        if(T>=kc(28)) etiqCraie(c,'on lui rend 39 €',528,600,56*zz(T,kc(28)),OK);
        return; }
      if(T>=S.de){ /* le défi : 7 sacs à 12 €, 3 seaux à 9 €, payé avec 150 € */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        for(let i=0;i<7;i++){ const ti=Math.min(kd(6),S.de+.3)+i*.12; if(T>=ti){ c.globalAlpha=ap(T,ti,.3); rsSac(c,-30+i*92,300,1.45); c.globalAlpha=1; } }
        if(T>=kd(11)) etiqCraie(c,'12 € le sac',246,355,50*zz(T,kd(11)),JA);
        for(let i=0;i<3;i++){ const ti=Math.min(kd(14),S.de+.6)+i*.12; if(T>=ti){ c.globalAlpha=ap(T,ti,.3); rsSeau(c,770+i*120,300,1.7); c.globalAlpha=1; } }
        if(T>=kd(17)) etiqCraie(c,'9 € le seau',890,355,50*zz(T,kd(17)),JA);
        if(T>=kd(19)) ecrire(c,'elle paie avec 150 €',528,440,56*zz(T,kd(19)),AL_BLANC);
        if(T>=kd(24)) etiqCraie(c,'on lui rend : ? €',528,520,54*zz(T,kd(24)),OK);
        return; }
      if(T>=S.q2){ /* question 2 : le muret de 18 rangées de 36 briques ; 36 × 18 posée */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), X=-60, Y=170;
        if(T<S.r2){ cpMuret(c,X,Y,18,36,MB,MH,T>=kq(3)?ap(T,kq(3),3):0);
          if(T>=kq(9)) rsCote(c,X,X+36*MB,Y-40,'36 briques',{u:ap(T,kq(9),.4),dir:-1,ecart:0,taille:42});
          if(T>=kq(6)) ecrire(c,'18 rangées',X+270,Y+18*MH+50,48*zz(T,kq(6)),AL_BLANC);
          if(T>=kq(11)) etiqCraie(c,'combien en tout ?',210,540,50*zz(T,kq(11)),JA); }
        else { if(T>=S.r2+.1) ecrire(c,'des rangées identiques',255,110,44*zz(T,S.r2+.1),AL_BLANC);
          if(T>=kr(5)) ecrire(c,'→ une multiplication',255,170,44*zz(T,kr(5)),OK);
          rsColonnes(c,T,{xd:300,y:250,cw:58,rh:76,taille:66,
            lignes:[{s:'36',t:kr(10)},{s:'18',signe:'×',t:kr(11)},{s:'288',t:kr(12)},{s:'360',t:kr(12)+.4},{s:'648',t:kr(13),coul:OK}],
            barres:[{apres:1,t:kr(11),de:2},{apres:3,t:kr(12)+.4,de:2}],
            retenues:[{t:kr(12),col:1,ligne:0,s:'4'}]});
          if(T>=kr(13)) etiqCraie(c,'648 briques',190,660,50*zz(T,kr(13)),OK); }
        return; }
      if(T>=S.pi){ /* le piège : 31 palettes (dessinées) = 1 240, il manque 10 → une 32e palette */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        for(let i=0;i<32;i++){ const x=-60+(i%8)*92, yB=210+Math.floor(i/8)*100, ti=S.pi+.3+i*.03;
          if(i===31){ if(T>=kp(23)) rsPalette(c,x,yB,80,{rangs:2,cols:3,alpha:ap(T,kp(23),.4)});
            else { c.strokeStyle=RO; c.lineWidth=4; c.setLineDash([8,7]); c.strokeRect(x,yB-80,80,80); c.setLineDash([]); if(T>=kp(14)) ecrire(c,'?',x+40,yB-40,48,RO); }
            continue; }
          if(T>=ti) rsPalette(c,x,yB,80,{rangs:2,cols:3,alpha:ap(T,ti,.3)}); }
        if(T>=kp(23)){ c.strokeStyle=OK; c.lineWidth=6; c.beginPath(); c.roundRect(-60+7*92-8,510-92,96,100,12); c.stroke(); }
        const XR=935;
        if(T>=kp(5)) ecrire(c,'1 250 à livrer',XR,190,46*zz(T,kp(5)),AL_BLANC);
        if(T>=kp(9)) ecrire(c,'31 palettes',XR,270,46*zz(T,kp(9)),AL_BLANC);
        if(T>=kp(9)) ecrire(c,'= 1 240',XR,330,46*zz(T,kp(9)+.3),AL_BLANC);
        if(T>=kp(14)) ecrire(c,'il manque 10 !',XR,420,46*zz(T,kp(14)),RO);
        if(T>=kp(23)) ecrire(c,'+ 1 palette',XR,510,46*zz(T,kp(23)),OK);
        if(T>=kp(26)) etiqCraie(c,'32 palettes',XR,600,50*zz(T,kp(26)),OK);
        return; }
      if(T>=S.q1){ /* question 1 : 845 € ; 378 € dépensés ; posée 845 − 378 = 467 */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), XC=210;
        rsSac(c,-30,270,1.3);
        if(T>=kq(3)) ecrire(c,'elle a 845 €',XC+40,150,52*zz(T,kq(3)),AL_BLANC);
        if(T>=kq(13)) ecrire(c,'dépensé : 378 €',XC+40,230,50*zz(T,kq(13)),RO);
        if(T>=kq(15)&&T<S.r1) etiqCraie(c,'il reste : ? €',XC+40,330,50*zz(T,kq(15)),JA);
        if(T>=S.r1){ if(T>=kr(6)) ecrire(c,'→ une soustraction',XC+40,325,44*zz(T,kr(6)),OK);
          rsColonnes(c,T,{xd:330,y:450,cw:62,rh:84,taille:72,
            lignes:[{s:'845',t:kr(9)},{s:'378',signe:'−',t:kr(10)},{s:'467',t:kr(12),coul:OK}],
            barres:[{apres:1,t:kr(10),de:2}],
            retenues:[{t:kr(11),col:0,ligne:0,s:'1',dx:-.42,dy:-.12,k:.55},{t:kr(11),col:1,ligne:1,s:'+1',dx:-.55,dy:.42,k:.42},
              {t:kr(11)+.5,col:1,ligne:0,s:'1',dx:-.42,dy:-.12,k:.55},{t:kr(11)+.5,col:2,ligne:1,s:'+1',dx:-.55,dy:.42,k:.42}]}); }
        return; }
      if(T>=S.e3){ /* deux étapes : 32 × 85 = 2 720 (posée), puis 2 720 + 60 = 2 780 (posée) */
        const ke=i=>K('04-deux-etapes',i);
        if(T<ke(6)){ rsPalette(c,378,430,300,{rangs:4,cols:4,etiq:'32',taille:60}); if(T>=ke(1)) ecrire(c,'le prix ?',528,540,64*zz(T,ke(1)),JA); return; } rsPalette(c,-60,175,110,{rangs:2,cols:3}); if(T>=ke(6)) etiqCraie(c,'85 € la palette',230,110,44*zz(T,ke(6)),JA);
        if(T>=ke(10)) etiqCraie(c,'livraison : 60 €',820,110,44*zz(T,ke(10)),JA);
        if(T>=ke(12)) ecrire(c,'étape 1',230,230,46*zz(T,ke(12)),AL_BAR_T);
        rsColonnes(c,T,{xd:330,y:310,cw:56,rh:70,taille:62,
          lignes:[{s:'32',t:ke(14)},{s:'85',signe:'×',t:ke(16)},{s:'160',t:ke(16)+.35},{s:'2560',t:ke(16)+.7},{s:'2720',t:ke(17),coul:OK}],
          barres:[{apres:1,t:ke(16),de:3},{apres:3,t:ke(16)+.7,de:3}],
          retenues:[{t:ke(16)+.35,col:1,ligne:0,s:'1'},{t:ke(16)+.7,col:2,ligne:0,s:'1'}]});
        if(T>=ke(20)) ecrire(c,'étape 2',820,230,46*zz(T,ke(20)),AL_BAR_T);
        rsColonnes(c,T,{xd:940,y:310,cw:56,rh:70,taille:62,
          lignes:[{s:'2720',t:ke(20)},{s:'60',signe:'+',t:ke(23)},{s:'2780',t:ke(24),coul:OK}],
          barres:[{apres:1,t:ke(23),de:3}],retenues:[{t:ke(24),col:2,ligne:0,s:'1'}]});
        if(T>=ke(24)) etiqCraie(c,'total : 2 780 €',820,600,52*zz(T,ke(24)),OK);
        return; }
      if(T>=S.e2){ /* le reste : quotient 31, reste 10 ; 31 palettes = 1 240, il manque 10 → 32 palettes */
        const kr=i=>K('03-reste',i), XR=890;
        division(c,T,{tP:0,tA:0,tB:0,t1:S.e2+.05,t31:kr(1),tR:kr(3)});
        if(T>=kr(1)) ecrire(c,'quotient : 31',XR,120,50*zz(T,kr(1)),OK);
        if(T>=kr(3)) ecrire(c,'reste : 10',XR,200,50*zz(T,kr(3)),OR);
        alProg(c,[[kr(4),'31 palettes'],[kr(8),'31 palettes : 1 240']],T,XR,300,44,AL_BLANC);
        if(T>=kr(13)){ ecrire(c,'il en manque 10 !',XR,390,46*zz(T,kr(13)),RO);
          for(let i=0;i<10;i++){ c.save(); c.globalAlpha=.9; c.strokeStyle=RO; c.lineWidth=3; c.setLineDash([6,5]); c.strokeRect(XR-215+i*43,440,38,22); c.restore(); } }
        if(T>=kr(17)) rsPalette(c,XR-55,610,110,{rangs:2,cols:3,alpha:ap(T,kr(17),.4)});
        if(T>=kr(17)) ecrire(c,'+ 1',XR-110,560,46*zz(T,kr(17)),OK);
        if(T>=kr(21)) etiqCraie(c,'32 palettes',XR,660,50*zz(T,kr(21)),OK);
        return; }
      if(T>=S.e1){ /* choisir : combien de fois 40 dans 1 250 ? → une division ; Lison pose 1 250 ÷ 40 */
        const kc=i=>K('02-choisir',i), XR=870;
        if(T>=S.e1+.1) ecrire(c,'quelle opération ?',XR,110,44*(T>=kc(0)?zz(T,kc(0)):1),JA);
        alProg(c,[[kc(4),'combien de fois'],[kc(7),'combien de fois 40']],T,XR,210,44,AL_BLANC);
        alProg(c,[[kc(8),'dans'],[kc(9),'dans 1 250 ?']],T,XR,270,44,AL_BLANC);
        if(T>=kc(13)) etiqCraie(c,'→ une division',XR,370,50*zz(T,kc(13)),OK);
        rsPalette(c,XR-80,640,160,{rangs:3,cols:3,etiq:'40'});
        division(c,T,{tP:kc(15),tA:kc(16),tB:kc(20),t1:1e9,t31:1e9});
        return; }
      if(T>=S.sit){ /* Lison et son mur ; 1 250 parpaings pour le garage, 40 par palette */
        const ks=i=>K('01-situation',i);
        cpLison(c,15,745,1.3,T,T>=ks(17)&&T<ks(25)?'montre':'bas');
        if(T>=ks(4)) ecrire(c,'maçonne',560,62,56*zz(T,ks(4)),JA);
        if(T>=ks(8)) cpMur(c,260,180,7,5,96,46,ap(T,ks(8),2.2));
        if(T>=ks(13)) ecrire(c,'un garage',520,555,46*zz(T,ks(13)),AL_BLANC);
        if(T>=ks(17)) etiqCraie(c,'1 250 parpaings',900,160,48*zz(T,ks(17)),JA);
        if(T>=ks(21)) rsPalette(c,840,480,200,{rangs:4,cols:4,alpha:ap(T,ks(21),.5)});
        if(T>=ks(24)) etiqCraie(c,'1 palette : 40',900,540,46*zz(T,ks(24)),JA);
        if(T>=ks(25)) etiqCraie(c,'combien de palettes ?',720,645,50*zz(T,ks(25)),OK);
        return; }
    } });
  V.rendre();
  return film;
};
