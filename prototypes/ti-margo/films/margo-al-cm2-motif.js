/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 62 : « Le mille-pattes » (micro algebre_motif), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-motif-short.json.
   Mue 1 : 12 anneaux, mue 2 : 17, mue 3 : 22 ; à la 5e mue ? A 27, B 32, C 23 → B (+ 5 à chaque mue). ✗ A : la mue 4 ; ✗ C : 22 + 1. À toi : la 6e mue.
   Nombre exact d'anneaux ; la mue 4 n'apparaît qu'à la réponse. Ceinture blanche. Dessins propres à l'épisode (suffixe AL62).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL62(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL62(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL62(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL62(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL62(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL62(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL62(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAL62(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Le MILLE-PATTES, la tête à gauche : (x, y) = le centre de la tête, n = le nombre d'anneaux (exact), p = le pas, h = la hauteur d'un anneau ; les « neuf » derniers anneaux en jaune ; onde(k) = le décalage vertical ; T = les pattes bougent */
function milleAL62(c,x,y,n,p,h,{neuf=0,vu=99,T=0,onde=()=>0,peau=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const X=k=>x+h*.42+p*(k+.5); if(peau) c.globalAlpha=.5;
  for(let k=0;k<n;k++){ if(k>=n-neuf&&k-(n-neuf)>=vu) continue; const a=X(k), b=y+onde(k), q=Math.sin(T*5+k*.9)*p*.28; c.strokeStyle=peau?'#a68a64':'#7a3b12'; c.lineWidth=Math.max(3,p*.16); for(const s of [-.2,.2]){ c.beginPath(); c.moveTo(a+s*p,b+h*.36); c.lineTo(a+s*p+q,b+h*.82); c.stroke(); } }
  for(let k=n-1;k>=0;k--){ const N=k>=n-neuf; if(N&&k-(n-neuf)>=vu) continue; c.fillStyle=peau?'#e7d3b0':N?'#ffd43b':k%2?'#c2571a':'#e8833a'; c.strokeStyle=peau?'#a68a64':'#5c2d0c'; c.lineWidth=Math.max(2,p*.09); c.beginPath(); c.roundRect(X(k)-p*.5,y+onde(k)-h*.45,p,h*.9,p*.34); c.fill(); c.stroke(); }
  const y0=y+onde(0); c.strokeStyle=peau?'#a68a64':'#5c2d0c'; c.lineWidth=Math.max(3,h*.06); c.beginPath(); c.moveTo(x-h*.2,y0-h*.4); c.quadraticCurveTo(x-h*.4,y0-h*.8,x-h*.75,y0-h*.78); c.moveTo(x+h*.05,y0-h*.45); c.quadraticCurveTo(x-h*.05,y0-h*.95,x-h*.4,y0-h*1.02); c.stroke(); c.fillStyle=peau?'#e7d3b0':'#a8430f'; c.beginPath(); c.arc(x,y0,h*.52,0,7); c.fill(); c.stroke();
  if(!peau){ c.fillStyle='#fff'; c.beginPath(); c.arc(x-h*.14,y0-h*.1,h*.17,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x-h*.18,y0-h*.1,h*.09,0,7); c.fill(); c.strokeStyle='#4a1a05'; c.lineWidth=Math.max(2,h*.05); c.beginPath(); c.arc(x-h*.12,y0+h*.1,h*.2,.2*Math.PI,.8*Math.PI); c.stroke(); } c.restore(); }
/* Une FEUILLE morte */
function feuilleAL62(c,x,y,r,a,coul){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=coul; c.strokeStyle='rgba(80,40,10,.6)'; c.lineWidth=3; c.beginPath(); c.moveTo(-r,0); c.quadraticCurveTo(0,-r*.75,r,0); c.quadraticCurveTo(0,r*.75,-r,0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-r*1.3,0); c.lineTo(r*.8,0); c.stroke(); c.restore(); }
/* Le SOL DE FORÊT */
function foretAL62(c){ c.fillStyle='#dcecc9'; c.fillRect(0,0,1056,330); for(const [a,w] of [[70,66],[300,46],[560,60],[800,44],[985,74]]){ c.fillStyle='#8d6748'; c.fillRect(a-w/2,0,w,340); c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(a+w*.15,0,w*.35,340); } c.fillStyle='#a9794a'; c.fillRect(0,325,1056,395); c.fillStyle='#7fae55'; c.beginPath(); c.moveTo(0,350); for(let k=0;k<=22;k++) c.lineTo(k*48,k%2?306:338); c.lineTo(1056,350); c.closePath(); c.fill(); for(const [x,y,r,a,q] of [[90,400,40,.4,0],[260,690,44,-.3,1],[430,385,34,.9,2],[620,700,40,.2,0],[820,395,42,-.5,1],[980,680,46,.6,2],[1000,470,30,-.2,0],[560,420,28,-.8,1]]) feuilleAL62(c,x,y,r,a,['#d9480f','#e8a33d','#b5651d'][q]); }

FILMS['motif']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.7, '01-question':19.34, '01b-reponse':13.48, '02-commentaire':4.825, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['motif'];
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
  const finTitre=m0('Quand')-.08, BONNE='B';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL62(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL62(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : + 5 à chaque mue */
      ardoise(c); const t=mr('Cinq'), t4=mr('Quatrième'), v4=mr('vingt-sept'), t5=mr('Cinquième'), v5=mr('trente-deux'), tA=R('A'), tC=R('C'), p=20.5, h=50;
      [[r,r,3,22,r+.2],[t4,v4,4,27,t4],[t5,v5,5,32,t5]].forEach(([a,v,n,s,tn],k)=>{ if(T<a-.1) return; const y=75+k*128; milleAL62(c,342,y,s,p,h,{neuf:k?5:0,vu:k?(T-tn)/.12:99,T}); li([[a-.1,`mue ${n} : `],[v-.05,String(s),k===2?VERT:BLEU]],162,y,46,{lueur:k===2&&T>=v&&T<tA?1:0}); });
      et(t,'+ 5 à chaque mue',XC,455,72,ORANGE); et(tA,'✗ A : la mue 4',270,620,58,ROUGE); et(tC,'✗ C : 22 + 1',790,620,58,ROUGE); tab.maj(); return; }
    if(T>=com){ foretAL62(c); milleAL62(c,105,495,32,27,84,{T,onde:k=>Math.sin(k*.4)*22}); et(com+.05,'mue 5 : 32 anneaux',XC,650,54,BLEU); et(mc('toi'),`À toi${NBSP}!`,180,110,64,ORANGE); et(mc('sixième'),'mue 6 : ? anneaux',695,110,64,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ foretAL62(c); const tp=m0('change'), u=T>=tp?entreE(T,tp,tp+1.6):0; if(u>0) milleAL62(c,478,512,12,38,84,{peau:1,onde:k=>Math.sin(k*.5)*18}); milleAL62(c,478-u*205,565,T>=m0('gagne')?17:12,40,96,{neuf:T>=m0('gagne')?5:0,vu:(T-m0('gagne'))/.12+1,T,onde:k=>Math.sin(k*.5)*20}); margoAL62(c,98,700,1.22,{mains:[[-38,-84],[58,-100]],ouverte:1}); et(m0('mue'),'une mue : il change de peau',XC,80,60,BLEU); et(m0('anneaux')-.3,'à chaque mue, des anneaux en plus',XC,200,50,ORANGE,{lueur:1}); tab.maj(); return; }
    ardoise(c); [[mq('Première'),mq('douze'),1,12],[mq('Deuxième'),mq('dix-sept'),2,17],[mq('Troisième'),mq('vingt-deux'),3,22]].forEach(([a,v,n,s],k)=>{ if(T<a-.1) return; const y=95+k*158; milleAL62(c,365,y,s,28,66,{T}); li([[a-.1,`mue ${n} : `],[v-.05,String(s),BLEU]],168,y,48); }); et(mq('cinquième'),'mue 5 : ? anneaux',XC,620,80,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph("Combien d'anneaux",mq('Et'),mq('à')),ph(`à la mue 5${NBSP}?`,mq('à'),mq('la'),mq('mue',2)-.2,mq('mue',2))], choix=['27','32','23'];
  const rep=[ph('mue 4 : 27',mr('Quatrième'),mr('Quatrième'),mr('Quatrième'),mr('vingt-sept')),ph('mue 5 : 32',mr('Cinquième'),mr('Cinquième'),mr('Cinquième'),mr('trente-deux'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`12, 17, 22…<br>et à la mue 5&nbsp;?`,ardoiseMini([['12, 17, 22','#ffd43b'],['+&nbsp;?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le mille-pattes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
