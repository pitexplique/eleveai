/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — PAYSAGE 08 : « La craie de la couturière » (micro ce1_longueur_tracer), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-tracer-paysage.json.
   Rose, la couturière, trace à la craie sur le tissu : un point en face du 0, un point en face du 8, je relie le long de la règle.
   Questions : quel trait fait 6 cm ? → A (du 0 au 6 ; le B part du 1 : 5 cm) ; partir du 2 pour 4 cm → B (sur le 6).
   Questions : trois règles l'une sous l'autre (une règle côte à côte serait trop petite), la lettre à gauche ; tout à x < 480. Ceinture blanche.
   ============================================================ */

const TISSU_LM8='#4dabf7', CRAIE_LM8='#ffffff';
/* Rose, la couturière : robe rose, mètre ruban jaune autour du cou ; (x, yBas) = les pieds ; tend (0 → 1) tend le bras droit */
function couturiereLm8PE(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69';
  c.fillStyle=PEAU; c.fillRect(-26,-120,20,110); c.fillRect(6,-120,20,110);
  c.fillStyle='#862e9c'; c.beginPath(); c.roundRect(-34,-18,32,18,6); c.roundRect(2,-18,32,18,6); c.fill();
  c.strokeStyle='#f783ac'; c.lineWidth=17; c.lineCap='round';
  const a=.35+tend*1.1+Math.sin(T*2.2)*.05, hx=38+82*Math.sin(a), hy=-232+82*Math.cos(a);
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-56,-150); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-56,-148,10,0,7); c.arc(hx,hy,10,0,7); c.fill();
  /* la robe */
  c.fillStyle='#f06595'; c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-252); c.lineTo(40,-252); c.lineTo(62,-110); c.lineTo(-62,-110); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const [dx,dy] of [[-20,-200],[18,-170],[-8,-140],[30,-130],[-34,-125]]){ c.beginPath(); c.arc(dx,dy,5,0,7); c.fill(); }
  /* le mètre ruban autour du cou */
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=2;
  for(const sx of [-1,1]){ c.beginPath(); c.roundRect(sx*22-7,-256,14,120,3); c.fill(); c.stroke();
    c.strokeStyle='#495057'; for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(sx*22-7,-246+k*14); c.lineTo(sx*22-1,-246+k*14); c.stroke(); } c.strokeStyle='#e67700'; }
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  /* les cheveux en chignon */
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-296,37,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.beginPath(); c.arc(0,-334,17,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un rouleau de tissu debout : (x, yBas), w, h, couleur */
function rouleauLm8PE(c,x,yBas,w,h,coul,bord){ c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,8); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-w/2+6,yBas-h+6,8,h-12);
  c.fillStyle=bord; c.beginPath(); c.ellipse(x,yBas-h,w/2,7,0,0,7); c.fill(); }
/* La craie plate de couturière (un triangle blanc) */
function craieLm8PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(-.3); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-34,22); c.lineTo(34,22); c.lineTo(0,-30); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un point de craie */
function pointLm8PE(c,x,y,z=1,coul=CRAIE_LM8){ if(z<=0) return; const k=Math.min(1.3,z); c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.arc(x,y,18*k,0,7); c.fill();
  c.fillStyle=coul; c.beginPath(); c.arc(x,y,9*k,0,7); c.fill(); }
/* Un trait de craie de xa à xb (u 0→1) */
function traitLm8PE(c,xa,xb,y,u=1,coul=CRAIE_LM8,lw=9){ if(u<=0) return; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(xa,y); c.lineTo(xa+(xb-xa)*Math.min(1,u),y); c.stroke(); c.lineCap='butt'; }
/* Le fond : un grand tissu bleu sur la table */
function tissuLm8PE(c){ c.fillStyle='#f3d9fa'; c.fillRect(-170,-40,1396,800);
  c.fillStyle=TISSU_LM8; c.fillRect(-170,40,1396,640); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=3;
  for(let x=-160;x<1230;x+=34){ c.beginPath(); c.moveTo(x,40); c.lineTo(x+60,680); c.stroke(); } }

