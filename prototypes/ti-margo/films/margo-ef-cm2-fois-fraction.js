/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 08 : « Le relais » (micro fraction_produit_entier), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-fois-fraction-short.json.
   4 coureurs, chacun 3/4 de tour : 4 × 3/4 : A 12/16, B 12/4, C 7/4 → B (12/4 = 3 tours). À toi : 6 coureurs.
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe EF08). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF08(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45); if(gauche) x+=W/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke();
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.66,t*.62,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF08(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* TI MARGO dessiné (même dessin que dans les films 30-34) : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; apres(c) : ce qu'il porte */
function margoEF08(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=baudrier?'#e8590c':(i?V:VF); c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); });
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  if(baudrier){ c.strokeStyle='#c92a2a'; c.lineWidth=9; c.beginPath(); c.moveTo(-32,-76); c.quadraticCurveTo(0,-66,33,-78); c.moveTo(-18,-70); c.lineTo(-12,-52); c.moveTo(18,-70); c.lineTo(14,-52); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(4,-70,7,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='casquette'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(16,-207,34,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(14,-213,62,10,5); c.fill(); c.stroke(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke();
  if(apres) apres(c); c.restore(); }
/* Une fraction empilée pour la carte (HTML) */
function fracEF08(n,d){ return `<span class="frEF08"><span>${n}</span><span>${d}</span></span>`; }
/* La PISTE vue de face : pelouse, gradins, couloirs */
function pisteEF08(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,300); c.fillStyle='#adb5bd'; c.fillRect(0,230,1056,90); for(let k=0;k<54;k++){ c.fillStyle=['#ff8787','#74c0fc','#ffd43b','#b197fc','#8ce99a'][k%5]; c.beginPath(); c.arc(12+(k%27)*40+(k>26?20:0),k>26?296:258,11,0,7); c.fill(); }
  c.fillStyle='#69db7c'; c.fillRect(0,320,1056,60); c.fillStyle='#e8590c'; c.fillRect(0,380,1056,340); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=5; for(const y of [384,470,556,642]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }
/* Un COUREUR ou une COUREUSE de profil : (x, yBas) = les pieds, ≈ 230 px à s = 1 ; maillot = sa couleur, temoin = il tient le témoin */
function coureurEF08(c,x,yBas,s,T,maillot,{peau='#c68642',chev='#2b1a10',long=0,temoin=0,k=0}={}){ const a=Math.sin(T*9+k)*.7; c.save(); c.translate(x,yBas-Math.abs(Math.sin(T*9+k))*8*s); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const jambe=(g,co)=>{ c.strokeStyle=co; c.lineWidth=18; c.beginPath(); c.moveTo(0,-92); c.lineTo(34*g+8,-52); c.lineTo(g>0?34*g+2:34*g-24,g>0?-10:-34); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.ellipse(g>0?34*g+10:34*g-22,g>0?-6:-28,18,8,g>0?0:-.6,0,7); c.fill(); c.stroke(); };
  const bras=(g,co)=>{ c.strokeStyle=co; c.lineWidth=14; c.beginPath(); c.moveTo(0,-160); c.lineTo(-20*g-6,-124); c.lineTo(-20*g+(g<0?26:-4),-104-(g<0?28:0)); c.stroke(); return [-20*g+(g<0?26:-4),-104-(g<0?28:0)]; };
  bras(a,peau); jambe(-a,peau); jambe(a,peau); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-24,-112,48,34,10); c.fill(); c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-172,52,70,14); c.fill(); c.stroke();
  const m=bras(-a,peau); if(temoin){ c.strokeStyle='#343a40'; c.lineWidth=15; c.beginPath(); c.moveTo(m[0]-8,m[1]+12); c.lineTo(m[0]+14,m[1]-24); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.stroke(); }
  if(long){ c.strokeStyle=chev; c.lineWidth=16; c.beginPath(); c.moveTo(-22,-208); c.quadraticCurveTo(-52,-204,-58,-172+8*a); c.stroke(); }
  c.fillStyle=peau; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.arc(4,-202,29,0,7); c.fill(); c.stroke(); c.fillStyle=chev; c.beginPath(); c.arc(2,-206,30,Math.PI*.82,Math.PI*1.9); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(17,-204,4,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.beginPath(); c.arc(16,-196,9,.1*Math.PI,.7*Math.PI); c.stroke(); c.restore(); }
/* Un TOUR de piste en 4 quarts, vu de haut : (x, y) = le milieu, rx × ry ; q(i) = la couleur du quart i (ou null) */
function tourEF08(c,x,y,rx,ry,q,lw=34){ c.save(); c.lineCap='butt'; c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); for(let i=0;i<4;i++){ const a=-Math.PI/2+i*Math.PI/2; c.strokeStyle=q(i)||'#5c6770'; c.lineWidth=lw; c.beginPath(); c.ellipse(x,y,rx,ry,0,a,a+Math.PI/2); c.stroke(); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; for(const [a,b] of [[0,-1],[1,0],[0,1],[-1,0]]){ c.beginPath(); c.moveTo(x+a*(rx-lw/2-3),y+b*(ry-lw/2-3)); c.lineTo(x+a*(rx+lw/2+3),y+b*(ry+lw/2+3)); c.stroke(); } c.restore(); }

FILMS['fois-fraction']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':7.78,'01-question':12.63,'01b-reponse':10.91,'02-commentaire':6.9,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:110px;font-size:54px!important;} 
    .frEF08{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;}
    .frEF08 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF08 span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-question',w,k),
    m01b=(w,k=1)=>mot('01b-reponse',w,k),
    m02=(w,k=1)=>mot('02-commentaire',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF08(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF08(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const CO=['#51cf66','#4dabf7','#ffd43b','#ff8787','#b197fc','#f783ac'], PE=['','#8d5524','#f1c8a5','#c68642','#e8b98a','#5c3317'];
  /* l'équipe : Ti Margo en tête avec le témoin, puis ses amis */
  const equipe=(c,T,n,y,s,pas)=>{ const x0=528+pas*(n-1)/2; for(let k=n-1;k>0;k--) coureurEF08(c,x0-k*pas,y-(k%2)*34,s,T,CO[k],{peau:PE[k],long:k%2,k:k*1.3,chev:['','#1c1410','#a5501c','#2b1a10','#5c3317','#1c1410'][k]});
    const a=Math.sin(T*9)*24; margoEF08(c,x0,y,s*1.08,{mains:[[-30,-100-a*.5],[52,-112+a*.4]],pieds:[[-24-a,a>0?-12:0],[24+a,a<0?-12:0]],apres:c=>{ c.strokeStyle='#343a40'; c.lineWidth=15; c.lineCap='round'; c.beginPath(); c.moveTo(46,-100+a*.4); c.lineTo(66,-136+a*.4); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.stroke(); }}); };
  const finTitre=m00('Dans')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<r||T>=com){ pisteEF08(c); const co=T>=com;
      equipe(c,T,co&&T>=m02('six')?6:4,co?520:540,co&&T>=m02('six')?.86:1.02,co&&T>=m02('six')?162:215);
      if(T<q){ et(c,T,m00('quatre'),'4 coureurs',528,66,56,BLEU); fo(c,T,[[m00('Chacun'),'chacun : '],[m00('trois'),[3,4],ORANGE],[m00('tour'),' de tour']],528,630,64,{lueur:T>=m00('piste')?1:0}); }
      else if(!co){ fo(c,T,[[q,'4 × ',BLEU],[q,[3,4],ORANGE]],528,118,82); et(c,T,m01('Combien'),`combien de tours en tout${NBSP}?`,528,640,58,ROSE,{lueur:1}); }
      else { et(c,T,m02('toi'),`À toi${NBSP}!`,250,80,62,ORANGE); et(c,T,m02('six'),'6 coureurs',750,80,62,BLEU); et(c,T,m02('combien'),`combien de quarts de tour${NBSP}?`,528,634,58,ROSE,{lueur:1}); }
      tab.maj(); return; }
    /* la réponse : 4 fois 3 quarts = 12 quarts = 3 tours entiers */
    ardoise(c); const n=12*entreE(T,m01b('Quatre'),m01b('quarts',2)+.2);
    for(let t=0;t<3;t++){ tourEF08(c,190+t*338,120,124,70,i=>{ const k=t*4+i; return n>=k+.9?CO[Math.floor(k/3)]:null; }); if(T>=m01b('trois',2)+t*.25) ecrire(c,String(t+1),190+t*338,123,64,CRAIE.blanc); }
    fo(c,T,[[m01b('Quatre'),'4 × ',ORANGE],[m01b('trois'),[3,4],null,ORANGE,BLEU],[m01b('douze'),' = '],[m01b('douze'),[12,4],null,ORANGE,BLEU]],262,342,68);
    fo(c,T,[[m01b('trois',2),[12,4],null,ORANGE,BLEU],[m01b('trois',2),' = '],[m01b('trois',2),'3 tours',VERT]],794,342,68,{lueur:T<m01b('A')?1:0});
    et(c,T,m01b('A'),'✗ A : dénominateur multiplié',528,522,52,ROUGE); et(c,T,m01b('C'),'✗ C : 4 + 3',528,634,52,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de tours'),qd(`en tout${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:m01b('B')-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[[fracEF08(12,16),m01('A')-q,m01('douze')-q],[fracEF08(12,4),m01('B')-q,m01('douze',2)-q],[fracEF08(7,4),m01('C')-q,m01('sept')-q]],
    tete:[[r+.1,'Réponse '],[m01b('B'),'B !']],reponse:[phraseE('douze quarts :',[m01b('douze'),m01b('quarts',2),m01b('quarts',2)]),phraseE(`trois tours entiers${NBSP}!`,[m01b('trois',2),m01b('tours'),m01b('entiers')])],suite:[] };

  poserMiniature(outils,q-.3,'Multiplier<br>une fraction',ardoiseMini([['4 coureurs','#ffd43b'],['3 quarts'],['chacun']]));
  return { clips,FIN,titre:"Le relais",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<f){ T<m02('Réponds')?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
