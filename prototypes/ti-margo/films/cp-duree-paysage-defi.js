/* ============================================================
   Série Ti Margo, CP durée — PAYSAGE 05 : « L'horloge du phare » (micro cp_duree_defi), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-duree-defi-paysage.json (Julie −6). Remplace la paysage Manim de cp_duree_defi.
   Victor, gardien de phare (pull marin rayé, barbe), le phare blanc et rouge sur ses rochers, des mouettes sur la rambarde,
   la grande horloge de la salle du bas (horlogeDO). Midi : les 2 aiguilles sur le 12, l'une sur l'autre ; une horloge qui avance :
   je recule de 1 heure ; qui retarde : j'avance de 1 heure (une flèche courbe d'un cran sur le cadran).
   Questions : midi → B (les 2 sur le 12, trois petites horloges dessinées) ; avance de 1 heure, montre 8 heures → A (7 heures).
   Questions à x < 512. Ceinture blanche. Suffixe Cpd5.
   ============================================================ */

/* Victor, le gardien de phare : pull marin rayé bleu et blanc, barbe grise, bonnet bleu ; montre = le bras droit tendu, à hauteur d'épaule */
function victorCpd5(c,x,yBas,s=1,{dir=1,montre=false}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const PEAU='#f1c27d', BLEU='#1f3a93';
  c.fillStyle='#343a40'; c.fillRect(-28,-135,24,118); c.fillRect(4,-135,24,118);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  const hg=[-58,-142], hd=montre?[112,-214]:[58,-142];
  c.strokeStyle=BLEU; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.save(); c.beginPath(); c.roundRect(-44,-252,88,150,16); c.clip(); c.fillStyle='#f8f9fa'; c.fillRect(-44,-252,88,150);
  c.fillStyle=BLEU; for(let y=-246;y<-100;y+=22) c.fillRect(-44,y,88,11); c.restore();
  c.strokeStyle='#0f1f5c'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  /* la barbe, sous le visage (rien ne la touche) */
  c.fillStyle='#ced4da'; c.beginPath(); c.arc(0,-276,30,.05*Math.PI,.95*Math.PI); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-290,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,8,.2*Math.PI,.8*Math.PI); c.stroke();
  /* le bonnet */
  c.fillStyle=BLEU; c.beginPath(); c.arc(0,-306,34,Math.PI,0); c.fill(); c.fillStyle='#364fc7'; c.fillRect(-36,-312,72,12);
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* La mer, le ciel, les rochers ; le phare (x, yBas) blanc et rouge, sa lanterne qui brille, la rambarde ; horloge = la grande horloge de la salle du bas */
function merCpd5(c){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,480);
  c.fillStyle='#339af0'; c.fillRect(-170,430,1396,330);
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(let k=0;k<6;k++){ const y=470+k*42, x=-120+((k*173)%400); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+40,y-10,x+80,y); c.moveTo(x+520,y+14); c.quadraticCurveTo(x+560,y+4,x+600,y+14); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(860,700,330,120,0,Math.PI,0); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(-20,720,300,90,0,Math.PI,0); c.fill();
  c.fillStyle='#ced4da'; c.fillRect(-170,690,1396,80); }
function phareCpd5(c,x,yBas,T,{horloge=true}={}){ const hB=440, wB=200, wH=130, yH=yBas-hB;
  c.save(); c.beginPath(); c.moveTo(x-wB/2,yBas); c.lineTo(x-wH/2,yH); c.lineTo(x+wH/2,yH); c.lineTo(x+wB/2,yBas); c.closePath(); c.clip();
  c.fillStyle='#f8f9fa'; c.fillRect(x-wB,yH,wB*2,hB); c.fillStyle='#e03131'; for(let k=0;k<4;k+=2) c.fillRect(x-wB,yH+k*hB/4,wB*2,hB/4); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-wB/2,yBas); c.lineTo(x-wH/2,yH); c.lineTo(x+wH/2,yH); c.lineTo(x+wB/2,yBas); c.stroke();
  /* la galerie, la rambarde, la lanterne */
  c.fillStyle='#343a40'; c.fillRect(x-wH/2-26,yH-12,wH+52,14);
  c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(x-wH/2-26,yH-48); c.lineTo(x+wH/2+26,yH-48); for(let k=0;k<=6;k++){ const xx=x-wH/2-26+k*(wH+52)/6; c.moveTo(xx,yH-48); c.lineTo(xx,yH-12); } c.stroke();
  const a=.55+.35*Math.sin(T*2.4); c.fillStyle=`rgba(255,224,102,${a*.6})`; c.beginPath(); c.arc(x,yH-80,40,0,7); c.fill(); /* 25/12 (6e fille) : halo 40, loin des queues des mouettes */
  c.fillStyle='#ffe066'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-34,yH-110,68,58,6); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-46,yH-110); c.lineTo(x,yH-150); c.lineTo(x+46,yH-110); c.closePath(); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(x-26,yBas-90,52,90,[24,24,0,0]); c.fill();
  if(horloge) horlogeDO(c,x,yBas-178,52,{h:3}); }
