/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 16 : « Les cartons de la préparatrice » (micro ce2_multiplication_sens), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-sens-paysage.json.
   Inès, préparatrice de commandes : 4 rangées de 6 cartons. 6 + 6 + 6 + 6 = 24 ; le 6 est écrit 4 fois : 4 × 6 = 24 ; la palette tourne : 6 × 4 = 24.
   Q1 : 3 rangées de 7, quelle multiplication ? A 3 + 7, B 3 × 3, C 3 × 7 → C (7 + 7 + 7 = 21, 3 × 7 = 21 ; 3 + 7 barré : une addition).
   Q2 : trois piles 5, 5, 4 : quelle multiplication ? A aucune, B 3 × 5, C 5 × 4 → A (la pile de 4 en rouge ; 5 + 5 + 4 = 14).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md16P).
   ============================================================ */

/* Les largeurs d'une formule mot à mot (chaque morceau prend au moins sa vraie largeur) → les centres */
function centresMd16PE(c,x0,toks,taille){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; return w.map(v=>{ const cx=x+v/2; x+=v; return cx; }); }
function formuleMd16PE(c,T,x0,y,toks,ts,taille=90,cols=null){ const X=centresMd16PE(c,x0,toks,taille);
  toks.forEach((s,k)=>{ if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,X[k],y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un carton : (x, y) le centre, w, h ; lueur ; rouge = la pile qui n'est pas pareille */
function cartonMd16PE(c,x,y,w,h,{lueur=0,rouge=0}={}){
  c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2+2,y-h/2+2,w-4,h-4,5); c.fill(); c.stroke();
  c.fillStyle='#b5835a'; c.fillRect(x-w*.08,y-h/2+2,w*.16,h-4);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.fillRect(x-w/2+2,y-h/2+2,w-4,h-4); }
  if(rouge>0){ c.strokeStyle=`rgba(224,49,49,${rouge})`; c.lineWidth=6; c.strokeRect(x-w/2+3,y-h/2+3,w-6,h-6); } }
/* Une palette chargée : centre (cx, cy), cols × rows cartons de w × h, angle ang ; opts(i, j) → options du carton (null = pas encore là) */
function paletteMd16PE(c,cx,cy,cols,rows,w,h,{ang=0,opts=()=>({}),bois=true}={}){ c.save(); c.translate(cx,cy); c.rotate(ang);
  const L=cols*w, H=rows*h;
  if(bois){ c.fillStyle='#a9713a'; c.fillRect(-L/2-14,-H/2-14,L+28,H+28); c.fillStyle='#8a5a2b'; for(let k=0;k<4;k++) c.fillRect(-L/2-14,-H/2-14+k*(H+28)/3-4,L+28,8); }
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){ const o=opts(i,j); if(o===null) continue; cartonMd16PE(c,-L/2+w*(i+.5),-H/2+h*(j+.5),w,h,o); }
  c.restore(); }
