/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 03 : « Les roses de la fleuriste » (micro ce1_entier_construire_collection), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-collection-paysage.json.
   46 roses : le 4 → 4 bouquets de 10, le 6 → 6 roses seules ; 132 roses : un seau de 100, 3 bouquets, 2 roses.
   Questions : 75 tulipes → C (7 bouquets et 5 tulipes) ; 60 marguerites, 4 bouquets prêts → A (il en manque 2).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Yasmine, la fleuriste : chignon, chemise rose, grand tablier vert, un sécateur à la poche ; (x, yBas) = les pieds ; ≈ 390 px à s = 1 */
function fleuristeCoPE(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-34,-20,30,20,6); c.roundRect(4,-20,30,20,6); c.fill();
  c.fillStyle='#495057'; c.fillRect(-30,-128,26,110); c.fillRect(4,-128,26,110);
  c.fillStyle='#f783ac'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.beginPath(); c.roundRect(-42,-236,84,190,12); c.fill(); c.stroke();
  c.fillStyle='#237a36'; c.beginPath(); c.roundRect(-26,-160,52,34,6); c.fill(); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-10,-166); c.lineTo(-4,-186); c.moveTo(4,-166); c.lineTo(-2,-186); c.stroke();
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#f783ac'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-64,-160); c.stroke();
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c68642'; c.beginPath(); c.arc(-66,-150,13,0,7); c.arc(44+32*Math.cos(-.9*a+1.2),-246+96*Math.sin(1.2-1.9*a),13,0,7); c.fill();
  c.fillStyle='#c68642'; c.beginPath(); c.arc(0,-304,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-308,4.5,0,7); c.arc(12,-308,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-296,12,.3,2.8); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-314,36,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-350,18,0,7); c.fill();
  c.fillStyle='#ff6b6b'; c.beginPath(); c.arc(20,-344,9,0,7); c.fill();
  c.restore(); }
/* Les têtes de fleurs : rose (rouge), tulipe (couleurs), marguerite (blanche, cœur jaune) */
function teteFleurCoPE(c,x,y,r,type,k=0,lueur=0){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  if(type==='tulipe'){ tulipeE(c,x,y+r*.7,x,y,COUL_TULIPE[k%5]); return; }
  if(type==='marguerite'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=1.5; for(let i=0;i<10;i++){ const a=i*Math.PI/5; c.beginPath(); c.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.42,r*.18,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,r*.34,0,7); c.fill(); return; }
  c.fillStyle=['#e03131','#c92a2a','#f03e3e'][k%3]; c.strokeStyle='#7a1010'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(122,16,16,.75)'; c.lineWidth=Math.max(2,r*.09); c.beginPath(); c.arc(x,y,r*.62,.4,4.6); c.stroke();
  c.beginPath(); c.arc(x+r*.05,y-r*.02,r*.3,2.2,7.4); c.stroke(); }
