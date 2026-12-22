/* ============================================================
   Série Ti Margo, périmètre, données, solides CM1 (lot 8 de la fin du CM1) — SHORT 73 : « Le hamster » (micro probabilite_issues), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-sd-cm1-issues-short.json.
   Quatre tunnels (rouge, bleu, vert, jaune) : quelle liste donne toutes les issues ? → C (rouge, bleu, vert et jaune). Commentaire : dé à 6 faces, nombre pair ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe Sd73).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoSd73(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauSd73(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Le HAMSTER roux aux joues pleines, de profil : (x, yBas), w (largeur ≈ 1,4 w, hauteur ≈ w) ; sens = 1 regarde à droite ; nez = frémissement */
function hamsterSd73(c,x,yBas,w,{sens=1,z=1,nez=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*w/100; c.scale(sens*k,k); c.lineJoin='round'; const S='#8a3c0c';
  c.fillStyle='#f4a3a8'; for(const px of [-38,-14,22,44]){ c.beginPath(); c.ellipse(px,-4,9,5,0,0,7); c.fill(); }
  c.fillStyle='#f4a3a8'; c.beginPath(); c.ellipse(-60,-30,7,5,.4,0,7); c.fill();
  c.fillStyle='#e8590c'; c.strokeStyle=S; c.lineWidth=2.5; c.beginPath(); c.ellipse(-4,-42,58,40,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(8,-22,38,18,0,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(40,-58,34,30,.1,0,7); c.fill(); c.stroke();
  for(const [ex,ey,r] of [[22,-84,13],[46,-89,12]]){ c.fillStyle='#e8590c'; c.beginPath(); c.arc(ex,ey,r,0,7); c.fill(); c.stroke(); c.fillStyle='#f4a3a8'; c.beginPath(); c.arc(ex,ey,r*.55,0,7); c.fill(); }
  c.fillStyle='#ffd8a8'; c.strokeStyle=S; c.beginPath(); c.ellipse(52,-38,25,20,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(58,-34,14,11,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(54,-64,6,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(56,-66,2,0,7); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.arc(75,-54+nez,4.5,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=1.3; for(const d of [-4,0,4]){ c.beginPath(); c.moveTo(72,-52); c.lineTo(96,-55+d*1.8); c.stroke(); }
  c.fillStyle='#f1c40f'; for(const [gx,gy] of [[62,-16],[72,-12]]){ c.beginPath(); c.ellipse(gx,gy,5,3,.5,0,7); c.fill(); }
  c.restore(); }
/* L'ENTRÉE d'un TUNNEL (tube vu de face) : (x, yBas), w, coul ; lueur = elle s'allume */
function tunnelSd73(c,x,yBas,w,coul,{lueur=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z); c.scale(k,k); const r=w/2;
  if(lueur){ c.shadowColor='#ffe066'; c.shadowBlur=34*lueur; }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-r,r,r,0,0,7); c.fill(); c.stroke(); c.shadowBlur=0;
  c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-r*.42,-r*1.45,r*.28,r*.14,-.6,0,7); c.fill();
  c.fillStyle='#1b1f24'; c.beginPath(); c.ellipse(0,-r*.92,r*.62,r*.64,0,0,7); c.fill(); c.restore(); }
/* La CAGE : mur, barreaux du fond, litière ; la MAISON de bois où mènent les tunnels */
function cageSd73(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-50,-50,1160,820); c.fillStyle='#a5d8ff'; for(let a=-40;a<1120;a+=160) c.fillRect(a,-50,80,820);
  c.strokeStyle='#adb5bd'; c.lineWidth=7; c.strokeRect(250,40,800,660); c.lineWidth=4; for(let a=280;a<1050;a+=34){ c.beginPath(); c.moveTo(a,40); c.lineTo(a,560); c.stroke(); }
  c.fillStyle='#ffe8a3'; c.fillRect(250,560,800,150); c.fillStyle='#e9c46a'; for(let i=0;i<40;i++){ c.beginPath(); c.ellipse(270+(i*97)%770,578+(i*37)%120,10,4,(i%5)*.6,0,7); c.fill(); }
  c.fillStyle='#c0792f'; c.strokeStyle='#6f4518'; c.lineWidth=4; c.beginPath(); c.roundRect(330,240,640,330,10); c.fill(); c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.moveTo(300,250); c.lineTo(650,135); c.lineTo(1000,250); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let y=280;y<560;y+=36){ c.beginPath(); c.moveTo(334,y); c.lineTo(966,y); c.stroke(); } }

FILMS['issues']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.915, '01-question':16.505, '01b-reponse':12.335, '02-commentaire':7.23, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['issues'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  { const st=document.createElement('style'); st.textContent='#carte .choix{font-size:48px!important;min-height:84px!important;}'; document.head.append(st); } /* trois listes de couleurs : la carte garde sa barre */
  const finTitre=m0('Mon')-.08, tHa=m0('hamster'), t4=m0('quatre'), tTu=m0('tunnels'), tLe=m0('Lequel');
  const qQu=mq('Quelle'), qTo=mq('toutes');
  const rR=mr('Rouge'), rB=mr('bleu'), rV=mr('vert'), rJ=mr('jaune'), r4=mr('quatre'), r4b=mr('quatre',2), rIs=mr('issues'), LA=lettreT('01b-reponse','A'), rOu=mr('oublie'), rJ2=mr('jaune',2), LB=lettreT('01b-reponse','B'), rIn=mr('invente'), rPa=mr('pas');
  const c6=mc('six'), cFa=mc('faces'), cQu=mc('quelles'), cNo=mc('nombre'), cPa=mc('pair');
  const TUN=[['#e03131','rouge','#ff8787'],['#1c7ed6','bleu','#74c0fc'],['#2f9e44','vert','#8ce99a'],['#fcc419','jaune','#ffe066']];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : la cage, la maison, quatre tunnels, le hamster */
      cageSd73(c,T); TUN.forEach(([col],i)=>tunnelSd73(c,420+i*155,552,124,col));
      hamsterSd73(c,650,712,140,{sens:-1,nez:2*Math.sin(T*18)});
      margoSd73(c,130,700,.95,{coiffe:'chapeau'});
      if(T<tLe) et(c,T,tHa,'mon hamster',400,80,60,ORANGE); else et(c,T,tLe,`lequel${NBSP}?`,400,80,64,ROSE);
      et(c,T,t4,'4 tunnels',850,80,60,BLEU); }
    else if(T>=com){ /* à toi : un dé à 6 faces, les nombres pairs */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      ligneTA(c,T,528,180,[['un dé à',c6],['6',c6],['faces',cFa]],80,{maxW:940});
      if(T>=c6){ const h=75, dx=54, dy=-45, x=500, y=400; c.save(); c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=3;
        const poly=(P,coul)=>{ c.fillStyle=coul; c.beginPath(); P.forEach(([px,py],i)=>i?c.lineTo(x+px,y+py):c.moveTo(x+px,y+py)); c.closePath(); c.fill(); c.stroke(); };
        poly([[-h,-h],[h,-h],[h+dx,-h+dy],[-h+dx,-h+dy]],'#e9ecef'); poly([[h,-h],[h+dx,-h+dy],[h+dx,h+dy],[h,h]],'#ced4da'); poly([[-h,-h],[h,-h],[h,h],[-h,h]],'#f8f9fa');
        const PT={1:[[0,0]],3:[[-1,-1],[0,0],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]]};
        const face=(n,ox,oy,a1,b1,a2,b2)=>{ c.fillStyle='#212529'; for(const [u,v] of PT[n]){ c.beginPath(); for(let j=0;j<16;j++){ const t=j*Math.PI/8, pu=u*.55+.16*Math.cos(t), pv=v*.55+.16*Math.sin(t); const X=x+ox+pu*a1+pv*a2, Y=y+oy+pu*b1+pv*b2; j?c.lineTo(X,Y):c.moveTo(X,Y); } c.closePath(); c.fill(); } };
        face(5,0,0,h,0,0,h); face(1,dx/2,-h+dy/2,h,0,dx/2,dy/2); face(3,h+dx/2,dy/2,dx/2,dy/2,0,h); c.restore(); }
      ligneTA(c,T,528,580,[['quelles issues',cQu]],76,{maxW:940}); ligneTA(c,T,528,668,[['pour un nombre',cNo],[`pair${NBSP}?`,cPa,J]],76,{maxW:940}); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); bandeauSd73(c,T,[['4',q,OK],['issues',q,OK]],92);
      TUN.forEach(([col,s,ct],i)=>{ tunnelSd73(c,258+i*180,330,130,col); ecrire(c,s,258+i*180,370,46,ct); });
      piegeTA(c,T,'A',120,480,['jaune oublié'],LA,rOu,rJ2+.3,{taille:88,r:44,maxW:800}); piegeTA(c,T,'B',120,620,['pas de tunnel noir'],LB,rIn,rPa+.3,{taille:84,r:44,maxW:820}); }
    else if(T>=r-.1){ /* chaque tunnel s'allume : 4 issues */
      ardoise(c); if(T<r4b) bandeauSd73(c,T,[['4',r4],['tunnels',r4+.2]],92); else bandeauSd73(c,T,[['4',r4b,OK],['issues',rIs,OK]],92);
      const TT=[rR,rB,rV,rJ]; TUN.forEach(([col,s,ct],i)=>{ const on=T>=TT[i]; tunnelSd73(c,190+i*225,430,180,col,{lueur:on?1:0}); ecrire(c,s,190+i*225,480,58,ct);
        if(on){ c.save(); c.strokeStyle=OK; c.lineWidth=10; c.lineCap='round'; c.lineJoin='round'; const z=Math.min(1,(T-TT[i])/.3); c.beginPath(); c.moveTo(165+i*225,218); c.lineTo(185+i*225,240*z+218*(1-z)); if(z>=1) c.lineTo(222+i*225,192); c.stroke(); c.restore(); } });
      hamsterSd73(c,528,690,130,{sens:1,nez:2*Math.sin(T*18)}); }
    else { /* les quatre tunnels : toutes les issues ? */
      ardoise(c); if(T<qTo) bandeauSd73(c,T,[['quelle',qQu],[`liste${NBSP}?`,qQu+.25]],88); else bandeauSd73(c,T,[['toutes',qTo],['les',qTo+.2],[`issues${NBSP}?`,qTo+.35]],88);
      TUN.forEach(([col,s,ct],i)=>{ tunnelSd73(c,190+i*225,430,180,col); ecrire(c,s,190+i*225,480,58,ct); });
      hamsterSd73(c,528,690,130,{sens:1,nez:2*Math.sin(T*18)}); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph(`Toutes les issues${NBSP}?`,qTo,mq('les'),mq('issues'))],pause:pauseQ,
    choix:[['Rouge, bleu et vert','rouge'],['Rouge, bleu, vert, jaune et noir','rouge',2],['Rouge, bleu, vert et jaune','rouge',3]].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`rouge, bleu, vert, jaune${NBSP}: 4 issues`,rR,rB,rV,rJ,r4b,rIs)],suite:[] };
  poserMiniature(outils,q-.3,'Toutes les<br>issues ?',ardoiseMini([['4 tunnels','#ffd43b'],[`quelle liste${NBSP}?`]],560,310));
  return { clips,FIN,titre:"Le hamster",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
