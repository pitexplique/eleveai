/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — SHORT 22 : « Le water-polo » (micro table_7), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-7-short.json.
   1 équipe de water-polo = 7 joueurs dans le bassin. Huit équipes : A 49, B 15, C 56 → C (8 × 5 = 40, 8 × 2 = 16, 40 + 16 = 56). Commentaire : 28 joueurs.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Ta22).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoTa22(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Le bandeau du haut du short, OPAQUE, et sa ligne de calcul */
function bandeauTa22(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Une TÊTE de joueur coiffée, vue de face : (x, y) le centre, r ; type 'bonnet' (water-polo, oreillettes) ou 'casquette' ; alpha = transparence */
function teteTa22(c,x,y,r,coul,peau,{type='bonnet',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); const k=Math.min(1.08,z)*r/20; c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke(); c.fillStyle=coul;
  if(type==='bonnet'){ c.beginPath(); c.arc(0,-1,20,Math.PI*.98,Math.PI*.02); c.quadraticCurveTo(0,-12,-20,-1); c.closePath(); c.fill(); c.stroke(); for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(sg*18.5,3,4.6,6.6,0,0,7); c.fill(); c.stroke(); } }
  else { c.beginPath(); c.arc(0,-4,19,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-4.5,21,4.5,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,4,2.2,0,7); c.arc(6.5,4,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,8,5.5,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un BONNET de water-polo, ses oreillettes et ses cordons : (x, y) le centre, w */
function bonnetTa22(c,x,y,w,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.08,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-36,22); c.quadraticCurveTo(-24,50,0,52); c.quadraticCurveTo(24,50,36,22); c.stroke(); c.fillStyle=coul; c.beginPath(); c.moveTo(-42,20); c.bezierCurveTo(-48,-56,48,-56,42,20); c.quadraticCurveTo(0,2,-42,20); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-34); c.lineTo(0,8); c.stroke(); for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.ellipse(sg*38,19,11,15,0,0,7); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.ellipse(sg*38,19,5,7,0,0,7); c.fill(); } c.restore(); }
/* L'eau du bassin et ses vagues, à partir de y0 */
function eauTa22(c,y0,T,coul='#4dabf7'){ c.fillStyle=coul; c.beginPath(); c.moveTo(-50,y0); for(let x=-50;x<=1110;x+=20) c.lineTo(x,y0+Math.sin(x*.03+T*1.6)*5); c.lineTo(1110,830); c.lineTo(-50,830); c.closePath(); c.fill(); c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; for(let i=0;i<14;i++){ const x=(i*233)%1040+10, y=y0+35+(i*97)%Math.max(40,690-y0); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-9,x+36,y); c.quadraticCurveTo(x+54,y+9,x+72,y); c.stroke(); } }
/* Un BUT flottant : (x, yBas), w */
function butTa22(c,x,yBas,w){ const h=w*.5; c.save(); c.strokeStyle='#dee2e6'; c.lineWidth=2.5; for(let i=0;i<=8;i++){ c.beginPath(); c.moveTo(x-w/2+i*w/8,yBas-h); c.lineTo(x-w/2+i*w/8,yBas); c.stroke(); } for(let i=0;i<=4;i++){ c.beginPath(); c.moveTo(x-w/2,yBas-h+i*h/4); c.lineTo(x+w/2,yBas-h+i*h/4); c.stroke(); } c.strokeStyle='#e03131'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w/2,yBas); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w*.56,yBas-9,w*1.12,20,10); c.fill(); c.stroke(); c.restore(); }
/* Le BALLON jaune */
function ballonTa22(c,x,y,r){ c.save(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=r*.09; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-r,y); c.quadraticCurveTo(x,y-r*.5,x+r,y); c.moveTo(x,y-r); c.quadraticCurveTo(x+r*.5,y,x,y+r); c.stroke(); c.restore(); }
/* Une ÉQUIPE de 7 têtes, 5 (3 et 2) puis 2 : (x, y) le centre, p = l'écart */
function equipeTa22(c,T,x,y,p,coul,P,k,t5,t2){ for(let i=0;i<7;i++){ const t=i<5?t5+i*.04:t2+(i-5)*.06; if(T<t) continue; teteTa22(c,x+(i<3?i-1:i<5?i-3.5:i-5.5)*p,y+(i<3?-1.12:i<5?-.26:.84)*p,p*.385,coul,P[(i*2+k)%5],{z:zoom(T,t,.25)}); } }

