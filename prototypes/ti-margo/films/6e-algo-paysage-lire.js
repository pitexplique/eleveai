/* ============================================================
   Série Algorithmique 6e — PAYSAGE 04 : « Lire un programme » (algo_lire_programme), ceinture verte, 06/12/2026.
   Voix validée : manim/voix/6e-algo-lire.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Basile, technicien de maintenance d'ascenseurs : avant de lancer un programme, il prévoit où la cabine s'arrête.
   Départ étage 0 ; monter de 4 (étage 4), descendre de 1 (étage 3), monter de 2 (étage 5) : chaque ligne s'allume quand
   la cabine la fait, l'étage atteint s'écrit à côté ; Basile note 0, 4, 3, 5. Boucle : répéter 3 fois, monter de 2 →
   2, 4, 6 (un tour = un passage, le bloc s'allume à chaque tour). Q1 → B (étage 3) ; piège : pas seulement la dernière
   ligne ; Q2 → C (tour 1 : 3 puis 2, tour 2 : 5 puis 4) ; défi : départ 2, répéter 3 fois (+4, −2) → étage 8.
   Questions à x < 520 (la cage à gauche, le programme à droite de la cage).
   ============================================================ */
/* Basile : combinaison bleu marine, ceinture à outils, casquette grise, une clé à molette à la main */
function lsBasile(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#a0673c',cheveux:'#212529',coiffure:'court',haut:'#1c3d5a',bas:'#1c3d5a',bras,T,
  devant:c=>{ c.fillStyle='#8a5a2b'; c.fillRect(-44,-150,88,16); c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-40,-140,30,34,5); c.roundRect(12,-140,30,34,5); c.fill();
    c.fillStyle='#f08c00'; c.fillRect(-36,-232,30,16); c.fillStyle='#ced4da'; c.fillRect(20,-236,8,34); },
  tete:c=>{ c.fillStyle='#868e96'; c.beginPath(); c.arc(0,-300,38,Math.PI,0); c.fill(); c.beginPath(); c.ellipse(26,-300,36,8,0,0,Math.PI); c.fill(); },
  outil:(c,x,y)=>{ c.save(); c.translate(x,y); c.rotate(-.6); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3;
    c.beginPath(); c.roundRect(-6,-70,12,80,4); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-78,16,Math.PI*.2,Math.PI*1.8); c.fill(); c.stroke();
    c.fillStyle='#1f3b2c'; c.fillRect(-4,-96,8,16); c.restore(); }}); }
/* La cabine : départ e0, mouvements [[t0, t1, delta], …] (elle monte / descend pendant [t0, t1]) → {e, k (rang du mouvement en cours, −1)} */
function lsCabine(T,e0,mv){ let e=e0,k=-1; mv.forEach(([a,b,d],i)=>{ if(T<a) return; const u=lisse01((T-a)/Math.max(.05,b-a)); e+=d*u; if(u<1) k=i; }); return {e,k}; }
/* La cage (agAscenseur) avec l'étage atteint mis en valeur quand la cabine est arrêtée */
function lsCage(c,x,yBas,n,h,e,w=140){ const r=Math.round(e); agAscenseur(c,x,yBas,n,h,e,{w,lum:Math.abs(e-r)<.02?r:-1}); }
const lsY=(yBas,h,e)=>yBas-e*h-h/2;   /* le milieu de l'étage e */
const lsFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;
/* Une flèche de montée / descente à droite de la cage, de l'étage a à l'étage b */
function lsFleche(c,x,yBas,h,a,b,u=1,coul=CRAIE.jaune){ flecheCraie(c,x,lsY(yBas,h,a),x,lsY(yBas,h,b),u,coul,7,20); }

