/* ============================================================
   Série Algèbre 6e — PAYSAGE 01 : « Résoudre un problème avec un schéma en barres » (algebre_barres), ceinture verte, 06/12/2026.
   Voix : manim/voix/6e-algebre-barres.json. Socle : films/6e-algebre-paysage.js (filmAlgebreP).
   Romy, apicultrice : ses deux ruches, 48 kg en tout, la grande 12 kg de plus. On dessine (petite = 1 barre, grande = la même
   barre + un morceau de 12, accolade 48), on RETIRE le morceau (il s'efface : 36), on PARTAGE (2 barres égales de 18),
   la grande 18 + 12 = 30, on vérifie 18 + 30 = 48.
   Q1 → B (3 barres égales, 27 : 27 ÷ 3 = 9) ; piège : 48 en deux d'un coup, 24 et 24 = autant (barré) ;
   Q2 → A (somme 20, écart 4 : on retire 4 d'abord) ; défi : 2 pots, le grand = le double, 900 g ; correction 3 barres, 300 g.
   ⛔⛔ Longueurs JUSTES : alVerifier (« BARRE FAUSSE » dans la console). Questions à x < 480.
   ============================================================ */
/* Romy, apicultrice : combinaison blanche, chapeau à voile, un cadre de ruche plein de miel dans la main */
function brRomy(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#8d5524',coiffure:'queue',haut:'#f8f9fa',bas:'#e9ecef',chaussures:'#495057',bras,T,
  tete:c=>{ c.fillStyle='#e9d8a6'; c.strokeStyle='#a68a4c'; c.lineWidth=3; c.beginPath(); c.roundRect(-34,-356,68,40,10); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,-318,66,13,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(206,212,218,.28)'; c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=2; c.beginPath(); c.moveTo(-60,-316); c.lineTo(-48,-246); c.lineTo(48,-246); c.lineTo(60,-316); c.closePath(); c.fill(); c.stroke();
    for(let k=-40;k<=40;k+=16){ c.beginPath(); c.moveTo(k*1.25,-314); c.lineTo(k,-248); c.stroke(); } },
  outil:(c,x,y)=>{ c.fillStyle='#8c6239'; c.fillRect(x-6,y-58,70,52); c.fillStyle='#fab005'; c.fillRect(x+2,y-50,54,36);
    c.strokeStyle='#e67700'; c.lineWidth=2; for(let i=0;i<3;i++) for(let j=0;j<2;j++){ c.beginPath(); c.arc(x+12+i*17,y-40+j*16,6,0,7); c.stroke(); } }}); }

