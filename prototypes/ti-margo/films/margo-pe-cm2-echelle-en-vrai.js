/* ============================================================
   Série Ti Margo, échelles CM2 (lot 8 de la fin du CM2) — SHORT 72 : « La spéléologie », 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-echelle-en-vrai-short.json.
   1 cm → 20 m, galerie de 7 cm : A 27 (20 + 7), B 14 (7 × 2), C 140 → C. À toi : 9 cm.
   Ceinture blanche. Dessins propres à l'épisode (suffixe PE72).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formulePE72(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE72(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE72(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE72(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE72(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE72(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE72(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function barrePE72(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) textePE72(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/textePE72(c,txt,0,0,1,'','',false)), l=textePE72(c,txt,0,0,t,'','',false); textePE72(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE72(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Une RÈGLE : x = le zéro (posé au bord de l'objet), y = le bord gradué (en haut), u = les px d'un centimètre (tous égaux), n = le nombre de centimètres */
function reglePE72(c,x,y,u,n,h=66){ const m=Math.max(22,u*.22); c.fillStyle='#ffe8a3'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.roundRect(x-m,y,n*u+2*m,h,6); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineCap='butt';
  for(let k=0;k<=n*10+.01;k++){ if(k%5&&u<90) continue; c.lineWidth=k%10?2.5:5; c.beginPath(); c.moveTo(x+k*u/10,y+2); c.lineTo(x+k*u/10,y+h*(k%10?k%5?.16:.26:.36)); c.stroke(); } for(let k=0;k<=n;k++) ecrire(c,String(k),x+k*u,y+h*.68,h*.48,'#212529'); ecrire(c,'cm',x+u*.5,y+h*.7,h*.32,'#6c5b1e'); }
/* Une FEUILLE de plan */
function papierPE72(c,x,y,w,h,co='#fff'){ c.fillStyle='rgba(0,0,0,.28)'; c.fillRect(x+8,y+8,w,h); c.fillStyle=co; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke(); }
const BLPE72='#a5d8ff', ORPE72='#ffc078';
/* La GROTTE : parois, stalactites et stalagmites */
function grottePE72(c){ c.fillStyle='#3b3a52'; c.fillRect(0,0,1056,720); c.fillStyle='#1c1b2b'; c.beginPath(); c.ellipse(600,430,390,260,0,0,7); c.fill(); c.fillStyle='#6f6c8a'; c.strokeStyle='#2b2a3d'; c.lineWidth=4; const P=(x,y,w,h)=>{ c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x-w*.1,y+h*.4,x,y+h); c.quadraticCurveTo(x+w*.1,y+h*.4,x+w/2,y); c.closePath(); c.fill(); c.stroke(); }; c.fillRect(0,0,1056,150); for(const [x,w,h] of [[60,80,130],[150,60,90],[380,70,120],[470,90,190],[570,60,110],[660,80,160],[760,60,100],[850,90,200],[950,60,120],[1020,80,160]]) P(x,148,w,h); c.fillStyle='#57546f'; c.fillRect(0,640,1056,90); for(const [x,w,h] of [[500,80,-110],[600,60,-70],[880,90,-140],[980,70,-90]]) P(x,644,w,h); }
/* Le casque de spéléologue et sa lampe (repère de margo) */
const casquePE72=c=>{ c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d00'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-206); c.quadraticCurveTo(-24,-254,16,-254); c.quadraticCurveTo(58,-254,60,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(34,-238,24,22,5); c.fill(); c.fillStyle='#fff9c4'; c.beginPath(); c.arc(60,-227,9,0,7); c.fill(); };
/* Le plan d'une GALERIE, de x à x + n × u : parois irrégulières, longueur exacte */
function galeriePE72(c,x,y,u,n,h){ const L=n*u, k=24; c.fillStyle='#e9d8b4'; c.strokeStyle='#7a5a2b'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); for(let i=0;i<=k;i++) c.lineTo(x+L*i/k,y+(i%k?h*.09*Math.sin(i*2.1):0)); for(let i=k;i>=0;i--) c.lineTo(x+L*i/k,y+h+(i%k?h*.08*Math.sin(i*1.7+1):0)); c.closePath(); c.fill(); c.stroke(); }

