/* ============================================================
   Série Ti Margo, calcul CM2 (lot 5 de la fin du CM2) — SHORT 46 : « Le hockey », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ca-cm2-priorites-short.json.
   60 − 4 × 9 : A 504, B 24, C 47 → B (4 × 9 = 36 d'abord, 60 − 36 = 24). À toi : 5 joueurs, 60 − 5 × 9.
   Ceinture blanche. Dessins propres à l'épisode (suffixe CA46).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleCA46(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqCA46(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le petit Ti Margo dessiné : (x, yBas) = ses pieds ; ≈ 215 px à s = 1 */
function margoCA46(c,x,yBas,s,{coiffe=null,maillot=null,guidon=false,echarpe=null,teinte='#e03131'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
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
/* Une ligne de calcul dans un carton ; parts = [[t, 'texte', couleur?], …] ; sous = [k, x] : le morceau k est centré en x (sous le calcul entouré) ; anneaux = [[t, i0, i1, couleur], …] : le calcul à faire d'abord est ENTOURÉ ; renvoie les centres des morceaux et des anneaux */
function calculCA46(c,T,parts,x,y,taille,{sous=null,anneaux=[],lueur=0,maxW=2000,fond='#fff9db'}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; let ws=parts.map(p=>c.measureText(p[1]).width), E=i=>taille*.17*(anneaux.filter(a=>a[1]===i).length+anneaux.filter(a=>a[2]+1===i).length), W=ws.reduce((a,b)=>a+b,0)+taille*.17*anneaux.length*2; const k=Math.min(1,(maxW-taille)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W*=k; }
  let xx=x-W/2; const X=parts.map((p,i)=>{ xx+=E(i); const m=xx+ws[i]/2; xx+=ws[i]; return m; }); if(sous){ const d=sous[1]-X[sous[0]]; X.forEach((m,i)=>X[i]=m+d); } const n=parts.length-1, x0=X[0]-ws[0]/2-E(0), x1=X[n]+ws[n]/2+E(n+1), R=anneaux.map(a=>[X[a[1]]-ws[a[1]]/2,X[a[2]]+ws[a[2]]/2]);
  if(T>=Math.min(...parts.map(p=>p[0]))){ const h=taille*1.6, g=x0-taille*.5, w=x1-x0+taille; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(g-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
    c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(g,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); c.textAlign='center'; c.textBaseline='middle';
    anneaux.forEach((a,i)=>{ if(T<a[0]) return; const u=Math.min(1.1,zoom(T,a[0],.4)), m=(R[i][0]+R[i][1])/2, rw=(R[i][1]-R[i][0])/2+taille*.17; c.fillStyle='#ffe8a3'; c.strokeStyle=a[3]||'#e67700'; c.lineWidth=taille*.075; c.beginPath(); c.roundRect(m-rw*u,y-taille*.65*u,2*rw*u,taille*1.3*u,taille*.5); c.fill(); c.stroke(); });
    parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||'#212529'; c.fillText(p[1],X[i],y+taille*.04); } }); }
  c.restore(); return { X, R:R.map(r=>(r[0]+r[1])/2), bas:y+taille*.8 }; }
/* La flèche qui descend du calcul entouré vers son résultat */
function descenteCA46(c,T,t,x,y0,y1,coul='#ff922b'){ if(T<t) return; const u=entreE(T,t,t+.35), y=y0+(y1-y0)*u; c.save(); c.strokeStyle=coul; c.lineWidth=9; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y); c.moveTo(x-14,y-14); c.lineTo(x,y); c.lineTo(x+14,y-14); c.stroke(); c.restore(); }
/* La PATINOIRE : gradins, balustrade, glace */
function glaceCA46(c){ c.fillStyle='#d0dbe6'; c.fillRect(0,0,1056,230); c.fillStyle='#b9c8d6'; for(let k=0;k<4;k++) c.fillRect(0,28+k*52,1056,12); c.fillStyle='#f8f9fa'; c.fillRect(0,215,1056,110); c.fillStyle='#e03131'; c.fillRect(0,207,1056,14); c.fillStyle='#ffd43b'; c.fillRect(0,305,1056,22); c.fillStyle='#e3f4fd'; c.fillRect(0,327,1056,393); c.strokeStyle='#ff8787'; c.lineWidth=12; c.beginPath(); c.moveTo(0,395); c.lineTo(1056,395); c.stroke(); c.strokeStyle='#74c0fc'; c.lineWidth=6; c.beginPath(); c.ellipse(620,570,330,95,0,0,7); c.stroke(); }
/* Un PALET noir, (x, y) = le centre */
function paletCA46(c,x,y,r){ c.fillStyle='#16191d'; c.strokeStyle='#495057'; c.lineWidth=Math.max(1.5,r*.09); c.beginPath(); c.ellipse(x,y+r*.32,r,r*.46,0,0,7); c.fill(); c.fillRect(x-r,y,r*2,r*.32); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x,y,r,r*.46,0,0,7); c.fill(); c.stroke(); }
/* Une CROSSE : (x, y) = la main, s = l'échelle, sens = le côté de la lame */
function crosseCA46(c,x,y,s=1,a=0,sens=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s*sens,s); c.lineCap='round'; c.lineJoin='round'; for(const [co,w] of [['#5c3a1e',17],['#e0ad6b',10]]){ c.strokeStyle=co; c.lineWidth=w; c.beginPath(); c.moveTo(-8,-28); c.lineTo(30,104); c.lineTo(84,112); c.stroke(); } c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.moveTo(38,106); c.lineTo(84,112); c.stroke(); c.restore(); }
/* Un SEAU de palets, (x, yBas) = le milieu du bas */
function seauCA46(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); for(const [a,b] of [[-70,-192],[0,-200],[70,-192],[-36,-218],[36,-218],[0,-238]]) paletCA46(c,a,b,38); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d7a'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(-118,-178); c.lineTo(118,-178); c.lineTo(92,0); c.lineTo(-92,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-126,-192,252,26,12); c.fill(); c.stroke(); c.restore(); }

