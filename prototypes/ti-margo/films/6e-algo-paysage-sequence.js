/* ============================================================
   Série Algorithmique 6e — PAYSAGE 01 : « Une suite d'instructions » (algo_sequence), ceinture verte, 06/12/2026.
   Voix validée : manim/voix/6e-algo-sequence.json. Socle : films/6e-algo-paysage.js (filmAlgoP) + films/6e-algo.js.
   Capucine, pilote de ligne : sa liste avant le vol (fermer les portes, démarrer les moteurs, rouler jusqu'à la piste,
   décoller), l'avion fait chaque instruction quand elle s'allume. Puis le lutin : drapeau vert, avancer de 10 pas, dire
   Bonjour, avancer de 20 pas (chaque bloc s'allume quand le lutin l'exécute).
   Q1 → B (tourner) ; piège : mêmes instructions, autre ordre, autre résultat ; Q2 → C (il avance de 20 pas) ;
   défi : 4 instructions, 10 + 30 + 5 = 45 pas (« dire Fini » ne fait pas avancer). Questions à x < 480.
   ============================================================ */
const SQ_PAPIER='#fff3bf', SQ_ENCRE='#5c3d1e', SQ_BLEU='#1d3557';

/* L'avion vu de côté, nez à droite : centre (x, y), s = l'échelle (longueur ≈ 4 s) ;
   porte : 1 ouverte → 0 fermée ; moteur : 0 → 1 (l'hélice du réacteur tourne, de petites bouffées sortent) ; a = cabré (rad) */
function sqAvion(c,x,y,s,{porte=0,moteur=0,a=0,T=0}={}){ c.save(); c.translate(x,y); c.rotate(-a);
  c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-1.7*s,-.2*s); c.lineTo(-2.05*s,-1.05*s); c.lineTo(-1.55*s,-1.05*s); c.lineTo(-1.0*s,-.25*s); c.closePath(); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath();
  c.moveTo(-2*s,-.15*s); c.lineTo(1.4*s,-.38*s); c.quadraticCurveTo(2.15*s,-.3*s,2.1*s,.05*s); c.quadraticCurveTo(2*s,.38*s,1.4*s,.38*s); c.lineTo(-1.6*s,.38*s); c.quadraticCurveTo(-2.1*s,.3*s,-2*s,-.15*s); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; for(let k=0;k<8;k++){ c.beginPath(); c.arc(-1.2*s+k*.3*s,-.1*s,.07*s,0,7); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(1.55*s,-.28*s); c.lineTo(1.9*s,-.24*s); c.lineTo(1.95*s,-.08*s); c.lineTo(1.55*s,-.08*s); c.closePath(); c.fill();
  /* la porte (devant les hublots) : ouverte = un trou sombre et le battant qui dépasse */
  c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(1.05*s,-.3*s,.28*s,.6*s);
  if(porte>0){ c.globalAlpha=porte; c.fillStyle='#212529'; c.fillRect(1.05*s,-.3*s,.28*s,.6*s); c.fillStyle='#dee2e6'; c.strokeRect(1.33*s,-.3*s,.18*s,.6*s); c.fillRect(1.33*s,-.3*s,.18*s,.6*s); c.globalAlpha=1; }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-.2*s,.15*s); c.lineTo(.6*s,.15*s); c.lineTo(-.6*s,.75*s); c.lineTo(-.9*s,.75*s); c.closePath(); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-.35*s,.42*s,.75*s,.3*s,.12*s); c.fill();
  if(moteur>0){ c.strokeStyle='#ffd43b'; c.lineWidth=3; const r=T*20; for(let k=0;k<3;k++){ const a2=r+k*2.1; c.beginPath(); c.moveTo(.4*s,.57*s); c.lineTo(.4*s+Math.cos(a2)*.02*s,.57*s+Math.sin(a2)*.13*s); c.stroke(); }
    c.fillStyle='rgba(222,226,230,.7)'; for(let k=0;k<3;k++){ const u=((T*1.6+k/3)%1); c.globalAlpha=moteur*(1-u)*.8; c.beginPath(); c.arc(-.45*s-u*.9*s,.57*s,(.08+u*.14)*s,0,7); c.fill(); } c.globalAlpha=1; }
  c.restore(); }
