/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — PAYSAGE 46 : « Les kilomètres du dépanneur » (micro ce2_calcul_defi), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-defi-mental-paysage.json.
   Karim, dépanneur : 298 + 145 = 300 + 145 − 2 = 443 ; 25 + 37 + 75 = (25 + 75) + 37 = 137 ; le chemin le plus court.
   Q1 : 399 + 247 ? A 647, B 648, C 646 → C (647 = oublier de corriger). Q2 : 49 + 36 + 51 ? A 136, B 146, C 126 → A (49 + 51 = 100).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Fc46P.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, instant du trait qui barre], …], centrée en cx, réduite si plus large que maxW */
function ligneFc46PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un arc orange qui relie deux nombres (xa, xb) au-dessus de la ligne y, étiquette au sommet (u = 0..1 tracé) */
function relierFc46PE(c,xa,xb,y,h,u,txt,taille=60){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff922b'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, yy=y-4*h*s*(1-s); i?c.lineTo(x,yy):c.moveTo(x,yy); } c.stroke();
  if(u>=1&&txt) ecrire(c,txt,(xa+xb)/2,y-h-32,taille,'#ffa94d'); }
const mil=X=>(X[0]+X[1])/2;
/* Le compteur kilométrique (cadran noir, chiffres blancs) */
function compteurFc46PE(c,x,y,w,txt,etiq){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-60,w,120,18); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.stroke();
  c.fillStyle='#000'; c.beginPath(); c.roundRect(x-w/2+16,y-44,w-32,88,10); c.fill(); ecrire(c,txt,x,y+4,70,'#f8f9fa'); if(etiq) ecrire(c,etiq,x,y+96,40,'#ced4da'); }
/* Un panneau de route (trajet) */
function panneauFc46PE(c,x,yBas,txt){ c.fillStyle='#868e96'; c.fillRect(x-7,yBas-150,14,150); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-86,yBas-258,172,108,14); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=8; c.stroke(); ecrire(c,txt,x,yBas-202,50,'#212529'); }
/* La dépanneuse (cabine orange, plateau, grue, gyrophare), une petite voiture remorquée */
function depanneuseFc46PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#868e96'; c.fillRect(-280,-90,290,26); c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(-250,-90); c.lineTo(-300,-190); c.lineTo(-340,-120); c.stroke();
  c.fillStyle='#f76707'; c.beginPath(); c.roundRect(0,-190,170,150,16); c.fill(); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(70,-172,80,60,8); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(40,-214,50,24,8); c.fill();
  c.fillStyle='#212529'; for(const xx of [-200,-60,110]){ c.beginPath(); c.arc(xx,-36,36,0,7); c.fill(); } c.fillStyle='#adb5bd'; for(const xx of [-200,-60,110]){ c.beginPath(); c.arc(xx,-36,14,0,7); c.fill(); }
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-440,-120,170,60,20); c.fill(); c.beginPath(); c.roundRect(-410,-160,100,50,16); c.fill(); c.fillStyle='#212529'; for(const xx of [-410,-300]){ c.beginPath(); c.arc(xx,-50,22,0,7); c.fill(); }
  c.restore(); }
