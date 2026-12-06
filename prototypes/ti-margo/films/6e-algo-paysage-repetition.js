/* ============================================================
   Série Algorithmique 6e — PAYSAGE 03 : « La boucle répéter » (algo_repetition), ceinture verte, 06/12/2026.
   Voix validée : manim/voix/6e-algo-repetition.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Apolline, pépiniériste : son robot planteur sème des graines en ligne. Sans boucle, 12 blocs (c'est long) ; avec la
   boucle « répéter 6 fois : planter une graine, avancer de 20 cm », le robot fait 6 TOURS (le compteur de tours sur la
   tête du bloc, les deux blocs du corps s'allument à CHAQUE passage, une graine par tour) : 6 graines, 6 × 20 = 120 cm.
   Q1 → A (4 × 10 = 40 pas) ; piège : le bloc dans la boucle n'est pas fait une seule fois ; Q2 → B (Hop, 3 fois) ;
   défi : répéter 8 fois (8 graines, 8 × 25 = 200 cm = 2 m). Questions à x < 520.
   ============================================================ */
const RP_PLANT='#2f9e44', RP_SOL='#6b4f2a', RP_SILLON='#4a3418';

/* Apolline, pépiniériste : tee-shirt vert, tablier de jardin, chapeau de paille ; un jeune arbre en pot à la main */
function rpApolline(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#a0522d',coiffure:'queue',haut:'#2b8a3e',bas:'#5c4033',tablier:'#a9783f',bras,T,
  tete:c=>{ c.fillStyle='#f2d16b'; c.strokeStyle='#b8860b'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-352,64,36,12); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,-318,64,12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#2b8a3e'; c.fillRect(-32,-332,64,9); },
  outil:(c,x,y)=>rpPot(c,x,y+8,1) }); }
/* Un jeune arbre dans son pot (pied du pot en (x, y)), z = l'échelle */
function rpPot(c,x,y,z=1){ c.save(); c.translate(x,y); c.scale(z,z);
  c.fillStyle='#c0603a'; c.strokeStyle='#7a3b20'; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-36); c.lineTo(22,-36); c.lineTo(16,0); c.lineTo(-16,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#6b4f2a'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-36); c.lineTo(0,-86); c.stroke();
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(0,-100,24,0,7); c.arc(-17,-82,15,0,7); c.arc(17,-82,15,0,7); c.fill(); c.restore(); }
/* La rangée de terre (de x0 à x1, centrée en y) */
function rpRangee(c,x0,x1,y,h=70){ c.fillStyle=RP_SOL; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,h/2); c.fill();
  c.strokeStyle=RP_SILLON; c.lineWidth=5; c.setLineDash([18,14]); c.beginPath(); c.moveTo(x0+24,y); c.lineTo(x1-24,y); c.stroke(); c.setLineDash([]); }
/* Une règle : graduations vals (en cm ou en pas), x = x0 + v·k ; unite écrite après la dernière */
function rpRegle(c,x0,k,vals,y,unite='',taille=30,jusque=1e9){ c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x0-20,y); c.lineTo(x0+vals[vals.length-1]*k+20,y); c.stroke();
  for(const v of vals){ if(v>jusque) continue; const X=x0+v*k; c.beginPath(); c.moveTo(X,y-10); c.lineTo(X,y+10); c.stroke(); ecrire(c,String(v),X,y+taille*.95,taille,CRAIE.gris); }
  if(unite) ecrire(c,unite,x0+vals[vals.length-1]*k+62,y+taille*.95,taille,CRAIE.gris); }   /* +72 : « cm » à 15 px du bord droit */
/* Un éclair d'allumage net pendant [a, b] (monte en 0,1 s, s'éteint en 0,12 s) : deux passages qui se suivent restent distincts */
const rpFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;
/* L'exécution d'une boucle « planter, avancer » : tours = [[début, durée de planter, durée d'avancer], …] ;
   renvoie pos (pas faits, décimal), g (graines posées), tg (instant de chaque graine), tour (1…n, 0 avant), lp / la (allumage des blocs) */
function rpBoucle(T,tours){ let pos=0,g=0,tour=0,lp=0,la=0; const tg=[];
  tours.forEach(([s,dP,dA],k)=>{ tg.push(s+.12); if(T<s) return; tour=k+1; if(T>=s+.12) g=k+1;
    pos+=lisse01((T-s-dP)/dA); lp=Math.max(lp,rpFlash(T,s,s+dP)); la=Math.max(la,rpFlash(T,s+dP,s+dP+dA)); });
  return {pos,g,tg,tour,lp,la}; }