/* La salle du bas du phare : le mur de pierre, le plancher, un hublot qui donne sur la mer */
function salleCpd5(c){ c.fillStyle='#dee2e6'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(73,80,87,.18)'; c.lineWidth=3; for(let r=0;r<12;r++){ const y=r*60; c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke();
    for(let x=-170+(r%2)*60;x<1226;x+=120){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+60); c.stroke(); } }
  c.fillStyle='#a47148'; c.fillRect(-170,690,1396,80); }
/* Une flèche courbe sur le cadran de horlogeDO(x, y, r) : du nombre n1 au nombre n2 (un cran), dessinée jusqu'à u */
function arcFlecheCpd5(c,x,y,r,n1,n2,coul,u=1){ if(u<=0) return; const R=r*.94+18, a1=(n1%12)/12*2*Math.PI-Math.PI/2, a2=(n2%12)/12*2*Math.PI-Math.PI/2;
  let d=a2-a1; if(d>Math.PI) d-=2*Math.PI; if(d<-Math.PI) d+=2*Math.PI; const ae=a1+d*Math.min(1,u), sens=d<0?-1:1;
  c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.arc(x,y,R,a1,ae-sens*.12,d<0); c.stroke(); c.lineCap='butt';
  const px=x+Math.cos(ae)*R, py=y+Math.sin(ae)*R, tx=-Math.sin(ae)*sens, ty=Math.cos(ae)*sens;
  c.beginPath(); c.moveTo(px+tx*14,py+ty*14); c.lineTo(px-tx*16+Math.cos(ae)*16,py-ty*16+Math.sin(ae)*16); c.lineTo(px-tx*16-Math.cos(ae)*16,py-ty*16-Math.sin(ae)*16); c.closePath(); c.fill(); c.restore(); }

