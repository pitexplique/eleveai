/* ============================================================
   Série Ti Margo, figures planes CM1 (lot 10 de la fin du CM1) — SHORT 93 : « La dent du requin » (micro figure_triangle), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-fi-cm1-triangles-short.json.
   Une plage ; Ti Margo (chapeau de paille) ramasse une dent de requin fossile ; au loin un aileron… c'est un surfeur déguisé.
   Q : la dent en triangle, 4 cm, 4 cm, 4 cm (côté 480 px, équilatéral mesuré) → A (équilatéral ; B rectangle, C quelconque). Commentaire : 6, 6, 2 cm (70 px par cm), sans codage.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Fi93).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoFi93(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='bonnet'){ c.save(); c.translate(0,-14); c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-210); c.quadraticCurveTo(-22,-266,24,-268); c.quadraticCurveTo(70,-266,74,-210); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-34,-222,116,22,11); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-276,16,0,7); c.fill(); c.stroke(); c.restore(); }
  if(coiffe==='oreillettes'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-204); c.quadraticCurveTo(-22,-250,24,-250); c.quadraticCurveTo(70,-248,74,-204); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-24,-206); c.quadraticCurveTo(-34,-170,-14,-138); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(-22,-170,15,19,0,0,7); c.fill(); c.stroke(); c.fillStyle=teinte; c.beginPath(); c.ellipse(-22,-170,7,10,0,0,7); c.fill(); c.restore(); }
  if(coiffe==='casquette'){ c.save(); c.translate(0,-8); c.fillStyle=teinte; c.strokeStyle='#1b2a41'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-252,22,-252); c.quadraticCurveTo(60,-250,64,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(30,-214); c.quadraticCurveTo(84,-226,116,-204); c.quadraticCurveTo(84,-198,30,-204); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(22,-252,6,0,7); c.fill(); c.stroke(); c.restore(); }
  if(echarpe){ c.fillStyle=echarpe; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.roundRect(-22,-146,74,24,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-16,-132,24,62,8); c.fill(); c.stroke(); }
  if(coiffe==='foulard'){ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-204); c.quadraticCurveTo(-18,-250,24,-248); c.quadraticCurveTo(66,-248,72,-206); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-28,-208); c.quadraticCurveTo(-52,-160,-44,-112); c.lineTo(-18,-126); c.quadraticCurveTo(-24,-160,-12,-204); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#e67700'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-207); c.lineTo(72,-207); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120); if(guidon) c.lineTo(74,-100); else { c.lineTo(48,-112); c.lineTo(70,-140); } c.stroke();
  c.restore(); }
function traitsFi93(c,A,B,n,{u=1,coul='#c92a2a',L=40,lw=8,lueur=0}={}){ if(!(u>0)) return; const k=Math.min(1.15,u), dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d, nx=-uy, ny=ux, mx=(A[0]+B[0])/2, my=(A[1]+B[1])/2;
  if(lueur>0) halo_FA(c,mx,my,L*1.2+n*8,lueur); c.save(); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round';
  for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, cx=mx+ux*o, cy=my+uy*o; c.beginPath(); c.moveTo(cx-nx*L/2*k,cy-ny*L/2*k); c.lineTo(cx+nx*L/2*k,cy+ny*L/2*k); c.stroke(); } c.restore(); }
/* LA DENT DE REQUIN fossile, en triangle : P = [gauche, pointe, droite] ; émail gris-beige, racine brune en bas, fines dentelures sur les deux bords */
function dentFi93(c,P,{trait=null}={}){ const [G,S,D]=P; c.save(); c.lineJoin='round';
  c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(...G); c.lineTo(...S); c.lineTo(...D); c.closePath(); c.fill(); c.stroke();
  const h=(G[1]-S[1]); c.fillStyle='#8a6d3b'; c.beginPath(); c.moveTo(G[0],G[1]); c.lineTo(D[0],D[1]); c.lineTo(D[0]-(D[0]-S[0])*.12,D[1]-h*.12); c.quadraticCurveTo((G[0]+D[0])/2,G[1]-h*.05,G[0]+(S[0]-G[0])*.12,G[1]-h*.12); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(S[0]-4,S[1]+h*.15); c.lineTo(S[0]-(S[0]-G[0])*.45,S[1]+h*.7); c.lineTo(S[0]-(S[0]-G[0])*.25,S[1]+h*.7); c.closePath(); c.fill();
  if(trait){ c.strokeStyle=trait; c.lineWidth=8; c.beginPath(); c.moveTo(...G); c.lineTo(...S); c.lineTo(...D); c.closePath(); c.stroke(); } c.restore(); }
