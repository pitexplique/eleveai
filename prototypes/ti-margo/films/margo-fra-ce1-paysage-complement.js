/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 12 : « Le champ du maraîcher » (micro ce1_fraction_complement_1), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-complement-paysage.json.
   Paul, le maraîcher, plante un champ de 4 rangs égaux : 3 rangs plantés, trois quarts. Le champ entier, c'est quatre quarts ;
   3/4 + 1/4 = 4/4 ; le champ entier, c'est un.
   Questions : 2/5 des salades récoltées, combien reste-t-il ? → A (trois cinquièmes) ; 5/8 arrosés, combien reste-t-il ? → C (trois huitièmes).
   ⭐ Fractions EMPILÉES (fractionE, et dans la carte). Pendant les questions et les réponses, les dessins restent à gauche (x < 480). Ceinture blanche.
   ============================================================ */

/* Paul, le maraîcher : chapeau de paille, salopette verte, bottes, un plant à la main ; (x, yBas) = les pieds */
function maraicherFr12PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#f1c27d';
  c.fillStyle='#2b8a3e'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#1b5e20'; c.beginPath(); c.roundRect(-38,-46,36,46,6); c.roundRect(2,-46,36,46,6); c.fill();
  c.strokeStyle='#f1c27d'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.06, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-36,-210,72,90,10); c.fill(); c.fillRect(-30,-250,12,44); c.fillRect(18,-250,12,44);
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-24,-212,5,0,7); c.arc(24,-212,5,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.stroke();
  /* le chapeau de paille */
  c.fillStyle='#f4d58d'; c.strokeStyle='#c9a227'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-310,62,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-326,32,22,0,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-32,-320,64,7);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  /* le plant dans la main */
  c.fillStyle='#8d5524'; c.beginPath(); c.roundRect(hx-14,hy-6,28,22,5); c.fill();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(hx-9,hy-20,9,16,-.5,0,7); c.ellipse(hx+9,hy-20,9,16,.5,0,7); c.fill();
  c.restore(); }
/* La brouette de plants */
function brouetteFr12PE(c,x,y){ c.save(); c.translate(x,y);
  c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-70,-10); c.lineTo(-120,-40); c.moveTo(60,-10); c.lineTo(60,40); c.stroke();
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(-80,-60); c.lineTo(90,-60); c.lineTo(60,0); c.lineTo(-60,0); c.closePath(); c.fill(); c.stroke();
  for(let k=0;k<4;k++){ const px=-50+k*36; c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(px-7,-74,8,14,-.5,0,7); c.ellipse(px+7,-74,8,14,.5,0,7); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(-10,20,22,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(-10,20,8,0,7); c.fill();
  c.restore(); }
/* Le ciel, le soleil, l'herbe */
function campagneFr12PE(c){ c.fillStyle='#e7f5ff'; c.fillRect(-140,-40,1340,800); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1010,70,46,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-140,640,1340,120); }
/* Un champ de n rangs égaux (de haut en bas) ; etat(i) = {sol:'terre'|'sec'|'mouille', plant:0..1, salade:0..1, lu:0..1} ;
   (x, y) = le centre, w × h ; traits de séparation épais */
function champFr12PE(c,x,y,w,h,n,etat,{z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z), W=w*k, H=h*k, x0=x-W/2, y0=y-H/2, rh=H/n;
  const SOL={terre:'#9c6644',sec:'#d4a373',mouille:'#5c3d1e'};
  for(let i=0;i<n;i++){ const e=etat(i), yy=y0+i*rh;
    c.fillStyle=SOL[e.sol||'terre']; c.fillRect(x0,yy,W,rh);
    if(e.lu>0){ c.fillStyle=`rgba(255,212,59,${.55*e.lu})`; c.fillRect(x0,yy,W,rh); }
    if(e.sol==='mouille'){ c.fillStyle='#74c0fc'; for(let m=0;m<5;m++){ const dx=x0+W*(m+.7)/5.4, dy=yy+rh*.3; c.beginPath(); c.moveTo(dx,dy-8); c.quadraticCurveTo(dx+8,dy+6,dx,dy+8); c.quadraticCurveTo(dx-8,dy+6,dx,dy-8); c.fill(); } }
    const np=6, rr=Math.min(rh*.36,W/np*.4);
    for(let m=0;m<np;m++){ const px=x0+W*(m+.5)/np, py=yy+rh*.58;
      if(e.plant>0){ const s=Math.min(1,e.plant); c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(px-rr*.35*s,py-rr*.3*s,rr*.28*s,rr*.55*s,-.5,0,7); c.ellipse(px+rr*.35*s,py-rr*.3*s,rr*.28*s,rr*.55*s,.5,0,7); c.fill(); }
      if(e.salade>0){ const s=Math.min(1,e.salade); c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(px,py-rr*.1,rr*.75*s,0,7); c.fill(); c.stroke();
        c.fillStyle='#b2f2bb'; c.beginPath(); c.arc(px,py-rr*.1,rr*.35*s,0,7); c.fill(); } } }
  c.strokeStyle='#3d2a14'; c.lineWidth=8; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0,y0+i*rh); c.lineTo(x0+W,y0+i*rh); } c.stroke();
  c.lineWidth=10; c.strokeRect(x0,y0,W,H); }