FILMS['priorites']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.29,'01-question':18.305,'01b-reponse':15.815,'02-commentaire':5.045,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['priorites'];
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
  const finTitre=m0("l'entraînement")-.2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqCA46(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleCA46(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    glaceCA46(c); const couls=['#e03131','#1c7ed6','#2b8a3e','#f08c00','#7048e8'], joueurs=(n,x0,dx,yB,s,tir=0,u=1)=>{ for(let k=0;k<n;k++){ const x=x0+k*dx; margoCA46(c,x,yB,s,{maillot:couls[k],coiffe:'casque'}); if(u>0) for(let i=0;i<9;i++) if(u*9>i) paletCA46(c,x-38+(i%3)*40,yB+36+Math.floor(i/3)*27,17); } };
    if(T<q){ const b=Math.sin(T*2.2); margoCA46(c,260+b*12,655,1.75,{maillot:'#e03131',coiffe:'casque'}); crosseCA46(c,382+b*12,420,1.5,-.16); paletCA46(c,555+b*30,612,30); seauCA46(c,830,655,1.05); et(m0('hockey'),'hockey',230,80,56,VERT); et(m0('soixante'),'60 palets',800,320,76,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,52,54,ORANGE); if(T>=mc('cinq')) joueurs(5,140,200,338,.84,0,entreE(T,mc('cinq'),mc('cinq')+.8)); et(mc('joueurs'),'5 joueurs, 9 palets chacun',XG,487,48,BLEU); calculCA46(c,T,[[mc('joueurs')+.5,'60 − 5 × 9'],[mc('joueurs')+.9,' = ?',ROSE]],XG,626,90,{lueur:1}); tab.maj(); return; }
    if(!enR){ const t4=mq('Quatre'), t9=mq('neuf'), tS=mq('Soixante'); seauCA46(c,890,330,.82); et(q,'60 palets',905,400,42,ORANGE); joueurs(4,125,185,335,.9,0,entreE(T,t9,t9+.8)); et(t4,T>=t9?'4 joueurs : 9 palets chacun':'4 joueurs',XG-125,492,46,BLEU);
      calculCA46(c,T,[[tS,'60'],[mq('moins'),' − '],[mq('quatre',2),'4'],[mq('fois'),' × '],[mq('neuf',2),'9'],[mq('combien'),' = ?',ROSE]],XG,626,90,{lueur:1}); tab.maj(); return; }
    const t36=mr('trente-six'), tm=mr('multiplication'), t24=mr('vingt-quatre'); seauCA46(c,145,225,.72); for(let k=0;k<4;k++) for(let i=0;i<9;i++) paletCA46(c,400+k*155+(i%3)*42,80+Math.floor(i/3)*36,19); if(T>=tm&&T<mr('Soixante')){ c.strokeStyle='#f59f00'; c.lineWidth=8; c.beginPath(); c.roundRect(352,38,646,166,24); c.stroke(); }
    const g=calculCA46(c,T,[[r,'60'],[r,' − '],[r,'4'],[r,' × '],[r,'9']],440,322,96,{anneaux:[[tm,2,4]]}); descenteCA46(c,T,t36-.3,g.R[0],406,440);
    calculCA46(c,T,[[mr('Soixante'),'60'],[mr('moins'),' − '],[t36,'36',ORANGE],[t24,' = 24',VERT]],440,523,96,{sous:[2,g.R[0]],lueur:T>=t24&&T<mr('commence')?1:0});
    et(mr('commence')-.1,'✗ A : 60 − 4 d\'abord',280,668,46,ROUGE); et(mr('enlève')-.1,'✗ C : 60 − 4 − 9',795,668,46,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('4 joueurs tirent',[mq('Quatre'),mq('joueurs'),mq('tirent')]),phraseE('9 palets chacun.',[mq('neuf'),mq('palets'),mq('chacun')])]; qd.jusque('combien'); phraseQ.push(qd('Combien en'),qd(`reste-t-il${NBSP}?`));
  const rep=[phraseE('60 − 36 = 24',[mr('Soixante'),mr('moins'),mr('trente-six',2),mr('vingt-quatre'),mr('vingt-quatre')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`60 − 4 × 9 :<br>par quoi je<br>commence${NBSP}?`,ardoiseMini([["60 − 4 × 9","#ffd43b"],["= ?","#8ce99a"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le hockey",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["504","24","47"]),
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