/* KARIM, le dépanneur : combinaison grise, gilet jaune à bandes, un carnet « km » */
function karimFc46PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a0663a';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-48,-36,46,36,8); c.roundRect(2,-36,46,36,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-56,-430,112,230,26); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-52,-420,104,180,14); c.fill(); c.fillStyle='#dee2e6'; c.fillRect(-52,-330,104,14); c.fillRect(-52,-290,104,14);
  c.strokeStyle='#495057'; c.lineWidth=24; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-80,-300); c.moveTo(46,-405); c.lineTo(10,-330); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-80,-296,17,0,7); c.arc(8,-328,17,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-30,-372,60,76,6); c.fill(); ecrire(c,'km',0,-334,30,'#1864ab');
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-506,44,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-470,30,.1*Math.PI,.9*Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-494,5,0,7); c.arc(14,-494,5,0,7); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.arc(0,-478,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['defi-mental']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.185,'01-nombre-rond':16.745,'02-regrouper':11.72,'03-chemin':6.38,'04-question':18.775,'04b-reponse':12.92,
    '05-question':18.345,'05b-reponse':8.745,'06-appris':6.685,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-nombre-rond':1.2,'02-regrouper':1.2,'03-chemin':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,nr,rg,ch,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:96px;} #carte .q{font-size:35px!important;line-height:1.12;} #pause{font-size:44px!important;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tKarim0=m0('Karim'), tDep0=m0('dépanneur'), tKm0=m0('kilomètres'), tDefis0=m0('défis'), tMental0=m0('mental');
  const m1=(w,k=1)=>mot('01-nombre-rond',w,k), t298_1=m1('deux'), tPuis1=m1('puis'), t145_1=m1('cent',2), t298_1b=m1('Deux',2), tPresque1=m1('presque'), t300_1=m1('cents'), t300_1b=m1('Trois',2), tPlus1=m1('plus'), t145_1b=m1('cent',4),
    t445_1=m1('quatre'), tEnl1=m1("j'enlève"), t2_1=m1('deux',3), t443_1=m1('quatre',2);
  const m2=(w,k=1)=>mot('02-regrouper',w,k), t25_2=m2('vingt-cinq'), tPlus2=m2('plus'), t37_2=m2('trente-sept'), tPlus2b=m2('plus',2), t75_2=m2('soixante-quinze'), tComm2=m2('commence'),
    t25_2b=m2('vingt-cinq',2), tPlus2c=m2('plus',3), t75_2b=m2('soixante-quinze',2), t100_2=m2('cent'), tPlus2d=m2('plus',4), t37_2b=m2('trente-sept',2), t137_2=m2('cent',2);
  const m3=(w,k=1)=>mot('03-chemin',w,k), tChemin3=m3('chemin'), tCourt3=m3('court'), tRond3=m3('rond'), tPuis3=m3('puis'), tCorr3=m3('corrige');
  const mq1=(w,k=1)=>mot('04-question',w,k), t399Q=mq1('trois'), t247Q=mq1('deux'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), t400R=mr1('Quatre'), tPlusR=mr1('plus'), t247R=mr1('deux'), t647R=mr1('six'), tMoinsR=mr1('moins'), t1R=mr1('un'), t646R=mr1('six',2),
    t647R2=mr1('Six',3), tOublierR=mr1('oublier'), tCorrR=mr1('corriger');
  const mq2=(w,k=1)=>mot('05-question',w,k), tTrajetsQ=mq2('trajets'), t49Q=mq2('quarante-neuf'), t36Q=mq2('trente-six'), t51Q=mq2('cinquante'), tCombienQ2=mq2('Combien');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), t49R=mr2('Quarante-neuf'), tPlusR2=mr2('plus'), t51R=mr2('cinquante'), t100R=mr2('cent'), tPlusR3=mr2('Plus',2), t36R=mr2('trente-six'), t136R=mr2('cent',2), tKmR=mr2('kilomètres');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRondA=mA('rond'), tCorrA=mA('corrige'), tRegA=mA('regroupe'), t100A=mA('cent');
  const finTitre=tKarim0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, OR='#ffa94d', BL='#74c0fc', RG='#ff8787';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneFc46PE(c,T,500,200,[['un nombre rond,',tRondA,J],['puis je corrige',tCorrA,OR]],84,960);
      ligneFc46PE(c,T,500,420,[['je regroupe',tRegA,B],['pour faire',tRegA+.3,B],['100',t100A,OK]],84,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ch){ /* 03 : le chemin le plus court */
      ligneFc46PE(c,T,500,220,[['le chemin',tChemin3,J],['le plus court',tCourt3,OR]],96,960);
      ligneFc46PE(c,T,500,440,[['un nombre rond,',tRond3,BL],['puis',tPuis3,B],['je corrige',tCorr3,OK]],84,960);
      tab.maj(); return; }
    if(T>=rg){ /* 02 : 25 + 37 + 75 ; 25 + 75 = 100 ; 100 + 37 = 137 */
      const X=ligneFc46PE(c,T,500,250,[['25',t25_2,BL],['+',tPlus2,B],['37',t37_2,J],['+',tPlus2b,B],['75',t75_2,BL]],110,900);
      relierFc46PE(c,mil(X[0]),mil(X[4]),190,70,entreE(T,tComm2,t75_2b+.3),T>=t100_2?'100':'',70);
      ligneFc46PE(c,T,500,430,[['25',t25_2b,BL],['+',tPlus2c,B],['75',t75_2b,BL],['=',t100_2,B],['100',t100_2,OR]],92,900);
      ligneFc46PE(c,T,500,590,[['100',tPlus2d,OR],['+',tPlus2d,B],['37',t37_2b,J],['=',t137_2,B],['137',t137_2,OK]],92,900);
      tab.maj(); return; }
    if(T>=nr){ /* 01 : 298 + 145 = 300 + 145 − 2 = 443 */
      ligneFc46PE(c,T,500,80,[['298',t298_1,BL],['+',tPuis1,B],['145',t145_1,J],['=',t443_1,B],['443',t443_1,OK]],92,900);
      ligneFc46PE(c,T,500,240,[['298',t298_1b,BL],['→',tPresque1,B],['300',t300_1,OR],['presque',tPresque1,B]],80,900);
      ligneFc46PE(c,T,500,400,[['300',t300_1b,OR],['+',tPlus1,B],['145',t145_1b,J],['=',t445_1,B],['445',t445_1,B]],88,900);
      ligneFc46PE(c,T,500,560,[['445',tEnl1,B],['−',tEnl1,B],['2',t2_1,OR],['=',t443_1,B],['443',t443_1,OK]],88,900);
      tab.maj(); return; }
    /* l'accroche : la route, la dépanneuse, Karim et son carnet */
    c.fillStyle='#d0ebff'; c.fillRect(-120,-60,1300,460); c.fillStyle='#8ce99a'; c.fillRect(-120,400,1300,140); c.fillStyle='#495057'; c.fillRect(-120,540,1300,260);
    c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.setLineDash([50,40]); c.beginPath(); c.moveTo(-120,650); c.lineTo(1200,650); c.stroke(); c.setLineDash([]);
    depanneuseFc46PE(c,520,640,1);
    karimFc46PE(c,880,720,.95);
    if(T>=tKarim0) etiquetteME(c,'Karim',880,80,62,{z:zoom(T,tKarim0,.45),coul:BLEU});
    if(T>=tDep0) etiquetteME(c,'dépanneur',420,150,58,{z:zoom(T,tDep0,.45),coul:ORANGE});
    if(T>=tDefis0) etiquetteME(c,'défis de calcul mental',420,290,52,{z:zoom(T,tDefis0,.45),coul:ROSE});
    tab.maj();
  }
  /* Q1 : 399 + 247 ; 400 + 247 = 647 ; 647 − 1 = 646 ; 647 = oublier de corriger */
  function question1(c,T){ const enR=T>=r1;
    if(enR||T>=t399Q) ligneFc46PE(c,T,210,80,[['399',enR?r1:t399Q,BL],['+',enR?r1:t247Q,B],['247',enR?r1:t247Q,J],['=',enR?r1:tCombienQ,B],[enR&&T>=t646R?'646':'?',enR?r1:tCombienQ,enR&&T>=t646R?OK:RG]],80,480);
    if(!enR){ depanneuseFc46PE(c,340,618,.55);
      if(T>=t399Q) compteurFc46PE(c,210,230,360,'399 km','');
      if(T>=t247Q){ compteurFc46PE(c,210,415,360,'247 km',''); ecrire(c,'puis',210,322,46,B); }
      if(T>=tCombienQ) etiquetteME(c,'? km en tout',210,676,50,{z:zoom(T,tCombienQ,.45),coul:ROSE,lueur:1});
      return; }
    ligneFc46PE(c,T,210,220,[['399',r1,BL],['→',t400R,B],['400',t400R,OR]],84,480);
    ligneFc46PE(c,T,210,360,[['400',tPlusR,OR],['+',tPlusR,B],['247',t247R,J],['=',t647R,B],['647',t647R,B]],80,480);
    ligneFc46PE(c,T,210,490,[['647',tMoinsR,B],['−',tMoinsR,B],['1',t1R,OR],['=',t646R,B],['646',t646R,OK]],80,480);
    if(T>=t647R2) ligneFc46PE(c,T,210,630,[['647',t647R2,RG,tOublierR],['oublier',tOublierR,B],['de corriger',tCorrR,OR]],62,500);
  }
  /* Q2 : 49 + 36 + 51 ; 49 + 51 = 100 ; 100 + 36 = 136 */
  function question2(c,T){ const enR=T>=r2;
    if(enR||T>=t49Q) ligneFc46PE(c,T,210,80,[['49',enR?r2:t49Q,BL],['+',enR?r2:t36Q,B],['36',enR?r2:t36Q,J],['+',enR?r2:t51Q,B],['51',enR?r2:t51Q,BL],['=',enR?r2:tCombienQ2,B],[enR&&T>=t136R?'136':'?',enR?r2:tCombienQ2,enR&&T>=t136R?OK:RG]],76,480);
    if(!enR){ depanneuseFc46PE(c,330,620,.5); if(T>=t49Q) panneauFc46PE(c,-10,470,'49 km'); if(T>=t36Q) panneauFc46PE(c,205,488,'36 km'); if(T>=t51Q) panneauFc46PE(c,420,470,'51 km');
      if(T>=tTrajetsQ) etiquetteME(c,'3 trajets',210,170,54,{z:zoom(T,tTrajetsQ,.45),coul:BLEU});
      if(T>=tCombienQ2) etiquetteME(c,'? km en tout',210,672,50,{z:zoom(T,tCombienQ2,.45),coul:ROSE,lueur:1});
      return; }
    const X=ligneFc46PE(c,T,210,320,[['49',r2,BL],['+',r2,B],['36',r2,J],['+',r2,B],['51',r2,BL]],92,470);
    relierFc46PE(c,mil(X[0]),mil(X[4]),262,60,entreE(T,tPlusR2,t51R+.3),T>=t100R?'100':'',64);
    ligneFc46PE(c,T,210,470,[['49',tPlusR2,BL],['+',tPlusR2,B],['51',t51R,BL],['=',t100R,B],['100',t100R,OR]],80,480);
    ligneFc46PE(c,T,210,610,[['100',tPlusR3,OR],['+',tPlusR3,B],['36',t36R,J],['=',t136R,B],['136',t136R,OK]],80,480);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Une voiture roule trois cent'),qa('quatre-vingt-dix-neuf'),qa('kilomètres, puis deux cent'),qa('quarante-sept. Combien'),qa(`en tout${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb(`Trois trajets${NBSP}: quarante-neuf,`),qb('trente-six et cinquante et un'),qb(`kilomètres. Combien en tout${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['647',tqa('A'),tqa('quarante-sept',2)],['648',tqa('B'),tqa('quarante-huit')],['646',tqa('C'),tqa('quarante-six')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('400 + 247 − 1 = 646',[t400R,tPlusR,t247R,tMoinsR,t1R,t646R,t646R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['136',tqb('A'),tqb('trente-six',2)],['146',tqb('B'),tqb('quarante-six')],['126',tqb('C'),tqb('vingt-six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('49 + 51 + 36 = 136',[t49R,tPlusR2,t51R,tPlusR3,t36R,t136R,t136R])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t443_1+.8,'Défi de<br>calcul mental');
  return { clips,FIN,titre:'Les kilomètres du dépanneur',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,nr,rg,ch,q1,r1,q2,r2,ap,f],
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
