/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 12 : « La file de la poissonnière » (micro ce1_ordinal_rang_precedents), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-devant-paysage.json.
   Lucie, la poissonnière (bottes blanches, tablier), devant son étal de poissons sur la glace, à gauche. Les clients font la queue ;
   une flèche « devant » montre le sens de la file. Ti Margo est le 5ᵉ : 1, 2, 3, 4 devant lui ; 5 − 1 = 4.
   À l'envers : trois personnes devant une dame → 3 + 1 = 4, elle est 4ᵉ.
   Questions : Tom est 8ᵉ → C sept (8 − 1 = 7) ; six personnes devant Jade → A septième (6 + 1 = 7).
   Zone visible du tableau ≈ x 0 → 1056 ; questions et réponses entre x 8 et 515 (la carte commence vers 530). Ceinture blanche.
   ============================================================ */

/* La poissonnerie : le mur carrelé, le sol */
function boutiqueDo12PE(c){ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(116,192,252,.45)'; c.lineWidth=3;
  for(let y=0;y<600;y+=60){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  for(let x=-170;x<1226;x+=60){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,600); c.stroke(); }
  c.fillStyle='#ced4da'; c.fillRect(-170,600,1396,200); c.fillStyle='rgba(0,0,0,.07)'; for(let x=-170;x<1226;x+=120) c.fillRect(x,600,4,200); }
/* L'étal : le comptoir de x0 à x1 (dessus en y), la glace pilée et les poissons dessus */
function etalDo12PE(c,x0,x1,y,T=0){ c.fillStyle='#868e96'; for(const x of [x0+30,x1-46]) c.fillRect(x,y+20,16,720-y);
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,x1-x0,40,6); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x0+6,y+2); for(let x=x0+6;x<=x1-6;x+=22) c.quadraticCurveTo(x+11,y-26,x+22,y+2); c.closePath(); c.fill();
  c.fillStyle='rgba(165,216,255,.6)'; for(let x=x0+20;x<x1-10;x+=37){ c.beginPath(); c.arc(x,y-6,6,0,7); c.fill(); }
  const P=[['#74c0fc',1],['#ffa8a8',-1],['#adb5bd',1],['#74c0fc',-1],['#ffc078',1]];
  for(let k=0,x=x0+70;x<x1-40;x+=78,k++) poissonE(c,x,y-26-(k%2)*14,96,P[k%5][0],{dir:P[k%5][1],T,k}); }
/* Un client vu de face : (x, y) = les pieds ; s = l'échelle (≈ 270 px de haut à s = 1) ; k = sa tenue ; robe ; lueur = halo doré */
function personneDo12PE(c,x,y,s,{k=0,lueur=0,robe=false}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-134,76,152,0,0,7); c.fill(); }
  const HAUT=['#4dabf7','#ff8787','#69db7c','#ffd43b','#b197fc','#ffa94d','#63e6be'][k%7], BAS=['#495057','#1c7ed6','#5c3d1e','#343a40'][k%4],
    PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#adb5bd'][k%5];
  if(robe){ c.fillStyle=PEAU; c.fillRect(-20,-70,14,62); c.fillRect(6,-70,14,62);
    c.fillStyle=HAUT; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(-34,-200); c.lineTo(34,-200); c.lineTo(58,-66); c.lineTo(-58,-66); c.closePath(); c.fill(); c.stroke(); }
  else { c.fillStyle=BAS; c.beginPath(); c.roundRect(-30,-124,27,118,6); c.roundRect(3,-124,27,118,6); c.fill(); }
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(-16,-4,20,8,0,0,7); c.ellipse(16,-4,20,8,0,0,7); c.fill();
  c.strokeStyle=PEAU; c.lineWidth=14; c.lineCap='round'; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*34,-200); c.lineTo(sx*40,-116); c.stroke(); } c.lineCap='butt';
  c.fillStyle=HAUT; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-216,76,robe?70:100,16); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-8,-228,16,14); c.beginPath(); c.arc(0,-250,30,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(0,-256,31,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(robe){ for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*28,-236,9,22,0,0,7); c.fill(); } }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-250,4,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-240,8,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Lucie, la poissonnière : bottes blanches, tablier rayé, calot blanc ; elle tient un poisson ; (x, y) = les pieds */
