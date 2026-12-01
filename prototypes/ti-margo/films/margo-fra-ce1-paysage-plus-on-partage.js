/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 10 : « Les crêpes de la crêpière » (micro ce1_fraction_comparer_unitaires), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-plus-on-partage-paysage.json.
   Anna, la crêpière, a deux grandes crêpes pareilles : la première pour 2 enfants (un demi chacun), la deuxième pour 8 (un huitième).
   Plus on partage, plus les parts sont petites : un huitième est plus petit qu'un demi, même si 8 est plus grand que 2.
   Questions : la plus grande part → B (un tiers) ; la plus petite → A (un dixième).
   ⭐ Fractions EMPILÉES (fractionE, et dans la carte). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Anna, la crêpière : bandeau rouge dans les cheveux, tablier jaune, spatule de bois ; (x, yBas) = les pieds */
function crepiereFr10PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69';
  c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#e64980'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.06, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e64980'; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill();
  c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-200,72,120,[6,6,18,18]); c.fill(); c.stroke();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-292,40,Math.PI*.9,Math.PI*2.1); c.fill(); c.beginPath(); c.ellipse(0,-250,34,30,0,0,Math.PI); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-38,-318,76,14,7); c.fill(); c.beginPath(); c.moveTo(34,-312); c.lineTo(56,-326); c.lineTo(52,-300); c.closePath(); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-286,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-273,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* la spatule */
  c.strokeStyle='#a0522d'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy+6); c.lineTo(hx+18,hy-70); c.stroke();
  c.fillStyle='#d9a066'; c.beginPath(); c.ellipse(hx+22,hy-88,12,24,.2,0,7); c.fill(); c.restore(); }
