/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — PAYSAGE 80 : « Les pas de la danseuse » (micro angle_reconnaitre), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-angle-paysage.json.
   Inaya, danseuse (chignon, justaucorps), lève une jambe tendue devant le miroir : ses deux jambes = deux demi-droites de même origine (la hanche).
   Sommet, côtés, l'angle = l'ouverture. Q1 : où est le sommet ? A hanche, B bout du pied, C genou → A. Q2 : qu'est-ce qui grandit ? A la longueur
   des jambes, B le sommet, C l'angle → C. Questions et réponses à x < 512. Ceinture blanche. Suffixe DA80P.
   ============================================================ */

const radDA80P=d=>d*Math.PI/180, versDA80P=(S,a,L)=>[S[0]+L*Math.cos(radDA80P(a)),S[1]-L*Math.sin(radDA80P(a))];
function etiqDA80P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne du résumé, à gauche, qui paraît à t */
function ligneDA80P(c,T,t,s,x,y,taille,coul){ if(T<t) return; c.save(); c.globalAlpha=Math.min(1,(T-t)/.3); c.font=`800 ${taille}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='left'; c.textBaseline='middle'; c.fillText(s,x,y); c.restore(); }
/* Le studio de danse : mur clair, grand miroir, barre, parquet ; lueurMiroir = le miroir brille */
function studioDA80P(c,{lueurMiroir=0}={}){ c.fillStyle='#f3e5f5'; c.fillRect(-120,0,1300,720);
  c.fillStyle='#ced4da'; c.fillRect(250,40,860,500); c.fillStyle=lueurMiroir>0?'#d0ebff':'#e7f5ff'; c.fillRect(264,54,832,472);
  c.fillStyle='rgba(255,255,255,.65)'; for(const x of [360,420,820]){ c.beginPath(); c.moveTo(x,54); c.lineTo(x+70,54); c.lineTo(x-80,526); c.lineTo(x-150,526); c.closePath(); c.fill(); }
  if(lueurMiroir>0){ c.strokeStyle=`rgba(255,212,59,${.8*lueurMiroir})`; c.lineWidth=16; c.strokeRect(250,40,860,500); }
  c.fillStyle='#c08552'; c.fillRect(-120,560,1300,160); c.strokeStyle='#a0693a'; c.lineWidth=3; for(let x=-110;x<1180;x+=110){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-40,720); c.stroke(); }
  c.fillStyle='#a0693a'; c.fillRect(-120,552,1300,12); }
function barreDA80P(c,y,x0,x1){ c.fillStyle='#868e96'; for(const x of [x0+30,x1-30]) c.fillRect(x-6,y,12,560-y); c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); }
/* INAYA, la danseuse : H = la hanche (le point de départ des DEUX jambes), s = l'échelle ; jambe = l'écart (degrés) entre la jambe d'appui (verticale)
   et la jambe levée (vers la droite) ; Lj = longueur d'une jambe ; main = le point de la barre tenu ; pale = estompée.
   Renvoie {H, pied, genou, pied2, genou2} (pied et genou de la jambe LEVÉE ; pied2 et genou2 de la jambe d'appui). */
function inayaDA80P(c,H,s,{jambe=60,Lj=290,main=null,pale=0,brasHaut=false}={}){ const a2=-90+jambe, L=Lj*s, pied=versDA80P(H,a2,L), genou=versDA80P(H,a2,L/2), pied2=versDA80P(H,-90,L), genou2=versDA80P(H,-90,L/2);
  c.save(); c.globalAlpha=1-pale*.65; c.lineCap='round'; c.lineJoin='round'; const PEAU='#8d5524', ROSE='#e64980', COLLANT='#fcc2d7';
  /* les deux jambes tendues (collant rose), chaussons */
  for(const [P,G,a] of [[pied2,genou2,-90],[pied,genou,a2]]){ c.strokeStyle=COLLANT; c.lineWidth=34*s; c.beginPath(); c.moveTo(...H); c.lineTo(...P); c.stroke();
    c.strokeStyle='rgba(166,30,77,.35)'; c.lineWidth=4*s; const n=[Math.cos(radDA80P(a+90))*10*s,-Math.sin(radDA80P(a+90))*10*s]; c.beginPath(); c.moveTo(G[0]-n[0],G[1]-n[1]); c.lineTo(G[0]+n[0],G[1]+n[1]); c.stroke();
    const Q=versDA80P(P,a,22*s); c.strokeStyle='#f783ac'; c.lineWidth=26*s; c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.stroke(); }
  /* le tutu court, le justaucorps, les bras, la tête et le chignon */
  c.fillStyle='#f8f0fc'; c.strokeStyle='#e599f7'; c.lineWidth=3; c.beginPath(); c.ellipse(H[0],H[1]-8*s,78*s,20*s,0,0,7); c.fill(); c.stroke();
  c.fillStyle=ROSE; c.beginPath(); c.roundRect(H[0]-34*s,H[1]-190*s,68*s,186*s,26*s); c.fill();
  const E=[H[0]-26*s,H[1]-170*s], E2=[H[0]+26*s,H[1]-170*s], M=main||[H[0]-150*s,H[1]-60*s], M2=brasHaut?[H[0]+22*s,H[1]-300*s]:[H[0]+120*s,H[1]-270*s];
  c.strokeStyle=PEAU; c.lineWidth=18*s; c.beginPath(); c.moveTo(...E); c.quadraticCurveTo((E[0]+M[0])/2,(E[1]+M[1])/2-20*s,...M); c.stroke();
  c.beginPath(); c.moveTo(...E2); if(brasHaut) c.quadraticCurveTo(E2[0]+36*s,E2[1]-90*s,...M2); else c.quadraticCurveTo(E2[0]+70*s,E2[1]-40*s,...M2); c.stroke();
  c.fillStyle=PEAU; c.fillRect(H[0]-10*s,H[1]-214*s,20*s,30*s); c.beginPath(); c.arc(H[0],H[1]-240*s,36*s,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(H[0],H[1]-246*s,38*s,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(H[0]-6*s,H[1]-286*s,22*s,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(H[0]-12*s,H[1]-238*s,4*s,0,7); c.arc(H[0]+12*s,H[1]-238*s,4*s,0,7); c.fill();
  c.strokeStyle='#5c1f0e'; c.lineWidth=3*s; c.beginPath(); c.arc(H[0],H[1]-226*s,10*s,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); return {H,pied,genou,pied2,genou2}; }
/* Un ANGLE : deux demi-droites qui partent de S vers a1 et a2 (longues de L, sans marque au bout : elles continuent), un point au sommet ; lueur = les côtés brillent */
function angleDA80P(c,S,a1,a2,{L=400,coul='#212529',lw=9,u=1,lueur=0,point=true}={}){ if(!(u>0)) return; for(const a of [a1,a2]){ const P=versDA80P(S,a,L*Math.min(1,u));
    if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.8*Math.min(1,lueur)})`; c.lineWidth=lw+18; c.lineCap='round'; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(...S); c.lineTo(...P); c.stroke(); }
  if(point){ c.fillStyle=coul; c.beginPath(); c.arc(...S,lw*1.1,0,7); c.fill(); } }
