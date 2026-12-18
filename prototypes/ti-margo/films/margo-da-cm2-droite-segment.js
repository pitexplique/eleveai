/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 75 : « La slackline », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-droite-segment-short.json.
   La sangle tendue entre deux arbres s'arrête aux deux arbres : A un segment, B une droite, C une demi-droite → A. À toi : le faisceau de la lampe frontale.
   Ceinture blanche. Dessins propres à l'épisode (suffixe DA75).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA75(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA75(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA75(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA75(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA75(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA75(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoDA75(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA75(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POINT en croix et son nom : (x, y) = le point ; nom = la lettre, posée à (x + dx, y + dy) (à l'extérieur de la figure, jamais sur un trait) ; taille ≥ 30 */
function pointDA75(c,x,y,nom,{cote=[30,-34],taille=44,r=12,coul='#212529',coulNom='#c92a2a',lueur=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*2.6,0,7); c.fill(); }
  c.strokeStyle=coul; c.lineWidth=Math.max(4,r*.42); c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke();
  if(nom){ c.save(); c.font=`900 ${taille}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='rgba(255,255,255,.85)'; c.lineJoin='round'; c.strokeText(nom,x+cote[0],y+cote[1]); c.fillStyle=coulNom; c.fillText(nom,x+cote[0],y+cote[1]); c.restore(); } }
/* UN TRAIT DROIT de P vers Q, de trois genres : 'segment' (s'arrête net en P et en Q, petit trait à chaque extrémité), 'demi' (demi-droite : s'arrête net en P,
   passe par Q et continue de « loin » px après Q, puis « … »), 'droite' (déborde de « loin » px des deux côtés, puis « … » des deux côtés).
   u (0 → 1) = tracé depuis P ; lueur = halo jaune ; bouts:false = sans les « … ». */
function traitDA75(c,P,Q,genre,{coul='#212529',lw=8,u=1,lueur=0,loin=200,bouts=true}={}){ if(u<=0) return; u=Math.min(1,u);
  const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1, ux=(Q[0]-P[0])/L, uy=(Q[1]-P[1])/L;
  const a=genre==='droite'?[P[0]-ux*loin,P[1]-uy*loin]:P, b=genre==='segment'?Q:[Q[0]+ux*loin,Q[1]+uy*loin];
  const B=[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.lineWidth=lw+20; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke(); }
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='butt'; c.beginPath(); c.moveTo(...a); c.lineTo(...B); c.stroke();
  const t=lw*2.3, tic=p=>{ c.beginPath(); c.moveTo(p[0]-uy*t,p[1]+ux*t); c.lineTo(p[0]+uy*t,p[1]-ux*t); c.stroke(); };
  if(genre!=='droite') tic(P); if(genre==='segment'&&u>=1) tic(Q);
  if(bouts&&u>=1){ const pts=genre==='droite'?[[a,-1],[b,1]]:genre==='demi'?[[b,1]]:[]; for(const [p,s] of pts) for(let k=1;k<=3;k++){ c.beginPath(); c.arc(p[0]+s*ux*k*lw*2.2,p[1]+s*uy*k*lw*2.2,lw*.55,0,7); c.fill(); } } }
/* UN ARBRE : le tronc à x, le sol à yBas */
function arbreDA75(c,x,yBas,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,yBas-200,124,230,0,0,7); c.fill(); }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.moveTo(x-26,yBas); c.lineTo(x-18,yBas-260); c.lineTo(x+18,yBas-260); c.lineTo(x+26,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e2a'; for(const [a,b,r] of [[0,-330,90],[-58,-280,62],[58,-280,62],[0,-250,76]]){ c.beginPath(); c.arc(x+a,yBas+b,r,0,7); c.fill(); c.stroke(); } }
/* LE PARC : ciel, herbe, deux arbres, la sangle de (x1, y) à (x2, y) */
function parcDA75(c,x1,x2,y,{nuit=0,lueurArbres=0}={}){ c.fillStyle=nuit?'#16243f':'#cfe8ff'; c.fillRect(0,0,1056,720); c.fillStyle=nuit?'#1f3b2c':'#8ce99a'; c.fillRect(0,560,1056,160);
  if(nuit){ c.fillStyle='#fff'; for(const [a,b] of [[120,80],[330,110],[690,40],[740,120],[880,70],[1010,250],[400,280]]){ c.beginPath(); c.arc(a,b,3,0,7); c.fill(); } c.fillStyle='#fff3bf'; c.beginPath(); c.arc(965,76,34,0,7); c.fill(); return; }
  arbreDA75(c,x1-24,600,{lueur:lueurArbres}); arbreDA75(c,x2+24,600,{lueur:lueurArbres}); }

FILMS['droite-segment']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.405,'01-question':16.61,'01b-reponse':12.795,'02-commentaire':11.135,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['droite-segment'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;} #carte .choix{font-size:44px!important;white-space:nowrap;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Je')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA75(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA75(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    const X1=190, X2=866, Y=430, /* arbres loin du cadre (relecture 18/12) */ P1=[X1,Y], P2=[X2,Y];
    if(T>=com){ parcDA75(c,X1,X2,Y,{nuit:1}); const L=[300,420];
      c.fillStyle='rgba(255,236,153,.38)'; c.beginPath(); c.moveTo(L[0]+4,L[1]-10); c.lineTo(1010,L[1]-66); c.lineTo(1010,L[1]+66); c.lineTo(L[0]+4,L[1]+10); c.fill();
      c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.moveTo(...L); c.lineTo(1010,L[1]); c.stroke();
      margoDA75(c,200,620,1.05,{mains:[[-40,-80],[58,-150]],apres:c=>{ c.fillStyle='#343a40'; c.fillRect(-26,-214,84,12); c.fillStyle='#ffe066'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.arc(60,-208,13,0,7); c.fill(); c.stroke(); }});
      pointDA75(c,...L,'',{coul:'#fff',lueur:T>=mc('point')&&T<mc('Segment')?1:0});
      et(mc('toi'),`À toi${NBSP}!`,528,78,60,ORANGE); et(mc('Segment'),'segment ?',205,190,46,BLEU); et(mc('droite'),'droite ?',520,190,46,BLEU); et(mc('demi-droite'),'demi-droite ?',835,190,46,BLEU);
      if(T>=mc('fin')) et(mc('fin'),'sans fin',820,540,48,ORANGE);
      tab.maj(); return; }
    parcDA75(c,X1,X2,Y,{lueurArbres:enR&&T>=mr('extrémités')&&T<mr('Une')?1:0});
    if(T<q){ traitDA75(c,P1,P2,'segment',{coul:'#e8590c',lw:10,bouts:false}); const x=lisse(entreE(T,acc+1,q-1))*520+260, b=Math.sin(T*3)*.08;
      margoDA75(c,x,Y-5,1,{a:b,mains:[[-110,-150],[130,-160]],pieds:[[-16,0],[18,0]]});
      et(m0('slackline'),'slackline',528,78,62,BLEU); et(m0('tendue'),'une sangle bien tendue',528,652,50,VERT); tab.maj(); return; }
    if(enR&&T>=mr('traverserait')){ c.strokeStyle='#c92a2a'; c.lineWidth=8; c.setLineDash([18,12]); c.beginPath(); c.moveTo(36,Y); c.lineTo(X1,Y); c.moveTo(X2,Y); c.lineTo(1020,Y); c.stroke(); c.setLineDash([]); }
    traitDA75(c,P1,P2,'segment',{coul:'#e8590c',lw:12,lueur:!enR&&T>=mq('droite')&&T<mq('et')+.3?1:0});
    const lp=!enR?(T>=mq("s'arrête")&&T<mq('Elle',2)?1:0):(T>=mr('extrémités')&&T<mr('Une')?1:0);
    pointDA75(c,...P1,'',{lueur:lp}); pointDA75(c,...P2,'',{lueur:lp});
    if(!enR){ et(mq('ressemble'),`elle ressemble à quoi${NBSP}?`,528,636,48,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('extrémités'),'2 extrémités',528,90,60,VERT,{lueur:T<mr('Une')?1:0});
    et(mr('traverserait'),'✗ B : sans fin',290,652,48,ROUGE); et(mr('jamais')+.6,'✗ C : 1 origine',766,652,48,ROUGE);
    if(T>=mr('Bonne')){ const x=lisse(entreE(T,mr('Bonne'),com-.3))*600+230; margoDA75(c,x,Y-5,1,{a:Math.sin(T*3)*.08,mains:[[-110,-150],[130,-160]],pieds:[[-16,0],[18,0]]}); }
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE("Ma sangle s'arrête aux 2 arbres.",[mq('Ma'),mq('sangle'),mq("s'arrête"),mq('aux'),mq('deux'),mq('arbres')]),phraseE(`Elle ressemble à quoi${NBSP}?`,[mq('Elle',2),mq('ressemble'),mq('à'),mq('quoi')])];
  const rep=[phraseE('un segment',[mr('segment'),mr('segment')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Segment<br>ou droite${NBSP}?`,ardoiseMini([["\u00a0segment ?\u00a0","#ffd43b"],["droite ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La slackline",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["un segment","une droite","une demi-droite"]),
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
