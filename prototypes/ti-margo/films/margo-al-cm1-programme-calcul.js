/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — SHORT 57 : « Le perroquet savant » (micro algebre_programme_calcul), 22/12/2026.
   Voix (« go » du 22/12) : manim/voix/margo-al-cm1-programme-calcul-short.json.
   Programme : le double, puis + 4 ; départ 8 → 16 → 20 ; A 16, B 24, C 20 → C. Commentaire : départ 15.
   Ceinture blanche. Dessins propres à l'épisode (suffixe Al57).
   ============================================================ */

/* TI MARGO dessiné sur l'ardoise : (x, yBas) les pieds ; coiffe : 'casque', 'chapeau', 'foulard' ; maillot = une couleur */
function margoAl57(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
function bandeauAl57(c,T,parts,taille=88){ if(T<parts[0][1]) return; c.fillStyle='#212529'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(98,18,860,122,40); c.fill(); c.stroke(); ligneTA(c,T,528,81,parts,taille,{maxW:800}); }
/* Le PERROQUET rouge et bleu sur son perchoir, tourné vers la droite : (x, y) le perchoir, s ; bec = 0..1 l'ouverture */
function perroquetAl57(c,x,y,s,bec=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(-110,0,220,16,8); c.fill(); c.stroke(); c.fillRect(-8,16,16,260);
  c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6b'; c.beginPath(); c.moveTo(-6,-40); c.lineTo(-40,150); c.lineTo(-14,156); c.lineTo(14,-36); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.ellipse(0,-92,44,72,-.15,0,7); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(-10,-104,28,22,-.2,0,7); c.fill(); c.fillStyle='#1971c2'; c.strokeStyle='#0b3d6b'; c.beginPath(); c.ellipse(-14,-62,28,46,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.beginPath(); c.arc(14,-176,40,0,7); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(30,-176,18,22,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(30,-180,6,0,7); c.fill(); const o=bec*16;
  c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(48,-154+o*.2); c.quadraticCurveTo(66,-150+o,58,-136+o); c.lineTo(46,-140+o*.6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.moveTo(44,-194); c.quadraticCurveTo(94,-190,82,-146); c.quadraticCurveTo(70,-160,48,-156); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=7; for(const k of [-16,16]){ c.beginPath(); c.moveTo(k,-24); c.lineTo(k,2); c.lineTo(k+10,8); c.stroke(); } c.restore(); }
/* Une BULLE de paroles : (x, y) le centre ; vers = le bout de la pointe */
function bulleAl57(c,T,t,x,y,txt,taille,vers){ if(T<t) return; const k=Math.min(1.08,zoom(T,t,.35)); c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+taille*.9, h=taille*1.6; c.translate(x,y); c.scale(k,k);
  c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-w*.15,h/2-4); c.lineTo(vers[0]-x,vers[1]-y); c.lineTo(-w*.32,h/2-4); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.4); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*.33,h/2-9,w*.19,10); ecrire(c,txt,0,2,taille,'#212529'); c.restore(); }
/* Le SALON : le mur, la fenêtre, le parquet à yP */
function salonAl57(c,yP){ c.fillStyle='#e7f5ff'; c.fillRect(-50,-50,1160,830); c.fillStyle='#a5d8ff'; c.strokeStyle='#fff'; c.lineWidth=12; c.beginPath(); c.rect(700,90,260,240); c.fill(); c.stroke(); c.beginPath(); c.moveTo(830,90); c.lineTo(830,330); c.moveTo(700,210); c.lineTo(960,210); c.stroke();
  c.fillStyle='#d08c4c'; c.fillRect(-50,yP,1160,400); c.strokeStyle='rgba(0,0,0,.12)'; c.lineWidth=3; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(i*140-40,yP); c.lineTo(i*140-80,760); c.stroke(); } }
