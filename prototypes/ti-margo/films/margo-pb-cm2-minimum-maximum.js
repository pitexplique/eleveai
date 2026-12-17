/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 55 : « Le karting », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-minimum-maximum-short.json.
   1 tour : 4 €, carnet de 5 tours : 17 €. 7 tours : A 28 €, B 34 €, C 25 € → C (17 + 8). À toi : 9 tours (17 + 16 = 33 ou 2 carnets 34 : 33 €).
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB55).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB55(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB55(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoPB55(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
  if(coiffe==='casque'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-28,-206); c.quadraticCurveTo(-22,-254,24,-254); c.quadraticCurveTo(70,-252,76,-206); c.closePath(); c.fill(); c.stroke();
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
/* Un PNEU couché de la bordure, (x, y) = le centre */
function pneuPB55(c,x,y,r,coul='#212529'){ c.fillStyle=coul; c.strokeStyle='#0b0d0f'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle=coul==='#212529'?'#868e96':'#495057'; c.beginPath(); c.arc(x,y,r*.45,0,7); c.fill(); }
/* La PISTE : herbe, bitume, bordure de pneus */
function pistePB55(c,yP=430,lignes=1){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,yP-80); c.fillStyle='#8fd16f'; c.fillRect(0,yP-110,1056,120); c.fillStyle='#6c757d'; c.fillRect(0,yP,1056,720-yP); for(let k=0;k<18;k++) pneuPB55(c,30+k*60,yP-8,29,['#e03131','#f8f9fa','#212529'][k%3]); if(lignes){ c.fillStyle='#f8f9fa'; for(let k=0;k<6;k++) c.fillRect(20+k*190,690,110,12); } }
/* Ti Margo dans son KART, (x, yBas) = le milieu du bas, ≈ 400 × 330 à s = 1 ; v = le vent de la vitesse */
function kartPB55(c,x,yBas,s=1,{T=0,v=0}={}){ c.save(); c.translate(x,yBas+Math.sin(T*14)*1.5*v); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(v){ c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=7; for(let k=0;k<3;k++){ const d=(T*260+k*50)%60; c.beginPath(); c.moveTo(-235-d,-50-k*46); c.lineTo(-300-d,-50-k*46); c.stroke(); } }
  c.fillStyle='#343a40'; c.strokeStyle='#1b1e21'; c.lineWidth=5; c.beginPath(); c.moveTo(-120,-50); c.lineTo(-128,-165); c.quadraticCurveTo(-96,-178,-84,-160); c.lineTo(-62,-50); c.closePath(); c.fill(); c.stroke(); margoPB55(c,-18,-42,1.12,{coiffe:'casque',teinte:'#ffd43b',maillot:'#1864ab',guidon:true});
  c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.moveTo(96,-62); c.lineTo(66,-148); c.stroke(); c.lineWidth=12; c.beginPath(); c.moveTo(50,-178); c.lineTo(80,-122); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#7f1616'; c.lineWidth=5; c.beginPath(); c.moveTo(-150,-28); c.lineTo(-140,-82); c.lineTo(30,-76); c.lineTo(80,-96); c.quadraticCurveTo(190,-88,206,-28); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-40,-54,23,0,7); c.fill(); ecrire(c,'7',-40,-52,34,'#212529');
  for(const px of [-118,128]){ c.fillStyle='#212529'; c.strokeStyle='#000'; c.lineWidth=4; c.beginPath(); c.arc(px,-34,36,0,7); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(px,-34,17,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; for(let k=0;k<3;k++){ const a=T*(v?9:0)+k*2.094; c.beginPath(); c.moveTo(px,-34); c.lineTo(px+15*Math.cos(a),-34+15*Math.sin(a)); c.stroke(); } } c.restore(); }
/* Le PANNEAU des prix, (x, y) = le centre ; a et b : les deux lignes paraissent */
function prixPB55(c,x,y,w,a,b,poteaux=0){ const h=230; if(poteaux){ c.fillStyle='#868e96'; for(const k of [-.34,.34]) c.fillRect(x+k*w-9,y+h/2,18,poteaux); } c.fillStyle='#17303f'; c.strokeStyle='#ffd43b'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,18); c.fill(); c.stroke(); if(a) ecrire(c,'1 tour : 4 €',x,y-50,62,'#fff'); if(b) ecrire(c,'5 tours : 17 €',x,y+54,62,'#ffd43b'); }
/* Un TICKET de tour, (x, y) = le centre */
function ticketPB55(c,x,y,w,h,txt,coul){ c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=4; c.lineJoin='round'; const g=x-w/2, d=x+w/2, r=h*.11; c.beginPath(); c.moveTo(g,y-h/2); c.lineTo(d,y-h/2); c.lineTo(d,y-r); c.arc(d,y,r,-Math.PI/2,Math.PI/2,true); c.lineTo(d,y+h/2); c.lineTo(g,y+h/2); c.lineTo(g,y+r); c.arc(g,y,r,Math.PI/2,-Math.PI/2,true); c.closePath(); c.fill(); c.stroke(); ecrire(c,txt,x,y+3,h*.35,'#17303f'); }

FILMS['minimum-maximum']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.36,'01-question':15.885,'01b-reponse':11.275,'02-commentaire':8.375,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['minimum-maximum'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('karting')-.2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB55(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB55(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ pistePB55(c); prixPB55(c,755,170,500,T>=m0('quatre'),T>=m0('dix-sept'),150); kartPB55(c,330,665,1.3,{T,v:1}); et(m0('karting'),'karting',215,80,62,VERT); et(m0('carnet'),'un carnet de 5 tours',828,570,46,ORANGE,{maxW:410}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,62,58,ORANGE); prixPB55(c,XG,245,560,1,1); et(mc('neuf'),`pour 9 tours${NBSP}?`,XG,450,80,BLEU,{lueur:1}); et(mc('minimum'),'prix minimum',XG,580,56,ROSE); et(mc('Attention'),'compare bien !',XG,672,44,GRIS); tab.maj(); return; }
    if(!enR){ pistePB55(c,300,0); prixPB55(c,300,135,500,1,1); kartPB55(c,815,425,1.02,{T}); for(let k=0;k<7;k++) if(T>=mq('sept')+k*.06) ticketPB55(c,120+k*136,525,122,84,'1 tour','#fff3bf'); et(mq('sept'),'7 tours',300,395,62,BLEU); et(mq('Combien'),`prix minimum${NBSP}?`,XG,650,60,ROSE,{lueur:1}); tab.maj(); return; }
    const t17=mr('dix-sept'), t8=mr('huit'), t25=mr('vingt-cinq'), LA=lettre('01b-reponse','A'), LB=lettre('01b-reponse','B'); if(T>=mr('carnet')){ c.fillStyle='#ffe066'; c.strokeStyle='#a86a00'; c.lineWidth=5; c.beginPath(); c.roundRect(34,28,640,124,14); c.fill(); c.stroke(); for(let k=0;k<5;k++) ticketPB55(c,100+k*127,90,116,84,'1 tour','#fff3bf'); } if(T>=mr('tours')) for(let k=0;k<2;k++) ticketPB55(c,790+k*136,90,122,84,'1 tour','#fff');
    fo([[mr('carnet'),'1 carnet : '],[t17,'17 €',ORANGE]],300,235,60); fo([[mr('deux'),'2 tours : '],[t8,'8 €',ORANGE]],815,235,60,{maxW:440}); fo([[t25,'17 + 8'],[t25+.3,' = 25 €',VERT]],XG,390,92,{lueur:T>=t25&&T<LA?1:0}); et(LA-.2,'✗ A : 7 tours à 4 €',XG,540,54,ROUGE); et(LB-.2,'✗ B : 2 carnets, 34 €',XG,648,54,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Je veux faire 7 tours.',[mq('Je'),mq('veux'),mq('faire'),mq('sept'),mq('tours')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien je paie,'),qd(`au minimum${NBSP}?`));
  const rep=[phraseE('17 + 8 = 25 €',[mr('dix-sept'),mr('huit')-.4,mr('huit'),mr('vingt-cinq'),mr('vingt-cinq')+.1,mr('euros',3)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`7 tours de kart :<br>combien,<br>au minimum${NBSP}?`,ardoiseMini([["1 tour : 4 €","#ffd43b"],["5 tours : 17 €","#8ce99a"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le karting",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["28 €","34 €","25 €"]),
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