function lucieDo12PE(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); const peau='#e0ac69';
  c.fillStyle='#1c3d5a'; c.beginPath(); c.roundRect(-30,-124,27,80,6); c.roundRect(3,-124,27,80,6); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-64,30,60,6); c.roundRect(2,-64,30,60,6); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-18,-4,22,8,0,0,7); c.ellipse(18,-4,22,8,0,0,7); c.fill(); c.stroke();
  c.strokeStyle=peau; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-200); c.lineTo(-48,-120); c.moveTo(34,-200); c.lineTo(66,-150+5*Math.sin(T*1.6)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.roundRect(-38,-216,76,100,16); c.fill(); c.stroke();
  for(let i=0;i<5;i++){ c.fillStyle=i%2?'#fff':'#1c7ed6'; c.fillRect(-30+i*12,-196,12,150); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.strokeRect(-30,-196,60,150);
  c.fillStyle=peau; c.fillRect(-8,-228,16,14); c.beginPath(); c.arc(0,-250,30,0,7); c.fill();
  c.fillStyle='#7a4a2a'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*28,-240,9,20,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-292,60,26,[12,12,3,3]); c.fill(); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*10,-250,4,0,7); c.fill(); }
  c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-240,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); poissonE(c,x+70*s,y-150*s,80*s,'#74c0fc',{dir:1,T}); }
/* Une flèche horizontale épaisse de x1 vers x2 (u = son avancée), son mot au-dessus de la POINTE */
function flecheDo12PE(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1,taille=44}={}){ if(z<=0||u<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*28,y-28); c.lineTo(xe-d*28,y+28); c.closePath(); c.fill();
  if(mot&&u>=1) etiquetteME(c,mot,x2-d*Math.max(60,taille*2),y-64,taille,{z,coul,fond:'#fff4e6',bord:coul}); }
/* Un calcul écrit morceau par morceau : parts = [[texte, instant], …], centré en x */
function calculDo12PE(c,parts,x,y,taille,coul,T){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  const w=parts.map(([s])=>c.measureText(s+' ').width), W=w.reduce((a,b)=>a+b,0)-c.measureText(' ').width; let xx=x-W/2;
  parts.forEach(([s,t],i)=>{ if(T>=t){ const k=Math.min(1.15,zoom(T,t,.4)); c.save(); c.translate(xx+w[i]/2,y); c.scale(k,k); c.fillStyle=coul; c.textAlign='center'; c.fillText(s,0,0); c.restore(); } xx+=w[i]; });
  c.restore(); }

