/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 27 : « Le badminton », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplication-defi-short.json.
   14 boîtes de 12 volants, 9 abîmés : A 159, B 168, C 17 → A (14 × 12 = 168, 168 − 9 = 159). À toi : 10 boîtes de 12, 5 abîmés.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU27).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleMU27(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU27(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoMU27(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Un VOLANT de badminton, pointe en bas, (x, y) = le centre, ≈ 80 px à s = 1 ; abime = une plume tordue, une plume en moins */
function volantMU27(c,x,y,s=1,a=0,{abime=0,lueur=0}={}){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(0,0,54,0,7); c.fill(); }
  for(let k=-2;k<3;k++){ if(abime&&k===1) continue; const tord=abime&&k===-2; c.fillStyle=abime?'#dfe3e6':'#fff'; c.strokeStyle='#868e96'; c.lineWidth=2.5; c.save(); c.translate(k*4,16); c.rotate(k*.2+(tord?-.75:0)); c.beginPath(); c.moveTo(-3,0); c.lineTo(-9,-50); c.quadraticCurveTo(0,-60,9,-50); c.lineTo(3,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-48); c.stroke(); c.restore(); }
  c.strokeStyle='#e03131'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-13,-6); c.quadraticCurveTo(0,-1,13,-6); c.stroke(); c.fillStyle='#fff3bf'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.arc(0,20,14,-.15,Math.PI+.15); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-14,13,28,6);
  if(abime===2){ c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(-34,30); c.lineTo(34,-40); c.stroke(); } c.restore(); }
