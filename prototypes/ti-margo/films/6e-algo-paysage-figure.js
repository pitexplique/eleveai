/* ============================================================
   Série Algorithmique 6e — PAYSAGE 05 : « Tracer une figure » (algo_figure), ceinture verte, 06/12/2026.
   Voix validée : manim/voix/6e-algo-figure.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Héloïse, peintre en marquage au sol : sa machine à peinture (agMachine) trace les lignes d'un terrain en suivant un
   programme. Carré de 5 m : répéter 4 fois (avancer de 5 m, tourner de 90°) ; la machine fait 4 TOURS (compteur sur la
   tête du bloc, chaque bloc s'allume quand il s'exécute, la ligne blanche se peint en même temps, la machine PIVOTE sur
   place) et le carré se FERME. Pourquoi 4 ? 4 côtés égaux ; pourquoi 90° ? un angle droit à chaque coin.
   Rectangle 8 m sur 3 m : répéter 2 fois (avancer de 8 m, tourner, avancer de 3 m, tourner).
   Q1 → C (un carré : le lutin le trace dans la réponse) ; piège : répéter 3 fois → la figure NE se ferme PAS (côté
   manquant en pointillés rouges) ; Q2 → A (4 fois, 90° : la machine peint le carré de 4 m, il se ferme) ;
   défi : répéter 4 fois avancer de 9 m → un carré, 4 × 9 = 36 m de ligne. Questions à x < 520.
   ============================================================ */
const FG_PEINT='#f8f9fa', FG_HERBE='#2f7d4a';

/* Héloïse, peintre en marquage au sol : combinaison blanche, gilet orange à bandes, casquette bleue, un rouleau à la main */
function fgHeloise(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#4a2c17',coiffure:'queue',haut:'#e9ecef',bas:'#dee2e6',chaussures:'#495057',bras,T,
  devant:c=>{ c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-40,-250,80,140,12); c.fill(); c.fillStyle='#f1f3f5'; c.fillRect(-40,-205,80,10); c.fillRect(-40,-165,80,10);
    c.fillStyle='#d9480f'; c.fillRect(-5,-250,10,140); },
  tete:c=>{ c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(0,-300,38,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(8,-306,58,11,5); c.fill(); },
  outil:(c,x,y)=>{ c.strokeStyle='#868e96'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+14,y+70); c.stroke();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(x-16,y+66,62,24,8); c.fill(); c.stroke(); } }); }
/* Le terrain de sport (gazon tondu en bandes) */
function fgTerrain(c,x,y,w,h,op=1){ if(op<=0) return; c.save(); c.globalAlpha=op; c.fillStyle=FG_HERBE; c.fillRect(x,y,w,h);
  c.fillStyle='rgba(255,255,255,.06)'; for(let k=0;k*60<w;k+=2) c.fillRect(x+k*60,y,Math.min(60,w-k*60),h);
  c.strokeStyle='#1e5631'; c.lineWidth=6; c.strokeRect(x,y,w,h); c.restore(); }
/* L'écran du lutin */
function fgEcran(c,x,y,w,h){ c.fillStyle='rgba(231,245,255,.16)'; c.fillRect(x,y,w,h); c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(x,y,w,h); }
/* Un éclair d'allumage net pendant [a, b] */
const fgFlash=(T,a,b)=>T<a||T>b+.12?0:T<=b?Math.min(1,(T-a)/.1):1-(T-b)/.12;
/* Le plan d'une boucle : n tours du corps [{id, av} | {id, rot}] ; premier = les débuts des étapes du tour 1 (calées sur la voix),
   sinon tout part de t0. Renvoie et (étapes de agExecuter, avec leur id), deb (début de chaque tour), fin. */
function fgPlan(t0,n,corps,{dav=.5,drot=.3,gap=.06,premier=null}={}){ const et=[], deb=[]; let t=t0;
  for(let k=0;k<n;k++){ corps.forEach((b,j)=>{ let s,du; if(k===0&&premier){ s=premier[j]; du=(b.av?dav:drot)*1.4; } else { s=t; du=b.av?dav:drot; }
      if(j===0) deb.push(s); et.push({t:s,du,av:b.av,rot:b.rot,id:b.id}); t=s+du+gap; }); }
  return {et,deb,fin:t}; }
