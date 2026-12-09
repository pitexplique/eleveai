/* ============================================================
   « 6e fin » lot 6 — PAYSAGE 01 : « La fraction, un quotient » (fraction_quotient), ceinture verte, 09/12/2026.
   Voix : manim/voix/6e-fraction-quotient.json. Socle : films/6e-restes-paysage.js (filmAlgebreP du lot 5).
   Malik, charpentier : une poutre de 7 m coupée en 4 morceaux ÉGAUX ; 7 ÷ 4 = 7/4 (en haut ce qu'on partage, en bas le nombre
   de morceaux) ; la division posée 7 ÷ 4 = 1,75 ; on vérifie 4 × 7/4 = 7 : les 4 morceaux se remettent bout à bout.
   Q1 → C (3/5 de mètre) ; piège : 3 ÷ 5 ≠ 5 ÷ 3, et 1 ÷ 3 = 0,333… : on garde 1/3 ; Q2 → A (5/6 de mètre) ;
   défi : liteau de 9 m en 4 → 9/4 = 2,25 m. ⛔ Longueurs JUSTES (alVerifier). Pendant une question, x < 520.
   ============================================================ */
/* Malik, charpentier : chemise à carreaux rouge, casque de chantier, ceinture à outils, un marteau */
function fqMalik(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'court',haut:'#c92a2a',bas:'#495057',chaussures:'#6b4a2b',bras,T,
  tete:c=>{ c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(const xx of [-26,-6,14,32]){ c.beginPath(); c.moveTo(xx,-250); c.lineTo(xx,-104); c.stroke(); }
    for(const yy of [-226,-196,-166,-136]){ c.beginPath(); c.moveTo(-42,yy); c.lineTo(42,yy); c.stroke(); }
    c.fillStyle='#8c6239'; c.fillRect(-46,-118,92,16); c.fillStyle='#5c3d1e'; c.fillRect(-40,-108,22,30); c.fillRect(16,-108,24,26);
    c.fillStyle='#fab005'; c.strokeStyle='#a35f00'; c.lineWidth=3; c.beginPath(); c.arc(0,-300,40,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-50,-304,100,10,4); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.strokeStyle='#8c6239'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+8,y-62); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-14,y-78,46,20,4); c.fill(); }}); }
/* La charpente d'un toit (une ferme) : base de x1 à x2 à la hauteur y, sommet à yh */
function fqCharpente(c,x1,x2,y,yh,u=1){ if(u<=0) return; const m=(x1+x2)/2; c.save(); c.globalAlpha=Math.min(1,u);
  const poutre=(a,b,d,e,lw=16)=>{ c.strokeStyle='#7c4a03'; c.lineWidth=lw+6; c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke();
    c.strokeStyle='#d9a066'; c.lineWidth=lw; c.beginPath(); c.moveTo(a,b); c.lineTo(d,e); c.stroke(); };
  poutre(x1,y,x2,y,18); poutre(x1,y,m,yh); poutre(x2,y,m,yh); poutre(m,yh,m,y,12);
  poutre(m,y-10,(x1+m)/2,(y+yh)/2,10); poutre(m,y-10,(x2+m)/2,(y+yh)/2,10); c.restore(); }

