/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — SHORT 70 : « Les fléchettes » (micro pourcentage_defi), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-defi-short.json.
   13 fléchettes réussies sur 20 : A 13 %, B 65 %, C 26 % → B (× 5 sur les deux nombres : 65 sur 100). ✗ A : 13 sur 100 ; ✗ C : × 2. À toi : 7 sur 10.
   13 fléchettes dans la cible, 7 à côté. Ceinture blanche. Dessins propres à l'épisode (suffixe PE70).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE70(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE70(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE70(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE70(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE70(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE70(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE70(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE70(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La CIBLE : (x, y) = le centre, r = le rayon */
function ciblePE70(c,x,y,r){ c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); for(let k=0;k<20;k++){ c.fillStyle=k%2?'#f3e3c8':'#343a40'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.88,k*Math.PI/10,(k+1)*Math.PI/10); c.closePath(); c.fill(); } for(const q of [.88,.55]){ for(let k=0;k<20;k++){ c.strokeStyle=k%2?'#2f9e44':'#e03131'; c.lineWidth=r*.07; c.beginPath(); c.arc(x,y,r*(q-.035),k*Math.PI/10,(k+1)*Math.PI/10); c.stroke(); } } c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y,r*.14,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y,r*.065,0,7); c.fill(); }
/* Une FLÉCHETTE plantée en (x, y), s = l'échelle ; k = la couleur des ailettes */
function flechettePE70(c,x,y,s,k){ c.save(); c.translate(x,y); c.rotate(.62); c.scale(s,s); c.strokeStyle='#e9ecef'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-16); c.stroke(); c.strokeStyle='#f8c537'; c.lineWidth=8; c.beginPath(); c.moveTo(0,-20); c.lineTo(0,-44); c.stroke(); c.fillStyle=k; c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-46); c.lineTo(-13,-62); c.lineTo(-13,-84); c.lineTo(0,-74); c.lineTo(13,-84); c.lineTo(13,-62); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Les points plantés, en rayons de cible : 13 dedans, 7 à côté */
const DEDANSPE70=[[-.52,-.5],[0,-.7],[.5,-.46],[-.74,-.02],[-.3,-.18],[.14,-.3],[.7,.06],[-.5,.4],[-.06,.16],[.36,.2],[.06,.56],[.5,.62],[-.22,.78]], DEHORSPE70=[[-1.26,-.62],[-1.34,.3],[-1.12,.86],[1.2,-.7],[1.34,-.04],[1.22,.6],[.72,1.06]];
function planteesPE70(c,x,y,r,s,a=13,b=7){ for(let k=0;k<b;k++) flechettePE70(c,x+DEHORSPE70[k][0]*r,y+DEHORSPE70[k][1]*r,s,'#adb5bd'); for(let k=0;k<a;k++) flechettePE70(c,x+DEDANSPE70[k][0]*r,y+DEDANSPE70[k][1]*r,s,'#4dabf7'); }
/* La SALLE de jeux */
function sallePE70(c){ c.fillStyle='#6b4a7a'; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.05)'; for(let k=0;k<9;k++) c.fillRect(k*128,0,64,620); c.fillStyle='#a8743f'; c.fillRect(0,620,1056,100); c.fillStyle='#4a2d12'; c.fillRect(0,610,1056,14); }
/* « a sur b » devient « A sur B », une flèche « × k » sur CHAQUE nombre ; (x, y) = le milieu ; ts = [a et b, B, la flèche de droite, la flèche de gauche, A] */
function doublePE70(c,T,x,y,a,b,A,B,k,ts,maj=0){ const l=190, h=112, P=(t,s,X,Y,q)=>{ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(X-l/2,Y-h/2,l,h,18); c.fill(); c.stroke(); if(T>=t) ecrire(c,s,X,Y+4,86*Math.min(1.12,zoom(T,t,.4)),q); }; const y1=y-112, y2=y+112; if(maj){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-l-64,y2-h/2-16,2*l+128,h+32,24); c.fill(); } P(ts[0],a,x-148,y1,'#1c7ed6'); P(ts[0],b,x+148,y1,'#212529'); P(ts[4],A,x-148,y2,'#2b8a3e'); P(ts[1],B,x+148,y2,'#212529'); ecrire(c,'sur',x,y1+2,56,'#f8f9fa'); ecrire(c,'sur',x,y2+2,56,'#f8f9fa');
  for(const [s,t] of [[1,ts[2]],[-1,ts[3]]]) if(T>=t){ const X=x+s*250; c.strokeStyle='#ffa94d'; c.fillStyle='#ffa94d'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(X,y1+6); c.quadraticCurveTo(X+s*64,y,X+s*10,y2-14); c.stroke(); c.beginPath(); c.moveTo(X-s*4,y2+6); c.lineTo(X+s*2,y2-34); c.lineTo(X+s*36,y2-14); c.closePath(); c.fill(); ecrire(c,'× '+k,X-s*46,y+2,64,'#ffd8a8'); } }

FILMS['pourcentage-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.65, '01-question':17.145, '01b-reponse':15.69, '02-commentaire':7.86, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage-defi'];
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
  const finTitre=m0("J'ai")-.08, BONNE='B', PC=NBSP+'%';

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE70(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE70(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : × 5 sur les deux nombres */
      ardoise(c); const t=mr('Cent'), tf=mr('soixante-cinq'), tA=R('A'); doublePE70(c,T,400,185,'13','20','65','100',5,[r,t,mr('cinq'),mr('cinq',2),tf],T>=tf&&T<tA?1:0); et(tf+.6,'65'+PC,890,297,94,VERT,{lueur:T<tA?1:0}); et(tA,'✗ A : 13 sur 100',290,565,56,ROUGE); et(R('C'),'✗ C : × 2',795,565,60,ROUGE); tab.maj(); return; }
    sallePE70(c);
    if(T>=com){ ciblePE70(c,XC,350,180); planteesPE70(c,XC,350,180,.8,7,3); et(mc('toi'),`À toi${NBSP}!`,150,80,62,ORANGE); et(mc('sept'),'7 sur 10 = ? %',XC,635,96,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ ciblePE70(c,690,300,205); planteesPE70(c,690,300,205,.86); margoPE70(c,200,655,1.65,{mains:[[-48,-96],[70,-128]]}); et(m0('vingt'),'20 fléchettes',225,62,54,BLEU); et(m0('treize'),'13 dans la cible',690,655,58,VERT,{lueur:1}); tab.maj(); return; }
    ciblePE70(c,270,320,155); planteesPE70(c,270,320,155,.72); et(mq('Treize'),'13 sur 20',795,200,80,BLEU); et(mq('Quel'),'? % de réussite',795,430,52,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Quel pourcentage',mq('Quel'),mq('pourcentage')),ph(`de réussite${NBSP}?`,mq('de'),mq('réussite'))], choix=['13'+PC,'65'+PC,'26'+PC];
  const rep=[ph('5 × 20 = 100',mr('cinq'),mr('fois'),mr('vingt'),mr('vingt')+.1,mr('vingt')+.2),ph('5 × 13 = 65',mr('treize'),mr('par'),mr('cinq',2),mr('soixante-cinq')-.1,mr('soixante-cinq'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`13 sur 20&nbsp;:<br>quel pourcentage&nbsp;?`,ardoiseMini([['13 sur 20','#ffd43b'],['= ? %','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les fléchettes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