FILMS['devant']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.125,'01-rang':2.87,'02-devant':10.86,'03-a-l-envers':7.68,'04-question':14.66,'04b-reponse':6.015,
    '05-question':14.795,'05b-reponse':8.005,'06-appris':5.895,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-rang':1.2,'02-devant':1.4,'03-a-l-envers':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rg,dv,en,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tLucie0=m0('Lucie'), tClients0=m0('clients');
  const m1=(w,n=1)=>mot('01-rang',w,n), tCinq1=m1('cinquième'), tFile1=m1('file');
  const m2=(w,n=1)=>mot('02-devant',w,n), tDevant2=m2('devant'), tPas2=m2('Pas'), tCinqP2=m2('cinq'), tCompte2=m2('compte'),
    tN2=[m2('un'),m2('deux'),m2('trois'),m2('quatre')], tCinqB2=m2('cinq',2), tMoins2=m2('moins'), tUnB2=m2('un',2), tQuatreB2=m2('quatre',2);
  const m3=(w,n=1)=>mot('03-a-l-envers',w,n), tEnvers3=m3("l'envers"), tTrois3=m3('trois'), tToi3=m3('toi'), tQuat3=m3('quatrième'),
    tTroisB3=m3('trois',2), tPlus3=m3('plus'), tUn3=m3('un'), tQuatre3=m3('quatre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tTomQ1=mq1('Tom'), tHuitQ1=mq1('huitième'), tDevantQ1=mq1('devant');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTom1=mr1('Tom'), tPas1=mr1('pas'), tHuit1=mr1('huit'), tMoins1=mr1('moins'), tUn1=mr1('un'), tSept1=mr1('sept');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSixQ2=mq2('Six'), tJadeQ2=mq2('Jade'), tPlaceQ2=mq2('place');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSix2=mr2('Six'), tJade2=mr2('Jade'), tSixB2=mr2('six',2), tPlus2=mr2('plus',2), tUn2=mr2('un'), tSept2=mr2('sept'), tSeptieme2=mr2('septième');
  const mA=(w,n=1)=>mot('06-appris',w,n), tCinqA=mA('cinquième'), tQuatreA=mA('quatre'), tDevantA=mA('devant'), tCompteA=mA('compte');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';

  /* le grand décor : l'étal de -170 à 120, Lucie en x 190, la file de 330 à 890 (pas de 140) */
  const GX=i=>335+i*170, GY=660, GS=1.3;
  /* le petit décor des questions (x < 515) : l'étal coupé au bord, la file serrée */
  const PY=620;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const AX=i=>230+i*152;
      for(let i=0;i<4;i++) personneDo12PE(c,AX(i),440,.95,{k:i+1,lueur:T>=tQuatreA?1:0});
      copainE(c,'margo',AX(4),440,1.65,T>=tCinqA?1:0);
      flecheDo12PE(c,860,200,150,'',{u:entreE(T,ap+.3,ap+.9)});
      if(T>=tCinqA){ const X=400, hw=rangDO(c,5,X,530,80,{coul:CRAIE.blanc,z:zoom(T,tCinqA,.45)});
        if(T>=tQuatreA) ecrire(c,'→ 4 devant',X+hw+26,530,72*zoom(T,tQuatreA,.4),CRAIE.jaune,'left'); }
      if(T>=tCompteA) ecrire(c,'je ne me compte pas',528,640,64*zoom(T,tCompteA,.4),CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : six personnes devant Jade */
      boutiqueDo12PE(c); etalDo12PE(c,-170,-72,440,T); const enR=T>=r2, X=i=>-28+i*80;
      flecheDo12PE(c,505,-40,270,'devant',{z:zoom(T,q2+.3,.45),u:entreE(T,q2+.3,q2+.9)});
      for(let i=0;i<6;i++) personneDo12PE(c,X(i),PY,.92,{k:i+2,robe:i===2||i===4,lueur:enR?(T>=tSix2?.6:0):(T>=tSixQ2?.45:0)});
      enfantE(c,X(6),PY,1,{k:1,T,lueur:enR&&T>=tJade2?1:0});
      if(T>=tSixQ2&&!enR){ etiquetteME(c,'6 devant',X(2.5),330,46,{z:zoom(T,tSixQ2,.45),coul:BLEU}); }
      if(T>=tJadeQ2) etiquetteME(c,'Jade',X(6)-14,366,40,{z:zoom(T,tJadeQ2,.45),coul:ROSE});
      if(enR){ calculDo12PE(c,[['6',tSixB2],['+',tPlus2],['1',tUn2],['=',tSept2],['7',tSept2]],260,90,84,VERT,T);
        if(T>=tSeptieme2) rangDO(c,7,X(6),662,46,{carton:true,z:zoom(T,tSeptieme2,.45),lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : Tom est 8ᵉ */
      boutiqueDo12PE(c); etalDo12PE(c,-170,-72,440,T); const enR=T>=r1, X=i=>-28+i*72;
      flecheDo12PE(c,505,-40,270,'devant',{z:zoom(T,q1+.3,.45),u:entreE(T,q1+.3,q1+.9)});
      for(let i=0;i<7;i++){ const ts=tSept1+i*.12; personneDo12PE(c,X(i),PY,.82,{k:i,robe:i===1||i===5,lueur:enR&&T>=ts?.7:0}); }
      enfantE(c,X(7),PY,.9,{k:4,T,lueur:!enR&&T>=tHuitQ1?.6:0});
      if(T>=tTomQ1) etiquetteME(c,'Tom',X(7)-14,385,40,{z:zoom(T,tTomQ1,.45),coul:ROSE});
      if(T>=tHuitQ1) rangDO(c,8,X(7)-6,662,46,{carton:true,z:zoom(T,tHuitQ1,.45)});
      if(enR){ if(T>=tPas1) etiquetteME(c,'pas Tom',X(7)-30,322,36,{z:zoom(T,tPas1,.45),coul:ORANGE});
        calculDo12PE(c,[['8',tHuit1],['−',tMoins1],['1',tUn1],['=',tSept1],['7',tSept1]],260,90,84,VERT,T); }
      else if(T>=tDevantQ1) rondNombreE(c,'?',260,100,44,{z:zoom(T,tDevantQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le grand décor : la poissonnerie, l'étal, Lucie, la file */
    boutiqueDo12PE(c); lucieDo12PE(c,30,GY,1.25,T); etalDo12PE(c,-170,130,470,T);
    if(T<en){ /* la file de Ti Margo : 4 clients, puis lui (le 5ᵉ) */
      const lu=i=>{ if(T<dv) return 0; if(T>=tCinqB2) return .6; return T>=tN2[i]?.75:0; };
      for(let i=0;i<4;i++) personneDo12PE(c,GX(i),GY,GS,{k:i,robe:i===1||i===3,lueur:lu(i)});
      copainE(c,'margo',GX(4),GY,2.05,(T>=tCinq1&&T<dv)||(T>=dv&&T<tCompte2)?.9:0);
      if(T>=tLucie0&&T<rg) etiquetteME(c,'Lucie',30,250,50,{z:zoom(T,tLucie0,.45),coul:ROSE});
      if(T>=tClients0) flecheDo12PE(c,1000,300,170,'devant',{z:T<rg?zoom(T,tClients0+.6,.45):1,u:T<rg?entreE(T,tClients0,tClients0+.6):1});
      if(T>=tCinq1) rangDO(c,5,GX(4),694,52,{carton:true,z:zoom(T,tCinq1,.45),lueur:T>=tCinqP2&&T<tCompte2?1:0});
      if(T>=dv){ tN2.forEach((t,i)=>{ if(T>=t) etiquetteME(c,String(i+1),GX(i),694,46,{z:zoom(T,t,.45),coul:BLEU}); });
        if(T>=tPas2&&T<tN2[0]) etiquetteME(c,'pas 5 !',GX(4),300,46,{z:zoom(T,tPas2,.45),coul:ORANGE});
        if(T>=tCompte2&&T<tCinqB2) etiquetteME(c,'pas moi',GX(4),300,46,{z:zoom(T,tCompte2,.45),coul:ORANGE});
        calculDo12PE(c,[['5',tCinqB2],['−',tMoins2],['1',tUnB2],['=',tQuatreB2],['4',tQuatreB2]],780,80,84,VERT,T); }
      tab.maj(); return; }
    /* à l'envers : trois personnes devant une dame */
    const ue=entreE(T,en,en+.6);
    for(let i=0;i<3;i++) personneDo12PE(c,GX(i)+80*(1-ue),GY,GS,{k:i+3,lueur:T>=tTrois3?.6:0});
    personneDo12PE(c,GX(3)+80*(1-ue),GY,GS,{k:6,robe:true,lueur:T>=tToi3?1:0});
    flecheDo12PE(c,1000,300,170,'devant');
    if(T>=tTrois3) for(let i=0;i<3;i++) etiquetteME(c,String(i+1),GX(i),694,46,{z:zoom(T,tTrois3+i*.12,.45),coul:BLEU});
    if(T>=tToi3) etiquetteME(c,'toi',GX(3),268,46,{z:zoom(T,tToi3,.45),coul:ROSE});
    if(T>=tQuat3) rangDO(c,4,GX(3),694,52,{carton:true,z:zoom(T,tQuat3,.45),lueur:1});
    calculDo12PE(c,[['3',tTroisB3],['+',tPlus3],['1',tUn3],['=',tQuatre3],['4',tQuatre3]],820,80,84,VERT,T);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Tom est le huitième'),qa('de la file.'),qa('Combien de personnes'),qa(`devant lui${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  const chiffre=(p,t)=>phraseE(t,p[3]);
  qb('Question !'); const phrase2=[chiffre(qb('Six personnes sont'),'6 personnes sont'),qb('devant Jade.'),qb(`Quelle est sa place${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const egal=(p,t)=>{ const ts=p[3]; return phraseE(t,[ts[0],ts[1],ts[2],ts[3],ts[3]]); }; /* « 6 + 1 = 7 » sur « six plus un, sept » */
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['8',tqa('A'),tqa('huit')],['9',tqa('B'),tqa('neuf')],['7',tqa('C'),tqa('sept')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Tom ne se compte'),chiffre(ra(`pas${NBSP}: huit moins un,`),`pas${NBSP}: 8 − 1,`),chiffre(ra('sept personnes.'),'7 personnes.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['7<sup>e</sup>',tqb('A'),tqb('septième')],['5<sup>e</sup>',tqb('B'),tqb('cinquième')],['6<sup>e</sup>',tqb('C'),tqb('sixième')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[chiffre(rb('Six devant, plus'),'6 devant, plus'),rb(`Jade elle-même${NBSP}:`),egal(rb('six plus un, sept.'),'6 + 1 = 7.'),rb('Elle est septième'+NBSP+'!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-devant')-.3,'5<sup>e</sup> de la file&nbsp;:<br>4 devant moi&nbsp;!');
  return { clips,FIN,titre:'La file de la poissonnière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,rg,dv,en,q1,r1,q2,r2,ap,f],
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
