/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 15 : « Les panneaux de l'installatrice » (micro ce2_tables_6_7_8_9), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-tables-6-9-paysage.json.
   Nora installe des panneaux solaires, attachée par un harnais : 7 rangées de 8. « 7 × 8 = ? », le résultat qu'on oublie ; le truc 5, 6, 7, 8 : 56 = 7 × 8.
   9 × 6 : 10 × 6 = 60, j'enlève un 6 : 60 − 6 = 54.
   Q1 : 6 rangées de 7, combien ? A 42, B 13, C 48 → A (6 × 7 = 42, le toit tourne : 7 × 6 = 42 ; 13 = 6 + 7 barré).
   Q2 : 8 rangées de 9 ? A 80, B 72, C 81 → B (8 × 10 = 80, une colonne s'efface : 80 − 8 = 72 ; 80 : sans − 8).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md15P).
   ============================================================ */

/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleMd15PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* Un panneau solaire : (x, y) coin haut gauche, w, h ; a = opacité ; fantome = en pointillés */
function panneauMd15PE(c,x,y,w,h,{a=1,fantome=false}={}){ c.save(); c.globalAlpha=a;
  if(fantome){ c.strokeStyle='#74c0fc'; c.lineWidth=3; c.setLineDash([8,6]); c.strokeRect(x+2,y+2,w-4,h-4); c.setLineDash([]); c.restore(); return; }
  c.fillStyle='#ced4da'; c.fillRect(x+1,y+1,w-2,h-2); c.fillStyle='#1c3f7a'; c.fillRect(x+4,y+4,w-8,h-8);
  c.strokeStyle='rgba(116,192,252,.55)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+w/2,y+4); c.lineTo(x+w/2,y+h-4); c.moveTo(x+4,y+h/2); c.lineTo(x+w-4,y+h/2); c.stroke();
  c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(x+4,y+4); c.lineTo(x+w*.45,y+4); c.lineTo(x+4,y+h*.6); c.closePath(); c.fill(); c.restore(); }
/* Une grille de panneaux : (x0, y0) coin haut gauche, cols × rows, cw × ch ; opts(i, j) → options du panneau (colonne i, rangée j) */
function grilleMd15PE(c,x0,y0,cols,rows,cw,ch,opts=()=>({})){ for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){ const o=opts(i,j); if(o===null) continue; panneauMd15PE(c,x0+i*cw,y0+j*ch,cw,ch,o); } }
/* NORA, l'installatrice : casque, gilet orange, harnais (sangles croisées) ; la corde monte vers la gauche ; bras levé (0 → 1) */
function noraMd15PE(c,x,yBas,s=1,{bras=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-330); c.quadraticCurveTo(-200,-480,-340,-560); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-210,36,210,8); c.roundRect(4,-210,36,210,8); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.roundRect(-54,-430,108,240,26); c.fill();
  c.fillStyle='#f8f9fa'; c.fillRect(-54,-330,108,14); c.fillRect(-54,-260,108,14);
  c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.moveTo(-40,-425); c.lineTo(40,-215); c.moveTo(40,-425); c.lineTo(-40,-215); c.moveTo(-50,-215); c.lineTo(50,-215); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(0,-330,10,0,7); c.fill();
  const by=-300-bras*90; c.strokeStyle='#fd7e14'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-100,by); c.moveTo(40,-400); c.lineTo(62,-300); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-102,by-6,15,0,7); c.arc(64,-292,14,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.arc(0,-506,48,Math.PI,2*Math.PI); c.fill(); c.fillRect(-56,-510,112,12);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-488,6,0,7); c.arc(15,-488,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-472,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le ciel et le toit en pente (tuiles) */
function toitMd15PE(c,T=0){ c.fillStyle='#a5d8ff'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(980,60,60,0,7); c.fill();
  c.fillStyle='#a94438'; c.beginPath(); c.moveTo(-120,200); c.lineTo(640,170); c.lineTo(700,700); c.lineTo(-120,760); c.closePath(); c.fill();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let k=0;k<12;k++){ const y=210+k*48; c.beginPath(); c.moveTo(-120,y+30); c.lineTo(650+k*4.5,y); c.stroke(); }
  c.fillStyle='#e9ecef'; c.fillRect(700,520,500,240); c.fillStyle='#ced4da'; c.fillRect(700,520,500,20); }