/* Où en est la boucle : ex (agExecuter), tour (1…n, 0 avant), lum(id) (l'éclair du bloc en cours), faits (étapes finies) */
function fgEtat(T,e0,P){ const ex=agExecuter(e0,P.et,T); let tour=0; P.deb.forEach((s,k)=>{ if(T>=s) tour=k+1; });
  const lum=id=>{ let l=0; for(const E of P.et) if(E.id===id) l=Math.max(l,fgFlash(T,E.t,E.t+E.du)); return l; };
  const faits=P.et.filter(E=>T>=E.t+E.du).length; return {ex,tour,lum,faits}; }
/* Une ligne en pointillés */
function fgTirets(c,x1,y1,x2,y2,coul='rgba(255,255,255,.55)',lw=6,d=[18,14]){ c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.setLineDash(d);
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.restore(); }
function fgRectTirets(c,x,y,w,h,coul,lw){ fgTirets(c,x,y,x+w,y,coul,lw); fgTirets(c,x+w,y,x+w,y+h,coul,lw); fgTirets(c,x+w,y+h,x,y+h,coul,lw); fgTirets(c,x,y+h,x,y,coul,lw); }
/* Le petit carré de l'angle droit au coin (X, Y), tourné vers l'intérieur (vers (cx, cy)) */
function fgAngle(c,X,Y,cx,cy,m=26,coul=CRAIE.jaune,z=1){ if(z<=0) return; const sx=Math.sign(cx-X)*m*z, sy=Math.sign(cy-Y)*m*z;
  c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(X+sx,Y); c.lineTo(X+sx,Y+sy); c.lineTo(X,Y+sy); c.stroke(); }
/* Les 4 coins d'un carré tracé « nord, est, sud, ouest » depuis (X0, Y0), côté L */
const fgCoins=(X0,Y0,L)=>[[X0,Y0-L],[X0+L,Y0-L],[X0+L,Y0],[X0,Y0]];
const fgCarre=[{id:'a',av:1},{id:'t',rot:90}];

