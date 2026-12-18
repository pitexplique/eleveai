/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 83 : « Les cols de la styliste » (micro angle_comparer_sans_mesure), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-comparer-angles-paysage.json.
   Fatou, styliste (mètre ruban autour du cou), compare des cols en V : chaque col forme un angle. On compare l'ouverture ; si c'est trop juste,
   on recopie le premier angle sur un calque et on le pose sur le deuxième, sommet sur sommet, un côté sur un côté.
   Q1 : le calque du col 1 (30°) sur le col 2 (64°), l'autre côté tombe à l'intérieur → A le col 1 est moins ouvert.
   Q2 : col 3 longs côtés peu ouvert (34°), col 4 côtés courts très ouvert (80°) → B le col 4 (la longueur ne compte pas).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe DA83P.
   ============================================================ */

const radDA83P=d=>d*Math.PI/180, versDA83P=(S,a,L)=>[S[0]+L*Math.cos(radDA83P(a)),S[1]-L*Math.sin(radDA83P(a))];
function etiqDA83P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
function ligneDA83P(c,T,t,s,x,y,taille,coul){ if(T<t) return; c.save(); c.globalAlpha=Math.min(1,(T-t)/.3); c.font=`800 ${taille}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,x,y); c.restore(); }
function arcDA83P(c,S,a1,a2,r,{lueur=0}={}){ const t1=-radDA83P(a1), t2=-radDA83P(a2); let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r*1.45,t1,t1+d,d<0); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,192,120,.7)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.closePath(); c.fill(); c.strokeStyle='#f08c00'; c.lineWidth=6; c.beginPath(); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.stroke(); }
/* UN PULL À COL EN V : S = la pointe du V (le sommet), ouv = l'ouverture (degrés), L = la longueur des côtés du col ; coul = la laine ; w = demi-largeur du pull */
function pullDA83P(c,S,ouv,L,{coul='#e64980',bas=150,w=150,lueurCotes=0,manche=50}={}){ const G=versDA83P(S,90+ouv/2,L), D=versDA83P(S,90-ouv/2,L), yH=Math.min(G[1],D[1]);
  c.save(); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.moveTo(G[0],yH); c.lineTo(S[0]-w,yH+30); c.lineTo(S[0]-w-manche,yH+150); c.lineTo(S[0]-w,yH+170); c.lineTo(S[0]-w+10,S[1]+bas); c.lineTo(S[0]+w-10,S[1]+bas); c.lineTo(S[0]+w,yH+170); c.lineTo(S[0]+w+manche,yH+150); c.lineTo(S[0]+w,yH+30); c.lineTo(D[0],yH); c.lineTo(...S); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=3; for(let y=S[1]+30;y<S[1]+bas;y+=22){ c.beginPath(); c.moveTo(S[0]-w+16,y); c.lineTo(S[0]+w-16,y); c.stroke(); }
  /* le col côtelé, le long des deux côtés de l'angle */
  if(lueurCotes>0){ c.strokeStyle=`rgba(255,212,59,${.8*lueurCotes})`; c.lineWidth=34; c.beginPath(); c.moveTo(...G); c.lineTo(...S); c.lineTo(...D); c.stroke(); }
  c.strokeStyle='#212529'; c.lineWidth=16; c.beginPath(); c.moveTo(...G); c.lineTo(...S); c.lineTo(...D); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.stroke();
  c.restore(); return {G,D}; }
/* LE CALQUE : feuille transparente ; l'angle recopié au crayon, sommet en S, un côté vers a1, l'autre vers a2 ; u = le crayon trace (0 → 2) ; L = longueur */
function calqueDA83P(c,S,a1,a2,L,{u=2,feuille=true,lueur2=0}={}){ c.save(); if(feuille){ const m=(a1+a2)/2, C=versDA83P(S,m,L*.5); c.translate(...C); c.rotate(-radDA83P(m-90)); c.fillStyle='rgba(255,255,255,.55)'; c.strokeStyle='rgba(134,142,150,.9)'; c.lineWidth=3; c.fillRect(-L*.62,-L*.62,L*1.24,L*1.2); c.strokeRect(-L*.62,-L*.62,L*1.24,L*1.2); c.restore(); c.save(); }
  c.lineCap='round'; [[a1,Math.min(1,u)],[a2,Math.max(0,Math.min(1,u-1))]].forEach(([a,v],i)=>{ if(v<=0) return; const P=versDA83P(S,a,L*v);
    if(i===1&&lueur2>0){ c.strokeStyle=`rgba(255,212,59,${.85*lueur2})`; c.lineWidth=22; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); }
    c.strokeStyle='#1864ab'; c.lineWidth=6; c.setLineDash([]); c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); });
  c.fillStyle='#1864ab'; c.beginPath(); c.arc(...S,7,0,7); c.fill(); c.restore(); }
/* Le crayon (pointe en P) */
function crayonDA83P(c,P,a=-60){ c.save(); c.translate(...P); c.rotate(radDA83P(a)); c.fillStyle='#fab005'; c.fillRect(14,-8,120,16); c.fillStyle='#f3d9a4'; c.beginPath(); c.moveTo(0,0); c.lineTo(16,-8); c.lineTo(16,8); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(0,0); c.lineTo(5,-2.5); c.lineTo(5,2.5); c.closePath(); c.fill(); c.fillStyle='#ffa8a8'; c.fillRect(134,-8,16,16); c.restore(); }
/* FATOU, la styliste : robe colorée, cheveux noués, mètre ruban jaune autour du cou ; mains = les points des mains */
function fatouDA83P(c,x,yBas,s,{mains=[[-74,-250],[74,-250]]}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const PEAU='#8d5524', HAUT='#7048e8';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-150,34,140,10); c.roundRect(6,-150,34,140,10); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-22,48,22,9); c.roundRect(2,-22,48,22,9); c.fill();
  c.fillStyle=HAUT; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-60,-385); c.lineTo(60,-385); c.lineTo(88,-140); c.lineTo(-88,-140); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffd43b'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(-50+k*20,-200+(k%2)*24,8,0,7); c.fill(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=29; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=HAUT; c.lineWidth=24; c.stroke();
    c.fillStyle=PEAU; c.beginPath(); c.arc(mx,my,16,0,7); c.fill(); });
  c.fillStyle=PEAU; c.fillRect(-13,-412,26,32); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-456,45,Math.PI*1.0,Math.PI*2.0); c.fill(); c.beginPath(); c.arc(0,-508,26,0,7); c.fill(); c.fillStyle='#e8590c'; c.fillRect(-26,-492,52,10);
  /* le mètre ruban autour du cou, qui pend des deux côtés */
  c.strokeStyle='#fcc419'; c.lineWidth=12; c.beginPath(); c.moveTo(-40,-260); c.lineTo(-30,-380); c.quadraticCurveTo(0,-400,30,-380); c.lineTo(46,-240); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=2; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-36+k*.6,-270-k*18); c.lineTo(-30+k*.6,-270-k*18); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* L'atelier de mode : mur, une grande table à dessin, un mannequin de couture */
function atelierDA83P(c){ c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#c08552'; c.fillRect(-120,600,1300,120);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.fillRect(350,60,770,470); c.strokeRect(350,60,770,470); }   /* vignette à 40 px du cadre droit */

FILMS['comparer-angles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.51,'01-ouverture':6.72,'02-calque':6.995,'03-superposer':9.225,'04-question':20.865,'04b-reponse':15.51,'05-question':21.915,'05b-reponse':13.22,'06-appris':9.14,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ouverture':1.2,'02-calque':1.2,'03-superposer':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-angles'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:42px!important;line-height:1.1;} #carte .choix{font-size:46px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-ouverture'), m2=M('02-calque'), m3=M('03-superposer'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Fatou')-.08;
  const O1=30, O2=64, O3=34, O4=80, LC=230;   /* les ouvertures des cols (degrés) ; tous loin l'un de l'autre */
  const S1=[220,480], S2=[660,480];          /* 01-03 : les pointes des cols 1 et 2 */

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA83P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDA83P(c,T,mA("l'ouverture"),"je regarde l'ouverture",-70,110,58,CRAIE.jaune);
      ligneDA83P(c,T,mA('superpose'),'le calque : sommet sur sommet',-70,250,58,CRAIE.blanc);
      ligneDA83P(c,T,mA('longueur'),'la longueur des côtés ne compte pas',-70,390,56,CRAIE.ok);
      if(T>=mA('longueur')){ for(const [S,L] of [[[380,650],200],[[760,650],90]]){ const s=[[90+O1/2],[90-O1/2]]; arcDA83P(c,S,90+O1/2,90-O1/2,60); c.strokeStyle=CRAIE.blanc; c.lineWidth=8; c.lineCap='round'; for(const [a] of s){ c.beginPath(); c.moveTo(...S); c.lineTo(...versDA83P(S,a,L)); c.stroke(); } }
        ecrire(c,'=',570,560,80,CRAIE.ok); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T,et); tab.maj(); return; }
    if(T>=q1){ question1(c,T,et); tab.maj(); return; }
    if(T>=l1){ /* 01 à 03 : deux cols ; le calque recopie le col 1, puis se pose sur le col 2 */
      atelierDA83P(c); c.fillStyle='#f8f9fa'; c.fillRect(-120,0,1300,600);
      pullDA83P(c,S1,O1,LC,{coul:'#e64980',bas:128}); arcDA83P(c,S1,90+O1/2,90-O1/2,100);
      pullDA83P(c,S2,O2,LC,{coul:'#4c6ef5',bas:128,lueurCotes:T>=m3('côté')&&T<m3('Et')?1:0}); arcDA83P(c,S2,90+O2/2,90-O2/2,100);
      et(l1+.2,'col 1',S1[0],660,46,'#a61e4d'); et(l1+.2,'col 2',S2[0],660,46,'#364fc7');
      if(T<l2){ et(m1('ouvert'),['le plus ouvert :','le plus grand angle'],920,150,40,VERT,{lueur:1,maxW:360});   /* halo loin du cadre droit, même en grossissant */ tab.maj(); return; }
      if(T<l3){ const u=2*entreE(T,m2('recopie'),m2('angle',1)+.6); calqueDA83P(c,S1,90+O1/2,90-O1/2,LC*.95,{u});
        if(T>=m2('recopie')){ const P=u<1?versDA83P(S1,90+O1/2,LC*.95*u):versDA83P(S1,90-O1/2,LC*.95*(u-1)); crayonDA83P(c,P); }
        et(m2('calque'),'un papier calque',930,150,42,BLEU,{maxW:360}); tab.maj(); return; }
      /* 03 : le calque glisse sur le col 2, sommet sur sommet, un côté (le gauche) sur un côté */
      const g=douxE(entreE(T,m3('pose'),m3('angle')+.4)), rot=douxE(entreE(T,m3('côté')-.2,m3('côté',2)+.3)), Sx=[S1[0]+(S2[0]-S1[0])*g,S1[1]], a1=90+O1/2+((90+O2/2)-(90+O1/2))*rot;
      calqueDA83P(c,Sx,a1,a1-O1,LC*.95,{lueur2:T>=m3('tombe')?1:0});
      if(T>=m3('sommet')&&T<m3('un')+.5){ c.fillStyle='rgba(255,212,59,.6)'; c.beginPath(); c.arc(...S2,30,0,7); c.fill(); }
      et(m3('sommet'),['sommet','sur sommet'],1000,110,36,BLEU,{maxW:240}); et(m3('côté',2),['un côté','sur un côté'],1000,240,36,BLEU,{maxW:240});
      et(m3('tombe'),["et l'autre",`côté${NBSP}?`],1008,365,34,ROSE,{lueur:1,maxW:240});   /* au-dessus de la manche du col 2 */
      tab.maj(); return; }
    /* l'accroche : l'atelier, Fatou dessine des pulls à col en V */
    atelierDA83P(c); fatouDA83P(c,110,640,.95,{mains:[[90,-300],[-70,-250]]});
    const vus=[[515,340,40,'#e64980'],[760,340,64,'#4c6ef5'],[1000,340,28,'#2b8a3e']];   /* trois pulls séparés, loin du bord */
    vus.forEach(([x,y,o,col],k)=>{ if(T>=m0('dessine')+k*.4){ pullDA83P(c,[x,y],o,115,{coul:col,w:62,bas:130,manche:30}); if(T>=m0('angle')) arcDA83P(c,[x,y],90+o/2,90-o/2,64); } });
    et(m0('Fatou'),'Fatou',110,72,52,BLEU);   /* loin du haut, au-dessus de sa tête */ et(m0('styliste'),'styliste',330,585,44,ORANGE);
    et(m0('V'),'des cols en V',800,596,52,ROSE); et(m0('angle'),'chaque col : un angle',800,130,46,VERT,{lueur:1});
    tab.maj();
  }
  /* Q1 : le calque du col 1 posé sur le col 2 ; l'autre côté tombe à l'intérieur → A moins ouvert */
  const SQ=[160,550];   /* plus bas et plus à gauche : les 4 cartes de la réponse tiennent au-dessus du calque */
  function question1(c,T,et){ const enR=T>=r1; atelierDA83P(c); c.fillStyle='#f8f9fa'; c.fillRect(-120,0,1300,600);
    pullDA83P(c,SQ,O2,LC,{coul:'#4c6ef5',w:150,bas:60});
    if(enR&&T>=p1('place')){ c.fillStyle='rgba(255,146,43,.65)'; c.beginPath(); c.moveTo(...SQ); c.arc(...SQ,LC-20,-radDA83P(90+O2/2-O1),-radDA83P(90-O2/2),false); c.closePath(); c.fill(); }
    calqueDA83P(c,SQ,90+O2/2,90+O2/2-O1,LC-20,{lueur2:!enR&&T>=n1("L'autre")&&T<n1('Que')?1:0});
    et(q1+.3,'col 2',SQ[0],662,40,'#364fc7'); if(!enR) et(n1('calque'),'le calque du col 1',220,60,40,BLEU);
    if(!enR){ et(n1("l'intérieur"),"à l'intérieur",400,662,34,ROSE); return; }
    et(p1('place'),['il reste','de la place'],76,78,36,ORANGE);   /* 2 colonnes de cartes, loin du cadre et du calque */
    et(p1('ouvert'),['col 1','moins ouvert'],80,198,36,VERT,{lueur:1});
    et(p1("l'extérieur"),['✗ B :',"à l'extérieur"],386,70,32,ROUGE);
    et(p1('dessus'),['✗ C :','juste dessus'],386,182,32,ROUGE);
  }
  /* Q2 : col 3 (longs côtés, peu ouvert), col 4 (côtés courts, très ouvert) → B le col 4 */
  const S3=[92,500], S4=[365,500];   /* mère 12 : col 4 décalé, pulls plus étroits : la manche orange ne mord plus sur le pull vert */   /* pulls remontés : les étiquettes « col 3 », « col 4 » ne les touchent plus */   /* manche du col 3 décollée du cadre gauche */
  function question2(c,T,et){ const enR=T>=r2; atelierDA83P(c); c.fillStyle='#f8f9fa'; c.fillRect(-120,0,1300,600);
    pullDA83P(c,S3,O3,380,{coul:'#2b8a3e',w:110,bas:110}); arcDA83P(c,S3,90+O3/2,90-O3/2,80);
    const allonge=enR?entreE(T,p2('allonger')-.2,p2('quatre')+.6):0, L4=110+90*allonge;   /* s'arrête loin du bras du col 3 et de la carte */
    pullDA83P(c,S4,O4,110,{coul:'#e8590c',w:100,bas:110,manche:30}); arcDA83P(c,S4,90+O4/2,90-O4/2,60,{lueur:enR&&T>=p2('compte')&&T<p2('Je')+.4?1:0});
    if(allonge>0){ c.setLineDash([14,10]); c.strokeStyle='#e8590c'; c.lineWidth=8; c.lineCap='round'; for(const a of [90+O4/2,90-O4/2]){ c.beginPath(); c.moveTo(...versDA83P(S4,a,110)); c.lineTo(...versDA83P(S4,a,L4)); c.stroke(); } c.setLineDash([]); }
    et(q2+.3,'col 3',S3[0],662,40,'#2b8a3e'); et(q2+.3,'col 4',S4[0],662,40,'#d9480f');
    if(!enR){ et(n2('longs'),'longs côtés',54,75,36,'#495057'); et(n2('courts'),'côtés courts',356,75,36,'#495057'); return; }   /* écartées l'une de l'autre */
    if(T>=p2('change')) calqueDA83P(c,S4,90+O4/2,90+O4/2-O3,180,{feuille:false});   /* calque raccourci : son bout gauche loin du pull du col 3 */
    et(p2('change'),["l'angle ne","change pas"],395,180,32,VERT,{lueur:1});   /* plus étroite, à droite : halo loin de l'épaule du col 3, de « ✗ A » et du cadre */
    et(p2('longueur'),'✗ A : la longueur',100,75,34,ROUGE);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Fatou'); const phr1=[qa('Fatou pose le calque'),phraseE('du col 1 sur le col 2.',[n1('du'),n1('col'),n1('un'),n1('sur'),n1('le',2),n1('col',2),n1('deux')]),qa.jusque("L'autre")("L'autre côté tombe"),qa("à l'intérieur"),phraseE('du col 2.',[n1('du',2),n1('col',3),n1('deux',2)]),qa.jusque('Que')(`Que peut-elle dire${NBSP}?`)];
  qb.jusque('Le'); const phr2=[phraseE('Le col 3 a de longs côtés,',[n2('Le'),n2('col'),n2('trois'),n2('a'),n2('de'),n2('longs'),n2('côtés')]),qb.jusque('mais')('mais il est peu ouvert.'),phraseE(`Le col 4 a des côtés${NBSP}courts,`,[n2('Le',2),n2('col',2),n2('quatre'),n2('a',2),n2('des'),n2('côtés',2),n2('courts')]),qb.jusque('mais')('mais il est très ouvert.'),qb.jusque('Quel')(`Quel est le plus grand${NBSP}angle${NBSP}?`)];
  const ra=dit('04b-reponse'); const rep1=[phraseE('Le col 1 tient dans le col 2,',[p1('Le'),p1('col'),p1('un'),p1('tient'),p1('dans'),p1('le',2),p1('col',2),p1('deux')]),ra.jusque('et')('et il reste de la place :'),ra('il est moins ouvert.')];
  const rb=dit('05b-reponse'); rb.jusque('Seule'); const rep2=[rb("Seule l'ouverture compte.")];
  const questions=[
    question('04-question','04b-reponse','A',phr1,['le col 1 est<br>moins ouvert','le col 1 est<br>plus ouvert','ils sont égaux'],rep1),
    question('05-question','05b-reponse','B',phr2,['le col 3','le col 4','les deux angles<br>sont égaux'],rep2)
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ouverture')-.3,`Quel angle<br>est le plus<br>grand${NBSP}?`);
  return { clips,FIN,titre:'Les cols de la styliste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