FILMS['defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.615,'01-midi':10.36,'02-avance':8.645,'03-retarde':6.015,'04-question':16.83,'04b-reponse':6.4,
    '05-question':16.895,'05b-reponse':12.7,'06-appris':9.535,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-midi':1.4,'02-avance':1.4,'03-retarde':1.6,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mi,av,re,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:38px!important;min-height:78px;line-height:1.05;} #carte .q{font-size:44px!important;line-height:1.06;} html.cpd5R #carte .q{font-size:41px!important;line-height:1.03;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tVictor0=m0('Victor'), tLumiere0=m0('lumière'), tHorloge0=m0('horloge'), tDefi0=m0('défi');
  const m1=(w,n=1)=>mot('01-midi',w,n), tDouzeH1=m1('12'), tPetite1=m1('petite'), tDouze1=m1('12',3), tGrande1=m1('grande'), tAussi1=m1('aussi'), tLune1=m1('l\'une');
  const m2=(w,n=1)=>mot('02-avance',w,n), tAvance2=m2('avance'), tPlus2=m2('plus'), tRecule2=m2('recule'), tUn2=m2('1',3);
  const m3=(w,n=1)=>mot('03-retarde',w,n), tRetarde3=m3('retarde'), tMoins3=m3('moins'), tAvance3=m3('j\'avance');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMidiQ1=mq1('midi'), tAiguillesQ1=mq1('aiguilles'), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tDouze1r=mr1('12'), tLune1r=mr1('l\'une');
  const mq2=(w,n=1)=>mot('05-question',w,n), tAvanceQ2=mq2('avance'), tHuitQ2=mq2('8'), tVraieQ2=mq2('vraie');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tRecule2r=mr2('recule'), tHuit2r=mr2('8'), tSept2r=mr2('7'), tSeptH2r=mr2('7',2), tNeufH2r=mr2('9');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMidiA=mA('midi'), tDouzeA=mA('12'), tAvanceA=mA('l\'horloge'), tReculeA=mA('recule'), tRetardeA=mA('retarde'), tJavA=mA('j\'avance');
  const finTitre=tVictor0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', FONCE='#212529', ROSE='#c2255c', ROUGE='#e03131', VERT='#2f9e44';
  const lu=(T,t,d=.5)=>T>=t?Math.min(1,(T-t)/d):0;
  /* 25/12 (5e fille) : le rond jaune du « 12 » s’éteint 1,8 s après le mot : il cachait le bout de la grande aiguille, qui paraissait à peine plus longue que la petite */
  const bref=(T,t)=>Math.max(0,lu(T,t)-lu(T,t+1.8));
  /* l'horloge des questions : (300, 190), r 120 */
  const QX=300, QY=190, QR=120;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : l'horloge sur midi ; avance : je recule ; retarde : j'avance */
      horlogeDO(c,300,420,210,{h:12,lueur:{h:lu(T,tDouzeA),m:lu(T,tDouzeA)},nb:{12:bref(T,tDouzeA)}});
      if(T>=tMidiA) ecrire(c,'midi :',830,230,52*zoom(T,tMidiA,.4),'#74c0fc');
      if(T>=tDouzeA) ecrire(c,'les 2 sur le 12',830,298,56*zoom(T,tDouzeA,.4),CRAIE.jaune);
      if(T>=tReculeA) ecrire(c,'avance : je recule',830,430,50*zoom(T,tReculeA,.4),'#ff8787');
      if(T>=tJavA) ecrire(c,'retarde : j\'avance',830,530,50*zoom(T,tJavA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : l'horloge du phare avance de 1 heure, elle montre 8 heures */
      salleCpd5(c); const enR=T>=r2;
      horlogeDO(c,QX,QY,QR,{h:8,coque:'#1f3a93',nb:enR?{8:lu(T,tHuit2r)*(T<tSept2r?1:.3),7:lu(T,tSept2r)}:{}});
      victorCpd5(c,-25,690,.85);
      if(T>=tAvanceQ2) etiquetteME(c,'avance de 1'+NBSP+'heure',270,400,38,{z:zoom(T,tAvanceQ2,.45),coul:ROUGE});
      if(!enR){ if(T>=tVraieQ2) rondNombreE(c,'?',80,190,44,{z:zoom(T,tVraieQ2,.5),coul:ORANGE}); }
      else { arcFlecheCpd5(c,QX,QY,QR,8,7,VERT,lu(T,tRecule2r,.8));
        if(T>=tRecule2r) etiquetteME(c,'je recule de 1'+NBSP+'heure',270,480,36,{z:zoom(T,tRecule2r,.45),coul:VERT});
        if(T>=tSeptH2r) etiquetteME(c,'7'+NBSP+'heures',270,560,50,{z:zoom(T,tSeptH2r,.45),coul:BLEU,lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : il est midi ; où sont les aiguilles ? trois petites horloges A, B, C */
      salleCpd5(c); const enR=T>=r1;
      horlogeDO(c,QX,175,110,{h:12,vis:enR?{h:lu(T,tDouze1r,.6),m:lu(T,tDouze1r+.4,.6)}:{h:0,m:0},nb:enR?{12:bref(T,tDouze1r)}:{}});
      if(T>=tMidiQ1) etiquetteME(c,'midi',QX,350,44,{z:zoom(T,tMidiQ1,.45),coul:FONCE});
      if(!enR&&T>=tAiguillesQ1) rondNombreE(c,'?',80,175,44,{z:zoom(T,tAiguillesQ1,.5),coul:ORANGE});
      victorCpd5(c,-25,690,.85);
      const PX=[118,278,438], OPT=[{nh:0,nm:6},{nh:0,nm:0},{nh:6,nm:6}], TL=[tAq1,tBq1,tCq1];
      for(let i=0;i<3;i++){ if(T<TL[i]-.1) continue; const z=zoom(T,TL[i],.45);
        if(enR&&i===1) lueurCP(c,PX[i],540,88,lu(T,tB1));
        horlogeDO(c,PX[i],540,62,{h:null,...OPT[i],z,coque:'#1f3a93'});
        rondNombreE(c,'ABC'[i],PX[i],650,26,{z,coul:enR&&i!==1?'#adb5bd':CRAIE.jaune}); }
      tab.maj(); return; }

    if(T>=re){ /* une autre horloge qui retarde : elle montre 1 heure de moins, j'avance de 1 heure */
      salleCpd5(c);
      horlogeDO(c,340,380,230,{h:5,coque:'#495057',nb:{6:lu(T,tAvance3+.4)}});
      arcFlecheCpd5(c,340,380,230,5,6,VERT,lu(T,tAvance3,.8));
      if(T>=tRetarde3) etiquetteME(c,'elle retarde de 1'+NBSP+'heure',880,140,36,{z:zoom(T,tRetarde3,.45),coul:ROUGE});
      if(T>=tMoins3) etiquetteME(c,'1'+NBSP+'heure de moins',880,250,40,{z:zoom(T,tMoins3,.45),coul:FONCE});
      if(T>=tAvance3) etiquetteME(c,'j\'avance de 1'+NBSP+'heure',880,380,42,{z:zoom(T,tAvance3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=av){ /* l'horloge du phare avance : 1 heure de plus ; je recule de 1 heure */
      salleCpd5(c);
      horlogeDO(c,340,380,230,{h:3,coque:'#1f3a93',nb:{2:lu(T,tUn2+.4)}});
      arcFlecheCpd5(c,340,380,230,3,2,VERT,lu(T,tRecule2,.8));
      if(T>=tAvance2) etiquetteME(c,'elle avance de 1'+NBSP+'heure',880,140,36,{z:zoom(T,tAvance2,.45),coul:ROUGE});
      if(T>=tPlus2) etiquetteME(c,'1'+NBSP+'heure de plus',880,250,40,{z:zoom(T,tPlus2,.45),coul:FONCE});
      if(T>=tRecule2) etiquetteME(c,'je recule de 1'+NBSP+'heure',880,380,42,{z:zoom(T,tRecule2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=mi){ /* midi : 12 heures pile, les 2 aiguilles sur le 12, l'une sur l'autre */
      salleCpd5(c);
      horlogeDO(c,340,380,230,{h:12,coque:'#1f3a93',lueur:{h:lu(T,tPetite1)*(T<tGrande1?1:.4),m:lu(T,tGrande1)},nb:{12:bref(T,tDouze1)}});
      if(T>=tDouzeH1) etiquetteME(c,'midi = 12'+NBSP+'heures',880,110,46,{z:zoom(T,tDouzeH1,.45),coul:FONCE});
      if(T>=tDouze1) etiquetteME(c,'la petite sur le 12',880,215,42,{z:zoom(T,tDouze1,.45),coul:BLEU});
      if(T>=tAussi1) etiquetteME(c,'la grande aussi',880,320,42,{z:zoom(T,tAussi1,.45),coul:ROUGE});
      if(T>=tLune1) etiquetteME(c,'l\'une sur l\'autre',880,425,42,{z:zoom(T,tLune1,.45),coul:FONCE,lueur:1});
      tab.maj(); return; }

    /* le phare sur ses rochers, Victor, les mouettes sur la rambarde */
    merCpd5(c);
    phareCpd5(c,860,640,T,{horloge:T>=tHorloge0-.2});
    for(const [mx,k,d] of [[775,0,-1],[945,2,1]]) mouetteE(c,mx,640-440-70,.7,{T,k,dir:d});
    mouetteE(c,560,150,.8,{aile:1,T,k:1,dir:1});
    victorCpd5(c,150,690,1.6,{montre:T>=tHorloge0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Il est midi.'),qa('Où sont les aiguilles\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('L\'horloge du phare'),qb('avance de 1 heure.'),qb('Elle montre 8 heures.'),qb('Quelle est'),qb('la vraie heure\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse A\u00a0!');
  const H=n=>n+NBSP+'heures';
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la petite sur le 12, la grande sur le 6',tqa('A'),tqa('6')],['les 2 sur le 12',tqa('B'),tqa('12',2)],['les 2 sur le 6',tqa('C'),tqa('6',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B\u00a0!']],
      reponse:[ra('À midi,'),ra('les 2 aiguilles'),ra('sont sur le 12,'),ra('l\'une sur l\'autre.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[H(7),tqb('A'),tqb('7')],[H(9),tqb('B'),tqb('9')],[H(8),tqb('C'),tqb('8',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A\u00a0!']],
      reponse:[rb('L\'horloge avance\u00a0:'),rb('je recule de 1 heure.'),rb('Juste avant 8,'),rb('il y a 7\u00a0:'),rb('il est 7 heures.'),rb('9 heures,'),rb('c\'est avancer'),rb('au lieu de reculer\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-midi')-.3,'Le défi<br>de l\'heure&nbsp;!');
  return { clips,FIN,titre:'L\'horloge du phare',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mi,av,re,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpd5R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
