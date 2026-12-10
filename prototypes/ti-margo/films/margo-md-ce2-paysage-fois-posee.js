/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — PAYSAGE 19 : « Les traverses du poseur de voies » (micro ce2_multiplication_posee), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-posee-paysage.json.
   Malik pose les voies : un tronçon = 24 traverses. 24 × 3 posée : 3 × 4 = 12 (2, je retiens 1), 3 × 2 = 6, 6 + 1 = 7 → 72.
   24 × 13 : 1re ligne 72 (24 × 3), 2e ligne 240 (24 × 10, un zéro orange), 72 + 240 = 312.
   Q1 : 36 × 4. A 124, B 1 224, C 144 → C (4 × 6 = 24, je retiens 2 ; 4 × 3 = 12, 12 + 2 = 14 ; 124 : la retenue oubliée, barré).
   Q2 : 32 × 14, 1re ligne 128 ; la 2e ligne ? A 320, B 32, C 3 200 → A (le 1 de 14 vaut une dizaine ; 32 × 10 = 320 ; 128 + 320 = 448).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Md19P).
   ============================================================ */

/* La multiplication POSÉE (même dessin que le short 19) : (x, y) = le milieu de la colonne des unités, sur la ligne du nombre du haut.
   lignes : [{s, ts, coul, orange}] sous le trait, ts depuis les unités ; plus : instant du « + » ; somme : {s, ts} ; retenues : [{col, v, t}] ; lueurs */
function poseeMulMd19PE(c,T,x,y,taille,haut,bas,{nCol=3,lignes=[],plus=null,somme=null,retenues=[],lueurs={},entetes=true,z=1,tBas=0}={}){ if(z<=0) return;
  const col=taille*.8, R=['u','d','c','m'], X=i=>x-i*col, pasY=taille*1.12;
  c.save(); c.globalAlpha=Math.min(1,z);
  const nL=lignes.length+(somme?1:0), hTot=pasY*(2+nL)+taille*.4;
  R.slice(0,nCol).forEach((r,i)=>{ const l=lueurs[r]||0; if(l>0){ c.fillStyle=`rgba(255,212,59,${.28*l})`; c.beginPath(); c.roundRect(X(i)-col*.48,y-taille*1.45,col*.96,hTot+taille*.6,16); c.fill(); }
    if(entetes) ecrire(c,r,X(i),y-taille*1.15,taille*.45,coulRangNA(r)); });
  const chiffres=(s,yy,ts=null,coul=CRAIE.blanc,orange=[])=>{ const t=String(s).split('').reverse(); t.forEach((ch,i)=>{ if(ts&&ts[i]!=null&&T<ts[i]) return;
    ecrire(c,ch,X(i),yy,taille*(ts&&ts[i]!=null?Math.min(1.1,zoom(T,ts[i],.4)):1),orange.includes(i)?'#ff922b':coul); }); };
  chiffres(haut,y); if(T>=tBas){ chiffres(bas,y+pasY); ecrire(c,'×',X(nCol-1)-col*.95,y+pasY,taille*.9,CRAIE.jaune); }
  for(const rt of retenues){ if(T<rt.t) continue; const i=R.indexOf(rt.col); ecrire(c,rt.v,X(i)+col*.05,y-taille*.72,taille*.48*Math.min(1.15,zoom(T,rt.t,.4)),'#ff922b'); }
  const trait=yy=>{ c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.06); c.lineCap='round'; c.beginPath(); c.moveTo(X(nCol-1)-col*1.4,yy); c.lineTo(X(0)+col*.5,yy); c.stroke(); };
  if(T>=tBas) trait(y+pasY*1.55);
  lignes.forEach((L,k)=>{ const yy=y+pasY*(2.15+k); chiffres(L.s,yy,L.ts,L.coul||CRAIE.blanc,L.orange||[]);
    if(k===1&&plus!=null&&T>=plus) ecrire(c,'+',X(nCol-1)-col*.95,yy,taille*.9,CRAIE.jaune); });
  if(somme){ const yy=y+pasY*(2.15+lignes.length); if(somme.trait==null||T>=somme.trait) trait(yy-pasY*.55); chiffres(somme.s,yy,somme.ts,somme.coul||CRAIE.ok); }
  c.restore(); return {X,pasY}; }