FILMS['lire']=function(outils){
  const DUR={'00-garde':4.655,'01-situation':15.185,'02-suivre':13.86,'03-tableau':8.59,'04-boucle':10.29,'05-question':20.26,'05b-reponse':6.115,
    '06-piege':9.44,'07-question':21.05,'07b-reponse':10.4,'08-defi':14.415,'08b-correction':13.67,'09-finale':12.81,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  /* méthode : la cage à gauche (x 40), le programme au milieu (x 210 → 790), les étages notés à droite (x 1000) */
  const CX=60, YB=700, NM=9, HM=66, PX=200, PW=560, XR=975;
  const P3=[{t:'départ : étage 0',k:'evt',id:0},{t:'monter de 4 étages',id:1},{t:'descendre de 1 étage',id:2},{t:'monter de 2 étages',id:3}];
  /* questions : le programme de x −100 à 350, la cage à droite (x 470) : la carte couvre x > 555 */
  const QX=485, QB=700, QH=62;

  const film=filmAlgoP(outils,{ DUR, titre:'Lire un programme', ceinture:3,
    mini:'Monter, descendre…<br>quel étage ?', tMini:S=>S.e1+3,
    questions:[
      { choix:['à l’étage 7','à l’étage 3','à l’étage 5'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Départ : étage 0.'),d('Monter de 5 étages, puis'),d('descendre de 2 étages.'),d('À quel étage'),d('arrive la cabine ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('0 + 5 = 5.'),d('Puis 5 − 2 = 3.')]; } },
      { choix:['à l’étage 2','à l’étage 6','à l’étage 4'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Départ : étage 0.'),d('Répéter 2 fois :'),d('monter de 3 étages,'),d('descendre de 1 étage.'),d('À quel étage'),d('arrive la cabine ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d('Tour 1 : 3, puis 2.'),d('Tour 2 : 5, puis 4.'),d('La cabine arrive'),d('à l’étage 4.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',11)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : ligne par ligne, on note ; dans une boucle, on compte chaque tour */
        const a=n=>K('09-finale',n), tl=[a(13),a(14)+.2,a(16)];
        if(T>=S.ap) agProgramme(c,-80,160,[{t:'monter de 4 étages',id:1},{t:'descendre de 1 étage',id:2},{t:'monter de 2 étages',id:3}],{w:450,h:76,taille:36,
          lum:id=>lsFlash(T,tl[id-1],tl[id-1]+.45),fait:id=>T>=tl[id-1]+.45});
        if(T>=a(21)) etiqCraie(c,'0 → 4 → 3 → 5',145,450,44*zz(T,a(21)),CRAIE.jaune);
        const tt=[a(28),a(29)+.1,a(31)], tour=tt.filter(t=>T>=t).length;
        if(T>=a(24)) agProgramme(c,-80,530,[{t:'répéter 3 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'monter de 2 étages',id:'m'}]}],{w:450,h:66,taille:32,
          lum:id=>id==='m'?Math.max(...tt.map(t=>lsFlash(T,t,t+.3))):0});
        if(T>=S.ap) ecrire(c,'Pour prévoir le résultat,',760,190,46*zz(T,S.ap),CRAIE.blanc);
        if(T>=a(13)) ecrire(c,'on suit ligne par ligne,',760,258,46*zz(T,a(13)),CRAIE.blanc);
        if(T>=a(17)) ecrire(c,'dans l’ordre,',760,326,50*zz(T,a(17)),CRAIE.jaune);
        if(T>=a(19)) ecrire(c,'et on note chaque étape.',760,394,46*zz(T,a(19)),CRAIE.blanc);
        if(T>=a(24)) ecrire(c,'Dans une boucle,',760,540,50*zz(T,a(24)),CRAIE.jaune);
        if(T>=a(27)) ecrire(c,'on compte bien chaque tour.',770,610,40*zz(T,a(27)),CRAIE.ok);   /* (760, 46) : sortait à droite de 16 px en grossissant ; 42 touchait le bloc répéter */
        return; }
      const NDF=11, HDF=55;
      const PDF=[{t:'départ : étage 2',k:'evt',id:0},{t:'répéter 3 fois',k:'ctrl',id:'r',corps:[{t:'monter de 4 étages',id:'m'},{t:'descendre de 2 étages',id:'d'}]}];
      if(T>=S.co){ /* correction : à chaque tour + 4 − 2 = + 2 ; 3 tours : + 6 ; 2 + 6 = 8 */
        const e=n=>K('08b-correction',n), XC=XR-20;   /* colonne décalée de 20 : « à chaque tour : » sortait à droite en grossissant */
        const mv=[[e(4)-.5,e(5),4],[e(6)-.05,e(7),-2],[e(10),e(10)+.5,4],[e(10)+.6,e(10)+1.1,-2],[e(13)-.1,e(13)+.45,4],[e(13)+.55,e(14)+.6,-2]];
        const cb=lsCabine(T,2,mv), tour=T>=mv[4][0]?3:T>=mv[2][0]?2:T>=mv[0][0]?1:0;
        lsCage(c,CX,YB,NDF,HDF,cb.e,140);
        if(cb.k>=0){ const [a0,b0,d]=mv[cb.k]; const st=2+mv.slice(0,cb.k).reduce((s,m)=>s+m[2],0); lsFleche(c,CX+100,YB,HDF,st,st+d,borne01((T-a0)/(b0-a0)),d>0?CRAIE.jaune:'#ffa94d'); }
        PDF[1].tour=tour?'tour '+tour:'';
        agProgramme(c,PX,120,PDF,{w:PW,h:84,taille:40,lum:id=>id==='m'?Math.max(...[0,2,4].map(i=>lsFlash(T,mv[i][0],mv[i][1]))):id==='d'?Math.max(...[1,3,5].map(i=>lsFlash(T,mv[i][0],mv[i][1]))):0});
        if(T>=e(1)) ecrire(c,'à chaque tour :',XC,170,40*zz(T,e(1)),CRAIE.blanc);
        meProg(c,[[e(4),'+ 4'],[e(6),'+ 4 − 2'],[e(9),'+ 4 − 2 = + 2']],T,XC,240,46,CRAIE.jaune);
        meProg(c,[[e(13),'3 tours :'],[e(15),'3 tours : + 6']],T,XC,350,46,CRAIE.jaune);
        meProg(c,[[e(19),'2 +'],[e(21),'2 + 6'],[e(27),'2 + 6 = 8']],T,PX+PW/2,600,68,CRAIE.ok);
        if(T>=e(27)){ agCoche(c,XC-150,470,22,CRAIE.ok); ecrire(c,'étage 8',XC,470,58*Math.min(1,zz(T,e(27))),CRAIE.ok);   /* sans dépasser 1 : en grossissant, « étage » passait sous la coche */ }
        return; }
      if(T>=S.de){ /* le défi : départ 2, répéter 3 fois (monter de 4, descendre de 2) ; quel étage ? */
        agBandeauDefi(c,T,S.de); const e=n=>K('08-defi',n);
        lsCage(c,CX,YB,NDF,HDF,2,140);
        agProgramme(c,PX,140,PDF,{w:PW,h:90,taille:42,op:id=>T>=({0:e(5),r:e(7),m:e(10),d:e(14)})[id]?1:0});
        if(T>=e(18)){ ecrire(c,'Quel étage ?',XR-20,250,46*zz(T,e(18)),CRAIE.jaune); }   /* (XR, 50) : sortait à droite de 8 px en grossissant */
        return; }
      if(T>=S.q2){ /* question 2 : départ 0, répéter 2 fois (monter de 3, descendre de 1) ; réponse : 3, 2, 5, 4 */
        const q=n=>K('07-question',n), r=n=>K('07b-reponse',n), rep=T>=S.r2;
        const mv=rep?[[r(2)+.1,r(4),3],[r(5),r(6),-1],[r(7)+.1,r(9),3],[r(10),r(11),-1]]:[];
        const cb=lsCabine(T,0,mv), tour=rep?(T>=mv[2][0]?2:T>=mv[0][0]?1:0):0;
        lsCage(c,QX,QB,NM,QH,cb.e,90);
        agProgramme(c,-80,160,[{t:'départ : étage 0',k:'evt',id:0},{t:'répéter 2 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'monter de 3 étages',id:'m'},{t:'descendre de 1 étage',id:'d'}]}],
          {w:440,h:80,taille:33,op:id=>T>=({0:q(1),r:q(4),m:q(7),d:q(11)})[id]?1:0,
           lum:id=>id==='m'?Math.max(0,...[0,2].filter(i=>mv[i]).map(i=>lsFlash(T,mv[i][0],mv[i][1]))):id==='d'?Math.max(0,...[1,3].filter(i=>mv[i]).map(i=>lsFlash(T,mv[i][0],mv[i][1]))):0});
        if(rep){ meProg(c,[[r(2),'tour 1 :'],[r(4),'tour 1 : 3,'],[r(6),'tour 1 : 3, puis 2']],T,140,590,42,CRAIE.blanc);
          meProg(c,[[r(7),'tour 2 :'],[r(9),'tour 2 : 5,'],[r(11),'tour 2 : 5, puis 4']],T,140,660,42,CRAIE.ok); }
        return; }
      if(T>=S.pi){ /* le piège : pas seulement la dernière ligne ; toutes les lignes, dans l'ordre */
        agBandeauPiege(c,T,S.pi); const p=n=>K('06-piege',n), t0=p(15)-.2;
        const mv=[[t0,t0+.6,4],[t0+.75,t0+1.15,-1],[t0+1.3,t0+1.8,2]], cb=lsCabine(T,0,mv);
        lsCage(c,CX,YB,NM,HM,cb.e,140);
        const pos=agProgramme(c,PX,140,P3,{w:PW,h:96,taille:44,lum:id=>id?lsFlash(T,mv[id-1][0],mv[id-1][1]+.3):0,fait:id=>id&&T>=mv[id-1][1]+.3});
        if(T>=p(8)&&T<t0){ const b=pos[3]; c.strokeStyle=CRAIE.jaune; c.lineWidth=7; c.strokeRect(b.x-10,b.y-8,b.w+20,b.h+16); }
        if(T>=p(9)&&T<t0) etiqCraie(c,'étage 2 ?',XR,pos[3].y+48,46*zz(T,p(9)),AG_FAUX);
        if(T>=p(9)) agTexteBarre(c,T,p(10)+.4,'seulement la dernière ligne ?',560,592,50,CRAIE.blanc);
        if(T>=p(15)) ecrire(c,'toutes les lignes, dans l’ordre !',575,662,44*zz(T,p(15)),CRAIE.ok);
        [4,3,5].forEach((v,i)=>{ if(T>=mv[i][1]) etiqCraie(c,'étage '+v,XR,pos[i+1].y+48,44,i===2?CRAIE.ok:CRAIE.blanc); });
        return; }
      if(T>=S.q1){ /* question 1 : départ 0, monter de 5, descendre de 2 ; réponse : 0 + 5 = 5, 5 − 2 = 3 */
        const q=n=>K('05-question',n), r=n=>K('05b-reponse',n), rep=T>=S.r1;
        const mv=rep?[[r(2),r(4)+.3,5],[r(7),r(10),-2]]:[], cb=lsCabine(T,0,mv);
        lsCage(c,QX,QB,NM,QH,cb.e,90);
        agProgramme(c,-80,170,[{t:'départ : étage 0',k:'evt',id:0},{t:'monter de 5 étages',id:1},{t:'descendre de 2 étages',id:2}],{w:440,h:84,taille:35,
          op:id=>T>=[q(1),q(4),q(9)][id]?1:0,lum:id=>id&&rep?lsFlash(T,mv[id-1][0],mv[id-1][1]):0});
        if(rep){ meProg(c,[[r(2),'0 +'],[r(4),'0 + 5'],[r(5),'0 + 5 = 5']],T,140,500,54,CRAIE.blanc);
          meProg(c,[[r(7),'5 −'],[r(9),'5 − 2'],[r(10),'5 − 2 = 3']],T,140,590,54,CRAIE.ok); }
        return; }
      if(T>=S.e3){ /* la boucle : répéter 3 fois, monter de 2 ; 2, 4, 6 ; étage 6 */
        const e=n=>K('04-boucle',n), w=[e(14),e(15),e(16)];
        const mv=[[w[0]-.5,w[0],2],[w[0]+.06,w[1],2],[w[1]+.08,w[2],2]], cb=lsCabine(T,0,mv), tour=mv.filter(m=>T>=m[0]).length;
        lsCage(c,CX,YB,NM,HM,cb.e,140);
        mv.forEach(([a0,b0],i)=>{ if(T>=a0) lsFleche(c,CX+100,YB,HM,2*i,2*i+2,borne01((T-a0)/(b0-a0)),CRAIE.jaune); });
        agProgramme(c,PX,170,[{t:'départ : étage 0',k:'evt',id:0},{t:'répéter 3 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'monter de 2 étages',id:'m'}]}],
          {w:PW,h:96,taille:44,op:id=>id==='m'?(T>=e(6)?1:0):id==='r'?(T>=e(3)?1:0):1,lum:id=>id==='m'?Math.max(...mv.map(m=>lsFlash(T,m[0],m[1]))):0});
        w.forEach((t,i)=>{ if(T>=t) etiqCraie(c,'tour '+(i+1)+' → '+2*(i+1),XR,220+i*90,46*Math.min(1.1,zz(T,t)),CRAIE.blanc); });
        if(T>=e(22)){ etiqCraie(c,'étage 6',XR,520,58*Math.min(1,zz(T,e(22))),CRAIE.ok); agCoche(c,XR-150,520,22,CRAIE.ok); }
        return; }
      if(T>=S.e2){ /* le tableau de Basile : 0, 4, 3, 5 ; ligne par ligne */
        const e=n=>K('03-tableau',n), w=[e(7),e(8),e(9),e(10)];
        const mv=[[w[1]-.45,w[1],4],[w[2]-.4,w[2],-1],[w[3]-.42,w[3],2]], cb=lsCabine(T,5,[[w[0]-.75,w[0]-.05,-5],...mv]);
        lsCage(c,CX,YB,NM,HM,cb.e,140);
        const pos=agProgramme(c,PX,150,P3,{w:PW,h:96,taille:44,lum:id=>lsFlash(T,w[id]-.15,w[id]+.35)});
        if(T>=e(1)){ const z=Math.min(1,zz(T,e(1))); c.save(); c.globalAlpha=z; c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(XR-150,60,300,pos[3].y+130-60,18); c.fill();
          c.strokeStyle='#c0803f'; c.lineWidth=5; c.stroke(); c.restore(); ecrire(c,'étage',XR,105,42,'#a0642c'); }
        [0,4,3,5].forEach((v,i)=>{ if(T>=e(1)) ecrire(c,String(v),XR,pos[i].y+48,T>=w[i]?60*Math.min(1.15,zz(T,w[i])):0,'#5c3d1e'); });
        if(T>=e(14)){ const u=borne01((T-e(14))/1.4); flecheCraie(c,PX-30,pos[0].y+20,PX-30,pos[0].y+20+(pos[3].y+76-pos[0].y-20)*u,1,CRAIE.jaune,7,18); }
        if(T>=e(15)) ecrire(c,'ligne par ligne',PX+PW/2,620,54*zz(T,e(15)),CRAIE.jaune);
        return; }
      if(T>=S.e1){ /* suivre le programme : chaque ligne s'allume, la cabine monte ou descend, l'étage s'écrit */
        const e=n=>K('02-suivre',n), mv=[[e(7)+.2,e(11),4],[e(13)+.2,e(17),-1],[e(19)+.2,e(23),2]], cb=lsCabine(T,0,mv);
        lsCage(c,CX,YB,NM,HM,cb.e,140);
        if(cb.k>=0){ const [a0,b0,d]=mv[cb.k]; const st=[0,4,3][cb.k]; lsFleche(c,CX+100,YB,HM,st,st+d,borne01((T-a0)/(b0-a0)),d>0?CRAIE.jaune:'#ffa94d'); }
        const ta=[e(0),e(7),e(13),e(19)];
        const pos=agProgramme(c,PX,150,P3,{w:PW,h:96,taille:44,op:id=>T>=ta[id]?1:0,lum:id=>id?agLumiere(T,mv[id-1][0]-.1,mv[id-1][1]):agLumiere(T,e(4),e(7)),fait:id=>id&&T>=mv[id-1][1]+.3});
        [[e(5),0],[e(11),4],[e(17),3],[e(23),5]].forEach(([t,v],i)=>{ if(T>=t) etiqCraie(c,'étage '+v,XR,pos[i].y+48,46*Math.min(1.1,zz(T,t)),i===3?CRAIE.ok:CRAIE.jaune); });
        return; }
      if(T>=S.sit){ /* Basile, un ascenseur, un programme ; il prévoit où la cabine s'arrête */
        const e=n=>K('01-situation',n);
        lsBasile(c,95,745,1.45,T,T>=e(10)?'montre':'bas');
        const cb=lsCabine(T,0,[[e(10),e(10)+1.6,3],[e(14),e(14)+1.4,-3]]);
        if(T>=e(4)){ c.save(); c.globalAlpha=Math.min(1,borne01((T-e(4))/.5)); lsCage(c,520,700,7,80,cb.e,150); c.restore(); }
        if(T>=e(19)){ const z=Math.min(1,zz(T,e(19))); c.save(); c.globalAlpha=z; c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.roundRect(740,140,400,330,24); c.fill(); c.stroke(); c.restore();
          ecrire(c,'Le programme',940,185,40,CRAIE.blanc);
          agProgramme(c,780,230,[{t:'…',id:1},{t:'…',id:2},{t:'…',id:3}],{w:320,h:64,taille:34,op:id=>T>=e(19)+id*.25?.85:0}); }
        if(T>=e(26)){ etiqCraie(c,'?',690,lsY(700,80,4),70*zz(T,e(26)),CRAIE.jaune); ecrire(c,'Où s’arrête-t-elle ?',885,600,40*zz(T,e(26)),CRAIE.jaune); }   /* (915, 44) : sortait à droite de 15 px en grossissant */
        return; }
    } });
  return film;
};