/* Une tête d'enfant (centre, rayon, couleur du t-shirt) */
function teteEnfantFr10PE(c,x,y,r,coul,peau='#c68642'){ c.fillStyle=coul; c.beginPath(); c.ellipse(x,y+r*1.5,r*.95,r*.7,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle=peau; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#3b2314'; c.beginPath(); c.arc(x,y-r*.2,r*1.02,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.35,y+r*.1,r*.12,0,7); c.arc(x+r*.35,y+r*.1,r*.12,0,7); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y+r*.35,r*.3,.15*Math.PI,.85*Math.PI); c.stroke(); }
/* La crêperie : mur chaud, la plaque de cuisson en bas */
function creperieFr10PE(c){ c.fillStyle='#fff4e6'; c.fillRect(-140,-40,1340,800); c.fillStyle='#495057'; c.fillRect(-140,640,1340,120); c.fillStyle='#343a40'; c.fillRect(-140,636,1340,8); }
/* une part seule (secteur) : centre du disque (x, y), rayon R, angle a (radians) */
function partFr10PE(c,x,y,R,a,{coul='#ffa94d',lueur=0}={}){ if(lueur>0){ c.save(); c.globalAlpha=.45*lueur; c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R+16,-Math.PI/2-.08,-Math.PI/2+a+.08); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle='#ffe8a3'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,-Math.PI/2,-Math.PI/2+a); c.closePath(); c.fill(); c.globalAlpha=1; c.fillStyle=coul; c.fill();
  c.strokeStyle='#c97a1d'; c.lineWidth=6; c.stroke(); }
const CREPE_FR10={fond:'#ffe8a3',bord:'#c97a1d',coul:'#ffa94d'};

FILMS['plus-on-partage']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.53,'01-parts':7.08,'02-regle':6.61,'03-signe':5.415,'04-question':12.55,'04b-reponse':7.545,
    '05-question':12.705,'05b-reponse':7.075,'06-appris':5.835,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-parts':1.2,'02-regle':1.2,'03-signe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pa,rg,si,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:120px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAnna0=m0('Anna'), tDeux0=m0('deux'), tCrepes0=m0('crêpes'), tPremiere0=m0('première'), tDeux0b=m0('deux',2), tDeuxieme0=m0('deuxième'), tHuit0=m0('huit');
  const m1=(w,n=1)=>mot('01-parts',w,n), tRecoit1=m1('reçoit'), tUn1=m1('un',2), tDemi1=m1('demi'), tRecoit1b=m1('reçoit',2), tUn1b=m1('un',4), tHuit1=m1('huitième');
  const m2=(w,n=1)=>mot('02-regle',w,n), tPartage2=m2('partage'), tPetites2=m2('petites'), tHuit2=m2('huitième'), tPetit2=m2('petit'), tDemi2=m2('demi');
  const m3=(w,n=1)=>mot('03-signe',w,n), tHuit3=m3('huit'), tGrand3=m3('grand'), tDeux3=m3('deux'), tUn3=m3('un'), tHuitieme3=m3('huitième'), tPetit3=m3('petit'), tDemi3=m3('demi');
  const mq1=(w,n=1)=>mot('04-question',w,n), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tMoins1=mr1('moins'), tGrosses1=mr1('grosses');
  const mq2=(w,n=1)=>mot('05-question',w,n), tAq2=mq2('A'), tBq2=mq2('B'), tCq2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tDix2=mr2('Dix'), tPetite2=mr2('petite');
  const mA=(w,n=1)=>mot('06-appris',w,n), tNumA=mA('numérateur'), tUnA=mA('un'), tDenA=mA('dénominateur'), tGrandA=mA('grand'), tPetiteA=mA('petite');
  const finTitre=tAnna0-.08;

  const C1=420, C2=830, CY=300, CR=160;
  /* trois crêpes en colonne (questions) : n = nombre de parts, une part coloriée */
  function colonne(c,T,parts,tl,bonne,tBon,enR){ const yC=k=>130+k*215;
    parts.forEach((n,i)=>{ const zz=zoom(T,tl[0]-1.6+i*.15,.45); if(zz<=0) return;
      const bon=enR&&T>=tBon&&i===bonne, pale=enR&&T>=tBon&&i!==bonne;
      c.save(); if(pale) c.globalAlpha=.3;
      disquePartsE(c,230,yC(i),95,n,1,{...CREPE_FR10,z:zz,lueur:bon?entreE(T,tBon,tBon+.4):0}); c.restore();
      if(T>=tl[i]) rondNombreE(c,'ABC'[i],60,yC(i),38,{z:zoom(T,tl[i],.5),coul:bon?CRAIE.ok:CRAIE.jaune}); }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 1/2 > 1/4 > 1/8 */
      const N=[2,4,8], X=[230,530,830];
      N.forEach((n,i)=>{ disquePartsE(c,X[i],250,115,n,1,{...CREPE_FR10,z:zoom(T,ap+.2+i*.15,.45)});
        if(T>=tUnA) fractionE(c,1,n,X[i],480,84,{z:zoom(T,tUnA,.45),coul:CRAIE.blanc,coulDen:T>=tDenA?'#ffa94d':null}); });
      if(T>=tPetiteA){ ecrire(c,'>',380,485,100*zoom(T,tPetiteA,.4),CRAIE.ok); ecrire(c,'>',680,485,100*zoom(T,tPetiteA+.2,.4),CRAIE.ok); }
      if(T>=tGrandA) ecrire(c,'plus de parts : la part est plus petite',528,640,54*zoom(T,tGrandA,.4),'#ffd43b');
      tab.maj(); return; }

    if(T>=q2){ creperieFr10PE(c); /* la plus petite part : 10, 4, 5 */
      colonne(c,T,[10,4,5],[tAq2,tBq2,tCq2],0,tA2,T>=r2);
      if(T>=r2&&T>=tDix2) ecrire(c,`10${NBSP}parts`,395,130,44*zoom(T,tDix2,.4),'#d9480f');
      if(T>=r2&&T>=tPetite2){ bandeauE(c,250,672,420,70,entreE(T,tPetite2-.1,tPetite2+.2)); ecrire(c,'toute petite',250,674,44*zoom(T,tPetite2,.4),'#ffd43b'); }
      tab.maj(); return; }
    if(T>=q1){ creperieFr10PE(c); /* la plus grande part : 10, 3, 6 */
      colonne(c,T,[10,3,6],[tAq1,tBq1,tCq1],1,tB1,T>=r1);
      if(T>=r1&&T>=tMoins1) { const zm=zoom(T,tMoins1,.4); ecrire(c,'moins',400,322,40*zm,'#d9480f'); ecrire(c,'de parts',400,368,40*zm,'#d9480f'); }
      if(T>=r1&&T>=tGrosses1){ bandeauE(c,250,672,420,70,entreE(T,tGrosses1-.1,tGrosses1+.2)); ecrire(c,'plus grosses',250,674,44*zoom(T,tGrosses1,.4),'#ffd43b'); }
      tab.maj(); return; }

    creperieFr10PE(c);
    if(T>=si){ /* 8 > 2, mais un huitième est plus petit qu'un demi */
      const cl=t=>T>=t?.5+.5*Math.sin((T-t)*5):0;
      if(T>=tHuit3) ecrire(c,'8',420,170,110*zoom(T,tHuit3,.4),'#e8590c');
      if(T>=tGrand3) ecrire(c,'>',528,170,100*zoom(T,tGrand3,.4),'#e8590c');
      if(T>=tDeux3) ecrire(c,'2',636,170,110*zoom(T,tDeux3,.4),'#e8590c');
      if(T>=tUn3) fractionE(c,1,T>=tHuitieme3?8:null,380,470,110,{coul:'#212529',z:zoom(T,tUn3,.45),coulDen:cl(tHuitieme3)>.5?'#e8590c':null});
      if(T>=tPetit3) ecrire(c,'<',528,475,130*zoom(T,tPetit3,.4),'#2b8a3e');
      if(T>=tDemi3) fractionE(c,1,2,680,470,110,{coul:'#212529',z:zoom(T,tDemi3,.45),coulDen:cl(tDemi3)>.5?'#e8590c':null});
      tab.maj(); return; }
    if(T>=rg){ /* les deux parts côte à côte : le demi est bien plus gros */
      if(T>=tPartage2) ecrire(c,'plus on partage,',528,70,60*zoom(T,tPartage2,.4),'#d9480f');
      if(T>=tPetites2) ecrire(c,'plus les parts sont petites !',528,145,60*zoom(T,tPetites2,.4),'#d9480f');
      partFr10PE(c,300,440,200,Math.PI,{lueur:T>=tDemi2?1:0});
      partFr10PE(c,720,440,200,Math.PI/4,{lueur:T>=tHuit2&&T<tDemi2?1:0});
      if(T>=tHuit2) fractionE(c,1,8,800,560,84,{coul:'#212529',z:zoom(T,tHuit2,.45)});
      if(T>=tDemi2) fractionE(c,1,2,165,440,84,{coul:'#212529',z:zoom(T,tDemi2,.45)});
      tab.maj(); return; }

    /* la crêperie : Anna, deux crêpes pareilles, 2 enfants d'un côté, 8 de l'autre */
    if(T>=tAnna0-.3) crepiereFr10PE(c,40,715,1.45,{T,tend:T>=tCrepes0&&T<pa?1:0});
    const z=zoom(T,tCrepes0-.3,.45);
    const disqueEntier=(x)=>{ const R=CR*Math.min(1.15,z); c.fillStyle=CREPE_FR10.fond; c.strokeStyle=CREPE_FR10.bord; c.lineWidth=Math.max(4,R*.045); c.beginPath(); c.arc(x,CY,R,0,7); c.fill(); c.stroke(); };
    if(z>0&&T<tPremiere0) disqueEntier(C1);
    if(z>0&&T<tDeuxieme0) disqueEntier(C2);
    if(z>0&&T>=tPremiere0) disquePartsE(c,C1,CY,CR,2,T>=pa&&T>=tRecoit1?1:0,{...CREPE_FR10,z,lueur:T>=pa&&T>=tDemi1&&T<tRecoit1b?1:0});
    if(z>0&&T>=tDeuxieme0) disquePartsE(c,C2,CY,CR,8,T>=pa&&T>=tRecoit1b?1:0,{...CREPE_FR10,z,lueur:T>=pa&&T>=tHuit1?1:0});
    if(T>=tDeux0&&T<tPremiere0) ecrire(c,`2${NBSP}crêpes pareilles`,625,40,46*zoom(T,tDeux0,.4),'#495057');
    if(T>=tDeux0b){ ecrire(c,`2${NBSP}enfants`,C1,500,48*zoom(T,tDeux0b,.4),'#d9480f'); [0,1].forEach(i=>teteEnfantFr10PE(c,C1-50+i*100,580,36,['#4dabf7','#69db7c'][i])); }
    if(T>=tHuit0){ ecrire(c,`8${NBSP}enfants`,C2,500,48*zoom(T,tHuit0,.4),'#1971c2'); for(let i=0;i<8;i++) teteEnfantFr10PE(c,C2-150+(i%4)*100,i<4?565:635,30,['#4dabf7','#69db7c','#ff8787','#ffd43b'][i%4]); }
    if(T>=pa&&T>=tUn1) fractionE(c,1,T>=tDemi1?2:null,C1,70,64,{coul:'#212529',z:zoom(T,tUn1,.45)});
    if(T>=pa&&T>=tUn1b) fractionE(c,1,T>=tHuit1?8:null,C2,70,64,{coul:'#212529',z:zoom(T,tUn1b,.45)});
    tab.maj();
  }

  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quelle part est la plus grande ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Quelle part est la plus petite ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !');
  const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(1,10),tqa('A'),tqa('dixième')],[fracH(1,3),tqa('B'),tqa('tiers')],[fracH(1,6),tqa('C'),tqa('sixième')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Un tiers : on a partagé en moins de parts.'),ra('Les parts sont plus grosses.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH(1,10),tqb('A'),tqb('dixième')],[fracH(1,4),tqb('B'),tqb('quart')],[fracH(1,5),tqb('C'),tqb('cinquième')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[phraseE(`10${NBSP}parts, c'est le plus de parts.`,[tDix2,mr2('parts'),mr2('c\'est'),mr2('le'),mr2('plus'),mr2('de'),mr2('parts',2)]),rb.jusque('Chaque')('Chaque part est toute petite.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-regle')-.3,'Plus on partage,<br>plus c\'est petit !');
  return { clips,FIN,titre:'Les crêpes de la crêpière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pa,rg,si,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=rg&&T<si)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
