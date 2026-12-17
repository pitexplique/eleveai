/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 63 : « Les guêpes » (micro algebre_motif_rang), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-motif-loin-short.json.
   Alvéoles à six côtés collées par UN mur : 6, 11, 16 murs ; pour 20 ? A 100, B 101, C 25 → B (1 + 5 × 20). ✗ A : le premier mur oublié ; ✗ C : 5 + 20. À toi : 50 alvéoles.
   Le premier mur en orange, 5 murs par alvéole en bleu. Ceinture blanche. Dessins propres à l'épisode (suffixe AL63).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL63(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL63(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL63(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL63(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL63(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL63(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL63(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* n ALVÉOLES collées en ligne par un mur commun : (x, y) = le milieu de la ligne, r = le côté ; mur = l'épaisseur ; premier = la couleur du premier mur ; suite(k) = la couleur des 5 murs de l'alvéole k */
function alveolesAL63(c,n,x,y,r,{mur=r*.13,premier='#8a5a1c',suite=()=>'#8a5a1c',txt=null}={}){ const w=r*Math.sqrt(3), x0=x-n*w/2; c.save(); c.lineCap='round'; c.lineJoin='round';
  for(let k=0;k<n;k++){ const a=x0+k*w, b=a+w, m=a+w/2; c.fillStyle='#ffe08a'; c.beginPath(); c.moveTo(a,y-r/2); c.lineTo(m,y-r); c.lineTo(b,y-r/2); c.lineTo(b,y+r/2); c.lineTo(m,y+r); c.lineTo(a,y+r/2); c.closePath(); c.fill(); c.fillStyle='rgba(138,90,28,.22)'; c.beginPath(); c.arc(m,y,r*.5,0,7); c.fill(); }
  c.lineWidth=mur; for(let k=0;k<n;k++){ const a=x0+k*w, b=a+w, m=a+w/2; c.strokeStyle=suite(k); c.beginPath(); c.moveTo(a,y-r/2); c.lineTo(m,y-r); c.lineTo(b,y-r/2); c.lineTo(b,y+r/2); c.lineTo(m,y+r); c.lineTo(a,y+r/2); c.stroke(); if(txt) ecrire(c,txt,m,y+r*.04,r*.85,'#1864ab'); }
  c.strokeStyle=premier; c.beginPath(); c.moveTo(x0,y-r/2); c.lineTo(x0,y+r/2); c.stroke(); c.restore(); }
/* Une GUÊPE de profil, la tête à droite (s < 0 : à gauche) : (x, y) = le thorax ; T = les ailes battent */
function guepeAL63(c,x,y,h,s,T=0){ const q=h/100; c.save(); c.translate(x,y); c.scale(s*q,q); c.lineJoin='round'; c.lineCap='round'; const N='#23180a', J='#ffc400'; c.strokeStyle=N; c.lineWidth=4; for(const [a,b] of [[-8,-22],[4,2],[14,26]]){ c.beginPath(); c.moveTo(a,14); c.lineTo(b-4,36); c.lineTo(b+4,54); c.stroke(); }
  c.save(); c.translate(-30,4); c.rotate(-.28); const corps=()=>{ c.beginPath(); c.moveTo(12,-3); c.quadraticCurveTo(-20,-30,-66,-12); c.lineTo(-88,4); c.quadraticCurveTo(-30,34,12,5); c.closePath(); }; c.fillStyle=J; corps(); c.fill(); c.save(); corps(); c.clip(); c.lineWidth=9; for(const a of [-12,-32,-52]){ c.beginPath(); c.moveTo(a,-34); c.quadraticCurveTo(a-9,0,a,34); c.stroke(); } c.restore(); c.lineWidth=3.5; corps(); c.stroke(); c.restore();
  c.fillStyle='#4a3310'; c.beginPath(); c.ellipse(0,0,21,17,0,0,7); c.fill(); c.stroke(); c.fillStyle=J; c.beginPath(); c.arc(33,-4,15,0,7); c.fill(); c.stroke(); c.fillStyle=N; c.beginPath(); c.ellipse(38,-8,5,7,0,0,7); c.fill(); c.lineWidth=3; c.beginPath(); c.moveTo(36,-18); c.quadraticCurveTo(44,-38,60,-32); c.moveTo(30,-18); c.quadraticCurveTo(34,-42,50,-44); c.stroke(); c.beginPath(); c.arc(38,-1,7,.1*Math.PI,.7*Math.PI); c.stroke();
  c.fillStyle='rgba(225,240,255,.85)'; c.strokeStyle='#74879a'; c.lineWidth=2.5; for(const [a,l] of [[-.5,62],[-.95,56]]){ c.save(); c.translate(-2,-14); c.rotate(Math.PI+(-a)*.9+Math.sin(T*26)*.09); c.beginPath(); c.ellipse(l*.52,0,l*.54,14,0,0,7); c.fill(); c.stroke(); c.restore(); } c.restore(); }