/* Une ligne de calcul de fractions EMPILÉES : items = ['f', num, den, tNum, tDen, {coulNum,coulDen,lueur}] ou ['s', signe, t, coul] */
function eqFr12PE(c,T,items,x0,y,taille,coul='#212529'){ let x=x0;
  items.forEach(it=>{ if(it[0]==='f'){ const [,n,d,tn,td,o={}]=it, w=Math.max(String(n).length,String(d).length)*taille*.62+taille*.3;
      if(T>=tn) fractionE(c,n,T>=td?d:null,x+w/2,y,taille,{coul,z:zoom(T,tn,.45),coulNum:o.coulNum||null,coulDen:o.coulDen||null,lueur:o.lueur||0}); x+=w+taille*.35; }
    else { const [,s,t]=it; if(T>=t) ecrire(c,s,x+taille*.35,y+taille*.04,taille*1.1*zoom(T,t,.4),it[3]||coul); x+=taille*1.05; } });
  return x; }

FILMS['complement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.325,'01-reste':6.715,'02-calcul':6.1,'03-un':5.065,'04-question':16.995,'04b-reponse':7.64,
    '05-question':16.445,'05b-reponse':6.725,'06-appris':8.485,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-reste':1.2,'02-calcul':1.2,'03-un':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,re,ca,un,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPaul0=m0('Paul'), tChamp0=m0('champ'), tQuatre0=m0('quatre'), tRangs0=m0('rangs'), tPlante0=m0('planté',2), tTrois0=m0('trois'), tTrois0b=m0('trois',2), tQuarts0=m0('quarts');
  const m1=(w,n=1)=>mot('01-reste',w,n), tCombien1=m1('Combien'), tEntier1=m1('entier'), tQuatre1=m1('quatre'), tQuarts1=m1('quarts');
  const m2=(w,n=1)=>mot('02-calcul',w,n), tTrois2=m2('Trois'), tQuarts2=m2('quarts'), tPlus2=m2('plus'), tUn2=m2('un'), tQuart2=m2('quart'), tQuatre2=m2('quatre'), tQuarts2b=m2('quarts',2), tReste2=m2('reste'), tUn2b=m2('un',2);
  const m3=(w,n=1)=>mot('03-un',w,n), tEntier3=m3('entier'), tUn3=m3('un'), tTrois3=m3('Trois'), tQuarts3=m3('quarts'), tEt3=m3('et'), tUn3b=m3('un',2), tQuart3=m3('quart'), tFont3=m3('font'), tUn3c=m3('un',3);
  const mq1=(w,n=1)=>mot('04-question',w,n), tRecolteQ1=mq1('récolté'), tDeuxQ1=mq1('deux'), tCinqQ1=mq1('cinquièmes'), tSaladesQ1=mq1('salades'), tCombienQ1=mq1('Combien');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCinq1r=mr1('Cinq'), tCinqi1r=mr1('cinquièmes'), tDeux1r=mr1('deux'), tReste1r=mr1('reste'), tTrois1r=mr1('trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tArroseQ2=mq2('arrosé'), tCinqQ2=mq2('cinq'), tHuitQ2=mq2('huitièmes'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCinq2r=mr2('Cinq'), tPlus2r=mr2('plus'), tTrois2r=mr2('trois'), tHuit2r=mr2('huit'), tReste2r=mr2('reste'), tTrois2rb=mr2('trois',2), tHuiti2r=mr2('huitièmes');
  const mA=(w,n=1)=>mot('06-appris',w,n), tToutesA=mA('toutes'), tManqueA=mA('manque');
  const finTitre=tPaul0-.08;

  const VERT='#2b8a3e', ORANGE='#e8590c';
  const pousse=(T,t0)=>douxE(entreE(T,t0,t0+.5));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 3/4 + 1/4 = 1 */
      eqFr12PE(c,T,[['f',3,4,ap+.1,ap+.1],['s','+',ap+.1,CRAIE.blanc],['f',1,4,ap+.1,ap+.1,{coulNum:'#ffa94d',coulDen:'#ffa94d'}],['s','=',ap+.1,CRAIE.blanc],['s','1',ap+.1,CRAIE.ok]],270,230,100,CRAIE.blanc);
      if(T>=tToutesA) ecrire(c,'le tout, c\'est toutes les parts',528,430,56*zoom(T,tToutesA,.4),CRAIE.ok);
      if(T>=tManqueA) ecrire(c,'ce qui manque pour faire le tout',528,550,56*zoom(T,tManqueA,.4),'#ffa94d');
      tab.maj(); return; }

    campagneFr12PE(c);
    if(T>=q2){ /* question 2 : 8 rangs, 5 arrosés (sombres), 3 secs */
      const enR=T>=r2, arr=i=>i<5?entreE(T,tCinqQ2+i*.12,tCinqQ2+i*.12+.3):0;
      champFr12PE(c,240,262,400,380,8,i=>({sol:arr(i)>.5?'mouille':'sec',plant:1,lu:enR&&T>=tTrois2r&&i>=5?1:0}));
      if(!enR){ if(T>=tArroseQ2) ecrire(c,'arrosé',85,560,44*zoom(T,tArroseQ2,.4),'#1864ab');
        eqFr12PE(c,T,[['f',5,8,tCinqQ2,tHuitQ2]],195,560,64);
        if(T>=tCombienQ2){ ecrire(c,'reste',340,560,44*zoom(T,tCombienQ2,.4),ORANGE); rondNombreE(c,'?',447,560,31,{z:zoom(T,tCombienQ2,.5),coul:'#e67700'}); } }
      else eqFr12PE(c,T,[['f',5,8,tCinq2r,tHuit2r],['s','+',tPlus2r],['f',3,8,tTrois2r,tHuit2r,{coulNum:ORANGE,lueur:T>=tReste2r?.8:0}],['s','=',tHuit2r],['f',8,8,tHuit2r,tHuit2r]],25,562,68);
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 5 rangs de salades, 2 récoltés */
      const enR=T>=r1, rec=i=>i<2?entreE(T,tDeuxQ1+i*.25,tDeuxQ1+i*.25+.35):0;
      champFr12PE(c,240,262,400,380,5,i=>({sol:'terre',salade:1-rec(i),lu:enR&&T>=tTrois1r&&i>=2?1:0}));
      if(!enR){ if(T>=tRecolteQ1) ecrire(c,'récolté',85,560,44*zoom(T,tRecolteQ1,.4),'#495057');
        eqFr12PE(c,T,[['f',2,5,tDeuxQ1,tCinqQ1]],195,560,64);
        if(T>=tCombienQ1){ ecrire(c,'reste',340,560,44*zoom(T,tCombienQ1,.4),ORANGE); rondNombreE(c,'?',447,560,31,{z:zoom(T,tCombienQ1,.5),coul:'#e67700'}); } }
      else eqFr12PE(c,T,[['f',2,5,tDeux1r,tDeux1r],['s','+',tTrois1r],['f',3,5,tTrois1r,tTrois1r,{coulNum:ORANGE,lueur:T>=tTrois1r?.8:0}],['s','=',tCinq1r],['f',5,5,tCinq1r,tCinqi1r]],25,562,68);
      tab.maj(); return; }

    if(T>=re){ /* le rang qui reste, puis 3/4 + 1/4 = 4/4, puis le champ entier = 1 */
      const nu=i=>i===3, cligne=T<ca?(.5+.5*Math.sin((T-re)*5)):0, plante3=T>=ca?pousse(T,tUn2):0;
      champFr12PE(c,300,370,440,440,4,i=>({sol:'terre',plant:nu(i)?plante3:1,lu:nu(i)?(T<ca?cligne:(T<un&&T>=tReste2?.9:0)):(T>=un&&T>=tEntier3?.6:0)}));
      if(T<ca){
        if(T>=tCombien1) rondNombreE(c,'?',300,370+165,40,{z:zoom(T,tCombien1,.5),coul:'#e67700'});
        if(T>=tEntier1) ecrire(c,'le champ entier',800,200,52*zoom(T,tEntier1,.4),VERT);
        if(T>=tQuatre1) fractionE(c,4,T>=tQuarts1?4:null,800,380,96,{coul:VERT,z:zoom(T,tQuatre1,.45)}); }
      else if(T<un){
        eqFr12PE(c,T,[['f',3,4,tTrois2,tQuarts2],['s','+',tPlus2],T>=tUn2?['f',1,4,tUn2,tQuart2,{coulNum:ORANGE,coulDen:ORANGE,lueur:T>=tReste2?.8:0}]:['f','?','?',tPlus2,tPlus2,{coulNum:'#e67700',coulDen:'#e67700'}],['s','=',tQuatre2],['f',4,4,tQuatre2,tQuarts2b,{coulNum:VERT,coulDen:VERT}]],545,330,72);
        if(T>=tReste2){ const zr=zoom(T,tReste2,.4); ecrire(c,'il reste un quart',760,545,48*zr,ORANGE); ecrire(c,'à planter',760,605,48*zr,ORANGE); } }
      else {
        eqFr12PE(c,T,[['f',4,4,un+.05,un+.05,{coulNum:VERT,coulDen:VERT}],['s','=',tUn3],['s','1',tUn3,VERT]],640,230,90);
        eqFr12PE(c,T,[['f',3,4,tTrois3,tQuarts3],['s','+',tEt3],['f',1,4,tUn3b,tQuart3,{coulNum:ORANGE,coulDen:ORANGE}],['s','=',tFont3],['s','1',tUn3c,VERT]],555,500,64); }
      tab.maj(); return; }

    /* Paul, sa brouette et le champ de 4 rangs : il en a planté trois, trois quarts */
    if(T>=tPaul0-.3) maraicherFr12PE(c,70,705,1.5,{T,tend:T>=tPlante0?1:0});
    if(T>=tPaul0) brouetteFr12PE(c,265,650);
    if(T>=tChamp0-.2) champFr12PE(c,570,360,440,440,4,i=>({sol:'terre',plant:i<3&&T>=tTrois0?pousse(T,tTrois0+i*.18):0,lu:T>=tQuatre0&&T<tPlante0?.5:0}),{z:zoom(T,tChamp0-.2,.45)});
    if(T>=tQuatre0) ecrire(c,`4${NBSP}rangs`,570,90,56*zoom(T,tQuatre0,.4),'#495057');
    if(T>=tTrois0b) fractionE(c,3,T>=tQuarts0?4:null,885,360,90,{coul:VERT,z:zoom(T,tTrois0b,.45)});
    tab.maj();
  }

  const fracH=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle;font-size:.82em"><span>${n}</span><span style="border-top:6px solid currentColor;min-width:1.1em;text-align:center">${d}</span></span>`;

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Paul a récolté deux cinquièmes des salades.'),qa('Combien reste-t-il à récolter ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Il a arrosé'),qb('cinq huitièmes'),qb('du champ.'),qb('Combien reste-t-il à arroser ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[fracH(3,5),tqa('A',3),tqa('cinquièmes',2)],[fracH(2,5),tqa('B'),tqa('cinquièmes',3)],[fracH(5,5),tqa('C'),tqa('cinquièmes',4)]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Cinq cinquièmes, c\'est tout.'),ra('Il en a'),ra('récolté deux ;'),ra('il en reste trois.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH(5,8),tqb('A',3),tqb('huitièmes',2)],[fracH(8,5),tqb('B'),tqb('cinquièmes')],[fracH(3,8),tqb('C'),tqb('huitièmes',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Cinq plus trois, huit.'),rb('Il reste trois huitièmes.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-calcul')-.3,'Ce qui manque<br>pour faire un');
  return { clips,FIN,titre:'Le champ du maraîcher',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,re,ca,un,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=un)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