/* Une BOÎTE tube de volants, couchée debout, (x, y) = le centre */
function tubeMU27(c,x,y,w,h,txt='',{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(x-w/2-9,y-h/2-9,w+18,h+18,18); c.fill(); } c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,12); c.fill(); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h*.17,[12,12,0,0]); c.fill(); c.stroke(); if(txt){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y+h*.1,w*.38,0,7); c.fill(); ecrire(c,txt,x,y+h*.11,w*.42,'#0b3d7a'); } }
/* Le GYMNASE : mur, gradins, parquet, filet */
function gymMU27(c){ c.fillStyle='#e7f0f7'; c.fillRect(0,0,1056,430); c.fillStyle='#cfe0ec'; for(let k=0;k<6;k++) c.fillRect(20+k*180,150,120,90); c.fillStyle='#e8b878'; c.fillRect(0,430,1056,290); c.strokeStyle='#d19a55'; c.lineWidth=3; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(0,430+k*48); c.lineTo(1056,430+k*48); c.stroke(); } c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(0,690); c.lineTo(1056,690); c.stroke(); }
function filetMU27(c,x0,x1,y){ c.strokeStyle='#495057'; c.lineWidth=11; for(const x of [x0,x1]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+270); c.stroke(); } c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=2.5; for(let x=x0;x<=x1;x+=22){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+105); c.stroke(); } for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(x0,y+k*21); c.lineTo(x1,y+k*21); c.stroke(); } c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.fillRect(x0,y-8,x1-x0,16); c.strokeRect(x0,y-8,x1-x0,16); }
/* Une RAQUETTE : (x, y) = la main ; a = l'angle */
function raquetteMU27(c,x,y,a,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#c92a2a'; c.lineWidth=15; c.beginPath(); c.moveTo(0,14); c.lineTo(0,-28); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-28); c.lineTo(0,-92); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(0,-140,38,50,0,0,7); c.fill(); c.save(); c.clip(); c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=-4;k<5;k++){ c.beginPath(); c.moveTo(k*9,-195); c.lineTo(k*9,-85); c.moveTo(-40,-140+k*11); c.lineTo(40,-140+k*11); c.stroke(); } c.restore(); c.strokeStyle='#c92a2a'; c.lineWidth=8; c.beginPath(); c.ellipse(0,-140,38,50,0,0,7); c.stroke(); c.restore(); }

FILMS['multiplication-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.675,'01-question':16.135,'01b-reponse':13.245,'02-commentaire':8.37,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplication-defi'];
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
  const finTitre=m0('Pour')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU27(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleMU27(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    gymMU27(c); const boites=(n,par,x0,y0,dx,dy,w,h,txt,o)=>{ for(let k=0;k<n;k++) tubeMU27(c,x0+(k%par)*dx,y0+Math.floor(k/par)*dy,w,h,txt,o?o(k):{}); };
    if(T<q){ filetMU27(c,60,1000,200); margoMU27(c,190,680,1.6,{maillot:'#e03131'}); raquetteMU27(c,129,538,-.1,1.25); volantMU27(c,330+30*Math.sin(T*1.8),270-35*Math.abs(Math.sin(T*1.8)),1.1,.5*Math.sin(T*1.8));
      if(T>=m0('quatorze')-.1) boites(14,7,425,478,92,145,78,128,T>=m0('douze')?'12':'');
      et(m0('badminton'),'tournoi de badminton',330,70,48,VERT,{maxW:560}); if(T>=m0('quatorze')) et(m0('quatorze'),T>=m0('douze')?'14 boîtes de 12 volants':'14 boîtes',700,335,50,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,70,58,ORANGE); if(T>=mc('dix')) boites(10,10,90,303,97.5,0,80,150,T>=mc('douze')?'12':''); if(T>=mc('dix')) et(mc('dix'),T>=mc('douze')?'10 boîtes de 12':'10 boîtes',XG,165,52,BLEU); if(T>=mc('cinq')) for(let k=0;k<5;k++) volantMU27(c,190+k*110,478,1.1,.25*((k%3)-1),{abime:2});
      et(mc('abîmés'),'5 abîmés',880,478,50,ROUGE); et(mc('Combien'),`combien de bons volants${NBSP}?`,XG,650,56,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ boites(14,14,62,235,71.5,0,60,130,'12'); et(q,'14 boîtes de 12 volants',XG,75,56,BLEU); const t9=mq('Neuf'); for(let k=0;k<9;k++) if(T>=t9+k*.06) volantMU27(c,120+k*102,405,1.05,.25*((k%3)-1),{abime:2}); et(t9,'9 volants abîmés',XG,525,56,ROUGE); et(mq('Combien'),`combien de bons volants${NBSP}?`,XG,650,54,ROSE,{lueur:1}); tab.maj(); return; }
    const t6=mr('cent'), t5=mr('cent',2); boites(14,14,62,90,71.5,0,60,118,'12',k=>({lueur:T>=mr('Quatorze')&&T<t6?1:0}));
    fo([[mr('Quatorze'),'14'],[mr('fois'),' × '],[mr('douze'),'12'],[t6,' = 168',ORANGE]],XG,245,80);
    if(T>=mr('Moins')) for(let k=0;k<9;k++) if(T>=mr('neuf')+k*.05) volantMU27(c,160+k*92,360,.82,.25*((k%3)-1),{abime:2});
    fo([[mr('Moins'),'168'],[mr('Moins'),' − '],[mr('neuf'),'9'],[t5,' = 159',VERT]],XG,490,80,{lueur:T>=t5&&T<mr('oublie')?1:0});
    et(mr('oublie')-.1,'✗ B : étape 2 oubliée',285,650,44,ROUGE); et(mr('additionne')-.2,'✗ C : 14 + 12 − 9',790,650,44,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Neuf'); const phraseQ=[phraseE('9 volants abîmés.',[mq('Neuf'),mq('volants'),mq('abîmés')])]; qd.jusque('Combien'); phraseQ.push(qd('Combien de bons'),qd(`volants reste-t-il${NBSP}?`));
  const rep=[phraseE('168 − 9 = 159',[mr('Moins'),mr('Moins'),mr('neuf'),mr('cent',2),mr('cent',2)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`14 boîtes,<br>9 volants abîmés${NBSP}?`,ardoiseMini([["14 × 12","#ffd43b"],["− 9","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le badminton",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["159","168","17"]),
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
