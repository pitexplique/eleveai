/* ============================================================
   Série Algorithmique 6e — PAYSAGE 06 : « Défis d’algorithmique » (algo_defi), ceinture BLEUE, 06/12/2026.
   Voix validée : manim/voix/6e-algo-defi.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Elias, opérateur sur machine de découpe laser : la tête laser (vue de dessus, flèche jaune = son devant, point rouge
   quand elle coupe) découpe une plaque de métal (fente sombre, lueur orange) en suivant un programme.
   Compter : répéter 3 fois avancer de 5 cm (3 TOURS, compteur sur la tête du bloc), puis avancer de 4 cm (UNE fois) :
   3 × 5 = 15, + 4 = 19 cm. Direction : nord, deux quarts de tour à droite (la tête PIVOTE sur place) → sud, un demi-tour.
   Figure : répéter 4 fois avancer de 10 cm, tourner de 90° → un carré qui se FERME, 4 × 10 = 40 cm.
   Q1 → A (2 × 6 = 12, + 3 = 15 cm) ; piège : ce qui est après la boucle n'est fait qu'une fois ; Q2 → B (est → sud → ouest) ;
   défi : 3 carrés × 4 = 12 fois « avancer », 12 × 10 = 120 cm. Questions à x < 520.
   ============================================================ */
const DL_COUPE='#1a1a1a', DL_LUEUR='rgba(255,146,43,.8)';
const dlFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;

/* Elias : bleu de travail, lunettes de protection teintées, gants gris */
function dlElias(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#c68e5a',cheveux:'#212529',coiffure:'court',haut:'#1864ab',bas:'#1864ab',chaussures:'#212529',bras,T,
  devant:c=>{ c.fillStyle='#1c7ed6'; c.fillRect(-30,-235,60,40); c.fillStyle='#ffd43b'; c.fillRect(-44,-150,88,8); },
  tete:c=>{ c.fillStyle='rgba(116,192,252,.75)'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-296,64,24,10); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); } }); }
/* La plaque de métal (vue de dessus) */
function dlPlaque(c,x,y,w,h){ const g=c.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,'#adb5bd'); g.addColorStop(.5,'#868e96'); g.addColorStop(1,'#a5adb4');
  c.fillStyle=g; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
  c.fillStyle='#495057'; for(const [a,b] of [[x+14,y+14],[x+w-14,y+14],[x+14,y+h-14],[x+w-14,y+h-14]]){ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); } }
