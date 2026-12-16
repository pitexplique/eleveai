/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 13 : « L'aviron » (micro fraction_decimale_comparer), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-comparer-fractions-short.json.
   Maya a 7/10 de seconde d'avance, Sarah 75/100. Qui a le plus d'avance ? A Sarah, B Maya, C pareil → A (70/100 < 75/100).
   ✗ B et C : pas en centièmes. À toi : 3/10 de km ou 301/1000 de km ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND13).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND13(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND13(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND13(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND13(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND13(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND13(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND13(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND13(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); });
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-35,-138,69,70,18); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(-31,-100); c.lineTo(30,-100); c.stroke(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bandeau'){ c.strokeStyle='#e03131'; c.lineWidth=10; c.beginPath(); c.moveTo(-26,-180); c.quadraticCurveTo(16,-192,58,-178); c.stroke(); }
  else if(coiffe){ c.fillStyle=coiffe; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-32,-204); c.quadraticCurveTo(-30,-254,18,-254); c.quadraticCurveTo(66,-252,66,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const dx of [-10,18,44]){ c.beginPath(); c.moveTo(dx,-242); c.lineTo(dx+4,-212); c.stroke(); } }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); c.restore(); }
/* Le PLAN D'EAU : ciel, berge, eau, lignes de bouées */
function eauND13(c,T){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,250); c.fillStyle='#69b374'; c.beginPath(); c.moveTo(0,235); c.quadraticCurveTo(270,170,560,225); c.quadraticCurveTo(820,180,1056,230); c.lineTo(1056,300); c.lineTo(0,300); c.closePath(); c.fill(); c.fillStyle='#4dabf7'; c.fillRect(0,280,1056,440); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<14;k++){ const x=((k*163+T*24)%1200)-80, y=320+(k*97)%380; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+28,y-9,x+56,y); c.stroke(); } }
/* Un BATEAU d'aviron vers la droite, son rameur dos à la marche ; margo = Ti Margo rame */
function bateauND13(c,x,y,s,coul,T,{margo=false,peau='#8d5a35',cheveux='#1c1410'}={}){ c.save(); c.translate(x,y); c.scale(s,s); const a=Math.sin(T*3)*.28; c.lineCap='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(0,-34); c.lineTo(Math.sin(a)*150,44); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(Math.sin(a)*158,50,24,10,.3,0,7); c.fill();
  if(margo) margoND13(c,-6,14,.82,{maillot:'#e8590c',coiffe:'bandeau',mains:[[30+a*60,-84],[50+a*60,-84]],pieds:[[34,-10],[44,-8]]}); else { c.fillStyle=coul; c.beginPath(); c.roundRect(-24,-92,46,82,16); c.fill(); c.strokeStyle=peau; c.lineWidth=12; c.beginPath(); c.moveTo(0,-76); c.lineTo(34+a*40,-46); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,-114,25,0,7); c.fill(); c.fillStyle=cheveux; c.beginPath(); c.arc(0,-120,26,Math.PI,0); c.fill(); c.beginPath(); c.arc(-26,-116,11,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(9,-114,3.5,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-230,-12); c.quadraticCurveTo(0,4,230,-12); c.quadraticCurveTo(120,28,0,28); c.quadraticCurveTo(-120,28,-230,-12); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['comparer-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.56, '01-question':12.35, '01b-reponse':13.32, '02-commentaire':8.315, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-fractions'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0("l'aviron")-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND13(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND13(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : en centièmes */
      ardoise(c); const t70=mr('soixante-dix'), tm=mr('moins'), t75=mr('soixante-quinze'), tS=mr('Sarah'), tB=R('B');
      li([[mr('Sept'),'Maya : ',ROSE],[mr('Sept'),['7','10'],ROSE],[mr("c'est"),' = '],[t70,['70','100'],ROSE]],528,105,88);
      li([[t70,['70','100'],ROSE],[tm,' < '],[t75,['75','100'],BLEU]],528,340,98,{lueur:T>=t75&&T<tB?1:0}); et(tS,"Sarah a le plus d'avance",528,515,64,VERT);
      et(tB,'✗ B et C : pas tout en centièmes',528,645,54,ROUGE);
      tab.maj(); return; }
    eauND13(c,T);
    if(T<q){ const u=entreE(T,0,m0('Maya')), tM=m0('Maya'), tS=m0('Sarah'); c.fillStyle='#e03131'; for(let k=0;k<9;k++){ c.beginPath(); c.arc(580,300+k*50,10,0,7); c.fill(); } bateauND13(c,830,375,.8,'#e64980',T); bateauND13(c,830,530,.85,'#1c7ed6',T,{peau:'#e0ac69',cheveux:'#8a4b1f'}); bateauND13(c,245+65*u,640,1,'#2b8a3e',T,{margo:true});
      et(m0("l'aviron"),"l'aviron",180,70,58,BLEU); if(T>=tM) li([[tM,'Maya : ',ROSE],[m0('sept'),['7','10'],ROSE],[m0('seconde'),' s',ROSE]],285,220,62); if(T>=tS) li([[tS,'Sarah : ',BLEU],[m0('soixante-quinze'),['75','100'],BLEU],[m0('centièmes'),' s',BLEU]],745,90,62); tab.maj(); return; }
    bateauND13(c,290,650,1.05,'#2b8a3e',T,{margo:true});
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,180,75,60,ORANGE); li([[mc('trois'),['3','10'],ROSE],[mc('kilomètre'),' km',ROSE],[mc('ou'),' ou '],[mc('trois',2),['301','1000'],BLEU],[mc('millièmes'),' km'+NBSP+'?',BLEU]],528,290,96,{maxW:980,lueur:1}); tab.maj(); return; }
    li([[q,'Maya : ',ROSE],[q,['7','10'],ROSE],[q,' s',ROSE]],275,135,74,{maxW:490}); li([[q,'Sarah : ',BLEU],[q,['75','100'],BLEU],[q,' s',BLEU]],780,135,74,{maxW:490}); et(mq('plus'),`le plus d'avance${NBSP}?`,640,340,62,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Qui a le plus',mq('Qui'),mq('Qui'),mq('le'),mq('plus')),ph(`d'avance${NBSP}?`,mq("d'avance"))], choix=['Sarah','Maya','pareil'];
  const rep=[ph('70 centièmes,',mr('soixante-dix'),mr('centièmes')),ph('moins que 75',mr('moins'),mr('moins'),mr('soixante-quinze'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`7/10 ou 75/100,<br>qui gagne${NBSP}?`,ardoiseMini([["Maya : 7/10","#ffd43b"],["Sarah : 75/100"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'aviron",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','A'),'A !']],reponse:rep,suite:[] },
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
