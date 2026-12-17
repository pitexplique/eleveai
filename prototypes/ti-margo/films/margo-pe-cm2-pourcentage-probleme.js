/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — SHORT 69 : « La tortue luth » (micro pourcentage_probleme), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-probleme-short.json.
   80 œufs, 25 % n'éclosent pas : combien de bébés ? A 60, B 20, C 55 → A. 80 œufs = 4 groupes de 20 ; 20 perdus, 60 bébés. ✗ B : les œufs perdus ; ✗ C : 80 − 25.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PE69).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE69(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE69(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE69(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE69(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE69(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE69(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE69(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE69(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La TORTUE LUTH : (x, y) = le milieu du ventre, s = l'échelle ; la tête à gauche ; nageoire = 0 à 1 */
function luthPE69(c,x,y,s,T){ const n=Math.sin(T*1.6)*.12; c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#2b3a4a'; c.strokeStyle='#0f1820'; c.lineWidth=5; c.beginPath(); c.moveTo(150,-10); c.quadraticCurveTo(230,20,262,52); c.quadraticCurveTo(200,60,130,34); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-150,-60); c.quadraticCurveTo(-190,-104,-236,-98); c.quadraticCurveTo(-284,-88,-272,-52); c.quadraticCurveTo(-250,-28,-206,-32); c.lineTo(-140,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#34495c'; c.beginPath(); c.moveTo(-186,10); c.bezierCurveTo(-170,-150,40,-190,236,6); c.quadraticCurveTo(60,56,-186,10); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#6f8aa3'; c.lineWidth=5; for(const k of [.3,.6,.9]){ c.beginPath(); c.moveTo(-168,0-10*k); c.bezierCurveTo(-140,-132*k,50,-176*k,222,4); c.stroke(); } c.fillStyle='#dbe4ec'; for(const [a,b] of [[-120,-30],[-84,-72],[-40,-40],[0,-96],[40,-52],[84,-70],[110,-24],[150,-16],[-10,-12],[60,-8],[-230,-70],[-200,-58]]){ c.beginPath(); c.arc(a,b,5,0,7); c.fill(); } c.save(); c.translate(-110,6); c.rotate(n); c.fillStyle='#2b3a4a'; c.strokeStyle='#0f1820'; c.beginPath(); c.moveTo(-24,-18); c.quadraticCurveTo(-70,70,-168,98); c.quadraticCurveTo(-70,118,34,8); c.closePath(); c.fill(); c.stroke(); c.restore(); c.fillStyle='#fff'; c.beginPath(); c.arc(-246,-74,8,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(-248,-74,4.5,0,7); c.fill(); c.strokeStyle='#dbe4ec'; c.lineWidth=3; c.beginPath(); c.moveTo(-272,-54); c.quadraticCurveTo(-254,-46,-236,-50); c.stroke(); c.restore(); }
/* Un ŒUF, rond comme une balle : (x, y), r */
function oeufPE69(c,x,y,r,perdu){ c.fillStyle=perdu?'#7d8790':'#fff8ec'; c.strokeStyle=perdu?'#4c555d':'#b9a888'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); if(!perdu){ c.fillStyle='rgba(0,0,0,.07)'; c.beginPath(); c.arc(x+r*.2,y+r*.25,r*.6,0,7); c.fill(); } }
/* Un BÉBÉ tortue vu de dessus : (x, y), r ; T = il agite ses nageoires */
function bebePE69(c,x,y,r,T){ c.save(); c.translate(x,y); const a=Math.sin(T*9+x)*.35; c.fillStyle='#3d5468'; c.strokeStyle='#a9c1d6'; c.lineWidth=1.6; for(const s of [-1,1]){ c.save(); c.scale(s,1); c.rotate(a*.5); c.beginPath(); c.ellipse(r*.95,-r*.3,r*.62,r*.22,-.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(r*.6,r*.75,r*.3,r*.16,.7,0,7); c.fill(); c.stroke(); c.restore(); } c.beginPath(); c.arc(0,-r*.98,r*.32,0,7); c.fill(); c.stroke(); c.fillStyle='#5f7f9b'; c.beginPath(); c.ellipse(0,0,r*.66,r*.84,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-r*.8); c.lineTo(0,r*.8); c.stroke(); c.restore(); }
/* La PLAGE, la nuit */
function plagePE69(c,T){ const g=c.createLinearGradient(0,0,0,330); g.addColorStop(0,'#0d1b3d'); g.addColorStop(1,'#2d4a80'); c.fillStyle=g; c.fillRect(0,0,1056,330); c.fillStyle='#fff'; for(let k=0;k<26;k++){ c.beginPath(); c.arc((k*397)%1056,(k*151)%210,1.6+k%3*.8,0,7); c.fill(); } c.fillStyle='#fff3bf'; c.beginPath(); c.arc(930,84,50,0,7); c.fill(); c.fillStyle='#1c4470'; c.fillRect(0,250,1056,110); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.beginPath(); c.moveTo(0,352); for(let k=0;k<11;k++) c.quadraticCurveTo(k*96+48,346+Math.sin(T*1.5+k)*10,(k+1)*96,352); c.stroke(); c.fillStyle='#b39a6d'; c.fillRect(0,354,1056,366); c.fillStyle='rgba(70,50,20,.16)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*211)%1056,374+(k*97)%340,3,0,7); c.fill(); } }

FILMS['pourcentage-probleme']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.03, '01-question':16.41, '01b-reponse':14.575, '02-commentaire':8.77, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-probleme'];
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
  const finTitre=m0('Chut')-.08, BONNE='A', PC=NBSP+'%', OE='œufs';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE69(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE69(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 4 groupes de 20 œufs ; 20 perdus, 60 bébés */
      ardoise(c); const t=mr('quart'), tv=mr('vingt'), tq=mr('quatre-vingts',2), tf=mr('soixante'), tB=R('B'); for(let g=0;g<4;g++){ const x=22+g*254, p=g===3; c.fillStyle='rgba(179,154,109,.45)'; c.strokeStyle=p&&T>=t?'#ff8787':'#e0cda6'; c.lineWidth=p&&T>=t?7:4; c.beginPath(); c.roundRect(x,26,238,216,18); c.fill(); c.stroke(); for(let k=0;k<20;k++){ const a=x+31+(k%5)*44, b=56+Math.floor(k/5)*52; if(!p&&T>=tf+g*.12) bebePE69(c,a,b,14,T); else oeufPE69(c,a,b,17,p&&T>=tv); } }
      li([[mr('quatre-vingts'),'80 ÷ 4'],[tv,' = '],[tv,'20',ROUGE]],262,330,72); li([[tq,'80'],[mr('moins'),' − '],[mr('vingt',2),'20',ROUGE],[tf,' = '],[tf,'60',VERT]],790,330,72,{lueur:T>=tf&&T<tB?1:0}); et(tv+.3,'20 '+OE+' perdus',262,455,48,NOIR); et(mr('bébés')-.1,'60 bébés',790,455,50,VERT); et(tB,['✗ B : les '+OE,'perdus'],275,612,52,ROUGE); et(R('C'),'✗ C : 80 − 25',775,612,56,ROUGE); tab.maj(); return; }
    plagePE69(c,T);
    if(T>=com){ for(let k=0;k<7;k++) bebePE69(c,120+k*136,485+(k%2)*54-((T-com)*9)%40,30,T); et(mc('toi'),`À toi${NBSP}!`,150,75,62,ORANGE); et(mc('soixante-dix'),'70 '+OE,480,75,70,BLEU); et(mc('dix'),'10'+PC+" n'éclosent pas",XC,215,72,ROUGE); et(mc('Combien'),'bébés : ?',XC,645,84,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ margoPE69(c,900,430,.95,{acc:34,mains:[[-30,-62],[2,-128]]}); luthPE69(c,432,500,1.42,T); c.fillStyle='#8d7448'; c.beginPath(); c.ellipse(800,640,150,42,0,0,7); c.fill(); c.fillStyle='#6b5530'; c.beginPath(); c.ellipse(800,634,122,30,0,0,7); c.fill(); for(const [a,b] of [[-70,4],[-36,-8],[0,-12],[36,-8],[70,4],[-50,16],[-16,12],[18,12],[52,16]]) oeufPE69(c,800+a,624+b,21); et(m0('Chut'),`chut${NBSP}!`,790,180,54,ORANGE); et(m0('tortue'),'une tortue luth',250,80,60,BLEU); et(m0('quatre-vingts'),'80 '+OE,480,650,70,VERT,{lueur:1}); tab.maj(); return; }
    luthPE69(c,255,300,.82,T); c.fillStyle='#8d7448'; c.beginPath(); c.ellipse(270,562,210,74,0,0,7); c.fill(); c.fillStyle='#6b5530'; c.beginPath(); c.ellipse(270,554,180,56,0,0,7); c.fill(); for(let k=0;k<17;k++) oeufPE69(c,270+[-120,-72,-24,24,72,120,-96,-48,0,48,96,-120,-72,-24,24,72,120][k],[546,534,530,530,534,546,570,566,564,566,570,596,602,606,606,602,596][k]-28,25); et(q,'80 '+OE,270,668,54,BLEU); et(mq('Vingt-cinq'),['25'+PC,"n'éclosent pas"],780,300,62,ROUGE); et(mq('Combien'),'bébés : ?',770,560,80,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien de bébés',mq('Combien'),mq('de'),mq('bébés')),ph(`sortent du nid${NBSP}?`,mq('sortent'),mq('du'),mq('nid'))], choix=['60','20','55'];
  const rep=[ph('20 '+OE+' perdus',mr('vingt'),mr('œufs'),mr('perdus')),ph('80 − 20 = 60',mr('quatre-vingts',2),mr('moins'),mr('vingt',2),mr('soixante')-.1,mr('soixante'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`80 œufs&nbsp;:<br>combien de bébés&nbsp;?`,ardoiseMini([['80 œufs\u200b\u200b','#ffd43b'],['− 25 %','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La tortue luth",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