/* La tête laser, centrée en (x, y), tournée vers d ; le point rouge du laser au centre quand elle coupe */
function dlTete(c,x,y,d,s=64,on=false){ c.save(); c.translate(x,y); c.rotate(d*Math.PI/180);
  c.fillStyle='#343a40'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.roundRect(-s*.42,-s*.42,s*.84,s*.84,s*.16); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,s*.22,0,7); c.fill();
  c.fillStyle=CRAIE.jaune; c.strokeStyle='#5c4400'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-s*.8); c.lineTo(s*.26,-s*.46); c.lineTo(-s*.26,-s*.46); c.closePath(); c.fill(); c.stroke();
  if(on){ const g=c.createRadialGradient(0,0,0,0,0,s*.3); g.addColorStop(0,'#ffffff'); g.addColorStop(.3,'#ff4d4d'); g.addColorStop(1,'rgba(255,77,77,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,s*.3,0,7); c.fill(); }
  c.restore(); }
/* La découpe : une fente sombre bordée d'une lueur orange (points de agExecuter, f → ardoise) */
function dlCoupe(c,tr,f,lw=8){ agTrace(c,tr,f,DL_LUEUR,lw+14); agTrace(c,tr,f,DL_COUPE,lw); }
/* Le plan d'une boucle et son état (comme 6e-algo-paysage-figure.js) */
function dlPlan(t0,n,corps,{dav=.5,drot=.3,gap=.06,premier=null}={}){ const et=[], deb=[]; let t=t0;
  for(let k=0;k<n;k++){ corps.forEach((b,j)=>{ let s,du; if(k===0&&premier){ s=premier[j]; du=(b.av?dav:drot)*1.4; } else { s=t; du=b.av?dav:drot; }
      if(j===0) deb.push(s); et.push({t:s,du,av:b.av,rot:b.rot,id:b.id}); t=s+du+gap; }); }
  return {et,deb,fin:t}; }
function dlEtat(T,e0,P){ const ex=agExecuter(e0,P.et,T); let tour=0; P.deb.forEach((s,k)=>{ if(T>=s) tour=k+1; });
  const lum=id=>{ let l=0; for(const E of P.et) if(E.id===id) l=Math.max(l,dlFlash(T,E.t,E.t+E.du)); return l; };
  const coupe=P.et.some(E=>E.av&&T>=E.t&&T<E.t+E.du); return {ex,tour,lum,coupe}; }
/* Une règle horizontale (sous une bande de plaque) : graduations vals en cm, x = X0 + v·k ; jusque = la dernière montrée */
function dlRegle(c,X0,k,vals,y,jusque,taille=30){ c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(X0-20,y); c.lineTo(X0+vals[vals.length-1]*k+20,y); c.stroke();
  for(const v of vals){ if(v>jusque+1e-6) continue; const X=X0+v*k; c.beginPath(); c.moveTo(X,y-10); c.lineTo(X,y+10); c.stroke(); ecrire(c,String(v),X,y+taille*.95,taille,v?CRAIE.jaune:CRAIE.gris); } }
/* Une accolade simple (crochet) sous [x1, x2] à la hauteur y */
function dlCrochet(c,x1,x2,y,coul,u=1){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y-14); c.lineTo(x1,y); c.lineTo(x1+(x2-x1)*u,y); if(u>=1) c.lineTo(x2,y-14); c.stroke(); }
/* La boucle « répéter n fois : avancer de a cm », puis « avancer de b cm » : tours = [[début, durée]…], ap = [début, durée] */
function dlCompte(T,tours,a,ap,b){ let pos=0,tour=0,la=0,lb=0,on=false;
  tours.forEach(([s,d],k)=>{ if(T<s) return; tour=k+1; pos+=a*lisse01((T-s)/d); la=Math.max(la,dlFlash(T,s,s+d)); if(T<s+d) on=true; });
  if(ap&&T>=ap[0]){ pos+=b*lisse01((T-ap[0])/ap[1]); lb=dlFlash(T,ap[0],ap[0]+ap[1]); if(T<ap[0]+ap[1]) on=true; }
  return {pos,tour,la,lb,on}; }
const dlProg=(n,a,b)=>[{t:`répéter ${n} fois`,k:'ctrl',id:'r',corps:[{t:`avancer de ${a} cm`,id:'a'}]},{t:`avancer de ${b} cm`,id:'b'}];