/* Capucine, pilote de ligne : veste bleu marine, chemise blanche, cravate, casquette à galon doré, une check-list à la main */
function sqCapucine(c,x,yBas,s,T,bras='bas'){ agPerso(c,x,yBas,s,{peau:'#f1c27d',cheveux:'#6b3e1f',coiffure:'queue',haut:SQ_BLEU,bas:SQ_BLEU,bras,T,
  devant:c=>{ c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-18,-252); c.lineTo(18,-252); c.lineTo(0,-212); c.closePath(); c.fill();
    c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(-6,-248); c.lineTo(6,-248); c.lineTo(5,-200); c.lineTo(0,-190); c.lineTo(-5,-200); c.closePath(); c.fill();
    c.fillStyle='#fab005'; c.fillRect(14,-232,22,7); c.fillRect(-40,-150,80,5); },
  tete:c=>{ c.fillStyle=SQ_BLEU; c.beginPath(); c.roundRect(-40,-340,80,32,10); c.fill(); c.fillStyle='#fab005'; c.fillRect(-40,-316,80,7);
    c.beginPath(); c.arc(0,-328,7,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(16,-306,34,7,0,0,Math.PI); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-4,y-46,44,58,5); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(x+2,y-38,32,44);
    c.strokeStyle='#adb5bd'; c.lineWidth=3; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(x+6,y-30+k*10); c.lineTo(x+30,y-30+k*10); c.stroke(); } }}); }
/* La scène du lutin : un sol, une règle graduée en pas (k px par pas), le lutin qui marche vers l'est */
function sqScene(c,x0,y0,w,h,k,grad,T,px,bulle=null,zb=1,bpx=px,sl=40,tb=38){ c.fillStyle='#e7f5ff'; c.globalAlpha=.16; c.fillRect(x0,y0,w,h); c.globalAlpha=1;
  c.strokeStyle='#dee2e6'; c.lineWidth=4; c.strokeRect(x0,y0,w,h);
  /* la règle et ses nombres restent DANS l'écran (relecture HD 06/12 : les nombres étaient sur le bord bas) */
  const yb=y0+h-62; c.strokeStyle=CRAIE.blanc; c.lineWidth=4; c.beginPath(); c.moveTo(x0+20,yb); c.lineTo(x0+w-20,yb); c.stroke();
  for(const g of grad){ const X=x0+90+g*k; c.beginPath(); c.moveTo(X,yb-10); c.lineTo(X,yb+10); c.stroke(); ecrire(c,String(g),X,yb+32,30,CRAIE.gris); }
  const X=x0+90+px*k; agLutin(c,X,yb-1.2*sl,90,sl,T);
  /* la bulle reste là où le lutin a parlé (bpx), tournée vers l'intérieur de la scène */
  if(bulle){ const XB=x0+90+bpx*k; agBulle(c,XB,yb-2.3*sl,bulle,zb,tb,'#ffffff','#212529',XB>x0+w*.55?.82:.2); } }

