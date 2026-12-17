/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 50 : « L'hippopotame » (micro probleme_une_etape), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-probleme-une-etape-short.json.
   Un hippopotame de 1 500 kg pèse 5 fois plus qu'un zèbre : A 300 kg, B 7 500 kg, C 1 495 kg → A (1 500 ÷ 5). ✗ B : × 5 ; ✗ C : 5 de moins. À toi : 2 000 kg, 8 fois plus.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB50).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePB50(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePB50(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePB50(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePB50(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB50(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePB50(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePB50(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPB50(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePB50(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePB50(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePB50(c,txt,0,0,1,'','',false)), l=textePB50(c,txt,0,0,t,'','',false); textePB50(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'HIPPOPOTAME de profil, la tête à droite : (x, yBas) = les pieds, ≈ 480 px de long à s = 1 ; u = la bouche (0 fermée, 1 ouverte) */
function hippoPB50(c,x,yBas,s,u=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const G='#9a8194', F='#5f4b5c', R='#e8b4bd'; c.strokeStyle=F; c.lineWidth=5;
  c.beginPath(); c.moveTo(-212,-190); c.quadraticCurveTo(-246,-176,-238,-140); c.lineWidth=11; c.stroke(); c.lineWidth=5; c.fillStyle='#816a7c'; for(const a of [-120,86]){ c.beginPath(); c.roundRect(a,-92,56,88,14); c.fill(); c.stroke(); }
  c.fillStyle=G; for(const a of [-184,30]){ c.beginPath(); c.roundRect(a,-104,64,104,16); c.fill(); c.stroke(); c.fillStyle='#e9d8df'; for(const k of [10,28,46]){ c.beginPath(); c.arc(a+k+3,-7,7,Math.PI,0); c.fill(); } c.fillStyle=G; }
  c.beginPath(); c.ellipse(-50,-165,180,112,0,0,7); c.fill(); c.stroke(); c.fillStyle=R; c.beginPath(); c.ellipse(-50,-84,120,24,0,0,7); c.fill();
  c.translate(128,-196); c.fillStyle='#7c2d3b'; if(u>0){ c.beginPath(); c.moveTo(20,20); c.lineTo(152,6); c.lineTo(146,62+u*40); c.lineTo(20,60); c.closePath(); c.fill(); } c.save(); c.translate(10,36); c.rotate(u*.3); c.fillStyle=G; c.beginPath(); c.roundRect(-30,8,168,52,26); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(98,-8,15,24,4); c.fill(); c.stroke(); c.restore();
  c.save(); c.rotate(-u*.16); c.fillStyle=G; c.beginPath(); c.moveTo(-58,50); c.quadraticCurveTo(-74,-58,8,-66); c.quadraticCurveTo(62,-62,82,-22); c.quadraticCurveTo(160,-40,168,10); c.quadraticCurveTo(168,52,110,52); c.closePath(); c.fill(); c.stroke(); c.fillStyle=F; c.beginPath(); c.ellipse(142,-12,10,6,-.4,0,7); c.fill();
  for(const [a,b] of [[-26,-62],[12,-74]]){ c.fillStyle=G; c.beginPath(); c.ellipse(a,b,15,20,-.2,0,7); c.fill(); c.stroke(); c.fillStyle=R; c.beginPath(); c.ellipse(a,b,7,11,-.2,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(38,-34,15,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(42,-33,8,0,7); c.fill(); c.restore(); c.restore(); }
/* Le ZÈBRE de profil, la tête à gauche : (x, yBas) = les pieds, ≈ 300 px de long à s = 1 */
function zebrePB50(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const N='#23272e', B='#f8f9fa'; const jambe=(a,f)=>{ c.fillStyle=f; c.strokeStyle=N; c.lineWidth=4; c.beginPath(); c.moveTo(a-15,-112); c.lineTo(a+15,-112); c.lineTo(a+9,-8); c.lineTo(a-9,-8); c.closePath(); c.fill(); c.stroke(); c.lineWidth=7; for(const b of [-88,-66,-44]){ c.beginPath(); c.moveTo(a-9,b); c.lineTo(a+9,b-3); c.stroke(); } c.fillStyle=N; c.beginPath(); c.roundRect(a-12,-15,24,15,4); c.fill(); };
  c.strokeStyle=N; c.lineWidth=7; c.beginPath(); c.moveTo(104,-172); c.quadraticCurveTo(140,-150,132,-98); c.stroke(); c.lineWidth=15; c.beginPath(); c.moveTo(133,-100); c.lineTo(131,-82); c.stroke(); jambe(-46,'#dee2e6'); jambe(62,'#dee2e6'); jambe(-76,B); jambe(88,B);
  const corps=()=>{ c.beginPath(); c.ellipse(6,-150,108,56,0,0,7); }, cou=()=>{ c.beginPath(); c.moveTo(-96,-128); c.lineTo(-134,-258); c.lineTo(-84,-270); c.quadraticCurveTo(-58,-210,-30,-192); c.closePath(); }; c.strokeStyle=N; c.lineWidth=13; c.beginPath(); c.moveTo(-96,-288); c.quadraticCurveTo(-60,-226,-32,-200); c.stroke();
  for(const [f,L] of [[corps,[-78,-50,-22,6,34,62,88]],[cou,[]]]){ c.fillStyle=B; c.strokeStyle=N; c.lineWidth=4; f(); c.fill(); c.save(); f(); c.clip(); c.lineWidth=10; for(const a of L){ c.beginPath(); c.moveTo(a-6,-212); c.quadraticCurveTo(a+8,-160,a-2,-112); c.stroke(); } if(!L.length) for(const b of [-246,-222,-198,-174]){ c.beginPath(); c.moveTo(-150,b+10); c.lineTo(-30,b-8); c.stroke(); } c.restore(); c.lineWidth=4; f(); c.stroke(); }
  c.save(); c.translate(-112,-268); c.rotate(-.5); c.fillStyle=B; c.strokeStyle=N; c.lineWidth=4; for(const a of [8,26]){ c.beginPath(); c.ellipse(a,-34,9,22,.2,0,7); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(-84,-26,124,50,24); c.fill(); c.stroke(); c.lineWidth=7; for(const a of [-30,-10,24]){ c.beginPath(); c.moveTo(a,-22); c.lineTo(a-6,-2); c.stroke(); } c.fillStyle=N; c.beginPath(); c.roundRect(-86,-22,34,42,17); c.fill(); c.beginPath(); c.arc(6,-6,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(4,-8,2.5,0,7); c.fill(); c.restore(); c.restore(); }
/* La SAVANE et la rivière */
function savanePB50(c){ const g=c.createLinearGradient(0,0,0,460); g.addColorStop(0,'#ffe8b8'); g.addColorStop(1,'#fff6e0'); c.fillStyle=g; c.fillRect(0,0,1056,460); c.fillStyle='#e3c276'; c.fillRect(0,400,1056,320); for(const [a,s] of [[612,.55],[90,.7]]){ c.strokeStyle='#7a4f24'; c.lineWidth=16*s; c.beginPath(); c.moveTo(a,402); c.lineTo(a+6*s,310-30*s); c.stroke(); c.fillStyle='#8aa83c'; c.beginPath(); c.ellipse(a,290-30*s,120*s,30*s,0,0,7); c.fill(); } c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(380,560,640,612); c.quadraticCurveTo(860,650,1056,626); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=6; c.lineCap='round'; for(const [a,b] of [[60,650],[300,680],[560,660],[800,690]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+40,b-12,a+80,b); c.stroke(); } }

FILMS['probleme-une-etape']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':4.765, '01-question':17.925, '01b-reponse':12.085, '02-commentaire':10.055, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-une-etape'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Cet')-.08, BONNE='A', CH='#ffe066', KG=NBSP+'kg';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB50(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePB50(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : la barre de l'hippopotame = 5 barres du zèbre */
      ardoise(c); const t=mr('zèbre'), td=mr('Mille'), tf=mr('trois'), tB=R('B'), tC=R('C'), v=T>=tf?`300`:'?'; barrePB50(c,48,112,.64,[0,1,2,3,4].map(()=>[300,v,{coul:CH}]),{h:88,taille:60,nom:`l'hippopotame : 1${NBSP}500${KG}`,tn:46}); if(T>=t) barrePB50(c,48,272,.64,[[300,v,{coul:CH}]],{h:88,taille:60,nom:'le zèbre',tn:46});
      li([[td,`1${NBSP}500 ÷ 5`],[tf,' = '],[tf,'300'+KG,VERT]],XC,430,94,{maxW:980,lueur:T>=tf&&T<tB?1:0}); et(tB,['✗ B : multiplié','par 5'],270,620,54,ROUGE); et(tC,'✗ C : 5 de moins',790,620,54,ROUGE); tab.maj(); return; }
    if(T>=com){ savanePB50(c); hippoPB50(c,320,600,.92); zebrePB50(c,850,585,.82); et(mc('toi'),`À toi${NBSP}!`,160,72,56,ORANGE); et(mc('deux'),`2${NBSP}000${KG}`,365,235,60,BLEU); et(mc('huit'),'8 fois plus que le zèbre',670,72,56,ORANGE); et(mc('Combien'),'?'+KG,900,212,60,ROSE,{lueur:1}); tab.maj(); return; }
    savanePB50(c);
    if(T<q){ zebrePB50(c,930,600,.5); hippoPB50(c,500,655,1.08,.5+.5*Math.sin(T*2)); margoPB50(c,128,700,1.35,{mains:[[-38,-84],[58,-118]],ouverte:1}); et(m0('mille'),`1${NBSP}500${KG}`,XC,85,84,ORANGE,{lueur:1}); tab.maj(); return; }
    hippoPB50(c,320,615,1.02); zebrePB50(c,850,585,.86); et(q+.1,`1${NBSP}500${KG}`,250,72,60,BLEU); et(mq('cinq'),'5 fois plus que le zèbre',XC,190,64,ORANGE); et(mq('Combien'),'le zèbre : ?'+KG,770,72,60,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien pèse',mq('Combien'),mq('pèse',2)),ph(`le zèbre${NBSP}?`,mq('zèbre',2)-.2,mq('zèbre',2))], choix=['300'+KG,`7${NBSP}500${KG}`,`1${NBSP}495${KG}`];
  const rep=[ph(`1${NBSP}500 ÷ 5 = 300`,mr('Mille'),mr('divisé'),mr('cinq',1),mr('trois')),ph(`Le zèbre${NBSP}: 300${KG}`,mr('kilos'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`1${NBSP}500${KG}, 5 fois plus<br>qu'un zèbre&nbsp;!`,ardoiseMini([[`1${NBSP}500${KG}`,'#ffd43b'],['le zèbre&nbsp;?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'hippopotame",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
