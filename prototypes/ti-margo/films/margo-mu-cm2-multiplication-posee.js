/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 23 : « Le colibri » (micro multiplication_posee), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplication-posee-short.json.
   53 battements par seconde pendant 24 secondes : 53 × 24. A 1 262, B 318, C 1 272 → C (212 + 1 060). ✗ A : une retenue oubliée ; ✗ B : le 0 oublié. À toi : 10 secondes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU23).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU23(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU23(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU23(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU23(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU23(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU23(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU23(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La MULTIPLICATION POSÉE, chiffre par chiffre, au rythme de la voix : xU = le milieu de la colonne des unités, y0 = le milieu de la 1re rangée, t = la hauteur des chiffres ;
   els = [[instant, 'signe', colonne (0 = unités, 1 = dizaines…), rangée, {coul, k (échelle), fin (instant où il s'efface), vers (colonne), dy}], …] ; barres = [[instant, rangée sous laquelle elle passe], …] ; n = nombre de colonnes ;
   prises = [[t0, t1, colonne, rangée haute, rangée basse], …] : les chiffres que l'on multiplie s'éclairent */
function poseeMU23(c,T,xU,y0,t,els,{barres=[],n=4,prises=[]}={}){ const p=t*.76, X=k=>xU-k*p, Y=r=>y0+r*t*1.04;
  for(const [a,b,k,r0,r1] of prises) if(T>=a&&T<b){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X(k)-p*.5,Y(r0)-t*.5,p,(r1-r0)*t*1.04+t,t*.16); c.fill(); }
  for(const [a,r] of barres) if(T>=a){ const u=Math.min(1,(T-a)/.35); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t*.065); c.lineCap='round'; c.beginPath(); c.moveTo(X(n-1)-p*.5,Y(r)+t*.53); c.lineTo(X(n-1)-p*.5+n*p*u,Y(r)+t*.53); c.stroke(); }
  for(const [a,s,k,r,{coul=CRAIE.blanc,k:e=1,fin=1e9,dy=0}={}] of els) if(T>=a&&T<fin+.5){ c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.5); ecrire(c,s,X(k),Y(r)+dy*t,t*e*Math.min(1.25,zoom(T,a,.45)),coul); c.restore(); }
  return {X,Y}; }
/* Les chiffres d'un nombre rangés dans la posée, des unités vers la gauche ; pas = l'écart entre deux chiffres (0 : tous ensemble) */
const nombreMU23=(t,s,r,o={},pas=0)=>[...s].reverse().map((ch,k)=>[t+k*pas,ch,k,r,o]);
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoMU23(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Un COLIBRI vert qui vole sur place, le bec à droite : (x, y) = le centre du corps, ≈ 330 px de long à s = 1 ; les ailes sont floues */
function colibriMU23(c,x,y,s,T){ c.save(); c.translate(x,y+Math.sin(T*2.2)*7); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const V='#12b886', VF='#087f5b';
  const aile=(a0,a1,l)=>{ for(let k=0;k<9;k++){ const a=a0+(a1-a0)*k/8; c.save(); c.translate(-12,-26); c.rotate(a); c.fillStyle=`rgba(134,176,196,${.16+.12*Math.abs(Math.sin(T*23+k))})`; c.beginPath(); c.ellipse(0,-l/2,23,l/2,0,0,7); c.fill(); c.restore(); } };
  aile(-.95,.35,150); c.fillStyle=VF; c.beginPath(); c.moveTo(-56,34); c.lineTo(-146,96); c.lineTo(-112,102); c.lineTo(-100,124); c.lineTo(-32,58); c.closePath(); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.moveTo(-76,60); c.quadraticCurveTo(-62,-34,30,-60); c.quadraticCurveTo(66,-30,42,16); c.quadraticCurveTo(4,74,-76,60); c.fill(); c.stroke(); c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-60,58); c.quadraticCurveTo(14,50,44,-6); c.quadraticCurveTo(30,64,-60,58); c.fill();
  c.fillStyle='#e64980'; c.beginPath(); c.ellipse(45,-32,27,23,.5,0,7); c.fill(); c.fillStyle=V; c.beginPath(); c.arc(46,-60,34,0,7); c.fill(); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.moveTo(78,-60); c.quadraticCurveTo(120,-64,164,-54); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(56,-66,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(58,-69,2.6,0,7); c.fill(); aile(-.5,.8,132); c.restore(); }
/* La FLEUR rouge en trompette, tournée vers la gauche : (x, y) = le bord de la corolle ; yBas = le pied */
function fleurRougeMU23(c,x,y,s,yBas){ c.strokeStyle='#2f9e44'; c.lineWidth=13*s; c.lineCap='round'; c.beginPath(); c.moveTo(x+118*s,y+6*s); c.quadraticCurveTo(x+200*s,y+60*s,x+150*s,yBas); c.stroke(); c.fillStyle='#37b24d'; for(const [a,b,r] of [[200,190,.7],[120,250,-.7]]){ c.beginPath(); c.ellipse(x+a*s,y+b*s,70*s,24*s,r,0,7); c.fill(); }
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=5*s; c.beginPath(); c.moveTo(x,y-64*s); c.quadraticCurveTo(x+50*s,y-18*s,x+126*s,y-14*s); c.lineTo(x+126*s,y+22*s); c.quadraticCurveTo(x+50*s,y+26*s,x,y+66*s); c.closePath(); c.fill(); c.stroke(); for(const d of [-52,-18,18,52]){ c.beginPath(); c.ellipse(x-4*s,y+d*s,24*s,21*s,0,0,7); c.fill(); c.stroke(); } c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(x+3*s,y,13*s,36*s,0,0,7); c.fill(); }
/* Le JARDIN : ciel clair, feuillage doux */
function jardinMU23(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#d6f0ff'); g.addColorStop(1,'#f1fbe4'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='#cdebb0'; for(let k=0;k<8;k++){ c.beginPath(); c.arc(k*155-10,600-(k%3)*26,105,0,7); c.fill(); } c.fillRect(0,600,1056,45); c.fillStyle='#a9d98a'; c.fillRect(0,640,1056,80); }

FILMS['multiplication-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.955, '01-question':18.275, '01b-reponse':14.935, '02-commentaire':5.94, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplication-posee'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Un')-.08, BONNE='C', RET={coul:CRAIE.faux,k:.52,dy:.1}, OK={coul:CRAIE.ok};

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU23(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU23(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 53 × 24 posé */
      ardoise(c); const t=mr('Cinquante-trois'), a=mr('deux'), t2=mr('Cinquante-trois',2), b=mr('mille'), ts=mr('tout')-.2, tf=mr('mille',2), tB=R('B'), tA=R('A');
      poseeMU23(c,T,320,130,96,[...nombreMU23(r,'53',0),...nombreMU23(r,'24',1),[r,'×',2.9,1,{coul:CRAIE.jaune}],[a-.4,'1',1,-1,{...RET,fin:t2}],...nombreMU23(a,'212',2,{coul:CRAIE.r1},.2),[t2+.2,'0',0,3,{coul:CRAIE.faux}],...[...'106'].reverse().map((ch,k)=>[b+k*.2,ch,k+1,3,{coul:CRAIE.r0}]),[ts,'+',3.8,3,{coul:CRAIE.jaune,k:.85}],...nombreMU23(tf,'1272',4,OK,.2)],{n:4,barres:[[r,1],[ts,3]],prises:[[t,a+.7,0,1,1],[t2,b+.7,1,1,1]]});
      li([[t,'53 × 4'],[a,' = 212']],745,82,72,{coul:ORANGE,maxW:560}); li([[t2,'53 × 20'],[b,` = 1${NBSP}060`]],745,203,72,{coul:BLEU,maxW:560}); li([[ts,`212 + 1${NBSP}060`]],745,324,72,{maxW:560}); li([[tf,'= '],[tf,`1${NBSP}272`,VERT]],745,456,92,{lueur:T<tB?1:0});
      et(tB,'✗ B : le 0 oublié',255,640,50,ROUGE,{maxW:450}); et(tA,['✗ A : une','retenue oubliée'],760,622,50,ROUGE); tab.maj(); return; }
    jardinMU23(c);
    if(T<q){ fleurRougeMU23(c,800,330,1.15,720); colibriMU23(c,600,372,1.05,T); margoMU23(c,205,700,1.75,{mains:[[-38,-84],[58,-118]],ouverte:1}); et(m0('cinquante-trois'),'53 battements par seconde',XC,80,64,ORANGE,{lueur:1,maxW:1000}); tab.maj(); return; }
    if(T>=com){ fleurRougeMU23(c,760,430,1.1,720); colibriMU23(c,560,470,1.05,T); et(mc('toi'),`À toi${NBSP}!`,180,80,60,ORANGE); et(mc('dix'),'10 secondes',660,80,62,BLEU); li([[mc('dix'),'53 × 10 = ?',ROSE]],XC,225,100,{lueur:1}); tab.maj(); return; }
    fleurRougeMU23(c,760,450,1.1,720); colibriMU23(c,560,490,1.05,T); et(q+.1,'53 par seconde',270,80,56,ORANGE); et(mq('vingt-quatre'),'24 secondes',790,80,60,BLEU); if(T>=mq('Combien')) li([[mq('Combien'),'53 × 24 = ?',ROSE]],XC,235,110,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien de',mq('Combien'),mq('de')),ph(`battements${NBSP}?`,mq('battements'))], choix=[`1${NBSP}262`,'318',`1${NBSP}272`];
  const rep=[ph(`212 + 1${NBSP}060`,mr('deux'),mr('mille'),mr('mille')),ph(`= 1${NBSP}272`,mr('mille',2))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`53 battements d’ailes<br>par seconde&nbsp;!`,ardoiseMini([['53 × 24','#ffd43b'],['= ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le colibri",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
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
