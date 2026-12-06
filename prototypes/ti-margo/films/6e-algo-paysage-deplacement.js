/* ============================================================
   Série Algorithmique 6e — PAYSAGE 02 : « Programmer un déplacement » (algo_deplacement), ceinture verte, 06/12/2026.
   Voix validée : manim/voix/6e-algo-deplacement.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Bilal, magasinier : le robot porte les colis sur un sol quadrillé. Avancer de 3 cases (tout droit, même direction) ;
   tourner à droite de 90° (le robot PIVOTE sur sa case, un quart de tour, du nord vers l'est) ; le trajet jusqu'à l'étagère.
   Q1 → C (vers l'est) ; piège : tourner de 90° n'avance pas de 90 cases ; Q2 → A (3 + 4 = 7 cases) ;
   défi : 2 quarts de tour à droite puis 5 cases → vers le sud (un demi-tour). Questions à x < 480.
   ⛔⛔ Chaque bloc s'allume quand le robot l'exécute ; la trace se dessine en même temps ; pendant une rotation, il ne bouge pas.
   ============================================================ */
/* Bilal, magasinier : gilet de sécurité jaune à bandes grises, un lecteur de codes-barres à la main */
function dpBilal(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'court',haut:'#495057',bas:'#1c3d5a',bras,T,
  devant:c=>{ c.fillStyle='#e9fa52'; c.beginPath(); c.roundRect(-40,-250,80,140,12); c.fill(); c.fillStyle='#ced4da'; c.fillRect(-40,-200,80,10); c.fillRect(-40,-160,80,10);
    c.fillStyle='#495057'; c.fillRect(-6,-250,12,140); },
  outil:(c,x,y)=>{ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-10,y-34,26,50,6); c.fill(); c.fillStyle='#ff6b6b'; c.fillRect(x-6,y-30,18,6); }}); }
/* L'étagère vue de dessus : colonne de cases (i, j0 → j1) */
function dpEtagere(c,G,i,j0,j1,ok=false){ const {x,y,s}=G; c.fillStyle='#8a5a2b'; c.fillRect(x+i*s+6,y+j0*s+6,s-12,(j1-j0+1)*s-12);
  c.strokeStyle=ok?CRAIE.ok:'#5c3d1e'; c.lineWidth=ok?8:4; c.strokeRect(x+i*s+6,y+j0*s+6,s-12,(j1-j0+1)*s-12);
  c.fillStyle='#c8945a'; for(let j=j0;j<=j1;j++) c.fillRect(x+i*s+18,y+j*s+20,s-36,s-40); }
/* Le robot posé sur la grille (coordonnées en cases, décimales pendant un trajet) */
const dpRobot=(c,G,e,colis=true)=>{ const [X,Y]=G.centre(e.x,e.y); agRobot(c,X,Y,e.d,G.s*.78,{colis}); };
const dpTrace=(c,G,e)=>agTrace(c,e.trace,p=>G.centre(p[0],p[1]),AG_TRACE,12);

