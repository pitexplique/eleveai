/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — SHORT 31 : « L'escalade » (micro division_lien_multiplication), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-multiplication-short.json.
   42 prises de 6 couleurs, autant de chaque couleur : 6 × ? = 42. A 8, B 36, C 7 → C (6 × 7 = 42, donc 42 ÷ 6 = 7) ; ✗ A 6 × 8 = 48 ; ✗ B 42 − 6.
   À toi : 48 prises. Dessins propres à l'épisode (suffixe DV31). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV31(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV31(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; coiffe : 'casquette' ou 'bonnet' */
function margoDV31(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],baudrier=0,pieds=[[-22,0],[22,0]],apres=null}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une PRISE d'escalade, (x, y) = le centre, r = la demi-largeur ; k = sa forme */
function priseDV31(c,x,y,r,coul,k=0){ c.save(); c.translate(x,y); c.rotate((k%5-2)*.22); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3.5; c.beginPath();
  if(k%3===0) c.ellipse(0,0,r,r*.72,0,0,7); else if(k%3===1) c.roundRect(-r,-r*.62,r*2,r*1.24,r*.5); else { c.moveTo(-r,r*.5); c.quadraticCurveTo(-r*.6,-r,0,-r*.75); c.quadraticCurveTo(r,-r*.6,r,r*.35); c.quadraticCurveTo(0,r*.95,-r,r*.5); } c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-r*.25,-r*.25,r*.36,r*.16,0,0,7); c.fill(); c.fillStyle='rgba(0,0,0,.45)'; c.beginPath(); c.arc(0,r*.08,r*.15,0,7); c.fill(); c.restore(); }
/* Le MUR d'escalade : panneaux clairs, tapis bleu en bas */
function murDV31(c){ c.fillStyle='#e9dcc3'; c.fillRect(0,0,1056,720); c.strokeStyle='#cdbb98'; c.lineWidth=4; c.beginPath(); for(const x of [264,528,792]){ c.moveTo(x,0); c.lineTo(x,720); } c.moveTo(0,300); c.lineTo(1056,300); c.stroke(); }

FILMS['division-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.29, '01-question':12.62, '01b-reponse':11.12, '02-commentaire':5.33, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-multiplication'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', XG=528;
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Mon')-.08, COUL=['#e03131','#f59f00','#2f9e44','#1c7ed6','#9c36b5','#f06595'];
  /* 42 prises mêlées (7 rangées de 6, secouées, la place de Ti Margo laissée libre), puis 6 colonnes de 7 d'une seule couleur */
  const mel=[], col=[]; for(let k=0;k<42;k++){ const j=Math.floor(k/6), i=k%6, a=Math.sin(k*12.9898)*43758.5453, b=Math.sin(k*78.233)*12345.678;
    mel.push([72+i*112+((a-Math.floor(a))-.5)*44,180+j*66+((b-Math.floor(b))-.5)*18]); const g=(i+j*2+Math.floor(j/3))%6; col.push(g); }
  const rang=[0,0,0,0,0,0], but=col.map(g=>[158+g*148,196+(rang[g]++)*56]);

  function dessiner(T){ const c=tab.c; tab.effacer(); murDV31(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV31(c,T,t,txt,x,y,taille,coul,o);
    const enR=T>=r&&T<com, v=enR?entreE(T,mr('Six')-.6,mr('sept')):0, e=v*v*(3-2*v);
    if(T>=com) for(let k=0;k<48;k++){ const j=Math.floor(k/6), i=k%6, g=(i+j*2+Math.floor(j/3))%6, a=mel[k%42]; priseDV31(c,a[0]+(j===7?14:0),168+j*59+(i%2)*10,25,COUL[g],k); } /* 48 prises, 8 par couleur */
    else mel.forEach((p,k)=>priseDV31(c,p[0]+(but[k][0]-p[0])*e,p[1]+(but[k][1]-p[1])*e,27,COUL[col[k]],k));
    if(!enR){ /* Ti Margo accroché au mur, à droite, encordé */
      const d=Math.sin(T*1.6)*5; c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.beginPath(); c.moveTo(880,0); c.lineTo(884,462+d); c.stroke();
      for(const [x,y,g] of [[812,262,3],[946,236,1],[834,578,2],[952,560,0]]) priseDV31(c,x,y,27,'#868e96',g);
      margoDV31(c,876,566+d,1.45,{baudrier:1,mains:[[-44,-208],[48,-228]],pieds:[[-30,4],[48,-8]]}); }
    if(T<q){ et(m0('quarante-deux'),'42 prises',230,80,60,BLEU); et(m0('six'),'6 couleurs',630,80,60,ORANGE); et(m0('autant'),'autant de chaque couleur',XG,662,50,VERT); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,80,58,ORANGE); et(mc('quarante-huit'),`48 prises, 6 couleurs${NBSP}?`,XG,662,56,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ formuleDV31(c,T,[[q,'6 × ? = 42']],XG,78,66,{coul:BLEU}); et(mq('Combien'),`combien de chaque couleur${NBSP}?`,XG,662,50,ROSE,{lueur:1}); tab.maj(); return; }
    formuleDV31(c,T,[[mr('Six'),'6'],[mr('fois'),' × '],[mr('sept'),'7',VERT],[mr('quarante-deux'),' = 42']],270,75,62);
    formuleDV31(c,T,[[mr('sept',2),'42 ÷ 6 = '],[mr('sept',2),'7',VERT]],785,75,62,{lueur:T<lettre('01b-reponse','A')?1:0});
    if(T>=mr('sept',2)) for(let g=0;g<6;g++){ c.strokeStyle='rgba(43,138,62,.9)'; c.lineWidth=6; c.beginPath(); c.roundRect(158+g*148-44,158,88,412,30); c.stroke(); }
    formuleDV31(c,T,[[mr('six',2),'✗ A : 6 × 8'],[mr('quarante-huit'),' = 48']],295,662,48,{coul:ROUGE}); et(mr('soustrait')-.3,'✗ B : 42 − 6',800,662,48,ROUGE);
    tab.maj();
  }

  const rep=[phraseE('6 × 7 = 42,',[mr('Six'),mr('fois'),mr('sept'),mr('quarante-deux'),mr('quarante-deux')]),phraseE('donc 42 ÷ 6 = 7',[mr('sept',2),mr('sept',2),mr('sept',2),mr('sept',2),mr('sept',2),mr('sept',2)])];
  poserMiniature(outils,q-.3,`42 prises,<br>6 couleurs${NBSP}?`,ardoiseMini([['6 × ? = 42','#ffd43b'],['8, 36 ou 7 ?']]));
  const qd=dit('01-question'); qd(`Question${NBSP}!`);
  const phraseQ=[qd('Combien de prises'),qd(`de chaque couleur${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'L\'escalade',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['8','36','7']),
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