FILMS['echelle-en-vrai']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.88,'01-question':19.88,'01b-reponse':9.57,'02-commentaire':8.465,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['echelle-en-vrai'];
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
  const finTitre=m0('Casque')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE72(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formulePE72(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ grottePE72(c); const s=1.6, X=240, Y=655, lx=X+60*s, ly=Y-227*s, g=c.createLinearGradient(lx,ly,1000,ly); g.addColorStop(0,'rgba(255,244,180,.75)'); g.addColorStop(1,'rgba(255,244,180,0)'); const b=14*Math.sin(T*1.5); c.fillStyle=g; c.beginPath(); c.moveTo(lx,ly); c.lineTo(1010,250+b); c.lineTo(1010,560+b); c.closePath(); c.fill(); margoPE72(c,X,Y,s,{mains:[[-10,-100],[84,-116]],apres:casquePE72}); if(T>=m0('plan')){ c.save(); c.translate(X+60*s,Y-112*s); c.rotate(-.08); papierPE72(c,-62,-52,150,112); galeriePE72(c,-46,-22,16,7,26); c.restore(); c.fillStyle='#7cc242'; c.beginPath(); c.arc(X+84*s,Y-92*s,14,0,7); c.fill(); } et(m0('Casque'),'un casque',170,65,50,ORANGE); et(m0('lampe'),'une lampe',500,65,50,ROSE); et(m0('plan'),'le plan',800,65,50,BLEU); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ const u=104, x0=60; et(mc('toi'),`À toi${NBSP}!`,200,66,58,ORANGE); fo([[mc('toi'),'1 cm',BLEU],[mc('toi'),'  →  '],[mc('toi'),'20 m',ORANGE]],700,66,60); papierPE72(c,20,150,1016,270); galeriePE72(c,x0,195,u,9,100); if(T>=mc('mesure')) reglePE72(c,x0,318,u,9,74); et(mc('neuf'),`la galerie${NBSP}: 9 cm`,XG,500,62,BLEU); et(mc('Et'),`et en vrai${NBSP}?`,XG,632,66,ROSE,{lueur:1}); tab.maj(); return; }
    const u=132, x0=66; if(!enR){ papierPE72(c,20,24,1016,262); galeriePE72(c,x0,62,u,7,100); if(T>=mq('mesure')) reglePE72(c,x0,184,u,7,76); fo([[mq('un'),'1 cm',BLEU],[mq('représente'),'  →  '],[mq('vingt'),'20 m',ORANGE]],262,385,60); et(mq('sept'),`la galerie${NBSP}: 7 cm`,790,385,52,BLEU); et(mq('Et'),`combien mesure la galerie, en vrai${NBSP}?`,XG,575,56,ROSE,{lueur:1,maxW:890}); tab.maj(); return; }
    const t14=mr('cent'); papierPE72(c,20,20,1016,186); galeriePE72(c,x0,48,u,7,50); reglePE72(c,x0,118,u,7,72); barrePE72(c,x0,262,u,[0,1,2,3,4,5,6].map(k=>[1,`20${NBSP}m`,{coul:ORPE72,vu:T>=mr('Sept')+k*.12?1:0}]),{h:78,taille:43}); fo([[mr('Sept'),'7'],[mr('fois'),' × '],[mr('vingt'),'20'],[t14,' = 140 m',VERT]],XG,425,98,{lueur:T>=t14&&T<mr('ajoute')-.3?1:0});
    et(mr('ajoute'),'✗ A : 20 + 7',250,615,54,ROUGE); et(mr('calcule'),T>=mr('oublie')?['✗ B : 7 × 2,','le zéro oublié']:'✗ B : 7 × 2',780,610,50,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('1 cm → 20 m',[mq('un'),mq('un'),mq('représente'),mq('vingt'),mq('mètres')]),phraseE('La galerie : 7 cm.',[mq('La'),mq('galerie'),mq('galerie'),mq('sept'),mq('sept')]),phraseE(`Et en vrai${NBSP}?`,[mq('Et'),mq('en'),mq('vrai')])];
  const rep=[phraseE('7 × 20 = 140',[mr('Sept'),mr('fois'),mr('vingt'),mr('cent'),mr('cent')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien mesure<br>la galerie${NBSP}?`,ardoiseMini([["7 cm","#ffd43b"],["→ ? m","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La spéléologie",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["27 m","14 m","140 m"]),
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