/* Une boucle « avancer » seule (le lutin) : tours = [[début, durée], …] → pas faits et allumage */
function rpBoucleAv(T,tours){ let pos=0,tour=0,la=0; tours.forEach(([s,d],k)=>{ if(T<s) return; tour=k+1; pos+=lisse01((T-s)/d); la=Math.max(la,rpFlash(T,s,s+d)); }); return {pos,tour,la}; }
/* La scène du lutin : un cadre, une ligne de sol ; renvoie y du sol */
function rpScene(c,x0,y0,w,h){ c.fillStyle='rgba(231,245,255,.16)'; c.fillRect(x0,y0,w,h); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(x0,y0,w,h);
  const yb=y0+h-58; c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x0+20,yb); c.lineTo(x0+w-20,yb); c.stroke(); return yb; }
/* La pousse d'une graine : z 0 → .5 (posée) au moment tg, puis .5 → 1 (elle sort de terre) à partir de tp (juste après) */
/* agGraine en plus gros (s = l'échelle) */
const rpGr=(c,x,y,z,s=1.5)=>{ c.save(); c.translate(x,y); c.scale(s,s); agGraine(c,0,0,z); c.restore(); };
const rpZ=(T,tg,tp=tg+.3)=>T<tg?0:T<tp?Math.min(.5,(T-tg)/.25*.5):.5+.5*borne01((T-tp)/.5);