/* Un bouquet de 10 fleurs noué d'un ruban, une étiquette « 10 » : (x, yBas) = le bas des tiges ; s = l'échelle */
function bouquetCoPE(c,x,yBas,s,type,{z=1,lueur=0,num=true,n=10}={}){ if(z<=0) return; const q=s*Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(q,q);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.42*lueur})`; c.beginPath(); c.ellipse(0,-150,130,175,0,0,7); c.fill(); }
  c.strokeStyle='#2f9e44'; c.lineWidth=6; for(let i=0;i<n;i++){ const [u,v]=FLEURS_B[i]; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(u*.5,(-90+v)*.5,u,-90+v); c.stroke(); }
  for(let i=0;i<n;i++){ const [u,v]=FLEURS_B[i]; teteFleurCoPE(c,u,-90+v-8,26,type,i); }
  c.fillStyle='#ff922b'; c.fillRect(-18,-64,36,20); for(const sx of [-1,1]){ c.beginPath(); c.moveTo(0,-54); c.quadraticCurveTo(sx*42,-88,sx*36,-46); c.closePath(); c.fill(); }
  if(num){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-40,-36,80,54,12); c.fill(); c.stroke(); ecrire(c,'10',0,-8,42,'#212529'); }
  c.restore(); }
/* Une fleur seule, debout : (x, yBas) = le bas de la tige ; h = la hauteur */
function fleurSeuleCoPE(c,x,yBas,h,type,k=0,{z=1,lueur=0}={}){ if(z<=0) return; h*=Math.min(1.12,z);
  c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x+12,yBas-h*.45,14,6,-.5,0,7); c.fill();
  teteFleurCoPE(c,x,yBas-h,26*Math.min(1.12,z),type,k,lueur); }
/* Un bon de commande : une feuille blanche, le texte écrit en gros */
function bonCoPE(c,x,y,w,h,txt,{z=1,taille=60}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k); c.rotate(-.03);
  c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke();
  c.strokeStyle='#ffc9c9'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2+20,-h/2+22); c.lineTo(w/2-20,-h/2+22); c.stroke();
  ecrire(c,txt,0,6,taille,'#c2255c'); c.restore(); }
/* La boutique : un mur vert d'eau, des seaux de fleurs, le comptoir */
function boutiqueCoPE(c,comptoir=false){ c.fillStyle='#e6fcf5'; c.fillRect(0,0,1056,720);
  c.fillStyle='#c3fae8'; for(let x=0;x<1056;x+=120) c.fillRect(x,0,60,720);
  c.fillStyle='#8a5a2b'; c.fillRect(0,690,1056,30);
  if(comptoir){ c.fillStyle='#c08550'; c.strokeStyle='#6b3a10'; c.lineWidth=5; c.beginPath(); c.roundRect(20,540,1016,40,8); c.fill(); c.stroke(); c.fillStyle='#a0703c'; c.fillRect(40,580,976,110); } }
/* Une suite de morceaux de texte écrits mot à mot, centrée sur x */
function motsCoPE(c,T,x,y,parts,ts,taille,cols){ c.font=`800 ${taille}px "Segoe UI"`; const w=parts.map(s=>c.measureText(s).width+taille*.32), L=w.reduce((a,b)=>a+b,0);
  let xx=x-L/2; parts.forEach((s,k)=>{ const cx=xx+w[k]/2; xx+=w[k]; if(T>=ts[k]) ecrire(c,s,cx,y,taille,cols?cols[k]:CRAIE.blanc); }); }

FILMS['collection']=function(outils){
  const DUR={'00-accroche':11.12,'01-chiffres':9.765,'02-construire':7.47,'03-centaine':7.05,'04-question':17.6,'04b-reponse':9.245,
    '05-question':18.255,'05b-reponse':7.63,'06-appris':10.565,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-chiffres':1.2,'02-construire':1.2,'03-centaine':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ch,co,ce,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe=m0('Je'), tYasmine0=m0('Yasmine'), t46_0=m0('quarante-six'), tComment0=m0('Comment');
  const m1=(w,n=1)=>mot('01-chiffres',w,n), tNombre1=m1('nombre'), tQuatre1=m1('quatre'), tQuatre1c=m1('quatre',3), tDix1=m1('dix'), tSix1=m1('six'), tSix1b=m1('six',2);
  const m2=(w,n=1)=>mot('02-construire',w,n), tQuatre2=m2('Quatre'), tDix2=m2('dix'), t40=m2('quarante'), tEt2=m2('Et'), tSix2=m2('six'), t46=m2('quarante-six'), tPret=m2('prêt');
  const m3=(w,n=1)=>mot('03-centaine',w,n), tCent3=m3('cent'), tSeau3=m3('seau'), tCent3b=m3('cent',2), tTrois3=m3('trois'), tDix3=m3('dix'), tDeux3=m3('deux');
  const mq1=(w,n=1)=>mot('04-question',w,n), t75Q=mq1('soixante-quinze'), tFautQ=mq1('faut-il');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSeptD=mr1('Sept'), tCinqU=mr1('cinq'), tSept1=mr1('Sept',2), tEt1=mr1('et'), tCinq1=mr1('cinq',2), t75=mr1('soixante-quinze');
  const mq2=(w,n=1)=>mot('05-question',w,n), t60Q=mq2('soixante'), tQuatreQ2=mq2('quatre'), tDixQ2=mq2('dix'), tCombienQ2=mq2('Combien');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), t60=mr2('Soixante'), tCest2=mr2("c'est"), tSix2r=mr2('six'), tDix2r=mr2('dix'), tQuatre2r=mr2('quatre'), tManque2=mr2('manque'), tDeux2r=mr2('deux');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChiffresA=mA('chiffres'), tDizA=mA('dizaines'), tPaquetsA=mA('paquets'), tUnA=mA('unités'), tSeulsA=mA('seuls');
  const finTitre=tJe-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : 46 → 4 paquets de 10 et 6 objets seuls */
      if(T>=tChiffresA){ c.font='800 170px "Segoe UI"'; nombreDUE(c,'46',528,150,170,[CRAIE.r1,CRAIE.r0],[T>=tDizA&&T<tUnA?1.15:1,T>=tUnA?1.15:1]); }
      for(let i=0;i<4;i++) if(T>=tDizA) bouquetCoPE(c,100+i*120,520,.6,'rose',{z:zoom(T,tDizA+i*.12,.4)});
      for(let k=0;k<6;k++) if(T>=tUnA) fleurSeuleCoPE(c,640+k*60,520,200,'rose',k,{z:zoom(T,tUnA+k*.1,.4)});
      if(T>=tPaquetsA) motsCoPE(c,T,528,605,['dizaines →','paquets de 10'],[tDizA,tPaquetsA],52,[CRAIE.r1,CRAIE.blanc]);
      if(T>=tSeulsA-.5) motsCoPE(c,T,528,675,['unités →','objets seuls'],[tUnA,tSeulsA-.5],52,[CRAIE.r0,CRAIE.blanc]);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : 60 marguerites, 4 bouquets prêts ; réponse : 2 de plus → 6 */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r2;
      if(T>=t60Q&&!(rep&&T>=tManque2)) bonCoPE(c,240,80,400,110,'60 marguerites',{z:zoom(T,t60Q,.4),taille:50});
      for(let i=0;i<4;i++){ const t=tQuatreQ2-.1+i*.12; if(T>=t) bouquetCoPE(c,i<3?85+i*155:85,i<3?370:600,.62,'marguerite',{z:rep?1:zoom(T,t,.4),num:T>=tDixQ2,lueur:rep&&T>=tQuatre2r&&T<tManque2?.8:0}); }
      if(T>=tQuatreQ2&&!rep) rondNombreE(c,'4',300,500,44,{z:zoom(T,tQuatreQ2,.5)});
      if(!rep&&T>=tCombienQ2){ bandeauE(c,240,662,380,84,1); ecrire(c,'? bouquets',240,664,56*zoom(T,tCombienQ2,.4),CRAIE.jaune); }
      if(rep){ for(let i=0;i<2;i++){ const t=tDeux2r-.9+i*.15; if(T>=t) bouquetCoPE(c,240+i*155,600,.62,'marguerite',{z:zoom(T,t,.4),lueur:T>=tDeux2r?.8:0}); }
        if(T>=t60){ bandeauE(c,240,662,460,84,1); motsCoPE(c,T,240,664,['60','=','6 bouquets de 10'],[t60,tCest2,tSix2r],46,[CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]); }
        if(T>=tManque2){ bandeauE(c,240,80,400,100,1); ecrire(c,'il manque',190,82,50,CRAIE.blanc); if(T>=tDeux2r) ecrire(c,'2',375,82,70*zoom(T,tDeux2r,.5),CRAIE.ok); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : 75 tulipes ; réponse : 7 bouquets et 5 tulipes */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const rep=T>=r1;
      if(T>=t75Q) bonCoPE(c,240,80,360,110,'75 tulipes',{z:zoom(T,t75Q,.4),taille:58});
      if(!rep){ for(let i=0;i<3;i++) if(T>=t75Q+.3) bouquetCoPE(c,90+i*150,500,.78,'tulipe',{z:zoom(T,t75Q+.3+i*.12,.4)});
        if(T>=tFautQ) ecrire(c,'?',240,600,130*zoom(T,tFautQ,.5),CRAIE.jaune); }
      else { for(let i=0;i<7;i++){ const t=tSeptD+i*.1; if(T<t) continue; const x=i<4?-20+i*140:-20+(i-4)*140, y=i<4?362:592;
          bouquetCoPE(c,x,y,.6,'tulipe',{z:zoom(T,t,.4),lueur:T>=tSeptD&&T<tCinqU?.8:0}); }
        for(let k=0;k<5;k++){ const t=tCinqU+k*.1; if(T>=t) fleurSeuleCoPE(c,335+k*28,592,170,'tulipe',k,{z:zoom(T,t,.4),lueur:T>=tCinqU&&T<tSept1?.8:0}); }
        if(T>=tSeptD){ if(T>=tSept1){ bandeauE(c,200,665,460,96,entreE(T,tSept1-.2,tSept1+.1)); formuleE(c,T,200,667,['70','+','5','=','75'],[tSept1,tEt1,tCinq1,t75,t75],68,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); } } }
      tab.maj(); return; }

    if(T>=ce){ /* 132 roses : un grand seau de 100, 3 bouquets, 2 roses */
      boutiqueCoPE(c,true);
      if(T>=tCent3) bonCoPE(c,880,110,300,110,'132 roses',{z:zoom(T,tCent3,.4),taille:56});
      if(T>=tSeau3-.2){ const z=zoom(T,tSeau3-.2,.4);
        for(let i=0;i<10;i++){ const x=110+(i%5)*55, y=300-(i<5?0:40); if(z>0) for(let j=0;j<3;j++) teteFleurCoPE(c,x+(j-1)*16,y-12-j*8,16,'rose',i+j); }
        seauE(c,220,540,300); if(T>=tCent3b){ bandeauE(c,220,430,150,74,1); ecrire(c,'100',220,432,62*zoom(T,tCent3b,.4),CRAIE.jaune); } }
      for(let i=0;i<3;i++){ const t=tTrois3+i*.12; if(T>=t) bouquetCoPE(c,480+i*140,540,.62,'rose',{z:zoom(T,t,.4),num:T>=tDix3}); }
      for(let k=0;k<2;k++){ const t=tDeux3+k*.12; if(T>=t) fleurSeuleCoPE(c,900+k*70,540,230,'rose',k,{z:zoom(T,t,.4)}); }
      tab.maj(); return; }

    if(T>=ch){ /* le 4 → 4 bouquets de 10 ; le 6 → 6 roses seules ; puis on les pose sur le comptoir : 40 + 6 = 46 */
      const pose=T>=co; boutiqueCoPE(c,pose);
      if(!pose){ c.font='800 190px "Segoe UI"'; const cx=nombreDUE(c,'46',528,150,190,[T>=tQuatre1?CRAIE.r1:'#495057',T>=tSix1?CRAIE.r0:'#495057'],[T>=tQuatre1&&T<tSix1?1.15:1,T>=tSix1?1.15:1]);
        if(T>=tQuatre1c){ c.strokeStyle=CRAIE.r1; c.lineWidth=6; c.beginPath(); c.moveTo(cx[0]-20,250); c.lineTo(290,330); c.stroke(); }
        if(T>=tSix1b){ c.strokeStyle=CRAIE.r0; c.lineWidth=6; c.beginPath(); c.moveTo(cx[1]+20,250); c.lineTo(820,330); c.stroke(); } }
      for(let i=0;i<4;i++){ const t=(pose?tQuatre2:tQuatre1c)+i*.12; if(T>=t) bouquetCoPE(c,pose?100+i*130:80+i*140,pose?540:640,pose?.6:.62,'rose',{z:pose&&T<tQuatre2+1?1:zoom(T,t,.4),num:T>=tDix1,lueur:pose&&T>=tQuatre2&&T<tEt2?.7:0}); }
      for(let k=0;k<6;k++){ const t=(pose?tSix2:tSix1b)+k*.1; if(T>=t) fleurSeuleCoPE(c,pose?620+k*62:700+k*62,pose?540:640,220,'rose',k,{z:zoom(T,t,.4),lueur:pose&&T>=tSix2&&T<t46?.7:0}); }
      if(pose&&T>=t40){ bandeauE(c,528,80,560,110,entreE(T,t40-.2,t40+.1)); formuleE(c,T,528,82,['40','+','6','=','46'],[t40,tEt2,tSix2,t46,t46],86,[CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }

    /* l'accroche : la boutique, Yasmine, le bon « 46 roses » */
    boutiqueCoPE(c);
    for(const [x,k] of [[760,0],[950,3]]){ for(let i=0;i<7;i++) fleurSeuleCoPE(c,x-60+i*20,600,230+(i%3)*25,k?'tulipe':'rose',i+k); seauE(c,x,690,190); }
    fleuristeCoPE(c,150,700,1.35,{z:zoom(T,tYasmine0-.3,.4),salut:T>=tYasmine0&&T<tYasmine0+1.6?1:0,T});
    if(T>=t46_0) bonCoPE(c,470,220,330,140,'46 roses',{z:zoom(T,t46_0,.4),taille:70});
    if(T>=tComment0) ecrire(c,'?',470,420,170*zoom(T,tComment0,.5),'#e67700');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Pour soixante-quinze tulipes, que faut-il ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Combien'); const phrase2=[qb('Combien de bouquets de dix lui manque-t-il ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['5 bouquets et 7 tulipes',tqa('A'),tqa('tulipes',2)],['75 bouquets',tqa('B'),tqa('bouquets',2)],['7 bouquets et 5 tulipes',tqa('C'),tqa('tulipes',3)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('7 bouquets et 5 tulipes',[tSept1,tEt1,tCinq1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['2',tqb('A',2),tqb('deux')],['10',tqb('B'),tqb('dix',3)],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('il en manque 2',[tManque2-.3,tManque2-.1,tManque2,tDeux2r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-construire')-.4,'Préparer<br>le bon<br>nombre');
  return { clips,FIN,titre:'Les roses de la fleuriste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ch,co,ce,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tPret&&T<ce)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
