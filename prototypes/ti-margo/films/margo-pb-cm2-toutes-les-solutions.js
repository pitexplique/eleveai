/* ============================================================
   Série Ti Margo, problèmes CM2 (lot 6 de la fin du CM2) — SHORT 54 : « Les araignées<br>et les scarabées », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pb-cm2-toutes-les-solutions-short.json.
   Araignée : 8 pattes, scarabée : 6 pattes, 48 pattes en tout : A 1, B 3, C 2 → B (8 scarabées ; 3 araignées + 4 scarabées ; 6 araignées). À toi : 24 pattes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PB54).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePB54(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPB54(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoPB54(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une ARAIGNÉE vue de dessus : 8 pattes bien séparées, (x, y) = le centre, ≈ 150 px à s = 1 */
function araigneePB54(c,x,y,s,T=0,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(0,0,82,0,7); c.fill(); } c.strokeStyle='#5f3dc4'; c.lineWidth=8; for(const d of [-1,1]) [[-58,-62],[-74,-22],[-74,22],[-56,64]].forEach(([a,b],k)=>{ const w=3*Math.sin(T*5+k*1.7+d); c.beginPath(); c.moveTo(d*14,-10+k*7); c.lineTo(d*-a*.62,b*.45-16+w); c.lineTo(d*-a,b+w); c.stroke(); });
  c.fillStyle='#7950f2'; c.strokeStyle='#3b2494'; c.lineWidth=4; c.beginPath(); c.ellipse(0,22,27,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-18,19,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; for(const d of [-8,8]){ c.beginPath(); c.arc(d,-23,6.5,0,7); c.fill(); } c.fillStyle='#212529'; for(const d of [-8,8]){ c.beginPath(); c.arc(d,-24,3,0,7); c.fill(); } c.restore(); }
/* Un SCARABÉE vu de dessus : 6 pattes */
function scarabeePB54(c,x,y,s,T=0,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(0,0,82,0,7); c.fill(); } c.strokeStyle='#1b5e2a'; c.lineWidth=9; for(const d of [-1,1]) [[60,-42],[68,8],[58,58]].forEach(([a,b],k)=>{ const w=3*Math.sin(T*5+k*2+d); c.beginPath(); c.moveTo(d*26,-14+k*18); c.lineTo(d*a*.82,b*.7-4+w); c.lineTo(d*a,b+w); c.stroke(); });
  c.fillStyle='#37b24d'; c.strokeStyle='#1b5e2a'; c.lineWidth=4; c.beginPath(); c.ellipse(0,14,36,44,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-28); c.lineTo(0,57); c.stroke(); c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(0,-36,24,17,0,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-16,4,7,17,.2,0,7); c.fill(); c.fillStyle='#fff'; for(const d of [-11,11]){ c.beginPath(); c.arc(d,-43,6,0,7); c.fill(); } c.fillStyle='#212529'; for(const d of [-11,11]){ c.beginPath(); c.arc(d,-44,3,0,7); c.fill(); } c.restore(); }
function terrePB54(c){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,330); c.fillStyle='#6fbf5f'; c.fillRect(0,300,1056,130); c.strokeStyle='#4f9e42'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<45;k++){ c.beginPath(); c.moveTo(k*24,312); c.lineTo(k*24+(k%3-1)*7,278-(k%4)*8); c.stroke(); } c.fillStyle='#c79a63'; c.fillRect(0,390,1056,330); c.fillStyle='#a67b48'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse((k*211)%1050,420+(k*67)%290,8,4,0,0,7); c.fill(); } }

