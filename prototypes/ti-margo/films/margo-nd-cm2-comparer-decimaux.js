/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 17 : « Le triple saut », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-comparer-decimaux-short.json.
   Tom 14,8 m, Léo 14,75 m : qui saute le plus loin ? A Léo, B pareil, C Tom → C (14,80 et 14,75, dixièmes 8 > 7).
   ✗ A 80 centièmes, c'est plus que 75. À toi : 14,9 ou 14,89 ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND17).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND17(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND17(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND17(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND17(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND17(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND17(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND17(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND17(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Des nombres décimaux l'un SOUS l'autre, virgule sous virgule : xv = l'abscisse de la virgule, y = la première ligne ; lignes = [[t, 'unités', 'décimales', 'zéros ajoutés', tz, couleur?], …]
   (les zéros ajoutés, en couleur douce, paraissent à tz) ; lu = [[t0, t1, rang], …] : la colonne éclairée (−1 = unités, 0 = dixièmes, 1 = centièmes, 2 = millièmes) */
function aligneND17(c,T,xv,y,taille,lignes,{lu=[],pas=taille*1.2,y2=y}={}){ const w=taille*.6, v=taille*.34, X=r=>r<0?xv-v/2+(r+.5)*w:xv+v/2+(r+.5)*w; const n=lignes.length;
  for(const [t0,t1,r] of lu) if(T>=t0&&T<t1){ c.fillStyle='rgba(255,212,59,.34)'; c.beginPath(); c.roundRect(X(r)-w*.52,y-pas*.5,w*1.04,pas*n,12); c.fill(); }
  lignes.forEach(([t,u,d,z,tz,coul='#f8f9fa'],i)=>{ if(T<t) return; const yy=y+i*pas; [...u].forEach((ch,k)=>ecrire(c,ch,X(k-u.length),yy,taille,coul)); ecrire(c,',',xv,yy+taille*.03,taille*1.22,'#ff6b6b'); [...d].forEach((ch,k)=>ecrire(c,ch,X(k),yy,taille,coul));
    if(z&&T>=tz) [...z].forEach((ch,k)=>ecrire(c,ch,X(d.length+k),yy,taille*Math.min(1.15,zoom(T,tz,.4)),'#96b8a6')); }); }
/* Le STADE : les tribunes, la piste et le bac à sable vu de côté ; y = le bord du sable */
function stadeND17(c){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,330); c.fillStyle='#ced4da'; c.fillRect(0,232,1056,120); for(let j=0;j<3;j++) for(let k=0;k<30;k++){ c.fillStyle=['#e03131','#1c7ed6','#fcc419','#f8f9fa','#2b8a3e'][(k*7+j*3)%5]; c.globalAlpha=.75; c.beginPath(); c.arc(18+k*36+(j%2)*16,256+j*32,9,0,7); c.fill(); } c.globalAlpha=1; c.fillStyle='#69b34c'; c.fillRect(0,345,1056,375); c.fillStyle='#d9480f'; c.fillRect(0,440,1056,60); c.fillStyle='#f1d9a0'; c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.roundRect(200,520,836,180,10); c.fill(); c.stroke(); c.fillStyle='#e0bf7c'; for(let k=0;k<40;k++){ c.beginPath(); c.arc(225+(k*97)%790,540+(k*53)%140,4,0,7); c.fill(); } }
/* Le nom d'un sauteur, la marque : le nom et la distance */
function marqueND17(c,x,y,nom,txt,coul){ const t=60, s=nom+' : '+txt, w=texteVND17(c,s,0,0,t,'','',false)+50; c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-44,w,88,16); c.fill(); c.stroke(); texteVND17(c,s,x-w/2+25,y+3,t,coul); }

FILMS['comparer-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.095,'01-question':11.785,'01b-reponse':14.69,'02-commentaire':8.67,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-decimaux'];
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
  const finTitre=m0('Au')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND17(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND17(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ ardoise(c); const t1=mr('Quatorze'), t2=mr('quatorze',2), d=mr('dixièmes'), a=R('A'), tm=mr('Tom'); ecrire(c,'Tom',125,118,84,'#ffa94d'); ecrire(c,'Léo',125,290,84,'#74c0fc'); aligneND17(c,T,455,118,150,[[r,'14','8','0',mr('quatre-vingts')],[r,'14','75']],{lu:[[d,a,0]],pas:172}); li([[mr('huit',2),'8'],[mr('sept'),' > ',VERT],[mr('sept'),'7']],872,204,100); li([[tm,'14,8 > 14,75',VERT]],528,482,98,{lueur:T<a?1:0}); et(a,"✗ A : 80 centièmes, c'est plus que 75",528,625,54,ROUGE,{maxW:1000}); tab.maj(); return; }
    stadeND17(c);
    if(T<q){ const a=m0('Tom'), b=m0('Léo'), u=entreE(T,acc+1.5,acc+3), s=Math.sin(u*Math.PI); margoND17(c,118,700,1.5,{coiffe:'bandeau',maillot:'#e8590c',mains:[[-40,-100],[62,-92]]}); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(200,548,44,34,8); c.fill(); c.stroke(); c.lineWidth=12; c.strokeStyle='#ffd43b'; c.beginPath(); c.moveTo(244,572); c.lineTo(244+u*470,572); c.stroke(); et(m0('triple'),'le triple saut',250,80,66,ORANGE); if(T>=a) marqueND17(c,360,230,'Tom',T>=m0('quatorze')?`14,8${NBSP}m`:'?',ORANGE); if(T>=b) marqueND17(c,700,380,'Léo',T>=m0('quatorze',2)?`14,75${NBSP}m`:'?',BLEU); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,180,80,62,ORANGE); li([[mc('quatorze'),'14,9',ORANGE],[mc('ou'),' ou '],[mc('quatorze',2),'14,89',BLEU],[mc('quatorze',2),`${NBSP}?`]],528,270,120,{maxW:1000}); et(mc('plus'),`le plus loin${NBSP}?`,720,605,72,ROSE,{lueur:1}); tab.maj(); return; }
    marqueND17(c,528,100,'Tom',`14,8${NBSP}m`,ORANGE); marqueND17(c,528,225,'Léo',`14,75${NBSP}m`,BLEU); et(mq('plus'),`le plus loin${NBSP}?`,720,605,72,ROSE,{lueur:1}); tab.maj();
  }

  const phraseQ=[ph('Qui saute',mq('Qui'),mq('saute')),ph(`le plus loin${NBSP}?`,mq('le'),mq('plus'),mq('loin'))], choix=['Léo','pareil','Tom'];
  const rep=[ph('Aux dixièmes :',mr('dixièmes')),ph('8, et 7.',mr('huit',2),mr('et'),mr('sept'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`14,8 m ou<br>14,75 m ?`,ardoiseMini([["14,8 ?","#ffd43b"],["14,75 ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le triple saut",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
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