FILMS['defi']=function(outils){
  const DUR={'00-garde':6.6,'01-situation':11.715,'02-compter':15.03,'03-direction':11.665,'04-figure':12.86,'05-question':21.705,'05b-reponse':8.515,
    '06-piege':8.3,'07-question':19.27,'07b-reponse':9.16,'08-defi':21.715,'08b-correction':11.375,'09-finale':13.41,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const KC=55, XC=-50, YC=550;                 /* la bande de « compter » et du piège : 55 px le cm */

  const film=filmAlgoP(outils,{ DUR, titre:'Défis d’algorithmique', ceinture:4,
    mini:'Répéter, puis avancer…<br>combien en tout ?', tMini:S=>S.e1+5,
    questions:[
      { choix:['15 cm','9 cm','18 cm'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Répéter 2 fois :'),d('avancer de 6 centimètres.'),d('Puis avancer de 3 centimètres.'),d('De combien le laser'),d('avance-t-il en tout ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [d('La boucle : 2 × 6 = 12.'),d('Puis 12 + 3 ='),d('15 centimètres.')]; } },
      { choix:['vers le nord','vers l’ouest','vers le sud'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Le laser regarde vers l’est.'),d('Il tourne deux fois'),d('à droite de 90°.'),d('Vers où regarde-t-il ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [d('Un quart de tour : le sud.'),d('Un deuxième : l’ouest.'),d('C’est un demi-tour.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',10)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : la boucle puis ce qui vient après ; deux quarts de tour = un demi-tour */
        const a=n=>K('09-finale',n);
        { const op=Math.min(1,borne01((T-S.ap)/.4)); c.save(); c.globalAlpha=op;
          const tours=[0,1,2].map(k=>[a(10)+k*.6,.45]), st=dlCompte(T,tours,5,[a(24),.5],4), k=21, X0=-55;
          agProgramme(c,-80,150,dlProg(3,5,4).map(x=>x.id==='r'?{...x,tour:st.tour?'tour '+st.tour:''}:x),{w:470,h:66,taille:34,lum:id=>id==='a'?st.la:id==='b'?st.lb:0});
          dlPlaque(c,-90,395,460,80); dlCoupe(c,[[0,0],[st.pos,0]],p=>[X0+p[0]*k,435]); dlTete(c,X0+st.pos*k,435,90,44,st.on); c.restore(); }
        if(T>=a(29)){ const u=lisse01((T-a(29))/1.6); dlTete(c,130,600,180*u,84); agArcTour(c,130,600,95,0,180,u,CRAIE.jaune,8);
          agRose(c,330,600,40,{actif:u>=1?'S':'N',d:180*u}); }
        if(T>=a(5)) ecrire(c,'Dans une boucle :',770,185,52*zz(T,a(5)),CRAIE.jaune);
        if(T>=a(10)) ecrire(c,'nombre de tours ×',770,250,48*zz(T,a(10)),CRAIE.blanc);
        if(T>=a(15)) ecrire(c,'ce qui se passe à chaque tour,',770,310,38*zz(T,a(15)),CRAIE.blanc);   /* 44 : sortait à droite de 19 px en grossissant ; 40 frôlait le programme */
        if(T>=a(22)) ecrire(c,'+ ce qui vient après.',770,372,48*zz(T,a(22)),CRAIE.ok);
        if(T>=a(29)) ecrire(c,'2 quarts de tour à droite',770,500,46*zz(T,a(29)),CRAIE.blanc);
        if(T>=a(35)) ecrire(c,'= un demi-tour',770,565,52*zz(T,a(35)),CRAIE.jaune);
        return; }
      if(T>=S.co){ /* correction : 3 carrés de 4 côtés ; « avancer » compté 12 fois ; 12 × 10 = 120 cm */
        const e=n=>K('08b-correction',n), PL=[0,1,2].map(k=>[580+k*188,130]);
        const plans=[0,1,2].map(k=>dlPlan(S.co+.4+k*1.78,4,[{id:'a',av:1},{id:'t',rot:90}],{dav:.26,drot:.14,gap:.03}));
        let n=0, tourC=0, ida=0, idt=0;
        PL.forEach(([px,py],k)=>{ dlPlaque(c,px,py,180,180); const P=plans[k], st=dlEtat(T,{x:0,y:0,d:0},P), f=p=>[px+25+p[0]*130,py+155+p[1]*130];
          n+=P.et.filter(E=>E.av&&T>=E.t+E.du*.5).length; dlCoupe(c,st.ex.trace,f,5);
          const actif=T>=P.deb[0]&&(k===2||T<plans[k+1].deb[0]);
          if(actif){ tourC=st.tour; ida=st.lum('a'); idt=st.lum('t'); const [X,Y]=f([st.ex.x,st.ex.y]); dlTete(c,X,Y,st.ex.d,40,st.coupe); }
          agNumero(c,px+90,py+215,k+1,.6,CRAIE.blanc); });
        if(T<plans[0].deb[0]) dlTete(c,PL[0][0]+25,PL[0][1]+155,0,40);
        agProgramme(c,-80,130,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:tourC?'tour '+tourC:'',corps:[{t:'avancer de 10 cm',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:80,taille:38,lum:id=>id==='a'?ida:id==='t'?idt:0});
        if(n) etiqCraie(c,'« avancer » : '+n+' fois',862,430,48,n>=12?CRAIE.ok:CRAIE.jaune);
        meProg(c,[[e(8),'3 ×'],[e(10),'3 × 4'],[e(11),'3 × 4 = 12 fois']],T,180,480,58,CRAIE.blanc);
        meProg(c,[[e(13),'12 ×'],[e(16),'12 × 10'],[e(17),'12 × 10 = 120 cm']],T,180,570,58,CRAIE.ok);
        if(T>=e(20)) ecrire(c,'de découpe',180,640,50*zz(T,e(20)),CRAIE.gris);
        return; }
      if(T>=S.de){ /* le défi : 3 carrés ; pour chacun, répéter 4 fois ; combien de « avancer » ? combien de cm ? */
        agBandeauDefi(c,T,S.de); const e=n=>K('08-defi',n);
        for(let k=0;k<3;k++){ const t=e(6)+k*.2; if(T<t) continue; c.save(); c.globalAlpha=Math.min(1,borne01((T-t)/.4)); const px=625+k*170;
          dlPlaque(c,px,130,150,150); agNumero(c,px+75,205,k+1,.8,CRAIE.blanc); c.restore(); }
        if(T>=e(8)) ecrire(c,'pour chacun des 3 carrés :',850,325,36*zz(T,e(8)),CRAIE.blanc);   /* colonne 860 → 850, 40 → 36 : « carrés : » et « centimètres » sortaient à droite en grossissant */
        agProgramme(c,-80,150,[{t:'répéter 4 fois',k:'ctrl',id:'r',corps:[{t:'avancer de 10 cm',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:580,h:88,taille:42,op:id=>T>=(id==='r'?e(10):id==='a'?e(13):e(17))?1:0});
        if(T>=e(21)){ ecrire(c,'Combien de fois',850,398,44*zz(T,e(21)),CRAIE.jaune); ecrire(c,'« avancer » ?',850,448,44*zz(T,e(21)),CRAIE.jaune); }
        if(T>=e(32)){ ecrire(c,'Combien de centimètres',850,510,36*zz(T,e(32)),CRAIE.jaune); ecrire(c,'de découpe ?',850,555,36*zz(T,e(32)),CRAIE.jaune); }
        return; }
      if(T>=S.q2){ /* question 2 : vers l'est, deux quarts de tour à droite ; réponse : sud, puis ouest (un demi-tour) */
        const q=n=>K('07-question',n), r=n=>K('07b-reponse',n), rep=T>=S.r2, HX=150, HY=475;
        const t1=rep?r(2):1e9, t2=rep?r(8):1e9, d=90+90*lisse01((T-t1)/.8)+90*lisse01((T-t2)/.8);
        agProgramme(c,-80,130,[{t:'tourner à droite de 90°',id:1},{t:'tourner à droite de 90°',id:2}],{w:560,h:76,taille:36,
          op:id=>T>=(id===1?q(7):q(8)+.2)?1:0,lum:id=>rep?agLumiere(T,id===1?t1:t2,id===1?t2-.3:r(11)):0});
        dlPlaque(c,-90,300,600,360);
        if(rep&&T>=t1) agArcTour(c,HX,HY,135,90,90,borne01((T-t1)/.8),CRAIE.jaune,7);
        if(rep&&T>=t2) agArcTour(c,HX,HY,135,180,90,borne01((T-t2)/.8),'#ffa94d',7);
        dlTete(c,HX,HY,d,118);
        agRose(c,375,455,52,{actif:rep&&T>=r(10)?'O':rep&&T>=r(7)?'S':T>=q(5)?'E':'',d});
        if(rep&&T>=r(13)) etiqCraie(c,'demi-tour',380,616,36*zz(T,r(13)),CRAIE.ok,'#5c636a');
        return; }
      if(T>=S.pi){ /* le piège : ce qui est APRÈS la boucle n'est fait qu'une fois ; on ne répète que ce qui est DEDANS */
        agBandeauPiege(c,T,S.pi); const p=n=>K('06-piege',n);
        const tours=[0,1,2].map(k=>[S.pi+.5+k*.42,.36]), st=dlCompte(T,tours,5,[S.pi+1.8,.45],4);
        const P=agProgramme(c,-80,130,dlProg(3,5,4).map(x=>x.id==='r'?{...x,tour:st.tour?'tour '+st.tour:''}:x),{w:560,h:92,taille:44,lum:id=>id==='a'?st.la:id==='b'?st.lb:0});
        dlPlaque(c,-90,505,1240,90); dlCoupe(c,[[0,0],[st.pos,0]],v=>[XC+v[0]*KC,YC]); dlTete(c,XC+st.pos*KC,YC,90,72,st.on);
        if(T>=p(3)){ const b=P.b; c.strokeStyle='#ffa94d'; c.lineWidth=8; c.strokeRect(b.x-8,b.y-6,b.w+16,b.h+12);
          etiqCraie(c,'fait 1 fois',730,b.y+b.h/2,52*zz(T,p(3)),'#ffa94d');
          dlCrochet(c,XC+15*KC,XC+19*KC,621,'#ffa94d',borne01((T-p(3))/.5)); ecrire(c,'1 fois',XC+17*KC,661,42*zz(T,p(3)),'#ffa94d'); }
        if(T>=p(13)){ const b=P.a; c.strokeStyle=CRAIE.ok; c.lineWidth=8; c.strokeRect(b.x-8,b.y-6,b.w+16,b.h+12);
          etiqCraie(c,'fait 3 fois',730,b.y+b.h/2,52*zz(T,p(13)),CRAIE.ok);
          dlCrochet(c,XC,XC+15*KC,621,CRAIE.ok,borne01((T-p(13))/.6)); ecrire(c,'3 fois 5 cm',XC+7.5*KC,661,42*zz(T,p(13)),CRAIE.ok); }
        return; }
      if(T>=S.q1){ /* question 1 : répéter 2 fois avancer de 6 cm, puis avancer de 3 cm ; réponse : 12, puis 15 */
        const q=n=>K('05-question',n), r=n=>K('05b-reponse',n), rep=T>=S.r1, k=34, X0=-50;
        const tours=[[S.r1+1.8,.6],[S.r1+2.55,.6]], st=rep?dlCompte(T,tours,6,[r(8),.7],3):{pos:0,tour:0,la:0,lb:0,on:false};
        agProgramme(c,-80,120,dlProg(2,6,3).map(x=>x.id==='r'?{...x,tour:st.tour?'tour '+st.tour:''}:x),{w:560,h:70,taille:36,
          op:id=>T>=({r:q(1),a:q(4),b:q(9)})[id]?1:0,lum:id=>id==='a'?st.la:id==='b'?st.lb:0});
        dlPlaque(c,-90,400,600,90);
        dlCoupe(c,[[0,0],[st.pos,0]],v=>[X0+v[0]*k,445]);
        dlRegle(c,X0,k,[0,6,12,15],512,rep?st.pos:0,30);
        dlTete(c,X0+st.pos*k,445,90,64,st.on);
        if(!rep&&T>=q(13)) etiqCraie(c,'En tout : ? cm',200,610,48*zz(T,q(13)),CRAIE.jaune);
        if(rep){ meProg(c,[[r(4),'2 ×'],[r(6),'2 × 6'],[r(7),'2 × 6 = 12']],T,200,600,50,CRAIE.jaune);
          meProg(c,[[r(9),'12 +'],[r(11),'12 + 3'],[r(12),'12 + 3 = 15 cm']],T,200,660,50,CRAIE.ok); }
        return; }
      if(T>=S.e3){ /* la figure : répéter 4 fois (avancer de 10 cm, tourner de 90°) → un carré qui se ferme ; 4 × 10 = 40 cm */
        const e=n=>K('04-figure',n), k=42, X0=640, Y0=645, L=10*k, f=p=>[X0+p[0]*k,Y0+p[1]*k];
        const P=dlPlan(0,4,[{id:'a',av:10},{id:'t',rot:90}],{premier:[e(3),e(7)],dav:.6,drot:.35}), st=dlEtat(T,{x:0,y:0,d:0},P);
        agProgramme(c,-80,150,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 10 cm',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:84,taille:40,lum:id=>id==='r'?agLumiere(T,e(0),e(3)-.2):st.lum(id)});
        dlPlaque(c,585,160,550,530); dlCoupe(c,st.ex.trace,f,9);
        [[X0+62,Y0-L/2],[X0+L/2,Y0-L+44],[X0+L-62,Y0-L/2],[X0+L/2,Y0-44]].forEach(([x,y],i)=>{ const E=P.et[2*i]; if(T>=E.t+E.du) etiqCraie(c,'10 cm',x,y,40,CRAIE.jaune,'#5c636a'); });
        const [X,Y]=f([st.ex.x,st.ex.y]); dlTete(c,X,Y,st.ex.d,80,st.coupe);
        if(T>=e(11)) ecrire(c,'un carré de 10 cm de côté',230,530,38*zz(T,e(11)),CRAIE.ok);   /* (180, 40) : sortait à gauche de 40 px en grossissant */
        meProg(c,[[e(21),'4 ×'],[e(23),'4 × 10'],[e(24),'4 × 10 = 40 cm']],T,230,625,58,CRAIE.blanc);
        return; }
      if(T>=S.e2){ /* la direction : nord, deux quarts de tour à droite (sur place) → sud ; un demi-tour */
        const e=n=>K('03-direction',n), HX=330, HY=360, t1=e(7), t2=Math.max(e(11)+.15,e(7)+.9);
        const d=90*lisse01((T-t1)/.7)+90*lisse01((T-t2)/.7);
        dlPlaque(c,60,120,540,480);
        if(T>=t1) agArcTour(c,HX,HY,180,0,90,borne01((T-t1)/.7),CRAIE.jaune,9);
        if(T>=t2) agArcTour(c,HX,HY,180,90,90,borne01((T-t2)/.7),'#ffa94d',9);
        dlTete(c,HX,HY,d,170);
        agProgramme(c,620,130,[{t:'tourner à droite de 90°',id:1},{t:'tourner à droite de 90°',id:2}],{w:500,h:84,taille:38,
          op:id=>T>=(id===1?e(6):e(8))?1:0,lum:id=>agLumiere(T,id===1?t1:t2,id===1?t2-.25:t2+1)});
        agRose(c,890,460,80,{actif:T>=t2+.7?'S':T>=t1+.7?'E':T>=e(5)?'N':'',d});
        if(T>=e(20)) ecrire(c,'2 quarts de tour',330,655,46*zz(T,e(20)),CRAIE.blanc);
        if(T>=e(24)) ecrire(c,'= un demi-tour',890,655,50*zz(T,e(24)),CRAIE.ok);
        return; }
      if(T>=S.e1){ /* compter : 3 tours de 5 cm (15), puis 4 cm une seule fois : 19 cm */
        const e=n=>K('02-compter',n);
        const tours=[0,1,2].map(k=>[e(12)+.2+k*.62,.5]), st=dlCompte(T,tours,5,[e(19),.8],4);
        agProgramme(c,-80,130,dlProg(3,5,4).map(x=>x.id==='r'?{...x,tour:st.tour?'tour '+st.tour:''}:x),{w:560,h:92,taille:44,
          op:id=>T>=({r:e(0),a:e(3),b:e(7)})[id]?Math.min(1,zz(T,({r:e(0),a:e(3),b:e(7)})[id])):0,lum:id=>id==='a'?st.la:id==='b'?st.lb:0});
        dlPlaque(c,-90,505,1240,90); dlCoupe(c,[[0,0],[st.pos,0]],v=>[XC+v[0]*KC,YC]);
        dlRegle(c,XC,KC,[0,5,10,15,19],628,st.pos,34);
        dlTete(c,XC+st.pos*KC,YC,90,84,st.on);
        meProg(c,[[e(15),'3 ×'],[e(17),'3 × 5'],[e(18),'3 × 5 = 15']],T,820,220,58,CRAIE.jaune);
        meProg(c,[[e(19),'15 +'],[e(20),'15 + 4'],[e(25),'15 + 4 = 19 cm']],T,820,330,58,CRAIE.ok);
        return; }
      if(T>=S.sit){ /* Elias, la machine de découpe laser : elle découpe un carré dans la plaque ; il vérifie le programme */
        const e=n=>K('01-situation',n);
        dlElias(c,95,745,1.45,T,T>=e(10)&&T<e(20)?'montre':'bas');
        if(T>=e(6)){ c.save(); c.globalAlpha=borne01((T-e(6))/.6);
          c.fillStyle='#343a40'; c.fillRect(400,92,750,22); c.fillRect(400,498,750,22);
          dlPlaque(c,430,125,690,360);
          const P=dlPlan(e(10),1,[{id:1,av:240},{id:2,rot:90},{id:3,av:240},{id:4,rot:90},{id:5,av:240},{id:6,rot:90},{id:7,av:240}],{dav:.6,drot:.2}), st=dlEtat(T,{x:655,y:425,d:0},P);
          if(T>=P.fin){ c.fillStyle='rgba(33,37,41,.35)'; c.fillRect(655,185,240,240); }
          dlCoupe(c,st.ex.trace,p=>p); c.fillStyle='#495057'; c.fillRect(st.ex.x-8,92,16,428);
          dlTete(c,st.ex.x,st.ex.y,st.ex.d,66,st.coupe); c.restore(); }
        if(T>=e(17)){ ecrire(c,'Son programme :',440,590,44*zz(T,e(17)),CRAIE.blanc);
          agProgramme(c,720,550,[{t:'avancer de …',id:1},{t:'tourner de 90°',id:2}],{w:380,h:62,taille:32,op:id=>T>=e(19)+id*.25?1:0,fait:id=>T>=e(24)+id*.2}); }
        return; }
    } });
  return film;
};