/* La règle de ce film : comme regleME (le 0 un peu après le bord), mais plus HAUTE et avec de GRANDS nombres (lisibles projetés) */
function regleLm8PE(c,x0,yH,pas,{n=10,z=1,lueurs={},cases=[]}={}){ if(z<=0) return;
  const h=pas*1.75, m=pas*.6, k=Math.min(1.1,z), cx=x0+n*pas/2, cy=yH+h/2;
  c.save(); c.translate(cx,cy); c.scale(k,k); c.translate(-cx,-cy);
  c.fillStyle='rgba(0,0,0,.28)'; c.beginPath(); c.roundRect(x0-m+7,yH+9,n*pas+2*m,h,12); c.fill();
  c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=4; c.beginPath(); c.roundRect(x0-m,yH,n*pas+2*m,h,12); c.fill(); c.stroke();
  for(const [a,b,u] of cases){ const w=(b-a)*pas*Math.max(0,Math.min(1,u??1)); if(w>0){ c.fillStyle='rgba(255,212,59,.6)'; c.fillRect(x0+a*pas,yH+3,w,h-6); } }
  c.strokeStyle='#343a40';
  for(let i=0;i<=n*2;i++){ const x=x0+i*pas/2, L=i%2===0?pas*.55:pas*.3; c.lineWidth=i%2===0?4:2.5; c.beginPath(); c.moveTo(x,yH); c.lineTo(x,yH+L); c.stroke(); }
  for(let i=0;i<=n;i++){ const x=x0+i*pas, y=yH+pas*1.15, l=Math.min(1,lueurs[i]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(x,y,pas*.46,0,7); c.fill(); }
    c.save(); c.translate(x,y); c.scale(1+.2*l,1+.2*l); c.fillStyle=l>.5?'#c92a2a':'#212529'; c.font=`800 ${Math.round(pas*.66)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(i),0,2); c.restore(); }
  c.restore(); }

FILMS['tracer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.515,'01-point-zero':7.295,'02-point-huit':2.66,'03-relier':6.44,'04-question':16.31,'04b-reponse':8.845,
    '05-question':17.6,'05b-reponse':9.985,'06-appris':7.455,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-point-zero':.6,'02-point-huit':.6,'03-relier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pz,ph,rl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau, au-dessus de son cadre */
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRose0=m0('Rose'), tTrace0=m0('trace'), tTissu0=m0('tissu'), tCouper0=m0('couper');
  const m1=(w,n=1)=>mot('01-point-zero',w,n), tHuit1=m1('huit'), tRegle1=m1('règle'), tPoint1=m1('point'), tZero1=m1('zéro');
  const m2=(w,n=1)=>mot('02-point-huit',w,n), tPoint2=m2('point'), tHuit2=m2('huit');
  const m3=(w,n=1)=>mot('03-relier',w,n), tRelie3=m3('relie'), tLong3=m3('long'), tTrait3=m3('trait'), tHuit3=m3('huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tSixQ1=mq1('six'), tQuelQ1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tZero1r=mr1('zéro'), tSix1r=mr1('six'), tB1r=mr1('B'), tUn1r=mr1('un'), tCinq1r=mr1('cinq');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ2=mq2('deux'), tQuatreQ2=mq2('quatre'), tOuQ2=mq2('Où');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDeux2r=mr2('deux'), tQuatre2r=mr2('quatre'), tTrois2r=mr2('trois'), tQuatre2rb=mr2('quatre',2), tCinq2r=mr2('cinq'), tSix2r=mr2('six'), tSix2rb=mr2('six',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tZeroA=mA('zéro'), tVoulueA=mA('voulue'), tRelieA=mA('relie');
  const finTitre=tRose0-.08;

  const ORANGE='#e67700', X0=130, YH=340, PAS=84; /* la grande règle des explications */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : les trois étapes */
      const lignes=[[tZeroA,'• un point sur le 0'],[tVoulueA,'• un point sur la longueur voulue'],[tRelieA,'• je relie le long de la règle']];
      lignes.forEach(([t,s],k)=>{ if(T>=t) ecrire(c,s,40,230+k*150,62*zoom(T,t,.4),k===2?'#8ce99a':CRAIE.jaune,'left'); });
      tab.maj(); return; }

    tissuLm8PE(c);
    if(T>=q2){ /* question 2 : partir du 2, un trait de 4 cm */
      const enR=T>=r2, x0=-2, yH=330, pas=76;
      const lu={2:T>=tDeuxQ2?1:0}; const cases=[];
      if(enR){ [[3,tTrois2r],[4,tQuatre2rb],[5,tCinq2r],[6,tSix2r]].forEach(([k,t])=>{ if(T>=t){ lu[k]=1; cases.push([k-1,k,entreE(T,t,t+.3)]); } }); }
      regleLm8PE(c,x0,yH,pas,{n:6,lueurs:lu,cases});
      if(T>=tDeuxQ2) pointLm8PE(c,x0+2*pas,yH-20,zoom(T,tDeuxQ2,.5));
      if(T>=tQuatreQ2) etiquetteME(c,`4${NBSP}cm`,230,82,62,{z:zoom(T,tQuatreQ2,.45),coul:ORANGE});
      if(!enR){ if(T>=tOuQ2) rondNombreE(c,'?',230,590,56,{z:zoom(T,tOuQ2,.5),coul:ORANGE}); }
      else { if(T>=tQuatre2r){ /* l'arc des 4 cm, du 2 au 6 */
          const u=entreE(T,tQuatre2r,tSix2r+.3); c.strokeStyle=ORANGE; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.arc(x0+4*pas,yH-30,2*pas,Math.PI,Math.PI+Math.PI*u); c.stroke(); c.setLineDash([]); }
        /* les centimètres comptés un à un : 1, 2, 3, 4 */
        [[1,tTrois2r],[2,tQuatre2rb],[3,tCinq2r],[4,tSix2r]].forEach(([n,t])=>{ if(T>=t) rondNombreE(c,String(n),x0+(n+1.5)*pas,yH+pas*1.75+44,32,{z:zoom(T,t,.5)}); });
        if(T>=tSix2rb){ pointLm8PE(c,x0+6*pas,yH-20,zoom(T,tSix2rb,.5)); etiquetteME(c,`2 + 4 = 6`,230,612,60,{z:zoom(T,tSix2rb,.45),coul:ORANGE}); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois traits sur trois règles */
      const enR=T>=r1, pas=58, x0=60;
      if(T>=tSixQ1) etiquetteME(c,`6${NBSP}cm`,x0+3.5*pas,68,62,{z:zoom(T,tSixQ1,.45),coul:ORANGE,lueur:enR&&T>=tSix1r&&T<tB1r?1:0});
      [['A',0,6,150],['B',1,6,384],['C',0,7,566]].forEach(([L,a,b,yH],k)=>{
        const terne=enR&&(k===2||(k===1&&T<tB1r));
        c.save(); if(terne) c.globalAlpha=.35;
        const casesK=enR&&k===0&&T>=tZero1r?[[0,6,entreE(T,tZero1r,tSix1r)]]:(enR&&k===1&&T>=tUn1r?[[1,6,entreE(T,tUn1r,tUn1r+.6)]]:[]);
        regleLm8PE(c,x0,yH,pas,{n:7,cases:casesK});
        if(T>=tQuelQ1){ const z=entreE(T,tQuelQ1+k*.25,tQuelQ1+k*.25+.5); traitLm8PE(c,x0+a*pas,x0+b*pas,yH-22,z,k===1&&enR&&T>=tB1r?'#ffc9c9':CRAIE_LM8,22); }
        rondNombreE(c,L,-28,yH+51,34,{coul:enR&&k===0&&T>=tA1?'#8ce99a':CRAIE.blanc,fond:'rgba(33,37,41,.85)'});
        c.restore(); });
      if(enR&&T>=tCinq1r) etiquetteME(c,`5${NBSP}cm`,x0+3.5*pas,304,52,{z:zoom(T,tCinq1r,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    if(T>=pz){ /* la règle sur le tissu : point en face du 0, du 8, je relie */
      const enRl=T>=rl;
      if(T>=tHuit1) etiquetteME(c,`8${NBSP}cm`,550,150,72,{z:zoom(T,tHuit1,.45),coul:ORANGE,lueur:enRl&&T>=tHuit3?1:0});
      const lu={0:T>=tZero1&&T<ph+.6?1:0,8:T>=tHuit2&&T<rl+.5?1:0};
      if(T>=tRegle1-.2) regleLm8PE(c,X0,YH,PAS,{n:10,z:zoom(T,tRegle1-.2,.45),lueurs:lu,cases:enRl&&T>=tTrait3?[[0,8,entreE(T,tTrait3,tTrait3+.5)]]:[]});
      if(enRl&&T>=tRelie3) traitLm8PE(c,X0,X0+8*PAS,YH-24,entreE(T,tRelie3,tLong3+.3),CRAIE_LM8,11);
      if(T>=tZero1) pointLm8PE(c,X0,YH-24,zoom(T,tZero1,.5));
      if(T>=tHuit2) pointLm8PE(c,X0+8*PAS,YH-24,zoom(T,tHuit2,.5));
      /* la craie suit le trait */
      const xc=!enRl?(T>=tHuit2?X0+8*PAS:X0):X0+8*PAS*entreE(T,tRelie3,tLong3+.3);
      if(T>=tPoint1) craieLm8PE(c,xc+10,YH-70,1.4);
      tab.maj(); return; }

    /* l'atelier de Rose : les rouleaux de tissu, la table, la règle et la craie */
    c.fillStyle='#f3d9fa'; c.fillRect(-170,-40,1396,800); c.fillStyle='#e9c8a0'; c.fillRect(-170,620,1396,140);
    etagereE(c,520,250,600);
    [['#ff8787','#c92a2a'],['#ffd43b','#e67700'],['#8ce99a','#2b8a3e'],['#b197fc','#5f3dc4'],['#ffa8a8','#e03131'],['#74c0fc','#1864ab']].forEach(([a,b],k)=>rouleauLm8PE(c,570+k*96,250,64,170-(k%2)*30,a,b));
    c.fillStyle='#8a5a2b'; c.fillRect(330,470,690,24); c.fillStyle='#6b3a10'; c.fillRect(350,494,24,130); c.fillRect(976,494,24,130);
    c.fillStyle=TISSU_LM8; c.beginPath(); c.moveTo(310,470); c.lineTo(1040,470); c.lineTo(1020,520); c.lineTo(330,520); c.closePath(); c.fill();
    c.fillStyle='#ffe8a3'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.roundRect(460,440,380,30,6); c.fill(); c.stroke();
    craieLm8PE(c,920,436,1.6);
    if(T>=tTrace0){ /* un trait de craie apparaît sur le tissu */ traitLm8PE(c,470,470+340*entreE(T,tTrace0,tTissu0+.4),498,1,CRAIE_LM8,6); }
    couturiereLm8PE(c,150,700,1.95,{T,tend:T>=tTrace0?1:0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Rose veut un trait'),qa('de six centimètres.'),qa('Quel trait est juste\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Rose part du deux.'),qb('Elle veut un trait'),qb('de quatre centimètres.'),qb('Où fait-elle'),qb('le deuxième point\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse B\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['du 0 au 6',tqa('A'),tqa('six',2)],['du 1 au 6',tqa('B'),tqa('six',3)],['du 0 au 7',tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A\u00a0!']],
      reponse:[ra('Il part du zéro'),ra('et s\'arrête sur le six.'),ra('Le B part du un\u00a0:'),ra('il ne fait que'),ra('cinq centimètres.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['sur le 4',tqb('A'),tqb('quatre',2)],['sur le 6',tqb('B'),tqb('six')],['sur le 2',tqb('C'),tqb('deux',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B\u00a0!']],
      reponse:[rb('Du deux, j\'avance'),rb('de quatre'),rb('centimètres\u00a0:'),rb('trois, quatre,'),rb('cinq, six.'),rb('Le point va sur le six.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,4,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-relier')-.3,'Tracer<br>un trait<br>de 8'+NBSP+'cm');
  return { clips,FIN,titre:'La craie de la couturière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pz,ph,rl,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* 2e relecture : un peu d'air entre la réponse écrite et la case A */
      { const Qr=(this.questions||[this.question]).find(x=>T>=A[x.rc]&&T<x.finR), e=document.getElementById('cq'); if(e&&e.style){ if(Qr) e.style.setProperty('margin-bottom','30px','important'); else e.style.removeProperty('margin-bottom'); } }
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=rl&&T>=tTrait3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
