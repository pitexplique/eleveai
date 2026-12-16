/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 18 : « Les tricératops » (micro table_3), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-3-short.json.
   Un tricératops a 3 cornes. Neuf tricératops : A 27, B 12, C 18 → A (2 × 9 = 18, 18 + 9 = 27). Commentaire : 15 cornes derrière un rocher.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta18).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa18(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(guidon) c.lineTo(66,-104); else c.lineTo(-38,-90); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(maillot){ c.fillStyle=maillot; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-138,68,72,16); c.fill(); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-211,66,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12,-213); c.quadraticCurveTo(-6,-256,22,-250); c.quadraticCurveTo(50,-256,56,-213); c.closePath(); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-4,24,52]){ c.beginPath(); c.moveTo(k,-240); c.lineTo(k,-220); c.stroke(); } }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauTa18(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une CORNE ivoire de (x0, y0) à la pointe (x1, y1), large de l à la base ; lueur */
function corneTa18(c,x0,y0,x1,y1,l,lueur=0){ const dx=x1-x0, dy=y1-y0, d=Math.hypot(dx,dy), nx=-dy/d*l/2, ny=dx/d*l/2; c.lineJoin='round';
  c.beginPath(); c.moveTo(x0-nx,y0-ny); c.quadraticCurveTo(x0+dx*.55-nx*.9,y0+dy*.45-ny*.9,x1,y1); c.quadraticCurveTo(x0+dx*.5+nx*1.1,y0+dy*.4+ny*1.1,x0+nx,y0+ny); c.closePath();
  if(lueur>0){ c.strokeStyle='#ffd43b'; c.lineWidth=l*.75; c.stroke(); } c.fillStyle='#fff9db'; c.strokeStyle='#343a40'; c.lineWidth=l*.13; c.fill(); c.stroke(); }
/* Un TRICÉRATOPS de profil, tourné vers la droite : (x, yBas), w ; 2 grandes cornes au front, 1 petite sur le nez ; lueur = ses cornes éclairées */
function triceTa18(c,x,yBas,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
  const D='rgba(0,0,0,.45)'; const ombre=(f)=>{ f(); c.fillStyle='rgba(0,0,0,.28)'; c.fill(); };
  for(const lx of [-26,4]){ c.fillStyle=coul; c.strokeStyle=D; c.lineWidth=1.2; const f=()=>{ c.beginPath(); c.roundRect(lx,-18,9,17,3); }; f(); c.fill(); ombre(f); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle=D; c.lineWidth=1.2; c.beginPath(); c.moveTo(-28,-36); c.quadraticCurveTo(-44,-30,-50,-12); c.quadraticCurveTo(-38,-18,-26,-17); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(-10,-27,26,16,0,0,7); c.fill(); c.stroke();
  for(const lx of [-34,-4]){ c.beginPath(); c.roundRect(lx,-20,11,20,3.5); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; for(const o of [2.5,5.5,8.5]){ c.beginPath(); c.arc(lx+o,-1.6,1.3,0,7); c.fill(); } c.fillStyle=coul; }
  c.beginPath(); c.ellipse(14,-37,11,18,-.18,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.4)'; for(const a of [-2.6,-2.1,-1.6,-3.1]){ c.beginPath(); c.arc(14+Math.cos(a)*8.5,-37+Math.sin(a)*14,1.7,0,7); c.fill(); }
  corneTa18(c,31,-39,47,-60,5.4,lueur);
  c.fillStyle=coul; c.strokeStyle=D; c.lineWidth=1.2; c.beginPath(); c.moveTo(16,-42); c.quadraticCurveTo(30,-46,40,-36); c.quadraticCurveTo(50,-31,48,-22); c.quadraticCurveTo(38,-17,24,-19); c.quadraticCurveTo(12,-24,16,-42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#ffe8a3'; c.beginPath(); c.moveTo(44,-32); c.quadraticCurveTo(52,-28,48,-20); c.lineTo(42,-21); c.closePath(); c.fill(); c.stroke();
  corneTa18(c,22,-41,32,-65,6,lueur); corneTa18(c,42,-34,50,-45,4.4,lueur);
  c.fillStyle='#fff'; c.beginPath(); c.arc(31,-33,3.2,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-33,1.8,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=1; c.beginPath(); c.arc(38,-27,5,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); }
/* Une FOUGÈRE géante : (x, yBas), h */
function fougereTa18(c,x,yBas,h,coul='#2b8a3e'){ c.save(); c.translate(x,yBas); c.strokeStyle=coul; c.lineCap='round'; for(const a of [-1,-.5,0,.5,1]){ const ex=a*h*.62, ey=-h*(1-Math.abs(a)*.35); c.lineWidth=h*.025; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(ex*.25,ey*.85,ex,ey); c.stroke(); c.lineWidth=h*.018;
    for(let u=.3;u<1;u+=.12){ const px=2*(1-u)*u*ex*.25+u*u*ex, py=2*(1-u)*u*ey*.85+u*u*ey, l=h*.15*(1.15-u); c.beginPath(); c.moveTo(px-l,py-l*.35); c.lineTo(px,py); c.lineTo(px+l,py-l*.35); c.stroke(); } } c.restore(); }
/* La plaine : ciel doux, collines, herbe */
function plaineTa18(c,yH){ c.fillStyle='#ffe8cc'; c.fillRect(-50,-50,1160,830); c.fillStyle='#b2d8a0'; c.beginPath(); c.ellipse(250,yH+40,460,130,0,0,7); c.ellipse(850,yH+50,480,110,0,0,7); c.fill(); c.fillStyle='#8fcf7a'; c.fillRect(-50,yH,1160,800); }
/* Le ROCHER et les 15 cornes qui dépassent, à intervalles réguliers */
function rocherTa18(c,x,yBas,w,n){ for(let i=0;i<n;i++){ const u=(i+.5)/n*2-1, px=x+u*w*.46, py=yBas-w*.2*Math.sqrt(1-u*u*.75)+6; corneTa18(c,px,py+14,px+14,py-92,31); }
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(x-w*.52,yBas); c.quadraticCurveTo(x-w*.52,yBas-w*.12,x-w*.4,yBas-w*.14); c.quadraticCurveTo(x-w*.2,yBas-w*.22,x,yBas-w*.2); c.quadraticCurveTo(x+w*.22,yBas-w*.22,x+w*.4,yBas-w*.14); c.quadraticCurveTo(x+w*.52,yBas-w*.12,x+w*.52,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(x-w*.2,yBas-w*.13,w*.15,w*.03,-.1,0,7); c.fill(); }

FILMS['table-3']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.215, '01-question':15.43, '01b-reponse':10.71, '02-commentaire':8.745, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-3'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const COUL=['#69a7c9','#c98f5a','#8fae5d','#b08bc9','#d98880','#5fb3a3','#c9a64b','#7f9cd9','#b5838d'];
  const finTitre=m0("J'ai")-.08, tTri=m0('tricératops'), tTrois0=m0('trois');
  const t9=mq('Neuf'), tTr=mq('trois'), tComb=mq('Combien');
  const tLe=mr('Le'), tN1=mr('neuf'), t18=mr('dix-huit'), tPl=mr('plus'), tN2=mr('neuf',2), t27=mr('vingt-sept'), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tTrR=mr('trois'), LC=lettreT('01b-reponse','C'), tArr=mr("s'arrête"), tDb2=mr('double',2);
  const tQuinze=mc('quinze'), tComC=mc('Combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo et un tricératops paisible */
      plaineTa18(c,470); fougereTa18(c,40,560,330); fougereTa18(c,1010,500,330,'#37b24d'); triceTa18(c,625,650,560,'#69a7c9',{lueur:T>=tTrois0?1:0}); margoTa18(c,190,690,1.45,{coiffe:'chapeau'});
      et(c,T,tTri,T>=tTrois0?`tricératops${NBSP}: 3 cornes`:'tricératops',528,80,68,ROSE,1); }
    else if(T>=com){ /* à toi : 15 cornes derrière un rocher */
      plaineTa18(c,390); fougereTa18(c,70,440,260); fougereTa18(c,995,440,260,'#37b24d'); et(c,T,com+.2,`À toi${NBSP}!`,528,75,62,ORANGE); rocherTa18(c,528,470,820,15);
      if(T>=tQuinze){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(40,520,976,150,40); c.fill(); } ligneTA(c,T,528,597,[['15 cornes',tQuinze],['=',tQuinze],['?',tComC,J],['tricératops',tComC]],88,{maxW:900}); }
    else if(T>=LB-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,110,[['2',q],['×',q,J],['9',q],['=',q],['18',q]],112); ligneTA(c,T,528,255,[['18',q],['+',q,J],['9',q],['=',q],['27',q,OK]],124);
      piegeTA(c,T,'B',130,430,['9 + 3 = 12'],LB,tAdd,tTrR,{taille:72,r:44,maxW:800}); piegeTA(c,T,'C',130,590,['18, c\'est seulement','le double'],LC,tArr,tDb2,{taille:62,r:44,maxW:800}); }
    else { /* le troupeau : 9 tricératops */
      c.fillStyle='#b7dfa6'; c.fillRect(-50,-50,1160,830); for(let i=0;i<26;i++){ c.strokeStyle='#7cb868'; c.lineWidth=5; const r=k=>{ const v=Math.sin(i*12.9898+k*78.233)*43758.5453; return v-Math.floor(v); }, x=20+r(1)*1010, y=165+r(2)*530; c.beginPath(); c.moveTo(x-8,y-14); c.lineTo(x,y); c.lineTo(x+8,y-14); c.stroke(); }
      for(let i=0;i<9;i++){ const t=q+.25+i*.08, tl=tLe+i*.16; if(T>=t) triceTa18(c,180+(i%3)*345,340+Math.floor(i/3)*184,262,COUL[i],{z:zoom(T,t,.25),lueur:T>=tl?1:0}); }
      if(T<tLe-.1) bandeauTa18(c,T,[['9',t9],['×',tTr,J],['3',tTr],['=',tComb],['?',tComb,J]],92);
      else if(T<tPl-.1) bandeauTa18(c,T,[['2',tLe],['×',tLe,J],['9',tN1],['=',t18],['18',t18]],92);
      else bandeauTa18(c,T,[['18',tPl-.1],['+',tPl,J],['9',tN2],['=',t27],['27',t27,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph('Combien',tComb),ph(`de cornes${NBSP}?`,mq('de'),mq('cornes',2))],pause:pauseQ,
    choix:[['27','vingt-sept'],['12','douze'],['18','dix-huit']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`27${NBSP}cornes`,t27)],suite:[] };
  poserMiniature(outils,q-.3,'9 tricératops,<br>? cornes',ardoiseMini([['1 tricératops :','#ffd43b'],['3 cornes'],['9 × 3 = ?']],560,310));
  return { clips,FIN,titre:"Les tricératops",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
