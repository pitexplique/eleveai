/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — SHORT 18 : « Les saumons », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-ranger-decimaux-short.json.
   Trois saumons : 3,5 m, 3,05 m, 3,15 m, ordre croissant ? A 3,05 ; 3,15 ; 3,5, B 3,5 ; 3,15 ; 3,05, C 3,15 ; 3,05 ; 3,5 → A.
   ✗ B décroissant ; ✗ C le zéro. À toi : où ranger 3,1 m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe ND18).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND18(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND18(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND18(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND18(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND18(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND18(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND18(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : casque (sa couleur) ou 'bandeau' ; maillot = sa couleur */
function margoND18(c,x,yBas,s,{coiffe=null,maillot=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],a=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function aligneND18(c,T,xv,y,taille,lignes,{lu=[],pas=taille*1.2,y2=y}={}){ const w=taille*.6, v=taille*.34, X=r=>r<0?xv-v/2+(r+.5)*w:xv+v/2+(r+.5)*w; const n=lignes.length;
  for(const [t0,t1,r] of lu) if(T>=t0&&T<t1){ c.fillStyle='rgba(255,212,59,.34)'; c.beginPath(); c.roundRect(X(r)-w*.52,y-pas*.5,w*1.04,pas*n,12); c.fill(); }
  lignes.forEach(([t,u,d,z,tz,coul='#f8f9fa'],i)=>{ if(T<t) return; const yy=y+i*pas; [...u].forEach((ch,k)=>ecrire(c,ch,X(k-u.length),yy,taille,coul)); ecrire(c,',',xv,yy+taille*.03,taille*1.22,'#ff6b6b'); [...d].forEach((ch,k)=>ecrire(c,ch,X(k),yy,taille,coul));
    if(z&&T>=tz) [...z].forEach((ch,k)=>ecrire(c,ch,X(d.length+k),yy,taille*Math.min(1.15,zoom(T,tz,.4)),'#96b8a6')); }); }
/* La RIVIÈRE à cascades, entre les rochers et les sapins */
function riviereND18(c,T){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,300); c.fillStyle='#69a35a'; c.fillRect(0,215,1056,505); for(const [x,y,s] of [[60,262,1],[180,240,.8],[905,240,.8],[1010,264,1]]) sapinE(c,x,y,s); c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(330,215); c.lineTo(760,215); c.lineTo(800,345); c.lineTo(930,480); c.lineTo(1056,600); c.lineTo(1056,720); c.lineTo(0,720); c.lineTo(0,640); c.lineTo(160,480); c.lineTo(290,345); c.closePath(); c.fill();
  for(const [x0,x1,y,h] of [[292,798,322,58],[170,922,470,74]]){ c.fillStyle='#e7f5ff'; c.fillRect(x0,y,x1-x0,h); c.strokeStyle='#a5d8ff'; c.lineWidth=6; for(let X=x0+16;X<x1;X+=34){ const o=(T*70+X*3)%24; c.beginPath(); c.moveTo(X,y+4+o); c.lineTo(X,y+Math.min(h-6,24+o)); c.stroke(); } c.fillStyle='#fff'; for(let X=x0;X<=x1;X+=32){ c.beginPath(); c.arc(X,y+h+4*Math.sin(T*4+X),17,0,7); c.fill(); } }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(120,640,165,75,0,0,7); c.fill(); c.stroke(); }
/* Un SAUMON : (x, y) = le centre, s (≈ 190 px de long), a = l'angle ; tourné vers la droite */
function saumonND18(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.fillStyle='#f08060'; c.strokeStyle='#8a3524'; c.lineWidth=4; c.beginPath(); c.moveTo(-66,0); c.lineTo(-104,-34); c.lineTo(-96,0); c.lineTo(-104,34); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-14,-28); c.lineTo(8,-50); c.lineTo(28,-28); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(94,4); c.quadraticCurveTo(40,-42,-70,-9); c.lineTo(-70,9); c.quadraticCurveTo(36,44,94,4); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd8c8'; c.beginPath(); c.moveTo(84,10); c.quadraticCurveTo(30,36,-60,10); c.quadraticCurveTo(20,18,84,10); c.fill(); c.fillStyle='#8a3524'; for(const [X,Y] of [[-34,-8],[-6,-16],[18,-12],[-18,0]]){ c.beginPath(); c.arc(X,Y,4,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(64,-6,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(66,-6,5,0,7); c.fill(); c.restore(); }
/* L'étiquette d'un saut : le nombre en mètres, centré en (x, y) */
function sautND18(c,T,t,txt,x,y,taille,coul){ if(T<t) return; const q=taille*Math.min(1.1,zoom(T,t,.4)), s=txt+' m', w=texteVND18(c,s,0,0,q,'','',false); c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2-20,y-q*.72,w+40,q*1.44,16); c.fill(); c.stroke(); texteVND18(c,s,x-w/2,y+3,q,coul); }

FILMS['ranger-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.72,'01-question':23.52,'01b-reponse':15.01,'02-commentaire':8.39,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ranger-decimaux'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; css.textContent+='#carte .choix{font-size:54px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Trois')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND18(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND18(c,T,parts,x,y,taille,o);
    const trois=(y,t,dy,ts,col=[ROUGE,BLEU,'#9c36b5'],ky=0)=>[['3,5',195],['3,05',528],['3,15',861]].forEach(([s,x],i)=>{ saumonND18(c,x,y-8*Math.sin(T*2.2+i*2),t,-.22); sautND18(c,T,ts[i],s,x,y+dy,72,col[i]); });
    if(T>=r&&T<com){ ardoise(c); const d=mr('dixièmes'), g=mr('Trois'), b=R('B'), k=R('C'); if(T<g){ aligneND18(c,T,330,120,150,[[r,'3','05'],[r,'3','15'],[r,'3','5']],{pas:165,lu:[[d,g,0]]}); li([[mr('zéro'),'0'],[mr('un'),' < ',VERT],[mr('un'),'1'],[mr('cinq'),' < ',VERT],[mr('cinq'),'5']],790,285,104,{maxW:450}); et(d,'les dixièmes',790,460,60,'#087f5b'); }
      else { [['3,05',195,g,BLEU],['3,15',528,mr('trois',1+1),'#9c36b5'],['3,5',861,mr('trois',3),ROUGE]].forEach(([s,x,t,co])=>{ if(T>=t) saumonND18(c,x,120,1.25,-.12); }); li([[g,'3,05'],[mr('trois',2),' < ',VERT],[mr('trois',2),'3,15'],[mr('trois',3),' < ',VERT],[mr('trois',3),'3,5']],528,310,112,{maxW:1010,lueur:T<b&&T>=mr('trois',3)?1:0}); et(b,'✗ B : décroissant',528,490,62,ROUGE); et(k,'✗ C : le zéro',528,625,62,ROUGE); }
      tab.maj(); return; }
    riviereND18(c,T);
    if(T<q){ margoND18(c,112,610,1.35,{mains:[[-40,-100],[66,-128]]}); c.fillStyle='#fab005'; c.strokeStyle='#7c5a00'; c.lineWidth=4; for(const X of [86,148]){ c.beginPath(); c.roundRect(X-18,570,38,36,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(X-18,594,58,17,8); c.fill(); c.stroke(); }
      const ts=[m0('trois'),m0('trois',2),m0('trois',3)]; [['3,5',410,190,ROUGE],['3,05',690,300,BLEU],['3,15',860,455,'#9c36b5']].forEach(([s,x,y,co],i)=>{ saumonND18(c,x,y-12*Math.sin(T*2.4+i*2),1.2,-.5); sautND18(c,T,ts[i],s,x+(i===2?40:30),y+(i===1?100:105),62,co); }); et(m0('saumons'),'trois saumons',300,62,62,ORANGE); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,180,75,62,ORANGE); saumonND18(c,528,190-10*Math.sin(T*2.4),1.7,-.35); sautND18(c,T,mc('trois'),'3,1',528,355,120,ORANGE); et(mc('Où'),`où le ranger${NBSP}?`,720,605,72,ROSE,{lueur:1}); tab.maj(); return; }
    trois(150,1.35,135,[q,q,q]); et(mq("l'ordre"),`ordre croissant${NBSP}?`,660,610,72,ROSE,{lueur:1}); tab.maj();
  }

  const phraseQ=[ph('3,5 ; 3,05 ; 3,15 :',mq("l'ordre")),ph(`ordre croissant${NBSP}?`,mq("l'ordre"),mq('croissant'))], choix=['3,05 ; 3,15 ; 3,5','3,5 ; 3,15 ; 3,05','3,15 ; 3,05 ; 3,5'];
  const rep=[ph('Aux dixièmes :',mr('dixièmes')),ph('0, puis 1, puis 5',mr('zéro'),mr('un'),mr('un'),mr('cinq'),mr('cinq'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`3,5 ; 3,05 ; 3,15 :<br>dans quel<br>ordre ?`,ardoiseMini([["3,05 ?","#ffd43b"],["3,5 ?"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les saumons",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
