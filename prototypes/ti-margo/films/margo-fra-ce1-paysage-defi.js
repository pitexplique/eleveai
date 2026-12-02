/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 13 : « Les défis du glacier » (micro ce1_fraction_defi), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-defi-paysage.json.
   Léon, le glacier : un bac de glace à la fraise en 4 parts égales ; deux quarts, c'est la moitié : 2/4 = 1/2.
   Coupé en six : la moitié, c'est trois sixièmes. Les trois bacs côte à côte : la même quantité, plusieurs écritures.
   Questions : combien de sixièmes font un tiers ? → B (deux) ; la moitié d'un bac de 8 parts ? → A (quatre).
   ⭐ Fractions EMPILÉES (fractionE). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Léon, le glacier : casquette rayée rouge et blanc, blouse blanche, une cuillère à glace ; (x, yBas) = les pieds */
function glacierFr13PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.06, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#f06595'; c.beginPath(); c.roundRect(-30,-180,60,70,8); c.fill();
  c.fillStyle='#868e96'; for(const yy of [-232,-212,-192]){ c.beginPath(); c.arc(0,yy,4,0,7); c.fill(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.stroke();
  /* la casquette rayée */
  c.save(); c.beginPath(); c.arc(0,-298,37,Math.PI,2*Math.PI); c.closePath(); c.clip();
  for(let k=-5;k<5;k++){ c.fillStyle=k%2?'#e03131':'#ffffff'; c.fillRect(k*9,-340,9,50); } c.restore();
  c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-298,37,Math.PI,2*Math.PI); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(10,-304,52,10,5); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* la cuillère à glace et sa boule */
  c.strokeStyle='#868e96'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+4,hy-46); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f783ac'; c.beginPath(); c.arc(hx+4,hy-62,20,0,7); c.fill(); c.strokeStyle='#c2255c'; c.lineWidth=3; c.stroke();
  c.restore(); }
/* Le chariot de glaces au soleil (le bac est posé dessus) */
function chariotFr13PE(c,x,y,w){ c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y,w,150,14); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; c.fillRect(x-w/2+10,y+60,w-20,14);
  for(const dx of [-w/2+70,w/2-70]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(x+dx,y+165,30,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x+dx,y+165,11,0,7); c.fill(); } }
function soleilFr13PE(c){ c.fillStyle='#fff9db'; c.fillRect(-140,-40,1340,800); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1010,70,46,0,7); c.fill();
  c.fillStyle='#ced4da'; c.fillRect(-140,660,1340,100); }
/* Un bac de glace en n parts égales : bord en métal, parts coloriées = pris (nombre ou fonction) ; recoupe = traits fins de recoupe en 2 ; moitie = trait de la moitié */
function bacFr13PE(c,x,y,w,h,n,pris,{fond='#fff0f6',coul='#f06595',bord='#a61e4d',z=1,lueur=0,recoupe=0,moitie=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), W=w*k, H=h*k;
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-W/2-16,y-H/2-16,W+32,H+32,16); c.fill(); c.stroke();
  bandePartsE(c,x,y,W,H,n,pris,{fond,coul,bord,lueur,rayon:8});
  if(recoupe>0){ c.save(); c.globalAlpha=Math.min(1,recoupe); c.strokeStyle=bord; c.lineWidth=5; c.setLineDash([14,10]); c.beginPath();
    for(let i=0;i<n;i++){ const xx=x-W/2+(i+.5)*W/n; c.moveTo(xx,y-H/2); c.lineTo(xx,y+H/2); } c.stroke(); c.restore(); }
  if(moitie>0){ c.save(); c.globalAlpha=Math.min(1,moitie); c.strokeStyle='#f59f00'; c.lineWidth=10; c.setLineDash([22,14]); c.beginPath(); c.moveTo(x,y-H/2-40); c.lineTo(x,y+H/2+40); c.stroke(); c.restore(); } }
/* Une ligne de calcul de fractions EMPILÉES : items = ['f', num, den, tNum, tDen, {coulNum,coulDen,lueur}] ou ['s', signe, t, coul] */
function eqFr13PE(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
  items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td,o={}]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
      if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45),coulNum:o.coulNum||null,coulDen:o.coulDen||null,lueur:o.lueur||0}); x+=w+taille*.35; }
    else { const [,s,t]=it; if(T>=t) ecrire(c,s,x+taille*.35,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=taille*1.05; } });
  return x; }

