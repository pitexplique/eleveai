/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 03 : « Le potager de la jardinière » (micro ce1_fraction_quart), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-quart-paysage.json.
   Léonie, la jardinière, partage son potager carré en quatre parts égales : carottes, salades, tomates, fraises.
   Chaque part est un quart (1 en haut, 4 en bas) ; trois parcelles : trois quarts.
   Questions : le potager dont la part coloriée est un quart → A ; combien de quarts dans le potager entier → B (quatre).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp3=' ';
/* Léonie, la jardinière : salopette verte, chapeau de paille, arrosoir ; (x, yBas) = les pieds (≈ 350 px à s = 1) */
function jardiniereFp3E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#2b8a3e'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#ffd43b'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05, hx=38+82*Math.sin(a), hy=-235+82*Math.cos(a); c.beginPath(); c.moveTo(38,-235); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle='#ffd43b'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-38,-200,76,80,[6,6,0,0]); c.fill(); c.fillRect(-38,-135,76,12);
  c.strokeStyle='#2f9e44'; c.lineWidth=8; c.beginPath(); c.moveTo(-30,-200); c.lineTo(-24,-250); c.moveTo(30,-200); c.lineTo(24,-250); c.stroke();
  /* l'arrosoir, dans la main gauche */
  c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-110,-170,58,52,8); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-108,-160); c.lineTo(-150,-196); c.stroke(); c.beginPath(); c.arc(-81,-178,16,Math.PI,0); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-30,-270,12,0,7); c.arc(30,-270,12,0,7); c.fill();
  c.fillStyle='#f4d58d'; c.strokeStyle='#b08950'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-312,70,16,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-322,36,26,0,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.fillStyle='#e64980'; c.fillRect(-36,-324,72,9);
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#5c1d1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une carotte plantée (on voit le haut orange et les fanes) */
function caroteFp3(c,x,y,s){ c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(x-12*s,y); c.lineTo(x+12*s,y); c.lineTo(x,y+30*s); c.closePath(); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=5*s; c.lineCap='round'; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*26*s,y-Math.cos(a)*30*s); c.stroke(); } c.lineCap='butt'; }
function tomateFp3(c,x,y,s){ c.strokeStyle='#2f9e44'; c.lineWidth=5*s; c.beginPath(); c.moveTo(x,y+30*s); c.lineTo(x,y-34*s); c.stroke();
  c.fillStyle='#e03131'; for(const [u,v] of [[-12,-10],[12,4],[-8,18]]){ c.beginPath(); c.arc(x+u*s,y+v*s,11*s,0,7); c.fill(); } }
function salade3(c,x,y,s){ c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=3*s; for(const [u,v,r] of [[0,0,24],[-12,-6,16],[12,-6,16],[0,-14,14]]){ c.beginPath(); c.arc(x+u*s,y+v*s,r*s,0,7); c.fill(); c.stroke(); } }
/* Le potager vu d'en haut : un carré de terre en 2 × 2 parcelles égales, avec des cordeaux ; (x, y) = le centre, w = le côté ;
   vu[i] = 0 → 1 : la parcelle i (0 carottes, 1 salades, 2 tomates, 3 fraises) est plantée ; lu[i] : elle s'éclaire */