FILMS['repetition']=function(outils){
  const DUR={'00-garde':5.4,'01-situation':9.355,'02-long':12.815,'03-boucle':9.885,'04-compter':7.555,'05-question':16.115,'05b-reponse':3.63,
    '06-piege':10.335,'07-question':17.6,'07b-reponse':5.135,'08-defi':17.29,'08b-correction':8.415,'09-finale':12.725,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const B6=(tour)=>[{t:'répéter 6 fois',k:'ctrl',id:'r',tour,corps:[{t:'planter une graine',k:RP_PLANT,id:'p'},{t:'avancer de 20 cm',id:'a'}]}];

  const film=filmAlgoP(outils,{ DUR, titre:'La boucle répéter', ceinture:3,
    mini:'Répéter 6 fois…<br>combien de graines ?', tMini:S=>S.e2+3,
    questions:[
      { choix:['40 pas','14 pas','10 pas'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Répéter 4 fois :'),d('avancer de 10 pas.'),d('De combien de pas le lutin'),d('avance-t-il en tout ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('4 × 10 = 40 pas.')]; } },
      { choix:['1 fois','3 fois','5 fois'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Répéter 3 fois :'),d('avancer de 5 pas,'),d('puis dire Hop.'),d('Combien de fois le lutin'),d('dit-il Hop ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('Dire Hop est'),d('dans la boucle :'),d('il est fait 3 fois.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',11)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : une petite boucle qui tourne 3 fois, et la règle pour compter */
        const a=n=>K('09-finale',n), X0=-20, ST=130;
        const tours=[0,1,2].map(k=>[a(5)+.5+k*1.15,.45,.55]), b=rpBoucle(T,tours);
        if(T>=S.ap){ agProgramme(c,-80,150,[{t:'répéter 3 fois',k:'ctrl',id:'r',tour:b.tour?'tour '+b.tour:'',corps:[{t:'planter une graine',k:RP_PLANT,id:'p'},{t:'avancer de 20 cm',id:'a'}]}],
            {w:470,h:80,taille:36,lum:id=>id==='p'?b.lp:id==='a'?b.la:0});
          rpRangee(c,-90,390,560,56); for(let k=0;k<b.g;k++) rpGr(c,X0+k*ST,560,rpZ(T,b.tg[k]));
          agPlanteur(c,X0+b.pos*ST,560,90,66); }
        if(T>=a(5)) ecrire(c,'La boucle répéter',740,190,54*zz(T,a(5)),CRAIE.jaune);
        if(T>=a(8)) ecrire(c,'fait plusieurs fois',740,258,48*zz(T,a(8)),CRAIE.blanc);
        if(T>=a(11)) ecrire(c,'les mêmes instructions.',740,318,48*Math.min(1,zz(T,a(11))),CRAIE.blanc);  /* ligne longue : pas de grossissement (touchait les blocs) */
        if(T>=a(14)) ecrire(c,'Pour compter, on multiplie :',760,430,46*Math.min(1,zz(T,a(14))),CRAIE.blanc);
        if(T>=a(19)) ecrire(c,'nombre de tours ×',760,510,52*zz(T,a(19)),CRAIE.jaune);
        if(T>=a(23)){ ecrire(c,'ce qui se passe',760,585,52*zz(T,a(23)),CRAIE.ok); ecrire(c,'à chaque tour',760,650,52,CRAIE.ok); }
        return; }
      const PD=[{t:'répéter 8 fois',k:'ctrl',id:'r',corps:[{t:'planter une graine',k:RP_PLANT,id:'p'},{t:'avancer de 25 cm',id:'a'}]}];
      if(T>=S.co){ /* correction : 8 tours, 8 graines ; 8 × 25 = 200 cm = 2 m */
        const e=n=>K('08b-correction',n), X0=-30, ST=136;
        const tours=[...Array(8)].map((_,k)=>[S.co+.25+k*.62,.25,.32]), b=rpBoucle(T,tours);
        PD[0].tour=b.tour?'tour '+b.tour:'';
        agProgramme(c,-80,110,PD,{w:560,h:84,taille:40,lum:id=>id==='p'?b.lp:id==='a'?b.la:0});
        rpRangee(c,-90,1160,520,64); rpRegle(c,X0,ST/25,[0,25,50,75,100,125,150,175,200],600,'cm',28);
        for(let k=0;k<b.g;k++) rpGr(c,X0+k*ST,520,rpZ(T,b.tg[k]));
        agPlanteur(c,X0+b.pos*ST,520,90,74);
        if(T>=e(7)) flecheCraie(c,X0,690,X0+8*ST,690,borne01((T-e(7))/.8),CRAIE.ok,7,20);
        if(T>=e(1)) ecrire(c,'8 graines',800,150,58*zz(T,e(1)),CRAIE.ok);
        meProg(c,[[e(3),'8'],[e(5),'8 ×'],[e(6),'8 × 25']],T,800,245,56,CRAIE.blanc);
        if(T>=e(7)) ecrire(c,'= 200 cm',800,330,58*zz(T,e(7)),CRAIE.ok);
        if(T>=e(11)) ecrire(c,'= 2 m',800,415,58*zz(T,e(11)),CRAIE.jaune);
        return; }
      if(T>=S.de){ /* le défi : répéter 8 fois ; combien de graines, combien de cm ? */
        agBandeauDefi(c,T,S.de); const e=n=>K('08-defi',n);
        agProgramme(c,-80,150,PD,{w:620,h:92,taille:44,op:id=>T>=(id==='r'?e(8):id==='p'?e(11):e(14))?1:0});
        if(T>=e(4)){ c.save(); c.globalAlpha=Math.min(1,zz(T,e(4))); rpRangee(c,-90,580,540,60); agPlanteur(c,-20,540,90,76); c.restore(); }
        if(T>=e(18)){ ecrire(c,'Combien',XT+60,200,52*zz(T,e(18)),CRAIE.jaune); ecrire(c,'de graines ?',XT+60,265,52,CRAIE.jaune); }
        if(T>=e(22)){ ecrire(c,'De combien de cm',XT+60,380,52*zz(T,e(22)),CRAIE.jaune); ecrire(c,'avance-t-il ?',XT+60,445,52,CRAIE.jaune); }
        return; }
      if(T>=S.q2){ /* question 2 : répéter 3 fois (avancer de 5 pas, dire Hop) ; réponse : 3 tours, 3 « Hop ! » */
        const q=n=>K('07-question',n), r=n=>K('07b-reponse',n), rep=T>=S.r2, X0=15, KP=29;
        const tours=[0,1,2].map(k=>S.r2+.95+k*1.0); let pos=0,tour=0,la=0,ld=0; const hops=[];
        if(rep) tours.forEach((s,k)=>{ if(T<s) return; tour=k+1; pos+=lisse01((T-s)/.5); la=Math.max(la,rpFlash(T,s,s+.5)); ld=Math.max(ld,rpFlash(T,s+.5,s+.95)); if(T>=s+.5) hops.push([k,s+.5]); });
        agProgramme(c,-80,130,[{t:'répéter 3 fois',k:'ctrl',id:'r',tour:tour?'tour '+tour:'',corps:[{t:'avancer de 5 pas',id:'a'},{t:'dire Hop',k:'dire',id:'d'}]}],
          {w:560,h:80,taille:40,op:id=>T>=(id==='r'?q(1):id==='a'?q(4):q(9))?1:0,lum:id=>id==='a'?la:id==='d'?ld:0});
        const yb=rpScene(c,-90,430,630,265);
        if(rep) rpRegle(c,X0,KP,[0,5,10,15],yb,'',30,pos*5+.01);
        for(const [k,t] of hops){ const X=X0+(k+1)*5*KP; agBulle(c,X,yb-100,'Hop !',Math.min(1,zz(T,t)),32,'#ffffff','#212529',.5); }
        agLutin(c,X0+pos*5*KP,yb-52,90,56,T);
        return; }
      if(T>=S.pi){ /* le piège : le bloc dans la boucle n'est pas fait une seule fois ; 5 tours, 5 fois */
        agBandeauPiege(c,T,S.pi); const p=n=>K('06-piege',n), X0=15, KP=20;
        const tours=[0,1,2,3,4].map(k=>[p(16)+.1+k*.72,.6]), b=rpBoucleAv(T,tours);
        const pos=agProgramme(c,-80,150,[{t:'répéter 5 fois',k:'ctrl',id:'r',tour:b.tour?'tour '+b.tour:'',corps:[{t:'avancer de 10 pas',id:'a'}]}],
          {w:560,h:100,taille:46,op:id=>T>=(id==='r'?p(4):p(9))?1:0,lum:id=>id==='a'?Math.max(b.la,T>=p(9)&&T<p(16)?agLumiere(T,p(9),p(16)-.3):0):0});
        for(let k=0;k<b.tour;k++) if(T>=tours[k][0]+.3) agNumero(c,pos.a.x+pos.a.w+52+k*60,pos.a.y+50,k+1,.72*Math.min(1,zz(T,tours[k][0]+.3)),CRAIE.jaune);
        if(T>=p(9)) agTexteBarre(c,T,p(15)+.3,'fait 1 seule fois ?',XT+100,190,52,CRAIE.blanc);
        if(T>=p(24)) ecrire(c,'fait 5 fois !',XT+170,360,50*zz(T,p(24)),CRAIE.ok);   /* (XT+200, 56) : sortait à droite de 21 px en grossissant */
        const yb=rpScene(c,-90,440,1250,255);
        rpRegle(c,X0,KP,[0,10,20,30,40,50],yb,'pas',30,b.pos*10+.01);
        agLutin(c,X0+b.pos*10*KP,yb-52,90,56,T);
        return; }
      if(T>=S.q1){ /* question 1 : répéter 4 fois (avancer de 10 pas) ; réponse : 4 tours, 4 × 10 = 40 pas */
        const q=n=>K('05-question',n), r=n=>K('05b-reponse',n), rep=T>=S.r1, X0=15, KP=11;
        const tours=[0,1,2,3].map(k=>[S.r1+.75+k*.62,.5]), b=rep?rpBoucleAv(T,tours):{pos:0,tour:0,la:0};
        agProgramme(c,-80,140,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:b.tour?'tour '+b.tour:'',corps:[{t:'avancer de 10 pas',id:'a'}]}],
          {w:560,h:92,taille:44,op:id=>T>=(id==='r'?q(1):q(4))?1:0,lum:id=>id==='a'?b.la:0});
        const yb=rpScene(c,-90,425,615,270);
        if(rep) rpRegle(c,X0,KP,[0,10,20,30,40],yb,'',30,b.pos*10+.01);
        agLutin(c,X0+b.pos*10*KP,yb-52,90,56,T);
        if(!rep&&T>=q(15)) etiqCraie(c,'En tout : ? pas',215,510,46*zz(T,q(15)),CRAIE.jaune);
        if(rep) meProg(c,[[r(2),'4 ×'],[r(4),'4 × 10'],[r(5),'4 × 10 = 40 pas']],T,215,505,46,CRAIE.ok);
        return; }
      if(T>=S.e2){ /* la boucle : 6 tours ; le robot plante et avance à chaque tour ; résultat : 6 graines, 120 cm */
        const e=n=>K('03-boucle',n), f=n=>K('04-compter',n), X0=-30, ST=170, Y=560;
        const t1=e(6), t2=e(10), tours=[[t1,t2-t1,.9],...[1,2,3,4,5].map(k=>[t2+1.1+(k-1)*1.0,.4,.5])], b=rpBoucle(T,tours);
        const pos=agProgramme(c,-80,120,B6(b.tour?'tour '+b.tour:''),{w:600,h:92,taille:44,
          lum:id=>id==='r'?(T>=e(3)&&T<t1?agLumiere(T,e(3),t1-.2):0):id==='p'?b.lp:id==='a'?b.la:0});
        rpRangee(c,-90,1160,Y,70); rpRegle(c,X0,ST/20,[0,20,40,60,80,100,120],632,'cm',30);
        const comp=T>=S.e3;
        for(let k=0;k<b.g;k++){ rpGr(c,X0+k*ST,Y,rpZ(T,b.tg[k])); if(comp&&T>=f(1)+k*.12) agNumero(c,X0+k*ST,488,k+1,.7*Math.min(1,zz(T,f(1)+k*.12)),CRAIE.ok); }
        agPlanteur(c,X0+b.pos*ST,Y,90,84);
        if(T>=e(14)){ const y0=pos.p.y+6, y1=pos.a.y+pos.a.h-6, u=borne01((T-e(14))/.5); segCraie(c,548,y0,548,y0+(y1-y0)*u,1,CRAIE.jaune,8);
          segCraie(c,532,y0,548,y0,u,CRAIE.jaune,8); if(u>=1) segCraie(c,532,y1,548,y1,1,CRAIE.jaune,8); }
        if(T>=e(23)) etiqCraie(c,'× 6',620,(pos.p.y+pos.a.y+pos.a.h)/2,54*zz(T,e(23)),CRAIE.jaune);
        if(b.g&&!comp) ecrire(c,'graines : '+b.g,900,250,54,CRAIE.blanc);
        if(comp){ ecrire(c,T>=f(3)?'6 graines plantées':'6 graines',900,190,48*zz(T,f(1)),CRAIE.ok);
          meProg(c,[[f(10),'6 ×'],[f(12),'6 × 20']],T,900,290,58,CRAIE.blanc);
          if(T>=f(13)) ecrire(c,'= 120 cm',900,380,60*zz(T,f(13)),CRAIE.ok);
          if(T>=f(8)) flecheCraie(c,X0,695,X0+6*ST,695,borne01((T-f(8))/1),CRAIE.ok,7,20); }
        return; }
      if(T>=S.e1){ /* sans boucle : 12 blocs, planter, avancer, 6 fois de suite… c'est long ! */
        const e=n=>K('02-long',n), tb=[e(5),e(8),e(12),e(15)];
        for(let k=4;k<12;k++) tb.push(e(15)+.7+(k-4)*.27);
        if(T>=e(0)) ecrire(c,'Sans boucle :',330,80,52*zz(T,e(0)),CRAIE.blanc);
        for(let k=0;k<12;k++){ if(T<tb[k]) continue; const col=k<6?0:1, X=col?475:-15, Yb=130+(k%6)*76;
          agBloc(c,X,Yb,400,70,k%2?'avancer de 20 cm':'planter une graine',k%2?'mvt':RP_PLANT,{taille:34,op:Math.min(1,zz(T,tb[k]))});
          if(k%2===0) agNumero(c,X-38,Yb+35,k/2+1,.7,CRAIE.jaune); }
        if(T>=e(19)){ etiqCraie(c,'6 fois de suite',380,640,50*zz(T,e(19)),CRAIE.jaune); }
        if(T>=e(23)){ ecrire(c,'C’est',1030,300,62*zz(T,e(23)),'#ffa94d'); ecrire(c,'long !',1030,375,62*zz(T,e(23)),'#ffa94d'); }
        return; }
      if(T>=S.sit){ /* Apolline, ses jeunes arbres, son robot planteur qui sème en ligne */
        const e=n=>K('01-situation',n);
        rpApolline(c,95,745,1.45,T,T>=e(7)&&T<e(11)?'montre':'bas');
        if(T>=e(7)) for(let k=0;k<5;k++){ const t=e(7)+k*.18; if(T>=t) rpPot(c,450+k*140,300,1.3*Math.min(1,zz(T,t))); }
        if(T>=e(9)) ecrire(c,'de jeunes arbres',730,90,46*zz(T,e(9)),CRAIE.ok);
        if(T>=e(11)){ const X0=440, ST=130, tours=[0,1,2,3,4].map(k=>[e(14)+k*.6,.25,.3]), b=rpBoucle(T,tours);
          c.save(); c.globalAlpha=Math.min(1,borne01((T-e(11))/.5)); rpRangee(c,400,1150,520,70);
          for(let k=0;k<b.g;k++) rpGr(c,X0+k*ST,520,rpZ(T,b.tg[k])); agPlanteur(c,X0+b.pos*ST,520,90,84); c.restore();
          if(T>=e(12)) etiqCraie(c,'le robot planteur',640,640,44*zz(T,e(12)),CRAIE.jaune); }
        return; }
    } });
  return film;
};