FILMS['defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.885,'01-demi':7.05,'02-sixiemes':6.665,'03-astuce':6.34,'04-question':11.92,'04b-reponse':8.16,
    '05-question':16.825,'05b-reponse':8.065,'06-appris':8.41,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-demi':1.2,'02-sixiemes':1.2,'03-astuce':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,si,as,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLeon0=m0('Léon'), tBac0=m0('bac'), tQuatre0=m0('quatre'), tParts0=m0('parts'), tDeux0=m0('deux'), tQuarts0=m0('quarts'), tUn0=m0('un',2), tDemi0=m0('demi');
  const m1=(w,n=1)=>mot('01-demi',w,n), tDeux1=m1('Deux'), tMoitie1=m1('moitié'), tDeux1b=m1('Deux',2), tQuarts1b=m1('quarts',2), tEgale1=m1('égale'), tUn1=m1('un'), tDemi1=m1('demi');
  const m2=(w,n=1)=>mot('02-sixiemes',w,n), tSix2=m2('six'), tMoitie2=m2('moitié'), tTrois2=m2('trois'), tTrois2b=m2('trois',2), tSixi2=m2('sixièmes');
  const m3=(w,n=1)=>mot('03-astuce',w,n), tMeme3=m3('même'), tPlus3=m3('plusieurs'), tDessin3=m3('dessin');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSixiQ1=mq1('sixièmes'), tUnQ1=mq1('un'), tTiersQ1=mq1('tiers');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tCoupe1=mr1('coupe'), tTrois1r=mr1('trois'), tChaque1=mr1('chaque'), tDeux1r=mr1('deux'), tUn1r=mr1('Un'), tTiers1r=mr1('tiers'), tDeux1rb=mr1('deux',2), tSixi1r=mr1('sixièmes');
  const mq2=(w,n=1)=>mot('05-question',w,n), tBacQ2=mq2('bac'), tHuitQ2=mq2('huit'), tPartsQ2=mq2('parts'), tVendQ2=mq2('vend'), tMoitieQ2=mq2('moitié');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tMoitie2r=mr2('moitié'), tQuatre2r=mr2('quatre'), tQuatre2rb=mr2('Quatre',2), tHuiti2r=mr2('huitièmes'), tCest2r=mr2('c\'est',2), tUn2r=mr2('un'), tDemi2r=mr2('demi');
  const mA=(w,n=1)=>mot('06-appris',w,n), tUnA=mA('un'), tDemiA=mA('demi'), tCestA=mA('c\'est'), tDeuxA=mA('deux'), tQuartsA=mA('quarts'), tOuA=mA('ou'), tTroisA=mA('trois'), tSixiA=mA('sixièmes'), tDessinA=mA('dessin');
  const finTitre=tLeon0-.08;

  const FRAISE='#f06595', VANILLE='#fcc419', VIOLET='#7048e8';
  const colorie=(T,t0,nb,pas=.15)=>i=>i<nb?entreE(T,t0+i*pas,t0+i*pas+.3):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 1/2 = 2/4 = 3/6, avec les trois bacs */
      eqFr13PE(c,T,[['f',1,2,tUnA,tDemiA],['s','=',tCestA,CRAIE.blanc],['f',2,4,tDeuxA,tQuartsA],['s','=',tOuA,CRAIE.blanc],['f',3,6,tTroisA,tSixiA]],270,230,96,CRAIE.blanc);
      [[2,tDemiA,1],[4,tQuartsA,2],[6,tSixiA,3]].forEach(([n,t,p],k)=>{ if(T>=t) bacFr13PE(c,200+k*328,500,270,130,n,p,{z:zoom(T,t,.45),lueur:T>=tDessinA?.6:0}); });
      tab.maj(); return; }

    soleilFr13PE(c);
    if(T>=q2){ /* question 2 : bac de vanille en 8 parts, la moitié vendue */
      const enR=T>=r2;
      if(T>=tBacQ2-.2) bacFr13PE(c,240,280,400,200,8,enR?colorie(T,tQuatre2r,4,.12):0,{fond:'#fff9db',coul:VANILLE,bord:'#e67700',z:zoom(T,tBacQ2-.2,.45),
        moitie:T>=tMoitieQ2?entreE(T,tMoitieQ2,tMoitieQ2+.3):0,lueur:enR&&T>=tDemi2r?.7:0});
      if(!enR){ if(T>=tHuitQ2) ecrire(c,`8${NBSP}parts`,240,85,52*zoom(T,tHuitQ2,.4),'#e67700');
        if(T>=tMoitieQ2) ecrire(c,'la moitié vendue',240,470,50*zoom(T,tMoitieQ2,.4),'#495057'); }
      else { if(T>=tQuatre2r) ecrire(c,`4${NBSP}parts`,240,85,52*zoom(T,tQuatre2r,.4),'#e67700');
        eqFr13PE(c,T,[['f',4,8,tQuatre2rb,tHuiti2r],['s','=',tCest2r],['f',1,2,tUn2r,tDemi2r]],95,575,76); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : un bac en 3 parts, recoupé en 6 ; un tiers éclairé */
      const enR=T>=r1, recoupe=enR?1:(T>=tSixiQ1?entreE(T,tSixiQ1,tSixiQ1+.4):0);
      bacFr13PE(c,240,260,400,200,3,T>=tTiersQ1?colorie(T,tTiersQ1,1):0,{coul:VIOLET,fond:'#f3f0ff',bord:'#5f3dc4',recoupe,lueur:enR&&T>=tCoupe1&&T<tChaque1?.7:0});
      if(enR&&T>=tSixi1r){ for(let k=0;k<2;k++) ecrire(c,String(k+1),240-200+(k+.5)*400/6,260,60*zoom(T,tDeux1rb+k*.12,.4),'#ffffff'); }
      if(!enR) eqFr13PE(c,T,[['f',1,3,tUnQ1,tTiersQ1],['s','=',tTiersQ1],['f','?',6,tSixiQ1,tSixiQ1,{coulNum:'#e67700'}]],95,560,76);
      else eqFr13PE(c,T,[['f',1,3,tUn1r,tTiers1r],['s','=',tTiers1r],T>=tDeux1rb?['f',2,6,tDeux1rb,tSixi1r,{coulNum:'#e67700',lueur:T>=tSixi1r?.8:0}]:['f','?',6,r1,r1,{coulNum:'#e67700'}]],95,560,76);
      tab.maj(); return; }

    if(T>=as){ /* les trois bacs côte à côte, la même moitié */
      [[2,1,'1','2',tMeme3],[4,2,'2','4',tMeme3+.25],[6,3,'3','6',tMeme3+.5]].forEach(([n,p,nu,dn,t],k)=>{ if(T>=t){ const x=190+k*338;
        bacFr13PE(c,x,300,270,150,n,p,{z:zoom(T,t,.45),lueur:T>=tDessin3?.6:0,moitie:1});
        fractionE(c,nu,dn,x,540,72,{coul:'#a61e4d',z:zoom(T,t,.45)}); } });
      if(T>=tPlus3) ecrire(c,'la même quantité',528,90,54*zoom(T,tPlus3,.4),'#495057');
      tab.maj(); return; }

    if(T>=si){ /* le bac coupé en six : la moitié, trois parts, trois sixièmes */
      chariotFr13PE(c,620,470,620);
      if(T>=tSix2-.2) bacFr13PE(c,620,340,540,200,6,T>=tTrois2?colorie(T,tTrois2,3):0,{z:zoom(T,tSix2-.2,.45),moitie:T>=tMoitie2?entreE(T,tMoitie2,tMoitie2+.3):0});
      if(T>=tSix2) ecrire(c,`6${NBSP}parts`,620,105,56*zoom(T,tSix2,.4),'#a61e4d');
      if(T>=tMoitie2) ecrire(c,'la moitié',160,250,50*zoom(T,tMoitie2,.4),'#e67700');
      if(T>=tTrois2b) eqFr13PE(c,T,[['f',3,6,tTrois2b,tSixi2],['s','=',tSixi2+.4],['f',1,2,tSixi2+.4,tSixi2+.4]],20,480,76);
      tab.maj(); return; }

    /* Léon, son chariot et le bac en 4 parts ; deux quarts, c'est la moitié */
    if(T<de&&T>=tLeon0-.3) glacierFr13PE(c,80,705,1.5,{T,tend:T>=tBac0?1:0});
    chariotFr13PE(c,620,470,620);
    const pris4=T>=de?2:(T>=tDeux0?colorie(T,tDeux0,2):0);
    if(T>=tBac0-.2) bacFr13PE(c,620,340,540,200,4,pris4,{z:zoom(T,tBac0-.2,.45),moitie:T>=de&&T>=tMoitie1?entreE(T,tMoitie1,tMoitie1+.3):0,lueur:T>=de&&T>=tDeux1&&T<tMoitie1?.7:0});
    if(T>=tQuatre0&&T<tDeux0) ecrire(c,`4${NBSP}parts`,620,105,56*zoom(T,tQuatre0,.4),'#a61e4d');
    if(T<de){ if(T>=tDeux0) eqFr13PE(c,T,[['f',2,4,tDeux0,tQuarts0],['s','=',tUn0],['f',1,2,tUn0,tDemi0],['s','?',tDemi0+.2,'#e67700']],470,110,64); }
    else {
      if(T>=tMoitie1) ecrire(c,'la moitié',620,105,56*zoom(T,tMoitie1,.4),'#e67700');
      if(T>=tDeux1b) eqFr13PE(c,T,[['f',2,4,tDeux1b,tQuarts1b],['s','=',tEgale1],['f',1,2,tUn1,tDemi1]],20,480,76); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Combien de sixièmes font un tiers ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Le bac de vanille a huit parts égales.'),qb('Léon en vend'),qb('la moitié.'),qb('Combien de parts vend-il ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['2',tqa('B'),tqa('deux')],['6',tqa('C'),tqa('six')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Je coupe le bac en trois, puis chaque part en deux.'),ra('Un tiers, c\'est deux sixièmes.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['4',tqb('A',2),tqb('quatre')],['2',tqb('B'),tqb('deux')],['8',tqb('C'),tqb('huit',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('La moitié de huit parts, c\'est quatre parts.'),rb('Quatre huitièmes, c\'est un demi.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-astuce')-.3,'Un demi,<br>c\'est deux quarts');
  return { clips,FIN,titre:'Les défis du glacier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,si,as,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=de&&T>=tEgale1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