function potagerFp3(c,x,y,w,{vu=[1,1,1,1],lu=[0,0,0,0]}={}){ const h=w/2, x0=x-w/2, y0=y-w/2;
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x0-14,y0-14,w+28,w+28,18); c.fill();
  for(let i=0;i<4;i++){ const px=x0+(i%2)*h, py=y0+Math.floor(i/2)*h;
    c.fillStyle='#6b4a2b'; c.fillRect(px+5,py+5,h-10,h-10);
    if(lu[i]>0){ c.fillStyle=`rgba(255,212,59,${.55*lu[i]})`; c.fillRect(px+5,py+5,h-10,h-10); }
    if(vu[i]>0){ const s=h/240*Math.min(1.15,vu[i]); for(let a=0;a<3;a++) for(let b=0;b<3;b++){ const cx=px+h*(a+.5)/3, cy=py+h*(b+.5)/3;
      if(i===0) caroteFp3(c,cx,cy,s*1.2); else if(i===1) salade3(c,cx,cy,s*1.3); else if(i===2) tomateFp3(c,cx,cy,s*1.2); else fraiseCraie(c,cx,cy,28*s,1); } } }
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.moveTo(x,y0-14); c.lineTo(x,y0+w+14); c.moveTo(x0-14,y); c.lineTo(x0+w+14,y); c.stroke();
  c.fillStyle='#e9c46a'; for(const [u,v] of [[x,y0-14],[x,y0+w+14],[x0-14,y],[x0+w+14,y]]){ c.beginPath(); c.arc(u,v,9,0,7); c.fill(); } }
/* Un petit potager des questions : un rectangle de terre partagé en parts R = [[x0,y0,x1,y1] en 0..1], la part n° p coloriée */
function petitPotagerFp3(c,x,y,w,h,R,p,{z=1,lueur=0,pale=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); w*=k; h*=k; const x0=x-w/2, y0=y-h/2;
  c.save(); c.globalAlpha=1-.65*pale;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x0-18,y0-18,w+36,h+36,22); c.fill(); }
  c.fillStyle='#8a5a2b'; c.fillRect(x0,y0,w,h);
  R.forEach(([a,b,cc,d],i)=>{ c.fillStyle=i===p?'#8ce99a':'#6b4a2b'; c.fillRect(x0+a*w+4,y0+b*h+4,(cc-a)*w-8,(d-b)*h-8);
    if(i===p){ c.fillStyle='#2b8a3e'; for(let u=.25;u<1;u+=.5) for(let v=.25;v<1;v+=.5){ c.beginPath(); c.arc(x0+(a+(cc-a)*u)*w,y0+(b+(d-b)*v)*h,Math.min((cc-a)*w,(d-b)*h)*.12,0,7); c.fill(); } } });
  c.strokeStyle='#f8f9fa'; c.lineWidth=6; R.forEach(([a,b,cc,d])=>c.strokeRect(x0+a*w,y0+b*h,(cc-a)*w,(d-b)*h));
  c.restore(); }
function svgPotagerFp3(R,p){ return `<svg width="56" height="80" viewBox="0 0 56 80" style="vertical-align:middle"><rect x="2" y="2" width="52" height="76" fill="#8a5a2b"/>`+
  R.map(([a,b,cc,d],i)=>`<rect x="${(2+a*52).toFixed(1)}" y="${(2+b*76).toFixed(1)}" width="${((cc-a)*52).toFixed(1)}" height="${((d-b)*76).toFixed(1)}" fill="${i===p?'#8ce99a':'#6b4a2b'}" stroke="#f8f9fa" stroke-width="3"/>`).join('')+'</svg>'; }