/* Le SOUS-BOIS et la branche */
function brancheAL63(c,y){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#d3f9d8'); g.addColorStop(1,'#f4fce3'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.strokeStyle='#7a5230'; c.lineCap='round'; c.lineWidth=34; c.beginPath(); c.moveTo(-20,y+14); c.quadraticCurveTo(520,y-24,1076,y+6); c.stroke(); c.fillStyle='#51a84b'; c.strokeStyle='#2b6b2a'; c.lineWidth=3; for(const [a,b,t] of [[60,-28,-.6],[330,-40,-.4],[560,-42,.5],[820,-38,-.5],[1010,-28,.5]]){ c.save(); c.translate(a,y+b); c.rotate(t); c.beginPath(); c.moveTo(-42,0); c.quadraticCurveTo(0,-30,42,0); c.quadraticCurveTo(0,30,-42,0); c.fill(); c.stroke(); c.restore(); } }

FILMS['motif-loin']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.165, '01-question':12.385, '01b-reponse':13.42, '02-commentaire':5.205, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['motif-loin'];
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
  const finTitre=m0('Ces')-.08, BONNE='B', OR='#f76707', BL=k=>k%2?'#1c7ed6':'#4263eb';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL63(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL63(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : le premier mur, puis 5 murs par alvéole */
      ardoise(c); const t=mr('Un'), t5=mr('cinq'), td=mr('Cinq',2), tc=mr('cent'), tp=mr('plus'), tf=mr('cent',2), tA=R('A'), tC=R('C'); alveolesAL63(c,3,XC,105,72,{premier:T>=t?OR:'#8a5a1c',suite:k=>T>=t5+k*.2?BL(k):'#8a5a1c',txt:T>=t5+.5?'5':null}); et(t,'1er mur',170,105,54,ORANGE); et(t5,'+ 5 murs',882,105,50,BLEU); alveolesAL63(c,20,XC,258,28,{mur:5,premier:T>=t?OR:'#8a5a1c',suite:k=>T>=td?BL(k):'#8a5a1c'});
      li([[td,'5 × 20',BLEU],[tc,' = 100',BLEU]],225,390,54); li([[tp,'1',ORANGE],[tp,' + 5 × 20'],[tf,' = '],[tf,'101',VERT]],735,390,74,{maxW:550,lueur:T>=tf&&T<tA?1:0}); et(tA,['✗ A : le premier','mur oublié'],270,600,56,ROUGE); et(tC,'✗ C : 5 + 20',790,600,56,ROUGE); tab.maj(); return; }
    if(T>=com){ brancheAL63(c,245); alveolesAL63(c,8,XC,420,62); guepeAL63(c,250,312,120,1,T); guepeAL63(c,830,566,120,-1,T); et(mc('toi'),`À toi${NBSP}!`,170,85,62,ORANGE); et(mc('cinquante'),'50 alvéoles : ? murs',670,85,62,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ brancheAL63(c,92); const E=[[m0('Une'),m0('six'),'1 alvéole','6 murs',145],[m0('Deux'),m0('onze'),'2 alvéoles','11 murs',430],[m0('Trois'),m0('seize'),'3 alvéoles','16 murs',835]]; E.forEach(([t,tn,a,b,x],k)=>{ if(T>=t-.2) alveolesAL63(c,k+1,x,330,72); et(t,a,x,490,46,NOIR); et(tn,b,x,600,58,BLEU); });
      const gx=T<m0('Deux')?300:T<m0('Trois')?600:835; guepeAL63(c,gx,205+Math.sin(T*2.4)*8,140,-1,T); if(T<m0('Une')-.2){ alveolesAL63(c,3,XC,430,96); guepeAL63(c,800,330,150,-1,T+1); } tab.maj(); return; }
    ardoise(c); [['1 alvéole : 6',205],['2 : 11',528],['3 : 16',838]].forEach(([s,x],k)=>et(q+.1+k*.1,s,x,80,54,BLEU)); if(T>=mq('vingt')-.3) alveolesAL63(c,20,XC,275,29,{mur:6}); et(mq('vingt'),'20 alvéoles',XC,425,76,NOIR); et(mq('murs')-.1,'? murs',XC,600,96,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien de murs',mq('Combien'),mq('Combien')+.2,mq('murs')),ph(`pour 20 alvéoles${NBSP}?`,mq('pour'),mq('vingt'),mq('alvéoles'))], choix=['100','101','25'];
  const rep=[ph('5 × 20 = 100',mr('Cinq',2),mr('fois'),mr('vingt'),mr('cent')),ph('100 + 1 = 101',mr('plus'),mr('plus'),mr('un',2),mr('cent',2))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`3 alvéoles&nbsp;: 16 murs.<br>Et 20 alvéoles&nbsp;?`,ardoiseMini([['6, 11, 16','#ffd43b'],['20&nbsp;: ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les guêpes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
