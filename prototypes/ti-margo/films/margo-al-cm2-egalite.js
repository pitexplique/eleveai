/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 58 : « L'haltérophilie », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-egalite-short.json.
   Barre : 15 et 10 à gauche. A 20 + 10, B 15 + 5, C 20 + 5 → C (25 de chaque côté). À toi : 20 et 15 à gauche.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AL58).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL58(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL58(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL58(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL58(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL58(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL58(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAL58(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL58(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
const DISAL58={20:['#1c7ed6',250],15:['#f1c40f',212],10:['#2f9e44',176],5:['#f8f9fa',132]};
/* Un DISQUE vu de face, (x, y) = le centre ; n = ses kilos (0 = « ? », en pointillé) */
function disqueAL58(c,x,y,n){ const [co,h]=DISAL58[n]||['rgba(255,255,255,.25)',200]; c.fillStyle=co; c.strokeStyle='#212529'; c.lineWidth=5; if(!n) c.setLineDash([12,9]); c.beginPath(); c.roundRect(x-39,y-h/2,78,h,16); c.fill(); c.stroke(); c.setLineDash([]); if(n){ const t=n===20||n===10?'#fff':'#212529'; ecrire(c,String(n),x,y-12,50,t); ecrire(c,'kg',x,y+31,32,t); } else ecrire(c,'?',x,y,80,'#c2255c'); }
/* La BARRE et ses disques, (x, y) = le milieu ; g, d = les disques de l'intérieur vers l'extérieur */
function halterAL58(c,x,y,g,d){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-505,y-9,1010,18,8); c.fill(); c.stroke(); c.beginPath(); c.rect(x-290,y-22,22,44); c.rect(x+268,y-22,22,44); c.fill(); c.stroke(); g.forEach((n,k)=>disqueAL58(c,x-334-k*87,y,n)); d.forEach((n,k)=>disqueAL58(c,x+334+k*87,y,n)); }
function salleAL58(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,600); c.fillStyle='#c5dff5'; for(let k=0;k<4;k++){ c.beginPath(); c.roundRect(40+k*260,150,200,150,8); c.fill(); } c.fillStyle='#495057'; c.fillRect(0,600,1056,120); c.fillStyle='#c98f4e'; c.fillRect(70,625,916,70); }
/* Ti Margo : le bandeau et la ceinture */
const tenueAL58=c=>{ c.fillStyle='#7a4f1f'; c.strokeStyle='#4a2f10'; c.lineWidth=3; c.beginPath(); c.roundRect(-36,-88,72,20,5); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(-7,-86,16,16); c.strokeStyle='#e03131'; c.lineWidth=9; c.beginPath(); c.moveTo(-25,-176); c.quadraticCurveTo(16,-166,58,-177); c.stroke(); };

FILMS['egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.655,'01-question':15.75,'01b-reponse':12.215,'02-commentaire':8.37,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['egalite'];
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
  const finTitre=m0('Sur')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL58(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL58(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    salleAL58(c);
    if(T<q){ margoAL58(c,515,690,1.9,{mains:[[-62,-112],[78,-112]],apres:tenueAL58}); halterAL58(c,528,480,[m0('quinze'),m0('dix')].map((t,i)=>T>=t?[15,10][i]:null).filter(Boolean),[]); for(const [x,y] of [[-62,-112],[78,-112]]){ c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.arc(515+x*1.9,690+y*1.9+2,20,0,7); c.fill(); c.stroke(); }
      et(m0('barre'),'ma barre',XG,70,58,VERT); et(m0('gauche'),'à gauche',175,290,52,BLEU); if(T>=m0('dix')+.5) ecrire(c,'?',905,480,130,'#c2255c'); tab.maj(); return; }
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); halterAL58(c,528,290,[mc('vingt'),mc('quinze')].map((t,i)=>T>=t?[20,15][i]:null).filter(Boolean),T>=mc('deux')?[0,0]:[]); et(mc('gauche'),'à gauche',170,480,50,BLEU); et(mc('deux'),'à droite',888,480,50,ORANGE); et(mc('Trouve'),`quels disques à droite${NBSP}?`,XG,625,62,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ halterAL58(c,528,265,[15,10],T>=mq('droite')?[0,0]:[]); et(0,'à gauche',170,445,50,BLEU); et(mq('droite'),'à droite',888,445,50,ORANGE); et(mq('mettre'),`quels disques à droite${NBSP}?`,XG,600,62,ROSE,{lueur:1}); tab.maj(); return; }
    const tv=mr('Vingt'), t5=mr('cinq'), t25=mr('vingt-cinq',2), u=entreE(T,t25,t25+.9), yb=554-334*u;
    margoAL58(c,515,705,1.35,{mains:[[-115,(yb-705)/1.35],[131,(yb-705)/1.35]],apres:tenueAL58}); halterAL58(c,528,yb,[15,10],[...(T>=tv?[20]:[]),...(T>=t5?[5]:[])]); for(const x of [-115,131]){ c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.beginPath(); c.arc(515+x*1.35,yb,17,0,7); c.fill(); c.stroke(); }
    fo([[mr('Quinze'),'15'],[mr('plus'),' + '],[mr('dix'),'10'],[tv,' = ',ROSE],[tv,'20'],[mr('plus',2),' + '],[t5,'5']],XG,56,62); et(mr('vingt-cinq'),`25${NBSP}kg`,160,388,50,BLEU); et(t25+.9,`25${NBSP}kg`,900,388,50,BLEU);
    et(mr('trente'),'✗ A : 30, trop lourd',182,645,44,ROUGE,{maxW:304}); et(mr('vingt',2),'✗ B : 20, trop léger',868,645,44,ROUGE,{maxW:304});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Que mettre à droite',[mq('Que'),mq('mettre'),mq('droite'),mq('droite')]),phraseE(`pour l'équilibre${NBSP}?`,[mq('pour'),mq('équilibrée')])];
  const rep=[phraseE('25 = 25',[mr('vingt-cinq'),mr('vingt-cinq',2),mr('vingt-cinq',2)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Quels disques<br>à droite${NBSP}?`,ardoiseMini([["15 + 10","#ffd43b"],["= ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'haltérophilie",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["20 + 10","15 + 5","20 + 5"]),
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