FILMS['sequence']=function(outils){
  const DUR={'00-garde':5.81,'01-situation':11.635,'02-liste':13.07,'03-ordre':12.405,'04-programme':12.85,'05-question':21.21,'05b-reponse':6.89,
    '06-piege':10.49,'07-question':19.18,'07b-reponse':6.735,'08-defi':18.42,'08b-correction':11.215,'09-finale':10.915,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const XT=790, zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const LISTE=['fermer les portes','démarrer les moteurs','rouler jusqu’à la piste','décoller'];

  const film=filmAlgoP(outils,{ DUR, titre:'Une suite d’instructions', ceinture:3,
    mini:'Un programme :<br>dans quel ordre ?', tMini:S=>S.e3+8,
    questions:[
      { choix:['avancer','tourner','dire Bonjour'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('05-question'); d.jusque('Quelle'); return [d('Quelle est la deuxième'),d('instruction ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [d('On lit dans l’ordre, de haut en bas :'),d('la deuxième instruction, c’est tourner.')]; } },
      { choix:['il avance de\u00a010\u00a0pas','il s’arrête','il avance de\u00a020\u00a0pas'], bonne:2, lettres:[1,1,1],
        phrase:S=>{ const d=S.d('07-question'); d.jusque('Que'); return [d('Que fait le lutin'),d('juste après'),d('avoir dit Bonjour ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse C.'); return [d('Après dire Bonjour vient'),d('l’instruction suivante :'),d('avancer de 20 pas.')]; } } ],
    geste(g,T,S){ if(T>=S.sit&&T<S.e1){ T<K('01-situation',11)?g.montre():g.ouvre(); return true; } return false; },
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : 3 blocs qui s'allument un par un, de haut en bas */
        const t1=K('09-finale',14), t2=K('09-finale',15), t3=K('09-finale',16), tb=K('09-finale',17);
        if(T>=S.ap+.3) agProgramme(c,70,170,[{t:'instruction 1',id:1},{t:'instruction 2',id:2},{t:'instruction 3',id:3}],{w:380,h:80,
          lum:id=>agLumiere(T,[t1,t2,t3][id-1],[t2,t3,tb][id-1]),fait:id=>T>=[t2,t3,tb][id-1]});
        if(T>=tb) flecheCraie(c,22,180,22,420,borne01((T-tb)/.6),CRAIE.jaune,8);   /* à gauche des blocs (elle passait sur les coches) */
        if(T>=K('09-finale',5)) ecrire(c,'Un programme =',XT,200,50*zz(T,K('09-finale',5)),CRAIE.blanc);
        if(T>=K('09-finale',9)) ecrire(c,'une suite d’instructions',XT,270,44*zz(T,K('09-finale',9)),CRAIE.ok);
        if(T>=K('09-finale',14)) ecrire(c,'une par une,',XT,380,48*zz(T,K('09-finale',14)),CRAIE.blanc);
        if(T>=tb) ecrire(c,'de haut en bas.',XT,450,48*zz(T,tb),CRAIE.blanc);
        if(T>=K('09-finale',21)) ecrire(c,'L’ordre est important !',XT,570,50*zz(T,K('09-finale',21)),CRAIE.jaune);
        return; }
      const PD=[{t:'avancer de 10 pas',id:1},{t:'avancer de 30 pas',id:2},{t:'dire Fini',k:'dire',id:3},{t:'avancer de 5 pas',id:4}];
      if(T>=S.co){ /* correction : 4 instructions ; le lutin fait le programme ; 10 + 30 + 5 = 45 pas */
        const c6=K('08b-correction',6), c8=K('08b-correction',8), c10=K('08b-correction',10), c11=K('08b-correction',11), c13=K('08b-correction',13);
        const pas=[[c6-.25,c8-.1,10],[c8-.1,c8+.45,30],[c8+.45,c10-.05,0],[c10-.05,c11-.1,5]];
        const pos=agProgramme(c,70,85,PD,{w:470,h:66,taille:36,drapeau:true,T,lum:id=>id==='drapeau'?0:(id===3&&T>=c13?agLumiere(T,c13,S.ap):agLumiere(T,pas[id-1][0],pas[id-1][1])),fait:id=>id!=='drapeau'&&T>=pas[id-1][1]});
        if(T>=K('08b-correction',1)) [1,2,3,4].forEach((n,i)=>agNumero(c,22,pos[n].y+33,n,zz(T,K('08b-correction',1)+i*.18)));
        if(T>=K('08b-correction',1)) ecrire(c,'4 instructions',XT+130,150,50*zz(T,K('08b-correction',1)),CRAIE.blanc);
        meProg(c,[[c6,'10'],[c8,'10 + 30'],[c10,'10 + 30 + 5']],T,XT+130,240,54,CRAIE.blanc);
        if(T>=c11) ecrire(c,'= 45 pas',XT+130,322,62*zz(T,c11),CRAIE.ok);
        if(T>=c13) ecrire(c,'dire Fini : 0 pas',XT+130,395,40*zz(T,c13),AG_FAUX);   /* sous le calcul (« ✓ 0 pas = 45 pas » se lisait « 0 pas = 45 pas ») */
        /* le lutin sur sa scène : 18 px par pas */
        let px=0; for(const [a,b,n] of pas){ if(n&&T>=a) px+=n*lisse01((T-a)/Math.max(.2,b-a)); }
        const bulle=T>=pas[2][0]?'Fini !':null;
        sqScene(c,60,432,960,258,18,[0,10,40,45],T,px,bulle,bulle?Math.min(1,zz(T,pas[2][0])):0,40,40,32);
        return; }
      if(T>=S.de){ /* le défi : le programme de 4 instructions, deux questions */
        agBandeauDefi(c,T,S.de);
        const tA=[K('08-defi',8),K('08-defi',12),K('08-defi',16),K('08-defi',18)];
        agProgramme(c,50,125,PD,{w:520,h:88,taille:46,drapeau:true,T,op:id=>id==='drapeau'?1:(T>=tA[id-1]?1:0),   /* le chapeau dès le début : plus d'ardoise vide */lum:id=>id==='drapeau'?0:agLumiere(T,tA[id-1],tA[id-1]+.9)});
        if(T>=K('08-defi',22)){ ecrire(c,'Combien',XT+60,190,50*zz(T,K('08-defi',22)),CRAIE.jaune); ecrire(c,'d’instructions ?',XT+60,255,50,CRAIE.jaune); }
        if(T>=K('08-defi',24)) ecrire(c,'(sans le drapeau)',XT+60,320,40*zz(T,K('08-defi',24)),CRAIE.gris);
        if(T>=K('08-defi',30)){ ecrire(c,'Combien de pas',XT+60,420,50*zz(T,K('08-defi',30)),CRAIE.jaune); ecrire(c,'en tout ?',XT+60,485,50,CRAIE.jaune); }
        return; }
      const P2=[{t:'avancer de 10 pas',id:1},{t:'dire Bonjour',k:'dire',id:2},{t:'avancer de 20 pas',id:3}];
      if(T>=S.q2){ /* question 2 : le programme à gauche ; réponse : après « dire Bonjour », la suivante */
        const t1=K('07-question',1), tb=[K('07-question',3),K('07-question',7),K('07-question',9)], tq=K('07-question',21);
        const r6=S.r2<=T?K('07b-reponse',6):1e9, r8=S.r2<=T?K('07b-reponse',8):1e9;
        const pos=agProgramme(c,0,170,P2,{w:500,h:100,drapeau:true,T,taille:46,op:id=>id==='drapeau'?(T>=t1?1:0):(T>=tb[id-1]?1:0),
          lum:id=>id===2?(T>=tq&&T<r8?1:0):id===3?(T>=r8?1:0):0,fait:id=>id===3&&T>=r8+.5});
        if(T>=r6) flecheCraie(c,-50,pos[2].y+50,-50,pos[3].y+50,borne01((T-r6)/.5),CRAIE.ok,7,18);
        return; }
      if(T>=S.pi){ /* le piège : mêmes instructions, autre ordre → autre résultat */
        agBandeauPiege(c,T,S.pi);
        const p13=K('06-piege',13), p16=K('06-piege',16), p20=K('06-piege',20), p23=K('06-piege',23);
        if(T<p13){ if(T>=K('06-piege',9)) agTexteBarre(c,T,K('06-piege',12)+.3,'dans n’importe quel ordre ?',528,340,56,CRAIE.blanc); return; }
        const cote=(x0,ordre,t0,titre)=>{ if(T<t0) return; const z=zz(T,t0);
          ecrire(c,titre,x0+235,140,44*z,CRAIE.jaune);
          const av=ordre[0]==='av', u=T>=p20?borne01((T-p20-(av?0:1))/1.1):0, bonj=av?T>=p20+1.2:T>=p20;
          agProgramme(c,x0+10,172,ordre.map((o,i)=>o==='av'?{t:'avancer de 10 pas',id:i}:{t:'dire Bonjour',k:'dire',id:i}),{w:450,h:72,taille:38,
            lum:i=>{ const debut=(ordre[i]==='av')===av?p20:p20+1.15; return T>=p20?agLumiere(T,debut,debut+1.1):0; }});
          sqScene(c,x0,332,470,280,28,[0,10],T,10*u,bonj?'Bonjour !':null,bonj?Math.min(1,zz(T,av?p20+1.2:p20)):0,av?10:0,48,34);
          if(T>=p23) ecrire(c,av?'Bonjour à la fin':'Bonjour au début',x0+235,655,42*zz(T,p23),CRAIE.ok); };
        cote(-50,['av','dire'],p13,'Programme 1'); cote(590,['dire','av'],p16,'Programme 2');
        if(T>=p23) ecrire(c,'≠',505,470,80*zz(T,p23),AG_FAUX);
        return; }
      const P1=[{t:'avancer',id:1},{t:'tourner',id:2},{t:'dire Bonjour',k:'dire',id:3}];
      if(T>=S.q1){ /* question 1 : trois instructions numérotées (à gauche) ; réponse : la 2e s'allume */
        const tn=[K('05-question',2),K('05-question',5),K('05-question',8)];
        const r6=S.r1<=T?K('05b-reponse',6):1e9, r11=S.r1<=T?K('05b-reponse',11):1e9;
        const pos=agProgramme(c,30,190,P1,{w:430,h:110,taille:54,op:id=>T>=tn[id-1]?1:0,lum:id=>id===2&&T>=r11?1:0});
        tn.forEach((t,i)=>{ if(T>=t) agNumero(c,-15,pos[i+1].y+55,i+1,zz(T,t)); });
        if(T>=r6) flecheCraie(c,-70,pos[1].y+10,-70,pos[3].y+100,borne01((T-r6)/.7),CRAIE.jaune,7,18);
        if(T>=r11) etiqCraie(c,'2e',pos[2].x+pos[2].w-40,pos[2].y+55,44,CRAIE.ok);
        return; }
      if(T>=S.e3){ /* le lutin et son programme : chaque bloc s'allume quand le lutin le fait */
        const e=n=>K('04-programme',n), tP=e(8), tF=e(14), a1=e(16), d1=e(20), a2=e(22), n3=e(26);
        ecrire(c,'Sur l’écran :',220,110,44*zz(T,S.e3),CRAIE.blanc);
        const u1=T>=a1?lisse01((T-a1)/1.2):0, u2=T>=a2?lisse01((T-a2)/1.6):0;
        sqScene(c,-60,160,560,330,14,[0,10,20,30],T,10*u1+20*u2,T>=d1+.15?'Bonjour !':null,T>=d1+.15?Math.min(1,zz(T,d1+.15)):0,10,56,40);
        if(T>=e(3)) etiqCraie(c,'le lutin',30,525,40*zz(T,e(3)),CRAIE.ok);
        if(T>=tP){ const pos=agProgramme(c,580,160,P2,{w:460,h:90,drapeau:true,T,taille:42,op:()=>borne01((T-tP)/.5),
            lum:id=>id==='drapeau'?agLumiere(T,tF,a1):agLumiere(T,[a1,d1,a2][id-1],[d1,a2,n3][id-1]),fait:id=>id!=='drapeau'&&T>=[d1,a2,n3][id-1]});
          if(T>=n3) [1,2,3].forEach((n,i)=>agNumero(c,544,pos[n].y+45,n,zz(T,n3+i*.2))); }
        if(T>=e(28)) ecrire(c,'dans cet ordre',790,560,46*zz(T,e(28)),CRAIE.jaune);
        return; }
      if(T>=S.e2){ /* l'ordre compte : décoller avant les moteurs, impossible ; un programme, c'est pareil */
        const e=n=>K('03-ordre',n);
        ecrire(c,'L’ordre compte !',528,70,62*zz(T,S.e2),CRAIE.jaune);
        if(T>=e(2)){ const z=zz(T,e(2)); agBloc(c,20,150,480,76,'1  décoller','mvt',{taille:36,op:Math.min(1,z)}); agBloc(c,20,226,480,76,'2  démarrer les moteurs','mvt',{taille:36});
          sqAvion(c,260,440,58,{T}); }
        if(T>=e(8)){ agCroix(c,260,440,80,AG_FAUX,borne01((T-e(8))/.5)); ecrire(c,'Impossible !',260,575,54*zz(T,e(8)),AG_FAUX); }
        if(T>=e(9)){ const z=Math.min(1,zz(T,e(9))); c.save(); c.globalAlpha=z; c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.roundRect(560,140,460,400,24); c.fill(); c.stroke();
            c.fillStyle='#adb5bd'; c.fillRect(760,540,60,40); c.fillRect(700,578,180,14); c.restore();
          ecrire(c,'Un programme',790,190,44,CRAIE.blanc);
          const tu=[e(17),e(18),e(19)];
          agProgramme(c,605,240,[{t:'instruction 1',id:1},{t:'instruction 2',id:2},{t:'instruction 3',id:3}],{w:330,h:80,taille:38,   /* coches DANS l'écran */
            lum:id=>agLumiere(T,tu[id-1],id<3?tu[id]:e(20)+1),fait:id=>T>=(id<3?tu[id]:e(20)+1)}); }
        if(T>=e(20)) ecrire(c,'dans l’ordre',790,620,48*zz(T,e(20)),CRAIE.jaune);
        return; }
      if(T>=S.e1){ /* la liste de Capucine ; l'avion fait chaque instruction quand elle s'allume */
        const e=n=>K('02-liste',n), tI=[e(1),e(6),e(11),e(17)], tF=S.e2-.3;
        c.fillStyle=SQ_PAPIER; c.globalAlpha=.95; c.beginPath(); c.roundRect(20,80,760,470,20); c.fill(); c.globalAlpha=1; c.strokeStyle='#c0803f'; c.lineWidth=5; c.stroke();
        ecrire(c,'Avant le vol',400,125,42,'#a0642c');
        LISTE.forEach((s,i)=>{ if(T<tI[i]) return; const y=205+i*90, on=T<(tI[i+1]||tF);
          if(on){ c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(40,y-38,720,76,14); c.fill(); }
          agNumero(c,82,y,i+1,Math.min(1.2,zz(T,tI[i])),SQ_ENCRE,'#fff3bf'); ecrire(c,s,130,y,48,SQ_ENCRE,'left');
          if(!on) agCoche(c,725,y,20,'#2b8a3e'); });
        const porte=T<e(2)?1:Math.max(0,1-(T-e(2))/.6), mot=T>=e(7)?1:0;
        const tR=e(12), tD=e(18); let x=170, y=625, a=0;
        if(T>=tR){ x=170+420*lisse01((T-tR)/Math.max(.5,tD-tR-.2)); }
        if(T>=tD){ const u=lisse01((T-tD)/1.4); x=590+340*u; y=625-210*u*u; a=.28*Math.min(1,u*2); }
        c.fillStyle='#495057'; c.fillRect(30,660,1000,34); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([30,24]); c.beginPath(); c.moveTo(40,677); c.lineTo(1020,677); c.stroke(); c.setLineDash([]);
        sqAvion(c,x,y,56,{porte,moteur:mot,a,T});
        return; }
      if(T>=S.sit){ /* Capucine, son avion, sa liste à suivre de haut en bas */
        const e=n=>K('01-situation',n);
        sqCapucine(c,95,745,1.45,T,T>=e(17)?'montre':'bas');
        if(T>=e(10)){ const u=(T-e(10)); sqAvion(c,620+u*14,180,76,{moteur:1,T,a:.05}); }
        if(T>=e(17)){ const z=Math.min(1,zz(T,e(17))); c.save(); c.globalAlpha=z; c.fillStyle=SQ_PAPIER; c.beginPath(); c.roundRect(360,300,560,300,20); c.fill();
            c.strokeStyle='#c0803f'; c.lineWidth=5; c.stroke(); c.restore();
          ecrire(c,'Liste d’instructions',640,345,42,'#a0642c');
          for(let k=0;k<4;k++){ agNumero(c,410,405+k*54,k+1,.75,SQ_ENCRE,SQ_PAPIER); c.fillStyle='#c9b88a'; c.beginPath(); c.roundRect(450,395+k*54,380,20,10); c.fill(); } }
        if(T>=e(20)) flecheCraie(c,880,395,880,575,borne01((T-e(20))/.6),'#e8590c',9,24);
        if(T>=e(23)) ecrire(c,'sans en sauter !',640,648,46*zz(T,e(23)),CRAIE.jaune);
        return; }
    } });
  /* relecture HD 06/12 : la pastille de la carte restait VIDE une image (socle : « Réponse » à r0 + 0,1) → dès r0 */
  film.questions.forEach(q=>{ q.tete[0][0]-=.1; });
  return film;
};
