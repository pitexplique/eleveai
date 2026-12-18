/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 65 : « Le paresseux » (micro algebre_defi), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-algebre-defi-short.json.
   Hauteur × 2 + 5 = 41 : A 23 m, B 18 m, C 36 m → B (41 − 5 = 36, 36 ÷ 2 = 18). ✗ A : 5 ajouté ; ✗ C : pas divisé par 2. À toi : × 3, + 2 = 47.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AL65).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL65(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL65(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL65(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL65(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL65(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL65(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL65(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAL65(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La CHAÎNE de calcul : X = le centre des cases, y, w et h = leur taille ; vals = [[t, 'texte', couleur], …] ; ops = [[t, '× 2'], …] écrites au-dessus des flèches ; s = -1 : les flèches reviennent vers la gauche */
function chaineAL65(c,T,X,y,w,h,vals,ops,s=1,coul='#f08c00'){ vals.forEach(([t,v,cv='#212529'],k)=>{ c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(X[k]-w/2,y-h/2,w,h,16); c.fill(); c.stroke(); if(T>=t&&v) ecrire(c,v,X[k],y+h*.03,h*.62*Math.min(1.15,zoom(T,t,.4)),cv); });
  ops.forEach(([t,o],k)=>{ if(T<t) return; const a=X[k]+w/2+12, b=X[k+1]-w/2-12, z=s>0?b:a; c.strokeStyle=c.fillStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(s>0?a:b,y+h*.2); c.lineTo(z-s*16,y+h*.2); c.stroke(); c.beginPath(); c.moveTo(z,y+h*.2); c.lineTo(z-s*26,y+h*.2-17); c.lineTo(z-s*26,y+h*.2+17); c.closePath(); c.fill(); etiqAL65(c,T,t,o,(a+b)/2,y-h*.24,h*.42,'#d9480f'); }); }
/* Le PARESSEUX accroché à un tronc vertical : (x, y) = le milieu du corps, collé à gauche du tronc ; s = 1 : ≈ 230 px de haut ; u = les bras qui avancent (0 → 1) */
function paresseuxAL65(c,x,y,s,u=0){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const P='#a98f6f', F='#5f4a34'; const membre=(x0,y0,x1,y1,x2,y2)=>{ c.strokeStyle=F; c.lineWidth=36; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(x1,y1,x2,y2); c.stroke(); c.strokeStyle=P; c.lineWidth=28; c.stroke(); c.strokeStyle='#f1e3cf'; c.lineWidth=7; for(const k of [-10,0,10]){ c.beginPath(); c.moveTo(x2+2,y2+k); c.quadraticCurveTo(x2+20,y2+k-3,x2+22,y2+k+9); c.stroke(); } };
  membre(10,-50,10,-120-u*10,66,-130-u*20); membre(14,56,10,112,66,96);
  c.fillStyle=P; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.ellipse(-6,6,60,88,.08,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(95,74,52,.55)'; c.lineWidth=4; for(const [a,b] of [[-40,-20],[-18,-6],[-44,20],[-22,36],[-36,56],[6,60],[14,18]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a-5,b+18); c.stroke(); }
  membre(-20,-40,-30,-110+u*8,64,-92+u*10); membre(-18,66,-8,128,64,132);
  c.fillStyle=P; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.arc(-34,-92,48,0,7); c.fill(); c.stroke(); c.fillStyle='#f0ddc0'; c.beginPath(); c.ellipse(-40,-86,36,31,0,0,7); c.fill(); c.fillStyle='#6b4f36'; for(const a of [-1,1]){ c.save(); c.translate(-40+a*19,-90); c.rotate(a*.5); c.beginPath(); c.ellipse(a*3,2,15,9,0,0,7); c.fill(); c.restore(); } c.fillStyle='#fff'; for(const a of [-57,-23]){ c.beginPath(); c.arc(a,-91,6.5,0,7); c.fill(); } c.fillStyle='#212529'; for(const a of [-56,-22]){ c.beginPath(); c.arc(a,-91,4,0,7); c.fill(); } c.fillStyle='#3b2a1c'; c.beginPath(); c.ellipse(-40,-77,9,6,0,0,7); c.fill(); c.strokeStyle='#3b2a1c'; c.lineWidth=4; c.beginPath(); c.arc(-40,-78,17,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* La FORÊT et le grand ARBRE : xT = le milieu du tronc, yS = le sol */
function jungleAL65(c,xT,yS){ const g=c.createLinearGradient(0,0,0,yS); g.addColorStop(0,'#c3ecc9'); g.addColorStop(1,'#eefbe9'); c.fillStyle=g; c.fillRect(0,0,1056,720); for(const [a,w] of [[60,34],[250,26],[430,38],[640,28],[1010,36]]){ c.fillStyle='rgba(120,150,110,.45)'; c.fillRect(a-w/2,0,w,yS+5); } c.fillStyle='#8fc46b'; c.fillRect(0,yS,1056,720-yS); c.fillStyle='#6fa84f'; for(let k=0;k<23;k++){ c.beginPath(); c.moveTo(k*48-10,yS+4); c.lineTo(k*48+12,yS-24-(k%3)*8); c.lineTo(k*48+34,yS+4); c.closePath(); c.fill(); }
  c.fillStyle='#94683f'; c.strokeStyle='#5c3a1a'; c.lineWidth=5; c.beginPath(); c.moveTo(xT-36,-10); c.lineTo(xT-40,yS-30); c.quadraticCurveTo(xT-48,yS+14,xT-92,yS+26); c.lineTo(xT+92,yS+26); c.quadraticCurveTo(xT+48,yS+14,xT+40,yS-30); c.lineTo(xT+36,-10); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(60,35,12,.4)'; c.lineWidth=4; c.beginPath(); for(const [a,b] of [[-14,60],[12,150],[-8,270],[16,380],[-12,480]]){ c.moveTo(xT+a,b); c.lineTo(xT+a+2,b+46); } c.stroke(); c.fillStyle='#4f9d48'; c.strokeStyle='#2b6b2a'; c.lineWidth=4; for(const [a,b,r] of [[120,20,76],[-104,-18,66],[30,-40,84]]){ c.beginPath(); c.arc(xT+a,b,r,0,7); c.fill(); c.stroke(); } }
/* La HAUTEUR : une double flèche verticale */
function hauteurAL65(c,x,y0,y1,coul){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x,y0+14); c.lineTo(x,y1-14); c.stroke(); for(const [y,s] of [[y0,1],[y1,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x-15,y+s*25); c.lineTo(x+15,y+s*25); c.closePath(); c.fill(); } }

FILMS['algebre-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.93, '01-question':18.405, '01b-reponse':13.675, '02-commentaire':9.775, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['algebre-defi'];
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
  const finTitre=m0('Ce')-.08, BONNE='B', M1=NBSP+'m', CX=[110,390,670];
  /* Ti Margo et ses jumelles, le nez en l'air */
  const guetteur=(c,x,y,s)=>margoAL65(c,x,y,s,{mains:[[-14,-178],[58,-186]],a:-.06,apres:d=>{ d.fillStyle='#343a40'; d.strokeStyle='#111'; d.lineWidth=3; for(const ex of [0,36]){ d.beginPath(); d.roundRect(ex-15,-222,30,42,7); d.fill(); d.stroke(); d.fillStyle='#74c0fc'; d.beginPath(); d.ellipse(ex,-222,13,7,0,0,7); d.fill(); d.stroke(); d.fillStyle='#343a40'; } d.fillRect(12,-208,12,12); }});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL65(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL65(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : à l'envers, − 5 puis ÷ 2 */
      ardoise(c); const t=mr('quarante'), tm=mr('moins'), t36=mr('trente-six'), td=mr('moitié'), tf=mr('dix-huit'), tA=R('A'), tC=R('C'); chaineAL65(c,T,[170,528,886],100,190,116,[[tf,'18','#2b8a3e'],[t36,'36'],[r,'41']],[[td,'÷ 2'],[tm,'− 5']],-1,'#ffa94d');
      li([[t,'41'],[tm,' − 5'],[t36,' = 36',BLEU]],262,265,66); li([[td,'36 ÷ 2'],[tf,' = '],[tf,'18'+M1,VERT]],778,265,66,{lueur:T>=tf&&T<tA?1:0}); li([[tf+.9,'18 × 2 + 5 = 41 '],[tf+1.1,'✔',VERT]],XC,415,62); et(tA,'✗ A : 5 ajouté',270,610,56,ROUGE); et(tC,['✗ C : pas divisé','par 2'],790,610,56,ROUGE); tab.maj(); return; }
    const u=.5+.5*Math.sin(T*1.1);
    if(T>=com){ jungleAL65(c,900,620); paresseuxAL65(c,818,400,.84,u); hauteurAL65(c,690,400,622,'#c2255c'); guetteur(c,150,690,1.1); et(mc('toi'),`À toi${NBSP}!`,CX[0]+40,80,56,ORANGE); chaineAL65(c,T,CX,240,138,104,[[mc('sa'),'?','#c2255c'],[1e9,''],[mc('quarante-sept'),'47']],[[mc('triple'),'× 3'],[mc('deux'),'+ 2']]); et(mc('hauteur',2)-.2,'hauteur : ? m',430,395,58,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ jungleAL65(c,760,640); paresseuxAL65(c,650,330-Math.min(26,Math.max(0,T-acc)*3),1.22,u); guetteur(c,190,700,1.55); et(m0('paresseux')-.1,'un paresseux',262,80,60,BLEU); if(T>=m0('hauteur')-.2) hauteurAL65(c,470,315,642,'#c2255c'); et(m0('hauteur'),'? m',356,584,58,ROSE,{lueur:1}); tab.maj(); return; }
    jungleAL65(c,900,640); paresseuxAL65(c,818,400,.84,u); if(T>=mq('hauteur')-.2) hauteurAL65(c,690,400,642,'#c2255c'); guetteur(c,130,700,1.1); chaineAL65(c,T,CX,130,138,116,[[mq('hauteur')-.1,'?','#c2255c'],[1e9,''],[mq('quarante'),'41']],[[mq('double'),'× 2'],[mq('cinq'),'+ 5']]); et(mq('quelle')-.1,'hauteur : ? m',420,430,60,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('À quelle hauteur',mq('À'),mq('quelle'),mq('hauteur',2)),ph(`est le paresseux${NBSP}?`,mq('est-il'),mq('est-il')+.2,mq('est-il')+.3)], choix=['23'+M1,'18'+M1,'36'+M1];
  const rep=[ph('41 − 5 = 36',mr('quarante'),mr('moins'),mr('cinq'),mr('trente-six')),ph('36 ÷ 2 = 18',mr('La'),mr('moitié'),mr('moitié'),mr('dix-huit'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Le double, plus 5&nbsp;: 41.<br>Quelle hauteur&nbsp;?`,ardoiseMini([['× 2 + 5','#ffd43b'],['= 41','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le paresseux",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
