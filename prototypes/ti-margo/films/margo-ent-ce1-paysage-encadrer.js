/* ============================================================
   Série Ti Margo, nombres entiers CE1 — PAYSAGE 10 : « Les piquets de la clôture » (micro ce1_entier_encadrer), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-encadrer-paysage.json.
   Rayan, l'agriculteur, pose des piquets tous les dix mètres : 40, 50, 60 ; sa vache s'est arrêtée au repère 47 : 40 < 47 < 50.
   Intercaler : entre 46 et 48, il y a 47.
   Questions : le chien au repère 63 → A (60 et 70) ; le tracteur au repère 258, bornes de cent en cent → C (200 et 300).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

/* Rayan, l'agriculteur : salopette bleue, chemise à carreaux, chapeau de paille ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function agriculteurEx10E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#8d5524';
  c.fillStyle='#1c7ed6'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#e03131'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=14; c.beginPath(); c.moveTo(-56,-150); c.lineTo(-58,-140); c.stroke(); c.lineCap='butt';
  c.fillStyle='#e03131'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let u=-30;u<42;u+=18){ c.beginPath(); c.moveTo(u,-252); c.lineTo(u,-122); c.stroke(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-34,-200,68,80,10); c.fill(); c.fillRect(-30,-250,10,52); c.fillRect(20,-250,10,52);
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-25,-200,5,0,7); c.arc(25,-200,5,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c1d1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-312,70,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-350,68,40,[14,14,0,0]); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-34,-322,68,8);
  c.restore(); }
/* Un piquet de bois (x, yBas, h) ; txt = son numéro sur une plaque ; zero : souligne le 0 */
function piquetEx10E(c,x,yBas,h,{txt='',z=1,lueur=0,zero=0,taille=52,fantome=false}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-h/2,60,h/2+30,0,0,7); c.fill(); }
  if(fantome){ c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.roundRect(-14,-h,28,h,[10,10,0,0]); c.stroke(); c.setLineDash([]); }
  else { c.fillStyle='#a0522d'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-14,0); c.lineTo(-14,-h+12); c.lineTo(0,-h); c.lineTo(14,-h+12); c.lineTo(14,0); c.closePath(); c.fill(); c.stroke(); }
  if(txt){ const w=Math.max(84,txt.length*taille*.62+24); c.fillStyle='#fff'; c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.62-taille*.6,w,taille*1.2,12); c.fill(); c.stroke();
    ecrire(c,txt,0,-h*.62+3,taille,'#212529');
    if(zero>0&&txt.endsWith('0')){ c.font=`800 ${taille}px "Segoe UI"`; const W=c.measureText(txt).width, w0=c.measureText('0').width;
      ecrire(c,'0',W/2-w0/2,-h*.62+3,taille,'#e8590c'); c.globalAlpha=Math.min(1,zero); c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(W/2-w0,-h*.62+taille*.5); c.lineTo(W/2,-h*.62+taille*.5); c.stroke(); c.globalAlpha=1; } }
  c.restore(); }