FILMS['table-7']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.57, '01-question':15.795, '01b-reponse':12.095, '02-commentaire':6.485, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-7'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const COUL=['#e03131','#1971c2','#2b8a3e','#f5c211','#ae3ec9','#e8590c','#0c8599','#e64980'], PEAUX=['#e0ac69','#8d5524','#f1c27d','#c68642','#a9714b'];
  const finTitre=m0('Je')-.08, tWP=m0('water-polo'), tEq=m0('équipe'), t70=m0('sept');
  const t8=mq('Huit'), tSeQ=mq('sept'), tComb=mq('Combien');
  const tH=mr('Huit'), tFo=mr('fois'), tCi=mr('cinq'), t40=mr('quarante'), tPl=mr('plus'), tH2=mr('huit',2), tFo2=mr('fois',2), tDe=mr('deux'), t16=mr('seize'), t56=mr('cinquante-six'), LA=lettreT('01b-reponse','A'), tOub=mr('oublie'), tEqR=mr('équipe'), LB=lettreT('01b-reponse','B'), tAdd=mr('additionne'), tSeR=mr('sept');
  const t28=mc('vingt-huit'), tComC=mc('combien');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo dans l'eau, ses 6 coéquipiers */
      c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#a5d8ff'; for(let x=-40;x<1100;x+=70) c.fillRect(x,150,4,150); c.fillRect(-50,222,1160,4);
      eauTa22(c,300,T); butTa22(c,170,335,230); butTa22(c,886,335,230); margoTa22(c,255,735+Math.sin(T*2)*5,1.7,{coiffe:'oreillettes',teinte:'#1971c2'});
      for(let i=0;i<6;i++){ const t=tEq+i*.12; if(T>=t) teteTa22(c,[545,725,905,545,725,905][i],(i<3?430:560)+Math.sin(T*2+i)*5,50,'#1971c2',PEAUX[i%5],{z:zoom(T,t,.25)}); }
      c.save(); c.beginPath(); c.rect(-50,600,1160,300); c.clip(); eauTa22(c,622,T,'#339af0'); c.restore(); ballonTa22(c,398,478+Math.sin(T*3)*6,44);
      if(T<tEq) et(c,T,tWP,'le water-polo',528,75,70,ROSE,1); et(c,T,tEq,T>=t70?'1 équipe = 7 joueurs':'1 équipe',528,75,70,ROSE,1); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,80,62,ORANGE); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(60,160,936,290,40); c.fill(); for(let i=0;i<7;i++){ const t=com+.4+i*.08; if(T>=t) teteTa22(c,i<4?168+i*240:288+(i-4)*240,i<4?240:370,48,'#1971c2',PEAUX[i%5],{z:zoom(T,t,.25)}); }
      ligneTA(c,T,528,585,[['28 joueurs',t28],['=',t28],['?',tComC,J],['équipes',tComC]],96,{maxW:960}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,88,[['8 × 5',q],['=',q],['40',q]],92); ligneTA(c,T,528,192,[['8 × 2',q],['=',q],['16',q]],92); ligneTA(c,T,528,306,[['40',q],['+',q,J],['16',q],['=',q],['56',q,OK]],112);
      piegeTA(c,T,'A',130,465,['7 × 7 = 49','une équipe oubliée'],LA,tOub,tEqR+.3,{taille:60,r:44,maxW:800}); piegeTA(c,T,'B',130,625,['8 + 7 = 15'],LB,tAdd,tSeR,{taille:68,r:44,maxW:800}); }
    else { /* 8 bonnets, un par équipe ; à la réponse, 5 joueurs puis 2 */
      eauTa22(c,-60,T); const enR=T>=tH-.1;
      for(let i=0;i<8;i++){ const x=138+(i%4)*260, y=305+Math.floor(i/4)*270, t=t8+i*.08, tj=tH+i*.1; if(T<tj){ if(T>=t) bonnetTa22(c,x,y,190,COUL[i],zoom(T,t,.25)); } else equipeTa22(c,T,x,y-8+Math.floor(i/4)*12,80,COUL[i],PEAUX,i,tj,tH2+i*.1); }
      if(!enR) bandeauTa22(c,T,[['8',t8],['×',tSeQ,J],['7',tSeQ],['=',tComb],['?',tComb,J]],92);
      else if(T<tPl-.1) bandeauTa22(c,T,[['8',tH-.1],['×',tFo,J],['5',tCi],['=',t40],['40',t40]],92);
      else if(T<t56-.35) bandeauTa22(c,T,[['8',tPl-.1],['×',tFo2,J],['2',tDe],['=',t16],['16',t16]],92);
      else bandeauTa22(c,T,[['40',t56-.35],['+',t56-.3,J],['16',t56-.25],['=',t56],['56',t56,OK]],92); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Combien',tComb),ph(`de joueurs${NBSP}?`,mq('de'),mq('joueurs',2))],pause:pauseQ,
    choix:[['49','quarante-neuf'],['15','quinze'],['56','cinquante-six']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`56${NBSP}joueurs`,t56)],suite:[] };
  poserMiniature(outils,q-.3,'8 équipes<br>de water-polo',ardoiseMini([['1 équipe :','#ffd43b'],['7 joueurs'],['8 × 7 = ?']],560,310));
  return { clips,FIN,titre:"Le water-polo",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
