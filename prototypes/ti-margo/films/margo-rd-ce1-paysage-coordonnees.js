/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 06 : « Les pots du pépiniériste » (micro ce1_reperage_coordonnees), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-coordonnees-paysage.json.
   Théo, le pépiniériste (arrosoir, sécateur). Ses pots, vus d'en haut, rangés en quadrillage : colonnes A B C D sous la grille, lignes 1 à 4
   à gauche (1 en bas). Le citronnier en C2 ; on descend jusqu'à la lettre, PUIS on va à gauche jusqu'au nombre.
   Q1 : le rosier en B3 → A. Q2 : le petit letchi (seule touche réunionnaise) en D1 → case C ; la case A est en A4 (lettre et nombre échangés).
   On dit « C deux », on écrit « C2 ». Questions et réponses à x < 512. Ceinture blanche.
   ============================================================ */

/* La pépinière : ciel, terre, rangées de petits arbres en pots, vus de côté */
function pepiniereRd6PE(c,{sol=600}={}){ const g=c.createLinearGradient(0,-40,0,sol); g.addColorStop(0,'#c5f6fa'); g.addColorStop(1,'#ebfbee'); c.fillStyle=g; c.fillRect(-170,-40,1396,sol+40);
  c.fillStyle='#d9a066'; c.fillRect(-170,sol,1396,220); c.fillStyle='#b9824a'; c.fillRect(-170,sol,1396,8); }
function potCoteRd6PE(c,x,yBas,h,feuille='#2f9e44'){ c.fillStyle='#d9480f'; c.beginPath(); c.moveTo(x-h*.3,yBas-h*.45); c.lineTo(x+h*.3,yBas-h*.45); c.lineTo(x+h*.22,yBas); c.lineTo(x-h*.22,yBas); c.closePath(); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(x-4,yBas-h*.8,8,h*.36); c.fillStyle=feuille; c.beginPath(); c.arc(x,yBas-h*.95,h*.3,0,7); c.fill(); }
/* Un pot vu d'EN HAUT : un rond de terre cuite, le feuillage ; type 'citron' | 'rose' | 'letchi' | null */
function potHautRd6PE(c,x,y,r,type=null,{lueur=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.35,0,7); c.fill(); }
  c.fillStyle='#d9480f'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#7c4a12'; c.beginPath(); c.arc(x,y,r*.82,0,7); c.fill();
  const F=type==='rose'?'#2b8a3e':type==='letchi'?'#37b24d':'#40c057'; c.fillStyle=F;
  for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.arc(x+Math.cos(a)*r*.38,y+Math.sin(a)*r*.38,r*.38,0,7); c.fill(); }
  c.beginPath(); c.arc(x,y,r*.42,0,7); c.fill();
  const pts=[[-.3,-.3],[.35,-.15],[-.05,.35],[.3,.38],[-.4,.15]];
  if(type==='citron'){ c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=2; for(const [u,v] of pts){ c.beginPath(); c.ellipse(x+u*r,y+v*r,r*.15,r*.11,.5,0,7); c.fill(); c.stroke(); } }
  if(type==='rose'){ /* 05/12 : de GROSSES roses roses à pétales, bien différentes des citrons jaunes */
    for(const [u,v] of pts){ const fx=x+u*r*.9, fy=y+v*r*.9; c.fillStyle='#f06595'; for(let k=0;k<5;k++){ const a=k*Math.PI*.4; c.beginPath(); c.arc(fx+Math.cos(a)*r*.12,fy+Math.sin(a)*r*.12,r*.13,0,7); c.fill(); }
      c.fillStyle='#c2255c'; c.beginPath(); c.arc(fx,fy,r*.1,0,7); c.fill(); } }
  if(type==='letchi'){ c.fillStyle='#e03131'; for(const [u,v] of pts) for(const [d,e] of [[0,0],[.1,.08]]){ c.beginPath(); c.arc(x+(u+d)*r,y+(v+e)*r,r*.08,0,7); c.fill(); } } }
