/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — SHORT 73 : « L'ours polaire », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-sur-le-plan-short.json.
   1 cm → 5 km, trajet de 30 km : A 6 cm, B 150 (30 × 5), C 25 (30 − 5) → A. À toi : 45 km.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PE73).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE73(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE73(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE73(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE73(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE73(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE73(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE73(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La BARRE des problèmes (même aspect dans 49, 50, 51 et 56) : x = le bord gauche, y = le milieu, u = les px pour 1 unité (les longueurs sont donc proportionnelles) ;
   parts = [[longueur, 'texte', {coul, pointille, vu}], …] : bleu = connu, jaune '#ffe066' = cherché (« ? »), orange '#ffc078' = l'écart ; pointille = ce qui manque ; nom = écrit au-dessus, à gauche ; renvoie le bord droit */
function barrePE73(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE73(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE73(c,txt,0,0,1,'','',false)), l=textePE73(c,txt,0,0,t,'','',false); textePE73(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE73(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Une RÈGLE : x = le zéro (posé au bord de l'objet), y = le bord gradué (en haut), u = les px d'un centimètre (tous égaux), n = le nombre de centimètres */
function reglePE73(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE73(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
const BLPE73='#a5d8ff', ORPE73='#ffc078';
/* L'OURS polaire qui marche vers la droite, ≈ 420 px de long à s = 1 ; (x, yBas) = le sol sous le milieu */
function oursPE73(c,x,yBas,s,p=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#8fa3b3'; c.lineWidth=5; const pat=(a,d,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(a-34,-110); c.quadraticCurveTo(a-30+d*.4,-50,a-30+d,-16); c.quadraticCurveTo(a-32+d,0,a-14+d,0); c.lineTo(a+36+d,0); c.quadraticCurveTo(a+44+d,-18,a+22+d,-24); c.quadraticCurveTo(a+28+d*.4,-60,a+38,-110); c.fill(); c.stroke(); }; const d=20*Math.sin(p); pat(-88,-d,'#dde6ec'); pat(98,d,'#dde6ec');
  c.fillStyle='#fbfdff'; c.beginPath(); c.moveTo(-178,-100); c.quadraticCurveTo(-196,-196,-90,-206); c.quadraticCurveTo(10,-216,90,-200); c.quadraticCurveTo(140,-208,168,-214); c.quadraticCurveTo(206,-224,226,-194); c.lineTo(258,-172); c.quadraticCurveTo(264,-150,238,-146); c.quadraticCurveTo(196,-140,166,-120); c.quadraticCurveTo(150,-70,90,-66); c.lineTo(-110,-62); c.quadraticCurveTo(-170,-62,-178,-100); c.fill(); c.stroke(); pat(-130,d,'#fbfdff'); pat(128,-d,'#fbfdff'); c.fillStyle='#fbfdff'; c.fillRect(-158,-128,60,32); c.fillRect(100,-128,60,32);
  c.beginPath(); c.arc(176,-216,13,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(212,-188,5.5,0,7); c.ellipse(257,-166,9,7,0,0,7); c.fill(); c.lineWidth=3; c.strokeStyle='#5b6b78'; c.beginPath(); c.moveTo(250,-152); c.lineTo(226,-156); c.stroke(); c.restore(); }
function banquisePE73(c){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a8d8f5'); g.addColorStop(1,'#e8f6ff'); c.fillStyle=g; c.fillRect(0,0,1056,420); c.fillStyle='#1c7fb0'; c.fillRect(0,395,1056,90); c.fillStyle='#f4fbff'; c.strokeStyle='#b5d6e8'; c.lineWidth=4; for(const P of [[[40,400],[120,290],[190,330],[270,400]],[[620,400],[720,310],[790,350],[900,400]],[[900,400],[980,330],[1070,400]]]){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-10,470); c.lineTo(200,450); c.lineTo(520,466); c.lineTo(800,448); c.lineTo(1066,470); c.lineTo(1066,730); c.lineTo(-10,730); c.fill(); c.stroke(); c.strokeStyle='#c9e3f0'; for(const [x,y,w] of [[400,560,160],[700,690,200],[60,700,150],[880,540,110]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+w/2,y-14,x+w,y); c.stroke(); } }
/* La CARTE de la banquise */
function cartePE73(c,x,y,w,h){ papierPE73(c,x,y,w,h,'#d7effb'); c.fillStyle='#fff'; c.strokeStyle='#9cc9de'; c.lineWidth=3; c.beginPath(); c.moveTo(x+14,y+26); c.quadraticCurveTo(x+w*.3,y+4,x+w*.6,y+20); c.quadraticCurveTo(x+w*.9,y+10,x+w-14,y+40); c.lineTo(x+w-20,y+h-24); c.quadraticCurveTo(x+w*.5,y+h-4,x+16,y+h-18); c.closePath(); c.fill(); c.stroke(); }

FILMS['echelle-sur-le-plan']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.09,'01-question':20.54,'01b-reponse':12.23,'02-commentaire':10.32,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-sur-le-plan'];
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
  const finTitre=m0('Pour')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE73(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE73(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ banquisePE73(c); oursPE73(c,660+12*Math.sin(T*.8),650,1.2,T*2.6); margoPE73(c,160,690,1.3,{coiffe:'bonnet',haut:'#e8590c',mains:[[-4,-92],[62,-106]]}); c.save(); c.translate(160+42*1.3,690-92*1.3); c.rotate(-.06); papierPE73(c,-42,-36,110,82,'#d7effb'); c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([9,7]); c.beginPath(); c.moveTo(-28,22); c.quadraticCurveTo(10,-30,52,6); c.stroke(); c.setLineDash([]); c.restore(); c.fillStyle='#7cc242'; c.beginPath(); c.arc(160+66*1.3,690-84*1.3,12,0,7); c.fill(); et(m0('ours'),'un ours polaire',270,80,56,BLEU); et(m0('trente'),'30 km à pied',770,80,60,ORANGE,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    const u=150, x0=78, pt=(X,Y,co)=>{ c.fillStyle=co; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(X,Y,14,0,7); c.fill(); c.stroke(); };
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,200,66,58,ORANGE); fo([[mc('toi'),'1 cm',BLEU],[mc('toi'),'  →  '],[mc('toi'),'5 km',ORANGE]],700,66,60); cartePE73(c,30,140,996,330); oursPE73(c,XG,450,.72,T*2.6); et(mc('quarante-cinq'),'45 km en vrai',XG,210,50,ORANGE); et(mc('Combien'),['combien de centimètres',`sur la carte${NBSP}?`],XG,590,56,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ cartePE73(c,30,24,996,270); oursPE73(c,190,200,.4,T*2); c.strokeStyle='#e03131'; c.lineWidth=8; c.lineCap='butt'; c.setLineDash([18,14]); c.beginPath(); c.moveTo(x0+40,235); c.lineTo(960,235); c.stroke(); c.setLineDash([]); pt(x0+40,235,'#e03131'); pt(960,235,'#e03131'); ecrire(c,T>=mq('Quelle')?'? cm':'?',600,160,74,'#c2255c'); fo([[mq('un'),'1 cm',BLEU],[mq('représente'),'  →  '],[mq('cinq'),'5 km',ORANGE]],285,390,66); et(mq('trente'),'30 km en vrai',785,390,58,ORANGE); et(mq('Quelle'),`quelle longueur dois-je dessiner${NBSP}?`,XG,580,58,ROSE,{lueur:1,maxW:890}); tab.maj(); return; }
    const t6=mr('six'), p=entreE(T,t6,t6+1.6), td=mr('divisé'); cartePE73(c,30,18,996,210); if(T<t6) oursPE73(c,XG,205,.62,T*2.6); if(T>=t6){ c.strokeStyle='#e03131'; c.lineWidth=10; c.lineCap='butt'; c.beginPath(); c.moveTo(x0,95); c.lineTo(x0+6*u*p,95); c.stroke(); reglePE73(c,x0,112,u,6,78); pt(x0,95,'#e03131'); if(p>=1) pt(x0+6*u,95,'#e03131'); } barrePE73(c,x0,285,u,[0,1,2,3,4,5].map(k=>[1,'5 km',{coul:ORPE73,vu:T>=td+k*.14?1:0}]),{h:80,taille:52}); fo([[mr('Trente'),'30'],[td,' ÷ '],[mr('cinq'),'5'],[t6,' = 6 cm',VERT]],XG,440,92,{lueur:T>=t6&&T<mr('multiplie')-.3?1:0});
    et(mr('multiplie'),'✗ B : 30 × 5',270,625,54,ROUGE); et(mr('soustrait'),'✗ C : 30 − 5',790,625,54,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('1 cm → 5 km',[mq('un'),mq('un'),mq('représente'),mq('cinq'),mq('kilomètres')]),phraseE('Quelle longueur',[mq('Quelle'),mq('longueur')]),phraseE(`pour 30 km${NBSP}?`,[mq('pour'),mq('trente'),mq('kilomètres',2)])];
  const rep=[phraseE('30 ÷ 5 = 6',[mr('Trente'),mr('divisé'),mr('cinq'),mr('six'),mr('six')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`30 km en vrai&nbsp;:<br>et sur la carte${NBSP}?`,ardoiseMini([["30 km","#ffd43b"],["→ ? cm","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"L'ours polaire",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["6 cm","150 cm","25 cm"]),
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
