/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 84 : « Le snowboard », 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-ajouter-angles-short.json.
   Un quart de tour = un angle droit ; un tour et demi = 4 + 2 = 6 angles droits : A 6, B 3 (les demi-tours), C 4 (le tour seulement) → A.
   À toi : 2 tours complets. Aucun rapporteur, aucun degré. Ceinture blanche. Dessins propres à l'épisode (suffixe DA84).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDA84(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteDA84(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteDA84(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDA84(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteDA84(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteDA84(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Un texte ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteDA84(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(String(s)).width; if(trace){ c.fillStyle=coul; c.fillText(String(s),x,y); } c.restore(); return w; }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; casque = casque de ski sur un bonnet ; planche = le snowboard sous les pieds */
function margoDA84(c,x,yBas,s,{mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],ouverte=0,casque=0,planche=0,sx=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*sx,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  if(planche){ c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(-118,2,236,16,8); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.fillRect(-60,6,120,6); c.fillStyle='#343a40'; c.fillRect(-40,-4,24,8); c.fillRect(16,-4,24,8); }
  const pied=(px,py,i)=>{ c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.quadraticCurveTo(px*1.1,-40,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i));
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  if(casque){ c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-30,-184,92,16,8); c.fill(); c.fillStyle='#1971c2'; c.strokeStyle='#0b3d73'; c.lineWidth=4; c.beginPath(); c.arc(16,-180,46,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(2,-214,10,5,-.4,0,7); c.fill(); }
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  c.restore(); }
/* Un SECTEUR d'angle : sommet S, de a1 à a2 degrés (sens des aiguilles inversé, 0 = vers la droite, 90 = vers le haut), rayon r */
function secteurDA84(c,S,a1,a2,r,{fond='rgba(116,192,252,.55)',trait='#1864ab',lw=6,cotes=1}={}){ const [x,y]=S, t1=-a1*Math.PI/180, t2=-a2*Math.PI/180;
  c.fillStyle=fond; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,t1,t2,true); c.closePath(); c.fill(); c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.lineCap='round';
  c.beginPath(); if(cotes){ c.moveTo(x,y); c.lineTo(x+r*Math.cos(t1),y+r*Math.sin(t1)); } c.arc(x,y,r,t1,t2,true); if(cotes) c.lineTo(x,y); c.stroke(); }
/* Un nombre écrit au milieu d'un secteur */
const numDA84=(c,S,a,r,txt,taille=50,coul='#212529')=>{ const t=-a*Math.PI/180; ecrire(c,txt,S[0]+r*Math.cos(t),S[1]+r*Math.sin(t),taille,coul); };
/* Une FLÈCHE de rotation autour de (x, y), rayon r */
function tourneDA84(c,x,y,r,coul='#ffe066',de=-.5*Math.PI,a=1.4*Math.PI){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.arc(x,y,r,de,de+a); c.stroke(); const t=de+a, px=x+r*Math.cos(t), py=y+r*Math.sin(t), dx=-Math.sin(t), dy=Math.cos(t); c.beginPath(); c.moveTo(px+dx*26,py+dy*26); c.lineTo(px-dy*18-dx*4,py+dx*18-dy*4); c.lineTo(px+dy*18-dx*4,py-dx*18-dy*4); c.closePath(); c.fill(); }
/* La piste : hauteur du sol en x, avec la bosse */
const solDA84=x=>440+x*.13-80*Math.exp(-(((x-300)/70)**2));