/* Un trait rouge qui barre un calcul sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreMd15PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['tables-6-9']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.68,'01-oubli':4.25,'02-truc':7.395,'03-voisin':8.11,'04-question':15.76,'04b-reponse':10.775,
    '05-question':15.465,'05b-reponse':10.205,'06-appris':8.98,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-oubli':1.2,'02-truc':1.2,'03-voisin':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ou,tr,vo,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tNora0=m0('Nora'), tPanneaux0=m0('panneaux'), tHarnais0=m0('harnais'), tSur0=m0('Sur',2), tSept0=m0('sept'), tHuit0=m0('huit');
  const m1=(w,k=1)=>mot('01-oubli',w,k), tSept1=m1('Sept'), tFois1=m1('fois'), tHuit1=m1('huit'), tOublie1=m1('oublie');
  const m2=(w,k=1)=>mot('02-truc',w,k), tN4=[m2('cinq'),m2('six'),m2('sept'),m2('huit')], t56=m2('Cinquante-six'), tEgale2=m2('égale'), tSept2=m2('sept',2), tFois2=m2('fois'), tHuit2=m2('huit',2);
  const m3=(w,k=1)=>mot('03-voisin',w,k), tNeuf3=m3('neuf'), tFois3=m3('fois'), tSix3=m3('six'), tDix3=m3('dix'), tFois3b=m3('fois',2), tSix3b=m3('six',2), t60=m3('soixante'), tEnleve3=m3("j'enlève"), tSix3c=m3('six',3), t54=m3('cinquante-quatre');
  const mq1=(w,k=1)=>mot('04-question',w,k), tSixQ=mq1('six'), tSeptQ=mq1('sept'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tSixR=mr1('Six'), tFoisR=mr1('fois'), tSeptR=mr1('sept'), t42R=mr1('quarante-deux'), tEtR=mr1('Et'), tSeptR2=mr1('sept',2), tFoisR2=mr1('fois',2), tSixR2=mr1('six',2), tPareil=mr1('pareil'),
    t13=mr1('Treize'), tSixR3=mr1('six',3), tPlusR=mr1('plus'), tSeptR3=mr1('sept',3);
  const mq2=(w,k=1)=>mot('05-question',w,k), tHuitQ=mq2('huit'), tNeufQ=mq2('neuf'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), tHuitR=mr2('Huit'), tFoisR3=mr2('fois'), tDixR=mr2('dix'), t80=mr2('quatre-vingts'), tEnleveR=mr2("j'enlève"), tHuitR2=mr2('huit',2), t72=mr2('soixante-douze'), t80b=mr2('Quatre-vingts',2), tSansR=mr2('sans');
  const mA=(w,k=1)=>mot('06-appris',w,k), tOrdreA=mA("L'ordre"), tRienA=mA('rien'), t56A=mA('Cinquante-six'), tNeufA=mA('neuf');
  const finTitre=tNora0-.08;
  const BL='#74c0fc';

  /* 01 : 7 × 8 = ?, le résultat qu'on oublie */
  function oubli(c,T){ grilleMd15PE(c,20,170,8,7,62,54);
    formuleMd15PE(c,T,800,330,['7','×','8','=','?'],[tSept1,tFois1,tHuit1,tHuit1+.3,tHuit1+.3],112,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    if(T>=tOublie1) etiquetteME(c,`on l'oublie${NBSP}!`,800,520,56,{z:zoom(T,tOublie1,.45),coul:'#c2255c'}); }
  /* 02 : 5, 6, 7, 8 → 56 = 7 × 8 */
  function truc(c,T){ const COL=[CRAIE.jaune,CRAIE.jaune,BL,BL];
    tN4.forEach((t,k)=>{ if(T>=t) ecrire(c,String(5+k),228+200*k,220,150*zoom(T,t,.4),COL[k]); });
    if(T>=t56) formuleMd15PE(c,T,528,500,['56','=','7','×','8'],[t56,tEgale2,tSept2,tFois2,tHuit2],140,[CRAIE.jaune,CRAIE.blanc,BL,CRAIE.blanc,BL]); }
  /* 03 : 9 × 6 par 10 × 6 = 60, moins un 6 */
  function voisin(c,T){
    if(T>=tDix3) grilleMd15PE(c,25,190,10,6,48,56,(i)=>i===9&&T>=tEnleve3?{a:1-.8*entreE(T,tEnleve3,tEnleve3+.6)}:{});
    if(T>=tEnleve3){ const u=entreE(T,tEnleve3,tEnleve3+.6); c.strokeStyle=CRAIE.faux; c.lineWidth=6; c.setLineDash([12,8]); c.globalAlpha=u; c.strokeRect(25+9*48-3,187,54,342); c.setLineDash([]); c.globalAlpha=1; }
    formuleMd15PE(c,T,790,150,['9','×','6','=',T>=t54?'54':'?'],[tNeuf3,tFois3,tSix3,tSix3+.3,T>=t54?t54:tSix3+.3],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,T>=t54?CRAIE.ok:CRAIE.jaune]);
    if(T>=tDix3) formuleMd15PE(c,T,790,320,['10','×','6','=','60'],[tDix3,tFois3b,tSix3b,t60,t60],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,BL]);
    if(T>=tEnleve3) formuleMd15PE(c,T,790,490,['60','−','6','=','54'],[tEnleve3,tEnleve3,tSix3c,t54,t54],84,[CRAIE.blanc,CRAIE.faux,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
  }

  /* Q1 : 6 rangées de 7 ; réponse : le toit tourne */
  function question1(c,T){ const enR=T>=r1;
    const ang=enR?Math.PI/2*entreE(T,tEtR,tSeptR2):0;
    if(enR||T>=tSixQ){ c.save(); c.translate(257,245); c.rotate(ang); grilleMd15PE(c,-217,-162,7,6,62,54,(i,j)=>enR||T>=tSixQ+j*.08?{}:null); c.restore(); }
    if(!enR){
      if(T>=tSeptQ) etiquetteME(c,'6 rangées de 7',257,525,56,{z:zoom(T,tSeptQ,.45),coul:'#1864ab'});
      if(T>=tCombienQ) etiquetteME(c,`combien de panneaux${NBSP}?`,257,625,48,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
      return; }
    if(T>=tSixR) formuleMd15PE(c,T,257,515,['6','×','7','=','42'],[tSixR,tFoisR,tSeptR,t42R,t42R],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tSeptR2) formuleMd15PE(c,T,257,595,['7','×','6','=','42'],[tSeptR2,tFoisR2,tSixR2,tPareil,tPareil],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=t13){ const X=formuleMd15PE(c,T,257,675,['13','=','6','+','7'],[t13,tSixR3,tSixR3,tPlusR,tSeptR3],70,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
      barreMd15PE(c,X[0],675,95,entreE(T,tSeptR3+.2,tSeptR3+.7)); }
  }
  /* Q2 : 8 rangées de 9 ; réponse : 8 × 10 = 80, une colonne de 8 s'efface */
  function question2(c,T){ const enR=T>=r2;
    if(!enR){ if(T>=tHuitQ) grilleMd15PE(c,40,60,9,8,48,42,(i,j)=>T>=tHuitQ+j*.08?{}:null);
      if(T>=tNeufQ) etiquetteME(c,'8 rangées de 9',257,480,56,{z:zoom(T,tNeufQ,.45),coul:'#1864ab'});
      if(T>=tCombienQ2) etiquetteME(c,`combien de panneaux${NBSP}?`,257,580,48,{z:zoom(T,tCombienQ2,.45),coul:'#c2255c',lueur:1});
      return; }
    grilleMd15PE(c,32,60,10,8,44,42,(i)=>i<9?{}:(T<tDixR?null:(T<tEnleveR?{fantome:false,a:.55}:{a:.55*(1-entreE(T,tEnleveR,tEnleveR+.6))+.1})));
    if(T>=tEnleveR){ const u=entreE(T,tEnleveR,tEnleveR+.6); c.strokeStyle=CRAIE.faux; c.lineWidth=6; c.setLineDash([12,8]); c.globalAlpha=u; c.strokeRect(32+9*44-3,57,50,342); c.setLineDash([]); c.globalAlpha=1; }
    if(T>=tHuitR) formuleMd15PE(c,T,257,480,['8','×','10','=','80'],[tHuitR,tFoisR3,tDixR,t80,t80],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,BL]);
    if(T>=tEnleveR) formuleMd15PE(c,T,257,570,['80','−','8','=','72'],[tEnleveR,tEnleveR,tHuitR2,t72,t72],76,[CRAIE.blanc,CRAIE.faux,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
    if(T>=t80b) etiquetteME(c,`80${NBSP}: sans enlever le${NBSP}8`,257,662,42,{z:zoom(T,t80b,.45),coul:'#c92a2a'});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tOrdreA) ecrire(c,`l'ordre ne change rien${NBSP}:`,0,200,64*zoom(T,tOrdreA,.4),BL,'left');
      if(T>=tRienA) ecrire(c,'6 × 7 = 7 × 6',60,290,64*zoom(T,tRienA,.4),BL,'left');
      if(T>=t56A) ecrire(c,'56 = 7 × 8',0,420,64*zoom(T,t56A,.4),CRAIE.jaune,'left');
      if(T>=tNeufA) ecrire(c,`9 fois${NBSP}: 10 fois, moins 1 fois`,0,550,62*zoom(T,tNeufA,.4),CRAIE.ok,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=vo){ voisin(c,T); tab.maj(); return; }
    if(T>=tr){ truc(c,T); tab.maj(); return; }
    if(T>=ou){ oubli(c,T); tab.maj(); return; }
    /* l'accroche : le toit, les 7 rangées de 8 panneaux, Nora au harnais */
    toitMd15PE(c,T);
    grilleMd15PE(c,40,250,8,7,62,52,(i,j)=>T>=tPanneaux0+j*.12?{}:null);
    noraMd15PE(c,830,700,.95,{bras:.5+.5*Math.sin(T*2)});
    if(T>=tNora0&&T<tSur0) etiquetteME(c,'Nora',830,80,62,{z:zoom(T,tNora0,.45),coul:'#1c7ed6'});
    if(T>=tPanneaux0&&T<tSur0) etiquetteME(c,'panneaux solaires',300,110,56,{z:zoom(T,tPanneaux0,.45),coul:'#e67700'});
    if(T>=tHarnais0&&T<tSur0) etiquetteME(c,'harnais',640,440,54,{z:zoom(T,tHarnais0,.45),coul:'#212529'});
    if(T>=tSept0) etiquetteME(c,T>=tHuit0?'7 rangées de 8 panneaux':'7 rangées',460,110,56,{z:zoom(T,tSept0,.45),coul:'#1864ab'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa(`Combien de panneaux${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb(`Combien de panneaux${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['42',tqa('A'),tqa('quarante-deux')],['13',tqa('B'),tqa('treize')],['48',tqa('C'),tqa('quarante-huit')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('6 × 7 = 42',[tSixR,tFoisR,tSeptR,t42R,t42R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['80',tqb('A'),tqb('quatre-vingts')],['72',tqb('B'),tqb('soixante-douze')],['81',tqb('C'),tqb('quatre-vingt-un')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('80 − 8 = 72',[tEnleveR,tEnleveR,tHuitR2,t72,t72])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t56+.8,'Les tables<br>de 6, 7,<br>8 et 9');
  return { clips,FIN,titre:`Les panneaux de l'installatrice`,ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ou,tr,vo,q1,r1,q2,r2,ap,f],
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