/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd19PE(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* La voie en chantier : ballast, traverses en bois, deux rails ; n traverses posées (de gauche à droite) */
function voieMd19PE(c,x0,x1,y,{n=99,lueur=0}={}){ c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x0-30,y+70); c.lineTo(x0,y-60); c.lineTo(x1,y-60); c.lineTo(x1+30,y+70); c.closePath(); c.fill();
  c.fillStyle='rgba(52,58,64,.35)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc(x0+((k*97)%(x1-x0)),y-50+(k*37)%110,5,0,7); c.fill(); }
  const pas=52; let k=0; for(let x=x0+20;x<x1-10&&k<n;x+=pas,k++){ c.fillStyle=lueur>0?'#c98b4f':'#8a5a2b'; c.fillRect(x,y-55,30,110); c.strokeStyle='#5c3a1a'; c.lineWidth=3; c.strokeRect(x,y-55,30,110); }
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; for(const yy of [y-32,y+22]){ c.fillRect(x0,yy,x1-x0,12); c.strokeRect(x0,yy,x1-x0,12); } }
/* MALIK, le poseur de voies : gilet orange fluo, casque blanc ; il tient une masse ; frappe (−1 → 1) */
function malikMd19PE(c,x,yBas,s=1,{frappe=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-40,-230,36,200,8); c.roundRect(4,-230,36,200,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-46,-50,44,50,8); c.roundRect(2,-50,44,50,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-54,-430,108,230,26); c.fill();
  c.fillStyle='#ff6b00'; c.beginPath(); c.roundRect(-50,-420,100,200,18); c.fill();
  c.fillStyle='#e9ecef'; c.fillRect(-50,-330,100,16); c.fillRect(-50,-270,100,16);
  /* la masse */
  const a=frappe*.2; c.save(); c.translate(-80,-320); c.rotate(-.3+a);
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(0,-60); c.lineTo(0,220); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-38,210,76,48,8); c.fill(); c.restore();
  c.strokeStyle='#1864ab'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-400); c.lineTo(-84,-330); c.moveTo(40,-400); c.lineTo(-60,-250); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-326,15,0,7); c.arc(-64,-246,15,0,7); c.fill();
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-506,46,Math.PI,2*Math.PI); c.fill(); c.stroke(); c.fillRect(-56,-510,112,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-490,6,0,7); c.arc(15,-490,6,0,7); c.fill();
  c.strokeStyle='#3b1f0e'; c.lineWidth=4; c.beginPath(); c.arc(0,-474,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un trait rouge qui barre un calcul sans le cacher */
function barreMd19PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-posee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.93,'01-unites':9.84,'02-dizaines':6.655,'03-deux-lignes':15.61,'04-question':16.97,'04b-reponse':16.94,
    '05-question':18.87,'05b-reponse':11.51,'06-appris':10.165,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-unites':1.0,'02-dizaines':.8,'03-deux-lignes':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,un,di,dl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMalik0=m0('Malik'), tVoies0=m0('voies'), tTrav0=m0('traverses'), tUn0=m0('Un'), t240=m0('vingt-quatre'), tEt0=m0('Et'), tTrois0=m0('trois');
  const m1=(w,k=1)=>mot('01-unites',w,k), tPose1=m1('pose'), tUnites1=m1('unités'), tT1=m1('trois'), tF1=m1('fois'), tQ1=m1('quatre'), t12=m1('douze'), tDeux1=m1('deux'), tRet1=m1('retiens'), tUn1=m1('un');
  const m2=(w,k=1)=>mot('02-dizaines',w,k), tT2=m2('Trois'), tF2=m2('fois'), tD2=m2('deux'), tSix2=m2('six'), tPlus2=m2('plus'), tRet2=m2('retenue'), tSept2=m2('sept'), t72=m2('Soixante-douze');
  const m3=(w,k=1)=>mot('03-deux-lignes',w,k), tTreize=m3('treize'), tLignes3=m3('lignes'), t24a=m3('Vingt-quatre'), tF3=m3('fois'), tT3=m3('trois'), t72a=m3('soixante-douze'),
    t24b=m3('vingt-quatre',2), tF3b=m3('fois',2), tDix3=m3('dix'), tZero3=m3('zéro'), tD3=m3('deux',2), t72b=m3('Soixante-douze',2), tPlus3=m3('plus'), tT3b=m3('trois',2);
  const mq1=(w,k=1)=>mot('04-question',w,k), tQuatreQ=mq1('Quatre'), tTronQ=mq1('tronçons'), t36Q=mq1('trente-six'), tTravQ=mq1('traverses'), tCombienQ=mq1('Combien');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tQ4=mr1('Quatre'), tFR=mr1('fois'), tSixR=mr1('six'), t24R=mr1('vingt-quatre'), tQ4b=mr1('quatre',2), tDeuxR=mr1('deux'),
    tQ4c=mr1('Quatre',3), tFR2=mr1('fois',2), tTroisR=mr1('trois'), t12R=mr1('douze'), tPlusR=mr1('plus'), tDeuxR2=mr1('deux',2), t14R=mr1('quatorze'), tCentR=mr1('Cent'), tCentR2=mr1('Cent',2), t24R2=mr1('vingt-quatre',2), tOubliee=mr1('oubliée');
  const mq2=(w,k=1)=>mot('05-question',w,k), t32Q=mq2('trente-deux'), tFQ=mq2('fois'), t14Q=mq2('quatorze'), tPremQ=mq2('Première'), tCentQ=mq2('cent'), tDeuxiemeQ=mq2('deuxième');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tUnR=mr2('un'), tDizaine=mr2('dizaine'), t32R=mr2('trente-deux'), tFS=mr2('fois'), tDixS=mr2('dix'), tTroisS=mr2('trois'), tCentS2=mr2('Cent'), tPlusS=mr2('plus'), tQuatreS=mr2('quatre');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCommA=mA('commence'), tRetA=mA('retiens'), tLignesA=mA('lignes'), tZeroA=mA('zéro');
  const finTitre=tMalik0-.08;

  /* 01 + 02 : 24 × 3 posée (unités, puis dizaines) */
  function posee24x3(c,T){
    poseeMulMd19PE(c,T,330,230,120,'24','3',{nCol:3,lignes:[{s:'72',ts:[tDeux1,tSept2],coul:T>=t72?CRAIE.ok:CRAIE.blanc}],retenues:[{col:'d',v:'1',t:tUn1}],
      lueurs:{u:T>=tUnites1&&T<tT2?1:0,d:T>=tT2&&T<t72?1:0},z:zoom(T,tPose1,.4)});
    const X0=780, G=80;
    formuleMd19PE(c,T,X0,200,['3','×','4','=','12'],[tT1,tF1,tQ1,t12,t12],G,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#ff922b']);
    if(T>=tUn1) etiquetteME(c,`j'écris 2, je retiens 1`,780,315,48,{z:zoom(T,tUn1,.45),coul:'#e67700'});
    formuleMd19PE(c,T,X0,440,['3','×','2','=','6'],[tT2,tF2,tD2,tSix2,tSix2],G,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    formuleMd19PE(c,T,X0,560,['6','+','1','=','7'],[tPlus2,tPlus2,tRet2,tSept2,tSept2],G,[CRAIE.blanc,CRAIE.jaune,'#ff922b',CRAIE.blanc,CRAIE.blanc]);
    if(T>=t72) etiquetteME(c,'72 traverses',330,665,60,{z:zoom(T,t72,.45),coul:'#2b8a3e',lueur:1});
  }
  /* 03 : 24 × 13 : deux lignes */
  function posee24x13(c,T){
    poseeMulMd19PE(c,T,420,170,90,'24','13',{nCol:3,
      lignes:[{s:'72',ts:[t72a,t72a]},{s:'240',ts:[tZero3,tD3,tD3],orange:[0]}],plus:tPlus3,
      somme:{s:'312',ts:[tT3b,tT3b,tT3b],trait:tPlus3},z:zoom(T,tTreize,.4),
      lueurs:{u:T>=t24a&&T<t24b?1:0}});
    if(T>=tLignes3) etiquetteME(c,'2 lignes',820,90,56,{z:zoom(T,tLignes3,.45),coul:'#e67700'});
    formuleMd19PE(c,T,780,393,['24','×','3'],[t24a,tF3,tT3],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    formuleMd19PE(c,T,780,494,['24','×','10'],[t24b,tF3b,tDix3],66,[CRAIE.blanc,CRAIE.jaune,'#ff922b']);
    if(T>=tZero3) etiquetteME(c,'un zéro',780,600,52,{z:zoom(T,tZero3,.45),coul:'#e67700',lueur:1});
  }

  /* Q1 : 36 × 4 ; réponse : 144 ; 124 c'était la retenue oubliée */
  function question1(c,T){ const enR=T>=r1;
    if(T>=tQuatreQ) etiquetteME(c,'4 tronçons de 36',250,42,46,{z:zoom(T,tQuatreQ,.45),coul:'#8a5a2b'});
    poseeMulMd19PE(c,T,330,232,105,'36','4',{nCol:3,
      lignes:enR?[{s:'144',ts:[tQ4b,t14R,t14R],coul:T>=tCentR?CRAIE.ok:CRAIE.blanc}]:[],
      retenues:enR?[{col:'d',v:'2',t:tDeuxR}]:[],z:zoom(T,t36Q,.4),
      lueurs:enR?{u:T>=tQ4&&T<tQ4c?1:0,d:T>=tQ4c&&T<tCentR?1:0}:{}});
    if(!enR){ if(T>=tCombienQ) etiquetteME(c,`combien de traverses${NBSP}?`,250,660,48,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1}); return; }
    /* le calcul du moment, sous l'opération */
    if(T<tQ4c) formuleMd19PE(c,T,250,604,['4','×','6','=','24'],[tQ4,tFR,tSixR,t24R,t24R],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#ff922b']);
    else if(T<tPlusR) formuleMd19PE(c,T,250,604,['4','×','3','=','12'],[tQ4c,tFR2,tTroisR,t12R,t12R],66,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    else formuleMd19PE(c,T,250,604,['12','+','2','=','14'],[tPlusR,tPlusR,tDeuxR2,t14R,t14R],66,[CRAIE.blanc,CRAIE.jaune,'#ff922b',CRAIE.blanc,CRAIE.blanc]);
    if(T>=tCentR2){ const X=formuleMd19PE(c,T,95,676,['124'],[tCentR2],66,[CRAIE.faux]);
      if(T>=tOubliee) etiquetteME(c,'retenue oubliée',375,676,44,{z:zoom(T,tOubliee,.45),coul:'#c92a2a'});
      barreMd19PE(c,X[0],676,130,entreE(T,tOubliee+.3,tOubliee+.8)); }
  }
  /* Q2 : 32 × 14, 1re ligne 128 ; la 2e ligne 320 ; 128 + 320 = 448 */
  function question2(c,T){ const enR=T>=r2;
    const P=poseeMulMd19PE(c,T,270,240,86,'32','14',{nCol:3,tBas:tFQ,
      lignes:[{s:'128',ts:[tCentQ,tCentQ,tCentQ]},enR?{s:'320',ts:[tTroisS,tTroisS,tTroisS],orange:[0]}:{s:'?',ts:[tDeuxiemeQ],coul:CRAIE.jaune}],
      plus:enR?tPlusS:null,somme:enR&&T>=tCentS2?{s:'448',ts:[tQuatreS,tQuatreS,tQuatreS],trait:tPlusS}:null,z:zoom(T,t32Q,.4)});
    if(!enR){ if(T>=tDeuxiemeQ) etiquetteME(c,`2e ligne${NBSP}?`,88,lignesY(1),40,{z:zoom(T,tDeuxiemeQ,.45),coul:'#c2255c',lueur:1}); return; }
    /* le 1 de 14 s'éclaire : une dizaine */
    if(T>=tUnR){ const x=P.X(1), y=240+P.pasY; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.arc(x,y,40*Math.min(1.1,zoom(T,tUnR,.4)),0,7); c.stroke(); }
    if(T>=tDizaine) etiquetteME(c,'= 10',428,240+P.pasY,44,{z:zoom(T,tDizaine,.45),coul:'#e67700'});
    if(T>=t32R) formuleMd19PE(c,T,250,70,['32','×','10','=','320'],[t32R,tFS,tDixS,tTroisS,tTroisS],56,[CRAIE.blanc,CRAIE.jaune,'#ff922b',CRAIE.blanc,CRAIE.ok]);
  }
  const lignesY=k=>240+86*1.12*(2.15+k);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      [[tCommA,'je commence par les unités','#74c0fc'],[tRetA,`plus de 9${NBSP}: je retiens`,'#ffd43b'],[tLignesA,`2e ligne${NBSP}: un zéro,`,'#8ce99a'],[tZeroA,'et je décale','#8ce99a']].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,0,190+k*125,64*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=dl){ posee24x13(c,T); tab.maj(); return; }
    if(T>=un){ posee24x3(c,T); tab.maj(); return; }
    /* l'accroche : la voie en chantier, Malik cale les traverses */
    c.fillStyle='#a5d8ff'; c.fillRect(-120,-60,1300,820); c.fillStyle='#b5a27a'; c.fillRect(-120,380,1300,400);
    voieMd19PE(c,-60,700,560,{n:T>=tTrav0?99:9,lueur:T>=tUn0&&T<tEt0?1:0});
    malikMd19PE(c,860,700,.95,{frappe:Math.sin(T*4)});
    if(T>=tMalik0&&T<tUn0) etiquetteME(c,'Malik',560,90,62,{z:zoom(T,tMalik0,.45),coul:'#1c7ed6'});
    if(T>=tVoies0&&T<tUn0) etiquetteME(c,'poseur de voies',560,195,56,{z:zoom(T,tVoies0,.45),coul:'#e67700'});
    if(T>=t240) etiquetteME(c,`1 tronçon${NBSP}: 24 traverses`,380,120,58,{z:zoom(T,t240,.45),coul:'#8a5a2b'});
    if(T>=tTrois0) etiquetteME(c,`3 tronçons${NBSP}?`,380,250,58,{z:zoom(T,tTrois0,.45),coul:'#c2255c',lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[phraseE('4 tronçons',[tQuatreQ,tTronQ]),phraseE('de 36 traverses.',[mq1('de'),t36Q,tTravQ]),(qa.saute(5),qa(`Combien de traverses${NBSP}?`))];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[(qb.saute(2),phraseE('Malik pose 32 × 14.',[mq2('Malik'),mq2('pose'),t32Q,tFQ,t14Q])),phraseE(`Première ligne${NBSP}: 128.`,[tPremQ,mq2('ligne'),tCentQ])];
  qb.jusque('Que'); phrase2.push(qb('Que vaut'),qb(`la deuxième ligne${NBSP}?`));
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['124',tqa('A'),tqa('vingt-quatre')],['1'+NBSP+'224',tqa('B'),tqa('vingt-quatre',2)],['144',tqa('C'),tqa('quarante-quatre')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('36 × 4 = 144',[r1+.1,r1+.1,r1+.1,tCentR,tCentR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['320',tqb('A'),tqb('vingt')],['32',tqb('B'),tqb('trente-deux',2)],['3'+NBSP+'200',tqb('C'),tqb('cents')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('32 × 10 = 320',[t32R,tFS,tDixS,tTroisS,tTroisS])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t72+.8,'Poser une<br>multiplication');
  return { clips,FIN,titre:'Les traverses du poseur de voies',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,un,dl,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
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