FILMS['figure']=function(outils){
  const DUR={'00-garde':6.295,'01-situation':10.365,'02-carre':14.32,'03-pourquoi':10.365,'04-rectangle':14.455,'05-question':18.82,'05b-reponse':6.265,
    '06-piege':14.295,'07-question':28.26,'07b-reponse':4.845,'08-defi':15.95,'08b-correction':9.12,'09-finale':14.965,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  /* le carré de 5 m de la méthode : 80 px le mètre, départ en bas à gauche, vers le nord */
  const M5={X0:640,Y0:630,k:90}, f5=p=>[M5.X0+p[0]*M5.k,M5.Y0+p[1]*M5.k];
  const C5=(lav,lt)=>[{t:'répéter 4 fois',k:'ctrl',id:'r',corps:[{t:'avancer de 5 m',id:'a'},{t:'tourner de 90°',id:'t'}]}];
  const plan5=(S)=>{ const e=n=>K('02-carre',n); return fgPlan(0,4,[{id:'a',av:5},{id:'t',rot:90}],{premier:[e(24),e(28)]}); };

  const film=filmAlgoP(outils,{ DUR, titre:'Tracer une figure', ceinture:3,
    mini:'Avancer, tourner…<br>quelle figure ?', tMini:S=>S.e1+7,
    questions:[
      { choix:['un triangle','<span class="long">un losange sans angle droit</span>','un carré'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [d('Répéter 4 fois :'),d('avancer de 50 pas, tourner de 90°.'),d('Quelle figure est tracée ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse C.'); return [d('4 côtés de 50 pas,'),d('et un angle droit'),d('à chaque coin :'),d('c’est un carré.')]; } },
      { choix:['<span class="long">répéter 4 fois : avancer de 4 m,<br>tourner de 90°</span>','<span class="long">répéter 4 fois : avancer de 4 m,<br>tourner de 60°</span>',
          '<span class="long">répéter 3 fois : avancer de 4 m,<br>tourner de 90°</span>'], bonne:0, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Héloïse veut un carré'),d('de 4 mètres de côté.'),d('Quel programme'),d('choisit-elle ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [d('4 côtés, et 90°'),d('pour les angles droits.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',9)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : la machine refait un petit carré ; la règle à droite */
        const a=n=>K('09-finale',n);
        { const op=Math.min(1,borne01((T-S.ap)/.4)); c.save(); c.globalAlpha=op;
          const P=fgPlan(a(8),4,[{id:'a',av:1},{id:'t',rot:90}],{dav:.55,drot:.35}), st=fgEtat(T,{x:0,y:0,d:0},P), f=p=>[45+p[0]*200,670+p[1]*200];
          agProgramme(c,-80,140,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer',id:'a'},{t:'tourner de 90°',id:'t'}]}],
            {w:470,h:70,taille:34,lum:st.lum});
          fgTerrain(c,-90,425,470,270); agTrace(c,st.ex.trace,f,FG_PEINT,9); const [X,Y]=f([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,62); c.restore(); }
        if(T>=a(5)) ecrire(c,'Pour un carré :',770,190,52*zz(T,a(5)),CRAIE.jaune);
        if(T>=a(8)) ecrire(c,'répéter 4 fois :',770,258,48*zz(T,a(8)),CRAIE.blanc);
        if(T>=a(11)) ecrire(c,'avancer, tourner de 90°',770,318,48*zz(T,a(11)),CRAIE.blanc);
        if(T>=a(16)) ecrire(c,'nombre de tours',770,425,48*zz(T,a(16)),CRAIE.ok);
        if(T>=a(20)) ecrire(c,'= nombre de côtés',770,488,48*zz(T,a(20)),CRAIE.ok);
        if(T>=a(25)) ecrire(c,'longueur peinte',770,595,48*zz(T,a(25)),CRAIE.jaune);
        if(T>=a(28)) ecrire(c,'= périmètre',770,658,48*zz(T,a(28)),CRAIE.jaune);
        return; }
      if(T>=S.co){ /* correction : la machine peint le carré de 9 m (4 tours) ; 4 × 9 = 36 m de ligne */
        const e=n=>K('08b-correction',n), k=44, X0=680, Y0=640, f=p=>[X0+p[0]*k,Y0+p[1]*k];
        const P=fgPlan(S.co+.3,4,[{id:'a',av:9},{id:'t',rot:90}]), st=fgEtat(T,{x:0,y:0,d:0},P);
        agProgramme(c,-80,130,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 9 m',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:80,taille:38,lum:st.lum});
        fgTerrain(c,600,100,550,595); agTrace(c,st.ex.trace,f,FG_PEINT,10);
        const L=9*k, cot=[[X0+55,Y0-L/2],[X0+L/2,Y0-L+42],[X0+L-55,Y0-L/2],[X0+L/2,Y0-42]];
        cot.forEach(([x,y],i)=>{ const E=P.et[2*i]; if(T>=E.t+E.du) etiqCraie(c,'9 m',x,y,40,CRAIE.jaune,FG_HERBE); });
        const [X,Y]=f([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,72);
        if(T>=e(1)) ecrire(c,'carré de 9 m de côté',200,480,44*zz(T,e(1)),CRAIE.ok);   /* colonne 180 → 200 : « carré » à 9 px du bord gauche en grossissant */
        meProg(c,[[e(11),'4 ×'],[e(13),'4 × 9'],[e(14),'4 × 9 = 36 m']],T,200,575,60,CRAIE.blanc);
        if(T>=e(16)) ecrire(c,'de ligne peinte',200,650,42*zz(T,e(16)),CRAIE.gris);
        return; }
      if(T>=S.de){ /* le défi : répéter 4 fois, avancer de 9 m ; quelle figure ? combien de mètres ? (rien n'est tracé) */
        agBandeauDefi(c,T,S.de); const e=n=>K('08-defi',n);
        agProgramme(c,-80,135,[{t:'répéter 4 fois',k:'ctrl',id:'r',corps:[{t:'avancer de 9 m',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:600,h:70,taille:38,op:id=>T>=(id==='r'?e(4):id==='a'?e(7):e(11))?1:0});
        fgTerrain(c,600,130,550,430); agMachine(c,690,490,0,80);
        if(T>=e(15)){ etiqCraie(c,'?',875,330,120*zz(T,e(15)),CRAIE.jaune,FG_HERBE); ecrire(c,'Quelle figure ?',200,448,50*zz(T,e(15)),CRAIE.jaune); }
        if(T>=e(21)){ ecrire(c,'Combien de mètres',200,500,44*zz(T,e(21)),CRAIE.jaune); ecrire(c,'de ligne ?',200,550,44*zz(T,e(21)),CRAIE.jaune); }
        return; }
      if(T>=S.q2){ /* question 2 : le carré voulu (4 m) en pointillés ; réponse A : la machine le peint, il se ferme */
        const q=n=>K('07-question',n), r=n=>K('07b-reponse',n), rep=T>=S.r2, k=70, X0=90, Y0=670, L=4*k, f=p=>[X0+p[0]*k,Y0+p[1]*k];
        const P=fgPlan(S.r2+.9,4,[{id:'a',av:4},{id:'t',rot:90}],{dav:.45,drot:.25}), st=rep?fgEtat(T,{x:0,y:0,d:0},P):{ex:{x:0,y:0,d:0,trace:[[0,0]]},tour:0,lum:()=>0};
        if(rep) agProgramme(c,-80,120,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 4 m',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:480,h:50,taille:28,lum:st.lum});
        else if(T>=q(4)) etiqCraie(c,'un carré de 4 m de côté',215,220,40*zz(T,q(4)),CRAIE.jaune);   /* (200, 44) : sortait à gauche de 20 px en grossissant ; (240, 42) passait sous la carte de la question */
        fgTerrain(c,-90,320,600,375);
        if(T>=q(4)){ c.save(); c.globalAlpha=Math.min(1,borne01((T-q(4))/.4)); fgRectTirets(c,X0,Y0-L,L,L,'rgba(255,255,255,.5)',6); c.restore(); }
        if(T>=q(6)){ ecrire(c,'4 m',X0+L/2,Y0-L+64,38*zz(T,q(6)),CRAIE.jaune); ecrire(c,'4 m',X0-48,Y0-L/2,38*zz(T,q(6)),CRAIE.jaune); }
        agTrace(c,st.ex.trace,f,FG_PEINT,10);
        if(rep){ fgCoins(X0,Y0,L).forEach(([x,y],i)=>{ const E=P.et[2*i+1]; if(T>=E.t+E.du) fgAngle(c,x,y,X0+L/2,Y0-L/2,26,CRAIE.jaune,Math.min(1,zz(T,E.t+E.du))); });
          if(st.tour&&T<P.fin) etiqCraie(c,'tour '+st.tour,X0+L/2,Y0-L/2,34,'#fff3bf','#7a4500');
          if(T>=P.fin) agCoche(c,X0+L/2,Y0-L/2,40*Math.min(1,zz(T,P.fin))); }
        const [X,Y]=f([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,64);
        return; }
      if(T>=S.pi){ /* le piège : répéter 3 fois → 3 côtés seulement, la figure ne se ferme pas */
        agBandeauPiege(c,T,S.pi); const p=n=>K('06-piege',n), L=5*M5.k;
        const P=fgPlan(p(8)+.3,3,[{id:'a',av:5},{id:'t',rot:90}],{dav:.45,drot:.25}), st=fgEtat(T,{x:0,y:0,d:0},P);
        agProgramme(c,-80,150,[{t:'répéter 3 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 5 m',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:84,taille:40,op:id=>T>=(id==='r'?p(3):id==='a'?p(7):p(8))?1:0,lum:st.lum});
        fgTerrain(c,560,105,590,595); agTrace(c,st.ex.trace,f5,FG_PEINT,10);
        if(T>=p(13)){ const u=borne01((T-p(13))/.6); fgTirets(c,M5.X0+L,M5.Y0,M5.X0+L-L*u,M5.Y0,AG_FAUX,8,[20,16]);
          etiqCraie(c,'?',M5.X0+L/2,M5.Y0-60,64*zz(T,p(13)),AG_FAUX,FG_HERBE); }
        const [X,Y]=f5([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,84);
        if(T>=p(13)) ecrire(c,'Il manque un côté',210,515,50*zz(T,p(13)),'#ffa94d');   /* colonne 180 → 210 : les trois lignes touchaient ou sortaient à gauche en grossissant */
        if(T>=p(18)) ecrire(c,'figure pas fermée !',210,585,48*zz(T,p(18)),'#ffa94d');
        if(T>=p(23)) ecrire(c,'Pour un carré : 4 tours',210,655,42*zz(T,p(23)),CRAIE.ok);   /* 46 : à 210, mordait le terrain en grossissant */
        return; }
      if(T>=S.q1){ /* question 1 : répéter 4 fois (avancer de 50 pas, tourner de 90°) ; réponse : le lutin trace un carré */
        const q=n=>K('05-question',n), r=n=>K('05b-reponse',n), rep=T>=S.r1, k=4, X0=100, Y0=650, L=50*k, f=p=>[X0+p[0]*k,Y0+p[1]*k];
        const P=fgPlan(S.r1+.9,4,[{id:'a',av:50},{id:'t',rot:90}],{dav:.5,drot:.3}), st=rep?fgEtat(T,{x:0,y:0,d:0},P):{ex:{x:0,y:0,d:0,trace:[[0,0]]},tour:0,lum:()=>0};
        agProgramme(c,-80,130,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 50 pas',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:72,taille:36,op:id=>T>=(id==='r'?q(1):id==='a'?q(4):q(8))?1:0,lum:st.lum});
        fgEcran(c,-90,410,600,280);
        agTrace(c,st.ex.trace,f,AG_TRACE,9);
        if(!rep&&T>=q(12)) etiqCraie(c,'Quelle figure ?',230,560,44*zz(T,q(12)),CRAIE.jaune);
        if(rep){ fgCoins(X0,Y0,L).forEach(([x,y],i)=>{ const E=P.et[2*i+1]; if(T>=E.t+E.du) fgAngle(c,x,y,X0+L/2,Y0-L/2,22,CRAIE.jaune,Math.min(1,zz(T,E.t+E.du))); });
          if(T>=P.et[0].t+P.et[0].du) ecrire(c,'50 pas',X0-62,Y0-L/2,30,CRAIE.gris);
          if(T>=P.fin) agCoche(c,X0+L/2,Y0-L/2,34*Math.min(1,zz(T,P.fin))); }
        const [X,Y]=f([st.ex.x,st.ex.y]); agLutin(c,X,Y,st.ex.d,50,T);
        return; }
      if(T>=S.e3){ /* le rectangle de 8 m sur 3 m : répéter 2 fois (4 blocs) ; le tour 1 suit la voix */
        const e=n=>K('04-rectangle',n), k=64, X0=605, Y0=300, f=p=>[X0+p[0]*k,Y0+p[1]*k];
        const P=fgPlan(0,2,[{id:'a1',av:8},{id:'t1',rot:90},{id:'a2',av:3},{id:'t2',rot:90}],{premier:[e(19)+.1,e(23),e(27),e(31)]}), st=fgEtat(T,{x:0,y:0,d:90},P);
        fgTerrain(c,560,95,590,605);
        if(T>=e(2)){ c.save(); c.globalAlpha=Math.min(1,borne01((T-e(2))/.4)); fgRectTirets(c,X0,Y0,8*k,3*k,'rgba(255,255,255,.45)',5); c.restore();
          etiqCraie(c,'rectangle de 8 m sur 3 m',855,165,36*zz(T,e(2)),CRAIE.jaune,FG_HERBE); }   /* (862, 42) : sortait à droite de 31 px en grossissant */
        if(T>=e(16)) agProgramme(c,-80,130,[{t:'répéter 2 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 8 m',id:'a1'},{t:'tourner de 90°',id:'t1'},{t:'avancer de 3 m',id:'a2'},{t:'tourner de 90°',id:'t2'}]}],
          {w:560,h:80,taille:38,op:id=>T>=({r:e(16),a1:e(19),t1:e(23),a2:e(27),t2:e(31)})[id]?1:0,lum:st.lum});
        agTrace(c,st.ex.trace,f,FG_PEINT,10);
        const lab=[['8 m',X0+4*k,Y0+44],['3 m',X0+8*k-58,Y0+1.5*k],['8 m',X0+4*k,Y0+3*k-44],['3 m',X0+58,Y0+1.5*k]];
        lab.forEach(([s,x,y],i)=>{ const E=P.et[2*i]; if(T>=E.t+E.du) etiqCraie(c,s,x,y,42,CRAIE.jaune,FG_HERBE); });
        const [X,Y]=f([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,80);
        if(T>=e(9)) ecrire(c,'côtés pas tous égaux',225,655,44*zz(T,e(9)),'#ffa94d');   /* (180, 46) : sortait à gauche de 20 px en grossissant ; 44 pour ne pas frôler le terrain */
        return; }
      if(T>=S.e2){ /* pourquoi 4 fois ? 4 côtés égaux ; pourquoi 90° ? un angle droit à chaque coin */
        const e=n=>K('03-pourquoi',n), L=5*M5.k, X0=M5.X0, Y0=M5.Y0;
        const pos=agProgramme(c,-80,150,C5(),{w:560,h:92,taille:44,lum:id=>id==='r'?agLumiere(T,e(0),e(9)-.3):id==='t'?agLumiere(T,e(9),e(19)+.6):0});
        fgTerrain(c,560,95,590,605); agTrace(c,[[0,0],[0,-5],[5,-5],[5,0],[0,0]],f5,FG_PEINT,10);
        [[X0+66,Y0-L/2],[X0+L/2,Y0-L+48],[X0+L-66,Y0-L/2],[X0+L/2,Y0-48]].forEach(([x,y])=>etiqCraie(c,'5 m',x,y,44,CRAIE.jaune,FG_HERBE));
        if(T>=e(6)) [[X0-42,Y0-L/2],[X0+L/2,Y0-L-40],[X0+L+42,Y0-L/2],[X0+L/2,Y0+38]].forEach(([x,y],i)=>{ if(T>=e(6)+i*.18) agNumero(c,x,y,i+1,.7*Math.min(1,zz(T,e(6)+i*.18)),CRAIE.ok,FG_HERBE); });
        if(T>=e(15)) fgCoins(X0,Y0,L).forEach(([x,y],i)=>{ const t=e(15)+i*.25; if(T>=t) fgAngle(c,x,y,X0+L/2,Y0-L/2,30,CRAIE.jaune,Math.min(1,zz(T,t))); });
        agMachine(c,X0,Y0,0,84);
        if(T>=e(6)) ecrire(c,'4 côtés égaux',180,545,52*zz(T,e(6)),CRAIE.ok);
        if(T>=e(15)){ ecrire(c,'un angle droit',180,610,50*zz(T,e(15)),CRAIE.jaune); ecrire(c,'à chaque coin',180,665,50*zz(T,e(15)),CRAIE.jaune); }
        void pos; return; }
      if(T>=S.e1){ /* le carré de 5 m : d'abord avancer, tourner, « et cela 4 fois » ; puis la boucle, 4 tours peints */
        const e=n=>K('02-carre',n), L=5*M5.k, boucle=T>=e(18);
        fgTerrain(c,560,95,590,605);
        if(T>=e(2)){ c.save(); c.globalAlpha=Math.min(1,borne01((T-e(2))/.4)); fgRectTirets(c,M5.X0,M5.Y0-L,L,L,'rgba(255,255,255,.45)',5); c.restore();
          if(T<e(24)) etiqCraie(c,'un carré de 5 m',M5.X0+L/2,148,46*zz(T,e(2)),CRAIE.jaune,FG_HERBE); }
        if(!boucle){
          if(T>=e(6)) agBloc(c,-80,200,560,92,'avancer de 5 m','mvt',{taille:44,op:Math.min(1,zz(T,e(6))),lum:agLumiere(T,e(6),e(10)-.2)});
          if(T>=e(10)) agBloc(c,-80,292,560,92,'tourner de 90°','mvt',{taille:44,op:Math.min(1,zz(T,e(10))),lum:agLumiere(T,e(10),e(14)-.2)});
          if(T>=e(16)) etiqCraie(c,'et cela 4 fois',180,470,58*zz(T,e(16)),'#fff3bf','#7a4500');
          agMachine(c,M5.X0,M5.Y0,0,84); return; }
        const P=plan5(S), st=fgEtat(T,{x:0,y:0,d:0},P);
        c.save(); c.globalAlpha=Math.min(1,borne01((T-e(18))/.4));
        agProgramme(c,-80,150,[{t:'répéter 4 fois',k:'ctrl',id:'r',tour:st.tour?'tour '+st.tour:'',corps:[{t:'avancer de 5 m',id:'a'},{t:'tourner de 90°',id:'t'}]}],
          {w:560,h:92,taille:44,lum:id=>id==='r'?agLumiere(T,e(21),e(24)-.2):st.lum(id)});
        c.restore();
        if(T>=e(18)) ecrire(c,'avec une boucle',180,560,50*zz(T,e(18)),CRAIE.jaune);
        agTrace(c,st.ex.trace,f5,FG_PEINT,10);
        const [X,Y]=f5([st.ex.x,st.ex.y]); agMachine(c,X,Y,st.ex.d,84);
        if(T>=P.fin) agCoche(c,M5.X0+L/2,M5.Y0-L/2,40*Math.min(1,zz(T,P.fin)));
        return; }
      if(T>=S.sit){ /* Héloïse, le terrain ; la machine peint le tour du terrain ; elle suit un programme */
        const e=n=>K('01-situation',n);
        fgHeloise(c,95,745,1.45,T,T>=e(9)&&T<e(17)?'montre':'bas');
        if(T>=e(4)) fgTerrain(c,400,90,750,430,borne01((T-e(4))/.6));
        const P=fgPlan(e(10),1,[{id:1,av:340},{id:2,rot:90},{id:3,av:650},{id:4,rot:90},{id:5,av:340},{id:6,rot:90},{id:7,av:650}],{premier:null,dav:.7,drot:.25}),
          st=fgEtat(T,{x:450,y:470,d:0},P);
        if(T>=e(4)){ c.save(); c.globalAlpha=borne01((T-e(4))/.6); agTrace(c,st.ex.trace,p=>p,FG_PEINT,9);
          if(T>=P.fin+.2){ const u=borne01((T-P.fin-.2)/.6); segCraie(c,775,130,775,130+340*u,1,FG_PEINT,7); c.strokeStyle=FG_PEINT; c.lineWidth=7; c.beginPath(); c.arc(775,300,70,-Math.PI/2,-Math.PI/2+2*Math.PI*u); c.stroke(); }
          agMachine(c,st.ex.x,st.ex.y,st.ex.d,72); c.restore(); }
        if(T>=e(17)){ ecrire(c,'Son programme :',520,600,46*zz(T,e(17)),CRAIE.blanc);
          agProgramme(c,730,555,[{t:'avancer de …',id:1},{t:'tourner de 90°',id:2}],{w:380,h:62,taille:32,op:id=>T>=e(21)+id*.25?1:0}); }
        return; }
    } });
  return film;
};