/* THÉO, le pépiniériste : chapeau de paille, tablier vert, un arrosoir */
function pepinieristeRd6PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-38,-18,36,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-36,-210,72,170,10); c.fill(); c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(-28,-210); c.lineTo(-18,-250); c.moveTo(28,-210); c.lineTo(18,-250); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-14,-170,28,22,4); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-38,-232); c.lineTo(-60,-180); c.lineTo(-40,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(66,-180); c.lineTo(80,-150); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-40,-140,11,0,7); c.arc(80,-150,11,0,7); c.fill();
  /* l'arrosoir vert, tenu à droite ; il verse un peu */
  c.save(); c.translate(100,-110); c.rotate(.15+Math.sin(T*2)*.05); c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; c.lineWidth=3;
  c.beginPath(); c.roundRect(-26,-40,60,50,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(34,-28); c.lineTo(80,-60); c.lineTo(84,-52); c.lineTo(34,-14); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(4,-44,20,Math.PI,2*Math.PI); c.stroke(); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(0,-308,64,14,0,0,7); c.fill(); c.beginPath(); c.roundRect(-34,-344,68,40,14); c.fill(); c.fillStyle='#e03131'; c.fillRect(-34,-316,68,8);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-286,4,0,7); c.arc(12,-286,4,0,7); c.fill();
  c.strokeStyle='#4a2511'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['coordonnees']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.105,'01-colonnes-lignes':7.11,'02-lire':6.14,'03-deux-infos':8.135,'04-question':11.355,'04b-reponse':10.225,
    '05-question':10.835,'05b-reponse':11.58,'06-appris':9.375,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-colonnes-lignes':1.2,'02-lire':1.2,'03-deux-infos':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,cl,li,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTheo0=m0('Théo'), tArbres0=m0('arbres'), tPots0=m0('pots',2), tQuad0=m0('quadrillage');
  const m1=(w,n=1)=>mot('01-colonnes-lignes',w,n), tCol1=m1('colonnes'), tLet1=['A','B','C','D'].map(l=>apres('01-colonnes-lignes',l,m1('lettres'))),
    tLig1=m1('lignes'), tNb1=['un','deux','trois','quatre'].map(w=>m1(w));
  const m2=(w,n=1)=>mot('02-lire',w,n), tCitron2=m2('citronnier'), tCol2=m2('colonne'), tC2=m2('C'), tLigne2=m2('ligne'), tDeux2=m2('deux'), tDit2=m2('dit'), tCC2=m2('C',2);
  const m3=(w,n=1)=>mot('03-deux-infos',w,n), tCol3=m3('colonne'), tQuatre3=m3('quatre'), tDeux3=m3('deux'), tColB3=m3('colonne',2), tLigne3=m3('ligne');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRosierQ1=mq1('rosier');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tCol1r=mr1('colonne'), tB1r=mr1('B'), tLigne1r=mr1('ligne'), tTrois1r=mr1('trois'), tBB1r=mr1('B',2), tTB1r=mr1('trois',2),
    tC1r=mr1('C'), tCitron1r=mr1('citronnier');
  const mq2=(w,n=1)=>mot('05-question',w,n), tLetchiQ2=mq2('letchi'), tDQ2=mq2('D'), tUnQ2=mq2('un',2), tQuelleQ2=mq2('quelle'), tAQ2=apres('05-question','A',tQuelleQ2), tBQ2=mq2('B'), tCQ2=mq2('C');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2r=mr2('C'), tColD2r=mr2('Colonne'), tDroite2r=mr2('droite'), tLigne2r=mr2('Ligne'), tBas2r=mr2('bas'), tCase2r=mr2('case'),
    tA4r=apres('05b-reponse','A',apres('05b-reponse','A',tCase2r)), tQuatre2r=mr2('quatre'), tEch2r=mr2('échangés');
  const mA=(w,n=1)=>mot('06-appris',w,n), tDeuxA=mA('deux'), tColA=mA('colonne'), tLettreA=mA('lettre'), tLigneA=mA('ligne'), tNombreA=mA('nombre');
  const finTitre=tTheo0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const L=(T,t)=>T>=t?Math.min(1,(T-t)/.3):0;
  /* les pots de la pépinière : [colonne, ligne, type] */
  const POTS=[[0,1],[1,1],[2,1],[0,2],[1,2],[3,2],[0,3],[2,3],[3,3],[1,4],[2,4],[3,4]];
  const potsGrille=(c,R,opt={})=>{ const r=R.s*.36; for(const [i,j] of POTS){ if(opt.sauf&&opt.sauf(i,j)) continue; const [x,y]=R.caseXY(i,j); potHautRd6PE(c,x,y,r); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      if(T>=tDeuxA) ecrire(c,'deux informations',528,200,66*zoom(T,tDeuxA,.4),CRAIE.blanc);
      if(T>=tColA) ecrire(c,"1. d'abord la colonne :",90,340,54*zoom(T,tColA,.4),CRAIE.jaune,'left');
      c.font='800 54px "Segoe UI"'; const xL=90+c.measureText("1. d'abord la colonne :").width+14, xN=90+c.measureText('2. puis la ligne :').width+14; /* 04/12 : plus de grand vide */
      if(T>=tLettreA) ecrire(c,'sa lettre',xL,340,54*zoom(T,tLettreA,.4),CRAIE.jaune,'left');
      if(T>=tLigneA) ecrire(c,'2. puis la ligne :',90,480,54*zoom(T,tLigneA,.4),CRAIE.r0,'left');
      if(T>=tNombreA) ecrire(c,'son nombre',xN,480,54*zoom(T,tNombreA,.4),CRAIE.r0,'left');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le petit letchi en D1 */
      pepiniereRd6PE(c,{sol:900}); const enR=T>=r2, G={x:110,y:175,s:95,cols:4,rows:4};
      const R=quadrillageRD(c,G,{fond:'#e9c99a',trait:'#8a5a2b',colonne:enR&&T>=tColD2r?{i:3,u:L(T,tColD2r)}:null,ligne:enR&&T>=tLigne2r?{j:1,u:L(T,tLigne2r)}:null,
        lueurLettre:enR&&T>=tColD2r?{3:1}:{},lueurNombre:enR&&T>=tLigne2r?{1:1}:{}});
      potsGrille(c,R,{sauf:(i,j)=>(i===0&&j===4)||(i===3&&(j===1||j===2))});
      [['A',0,4,tAQ2],['B',3,2,tBQ2],['C',3,1,tCQ2]].forEach(([l,i,j,t])=>{ const [x,y]=R.caseXY(i,j);
        c.save(); c.setLineDash([8,7]); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(x-G.s*.4,y-G.s*.4,G.s*.8,G.s*.8); c.restore();
        if(T>=t&&!(enR&&l==='C'&&T>=tBas2r)) rondNombreE(c,l,x,y,28,{z:zoom(T,t,.5),coul:'#e8590c',fond:'rgba(255,255,255,.95)'}); });
      const u=enR?douxE(entreE(T,tBas2r,tBas2r+.8)):0, [cx,cy]=R.caseXY(3,1), px=240+(cx-240)*u, py=115+(cy-115)*u;
      if(T>=tLetchiQ2-.3) potHautRd6PE(c,px,py,G.s*.38,'letchi',{z:zoom(T,tLetchiQ2-.3,.4),lueur:enR&&T>=tBas2r?1:0});
      if(T>=tDQ2) etiquetteME(c,'D1',380,120,46,{z:zoom(T,tDQ2,.45),coul:ROSE});
      if(!enR&&T>=tQuelleQ2) rondNombreE(c,'?',475,120,36,{z:zoom(T,tQuelleQ2,.5),coul:ORANGE});
      if(enR&&T>=tA4r){ const [x,y]=R.caseXY(0,4); etiquetteME(c,'A4',x,y,40,{z:zoom(T,tA4r,.45),coul:BLEU}); }
      if(enR&&T>=tEch2r) etiquetteME(c,'échangés',190,120,40,{z:zoom(T,tEch2r,.45)});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : où est le rosier ? */
      pepiniereRd6PE(c,{sol:900}); const enR=T>=r1, G={x:110,y:170,s:100,cols:4,rows:4};
      const R=quadrillageRD(c,G,{fond:'#e9c99a',trait:'#8a5a2b',colonne:enR&&T>=tCol1r&&T<tBB1r?{i:1,u:L(T,tCol1r)}:null,ligne:enR&&T>=tLigne1r&&T<tBB1r?{j:3,u:L(T,tLigne1r)}:null,
        lueurLettre:enR&&T>=tB1r?{1:1}:{},lueurNombre:enR&&T>=tTrois1r?{3:1}:{}});
      potsGrille(c,R,{sauf:(i,j)=>(i===1&&j===3)||(i===2&&j===2)});
      const [rx,ry]=R.caseXY(1,3), [kx,ky]=R.caseXY(2,2);
      potHautRd6PE(c,rx,ry,G.s*.4,'rose',{z:zoom(T,tRosierQ1-.3,.4),lueur:enR&&T>=tBB1r?1:0});
      potHautRd6PE(c,kx,ky,G.s*.4,'citron',{lueur:enR&&T>=tC1r?(Math.sin(T*10)>0?1:.3):0});
      if(enR&&T>=tCol1r) flecheRD(c,rx,ry+40,rx,G.y+4*G.s+20,{u:entreE(T,tCol1r,tB1r),coul:'#e8590c',lw:9});
      if(enR&&T>=tLigne1r) flecheRD(c,rx-40,ry,G.x-30,ry,{u:entreE(T,tLigne1r,tTrois1r),coul:'#1c7ed6',lw:9});
      if(enR&&T>=tBB1r) etiquetteME(c,'B3',rx,G.y-48,46,{z:zoom(T,tBB1r,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tC1r) etiquetteME(c,'C2',kx+8,G.y-48,38,{z:zoom(T,tC1r,.45),coul:VERT});
      if(!enR&&T>=tRosierQ1) rondNombreE(c,'?',475,118,36,{z:zoom(T,tRosierQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    const G={x:380,y:90,s:120,cols:4,rows:4};
    if(T>=cl){ /* colonnes et lignes ; lire C2 ; il faut les deux informations */
      pepiniereRd6PE(c,{sol:900}); const enL=T>=li, enD=T>=di;
      let opt={fond:'#e9c99a',trait:'#8a5a2b',lettres:T>=tCol1,nombres:T>=tLig1};
      if(!enL){ opt.lueurLettre=Object.fromEntries(tLet1.map((t,i)=>[i,T>=t&&T<t+.6?1:0])); opt.lueurNombre=Object.fromEntries(tNb1.map((t,k)=>[k+1,T>=t&&T<t+.6?1:0]));
        if(T>=tCol1&&T<tLig1) opt.colonne={i:0,u:0}; }
      else if(!enD){ opt.colonne=T>=tCol2?{i:2,u:L(T,tCol2)}:null; opt.ligne=T>=tLigne2?{j:2,u:L(T,tLigne2)}:null; opt.lueurLettre=T>=tC2?{2:1}:{}; opt.lueurNombre=T>=tDeux2?{2:1}:{}; }
      else { opt.colonne=T>=tCol3?{i:2,u:L(T,tCol3)}:null; opt.ligne=T>=tDeux3?{j:2,u:L(T,tDeux3)}:null; opt.lueurLettre=T>=tCol3?{2:1}:{}; opt.lueurNombre=T>=tDeux3?{2:1}:{};
        if(T>=tDeux3) opt.cases={C2:{coul:'#ffd43b',u:L(T,tDeux3)}}; }
      const R=quadrillageRD(c,G,opt);
      potsGrille(c,R,{sauf:(i,j)=>i===2&&j===2});
      const [kx,ky]=R.caseXY(2,2); potHautRd6PE(c,kx,ky,G.s*.4,'citron',{lueur:enL&&!enD&&T>=tCitron2&&T<tCol2?1:0});
      if(enL&&!enD){ if(T>=tCol2) flecheRD(c,kx,ky+46,kx,G.y+4*G.s+22,{u:entreE(T,tCol2,tC2),coul:'#e8590c',lw:9});
        if(T>=tLigne2) flecheRD(c,kx-46,ky,G.x-36,ky,{u:entreE(T,tLigne2,tDeux2),coul:'#1c7ed6',lw:9});
        if(T>=tCC2) etiquetteME(c,'C2',945,ky,64,{z:zoom(T,tCC2,.45),coul:ROSE,lueur:1}); }
      if(enD){ if(T>=tQuatre3&&T<tDeux3) etiquetteME(c,'4 cases',170,300,48,{z:zoom(T,tQuatre3,.45),coul:BLEU});
        if(T>=tColB3) etiquetteME(c,'1. la colonne',170,200,40,{z:zoom(T,tColB3,.45),coul:'#e8590c'});
        if(T>=tLigne3) etiquetteME(c,'2. la ligne',170,300,40,{z:zoom(T,tLigne3,.45),coul:BLEU}); }
      tab.maj(); return; }

    /* la pépinière : Théo et ses arbres en pots ; puis les pots vus d'en haut */
    pepiniereRd6PE(c,{sol:600});
    pepinieristeRd6PE(c,170,690,1.55,{T});
    if(T>=tArbres0-.3) for(let k=0;k<5;k++) potCoteRd6PE(c,420+k*130,600,150,['#2f9e44','#40c057','#37b24d','#2b8a3e','#51cf66'][k]);
    if(T>=tQuad0-.3){ const R=quadrillageRD(c,{x:660,y:80,s:85,cols:4,rows:4},{fond:'#e9c99a',trait:'#8a5a2b',lettres:false,nombres:false,z:zoom(T,tQuad0-.3,.4)}); potsGrille(c,R); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Où est le rosier ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Théo plante'),qb('un petit letchi'),phraseE('en D1.',[mot('05-question','en'),tDQ2]),qb.saute(3)&&null,qb('Dans quelle case ?')].filter(Boolean);
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const rep1=[ra("Je lis d'abord"),ra('la colonne : B.'),ra('Puis la ligne : trois.'),(ra.saute(4),(x=>phraseE(`B3. C2, c'est la place`,[tBB1r,tC1r,...x[3]]))(ra("c'est la place"))),ra('du citronnier !')].filter(Boolean);
  const rep2=[rb('Colonne D,'),rb('tout à droite.'),rb('Ligne un,'),rb('tout en bas.'),rb('La case A,'),phraseE(`c'est A4${NBSP}:`,[apres('05b-reponse',"c'est",tCase2r),tA4r]),rb.saute(3)&&null,rb('la lettre et le nombre'),rb('sont échangés !')].filter(Boolean);
  const tA_Q1=mq1('A'), tB_Q1=mq1('B',2), tC_Q1=mq1('C',2);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['B3',tA_Q1-q1,mq1('trois')-q1],['C2',tB_Q1-q1,mq1('deux')-q1],['B4',tC_Q1-q1,mq1('quatre')-q1]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2r-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tAQ2-q2,tAQ2-q2],['',tBQ2-q2,tBQ2-q2],['',tCQ2-q2,tCQ2-q2]],
      tete:[[r2+.1,'Réponse '],[tC2r,'C !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tCC2+.6,'Colonne,<br>puis ligne');
  return { clips,FIN,titre:'Les pots du pépiniériste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,cl,li,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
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