FILMS['ajouter-angles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.095,'01-question':15.62,'01b-reponse':13.745,'02-commentaire':7.21,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ajouter-angles'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('En')-.08;
  /* le saut : élan jusqu'à « saute », vol (ralenti) jusqu'après « demi-tour », glisse ensuite ; un tour et demi sur soi-même pendant le vol */
  const tSaut=m0('saute'), tTour=m0('tourne'), tUn=m0('complet')+.5, tDemi=m0('demi-tour')+.7, tSol=tDemi+.35;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA84(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDA84(c,T,parts,x,y,taille,o);
    if(T<q){ /* la piste de neige */
      const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
      c.fillStyle='#ffd43b'; c.beginPath(); c.arc(930,90,46,0,7); c.fill();
      for(const [x,h,w] of [[160,250,260],[430,260,330],[760,230,300],[1000,280,260]]){ c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(x-w,420); c.lineTo(x,420-h); c.lineTo(x+w,420); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.28,420-h*.72); c.lineTo(x,420-h); c.lineTo(x+w*.28,420-h*.72); c.lineTo(x+w*.1,420-h*.64); c.lineTo(x-w*.08,420-h*.7); c.fill(); }
      for(const x of [70,860,990]){ const y=solDA84(x); c.fillStyle='#5c3a1e'; c.fillRect(x-6,y-30,12,30); c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x-38,y-26); c.lineTo(x,y-130); c.lineTo(x+38,y-26); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-16,y-90); c.lineTo(x,y-130); c.lineTo(x+16,y-90); c.fill(); }
      c.fillStyle='#f8f9fa'; c.strokeStyle='#a5d8ff'; c.lineWidth=5; c.beginPath(); c.moveTo(0,720); for(let x=0;x<=1056;x+=8) c.lineTo(x,solDA84(x)); c.lineTo(1056,720); c.closePath(); c.fill(); c.stroke();
      /* position de Ti Margo */
      let x, y, th=0;
      if(T<tSaut){ const p=Math.max(0,(T-1.2)/(tSaut-1.2)); x=108+p*192; y=solDA84(x); }
      else if(T<tSol){ const p=(T-tSaut)/(tSol-tSaut); x=300+p*480; y=solDA84(300)+(solDA84(780)-solDA84(300))*p-170*Math.sin(Math.PI*p); }
      else { const p=Math.min(1,(T-tSol)/3); x=780+p*150; y=solDA84(x); }
      if(T>=tTour) th=T<tUn?2*Math.PI*(T-tTour)/(tUn-tTour):2*Math.PI+Math.PI*Math.min(1,(T-tUn)/(tDemi-tUn));
      if(T>=tTour&&T<tDemi+.4) tourneDA84(c,x+8,y-128,135,'#e8590c',-.5*Math.PI,1.5*Math.PI);
      margoDA84(c,x,y,1.1,{casque:1,planche:1,sx:Math.abs(Math.cos(th))<.06?.06*Math.sign(Math.cos(th)||1):Math.cos(th),mains:[[-62,-150],[84,-152]],ouverte:T>=tSaut&&T<tSol?1:0});
      et(m0('complet'),'1 tour',160,90,60,BLEU); et(m0('demi-tour'),'+ 1 demi-tour',570,90,60,ORANGE);
      tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* à toi : deux tours complets */
      et(mc('toi'),`À toi${NBSP}!`,XG,70,54,ORANGE);
      for(const [x,k] of [[300,0],[760,1]]){ c.fillStyle='#d0ebff'; c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); c.arc(x,320,140,0,7); c.fill(); c.stroke(); if(T>=mc('deux')+k*.4){ tourneDA84(c,x,320,175,'#ffe066'); ecrire(c,k?'2':'1',x,320,96,'#1864ab'); } }
      fo([[mc('deux'),'2 tours'],[mc('combien'),` = ? angles droits`,ROSE]],XG,590,62,{lueur:T>=mc('combien')?1:0});
      tab.maj(); return; }
    const S1=[290,310], S2=[770,400], R=165, enR=T>=r;   /* mère 12 : remontés de 10, loin de « 1 quart de tour » */
    /* le tour (disque) et le demi-tour (demi-disque) vus de dessus */
    c.fillStyle='#d0ebff'; c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); c.arc(...S1,R,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffe8cc'; c.strokeStyle='#e8590c'; c.beginPath(); c.moveTo(S2[0]-R,S2[1]); c.arc(...S2,R,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    ecrire(c,'+',530,320,110,'#f8f9fa');
    et(q+.2,'1 tour',S1[0],70,56,BLEU); et(q+.2,'1 demi-tour',S2[0],70,56,ORANGE);
    if(!enR){
      if(T>=mq('quart')){ secteurDA84(c,S1,0,90,R,{fond:'rgba(255,212,59,.85)',trait:'#e67700',lw:7}); codeFA(c,S1,[S1[0]+R,S1[1]],[S1[0],S1[1]-R],{t:40,u:Math.min(1,(T-mq('quart'))/.6)}); }
      et(mq('droit'),`1 quart de tour = 1 angle droit`,XG,530,46,'#212529',{maxW:1000});
      et(mq('Combien'),`combien d'angles droits${NBSP}?`,XG,641,50,ROSE,{lueur:1});
      tab.maj(); return; }
    /* la réponse : 4 quarts dans le tour, 2 dans le demi-tour */
    const t4=mr('quatre'), t2=mr('deux');
    /* UN petit carré FERMÉ par angle droit, dans son quart, écarté des rayons (comme l'éolienne, épisode 86) ; k = 0 : en haut à droite, 1 : en haut à gauche, 2 : en bas à gauche, 3 : en bas à droite */
    const carreDA84=(S,k)=>{ const sx=k===0||k===3?1:-1, sy=k<2?-1:1, g=13, t=30, x0=S[0]+sx*g+(sx<0?-t:0), y0=S[1]+sy*g+(sy<0?-t:0); c.fillStyle='rgba(255,201,201,.8)'; c.fillRect(x0,y0,t,t); c.strokeStyle=FA_CODE; c.lineWidth=5; c.lineJoin='miter'; c.strokeRect(x0,y0,t,t); };
    for(let k=0;k<4;k++) if(T>=t4+k*.25){ secteurDA84(c,S1,90*k,90*k+90,R,{fond:'rgba(255,212,59,.85)',trait:'#e67700',lw:6}); numDA84(c,S1,45+90*k,108,String(k+1),54); }
    for(let k=0;k<4;k++) if(T>=t4+k*.25) carreDA84(S1,k);   /* après les 4 secteurs : aucun rayon ne repasse sur un carré */
    for(let k=0;k<2;k++) if(T>=t2+k*.25){ secteurDA84(c,S2,90*k,90*k+90,R,{fond:'rgba(255,212,59,.85)',trait:'#e67700',lw:6}); numDA84(c,S2,45+90*k,108,String(k+1),54); }
    for(let k=0;k<2;k++) if(T>=t2+k*.25) carreDA84(S2,k);
    const t6=mr('six');
    fo([[mr('quatre',2),'4'],[mr('plus'),' + '],[mr('deux',2),'2'],[t6,' = 6 angles droits',VERT]],XG,560,64,{lueur:T>=t6&&T<mr('B')-.3?1:0});
    et(lettre('01b-reponse','B'),'✗ B : 3 demi-tours',247,662,40,ROUGE); et(lettre('01b-reponse','C'),'✗ C : le tour seulement',750,662,40,ROUGE);   /* même taille, aucune rétrécie ; plus bas : loin du carton 4 + 2 = 6 */
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('1 quart de tour =',[mq('Un'),mq('quart'),mq('de'),mq('tour'),mq("c'est")]),phraseE(`1${NBSP}angle droit.`,[mq('un',2),mq('droit')]),
    phraseE("Combien d'angles",[mq('Combien'),mq("d'angles")]),phraseE('droits dans',[mq('droits'),mq('dans')]),phraseE(`1${NBSP}tour et demi${NBSP}?`,[mq('un',3),mq('et'),mq('demi')])];
  const rep=[phraseE('4 + 2 = 6',[mr('quatre',2),mr('plus'),mr('deux',2),mr('six'),mr('six')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Un tour et demi&nbsp;:<br>combien d'angles droits${NBSP}?`,ardoiseMini([["1 tour","#74c0fc"],["+ 1 demi-tour","#ffc078"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le snowboard",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["6","3","4"]),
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