FILMS['fraction-quotient']=function(outils){
  const DUR={'00-garde':6.525,'01-situation':13.32,'02-quotient':15.17,'03-valeur':15.23,'04-verifier':14.925,'05-question':19.225,'05b-reponse':15.13,
    '06-piege':22.42,'07-question':19.785,'07b-reponse':11.685,'08-defi':13.79,'08b-correction':21.515,'09-finale':14.145,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, BL=AL_BAR_T, OK=AL_OK;
  rsCssFrac();
  /* Longueurs : poutre 7 m à 120 px/m (840) ; planche Q1 3 m à 140 px/m (420) ; lattes Q2 5 m à 100 px/m (500) ; liteau 9 m à 100 px/m (900) */
  const k=120, WP=7*k, k1=170, k2=120, k3=100;
  alVerifier(k,[[WP,7,'poutre'],[WP/4,1.75,'morceau']],'fq poutre'); alVerifier(k1,[[510,3,'planche'],[102,.6,'morceau Q1']],'fq Q1');
  alVerifier(k2,[[600,5,'lattes'],[100,5/6,'latte']],'fq Q2'); alVerifier(k3,[[900,9,'liteau'],[225,2.25,'morceau défi']],'fq défi');
  const frEtiq=(n,d,t=30)=>(c,cx,cy)=>rsFrac(c,n,d,cx,cy,t,AL_BLANC);
  const txtEtiq=(s,t=34)=>(c,cx,cy)=>ecrire(c,s,cx,cy+2,t,AL_BLANC);

  /* Une division posée à la française : 7,00 ÷ 4 (ou 9,00 ÷ 4), étapes au fil de la voix */
  function posee(c,T,{xd,y,rh,cw,taille,a,b,q,rangs,tP,tA,tB,tQ}){
    /* rangs = [[ligne, s, dec, signe]] dans l'ordre d'apparition, par paires (produit retiré, reste) ; tQ = [[t, quotient]] */
    const lignes=[{s:a,t:tA,virg:0}], barres=[];
    rangs.forEach(([s,dec,signe,t],i)=>{ lignes.push({s,dec,signe,t,ligne:i+1}); if(signe) barres.push({apres:i+1,t,de:dec+s.length-1}); });
    rsColonnes(c,T,{xd,y,cw,rh,taille,lignes,barres});
    rsPotence(c,T,{xv:xd+cw*.85,y,rh,taille,diviseur:b,quotient:tQ,nb:rangs.length+1,larg:taille*2.6,u:ap(T,tP,.5),tDiv:tB}); }

  const film=filmAlgebreP(outils,{ DUR, titre:'La fraction, un quotient', ceinture:3,
    mini:'7 ÷ 4,<br>une fraction ?', tMini:S=>S.e1+7,
    questions:[
      { choix:[rsFracH(5,3)+' de mètre',rsFracH(3,8)+' de mètre',rsFracH(3,5)+' de mètre'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Malik coupe une planche de 3 mètres'),d('en 5 morceaux égaux.'),d('Combien mesure chaque morceau ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); const a=alPh(d,'3 ÷ 5 :'); d.saute(8); const h=d('3 en haut,'); d.saute(3); const b=d('5 en bas.'); d.jusque('Et'); return [a,rsJoin(h,b),alPh(d,'3 ÷ 5 = 0,6 m.')]; } },
      { choix:[rsFracH(5,6)+' de mètre',rsFracH(6,5)+' de mètre','1 mètre'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Malik pose 6 lattes identiques'),d('bout à bout.'),d('Elles mesurent 5 mètres en tout.'),d('Combien mesure une latte ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); d.saute(6); return [d('Une latte mesure'),alPh(d,'5 ÷ 6.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : 7/4 = 7 ÷ 4 ; ce qu'on partage en haut ; 4 × 7/4 = 7 ; la poutre en 4 */
        const x0=528-WP*.42; rsPoutre(c,x0,600,WP*.84,80,4,{u:ap(T,S.ap+.1,.6),txt:frEtiq(7,4,28)});
        rsLigne(c,T,[{f:[7,4],t:K('09-finale',10),coulN:JA,coulD:BL},{s:'=',t:K('09-finale',13)},{s:'7',t:K('09-finale',14),coul:JA},{s:'÷',t:K('09-finale',15)},{s:'4',t:K('09-finale',17),coul:BL}],528,235,84);
        alProg(c,[[K('09-finale',18),'ce qu’on'],[K('09-finale',20),'ce qu’on partage'],[K('09-finale',22),'ce qu’on partage va en haut']],T,528,378,50,JA);
        rsLigne(c,T,[{s:'4',t:K('09-finale',24)},{s:'×',t:K('09-finale',26)},{f:[7,4],t:K('09-finale',27)},{s:'=',t:K('09-finale',30)},{s:'7',t:K('09-finale',31),coul:OK},{s:'✓',t:K('09-finale',31),coul:OK}],528,488,62);
        return; }
      if(T>=S.co){ /* correction : 9 ÷ 4 = 9/4 ; la division posée 9 ÷ 4 = 2,25 ; 4 × 2,25 = 9 */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i), t17=kc(17);
        rsPoutre(c,-70,615,450,64,4,{txt:T>=kc(26)?txtEtiq('2,25 m',30):T>=kc(21)?frEtiq(9,4,24):txtEtiq('?',38)});
        posee(c,T,{xd:250,y:165,rh:64,cw:50,taille:58,a:'900',b:'4',tP:kc(12),tA:kc(13),tB:kc(16),
          rangs:[['8',2,'−',kc(16)+.2],['10',1,'',kc(16)+.2],['8',1,'−',t17],['20',0,'',t17],['20',0,'−',t17+.6],['0',0,'',t17+.6]],
          tQ:[[kc(16)+.2,'2'],[t17,'2,2'],[t17+.6,'2,25']]});
        rsLigne(c,T,[{s:'9',t:kc(1)},{s:'÷',t:kc(2)},{s:'4',t:kc(4)},{s:'=',t:kc(5)},{f:[9,4],t:kc(6)}],820,195,76);
        rsLigne(c,T,[{s:'9',t:kc(13)},{s:'÷',t:kc(14)},{s:'4',t:kc(16)},{s:'=',t:t17},{s:'2,25',t:t17,coul:OK}],820,330,66);
        if(T>=kc(18)) ecrire(c,'chaque morceau :',820,420,50*zz(T,kc(18)),AL_BLANC);
        rsLigne(c,T,[{f:[9,4],t:kc(21)},{s:'m',t:kc(23)},{s:'=',t:kc(25)},{s:'2,25 m',t:kc(26),coul:OK}],820,515,66);
        rsLigne(c,T,[{s:'4',t:kc(28)},{s:'×',t:kc(30)},{s:'2,25',t:kc(31)},{s:'=',t:kc(32)},{s:'9',t:kc(32)},{s:'✓ juste !',t:kc(33),coul:OK}],790,645,56);
        return; }
      if(T>=S.de){ /* le défi : un liteau de 9 m, 4 morceaux égaux */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), X=78;
        rsPoutre(c,X,205,900,84,4,{u:ap(T,S.de+.3,.7),coupe:T>=kd(12)?ap(T,kd(12),.4):0});
        if(T>=kd(9)) rsCote(c,X,X+900,152,'9 m',{u:ap(T,kd(9),.4),dir:-1,ecart:0,taille:48});
        if(T>=kd(12)) ecrire(c,'4 morceaux égaux',528,345,54*zz(T,kd(12)),AL_BLANC);
        if(T>=kd(17)) ecrire(c,'longueur d’un morceau ?',528,430,56*zz(T,kd(17)),JA);
        if(T>=kd(22)) etiqCraie(c,'en fraction : ?',290,520,50*zz(T,kd(22)),BL);
        if(T>=kd(26)) etiqCraie(c,'avec une virgule : ?',790,520,50*zz(T,kd(26)),OK);
        return; }
      if(T>=S.q2){ /* question 2 : 6 lattes bout à bout = 5 m ; une latte = 5 ÷ 6 = 5/6 m ; 6 × 5/6 = 5 */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i), X=-90, W=600, p=W/6, Y=200, H=92;
        const t0=S.q2+.15, t1=kq(8);
        for(let i=0;i<6;i++){ const ti=t0+(t1-t0)*i/5; if(T>=ti) rsBois(c,X+i*p,Y,p,H,{coul:'#e9c48a',alpha:ap(T,ti,.3)}); }
        if(T>=kr(15)) for(let i=0;i<6;i++) rsFrac(c,5,6,X+p*i+p/2,Y+H/2,30,AL_BLANC);
        if(T>=kq(11)) rsCote(c,X,X+W,Y+H+40,'5 m en tout',{u:ap(T,kq(11),.4),dir:1,taille:52,ecart:50});
        if(T>=kq(15)&&T<S.r2) etiqCraie(c,'une latte : ? m',210,470,56*zz(T,kq(15)),JA);
        if(T>=S.r2){ if(T<kr(20)) rsLigne(c,T,[{s:'5',t:kr(11)},{s:'÷',t:kr(12)},{s:'6',t:kr(14)},{s:'=',t:kr(15)},{f:[5,6],t:kr(15),coul:OK},{s:'m',t:kr(19),coul:OK}],210,560,84);
          else rsLigne(c,T,[{s:'6',t:kr(20)},{s:'×',t:kr(22)},{f:[5,6],t:kr(23)},{s:'=',t:kr(26)},{s:'5',t:kr(26),coul:OK},{s:'✓',t:kr(26),coul:OK}],210,560,84); }
        return; }
      if(T>=S.pi){ /* le piège : l'ordre compte ; 1 ÷ 3 ne s'arrête pas : on garde 1/3 */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        ecrire(c,'l’ordre compte !',528,160,62*(T>=kp(3)?zz(T,kp(3)):1),AL_ECART);
        rsLigne(c,T,[{s:'3 ÷ 5',t:kp(5)},{s:'≠',t:kp(9),coul:AL_FAUX},{s:'5 ÷ 3',t:kp(12)}],528,265,84);
        if(T>=kp(16)) etiqCraie(c,'ce qu’on partage va en haut',528,370,56*zz(T,kp(16)),JA);
        rsLigne(c,T,[{s:'1',t:kp(30)},{s:'÷',t:kp(31)},{s:'3',t:kp(33)},{s:'=',t:kp(34)},{s:'0,333…',t:kp(34)},{s:'sans fin',t:kp(37)-.6,coul:AL_FAUX}],528,475,70);
        rsLigne(c,T,[{s:'on garde',t:kp(38)},{f:[1,3],t:kp(42),coul:OK},{s:': le nombre exact',t:kp(45)}],528,605,68);
        return; }
      if(T>=S.q1){ /* question 1 : une planche de 3 m en 5 morceaux égaux */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), X=-90, W=510, Y=200, H=92;
        const lbl=T>=kr(28)?txtEtiq('0,6',34):T>=kq(12)?txtEtiq('?',46):null;
        rsPoutre(c,X,Y,W,H,5,{u:ap(T,S.q1+.15,.8),coupe:T>=kq(9)?ap(T,kq(9),.4):0,coul:'#e9c48a',txt:lbl});
        if(T>=kq(6)) rsCote(c,X,X+W,Y-50,'3 m',{u:ap(T,kq(6),.4),dir:-1,ecart:0,taille:50});
        if(T>=kq(9)) ecrire(c,'5 morceaux égaux',240,Y+H+60,48*zz(T,kq(9)),AL_BLANC);
        if(T>=kq(12)&&T<S.r1) etiqCraie(c,'chaque morceau : ? m',240,480,46*zz(T,kq(12)),JA);
        if(T>=S.r1){ rsLigne(c,T,[{s:'3',t:kr(2),coul:T>=kr(14)?JA:AL_BLANC},{s:'÷',t:kr(3)},{s:'5',t:kr(5),coul:T>=kr(20)?BL:AL_BLANC},{s:'=',t:kr(6)},
            {f:[3,5],t:kr(7),coulN:T>=kr(14)?JA:null,coulD:T>=kr(20)?BL:null}],165,490,90);
          rsLigne(c,T,[{s:'3',t:kr(23)},{s:'÷',t:kr(25)},{s:'5',t:kr(27)},{s:'=',t:kr(28)},{s:'0,6 m',t:kr(28),coul:OK}],165,648,66); }
        return; }
      if(T>=S.e3){ /* vérifier : 4 × 7/4 = 7 ; les 4 morceaux se remettent bout à bout ; 7/4 × 4 = 7 */
        const kv=i=>K('04-verifier',i), gap=50*(1-ap(T,kv(13),1.2)), Wt=WP+3*gap, X=528-Wt/2;
        rsLigne(c,T,[{s:'4',t:kv(2)},{s:'×',t:kv(3)},{f:[7,4],t:kv(4)},{s:'=',t:kv(7)},{s:'7',t:kv(9),coul:OK}],528,135,84);
        rsPoutre(c,X,300,WP,92,4,{gap,txt:frEtiq(7,4,30)});
        if(T>=kv(20)) rsCote(c,528-WP/2,528+WP/2,440,'7 m',{u:ap(T,kv(20),.4),dir:1,ecart:38,taille:46});
        rsLigne(c,T,[{f:[7,4],t:kv(22)},{s:'×',t:kv(29)},{s:'4',t:kv(31)},{s:'=',t:kv(32)},{s:'7',t:kv(33),coul:OK}],528,590,66);
        return; }
      if(T>=S.e2){ /* la valeur : la division posée 7 ÷ 4 = 1,75 ; 7/4 = 1,75, le même nombre */
        const kv=i=>K('03-valeur',i), t8=kv(8), t4=kv(7);
        posee(c,T,{xd:250,y:90,rh:70,cw:54,taille:64,a:'700',b:'4',tP:S.e2+.1,tA:kv(4),tB:t4,
          rangs:[['4',2,'−',t4+.25],['30',1,'',t4+.25],['28',1,'−',t8],['20',0,'',t8],['20',0,'−',t8+.6],['0',0,'',t8+.6]],
          tQ:[[t4+.25,'1'],[t8,'1,7'],[t8+.6,'1,75']]});
        rsLigne(c,T,[{s:'7',t:kv(4)},{s:'÷',t:kv(5)},{s:'4',t:t4},{s:'=',t:t8},{s:'1,75',t:t8,coul:OK}],840,130,80);
        alProg(c,[[kv(9),'chaque morceau :'],[kv(12),'chaque morceau : 1,75 m']],T,800,255,46,OK);
        rsLigne(c,T,[{f:[7,4],t:kv(14)},{s:'=',t:kv(16)},{s:'1,75',t:kv(18)}],840,400,80);
        if(T>=kv(21)) etiqCraie(c,'le même nombre !',840,530,52*zz(T,kv(21)),JA);
        rsPoutre(c,528-WP/2+40,610,WP,80,4,{txt:T>=kv(12)?txtEtiq('1,75 m',36):txtEtiq('?',40)});
        return; }
      if(T>=S.e1){ /* le quotient : 7 ÷ 4 = 7/4 m ; en haut ce qu'on partage, en bas le nombre de morceaux */
        const kq=i=>K('02-quotient',i);
        rsPoutre(c,528-WP/2,40,WP,100,4,{txt:T>=kq(15)?frEtiq(7,4,32):txtEtiq('?',44)});
        rsLigne(c,T,[{s:'7',t:kq(3),coul:T>=kq(19)?JA:AL_BLANC},{s:'÷',t:kq(4)},{s:'4',t:kq(6),coul:T>=kq(25)?BL:AL_BLANC},{s:'=',t:kq(12)},
          {f:[7,4],t:kq(13),coulN:T>=kq(19)?JA:null,coulD:T>=kq(25)?BL:null},{s:'m',t:kq(15)}],528,320,100);
        alProg(c,[[kq(17),'en haut,'],[kq(19),'en haut, 7 :'],[kq(20),'en haut, 7 : ce qu’on partage']],T,528,505,52,JA);
        alProg(c,[[kq(23),'en bas,'],[kq(25),'en bas, 4 :'],[kq(26),'en bas, 4 : le nombre de morceaux']],T,528,600,52,BL);
        return; }
      if(T>=S.sit-.35){ /* Malik et sa charpente ; la poutre de 7 m en 4 morceaux égaux */
        const ks=i=>K('01-situation',i);
        fqMalik(c,15,745,1.3,T,T>=ks(15)&&T<ks(25)?'montre':'bas');
        if(T>=ks(4)) ecrire(c,'charpentier',590,62,56*zz(T,ks(4)),JA);
        fqCharpente(c,330,1010,330,125,ap(T,ks(8),.7));
        if(T>=ks(17)) rsPoutre(c,230,470,WP,84,4,{u:ap(T,ks(17),.7),coupe:T>=ks(22)?ap(T,ks(22),.4):0,txt:T>=ks(25)?txtEtiq('?',50):null});
        if(T>=ks(19)) rsCote(c,230,230+WP,425,'7 m',{u:ap(T,ks(19),.4),dir:-1,ecart:0,taille:44});
        if(T>=ks(22)) ecrire(c,'4 morceaux égaux',650,598,50*zz(T,ks(22)),AL_BLANC);
        if(T>=ks(25)) etiqCraie(c,'chaque morceau : ? m',650,662,46*zz(T,ks(25)),JA);
        return; }
    } });
  V.rendre();
  return film;
};