FILMS['deplacement']=function(outils){
  const DUR={'00-garde':6.47,'01-situation':12.125,'02-avancer':8.335,'03-tourner':13.365,'04-trajet':10.21,'05-question':18.64,'05b-reponse':6.195,
    '06-piege':12.095,'07-question':17.91,'07b-reponse':6.99,'08-defi':17.185,'08b-correction':13.85,'09-finale':12.43,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const G=agGrille(-85,90,5,6,98);                /* méthode : grande grille à gauche (bord gauche VISIBLE du tableau ≈ −100 : à −110 le bord de la grille passait sous le cadre) */
  const PX=470, PW=520, ROSE=[730,190];

  const film=filmAlgoP(outils,{ DUR, titre:'Programmer un déplacement', ceinture:3,
    mini:'Tourner à droite…<br>vers où ?', tMini:S=>S.e2+4,
    questions:[
      { choix:['vers le sud','vers l’ouest','vers l’est'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Le robot regarde'),d('vers le nord.'),d('Il tourne à droite de 90°.'),d('Vers où regarde-t-il ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [d('Un quart de tour à droite :'),d('du nord, on passe à l’est.')]; } },
      { choix:['7 cases','12 cases','1 case'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Le robot avance'),d('de 3 cases,'),d('puis de 4 cases,'),d('tout droit.'),d('De combien de cases'),d('a-t-il avancé ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('Dans la même direction, on ajoute :'),d('3 + 4, 7 cases.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',9)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : avancer, tourner, un quart de tour */
        const a=n=>K('09-finale',n);
        if(T>=S.ap+.3){ const u=T>=a(5)?borne01((T-a(5))/1.2):0; agRobot(c,0+170*lisse01(u),200,90,84); flecheCraie(c,-60,270,240,270,u,AG_TRACE,9,22); }   /* posé dès le titre (plus d'ardoise vide) */
        if(T>=a(5)) ecrire(c,'Avancer fait bouger tout droit.',680,205,44*zz(T,a(5)),CRAIE.blanc); /* 50 : « tout droit. » sortait à droite en grossissant (−4 px) ; les cinq lignes passent à 44 */
        if(T>=a(10)){ const u=lisse01((T-a(10))/1.2); agRobot(c,90,390,90*u,84); agArcTour(c,90,390,80,0,90,u,CRAIE.jaune,8);
          ecrire(c,'Tourner fait pivoter sur place,',680,350,44*zz(T,a(10)),CRAIE.blanc); }
        if(T>=a(15)) ecrire(c,'sans avancer.',680,415,44*zz(T,a(15)),CRAIE.ok);
        if(T>=a(17)){ agRose(c,90,600,60,{actif:T>=a(26)?'E':T>=a(24)?'N':'',d:T>=a(25)?90:0});
          ecrire(c,'Un quart de tour à droite :',680,550,44*zz(T,a(17)),CRAIE.blanc); }
        if(T>=a(23)) ecrire(c,'du nord vers l’est.',680,620,44*zz(T,a(23)),CRAIE.jaune);
        return; }
      const GD=agGrille(-92,120,3,6,78), RD=[1000,250];   /* bord droit à 142 : le cadre de la pause du défi (centré en 528) commence vers 173 */
      const PDF=[{t:'tourner à droite de 90°',id:1},{t:'tourner à droite de 90°',id:2},{t:'avancer de 5 cases',id:3}];
      if(T>=S.co){ /* correction : est, puis sud, puis 5 cases vers le sud */
        const e=n=>K('08b-correction',n), t1=e(1), t2=e(8), t3=e(12);
        const ex=agExecuter({x:1,y:0,d:0},[{t:t1,du:1,rot:90},{t:t2,du:1,rot:90},{t:t3+.2,du:1.8,av:5}],T);
        agSol(c,GD); dpTrace(c,GD,ex); dpRobot(c,GD,ex);
        agProgramme(c,230,120,PDF,{w:560,h:84,taille:42,lum:id=>agLumiere(T,[t1,t2,t3][id-1],[t2,t3,e(20)][id-1]),fait:id=>T>=[t2,t3,e(20)][id-1]});
        agRose(c,RD[0],RD[1],60,{actif:T>=e(19)||T>=e(10)&&T<e(12)?'S':T>=e(7)&&T<e(8)?'E':T<t1?'N':'',d:ex.d});
        if(T>=e(20)) ecrire(c,'2 quarts de tour',870,470,50*zz(T,e(20)),CRAIE.blanc);
        if(T>=e(24)) ecrire(c,'= un demi-tour',870,545,50*zz(T,e(24)),CRAIE.ok);
        return; }
      if(T>=S.de){ /* le défi : nord, deux quarts de tour à droite, 5 cases : vers où ? */
        agBandeauDefi(c,T,S.de); const e=n=>K('08-defi',n), tb=[e(13),e(19),e(25)];
        agSol(c,GD); dpRobot(c,GD,{x:1,y:0,d:0});
        agProgramme(c,230,120,PDF,{w:560,h:84,taille:42,op:id=>T>=tb[id-1]?1:0});
        if(T>=e(5)) agRose(c,RD[0],RD[1],60,{actif:T>=e(9)?'N':'',d:0});
        if(T>=e(29)){ const [X,Y]=GD.centre(1,0); etiqCraie(c,'?',X+92,Y+6,60*zz(T,e(29)),CRAIE.jaune); ecrire(c,'Vers où va-t-il ?',870,470,48*zz(T,e(29)),CRAIE.jaune); }
        return; }
      if(T>=S.q2){ /* question 2 : deux blocs, une colonne de 8 cases ; réponse : 3 puis 4, 7 cases */
        const q=n=>K('07-question',n), GC=agGrille(425,118,1,8,70);   /* bas à 678 : à 706 elle frôlait le bas du tableau */
        agProgramme(c,-80,170,[{t:'avancer de 3 cases',id:1},{t:'avancer de 4 cases',id:2}],{w:480,h:100,taille:42,   /* à −130 le bord gauche passait sous le cadre */op:id=>T>=[q(3),q(9)][id-1]?1:0,
          lum:id=>T>=S.r2?agLumiere(T,[K('07b-reponse',8),K('07b-reponse',10)][id-1],[K('07b-reponse',10),S.pi+999][id-1]):0});
        agSol(c,GC);
        const ex=T>=S.r2?agExecuter({x:0,y:7,d:0},[{t:K('07b-reponse',8),du:.55,av:3},{t:K('07b-reponse',10),du:.6,av:4}],T):{x:0,y:7,d:0,trace:[[0,7]]};
        dpTrace(c,GC,ex); dpRobot(c,GC,ex,false);
        if(T>=S.r2){ const r=n=>K('07b-reponse',n); meProg(c,[[r(8),'3'],[r(10),'3 + 4']],T,160,440,76,CRAIE.blanc);
          if(T>=r(11)) ecrire(c,'= 7 cases',160,540,70*zz(T,r(11)),CRAIE.ok); }
        return; }
      if(T>=S.pi){ /* le piège : tourner de 90° n'avance pas de 90 cases ; il reste sur sa case */
        agBandeauPiege(c,T,S.pi); const p=n=>K('06-piege',n), GP=agGrille(-85,150,5,4,112);
        agSol(c,GP); const d=T>=p(14)?90*lisse01((T-p(14))/1.2):0; dpRobot(c,GP,{x:2,y:2,d},true);
        if(T>=p(14)){ const [X,Y]=GP.centre(2,2); agArcTour(c,X,Y,96,0,90,borne01((T-p(14))/1.2),CRAIE.jaune,8); }
        if(T>=p(19)) agCaseVue(c,GP,2,2,CRAIE.ok,8);
        if(T>=p(3)) ecrire(c,'tourner de 90°',XT+30,200,60*zz(T,p(3)),CRAIE.blanc);
        if(T>=p(7)) agTexteBarre(c,T,p(13)+.3,'avancer de 90 cases',XT+30,290,56,CRAIE.blanc);
        if(T>=p(15)){ ecrire(c,'Il change',XT+30,410,56*zz(T,p(15)),CRAIE.ok); ecrire(c,'de direction.',XT+30,475,56,CRAIE.ok); }
        if(T>=p(21)){ ecrire(c,'Il reste',XT+30,575,56*zz(T,p(21)),CRAIE.jaune); ecrire(c,'sur sa case.',XT+30,640,56,CRAIE.jaune); }
        return; }
      if(T>=S.q1){ /* question 1 : le robot vers le nord, la flèche « à droite » ; réponse : il pivote, N → E */
        const q=n=>K('05-question',n), GQ=agGrille(-85,130,3,3,140);
        agSol(c,GQ); const r=n=>K('05b-reponse',n), rep=T>=S.r1;
        const d=rep&&T>=r(2)?90*lisse01((T-r(2))/1.1):0; dpRobot(c,GQ,{x:1,y:1,d},false);
        if(T>=q(7)){ const [X,Y]=GQ.centre(1,1); agArcTour(c,X,Y,108,0,90,rep&&T>=r(2)?1:borne01((T-q(7))/.9),CRAIE.jaune,7); }
        if(T>=q(3)) agRose(c,415,600,48,{actif:rep&&T>=r(13)?'E':rep&&T>=r(9)?'N':T>=q(6)&&!rep?'N':'',d});
        return; }
      const P3=[{t:'avancer de 3 cases',id:1},{t:'tourner à droite de 90°',id:2},{t:'avancer de 2 cases',id:3}];
      if(T>=S.e3){ /* le trajet du colis jusqu'à l'étagère */
        const e=n=>K('04-trajet',n), tb=[e(4),e(8),e(14)];
        const ex=agExecuter({x:1,y:5,d:0},[{t:tb[0]+.3,du:1.4,av:3},{t:tb[1]+.3,du:1.1,rot:90},{t:tb[2]+.3,du:1.1,av:2}],T);
        const arrive=T>=e(18);
        agSol(c,G); dpEtagere(c,G,4,1,3,arrive); dpTrace(c,G,ex); dpRobot(c,G,ex,!arrive);
        if(arrive){ const u=borne01((T-e(18))/.6), [X0,Y0]=G.centre(3,2), [X1,Y1]=G.centre(4,2), X=X0+(X1-X0)*u;
          c.fillStyle='#c8945a'; c.strokeStyle='#7a5230'; c.lineWidth=3; c.beginPath(); c.roundRect(X-26,Y1-20,52,40,4); c.fill(); c.stroke(); }
        agProgramme(c,PX,330,P3,{w:PW,h:84,taille:40,op:()=>zz(T,e(1))?1:0,lum:id=>agLumiere(T,tb[id-1],[tb[1],tb[2],e(18)][id-1]),fait:id=>T>=[tb[1],tb[2],e(18)][id-1]});
        agRose(c,ROSE[0],ROSE[1],66,{d:ex.d});
        if(T>=e(18)){ agCoche(c,PX+60,640,26); ecrire(c,'à l’étagère !',PX+PW/2+30,640,54*zz(T,e(18)),CRAIE.ok); }
        return; }
      if(T>=S.e2){ /* tourner à droite de 90° : il pivote sur place, d'un quart de tour ; nord → est */
        const e=n=>K('03-tourner',n), tp=e(8);
        const d=T>=tp?90*lisse01((T-tp)/1.3):0, [X,Y]=G.centre(1,2);
        agSol(c,G); agTrace(c,[[1,5],[1,2]],p=>G.centre(p[0],p[1]),'rgba(255,146,43,.35)',12); dpRobot(c,G,{x:1,y:2,d});
        if(T>=e(11)) agArcTour(c,X,Y,88,0,90,borne01((T-e(11))/.8),CRAIE.jaune,8);
        if(T>=e(15)) agCaseVue(c,G,1,2,CRAIE.ok,8);
        agProgramme(c,PX,360,[{t:'tourner à droite de 90°',id:1}],{w:PW,h:92,taille:42,lum:()=>agLumiere(T,S.e2+.05,S.e3-.4)});
        agRose(c,ROSE[0],ROSE[1],66,{actif:T>=e(29)?'E':T>=e(24)?'N':'',d});
        if(T>=e(8)){ ecrire(c,'il pivote',PX+PW/2,525,56*zz(T,e(8)),CRAIE.jaune); ecrire(c,'sur place',PX+PW/2,590,56,CRAIE.jaune); }
        if(T>=e(15)) ecrire(c,'même case',PX+PW/2,665,50*zz(T,e(15)),CRAIE.ok);
        return; }
      if(T>=S.e1){ /* avancer de 3 cases : tout droit, dans la direction où il regarde */
        const e=n=>K('02-avancer',n), ta=e(4);
        const ex=agExecuter({x:1,y:5,d:0},[{t:ta,du:1.6,av:3}],T);
        agSol(c,G); dpTrace(c,G,ex); dpRobot(c,G,ex);
        for(let k=1;k<=3;k++) if(T>=ta+k*.53){ const [X,Y]=G.centre(1,5-k); etiqCraie(c,String(k),X+G.s*.72,Y,44,CRAIE.jaune); }
        agProgramme(c,PX,360,[{t:'avancer de 3 cases',id:1}],{w:PW,h:92,taille:44,lum:()=>agLumiere(T,S.e1+.05,S.e2-.4)});
        agRose(c,ROSE[0],ROSE[1],66,{actif:T>=e(9)?'N':'',d:0});
        if(T>=e(6)) ecrire(c,'tout droit',PX+PW/2,540,58*zz(T,e(6)),CRAIE.jaune);
        if(T>=e(15)) ecrire(c,'même direction',PX+PW/2,625,52*zz(T,e(15)),CRAIE.ok);
        return; }
      if(T>=S.sit){ /* Bilal, l'entrepôt : le sol quadrillé, le robot, les colis */
        const e=n=>K('01-situation',n), G0=agGrille(380,90,6,4,100);
        dpBilal(c,95,745,1.45,T,T>=e(19)?'montre':'bas');
        if(T>=e(8)){ c.globalAlpha=Math.min(1,borne01((T-e(8))/.6)); c.fillStyle='#5c4033'; c.fillRect(380,90,600,400); c.globalAlpha=1; }
        if(T>=e(17)) agSol(c,G0,{op:borne01((T-e(17))/.6)});
        if(T>=e(8)) dpEtagere(c,G0,5,0,3);
        if(T>=e(11)){ const [X,Y]=G0.centre(1,2); const u=borne01((T-e(11))/.5); c.save(); c.globalAlpha=u; agRobot(c,X,Y,0,80,{colis:T>=e(14)}); c.restore(); }
        if(T>=e(19)){ ecrire(c,'Son trajet :',520,600,52*zz(T,e(19)),CRAIE.blanc);
          agProgramme(c,680,550,[{t:'…',id:1},{t:'…',id:2}],{w:320,h:64,taille:34,op:id=>T>=e(21)+id*.25?.8:0}); }
        return; }
    } });
  return film;
};