/* Ti Margo, un crayon derrière l'oreille */
function margoCrayonAl57(c,x,yBas,s){ margoAl57(c,x,yBas,s); c.save(); c.translate(x+60*s,yBas-232*s); c.rotate(-.6); c.scale(s,s); c.fillStyle='#fcc419'; c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.rect(-40,-7,70,14); c.fill(); c.stroke(); c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(30,-7); c.lineTo(46,0); c.lineTo(30,7); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['programme-calcul']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.025, '01-question':16.78, '01b-reponse':12.49, '02-commentaire':5.7, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['programme-calcul'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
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
  const finTitre=m0('Mon')-.08, tPer=m0('perroquet'), tPro=m0('programme'), tDb=m0('Double'), tAj=m0('Ajoute');
  const t8=mq('huit'), tDq=mq('double'), t4q=mq('quatre'), tQuel=mq('Quel');
  const tLe=mr('Le'), tD=mr('double'), t8r=mr('huit'), t16=mr('seize'), tPl=mr('Plus'), t4r=mr('quatre'), t20=mr('vingt'), LA=lettreT('01b-reponse','A'), LB=lettreT('01b-reponse','B'), tOu=mr('oublie'), tEt=mr('étape'), tAjB=mr('ajoute'), t12=mr('douze'), t2=mr('deux');
  const t15=mc('quinze');
  const parle=(T,ts)=>ts.some(t=>T>=t&&T<t+.6)?.8+.2*Math.sin(T*30):0;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : le salon et le perroquet */
      salonAl57(c,560); perroquetAl57(c,330,430,1.05,parle(T,[tDb,tAj])); margoCrayonAl57(c,900,650,.8);
      bulleAl57(c,T,tDb,690,235,`Double${NBSP}!`,64,[420,250]); bulleAl57(c,T,tAj,690,368,`Ajoute 4${NBSP}!`,64,[420,270]);
      et(c,T,tPer,'mon perroquet',528,96,66,ROSE); }
    else if(T>=com){ /* à toi */
      ardoise(c); et(c,T,com+.2,`À toi${NBSP}!`,528,72,66,ORANGE);
      machineCA(c,T,528,300,960,[['15',t15],['',0],['?',t15+.4]],[['× 2',com+.3],['+ 4',com+.3]],{taille:100});
      perroquetAl57(c,250,600,.8); margoCrayonAl57(c,820,700,.6); }
    else if(T>=LA-.12){ /* les deux pièges */
      ardoise(c); ligneTA(c,T,528,130,[['16',q],['+',q,J],['4',q],['=',q],['20',q,OK]],140);
      piegeTA(c,T,'A',130,350,['dernière étape oubliée'],LA,tOu,tEt+.3,{taille:72,r:44,maxW:820}); piegeTA(c,T,'B',130,540,["+ 4 d'abord :",'12 × 2'],LB,tAjB,t2+.4,{taille:80,r:44,maxW:820}); }
    else if(T>=tLe-.1){ /* 8 → 16 → 20 */
      ardoise(c); machineCA(c,T,528,200,960,[['8',q],['',0],['',0]],[['× 2',q],['+ 4',q]],{taille:100,trouves:[null,['16',t16],['20',t20]]});
      ligneTA(c,T,528,440,[['8',t8r],['×',tD,J],['2',tD+.2],['=',t16-.05],['16',t16]],130); ligneTA(c,T,528,600,[['16',tPl-.2],['+',tPl,J],['4',t4r],['=',t20-.05],['20',t20,OK]],130); }
    else { /* 8 ; le double, puis + 4 */
      ardoise(c); machineCA(c,T,528,330,960,[['8',t8],['',0],['?',tQuel]],[['× 2',tDq],['+ 4',t4q]],{taille:100});
      perroquetAl57(c,250,600,.8,parle(T,[tDq,t4q])); margoCrayonAl57(c,820,700,.6);
      bandeauAl57(c,T,[['Quel',tQuel],['nombre',tQuel+.15],['?',tQuel+.3,J]],96); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettreT('01b-reponse','C')-r,
    phrase:[ph('Quel nombre',tQuel,mq('nombre')),ph(`j'obtiens${NBSP}?`,mq("j'obtiens"))],pause:pauseQ,
    choix:[['16','seize'],['24','vingt-quatre'],['20','vingt']].map(([s,w,k=1],i)=>[s,lettreT('01-question','ABC'[i])-q,mq(w,k)-q]),
    tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','C'),'C !']],reponse:[ph(`20`,t20)],suite:[] };
  poserMiniature(outils,q-.3,'Le perroquet<br>calcule',ardoiseMini([['8','#ffd43b'],['× 2, puis + 4'],['= ?']],560,310));
  return { clips,FIN,titre:"Le perroquet savant",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
