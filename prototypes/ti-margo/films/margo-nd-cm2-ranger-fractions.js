/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 14 : « Les mangues » (micro fraction_decimale_ordonner), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-ranger-fractions-short.json.
   Trois mangues : 3/10, 312/1000 et 27/100 de kg. La plus lourde ? A 3/10, B 312/1000, C 27/100 → B (300, 312, 270 millièmes).
   ✗ A un peu plus légère ; ✗ C la plus légère. À toi : de la plus légère à la plus lourde.
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND14).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND14(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND14(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND14(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND14(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND14(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND14(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND14(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND14(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Une BALANCE de plateforme : (x, yBas) = le milieu du pied, w = la largeur du plateau ; l'écran affiche txt (rien si null) ; renvoie le haut du plateau */
function balanceND14(c,x,yBas,w,txt,{taille=w*.2,coul='#8ce99a'}={}){ const h=w*.36; c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.42,yBas-h,w*.84,h,14); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-w/2,yBas-h-w*.07,w,w*.09,8); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w*.36,yBas-h*.82,w*.72,h*.66,10); c.fill();
  if(txt){ const l=texteVND14(c,txt,0,0,taille,'','',false), k=Math.min(1,w*.66/l); texteVND14(c,txt,x-l*k/2,yBas-h*.47,taille*k,coul,'#ff8787'); } return yBas-h-w*.07; }
/* Une fraction empilée, pour les choix de la carte (HTML) */
function fracHND14(n,d,k=.86){ return `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:${k}em;margin:2px 6px"><span style="padding:0 8px 2px;border-bottom:5px solid currentColor">${n}</span><span style="padding-top:2px">${d}</span></span>`; }
/* Une MANGUE, (x, y) = le centre, r */
function mangueND14(c,x,y,r,lueur=0){ if(lueur){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.ellipse(x,y,r*1.4,r*1.2,0,0,7); c.fill(); } c.save(); c.translate(x,y); c.rotate(-.35); const g=c.createLinearGradient(-r,-r*.6,r,r*.7); g.addColorStop(0,'#ff922b'); g.addColorStop(.55,'#fcc419'); g.addColorStop(1,'#82c91e'); c.fillStyle=g; c.strokeStyle='#b35c00'; c.lineWidth=4; c.beginPath(); c.moveTo(-r,r*.05); c.bezierCurveTo(-r,-r*.8,r*.35,-r*.95,r*.9,-r*.35); c.bezierCurveTo(r*1.25,r*.1,r*.6,r*.85,-r*.1,r*.8); c.bezierCurveTo(-r*.65,r*.78,-r,r*.5,-r,r*.05); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-r*.35,-r*.3,r*.28,r*.14,-.5,0,7); c.fill(); c.strokeStyle='#5c3d1e'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(r*.9,-r*.34); c.lineTo(r*1.08,-r*.58); c.stroke(); c.restore(); }
/* Le MANGUIER et son pré */
function manguierND14(c){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,560); c.fillStyle='#8ce99a'; c.fillRect(0,540,1056,180); c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(70,600); c.quadraticCurveTo(105,400,70,180); c.lineTo(170,180); c.quadraticCurveTo(150,400,190,600); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#2f9e44'; for(const [x,y,r] of [[0,90,130],[150,50,140],[300,80,110],[90,170,110],[240,160,90]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.fillStyle='#40c057'; for(const [x,y,r] of [[40,60,60],[190,40,66],[310,80,46]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } for(const [x,y] of [[60,190],[185,175],[285,185]]) mangueND14(c,x,y,26); }

FILMS['ranger-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.025, '01-question':13.77, '01b-reponse':14.165, '02-commentaire':6.985, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ranger-fractions'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:104px;font-size:60px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0("J'ai")-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND14(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND14(c,T,parts,x,y,taille,o);
    const F=[['3','10'],['312','1000'],['27','100']], CL=['#0b7285','#b35c00','#9c36b5'], XS=[180,528,876];
    if(T>=r&&T<com){ /* la réponse : tout en millièmes */
      ardoise(c); const t=[mr('trois'),mr('trois',2),mr('deux')], K=['300','312','270'], tf=mr('lourde'), tA=R('A'), tC=R('C');
      for(let j=0;j<3;j++){ mangueND14(c,XS[j],120,j===1&&T>=tf?88:70,j===1&&T>=tf?1:0); li([[t[j],[K[j],'1000'],CL[j]]],XS[j],330,100,{lueur:j===1&&T>=tf?1:0}); if(j!==1) li([[r,F[j],CL[j]]],XS[j],530,62); }
      et(tf,'la plus lourde',528,545,56,VERT); et(tA,['un peu','plus légère'],165,664,38,ROUGE); et(tC,'la plus légère',876,650,46,ROUGE);
      tab.maj(); return; }
    if(T<q){ manguierND14(c); margoND14(c,235,690,1.75,{mains:[[-40,-98],[78,-128]]}); mangueND14(c,390,445,34); const h=balanceND14(c,750,690,480,null); const t=[m0('trois',2),m0('trois',3),m0('vingt-sept')]; XS.forEach((_,j)=>mangueND14(c,600+j*150,h-52,62));
      et(m0('trois'),'trois mangues',700,75,56,ORANGE); for(let j=0;j<3;j++) li([[t[j],F[j],CL[j]],[t[j],' kg',CL[j]]],[478,700,925][j],275,j===1?56:62,{maxW:215}); tab.maj(); return; }
    c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,430,1056,290); c.fillStyle='#b98450'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.roundRect(20,448,1016,34,8); c.fill(); c.stroke();
    const enC=T>=com; XS.forEach((x,j)=>{ mangueND14(c,x,362,105); li([[T<com?q:com,F[j],CL[j]],[T<com?q:com,' kg',CL[j]]],x,590,72,{maxW:320}); });
    if(enC){ et(mc('toi'),`À toi${NBSP}!`,180,75,60,ORANGE); et(mc('légère'),'de la plus légère',680,75,56,ROSE); et(mc('lourde'),'à la plus lourde',680,175,56,ROSE); } else et(mq('Laquelle'),`la plus lourde${NBSP}?`,528,110,72,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Laquelle est',mq('Laquelle'),mq('est')),ph(`la plus lourde${NBSP}?`,mq('la'),mq('plus'),mq('lourde'))], choix=[fracHND14(3,10)+' kg',fracHND14(312,1000)+' kg',fracHND14(27,100)+' kg'];
  const rep=[ph('en millièmes :',mr('En'),mr('millièmes')),ph('300, 312, 270',mr('trois'),mr('trois',2),mr('deux'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`La plus lourde<br>des trois${NBSP}?`,ardoiseMini([["3/10, 27/100","#ffd43b"],["312/1000 kg"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les mangues",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