/* Une pile de cartons debout : (x, yBas), n cartons de w × h */
function pileMd16PE(c,x,yBas,n,w,h,{z=1,lueur=0,rouge=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  for(let i=0;i<n;i++) cartonMd16PE(c,0,-h*(i+.5),w,h,{lueur,rouge}); c.restore(); }
/* INÈS, la préparatrice : gilet jaune fluo, chaussures de sécurité ; elle tient un carton (bras levés) */
function inesMd16PE(c,x,yBas,s=1,{leve=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-210,36,200,8); c.roundRect(4,-210,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-52,-22,52,24,8); c.roundRect(2,-22,52,24,8); c.fill(); c.fillStyle='#fab005'; c.fillRect(-52,-8,52,5); c.fillRect(2,-8,52,5);
  c.fillStyle='#4263eb'; c.beginPath(); c.roundRect(-54,-430,108,240,26); c.fill();
  c.fillStyle='#d8f5a2'; c.beginPath(); c.roundRect(-50,-425,100,200,18); c.fill(); c.fillStyle='#c0eb75'; c.fillRect(-50,-425,30,200); c.fillRect(20,-425,30,200);
  c.fillStyle='#e9ecef'; c.fillRect(-50,-330,100,14); c.fillRect(-50,-280,100,14);
  const dy=-leve*30; c.strokeStyle='#4263eb'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-100,-470+dy); c.moveTo(40,-400); c.lineTo(-30,-480+dy); c.stroke();
  cartonMd16PE(c,-80,-540+dy,130,90);
  c.fillStyle=PEAU; c.beginPath(); c.arc(-104,-480+dy,15,0,7); c.arc(-26,-490+dy,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#1b1b1b'; c.beginPath(); c.arc(0,-506,46,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(-30,-470,16,0,7); c.arc(30,-470,16,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-494,6,0,7); c.arc(15,-494,6,0,7); c.fill();
  c.strokeStyle='#3b1f0b'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* L'entrepôt : murs gris, étagères hautes au fond, sol de béton avec une ligne jaune */
function entrepotMd16PE(c){ c.fillStyle='#dee2e6'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#868e96'; for(let k=0;k<3;k++){ const y=60+k*150; c.fillRect(-120,y,1300,12); }
  c.fillStyle='#4dabf7'; for(let k=0;k<12;k++) c.fillRect(-100+k*110,-60,10,520);
  c.fillStyle='rgba(212,163,115,.6)'; for(let k=0;k<3;k++) for(let i=0;i<10;i++) c.fillRect(-80+i*120,10+k*150,90,48);
  c.fillStyle='#adb5bd'; c.fillRect(-120,560,1300,200); c.fillStyle='#fab005'; c.fillRect(-120,640,1300,14); }
/* Un trait rouge qui barre un calcul sans le cacher */
function barreMd16PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-sens']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.85,'01-addition':5.625,'02-fois':7.275,'03-tourner':6.745,'04-question':16.115,'04b-reponse':10.085,
    '05-question':19.575,'05b-reponse':14.295,'06-appris':11.225,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-addition':1.2,'02-fois':1.2,'03-tourner':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ad,fo,to,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:84px;line-height:1.08;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tInes0=m0('Inès'), tPrep0=m0('préparatrice'), tCartons0=m0('cartons'), tIci0=m0('Ici'), tQuatre0=m0('quatre'), tSix0=m0('six');
  const m1=(w,k=1)=>mot('01-addition',w,k), t6s=[m1('six'),m1('six',2),m1('six',3),m1('six',4)], tPlus1=[m1('plus'),m1('plus',2),m1('plus',3)], t24a=m1('vingt-quatre');
  const m2=(w,k=1)=>mot('02-fois',w,k), tEcrit2=m2('écrit'), tQuatre2=m2('quatre'), tQuatre2b=m2('quatre',2), tFois2b=m2('fois',2), tSix2b=m2('six',2), tQuatre2c=m2('Quatre',3), t24b=m2('vingt-quatre');
  const m3=(w,k=1)=>mot('03-tourner',w,k), tTourne3=m3('tourne'), tVois3=m3('vois'), tSix3=m3('six'), tRangees3=m3('rangées'), tQuatre3=m3('quatre'), tSix3b=m3('six',2), tFois3=m3('fois'), tQuatre3b=m3('quatre',2), t24c=m3('vingt-quatre');
  const mq1=(w,k=1)=>mot('04-question',w,k), tTroisQ=mq1('Trois'), tSeptQ=mq1('sept'), tQuelleQ=mq1('Quelle');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), t7s=[mr1('Sept'),mr1('sept',2),mr1('sept',3)], tPlusR=[mr1('plus'),mr1('plus',2)], tTroisR=mr1('trois'), tFoisR=mr1('fois'), tSeptR4=mr1('sept',4), t21=mr1('vingt'),
    tTroisR2=mr1('Trois',2), tPlusR3=mr1('plus',3), tSeptR5=mr1('sept',5), tAddR=mr1('addition');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPilesQ=mq2('piles'), tCinqQ=mq2('cinq'), tCinqQ2=mq2('cinq',2), tQuatreQ=mq2('quatre');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tTroisieme=mr2('troisième'), tPareils=mr2('pareils'), tIci=mr2('Ici'), tCinqR=mr2('cinq'), tPlusR2=mr2('plus'), tCinqR2=mr2('cinq',2), tPlusR22=mr2('plus',2), tQuatreR=mr2('quatre',2), t14=mr2('quatorze');
  const mA=(w,k=1)=>mot('06-appris',w,k), tPaquetsA=mA('paquets'), tSixA=mA('Six'), tOrdreA=mA("l'ordre");
  const finTitre=tInes0-.08;
  const W=80, H=70;

  /* 01 à 03 : la palette de 4 rangées de 6, au milieu */
  function lecon(c,T){
    const ang=T>=to?Math.PI/2*entreE(T,tTourne3,tVois3):0;
    const lueR=j=>T<fo&&T>=t6s[j]&&T<t24a+.6?.8:0;
    paletteMd16PE(c,528,385,6,4,W,H,{ang,opts:(i,j)=>({lueur:T<fo?lueR(j):0})});
    if(T<to){ /* 6 + 6 + 6 + 6 = 24 ; puis les 6 s'éclairent, 4 × 6 = 24 */
      const toks=['6','+','6','+','6','+','6','=','24'], X=centresMd16PE(c,528,toks,84);
      if(T>=fo&&T>=tQuatre2) for(let k=0;k<4;k++){ const t=tQuatre2+k*.3; if(T<t) continue; c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.arc(X[2*k],650,52*Math.min(1.15,zoom(T,t,.5)),0,7); c.fill(); }
      formuleMd16PE(c,T,528,650,toks,[t6s[0],tPlus1[0],t6s[1],tPlus1[1],t6s[2],tPlus1[2],t6s[3],t24a,t24a],84,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
      if(T>=fo&&T>=tEcrit2&&T<tQuatre2b) etiquetteME(c,`4 fois le 6`,528,95,56,{z:zoom(T,tQuatre2,.45),coul:'#e67700'});
      if(T>=tQuatre2b) formuleMd16PE(c,T,528,95,['4','×','6','=','24'],[tQuatre2b,tFois2b,tSix2b,t24b,t24b],100,[CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.ok]);
      return; }
    /* la palette a tourné : 6 rangées de 4 */
    if(T>=tRangees3) etiquetteME(c,T>=tQuatre3?'6 rangées de 4':'6 rangées',880,370,54,{z:zoom(T,tRangees3,.45),coul:'#1864ab'});
    if(T>=tSix3b) formuleMd16PE(c,T,528,75,['6','×','4','=','24'],[tSix3b,tFois3,tQuatre3b,t24c,t24c],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
  }

  /* Q1 : 3 rangées de 7 */
  function question1(c,T){ const enR=T>=r1;
    paletteMd16PE(c,257,230,7,3,62,58,{opts:(i,j)=>enR?{lueur:T>=t7s[j]&&T<tTroisR?.8:0}:(T>=tTroisQ+j*.15?{}:null)});
    if(!enR){
      if(T>=tSeptQ) etiquetteME(c,'3 rangées de 7',257,430,56,{z:zoom(T,tSeptQ,.45),coul:'#1864ab'});
      if(T>=tQuelleQ) etiquetteME(c,`quelle multiplication${NBSP}?`,257,540,46,{z:zoom(T,tQuelleQ,.45),coul:'#c2255c',lueur:1});
      return; }
    formuleMd16PE(c,T,257,390,['7','+','7','+','7','=','21'],[t7s[0],tPlusR[0],t7s[1],tPlusR[1],t7s[2],t21,t21],64);
    if(T>=tTroisR) formuleMd16PE(c,T,257,485,['3','×','7','=','21'],[tTroisR,tFoisR,tSeptR4,t21,t21],84,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tTroisR2){ formuleMd16PE(c,T,257,592,['3','+','7'],[tTroisR2,tPlusR3,tSeptR5],84,[CRAIE.faux,CRAIE.jaune,CRAIE.faux]); barreMd16PE(c,257,592,235,entreE(T,tSeptR5+.2,tSeptR5+.7));
      if(T>=tAddR) etiquetteME(c,'une addition',257,672,54,{z:zoom(T,tAddR,.45),coul:'#e67700'}); }
  }
  /* Q2 : trois piles de 5, 5 et 4 */
  const PX=[95,255,415], PN=[5,5,4];
  function question2(c,T){ const enR=T>=r2, tP=[tCinqQ,tCinqQ2,tQuatreQ];
    PX.forEach((x,k)=>{ if(!enR&&T<tPilesQ+k*.2) return;
      pileMd16PE(c,x,560,PN[k],112,62,{z:enR?1:zoom(T,tPilesQ+k*.2,.4),rouge:enR&&k===2&&T>=tTroisieme?1:0});
      if(enR||T>=tP[k]) rondNombreE(c,String(PN[k]),x,622,40,{z:enR?1:zoom(T,tP[k],.5),coul:enR&&k===2&&T>=tTroisieme?CRAIE.faux:CRAIE.jaune}); });
    if(!enR){ if(T>=tPilesQ) etiquetteME(c,'3 piles',257,120,58,{z:zoom(T,tPilesQ,.45),coul:'#8a5a2b'}); return; }
    if(T>=tPareils&&T<tIci) etiquetteME(c,`tous pareils${NBSP}: ×`,257,120,54,{z:zoom(T,tPareils,.45),coul:'#e67700'});
    if(T>=tIci) formuleMd16PE(c,T,257,170,['5','+','5','+','4','=','14'],[tCinqR,tPlusR2,tCinqR2,tPlusR22,tQuatreR,t14,t14],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tPaquetsA) ecrire(c,`des paquets tous pareils${NBSP}: ×`,0,220,64*zoom(T,tPaquetsA,.4),'#74c0fc','left');
      if(T>=tSixA) ecrire(c,'6 + 6 + 6 + 6 = 4 × 6',0,380,64*zoom(T,tSixA,.4),CRAIE.jaune,'left');
      if(T>=tOrdreA) ecrire(c,'4 × 6 = 6 × 4',0,540,64*zoom(T,tOrdreA,.4),CRAIE.ok,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ad){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : l'entrepôt ; Inès empile ; la palette de 4 rangées de 6 */
    entrepotMd16PE(c);
    inesMd16PE(c,850,700,.95,{leve:.5+.5*Math.sin(T*2)});
    if(T>=tCartons0) paletteMd16PE(c,300,440,6,4,W,H,{opts:(i,j)=>T>=tCartons0+(3-j)*.25?{lueur:T>=tQuatre0&&T<tSix0+.8?.6:0}:null});
    if(T>=tInes0&&T<tIci0) etiquetteME(c,'Inès',560,80,62,{z:zoom(T,tInes0,.45),coul:'#1c7ed6'});
    if(T>=tPrep0&&T<tIci0) etiquetteME(c,'préparatrice de commandes',430,185,50,{z:zoom(T,tPrep0,.45),coul:'#e67700'});
    if(T>=tQuatre0) etiquetteME(c,T>=tSix0?'4 rangées de 6 cartons':'4 rangées',400,120,56,{z:zoom(T,tQuatre0,.45),coul:'#1864ab'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quelle'); const phrase1=[qa('Quelle multiplication'),qa('donne le nombre'),qa(`de cartons${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Quelle'); const phrase2=[qb(`Quelle multiplication${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3 + 7',tqa('A'),tqa('sept',2)],['3 × 3',tqa('B'),tqa('trois',4)],['3 × 7',tqa('C'),tqa('sept',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('3 × 7 = 21',[tTroisR,tFoisR,tSeptR4,t21,t21])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`aucune${NBSP}:<br>pas pareilles`,tqb('A'),tqb('pareilles')],['3 × 5',tqb('B'),tqb('cinq',3)],['5 × 4',tqb('C'),tqb('quatre',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('5 + 5 + 4 = 14',[tCinqR,tPlusR2,tCinqR2,tPlusR22,tQuatreR,t14,t14])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t24b+.6,'Des paquets<br>tous pareils');
  return { clips,FIN,titre:'Les cartons de la préparatrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ad,fo,to,q1,r1,q2,r2,ap,f],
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