FILMS['barres']=function(outils){
  const DUR={'00-garde':6.035,'01-situation':15.455,'02-dessiner':11.68,'03-retirer':7.77,'04-partager':13.795,'05-question':16.4,'05b-reponse':8.005,
    '06-piege':13.845,'07-question':23.335,'07b-reponse':10.03,'08-defi':16.335,'08b-correction':13.075,'09-finale':12.625,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* Le grand schéma : k = 15 px par kilo (petite 18 → 324 ; écart 12 → 216 ; grande 30 → 540) */
  const k=18, X0=240, H=100, YP=150, YG=290, WP=18*k, WE=12*k, XB=X0+WP+WE+22;
  /* Question 1 : 3 barres égales de 9 (k1 = 14,5 → 130,5 chacune) ; question 2 : petit 8, écart 4 (k2 = 38) */
  const k1=165/9, k2=38;
  /* Défi : 300 g → 180 px (k3 = 0,6) */
  const k3=.7;
  alVerifier(k,[[WP,18,'petite'],[WE,12,'écart'],[WP+WE,30,'grande']],'barres schéma');
  alVerifier(k1,[[165,9,'Q1 part']],'barres Q1'); alVerifier(k2,[[304,8,'Q2 petit'],[152,4,'Q2 écart']],'barres Q2'); alVerifier(k3,[[210,300,'défi petit'],[420,600,'défi grand']],'barres défi');

  /* Le grand schéma, avec ce qu'on choisit d'y voir */
  function schema(c,T,{uP=1,uG=1,uE=1,aE=1,txtP='?',txtG='?',txtE='12',acc=1,accTxt='48 kg',acc2='en tout',lblP=1,lblG=1,egal=0}={}){
    if(lblP) ecrire(c,'petite',X0-125,YP+H/2,46*Math.min(1.15,lblP),AL_BLANC);
    if(lblG) ecrire(c,'grande',X0-125,YG+H/2,46*Math.min(1.15,lblG),AL_BLANC);
    const cp=egal?AL_OK:AL_BAR;
    alBarre(c,X0,YP,WP,H,{u:uP,coul:cp,txt:txtP});
    alBarre(c,X0,YG,WP,H,{u:uG,coul:cp,txt:txtG});
    if(uG>=1) alEcart(c,X0+WP,YG,WE,H,{u:uE,alpha:aE,txt:txtE});
    if(acc>0) alAccoladeV(c,XB,YP,YG+H,{u:acc,txt:accTxt,txt2:acc2});
  }

  { const css=document.createElement('style'); css.textContent='#carte .choix .deux{display:inline-block;font-size:.8em;line-height:1.08;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Le schéma en barres', ceinture:3,
    mini:'Le schéma<br>en barres', tMini:S=>S.e1+6,
    questions:[
      { choix:['24','9','81'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Le schéma montre 3 barres égales.'),d('Elles font 27 en tout.'),d('Combien vaut une barre ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('3 barres égales font 27 :'),alPh(d,'27 ÷ 3, 9.')]; } },
      { choix:['<span class="deux">on retire 4 :<br>20 − 4 = 16</span>','<span class="deux">on partage 20<br>en deux : 10</span>','<span class="deux">on ajoute 4 :<br>20 + 4 = 24</span>'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Deux nombres ont'),d('pour somme 20.'),d('Le grand dépasse'),d('le petit de 4.'),d('Que fait-on en premier ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('On retire d’abord l’écart :'),d('il reste 16.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : trois gestes, et la vérification */
        const t1=K('09-finale',6), t2=K('09-finale',13), t3=K('09-finale',19), t4=K('09-finale',28), XT=300;
        alBarre(c,60,165,200,70,{u:ap(T,S.ap+.1,.6),txt:'?'}); if(T>=K('09-finale',11)) ecrire(c,'une barre par nombre inconnu',XT,200,42*zz(T,K('09-finale',11)),AL_BLANC,'left');   /* 46 : « une barre par nombre inconnu » sortait à droite en grossissant ; 42 pour les trois lignes */
        if(T>=t2){ alBarre(c,60,305,130,70,{}); alEcart(c,190,305,70,70,{u:ap(T,t2,.4),alpha:1-.75*ap(T,t2+.8,1)}); if(T>=K('09-finale',16)) ecrire(c,'on retire ce qui dépasse',XT,340,42*zz(T,K('09-finale',16)),AL_ECART,'left'); }
        if(T>=t3){ alParts(c,60,445,200,70,2,{u:ap(T,t3,.5),coul:AL_OK}); if(T>=K('09-finale',22)) ecrire(c,'on partage en barres égales',XT,480,42*zz(T,K('09-finale',22)),AL_OK,'left'); }
        if(T>=t4) etiqCraie(c,'✓ on vérifie avec le total',528,620,50*zz(T,t4),AL_TOTAL);
        return; }
      if(T>=S.co){ /* correction : petit = 1 barre, grand = 2 barres ; 3 barres ; 900 ÷ 3 = 300 */
        alBandeauDefi(c,T,S.co,'Correction');
        const tP=K('08b-correction',5), tG=K('08b-correction',11), t3=K('08b-correction',12), t9=K('08b-correction',16), t300=K('08b-correction',21), tg6=K('08b-correction',29);
        const XC=150, W1=300*k3, YC1=160, YC2=290, HC=95;
        ecrire(c,'petit',XC-95,YC1+HC/2,46,AL_BLANC); ecrire(c,'grand',XC-95,YC2+HC/2,46,AL_BLANC);
        if(T>=tP){ alBarre(c,XC,YC1,W1,HC,{u:ap(T,tP,.5),txt:T>=t300?'300':T>=t3?'1':'?',taille:46}); }
        if(T>=tG){ alParts(c,XC,YC2,2*W1,HC,2,{u:ap(T,tG,.6),txts:T>=t300?['300','300']:T>=t3?['2','3']:['?','?'],taille:46}); }
        if(T>=t9) alAccoladeV(c,XC+2*W1+18,YC1,YC2+HC,{u:ap(T,t9,.4),txt:'900 g',txt2:'en tout'});
        if(T>=t3&&T<t300) ecrire(c,'3 barres en tout',XC+W1,440,48*(T>=K('08b-correction',15)?1:0)*zz(T,K('08b-correction',15)),AL_TOTAL);
        alProg(c,[[t9,'900'],[K('08b-correction',18),'900 ÷'],[K('08b-correction',20),'900 ÷ 3'],[t300,'900 ÷ 3 = 300']],T,528,510,58,AL_BLANC);
        if(T>=K('08b-correction',24)) ecrire(c,'petit pot : 300 g',528,590,50*zz(T,K('08b-correction',24)),AL_OK);
        if(T>=tg6) ecrire(c,'grand pot : 600 g',528,665,50*zz(T,tg6),AL_OK);
        return; }
      if(T>=S.de){ /* le défi : deux pots de miel, le grand = le double du petit, 900 g en tout */
        alBandeauDefi(c,T,S.de);
        const tp=K('08-defi',7), td=K('08-defi',15), t9=K('08-defi',19), tq=K('08-defi',30);
        if(T>=tp){ const u=ap(T,tp,.6); c.globalAlpha=u; alPot(c,150,550,170,180,1,'petit'); alPot(c,420,550,170,360,1,'grand'); c.globalAlpha=1; }
        if(T>=td){ const z=zz(T,td); ecrire(c,'grand pot :',810,220,48*z,AL_BLANC); ecrire(c,'le double du petit',810,280,48*z,AL_TOTAL); }
        if(T>=t9) ecrire(c,'900 g ensemble',810,390,52*zz(T,t9),AL_TOTAL);
        if(T>=tq) etiqCraie(c,'petit pot : ? g',810,490,50*zz(T,tq),'#ffd43b');
        return; }
      if(T>=S.q2){ /* question 2 : somme 20, le grand dépasse le petit de 4 (petit 8, écart 4 : longueurs justes) */
        const XQ=-80, YQ1=160, YQ2=375, HQ=110, WQ=8*k2, WEQ=4*k2;
        const tb=K('07-question',1), t20=K('07-question',6), tg=K('07-question',8), t4=K('07-question',13);
        const rR=S.r2, tRet=K('07b-reponse',3), t16=K('07b-reponse',8), t8=K('07b-reponse',13), tP=K('07b-reponse',17), tG=K('07b-reponse',20);
        const aE=T<tRet?1:T<tG?1-.8*ap(T,tRet+.3,1):1;
        if(T>=tb){ ecrire(c,'petit',XQ,YQ1-32,46,AL_BLANC,'left'); alBarre(c,XQ,YQ1,WQ,HQ,{u:ap(T,tb,.5),txt:T>=t8?'8':'?',taille:54}); }
        if(T>=tg){ ecrire(c,'grand',XQ,YQ2-32,46,AL_BLANC,'left'); alBarre(c,XQ,YQ2,WQ,HQ,{u:ap(T,tg,.5),txt:T>=t8?'8':'?',taille:54}); }
        if(T>=t4) alEcart(c,XQ+WQ,YQ2,WEQ,HQ,{u:ap(T,t4,.4),alpha:aE,txt:'4',taille:52});
        if(T>=t20) alAccoladeV(c,XQ+WQ+WEQ+14,YQ1,YQ2+HQ,{u:ap(T,t20,.4),txt:T>=t16&&T<tG?'16':'20',w:22,ecart:14,taille:64});
        if(T>=rR){
          if(T>=t16) ecrire(c,'il reste 16',170,530,56*zz(T,t16),AL_ECART);
          if(T>=tP) ecrire(c,'petit : 8',170,600,54*zz(T,tP),AL_OK);
          if(T>=tG) ecrire(c,'grand : 12',170,668,54*zz(T,tG),AL_OK); }
        return; }
      if(T>=S.pi){ /* le piège : 48 en deux d'un coup → 24 et 24, les deux ruches auraient autant (faux) */
        alBandeauPiege(c,T,S.pi);
        const t24=K('06-piege',13), tAu=K('06-piege',21), tD=K('06-piege',22);
        { const a=ap(T,S.pi+.3,.6)*(1-ap(T,t24,.5)); if(a>0){ c.globalAlpha=a; alRuche(c,200,560,170,230); alRuche(c,430,560,190,330); c.globalAlpha=1;
          ecrire(c,'petite',200,605,42,AL_BLANC,'center'); ecrire(c,'grande',430,605,42,AL_BLANC,'center'); c.globalAlpha=1;
          if(a>0) etiqCraie(c,'48 kg en tout',315,670,46*a,AL_TOTAL); } }
        if(T>=t24){ const u=ap(T,t24,.5); ecrire(c,'petite',40,255,44,AL_BLANC); ecrire(c,'grande',40,385,44,AL_BLANC);
          alBarre(c,175,210,24*k,90,{u,txt:'24',coul:T>=tAu?AL_FAUX:AL_BAR}); alBarre(c,175,340,24*k,90,{u,txt:'24',coul:T>=tAu?AL_FAUX:AL_BAR});
          if(T>=tAu) etiqCraie(c,'autant ? ✗',390,500,50*zz(T,tAu),AL_FAUX); }
        if(T>=K('06-piege',7)) alTexteBarre(c,T,tAu,'48 en deux',850,190,52,AL_BLANC);
        if(T>=t24) ecrire(c,'24 et 24',850,270,52*zz(T,t24),AL_BLANC);
        if(T>=tD){ ecrire(c,'① on retire',850,420,52*zz(T,tD),AL_ECART); if(T>=K('06-piege',27)) ecrire(c,"l’écart de 12",850,480,52*zz(T,K('06-piege',27)),AL_ECART); }
        if(T>=K('06-piege',30)) ecrire(c,'② on partage',850,590,52*zz(T,K('06-piege',30)),AL_OK);
        return; }
      if(T>=S.q1){ /* question 1 : 3 barres égales, 27 en tout */
        const XQ=-70, WQ=3*165, YQ=210, HQ=130;
        const tb=K('05-question',2), t27=K('05-question',9), t9=K('05b-reponse',11), tU=K('05b-reponse',15);
        if(T>=tb) alParts(c,XQ,YQ,WQ,HQ,3,{u:ap(T,tb,.6),txts:T>=t9?['9','9','9']:['?','?','?'],taille:62});
        if(T>=t27) alAccolade(c,XQ,XQ+WQ,YQ+HQ+12,{u:ap(T,t27,.4),txt:'27',taille:64});
        if(T>=S.r1){ alProg(c,[[K('05b-reponse',7),'27'],[K('05b-reponse',8),'27 ÷'],[K('05b-reponse',10),'27 ÷ 3'],[t9,'27 ÷ 3 = 9']],T,180,575,64,AL_BLANC);
          if(T>=tU) etiqCraie(c,'1 barre = 9',180,670,58*zz(T,tU),AL_OK); }
        return; }
      if(T>=S.e3){ /* partager : 36 ÷ 2 = 18 ; la grande 18 + 12 = 30 ; on vérifie 18 + 30 = 48 */
        const t18=K('04-partager',4), tGr=K('04-partager',14), t30=K('04-partager',17), tV=K('04-partager',19), t48=K('04-partager',24);
        const back=ap(T,tGr,.6);
        schema(c,T,{txtP:T>=t18?'18':'?',txtG:T>=t18?'18':'?',aE:back,uE:1,txtE:'12',accTxt:T>=tGr?'48 kg':'36 kg',egal:T<tGr});
        if(T>=t30){ alAccolade(c,X0,X0+WP+WE,YG+H+10,{u:ap(T,t30,.4),txt:'30 kg',taille:48,h:20,ecart:34,coul:AL_OK}); }
        if(T<tV){ alProg(c,[[K('04-partager',0),'36'],[K('04-partager',1),'36 ÷'],[K('04-partager',3),'36 ÷ 2'],[t18,'36 ÷ 2 = 18']],T,480,575,58,AL_BLANC);
          alProg(c,[[tGr,'18'],[K('04-partager',15),'18 +'],[K('04-partager',16),'18 + 12'],[t30,'18 + 12 = 30']],T,480,655,58,AL_ECART); }
        else alProg(c,[[K('04-partager',21),'18'],[K('04-partager',22),'18 +'],[K('04-partager',23),'18 + 30'],[t48,'18 + 30 = 48 ✓']],T,480,615,60,AL_OK);
        return; }
      if(T>=S.e2){ /* retirer : le morceau de 12 s'efface ; 48 − 12 = 36 ; il reste deux barres égales */
        const tR=K('03-retirer',1), t36=K('03-retirer',9), tEg=K('03-retirer',14);
        const fl=T>=tR&&T<tR+1.2?.5+.5*Math.sin((T-tR)*12):1;
        const aE=T<tR+1.2?fl:1-ap(T,tR+1.2,1.2);
        schema(c,T,{aE,accTxt:T>=t36?'36 kg':'48 kg',egal:T>=tEg});
        alProg(c,[[K('03-retirer',6),'48'],[K('03-retirer',7),'48 −'],[K('03-retirer',8),'48 − 12'],[t36,'48 − 12 = 36']],T,480,560,60,AL_BLANC);
        if(T>=tEg) etiqCraie(c,'2 barres égales',480,650,54*zz(T,tEg),AL_OK);
        return; }
      if(T>=S.e1){ /* dessiner : la petite, la grande (même barre + 12), l'accolade 48 */
        const tP=S.e1+.1, tLp=K('02-dessiner',6), tG=K('02-dessiner',13), tLg=K('02-dessiner',10), tE=K('02-dessiner',16), t12=K('02-dessiner',18), tA=K('02-dessiner',20), t48=K('02-dessiner',24);
        schema(c,T,{uP:ap(T,tP,.7),uG:ap(T,tG,.7),uE:ap(T,tE,.5),txtE:T>=t12?'12':'',acc:T>=tA?ap(T,tA,.5):0,accTxt:T>=t48?'48 kg':'',acc2:T>=K('02-dessiner',27)?'en tout':' ',
          lblP:T>=tLp?zz(T,tLp):0,lblG:T>=tLg?zz(T,tLg):0,txtP:T>=tP+.7?'?':'',txtG:T>=tG+.7?'?':''});
        return; }
      if(T>=S.sit){ /* Romy et ses deux ruches ; 48 kg en tout, la grande 12 kg de plus */
        brRomy(c,55,745,1.3,T,T>=K('01-situation',9)&&T<K('01-situation',13)?'leve':'bas');
        const tA=K('01-situation',4), tR=K('01-situation',16), t48=K('01-situation',20), t12=K('01-situation',34);
        if(T>=tA) ecrire(c,'apicultrice',560,70,56*zz(T,tA),'#ffd43b');
        if(T>=tR){ const u=ap(T,tR,.6); c.globalAlpha=u; alRuche(c,480,570,180,230); alRuche(c,790,570,200,360); c.globalAlpha=1;
          ecrire(c,'petite',480,605,42,AL_BLANC); ecrire(c,'grande',790,605,42,AL_BLANC);   /* 615 : « 48 kg » les recouvrait en grossissant */
          for(let i=0;i<5;i++){ const a=T*1.4+i*1.3, cx=i<2?480:790, r=i<2?120:140; alAbeille(c,cx+Math.cos(a)*r,(i<2?290:230)+Math.sin(a*1.3)*40,1.1,T+i); } }
        if(T>=K('01-situation',25)) etiqCraie(c,'48 kg de miel en tout',630,674,44*zz(T,K('01-situation',25)),AL_TOTAL);   /* (680, 48) : à 10 px du bas en grossissant ; (665, 48) : recouvrait petite / grande */
        if(T>=t12) etiqCraie(c,'+ 12 kg',840,140,44*zz(T,t12),AL_ECART);
        return; }
    } });
  return film;
};