/* L'ARC qui marque l'ouverture, de a1 à a2 (rayon r) */
function arcDA80P(c,S,a1,a2,r,{lueur=0}={}){ const t1=-radDA80P(a1), t2=-radDA80P(a2); let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r*1.5,t1,t1+d,d<0); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,192,120,.6)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.closePath(); c.fill(); c.strokeStyle='#f08c00'; c.lineWidth=7; c.beginPath(); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.stroke(); }
/* Le point du sommet qui clignote */
function sommetDA80P(c,S,T,t,r=14){ if(T<t) return; const cl=T<t+1.5?.5+.5*Math.sin((T-t)*10):1; c.fillStyle=`rgba(255,212,59,${.6*cl})`; c.beginPath(); c.arc(...S,r*2.6,0,7); c.fill();
  c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(...S,r,0,7); c.fill(); c.stroke(); }

FILMS['angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.595,'01-angle':7.235,'02-mots':6.65,'03-ouverture':6.42,'04-question':15.26,'04b-reponse':11.645,'05-question':15.865,'05b-reponse':11.3,'06-appris':7.47,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-angle':1.2,'02-mots':1.2,'03-ouverture':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['angle'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .q{font-size:46px!important;line-height:1.1;} #carte .choix{font-size:46px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-angle'), m2=M('02-mots'), m3=M('03-ouverture'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Inaya')-.08;
  const H0=[620,350], BARRE=380, SH=1.02;    /* la hanche d'Inaya dans le studio */

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA80P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris (l'ardoise) */
      ligneDA80P(c,T,mA('sommet'),'le sommet : le point de départ',-70,110,58,CRAIE.jaune);
      ligneDA80P(c,T,mA('côtés'),'les côtés : deux demi-droites',-70,250,58,CRAIE.blanc);
      ligneDA80P(c,T,mA("l'ouverture"),"l'angle : l'ouverture",-70,390,58,CRAIE.ok);
      if(T>=mA('sommet')){ const S=[760,620]; if(T>=mA("l'ouverture")) arcDA80P(c,S,0,55,110); angleDA80P(c,S,0,55,{L:355,coul:CRAIE.blanc,u:T>=mA('côtés')?1:.12}); sommetDA80P(c,S,T,mA('sommet'),12); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T,et); tab.maj(); return; }
    if(T>=q1){ question1(c,T,et); tab.maj(); return; }
    if(T>=l3){ /* 03 : la jambe monte, les côtés s'écartent, l'arc s'ouvre */
      studioDA80P(c); barreDA80P(c,BARRE,-110,440);
      const j=55+50*douxE(entreE(T,m3('monte')-.2,m3("s'écartent")+.6)), d=inayaDA80P(c,H0,SH,{jambe:j,main:[H0[0]-150,BARRE]});
      arcDA80P(c,H0,-90,-90+j,95,{lueur:T>=m3('ouverture')?1:0}); angleDA80P(c,H0,-90,-90+j,{L:340,u:1,lw:7,coul:'#1864ab'});
      et(m3("s'écartent"),"les côtés s'écartent",200,120,50,BLEU);
      et(m3('ouverture'),"l'angle : l'ouverture",310,625,48,ORANGE,{lueur:1});
      tab.maj(); return; }
    if(T>=l1){ /* 01 et 02 : les deux jambes deviennent deux demi-droites de même origine ; sommet, côtés */
      studioDA80P(c); barreDA80P(c,BARRE,-110,440); const j=70; inayaDA80P(c,H0,SH,{jambe:j,main:[H0[0]-150,BARRE],pale:1});
      const en2=T>=l2, td=m1('demi-droites');
      if(T>=m1('arc')||en2) arcDA80P(c,H0,-90,-90+j,95);
      angleDA80P(c,H0,-90,-90+j,{L:325,lw:11,coul:'#1864ab',u:en2?1:entreE(T,td-.3,td+.7),point:en2||T>=m1('point'),lueur:en2&&T>=m2('côtés')?1:0});
      if(en2) sommetDA80P(c,H0,T,m2('sommet'));
      if(!en2){ et(td,'deux demi-droites',215,110,52,BLEU); et(m1('point'),'du même point',215,230,52,BLEU); et(m1('arc'),'un angle',900,622,60,ORANGE,{lueur:1}); }
      else { et(m2('sommet'),'le sommet',250,170,56,VERT,{lueur:1}); et(m2('côtés'),'les côtés',440,625,56,ORANGE); }
      tab.maj(); return; }
    /* l'accroche : le studio, Inaya lève une jambe tendue */
    studioDA80P(c,{lueurMiroir:T>=m0('miroir')&&T<m0('elle')+.4?1:0}); barreDA80P(c,BARRE,-110,440);
    const j=8+62*douxE(entreE(T,m0('lève')-.1,m0('tendue')+.6)); inayaDA80P(c,H0,SH,{jambe:j,main:[H0[0]-150,BARRE]});
    if(T>=m0('angle')) arcDA80P(c,H0,-90,-90+j,95);
    et(m0('Inaya'),'Inaya',100,90,60,BLEU); et(m0('danseuse'),'danseuse',100,200,52,ROSE);
    et(m0('miroir'),'le miroir',930,110,52,'#1864ab'); et(m0('angle'),'un angle !',920,625,56,ORANGE,{lueur:1});
    tab.maj();
  }
  /* Q1 : Inaya, une jambe levée, l'arc entre les deux jambes ; le sommet ? → A la hanche */
  const HQ=[150,340], JQ=72;
  function question1(c,T,et){ const enR=T>=r1; studioDA80P(c); barreDA80P(c,370,-110,60);
    const d=inayaDA80P(c,HQ,1,{jambe:JQ,main:[-20,370],brasHaut:true}); arcDA80P(c,HQ,-90,-90+JQ,80);
    if(!enR){ et(n1('sommet'),`le sommet${NBSP}?`,340,638,40,ROSE,{lueur:1}); return; }
    const th=p1('hanche');
    if(T>=p1('jambes')) angleDA80P(c,HQ,-90,-90+JQ,{L:305,lw:6,coul:'#1864ab',point:false,lueur:T>=p1('partent')&&T<p1('sommet')+1?1:0});
    sommetDA80P(c,HQ,T,th);
    et(p1('sommet'),['le sommet :','le point','de départ'],372,200,46,VERT,{lueur:1,maxW:270});
    if(T>=p1('pied')) marqueFA(c,d.pied[0]+18,d.pied[1]-62,false,{s:44});
    if(T>=p1('genou')) marqueFA(c,d.genou[0]+48,d.genou[1]-40,false,{s:44});
    et(p1('côté'),'sur un côté',350,640,46,ROUGE);
  }
  /* Q2 : deux images, jambe un peu levée puis très levée ; qu'est-ce qui grandit ? → C l'angle */
  function question2(c,T,et){ const enR=T>=r2; studioDA80P(c);
    if(!enR){ for(const [x,j,k] of [[40,30,'1'],[265,95,'2']]){ const H=[x,330]; inayaDA80P(c,H,.72,{jambe:j}); arcDA80P(c,H,-90,-90+j,58); et(q2+.3,k,x,60,48,'#495057'); }
      c.fillStyle='#495057'; c.beginPath(); c.moveTo(170,420); c.lineTo(215,445); c.lineTo(170,470); c.closePath(); c.fill();
      et(n2('grand'),`plus grand${NBSP}?`,250,635,52,ROSE,{lueur:1}); return; }
    const H=[100,350], j=30+65*douxE(entreE(T,p2("s'écartent")-.3,p2("s'écartent")+.8)), d=inayaDA80P(c,H,.85,{jambe:j});
    arcDA80P(c,H,-90,-90+j,85,{lueur:T>=p2('grandit')&&T<p2('Ses')?1:0});
    et(p2('grandit'),"l'angle grandit",320,62,40,ORANGE);
    if(T>=p2('jambes')){ /* même longueur : deux traits égaux à côté des jambes */
      c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round'; for(const [P,a] of [[d.pied2,-90],[d.pied,-90+j]]){ const n=versDA80P([0,0],a+90,40), Pa=[H[0]+n[0]+(P[0]-H[0])*.45,H[1]+n[1]+(P[1]-H[1])*.45], Pb=[P[0]+n[0],P[1]+n[1]];
        c.beginPath(); c.moveTo(...Pa); c.lineTo(...Pb); c.stroke(); for(const Q of [Pa,Pb]){ const m=versDA80P([0,0],a+90,14); c.beginPath(); c.moveTo(Q[0]-m[0],Q[1]-m[1]); c.lineTo(Q[0]+m[0],Q[1]+m[1]); c.stroke(); } }
      et(p2('jambes'),'même longueur',345,660,40,VERT); }
    sommetDA80P(c,H,T,p2('sommet'),12);
    et(p2('point',2),['un point ne','grandit pas !'],355,185,34,BLEU,{maxW:300});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Ses'); const phr1=[qa('Ses deux jambes'),qa('tendues forment'),qa('un angle.'),qa('Où est le sommet'),qa(`de cet angle${NBSP}?`)];
  qb.jusque('Inaya'); const phr2=[qb('Inaya écarte encore'),qb('plus les jambes.'),qb("Qu'est-ce qui devient"),qb(`plus grand${NBSP}?`)];
  const ra=dit('04b-reponse'); ra.jusque('Les'); const rep1=[ra('Les deux jambes'),ra('partent de la hanche.')];
  const rb=dit('05b-reponse'); rb.jusque('Les'); const rep2=[rb("Les côtés s'écartent,"),rb("donc l'angle grandit.")];
  const questions=[
    question('04-question','04b-reponse','A',phr1,['à la hanche','au bout du pied','au genou'],rep1),
    question('05-question','05b-reponse','C',phr2,['la longueur<br>de ses jambes','le sommet',"l'angle"],rep2)
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-angle')-.3,`Un angle,<br>c'est quoi${NBSP}?`);
  return { clips,FIN,titre:'Les pas de la danseuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