FILMS['quart']=function(outils){
  const DUR={'00-accroche':10.87,'01-quart':6.76,'02-ecrire':3.45,'03-trois-quarts':4.245,'04-question':9.985,'04b-reponse':8.765,
    '05-question':12.005,'05b-reponse':4.56,'06-appris':6.025,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-quart':1.2,'02-ecrire':1.2,'03-trois-quarts':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,qu,ec,tq3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .choix svg{width:62px;height:88px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLeonie0=m0('Léonie'), tPotager0=m0('potager'), tQuatre0=m0('quatre'), tEgales0=m0('égales'),
    tCar0=m0('carottes'), tSal0=m0('salades'), tTom0=m0('tomates'), tFra0=m0('fraises');
  const m1=(w,n=1)=>mot('01-quart',w,n), tChaque1=m1('Chaque'), tQuart1=m1('quart'), tUne1=m1('une'), tQuatre1=m1('quatre');
  const m2=(w,n=1)=>mot('02-ecrire',w,n), tUn2=m2('un',2), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-trois-quarts',w,n), tTrois3=m3('trois'), tTrois3b=m3('Trois',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tQuart1r=mr1('quart'), tLeB1=mr1('Le'), tPas1=mr1('pas');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQuartsQ2=mq2('quarts'), tEntierQ2=mq2('entier');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tQuatre2r=mr2('Quatre'), tEntier2=mr2('entier');
  const mA=(w,n=1)=>mot('06-appris',w,n), tQuartA=mA('quart'), tQuatreA=mA('Quatre'), tToutA=mA('tout');
  const finTitre=tLeonie0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const POTS=[[[0,0,.5,.5],[.5,0,1,.5],[0,.5,.5,1],[.5,.5,1,1]],[[0,0,.75,.7],[.75,0,1,.7],[0,.7,.4,1],[.4,.7,1,1]],[[0,0,1,.5],[0,.5,1,1]]];
  const PRIS=[3,0,1], PX=[85,240,395], PW=120, PH=300, PY=360;

  function jardin(c){ c.fillStyle='#e7f5ff'; c.fillRect(-170,0,1396,720); c.fillStyle='#b2f2bb'; c.fillRect(-170,520,1396,200); }
  const fracBoite=(c,x,y,num,den,t,{taille=110,coulNum=CRAIE.jaune,coulDen='#74c0fc'}={})=>{ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(x-taille*1.05,y-taille*1.75,taille*2.1,taille*3.5,taille*.3); c.fill();
    fractionE(c,num,den,x,y,taille,{coul:CRAIE.blanc,coulNum,coulDen,z:t}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      jardin(c); potagerFp3(c,300,360,400,{lu:T>=tQuatreA?[1,1,1,1]:[0,0,0,1]});
      if(T>=tQuartA) fracBoite(c,700,300,1,4,zz(T,tQuartA),{taille:80});
      if(T>=tQuatreA) ecrire(c,'4 quarts = 1',740,600,72*zz(T,tQuatreA),'#c92a2a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : combien de quarts dans le potager entier ? */
      jardin(c);
      const lu=[0,1,2,3].map(i=>T>=r2&&T>=tQuatre2r-.4+i*.25?1:0);
      potagerFp3(c,240,330,400,{lu});
      if(T<r2&&T>=tQuartsQ2){ bandeauE(c,240,640,360,100,1); ecrire(c,`?${NBp3}quarts`,240,642,64*zz(T,tQuartsQ2),'#ffa94d'); }
      if(T>=r2&&T>=tQuatre2r) [0,1,2,3].forEach(i=>{ if(lu[i]) rondNombreE(c,String(i+1),240+(i%2?100:-100),330+(i<2?-100:100),40,{coul:CRAIE.ok}); });
      if(T>=r2&&T>=tEntier2){ bandeauE(c,240,640,460,100,1); ecrire(c,'4 quarts = 1',240,642,62*zz(T,tEntier2),CRAIE.ok); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois potagers, une part coloriée sur chacun */
      jardin(c); const lu=T>=r1&&T>=tA1, revB=T>=r1&&T>=tLeB1;
      [tAq1,tBq1,tCq1].forEach((t,i)=>{ const tp=q1+.3+i*.15; if(T<tp) return;
        petitPotagerFp3(c,PX[i],PY,PW,PH,POTS[i],PRIS[i],{z:zz(T,tp),lueur:lu&&i===0?1:0,pale:lu&&i!==0&&!(i===1&&revB)?1:0});
        if(T>=t) rondNombreE(c,'ABC'[i],PX[i],600,48,{z:zz(T,t),coul:lu&&i===0?CRAIE.ok:CRAIE.jaune}); });
      if(T>=r1&&T>=tQuart1r){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(15,10,140,180,22); c.fill(); fractionE(c,1,4,85,100,58,{coul:CRAIE.ok,z:zz(T,tQuart1r)}); }
      if(revB&&T>=tPas1){ { const u=entreE(T,tPas1,tPas1+.5), a=75, X0=PX[1]; c.lineCap='round'; for(const [w,col] of [[24,'#fff'],[13,'#c92a2a']]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(X0-a,PY-a); c.lineTo(X0-a+2*a*Math.min(1,u*2),PY-a+2*a*Math.min(1,u*2)); if(u>.5){ const v=(u-.5)*2; c.moveTo(X0+a,PY-a); c.lineTo(X0+a-2*a*v,PY-a+2*a*v); } c.stroke(); } c.lineCap='butt'; } }
      tab.maj(); return; }

    if(T>=tq3){ /* trois parcelles : trois quarts */
      jardin(c); potagerFp3(c,300,360,420,{lu:[T>=tTrois3?1:0,T>=tTrois3+.25?1:0,T>=tTrois3+.5?1:0,0]});
      if(T>=tTrois3b) fracBoite(c,780,360,3,4,zz(T,tTrois3b));
      tab.maj(); return; }

    if(T>=ec){ /* un quart s'écrit : un en haut, quatre en bas */
      jardin(c); potagerFp3(c,300,360,420,{lu:[0,0,0,1]});
      fracBoite(c,780,360,T>=tUn2?1:null,T>=tQuatre2?4:null,1);
      if(T>=tUn2) ecrire(c,'en haut',780,120,52*zz(T,tUn2),'#e67700');
      if(T>=tQuatre2) ecrire(c,'en bas',780,610,52*zz(T,tQuatre2),'#1864ab');
      tab.maj(); return; }

    if(T>=qu){ /* chaque part est un quart ; la parcelle des fraises s'éclaire */
      jardin(c); potagerFp3(c,300,360,420,{lu:[0,0,0,T>=tQuart1?1:0]});
      if(T>=tQuart1){ bandeauE(c,780,250,420,110,1); ecrire(c,'un quart',780,252,66*zz(T,tQuart1),'#ffa94d'); }
      if(T>=tUne1){ bandeauE(c,780,450,420,170,1); ecrire(c,'1 part',780,410,62*zz(T,tUne1),CRAIE.blanc); }
      if(T>=tQuatre1) ecrire(c,'sur 4',780,490,62*zz(T,tQuatre1),CRAIE.jaune);
      tab.maj(); return; }

    /* le potager : Léonie, le carré de terre, quatre parcelles plantées une à une */
    jardin(c);
    if(T>=tLeonie0-.3) jardiniereFp3E(c,150,705,1.6,{T,tend:T>=tPotager0?1:0});
    if(T>=tPotager0) potagerFp3(c,640,350,460,{vu:[zz(T,tCar0),zz(T,tSal0),zz(T,tTom0),zz(T,tFra0)]});
    if(T>=tQuatre0) rondNombreE(c,'4',960,90,52,{z:zz(T,tQuatre0)});
    if(T>=tEgales0){ bandeauE(c,640,650,440,90,1); ecrire(c,`4${NBp3}parts égales`,640,652,56*zz(T,tEgales0),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Sur quel potager la part coloriée'),qa('est-elle un quart ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Combien de quarts'),qb('dans le potager entier ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse A !'); const rep1=[phraseE(`4${NBp3}parts égales, une coloriée${NBp3}:`,[mr1('Quatre'),mr1('égales'),mr1('une'),mr1('coloriée')]),ra.jusque('un')('un quart.')];
  rb('Réponse B !'); const rep2=[phraseE(`4${NBp3}quarts font le potager entier.`,[tQuatre2r,mr2('font'),mr2('le'),mr2('potager'),tEntier2])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[0,1,2].map(i=>[svgPotagerFp3(POTS[i],PRIS[i]),tqa('ABC'[i]),tqa('ABC'[i])]),
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A'),tqb('deux')],['4',tqb('B'),tqb('quatre')],['1',tqb('C'),tqb('un')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-quart')-.3,'Un quart');
  return { clips,FIN,titre:'Le potager de la jardinière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,qu,ec,tq3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tq3&&T>=tTrois3b)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