FILMS['toutes-les-solutions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.855,'01-question':16.16,'01b-reponse':13.485,'02-commentaire':5.2,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['toutes-les-solutions'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Sous')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPB54(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePB54(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ terrePB54(c); const up=entreE(T,.4,1.6); c.fillStyle='rgba(70,45,20,.55)'; c.beginPath(); c.ellipse(680,520,290,78,0,0,7); c.fill(); const ta=m0('araignée'), ts=m0('scarabée'); araigneePB54(c,570,520,.95,T,{lueur:T>=ta&&T<ts-.2?1:0}); scarabeePB54(c,820,525,.95,T,{lueur:T>=ts?1:0});
      c.save(); c.translate(1010,470); c.rotate(.135*up); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-660,0); c.quadraticCurveTo(-665,-120,-520,-150); c.quadraticCurveTo(-330,-215,-160,-165); c.quadraticCurveTo(10,-130,10,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(-400,-125,120,26,-.06,0,7); c.fill(); c.restore();
      margoPB54(c,235,695,2.2); et(ta,T>=m0('huit')?['araignée','8 pattes']:'araignée',570,652,44,'#5f3dc4'); et(ts,T>=m0('six')?['scarabée','6 pattes']:'scarabée',820,652,44,VERT); et(m0('petites'),'des petites bêtes',300,70,50,ORANGE); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); araigneePB54(c,290,235,1.15,T); scarabeePB54(c,766,235,1.15,T); ecrire(c,'8 pattes',290,365,46,'#d0bfff'); ecrire(c,'6 pattes',766,365,46,'#8ce99a'); et(mc('vingt-quatre'),'24 pattes en tout',XG,480,62,BLEU); et(mc('Réponds')-.5,`combien de solutions${NBSP}?`,XG,625,62,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ et(mq('quarante-huit'),'48 pattes en tout',XG,80,66,BLEU); const ta=mq('araignées'), ts=mq('scarabées'); if(T>=ta) araigneePB54(c,290,265,1.3,T); et(ta,'8 pattes',290,425,50,ORANGE); if(T>=ts) scarabeePB54(c,766,265,1.3,T); et(ts,'6 pattes',766,425,50,VERT); et(mq('ou'),'ou les deux',XG,512,44,GRIS); et(mq('Combien'),`combien de solutions${NBSP}?`,XG,635,62,ROSE,{lueur:1}); tab.maj(); return; }
    const t8=mr('Huit'), t3=mr('trois'), t4=mr('quatre'), t6=mr('six'), tS=mr('trois',2), rg=(n,y,x0,f,t)=>{ for(let k=0;k<n;k++) if(T>=t+k*.06) f(c,x0+k*91,y,.53,T); };
    rg(8,82,65,scarabeePB54,t8); rg(3,232,65,araigneePB54,t3); rg(4,232,65+3*91,scarabeePB54,t4); rg(6,382,65,araigneePB54,t6); c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=3; for(const y of [157,307]){ c.beginPath(); c.moveTo(20,y); c.lineTo(1036,y); c.stroke(); }
    et(t8,['8 scarabées','8 × 6 = 48'],900,82,38,VERT,{maxW:270}); et(t3,T>=t4?['3 araignées','+ 4 scarabées']:['3 araignées'],900,232,38,BLEU,{maxW:270}); et(t6,['6 araignées','6 × 8 = 48'],900,382,38,ORANGE,{maxW:270});
    et(tS,'3 solutions',XG,525,66,VERT,{lueur:T<mr('A')?1:0}); et(mr("s'arrête"),'✗ A : une seule trouvée',270,655,40,ROUGE,{maxW:490}); et(mr('oublie'),'✗ C : une oubliée',795,655,40,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('48 pattes en tout.',[mq('quarante-huit'),mq('pattes'),mq('pattes'),mq('pattes')]),phraseE('Combien de',[mq('Combien'),mq('de')]),phraseE(`solutions${NBSP}?`,[mq('solutions')])];
  const rep=[phraseE('3 solutions',[mr('trois',2),mr('solutions')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien<br>de solutions${NBSP}?`,ardoiseMini([["48 pattes","#ffd43b"],["8 ou 6","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les araignées<br>et les scarabées",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["1","3","2"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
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
