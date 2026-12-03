/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 11 : « Les moutons du berger » (micro ce1_ordinal_rang_file), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-file-paysage.json.
   Elias, le berger (chapeau, bâton) ; ses moutons passent en file la barrière de l'enclos, à gauche.
   Une flèche « devant » montre le sens de la file : le 1ᵉʳ est celui qui est devant. Les numéros des clochettes : 7, 3, 9, 5, 1, 4 ;
   le 2ᵉ porte le 3 : la place n'est pas le numéro. Le dernier des six = 6ᵉ.
   Questions : file 8, 4, 6, 2, 9 → le 3ᵉ porte B six ; cinq moutons, le noir est 4ᵉ → A quatrième.
   Zone visible du tableau ≈ x 0 → 1056 ; questions et réponses à x < 520 (la carte commence vers 530). Ceinture blanche.
   ============================================================ */

/* La colline : le ciel, l'herbe */
function collineDo11PE(c){ const g=c.createLinearGradient(0,-40,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(-170,380); c.quadraticCurveTo(500,250,1226,360); c.lineTo(1226,760); c.lineTo(-170,760); c.closePath(); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-170,560,1396,200);
  c.fillStyle='rgba(255,255,255,.85)'; for(const [x,y,r] of [[700,90,40],[750,80,52],[810,95,38]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }
/* La barrière ouverte de l'enclos : le poteau en xB ; l'enclos (clôture) à sa gauche ; le battant ouvert vers le haut de l'image */
function barriereDo11PE(c,xB,yB,h=170){ c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineCap='round';
  for(const y of [yB-h*.75,yB-h*.4]){ c.beginPath(); c.moveTo(-170,y); c.lineTo(xB-14,y); c.stroke(); }
  for(let x=xB-90;x>-170;x-=90){ c.fillStyle='#8a5a2b'; c.fillRect(x-7,yB-h,14,h); }
  c.fillStyle='#6b3a10'; c.fillRect(xB-12,yB-h-20,24,h+20);
  c.strokeStyle='#a0703c'; c.lineWidth=9; c.beginPath(); c.moveTo(xB,yB-h*.8); c.lineTo(xB+60,yB-h*1.2); c.moveTo(xB,yB-h*.25); c.lineTo(xB+60,yB-h*.65); c.moveTo(xB+60,yB-h*1.2); c.lineTo(xB+60,yB-h*.65); c.stroke(); }
/* Un mouton tourné vers la gauche : (x, y) = les pieds ; s = l'échelle ; noir ; num = le numéro de la clochette (zNum, lNum) ; lueur = halo */
function moutonDo11PE(c,x,y,s,{noir=false,num=null,zNum=1,lNum=0,lueur=0,T=0,k=0}={}){
  const bob=Math.sin(T*3+k)*2;
  c.save(); c.translate(x,y+bob); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(-8,-80,104,84,0,0,7); c.fill(); }
  c.fillStyle='#343a40'; for(const dx of [-42,-20,22,44]) c.fillRect(dx-6,-40,12,40);
  const laine=noir?'#343a40':'#f8f9fa', ombre=noir?'#212529':'#ced4da';
  c.fillStyle=ombre; c.beginPath(); c.ellipse(4,-76,72,46,0,0,7); c.fill();
  c.fillStyle=laine; for(const [dx,dy,r] of [[-40,-92,28],[-12,-104,30],[20,-102,30],[48,-88,26],[-44,-62,26],[-10,-56,28],[24,-58,28],[52,-66,24]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  c.fillStyle=noir?'#212529':'#495057'; c.beginPath(); c.ellipse(-80,-96,22,28,-.4,0,7); c.fill();
  c.beginPath(); c.ellipse(-70,-118,14,7,-.9,0,7); c.fill();
  c.fillStyle=laine; c.beginPath(); c.arc(-74,-122,12,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-88,-100,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-89,-100,2.6,0,7); c.fill();
  c.restore();
  if(num!==null&&zNum>0){ const k2=Math.min(1.15,zNum), cx=x-64*s, cy=y+bob-52*s, r=32*k2;
    c.strokeStyle='#e03131'; c.lineWidth=4; c.beginPath(); c.moveTo(x-80*s,y+bob-78*s); c.lineTo(cx,cy-r); c.stroke();
    if(lNum>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,lNum)})`; c.beginPath(); c.arc(cx,cy,r+14,0,7); c.fill(); }
    c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.arc(cx,cy,r,0,7); c.fill(); c.stroke();
    ecrire(c,String(num),cx,cy+2,Math.round(44*k2),'#212529'); } }
/* Elias, le berger : (x, y) = les pieds ; chapeau, gilet, bâton recourbé */
function eliasDo11PE(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); const peau='#c68642';
  c.strokeStyle='#8a5a2b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-58,0); c.lineTo(-58,-300); c.arc(-40,-300,18,Math.PI,0); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-28,-120,24,120,6); c.roundRect(4,-120,24,120,6); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-16,0,20,8,0,0,7); c.ellipse(16,0,20,8,0,0,7); c.fill();
  c.fillStyle='#f1f3f5'; c.beginPath(); c.roundRect(-34,-236,68,124,16); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-34,-236,24,118,10); c.roundRect(10,-236,24,118,10); c.fill();
  c.strokeStyle=peau; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-222); c.lineTo(-56,-170); c.moveTo(30,-222); c.lineTo(44,-150+6*Math.sin(T*1.5)); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-272,36,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-272,4.5,0,7); c.arc(12,-272,4.5,0,7); c.fill();
  c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.arc(0,-260,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,-300,62,12,0,0,7); c.fill(); c.beginPath(); c.roundRect(-34,-340,68,44,[16,16,4,4]); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-34,-312,68,9);
  c.restore(); }
/* Une flèche horizontale épaisse de x1 vers x2 (u = son avancée), son mot au-dessus de la POINTE */
function flecheDo11PE(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1,taille=44}={}){ if(z<=0||u<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*28,y-28); c.lineTo(xe-d*28,y+28); c.closePath(); c.fill();
  if(mot&&u>=1) etiquetteME(c,mot,x2-d*Math.max(60,taille*2),y-64,taille,{z,coul,fond:'#fff4e6',bord:coul}); }

FILMS['file']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.76,'01-premier':6.31,'02-place-numero':9.775,'03-dernier':5.375,'04-question':12.375,'04b-reponse':10.32,
    '05-question':13.7,'05b-reponse':9.995,'06-appris':7.78,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-premier':1.2,'02-place-numero':1.2,'03-dernier':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pr,pn,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tElias0=m0('Elias'), tBarr0=m0('barrière');
  const m1=(w,n=1)=>mot('01-premier',w,n), tFile1=m1('file'), tPrem1=m1('premier'), tDevant1=m1('devant'), tBarr1=m1('barrière');
  const m2=(w,n=1)=>mot('02-place-numero',w,n), tNum2=m2('numéro'), tDeux2=m2('deuxième'), tTrois2=m2('trois'), tPlace2=m2('place');
  const m3=(w,n=1)=>mot('03-dernier',w,n), tDern3=m3('dernier'), tSix3=m3('six'), tDernB3=m3('dernier',2), tSixieme3=m3('sixième');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTroisQ1=mq1('troisième'), tMoutonQ1=mq1('mouton');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tP1r=[mr1('Premier'),mr1('deuxième'),mr1('troisième')], tSix1r=mr1('six'), tTrois1r=mr1('Trois'), tPlace1r=mr1('place'), tNum1r=mr1('numéro',2);
  const mq2=(w,n=1)=>mot('05-question',w,n), tNoirQ2=mq2('noir'), tFileQ2=mq2('file');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tDevant2r=mr2('devant'), tP2r=[mr2('premier',2),mr2('deuxième'),mr2('troisième'),mr2('quatrième')];
  const mA=(w,n=1)=>mot('06-appris',w,n), tFileA=mA('file'), tDevantA=mA('devant'), tLuiA=mA('lui'), tPlaceA=mA('place'), tNumA=mA('numéro');
  const finTitre=tElias0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const NUMS=[7,3,9,5,1,4], NUMS_Q1=[8,4,6,2,9];

  /* le grand décor : la barrière en x 70, six moutons de 210 à 900 (pas de 136) */
  const GX=i=>170+i*150, GY=610, GS=.8;
  /* le petit décor des questions (x < 520) : la barrière en x 40, cinq moutons (pas de 92) */
  const PX=i=>42+i*104, PY=580, PS=.7;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tFileA){ for(let i=0;i<4;i++) moutonDo11PE(c,330+i*165,380,1.1,{T,k:i,lueur:i===0&&T>=tDevantA?1:0});
        flecheDo11PE(c,760,220,175,T>=tDevantA?'devant':'',{u:entreE(T,tFileA,tFileA+.7),z:T>=tDevantA?zoom(T,tDevantA,.45):1}); }
      if(T>=tDevantA) rangDO(c,1,528,470,76,{suite:'est devant',coul:CRAIE.blanc,z:zoom(T,tDevantA,.45)});
      if(T>=tPlaceA) ecrire(c,'la place n\'est pas le numéro',528,600,62*zoom(T,tPlaceA,.4),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le mouton noir */
      collineDo11PE(c); barriereDo11PE(c,-62,PY+10,140); const enR=T>=r2;
      flecheDo11PE(c,500,-30,380,'devant',{z:zoom(T,q2+.3,.45),u:entreE(T,q2+.3,q2+.9)});
      for(let i=0;i<5;i++){ const l=enR&&(i===0&&T>=tDevant2r&&T<tP2r[0]||T>=tP2r[i]&&i<4)?(i===3?1:.6):0;
        moutonDo11PE(c,PX(i),PY,PS,{noir:i===3,T,k:i,lueur:i===3&&T>=tNoirQ2&&!enR?.6:l}); }
      if(enR) tP2r.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,PX(i),640,i===0?44:48,{carton:true,z:zoom(T,t,.45),lueur:i===3?1:0}); });
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : le numéro du troisième mouton */
      collineDo11PE(c); barriereDo11PE(c,-62,PY+10,140); const enR=T>=r1;
      flecheDo11PE(c,500,-30,380,'devant',{z:zoom(T,q1+.3,.45),u:entreE(T,q1+.3,q1+.9)});
      for(let i=0;i<5;i++) moutonDo11PE(c,PX(i),PY,PS,{num:NUMS_Q1[i],T,k:i,lueur:enR&&T>=tP1r[Math.min(i,2)]&&i<3?(i===2?1:.6):0,lNum:enR&&i===2&&T>=tSix1r?1:0});
      if(!enR){ if(T>=tTroisQ1){ rangDO(c,3,300,80,54,{suite:'mouton',carton:true,z:zoom(T,tTroisQ1,.45)}); rondNombreE(c,'?',486,80,32,{z:zoom(T,tMoutonQ1,.5),coul:ORANGE}); } }
      else { tP1r.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,PX(i),640,i===0?44:48,{carton:true,z:zoom(T,t,.45)}); });
        if(T>=tPlace1r) rangDO(c,3,260,72,50,{suite:': sa place',carton:true,coul:BLEU,z:zoom(T,tPlace1r,.45)});
        if(T>=tNum1r) etiquetteME(c,'6 : son numéro',260,156,46,{z:zoom(T,tNum1r,.45),coul:ROSE}); }
      tab.maj(); return; }

    /* le grand décor : la colline, la barrière, la file, Elias */
    collineDo11PE(c); barriereDo11PE(c,80,GY+10,190);
    const avance=T<pr?-60*douxE(entreE(T,finTitre,tBarr0+.6)):-60;
    const lu=i=>{ if(T>=de) return i===5&&T>=tDern3?1:0; if(T>=pn) return i===1&&T>=tDeux2?1:0; if(T>=pr) return i===0&&T>=tPrem1?1:0; return 0; };
    if(T<pr) eliasDo11PE(c,990,660,1.4,T);
    for(let i=0;i<6;i++) moutonDo11PE(c,GX(i)+60+avance,GY,GS,{T,k:i,lueur:lu(i),num:T>=pn?NUMS[i]:null,zNum:T>=pn?zoom(T,tNum2+i*.12,.4):0,lNum:T>=pn&&T<de&&i===1&&T>=tTrois2?1:0});
    if(T<pr){ if(T>=tElias0) etiquetteME(c,'Elias',950,100,52,{z:zoom(T,tElias0,.45),coul:ROSE}); tab.maj(); return; }
    flecheDo11PE(c,960,200,330,'devant',{z:T<pn?zoom(T,tFile1+.6,.45):1,u:T<pn?entreE(T,tFile1,tFile1+.6):1});
    if(T<pn){ if(T>=tPrem1) rangDO(c,1,GX(0),665,56,{carton:true,z:zoom(T,tPrem1,.45)}); }
    else if(T<de){ if(T>=tDeux2) rangDO(c,2,GX(1),665,56,{carton:true,z:zoom(T,tDeux2,.45)});
      if(T>=tPlace2) etiquetteME(c,'la place n\'est pas le numéro',560,70,42,{z:zoom(T,tPlace2,.45)}); }
    else { if(T>=tSix3) etiquetteME(c,'6 moutons',560,70,48,{z:zoom(T,tSix3,.45),coul:BLEU});
      if(T>=tSixieme3) rangDO(c,6,860,665,56,{suite:': le dernier',carton:true,z:zoom(T,tSixieme3,.45),lueur:1}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Quel numéro porte'),qa(`le troisième mouton${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Quelle est la place'),qb('du mouton noir'),qb(`dans la file${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const chiffre=(p,t)=>phraseE(t,p[3]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['3',tqa('A'),tqa('trois')],['6',tqa('B'),tqa('six')],['4',tqa('C'),tqa('quatre')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Premier, deuxième,'),ra(`troisième${NBSP}:`),chiffre(ra('il porte le numéro six.'),'il porte le numéro 6.'),chiffre(ra('Trois, c\'est'),'3, c\'est'),ra('sa place,'),ra('pas son numéro.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['4<sup>e</sup>',tqb('A'),tqb('quatrième')],['2<sup>e</sup>',tqb('B'),tqb('deuxième')],['5<sup>e</sup>',tqb('C'),tqb('cinquième')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('Je compte depuis'),rb('le premier, celui qui'),rb(`est devant la barrière${NBSP}:`),rb('premier, deuxième,'),rb('troisième, quatrième.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-place-numero')-.3,'Le 2<sup>e</sup> porte<br>le numéro 3&nbsp;!');
  return { clips,FIN,titre:'Les moutons du berger',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pr,pn,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
