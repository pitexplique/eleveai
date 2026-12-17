/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 61 : « Le tatou géant », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-schema-barres-short.json.
   36 kg à eux deux, la mère 5 fois plus lourde : A 7,2 (36 ÷ 5), B 30 (la mère), C 6 → C. À toi : 42 kg ensemble.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AL61).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL61(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL61(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL61(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL61(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL61(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL61(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barreAL61(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL61(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL61(c,txt,0,0,1,'','',false)), l=texteAL61(c,txt,0,0,t,'','',false); texteAL61(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL61(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Le TATOU géant, tourné vers la droite : (x, yBas) = le sol sous le milieu, ≈ 420 px de long à s = 1 */
function tatouAL61(c,x,yBas,s,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const b=3*Math.sin(T*2); c.fillStyle='#8d7b74'; c.strokeStyle='#4a3f3b'; c.lineWidth=4; c.beginPath(); c.moveTo(-125,-70); c.quadraticCurveTo(-205,-50,-232,-6); c.quadraticCurveTo(-190,-18,-115,-38); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#6b5a54'; c.lineWidth=30; for(const a of [-82,88]){ c.beginPath(); c.moveTo(a,-50); c.lineTo(a+4,-14); c.stroke(); } c.strokeStyle='#f3e6d0'; c.lineWidth=6; for(const a of [-82,88]) for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(a+4+k*9,-9); c.lineTo(a+16+k*9,-3); c.stroke(); }
  c.save(); c.translate(0,b*.5); c.fillStyle='#b5a59d'; c.strokeStyle='#4a3f3b'; c.lineWidth=4; c.beginPath(); c.moveTo(108,-92); c.quadraticCurveTo(150,-118,185,-82); c.quadraticCurveTo(212,-56,222,-40); c.quadraticCurveTo(180,-30,120,-42); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#d8b4a6'; c.beginPath(); c.ellipse(138,-118,10,20,-.3,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(172,-74,6,0,7); c.arc(219,-42,5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(174,-76,2,0,7); c.fill(); c.strokeStyle='#5c3a2e'; c.lineWidth=3; c.beginPath(); c.arc(188,-52,12,.2,2.2); c.stroke(); c.restore();
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-140,-42); c.quadraticCurveTo(-142,-172,-8,-176); c.quadraticCurveTo(128,-172,130,-46); c.quadraticCurveTo(0,-26,-140,-42); c.closePath(); c.fill(); c.stroke(); c.save(); c.clip(); c.strokeStyle='#495057'; c.lineWidth=4; for(let k=0;k<9;k++){ const a=-104+k*26; c.beginPath(); c.moveTo(a,-30); c.quadraticCurveTo(a*.86+6,-110,a*.62,-180); c.stroke(); } c.strokeStyle='#dee2e6'; c.lineWidth=12; c.beginPath(); c.moveTo(-145,-46); c.quadraticCurveTo(0,-30,135,-50); c.stroke(); c.restore(); c.restore(); }
function plaineAL61(c){ c.fillStyle='#cdeafd'; c.fillRect(0,0,1056,420); c.fillStyle='#c9b458'; c.fillRect(0,400,1056,320); c.strokeStyle='#a8923c'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<70;k++){ const x=k*15.4, h=55+(k*37)%45; c.beginPath(); c.moveTo(x,425); c.quadraticCurveTo(x+4,425-h*.6,x+(k%5-2)*7,425-h); c.stroke(); } }
function herbesAL61(c){ c.strokeStyle='#8f7a2c'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<48;k++){ const x=k*23, h=28+(k*29)%26; c.beginPath(); c.moveTo(x,726); c.lineTo(x+(k%3-1)*8,722-h); c.stroke(); } }

FILMS['schema-barres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.55,'01-question':16.52,'01b-reponse':13.85,'02-commentaire':6.165,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['schema-barres'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Voici')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL61(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL61(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ plaineAL61(c); if(T>=m0('tatou')) tatouAL61(c,370,650,1.45,T); if(T>=m0('petit')) tatouAL61(c,850,655,.78,T+1); herbesAL61(c); et(m0('tatou'),'un tatou géant',270,70,54,GRIS); et(m0('petit'),'et son petit',780,70,54,VERT); et(m0('trente-six'),`36${NBSP}kg à eux deux`,XG,215,62,BLEU,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const PA='#ffe066', MA='#ced4da', W=168, x0=45, bar=(y1,y2,h,s,t1,t5)=>{ if(T>=t1) barreAL61(c,x0,y1,W,[[1,s,{coul:PA}]],{h,nom:'le petit',tn:42}); if(T>=t5) barreAL61(c,x0,y2,W,[0,1,2,3,4].map(k=>[1,s,{coul:MA,vu:T>=t5+k*.12?1:0}]),{h,nom:'la mère',tn:42}); };
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG+200,62,58,ORANGE); bar(150,315,92,'?',com,com); et(mc('quarante-deux'),`42${NBSP}kg ensemble`,XG,465,62,BLEU); et(mc('ensemble'),`combien pèse le petit${NBSP}?`,XG,612,60,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ bar(125,290,92,'?',mq('petit'),mq('mère')); tatouAL61(c,700,180,.5,T); et(mq('fois'),'la mère : 5 fois plus lourde',XG,405,50,VERT); et(mq('mère'),`36${NBSP}kg ensemble`,XG,505,50,BLEU); et(mq('Combien'),`combien pèse le petit${NBSP}?`,XG,635,60,ROSE,{lueur:1}); tab.maj(); return; }
    const t6=mr('six',3), tp=mr('six'); bar(112,258,84,T>=t6?`6${NBSP}kg`:'?',r,r); et(tp,'1 + 5 = 6 parts égales',XG,366,52,ORANGE); fo([[mr('Trente-six'),'36'],[mr('divisé'),' ÷ '],[mr('six',2),'6'],[t6,` = 6${NBSP}kg`,VERT]],XG,490,80,{lueur:T>=t6&&T<mr('oublie')-.2?1:0});
    et(mr('oublie'),'✗ A : 36 ÷ 5',270,640,52,ROUGE); et(mr('donne'),'✗ B : la mère',790,640,52,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('La mère : 5 fois plus',[mq('mère'),mq('mère'),mq('mère'),mq('cinq'),mq('fois'),mq('plus')]),phraseE('lourde que le petit.',[mq('que'),mq('que'),mq('petit'),mq('petit')]),phraseE(`Le petit${NBSP}?`,[mq('le'),mq('petit',2)])];
  const rep=[phraseE(`36 ÷ 6 = 6`,[mr('Trente-six'),mr('divisé'),mr('six',2),mr('six',3),mr('six',3)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien pèse<br>le petit${NBSP}?`,ardoiseMini([["36 kg","#ffd43b"],["5 fois plus","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le tatou géant",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["7,2 kg","30 kg","6 kg"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
