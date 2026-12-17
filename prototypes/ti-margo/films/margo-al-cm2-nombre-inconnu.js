/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 60 : « Le BMX », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-nombre-inconnu-short.json.
   4 tours + 150 m = 1 350 m : A 1 200 m (les 4 tours), B 300 m, C 1 500 m (1 350 + 150) → B. À toi : 2 tours + 100 m = 900 m.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AL60).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL60(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL60(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL60(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL60(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL60(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL60(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAL60(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
function barreAL60(c,x,y,u,parts,{h=84,nom='',taille=52,tn=44}={}){ let xx=x; if(nom) texteAL60(c,nom,x,y-h/2-tn*.7,tn,'#f8f9fa');
  for(const [n,txt,{coul='#74c0fc',pointille=0,vu=1}={}] of parts){ const w=n*u; if(vu>0){ c.save(); c.globalAlpha=Math.min(1,vu); c.fillStyle=pointille?'rgba(255,192,120,.2)':coul; c.strokeStyle=pointille?'#ffc078':'#f8f9fa'; c.lineWidth=4; c.lineJoin='round'; if(pointille) c.setLineDash([14,9]); c.beginPath(); c.rect(xx,y-h/2,w,h); c.fill(); c.stroke(); c.setLineDash([]);
      if(txt){ const t=Math.min(taille,(w-14)/texteAL60(c,txt,0,0,1,'','',false)), l=texteAL60(c,txt,0,0,t,'','',false); texteAL60(c,txt,xx+w/2-l/2,y+t*.04,t,pointille?'#ffc078':'#212529'); } c.restore(); } xx+=w; } return xx; }
/* L'ACCOLADE d'une barre, de x0 à x1, pointe vers le bas (s = 1) ou vers le haut (s = -1), avec son texte */
function accoladeAL60(c,x0,x1,y,txt,taille=48,coul='#ffe066',s=1){ const m=(x0+x1)/2, r=16; c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+s*r,x0+r,y+s*r); c.lineTo(m-r,y+s*r); c.quadraticCurveTo(m,y+s*r,m,y+s*r*2); c.quadraticCurveTo(m,y+s*r,m+r,y+s*r); c.lineTo(x1-r,y+s*r); c.quadraticCurveTo(x1,y+s*r,x1,y); c.stroke(); ecrire(c,txt,m,y+s*(r*2+taille*.68),taille,coul); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL60(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La PISTE de bosses */
function pisteAL60(c){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,720); c.fillStyle='#fff'; for(const [x,y] of [[860,330],[910,315],[962,332]]){ c.beginPath(); c.arc(x,y,30,0,7); c.fill(); } c.fillStyle='#8ccf7e'; c.beginPath(); c.moveTo(0,470); c.quadraticCurveTo(300,390,560,460); c.quadraticCurveTo(820,520,1056,430); c.lineTo(1056,720); c.lineTo(0,720); c.fill(); c.fillStyle='#b97a45'; c.strokeStyle='#8f5a2e'; c.lineWidth=6; c.beginPath(); c.moveTo(-10,690); c.quadraticCurveTo(70,670,150,560); c.quadraticCurveTo(195,515,240,570); c.quadraticCurveTo(310,680,420,680); c.lineTo(640,680); c.quadraticCurveTo(740,670,810,570); c.quadraticCurveTo(855,520,900,575); c.quadraticCurveTo(970,670,1070,650); c.lineTo(1070,730); c.lineTo(-10,730); c.closePath(); c.fill(); c.stroke(); }
/* Le VÉLO de BMX et Ti Margo debout sur les pédales : (x, y) = le sol sous le pédalier ; a = l'angle */
function bmxAL60(c,x,y,s,a,T){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(a); c.lineCap='round'; c.lineJoin='round'; for(const X of [-92,98]){ c.strokeStyle='#212529'; c.lineWidth=13; c.beginPath(); c.arc(X,-50,44,0,7); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=2.5; for(let k=0;k<6;k++){ const q=T*7+k*Math.PI/6; c.beginPath(); c.moveTo(X-Math.cos(q)*38,-50-Math.sin(q)*38); c.lineTo(X+Math.cos(q)*38,-50+Math.sin(q)*38); c.stroke(); } }
  c.strokeStyle='#1c7ed6'; c.lineWidth=11; c.beginPath(); c.moveTo(-92,-50); c.lineTo(0,-52); c.lineTo(-30,-112); c.lineTo(-92,-50); c.moveTo(0,-52); c.lineTo(74,-122); c.lineTo(-30,-108); c.moveTo(98,-50); c.lineTo(68,-140); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=10; c.beginPath(); c.moveTo(-48,-120); c.lineTo(-14,-118); c.moveTo(68,-138); c.lineTo(60,-172); c.lineTo(78,-178); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.arc(0,-52,14,0,7); c.fill(); c.lineWidth=8; c.beginPath(); c.moveTo(-24,-48); c.lineTo(26,-54); c.stroke();
  margoAL60(c,-6,-50,.98,{acc:6,pieds:[[-20,0],[24,-2]],mains:[[70,-128],[84,-132]],apres:casqueAL60}); c.restore(); }
/* Le casque intégral, posé sur la tête (repère de margo) */
const casqueAL60=c=>{ c.fillStyle='#e03131'; c.strokeStyle='#7a1010'; c.lineWidth=4; c.beginPath(); c.moveTo(-34,-150); c.quadraticCurveTo(-46,-232,14,-238); c.quadraticCurveTo(76,-236,70,-166); c.lineTo(76,-140); c.quadraticCurveTo(40,-118,-10,-126); c.quadraticCurveTo(-30,-130,-34,-150); c.closePath(); c.moveTo(56,-196); c.quadraticCurveTo(54,-222,16,-220); c.quadraticCurveTo(-22,-220,-22,-194); c.quadraticCurveTo(-16,-172,16,-172); c.quadraticCurveTo(52,-172,56,-196); c.fill('evenodd'); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.moveTo(34,-234); c.lineTo(104,-232); c.lineTo(66,-212); c.closePath(); c.fill(); c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [34,46,58]){ c.beginPath(); c.moveTo(k,-154); c.lineTo(k+2,-140); c.stroke(); } };

FILMS['nombre-inconnu']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.95,'01-question':13.685,'01b-reponse':13.5,'02-commentaire':8.88,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['nombre-inconnu'];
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
  const finTitre=m0('BMX')-.2;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL60(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL60(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ pisteAL60(c); const v=Math.sin(T*1.7), x=525+30*v; bmxAL60(c,x,558-38*Math.abs(Math.cos(T*1.7)),1.32,-.16+.1*v,T); et(m0('quatre'),'4 tours de piste',225,70,50,VERT,{maxW:420}); et(m0('cent'),`+ 150${NBSP}m`,690,70,50,ORANGE); et(m0('Mille'),`1${NBSP}350${NBSP}m en tout`,820,180,50,BLEU,{lueur:1,maxW:430}); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); const J='#ffe066';
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,66,58,ORANGE); const t2=mc('deux'), tc=mc('cent'); barreAL60(c,78,240,1,[[400,'?',{coul:J,vu:T>=t2?1:0}],[400,'?',{coul:J,vu:T>=t2?1:0}],[100,'100 m',{vu:T>=tc?1:0}]],{h:110,taille:70}); if(T>=mc('neuf')) accoladeAL60(c,78,978,305,`900${NBSP}m`,70); fo([[t2,'2 tours'],[tc,` + 100${NBSP}m`],[mc('neuf'),` = 900${NBSP}m`]],XG,495,58); et(mc('Combien'),`combien mesure un tour${NBSP}?`,XG,635,58,ROSE,{lueur:1}); tab.maj(); return; }
    const t3=enR?mr('trois',2):1e9, tm=enR?mr('moins'):1e9, B=y=>{ barreAL60(c,40,y,.72,[...[0,1,2,3].map(()=>[300,T>=t3?`300${NBSP}m`:'?',{coul:J}]),[150,`150${NBSP}m`,{pointille:T>=tm?1:0}]],{h:104,taille:64}); };
    if(!enR){ B(235); accoladeAL60(c,40,1012,297,`1${NBSP}350${NBSP}m`,66); fo([[0,`4 × ? + 150 = 1${NBSP}350`]],XG,78,70); et(mq('Combien'),`combien mesure un tour${NBSP}?`,XG,560,64,ROSE,{lueur:1}); tab.maj(); return; }
    B(80); const a=enR&&mr('mille',2); accoladeAL60(c,40,T>=tm?904:1012,142,T<tm?`1${NBSP}350${NBSP}m`:T>=a?`1${NBSP}200${NBSP}m`:'?',54); fo([[mr('Mille'),`1${NBSP}350`],[tm,' − '],[mr('cent',2),'150'],[a,` = 1${NBSP}200`,ORANGE]],XG,330,72); fo([[mr('Divisé'),`1${NBSP}200 ÷ `],[mr('quatre'),'4'],[t3,` = 300${NBSP}m`,VERT]],XG,470,72,{lueur:T>=t3&&T<mr('donne')-.2?1:0});
    et(mr('donne'),'✗ A : les 4 tours',270,625,48,ROUGE,{maxW:480}); et(mr('ajoute'),`✗ C : 1${NBSP}350 + 150`,790,625,48,ROUGE,{maxW:480});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Combien mesure',[mq('Combien'),mq('mesure')]),phraseE(`un tour${NBSP}?`,[mq('un'),mq('tour')])];
  const rep=[phraseE(`1${NBSP}200 ÷ 4 = 300`,[mr('Divisé'),mr('Divisé'),mr('quatre'),mr('trois',2),mr('trois',2)])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien mesure<br>un tour${NBSP}?`,ardoiseMini([["4 tours","#ffd43b"],["+ 150 mètres","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le BMX",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["1 200 m","300 m","1 500 m"]),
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