/* Les fils de la clôture entre deux x, à la hauteur yBas − h */
function filsEx10E(c,x0,x1,yBas,h){ c.strokeStyle='#868e96'; c.lineWidth=3; for(const u of [.45,.75]){ c.beginPath(); c.moveTo(x0,yBas-h*u); c.lineTo(x1,yBas-h*u); c.stroke(); } }
/* Une vache (x, yBas = sabots), tournée vers la droite */
function vacheEx10E(c,x,yBas,s=1,{T=0,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-70,150,95,0,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4;
  for(const u of [-70,-40,40,70]){ c.fillRect(u-9,-60,18,60); c.strokeRect(u-9,-60,18,60); }
  c.beginPath(); c.roundRect(-100,-140,200,90,40); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-40,-110,28,20,.3,0,7); c.ellipse(30,-90,22,16,-.2,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-100,-125); c.quadraticCurveTo(-125,-100,-118,-70+4*Math.sin(T*3)); c.stroke();
  c.fillStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.ellipse(112,-140,40,34,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(132,-126,22,16,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(108,-150,5,0,7); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.moveTo(92,-170); c.lineTo(86,-194); c.lineTo(102,-172); c.fill(); c.beginPath(); c.moveTo(120,-172); c.lineTo(126,-196); c.lineTo(132,-170); c.fill();
  c.restore(); }
/* Le chien de la ferme (x, yBas) */
function chienEx10E(c,x,yBas,s=1,{T=0,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-50,90,70,0,0,7); c.fill(); }
  c.fillStyle='#c08550'; c.strokeStyle='#5c3a1e'; c.lineWidth=4;
  for(const u of [-40,-20,25,45]){ c.fillRect(u-7,-40,14,40); }
  c.beginPath(); c.roundRect(-55,-80,110,50,24); c.fill(); c.stroke();
  c.lineWidth=7; c.beginPath(); c.moveTo(-55,-70); c.quadraticCurveTo(-85,-90-8*Math.sin(T*8),-80,-110); c.stroke(); c.lineWidth=4;
  c.beginPath(); c.arc(62,-96,30,0,7); c.fill(); c.stroke();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(44,-104,10,24,.4,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(70,-102,4.5,0,7); c.arc(90,-90,6,0,7); c.fill();
  c.restore(); }
/* Le tracteur rouge (x = milieu, yBas) */
function tracteurEx10E(c,x,yBas,s=1,{T=0,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-70,120,95,0,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#7d1515'; c.lineWidth=4;
  c.beginPath(); c.roundRect(-80,-100,170,55,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-70,-160,70,65,8); c.fill(); c.stroke(); c.fillStyle='#a5d8ff'; c.fillRect(-60,-150,50,40);
  c.fillStyle='#495057'; c.fillRect(50,-135,10,36);
  for(const [u,r] of [[-40,44],[62,28]]){ c.fillStyle='#212529'; c.beginPath(); c.arc(u,-r,r,0,7); c.fill(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(u,-r,r*.42,0,7); c.fill();
    c.strokeStyle='#495057'; c.lineWidth=4; const a=T*2; c.beginPath(); c.moveTo(u+Math.cos(a)*r*.4,-r+Math.sin(a)*r*.4); c.lineTo(u-Math.cos(a)*r*.4,-r-Math.sin(a)*r*.4); c.stroke(); }
  c.restore(); }
/* Une borne de pierre (x, yBas) ; txt sur la pierre */
function borneEx10E(c,x,yBas,{txt='',lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(Math.min(1.1,z),Math.min(1.1,z));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(0,-50,60,70,0,0,7); c.fill(); }
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,0); c.lineTo(-34,-70); c.quadraticCurveTo(0,-104,34,-70); c.lineTo(34,0); c.closePath(); c.fill(); c.stroke();
  if(txt) ecrire(c,txt,0,-48,txt.length>2?34:40,'#212529');
  c.restore(); }

FILMS['encadrer']=function(outils){
  const DUR={'00-accroche':14.42,'01-dizaines':10.56,'02-regle':7.29,'03-intercaler':8.265,'04-question':17.115,'04b-reponse':7.795,
    '05-question':20.56,'05b-reponse':10.36,'06-appris':9.615,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-dizaines':1.2,'02-regle':1.2,'03-intercaler':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dz,re,ic,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRayan0=m0('Rayan'), tCloture0=m0('clôture'), tPiquet0=m0('piquet'), tQuarante0=m0('quarante'), tCinquante0=m0('cinquante'), tSoixante0=m0('soixante'), tVache0=m0('vache'), tQS0=m0('quarante-sept');
  const m1=(w,n=1)=>mot('01-dizaines',w,n), tQuarante1=m1('quarante'), tCinquante1=m1('cinquante'), tQuarante1b=m1('quarante',2), tPlus1=m1('plus'), tQS1=m1('quarante-sept'), tPlus1b=m1('plus',2), tCinquante1b=m1('cinquante',2);
  const m2=(w,n=1)=>mot('02-regle',w,n), tZero2=m2('zéro'), tQuarante2=m2('quarante'), tApres2=m2("d'après"), tCinquante2=m2('cinquante');
  const m3=(w,n=1)=>mot('03-intercaler',w,n), tInter3=m3('Intercaler'), tEntre3=m3('entre'), tQSix3=m3('quarante-six'), tQH3=m3('quarante-huit'), tQS3=m3('quarante-sept');
  const mq1=(w,n=1)=>mot('04-question',w,n), tChienQ=mq1('chien'), tSTQ=mq1('soixante-trois'), tPiquetsQ=mq1('piquets');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tSoixante1r=mr1('soixante'), tSD1r=mr1('soixante-dix');
  const mq2=(w,n=1)=>mot('05-question',w,n), tChampQ2=mq2('champ'), tBornesQ2=mq2('bornes'), tTracteurQ2=mq2('tracteur'), tCHQ2=mq2('cinquante-huit');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tCents2=mr2('cents'), tCents2b=mr2('cents',2), tCH2=mr2('cinquante-huit'), tEntre2=mr2('entre');
  const mA=(w,n=1)=>mot('06-appris',w,n), tEncA=mA('Encadrer'), tDizA=mA('dizaine'), tCentA=mA('centaine'), tInterA=mA('Intercaler'), tEntreA=mA('entre');
  const finTitre=tRayan0-.08;

  const SOL=640, X=n=>230+(n-40)*36, H=230;
  function pre(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,SOL-40,1056,160);
    c.fillStyle='#69db7c'; for(let k=0;k<22;k++){ const x=(k*97)%1056, y=SOL+(k*53)%70; c.beginPath(); c.ellipse(x,y,16,6,0,0,7); c.fill(); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tEncA) ecrire(c,'encadrer',528,150,66*zoom(T,tEncA,.4),'#ffa94d');
      if(T>=tDizA) ecrire(c,'40 < 47 < 50',528,300,88*zoom(T,tDizA,.4),CRAIE.blanc);
      if(T>=tInterA) ecrire(c,'intercaler',528,500,66*zoom(T,tInterA,.4),CRAIE.ok);
      if(T>=tEntreA) ecrire(c,'46 < 47 < 48',528,615,88*zoom(T,tEntreA,.4),CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le grand champ, bornes de cent en cent, le tracteur au repère 258 */
      pre(c,T); const XB=n=>40+(n-100)*1.4;
      if(T>=tChampQ2-.3){ c.fillStyle='#d9a066'; c.fillRect(10,SOL-140,460,100); c.strokeStyle='#b07a40'; c.lineWidth=3; for(let y=SOL-130;y<SOL-40;y+=18){ c.beginPath(); c.moveTo(10,y); c.lineTo(470,y); c.stroke(); } }
      const lab={200:[tCents2,'200'],300:[tCents2b,'300']};
      for(const n of [100,200,300,400]) if(T>=tBornesQ2){ const L=lab[n], vu=T>=r2&&L&&T>=L[0]; borneEx10E(c,XB(n),SOL+70,{txt:vu?L[1]:'',lueur:vu?.8:0,z:zoom(T,tBornesQ2+(n-100)/1000,.4)}); }
      if(T>=tTracteurQ2) tracteurEx10E(c,XB(258),SOL-50,.85,{T,lueur:T>=r2&&T>=tCH2?.6:0});
      if(T>=tCHQ2){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.setLineDash([10,8]); c.moveTo(XB(258),SOL-200); c.lineTo(XB(258),SOL+70); c.stroke(); c.setLineDash([]); c.beginPath(); c.stroke();
        rondNombreE(c,'258',XB(258),SOL-250,48,{z:zoom(T,tCHQ2,.5),coul:'#74c0fc'}); }
      if(T>=r2&&T>=tCents2){ bandeauE(c,240,110,460,92,entreE(T,tCents2-.2,tCents2+.1));
        formuleE(c,T,240,110,['200','<','258','<','300'],[tCents2,tCents2,tCH2,tCents2b,tCents2b],60,[CRAIE.blanc,'#ffa94d','#74c0fc','#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le chien au repère 63 */
      pre(c,T); const XQ=n=>60+(n-50)*20;
      filsEx10E(c,30,470,SOL,H);
      const lab={60:[tSoixante1r,'60'],70:[tSD1r,'70']};
      for(const n of [50,60,70]){ const L=lab[n], vu=T>=r1&&L&&T>=L[0]; piquetEx10E(c,XQ(n),SOL,H,{txt:vu?L[1]:'',lueur:vu?.8:0}); }
      if(T>=tChienQ-.3) chienEx10E(c,345,SOL+40,1.05,{T,lueur:T>=r1&&T>=tSD1r?.6:0});
      if(T>=tSTQ){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(XQ(63),SOL-200); c.lineTo(XQ(63),SOL-120); c.stroke();
        rondNombreE(c,'63',XQ(63),SOL-250,46,{z:zoom(T,tSTQ,.5),coul:'#74c0fc'}); }
      if(T>=r1&&T>=tSoixante1r){ bandeauE(c,240,110,420,92,entreE(T,tSoixante1r-.2,tSoixante1r+.1));
        formuleE(c,T,240,110,['60','<','63','<','70'],[tSoixante1r,tSoixante1r,tSoixante1r,tSD1r,tSD1r],66,[CRAIE.blanc,'#ffa94d','#74c0fc','#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    pre(c,T);
    if(T>=ic){ /* intercaler : 46 < ? < 48 */
      const XI=n=>300+(n-46)*230;
      filsEx10E(c,120,980,SOL,H);
      if(T>=tQSix3) piquetEx10E(c,XI(46),SOL,H,{txt:'46',z:zoom(T,tQSix3,.4),taille:60});
      if(T>=tQH3) piquetEx10E(c,XI(48),SOL,H,{txt:'48',z:zoom(T,tQH3,.4),taille:60});
      if(T>=tEntre3){ const vu=T>=tQS3; piquetEx10E(c,XI(47),SOL,H,{txt:vu?'47':'?',fantome:!vu,lueur:vu?.8:0,taille:60}); }
      if(T>=tInter3) ecrire(c,'intercaler',528,90,66*zoom(T,tInter3,.4),CRAIE.ok);
      if(T>=tQSix3){ bandeauE(c,528,200,600,100,entreE(T,tQSix3-.2,tQSix3+.1));
        formuleE(c,T,528,200,['46','<',T>=tQS3?'47':'?','<','48'],[tQSix3,tQSix3,tEntre3,tQH3,tQH3],78,[CRAIE.blanc,'#ffa94d',T>=tQS3?CRAIE.ok:CRAIE.jaune,'#ffa94d',CRAIE.blanc]); }
      tab.maj(); return; }

    /* la clôture : piquets 40, 50, 60 ; la vache au repère 47 */
    const enDz=T>=dz&&T<re, enRe=T>=re;
    if(T>=tQuarante0) filsEx10E(c,X(40),X(60)+120,SOL,H);
    const piq=[[40,tQuarante0,enDz&&T>=tQuarante1,enRe&&T>=tQuarante2],[50,tCinquante0,enDz&&T>=tCinquante1,enRe&&T>=tCinquante2],[60,tSoixante0,false,false]];
    for(const [n,t,luD,luR] of piq) if(T>=t) piquetEx10E(c,X(n),SOL,H,{txt:String(n),z:zoom(T,t,.4),lueur:(luD||luR)?.8:0,zero:enRe&&T>=tZero2&&(n===40||(n===50&&T>=tApres2))?1:0,taille:58});
    if(T>=tVache0-.3) vacheEx10E(c,X(47)-100,SOL+20,.95,{T,lueur:enDz&&T>=tQS1?.5:0});
    if(T>=tQS0){ c.strokeStyle='#1864ab'; c.lineWidth=5; c.setLineDash([10,8]); c.beginPath(); c.moveTo(X(47),SOL-290); c.lineTo(X(47),SOL+60); c.stroke(); c.setLineDash([]);
      rondNombreE(c,'47',X(47),SOL-330,42,{z:zoom(T,tQS0,.5),coul:'#74c0fc'}); }
    if(T>=tRayan0-.3) agriculteurEx10E(c,90,SOL+40,1.05,{T,tend:T>=tPiquet0?1:0});
    if(enDz&&T>=tQuarante1b){ bandeauE(c,600,90,560,110,entreE(T,tQuarante1b-.2,tQuarante1b+.1));
      formuleE(c,T,600,90,['40','<','47','<','50'],[tQuarante1b,tPlus1,tQS1,tPlus1b,tCinquante1b],86,[CRAIE.blanc,'#ffa94d','#74c0fc','#ffa94d',CRAIE.blanc]); }
    if(enRe&&T>=tZero2) ecrire(c,'la dizaine finit par 0',600,90,58*zoom(T,tZero2,.4),'#e8590c');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Entre'); const phrase1b=qa('Entre quels piquets ?'); qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  const phrase1=[phraseE('Le chien est au repère 63.',[mq1('Le'),tChienQ,mq1('est'),mq1('au'),mq1('repère'),tSTQ]),phrase1b];
  qb('Question !'); qb.jusque('Entre'); const phrase2b=qb('Entre quelles bornes ?'); qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const phrase2=[phraseE('Le tracteur est au repère 258.',[mq2('Le'),tTracteurQ2,mq2('est'),mq2('au'),mq2('repère'),tCHQ2]),phrase2b];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['60 et 70',tqa('A'),tqa('soixante-dix')],['50 et 60',tqa('B'),tqa('soixante',2)],['30 et 40',tqa('C'),tqa('quarante')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('60 < 63 < 70',[tSoixante1r,tSoixante1r,tSoixante1r,tSD1r,tSD1r])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['100 et 200',tqb('A'),tqb('cents')],['300 et 400',tqb('B'),tqb('cents',3)],['200 et 300',tqb('C'),tqb('cents',5)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE('200 < 258 < 300',[tCents2,tCents2,tCH2,tCents2b,tCents2b])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-dizaines')-.4,'Entre quels<br>piquets ?');
  return { clips,FIN,titre:'Les piquets de la clôture',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dz,re,ic,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=ic&&T>=tQS3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
