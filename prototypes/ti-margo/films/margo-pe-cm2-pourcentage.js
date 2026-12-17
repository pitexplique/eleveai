/* ============================================================
   Série Ti Margo, pourcentages et échelles CM2 (lot 8 de la fin du CM2) — SHORT 66 : « La méduse » (micro pourcentage_comprendre), 18/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-pe-cm2-pourcentage-short.json.
   Une méduse : environ 95 % d'eau ; le reste ? A 15 %, B 95 %, C 5 % → C (100 − 95). ✗ A : 95 + 15 = 110 ; ✗ B : l'eau. À toi : une pastèque, 92 % d'eau.
   Grille de 10 × 10 cases exactes. Ceinture blanche. Dessins propres à l'épisode (suffixe PE66).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function textePE66(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function lignePE66(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>textePE66(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) textePE66(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqPE66(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>textePE66(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>textePE66(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoPE66(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La GRILLE « sur 100 » : 10 × 10 cases EXACTES ; (x, y) = le coin en haut à gauche, b = le côté d'une case ; coul(i) = la couleur de la case i (0 à 99, ligne par ligne ; null : vide) */
function centPE66(c,x,y,b,coul){ for(let i=0;i<100;i++){ const a=x+(i%10)*b, d=y+Math.floor(i/10)*b, k=coul(i); c.fillStyle=k||'rgba(255,255,255,.1)'; c.fillRect(a,d,b,b); c.strokeStyle='rgba(20,30,40,.55)'; c.lineWidth=Math.max(1.2,b*.045); c.strokeRect(a,d,b,b); } c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineJoin='round'; c.strokeRect(x,y,10*b,10*b); }
/* Ti Margo porte : le MASQUE et le TUBA (à passer dans « apres ») */
function masquePE66(d){ d.strokeStyle='#e8590c'; d.lineWidth=9; d.lineCap='round'; d.beginPath(); d.moveTo(-34,-168); d.quadraticCurveTo(-44,-200,-40,-250); d.stroke(); d.fillStyle='rgba(165,216,255,.45)'; d.strokeStyle='#1864ab'; d.lineWidth=7; d.beginPath(); d.roundRect(-24,-218,80,44,18); d.fill(); d.stroke(); }
/* La MÉDUSE : (x, y) = le milieu du bord de l'ombrelle, r = le rayon ; T = elle ondule */
function medusePE66(c,x,y,r,T){ const p=1+.05*Math.sin(T*2.2); c.save(); c.translate(x,y); c.lineCap='round'; c.lineJoin='round'; for(let k=0;k<9;k++){ const a=(k-4)/4*r*.82; c.strokeStyle=k%2?'rgba(255,200,230,.8)':'rgba(255,255,255,.75)'; c.lineWidth=r*.045; c.beginPath(); c.moveTo(a,0); for(let j=1;j<=8;j++) c.lineTo(a+Math.sin(T*2+j*.8+k)*r*.07,j*r*.17*(1.1-.06*Math.abs(k-4))); c.stroke(); } for(const a of [-.3,0,.3]){ c.strokeStyle='rgba(255,170,215,.85)'; c.lineWidth=r*.13; c.beginPath(); c.moveTo(a*r,-r*.05); for(let j=1;j<=5;j++) c.lineTo(a*r+Math.sin(T*1.7+j*1.1+a*5)*r*.09,j*r*.17); c.stroke(); }
  c.scale(p,2-p); c.fillStyle='rgba(240,225,255,.62)'; c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=r*.04; c.beginPath(); c.moveTo(-r,0); c.bezierCurveTo(-r*1.02,-r*1.12,r*1.02,-r*1.12,r,0); for(let k=0;k<6;k++){ const a=r-k*r/3; c.quadraticCurveTo(a-r/6,r*.14,a-r/3,0); } c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(230,120,190,.75)'; c.lineWidth=r*.05; for(const [a,b] of [[-.34,-.4],[.34,-.4],[0,-.54],[0,-.26]]){ c.beginPath(); c.ellipse(a*r,b*r,r*.15,r*.1,0,0,7); c.stroke(); } c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-r*.5,-r*.5,r*.12,r*.2,.7,0,7); c.fill(); c.restore(); }
/* Le FOND DE LA MER */
function merPE66(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#3aa7dd'); g.addColorStop(1,'#0b4f86'); c.fillStyle=g; c.fillRect(0,0,1056,720); c.fillStyle='rgba(255,255,255,.07)'; for(const a of [120,400,720]){ c.beginPath(); c.moveTo(a,0); c.lineTo(a+110,0); c.lineTo(a-40,720); c.lineTo(a-210,720); c.closePath(); c.fill(); } c.fillStyle='#e0c489'; c.beginPath(); c.moveTo(0,660); c.quadraticCurveTo(260,630,520,664); c.quadraticCurveTo(800,696,1056,650); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); c.lineWidth=13; c.lineCap='round'; for(const [a,h,k] of [[40,120,'#2f9e44'],[78,84,'#51a84b'],[985,130,'#2f9e44'],[1022,90,'#51a84b']]){ c.strokeStyle=k; c.beginPath(); c.moveTo(a,680); for(let j=1;j<=6;j++) c.lineTo(a+Math.sin(T*1.5+j*.9+a)*10,680-h*j/6); c.stroke(); } c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; for(const [a,v,r] of [[200,40,8],[560,55,6],[900,47,9],[720,36,5]]){ c.beginPath(); c.arc(a+Math.sin(T+a)*8,620-((T*v+a)%600),r,0,7); c.stroke(); } }
/* Une tranche de PASTÈQUE : (x, y) = le milieu du haut, r = le rayon */
function pastequePE66(c,x,y,r){ for(const [k,q] of [['#2b8a3e',1],['#d3f9d8',.9],['#f03e3e',.83]]){ c.fillStyle=k; c.beginPath(); c.arc(x,y,r*q,0,Math.PI); c.closePath(); c.fill(); } c.strokeStyle='#1b5e2a'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,Math.PI); c.closePath(); c.stroke(); c.fillStyle='#212529'; for(const [a,b] of [[-.55,.2],[-.28,.2],[0,.2],[.28,.2],[.55,.2],[-.4,.45],[-.13,.48],[.14,.48],[.4,.45],[0,.7]]){ c.beginPath(); c.ellipse(x+a*r,y+b*r,r*.022,r*.042,0,0,7); c.fill(); } }

FILMS['pourcentage']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':5.095, '01-question':17.965, '01b-reponse':10.96, '02-commentaire':9.645, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['pourcentage'];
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
  const finTitre=m0('Regarde')-.08, BONNE='C', PC=NBSP+'%', EAU='#4dabf7', RES='#f783ac'; let T0=0;
  const plongeur=(c,x,y,s)=>margoPE66(c,x,y+Math.sin(T0*1.6)*8,s,{a:-.12,mains:[[-44,-70],[66,-128]],pieds:[[-34,6],[14,16]],apres:masquePE66});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqPE66(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>lignePE66(c,T,parts,x,y,taille,o);
    T0=T;
    if(T>=r&&T<com){ /* la réponse : 100 − 95 = 5 */
      ardoise(c); const t=mr('Cent'), tn=mr('quatre-vingt-quinze'), tf=mr('cinq'), tA=R('A'), tB=R('B'); centPE66(c,60,30,38,i=>T<tn?'#ced4da':i<95?EAU:T>=tf?RES:'#ced4da'); li([[t,'100'],[tn-.1,' − 95',BLEU],[tf,' = '],[tf,'5'+PC,VERT]],748,110,84,{maxW:560,lueur:T>=tf&&T<tA?1:0}); et(tn,"95 cases : l'eau",748,255,54,BLEU); et(tf+.5,'5 cases : le reste',748,365,54,ROSE);
      et(tA,['✗ A : 95 + 15','= 110'],290,585,56,ROUGE); et(tB,"✗ B : l'eau",790,585,56,ROUGE); tab.maj(); return; }
    if(T>=com){ c.fillStyle='#ebfbee'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe3e3'; c.beginPath(); c.arc(528,330,420,0,7); c.fill(); pastequePE66(c,XC,215,290); et(mc('toi'),`À toi${NBSP}!`,160,90,64,ORANGE); et(mc('quatre-vingt-douze'),'92'+PC+" d'eau",700,90,72,BLEU); et(mc('Quel'),'le reste : ? %',XC,615,84,ROSE,{lueur:1}); tab.maj(); return; }
    merPE66(c,T);
    if(T<q){ medusePE66(c,690,300,190,T); plongeur(c,180,600,1.5); et(m0('méduse'),'une méduse',240,80,64,BLEU); tab.maj(); return; }
    medusePE66(c,232,280,150,T); plongeur(c,915,665,1.05); et(mq('quatre-vingt-quinze'),'95'+PC+" d'eau",770,140,84,BLEU); et(mq('Quel'),'le reste : ? %',735,310,70,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Quel pourcentage',mq('Quel'),mq('pourcentage')),ph(`n'est pas de l'eau${NBSP}?`,mq("n'est"),mq('pas'),mq('de'),mq("l'eau"))], choix=['15'+PC,'95'+PC,'5'+PC];
  const rep=[ph('100 − 95 = 5',mr('Cent'),mr('moins'),mr('quatre-vingt-quinze'),mr('cinq'),mr('cinq')+.1),ph('5'+PC+' seulement',mr('cinq')+.2,mr('seulement'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`95&nbsp;% d'eau&nbsp;!<br>Et le reste&nbsp;?`,ardoiseMini([['95 %','#ffd43b'],['reste : ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La méduse",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