/* LA PLAGE : ciel, mer, sable, coquillages ; au loin l'aileron, puis le surfeur déguisé qui se relève (lv de 0 à 1) */
function plageFi93(c,T,lv){ c.fillStyle='#a5d8ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(880,110,46,0,7); c.fill();
  c.fillStyle='#1c7ed6'; c.fillRect(-50,300,1160,200); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let i=0;i<8;i++){ const x=((i*160+T*30)%1200)-80; c.beginPath(); c.moveTo(x,360+i%3*40); c.quadraticCurveTo(x+30,352+i%3*40,x+60,360+i%3*40); c.stroke(); }
  c.fillStyle='#ffe8a3'; c.beginPath(); c.moveTo(-50,470); c.quadraticCurveTo(500,430,1110,480); c.lineTo(1110,780); c.lineTo(-50,780); c.closePath(); c.fill();
  c.fillStyle='#ffa8a8'; for(const [x,y] of [[600,640],[860,600],[760,690]]){ c.beginPath(); c.arc(x,y,14,Math.PI,0); c.closePath(); c.fill(); }
  const xf=700+40*Math.sin(T*.6), yw=352; c.save();
  if(lv<=0){ c.fillStyle='#495057'; c.beginPath(); c.moveTo(xf-40,yw); c.quadraticCurveTo(xf-6,yw-40,xf+8,yw-78); c.quadraticCurveTo(xf+14,yw-30,xf+34,yw); c.closePath(); c.fill(); }
  else { const u=Math.min(1,lv), yb=yw-u*30; c.fillStyle='#fab005'; c.beginPath(); c.ellipse(xf,yw-4,96,13,0,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(xf-20,yb-110,40,92,14); c.fill(); c.fillRect(xf-18,yb-26,14,30); c.fillRect(xf+4,yb-26,14,30);
    c.fillStyle='#8d5524'; c.beginPath(); c.arc(xf,yb-128,18,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(xf-16,yb-96); c.lineTo(xf-52,yb-70); c.moveTo(xf+16,yb-96); c.lineTo(xf+52,yb-70); c.stroke();
    c.fillStyle='#495057'; c.beginPath(); c.moveTo(xf-12,yb-110); c.quadraticCurveTo(xf-34,yb-150,xf-40,yb-176); c.quadraticCurveTo(xf-8,yb-150,xf+8,yb-110); c.closePath(); c.fill(); }
  c.restore(); }
function bandFi93(c){ c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); }

FILMS['triangles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.67, '01-question':19.02, '01b-reponse':12.915, '02-commentaire':8.9, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['triangles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:58px!important;min-height:100px;}'; document.head.append(css);

  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; const z=zoom(T,t,.45), k=Math.min(1.15,z)*taille; c.save(); c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[4,1052]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-50,-50,1160,830); };
  const tReponds=mc('Réponds');
  const z3=(T,t)=>T>=t?zoom(T,t,.3):0;
  const finTitre=m0("J'ai")-.08, tDe=m0('dent'), tVi=m0('vieille'), tTr=m0('triangle');
  const qMe=mq('mesure'), q1=mq('quatre'), q2=mq('quatre',2), q3=mq('quatre',3), qQu=mq('Quel');
  const rTr=mr('Trois'), rEg=mr('égaux'), rEq=mr('équilatéral'), rIl=mr('Il'), rDr=mr('droit'), rRe=mr('rectangle'), rEt=mr('Et'), rQc=mr('quelconque'), rPa=mr('pareils');
  const c6=mc('six'), c62=mc('six',2), c2=mc('deux'), cCo=mc('Comment');
  /* la dent : équilatéral de côté 480 px (4 cm) ; ordre gauche, pointe, droite */
  const DT=[[288,630],[528,214],[768,630]];
  /* à toi : 6, 6, 2 cm à 70 px par cm ; hauteur √35 ≈ 5,92 cm = 414 px */
  const CM=[[458,600],[528,186],[598,600]];
  const cote=(c,P,i,txt,v,o={})=>coteFA(c,P[i][0],P[i][1],P[(i+1)%3][0],P[(i+1)%3][1],txt,Object.assign({dec:64,taille:56,vis:v},o));
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la plage, la dent dans la main, l'aileron… un surfeur ! */
      plageFi93(c,T,(T-tVi)/.6); margoFi93(c,230,690,1.15,{coiffe:'chapeau'});
      const k=T>=tDe?1+.25*Math.sin(Math.min(1,(T-tDe)/.5)*Math.PI):1; c.save(); c.translate(330,500); c.scale(1.7*k,1.7*k); dentFi93(c,[[-34,40],[0,-36],[34,40]]); c.restore();
      if(T<tVi) et(c,T,tDe,'une dent de requin',700,600,60,BLEU); else if(T<tTr) et(c,T,tVi,'très, très vieille',700,600,60,ORANGE); else et(c,T,tTr,`un triangle${NBSP}?`,700,600,62,VERT,1); }
    else if(T>=com){ /* à toi : 6, 6, 2 cm */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      figureFA(c,CM,{coul:'#ced4da',trait:'#f8f9fa',lw:8});
      cote(c,CM,0,`6${NBSP}cm`,z3(T,c6),{dec:92,taille:50}); cote(c,CM,1,`6${NBSP}cm`,z3(T,c62),{dec:92,taille:50}); cote(c,CM,2,`2${NBSP}cm`,z3(T,c2),{dec:46,taille:48});
      et(c,T,cCo,`le nom${NBSP}: ?`,800,200,70,ORANGE); margoFi93(c,150,700,.7); }
    else if(T>=rIl){ /* les deux pièges */
      ardoise(c); bandFi93(c); ligneTA(c,T,528,81,[['4',rTr,J],['=',rTr,J],['4',rTr,J],['=',rTr,J],['4',rTr,J]],88,{maxW:800});
      ecrire(c,'équilatéral',480,230,84,OK);
      { const Dp=[[850,300],[920,180],[990,300]]; dentFi93(c,Dp,{trait:'#f8f9fa'}); for(let i=0;i<3;i++) traitsFi93(c,Dp[i],Dp[(i+1)%3],1,{L:22,lw:5}); }
      piegeTA(c,T,'B',110,390,['aucun angle droit'],(rDr)-.5,rDr,rRe+.3,{taille:80,r:44,maxW:840});
      piegeTA(c,T,'C',110,560,['quelconque :','rien de spécial'],(rQc)-.5,rQc,rPa+.3,{taille:80,r:44,maxW:840});
      margoFi93(c,900,712,.55); }
    else if(T>=r){ /* 4 = 4 = 4 : trois côtés égaux */
      ardoise(c); dentFi93(c,DT,{trait:'#f8f9fa'}); const ec=T>=rTr&&T<rEq+.8?1:0;
      if(ec){ c.save(); c.strokeStyle='rgba(255,212,59,.85)'; c.lineWidth=26; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(...DT[0]); c.lineTo(...DT[1]); c.lineTo(...DT[2]); c.closePath(); c.stroke(); c.restore(); dentFi93(c,DT,{trait:'#f8f9fa'}); }
      for(let i=0;i<3;i++){ traitsFi93(c,DT[i],DT[(i+1)%3],1,{u:z3(T,rEg)}); cote(c,DT,i,`4${NBSP}cm`,1); }
      if(T>=rTr){ bandFi93(c); } ligneTA(c,T,528,81,[['4',rTr,J],['=',rTr+.15,J],['4',rTr+.3,J],['=',rTr+.45,J],['4',rTr+.6,J]],88,{maxW:800});
      et(c,T,rEq,'équilatéral',528,690,62,VERT,1); }
    else { /* la dent, dessinée en triangle : 4 cm, 4 cm, 4 cm */
      ardoise(c); dentFi93(c,DT,{trait:'#f8f9fa'});
      cote(c,DT,0,`4${NBSP}cm`,z3(T,q1)); cote(c,DT,1,`4${NBSP}cm`,z3(T,q2)); cote(c,DT,2,`4${NBSP}cm`,z3(T,q3));
      if(T>=qQu){ bandFi93(c); ecrire(c,`le nom le plus précis${NBSP}: ?`,528,81,64,ORANGE); }
      margoFi93(c,110,712,.55,{coiffe:'chapeau'}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lettreT('01b-reponse','A')-r,
    phrase:[ph(`Quel est ce triangle${NBSP}?`,qQu,Math.max(qQu+.15,mq('est')),mq('ce'),mq('triangle'))],pause:pauseQ,
    choix:[['Équilatéral','équilatéral'],['Rectangle','rectangle'],['Quelconque','quelconque']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','A'),'A !']],reponse:[ph(`trois côtés égaux${NBSP}: équilatéral`,rTr,mr('côtés'),rEg,rEq)],suite:[] };
  poserMiniature(outils,q+7,'La dent<br>du requin',ardoiseMini([['4 cm, 4 cm, 4 cm','#ffd43b'],['quel triangle ?']],560,310));
  return { clips,FIN,titre:"La dent du requin",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
