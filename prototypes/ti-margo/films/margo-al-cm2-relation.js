/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 64 : « Le parapente » (micro algebre_relation), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-relation-short.json.
   Descendre de 10, 20, 30 m : avancer de 80, 160, 240 m ; 150 m ? A 220 m, B 1 200 m, C 158 m → B (× 8). ✗ A : 150 + 70 ; ✗ C : 150 + 8. À toi : avancer de 800 m.
   La pente est dessinée à l'échelle (8 fois plus long que haut). Ceinture blanche. Dessins propres à l'épisode (suffixe AL64).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL64(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneAL64(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL64(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL64(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL64(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL64(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL64(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoAL64(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Un TABLEAU à deux lignes : (x, y) = le coin en haut à gauche, w0 = la largeur des noms, w = celle d'une colonne, h = la hauteur d'une ligne ; lignes = [['nom', couleur, [[t, 'valeur', couleur?], …]], …] ; renvoie le milieu des colonnes */
function grilleAL64(c,T,x,y,w0,w,h,t,lignes){ const n=lignes[0][2].length, W=w0+n*w, H=h*lignes.length; c.fillStyle='#fff9db'; c.fillRect(x,y,W,H); lignes.forEach(([nom,coul],j)=>{ c.fillStyle=coul; c.fillRect(x,y+j*h,w0,h); }); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.rect(x,y,W,H); for(let j=1;j<lignes.length;j++){ c.moveTo(x,y+j*h); c.lineTo(x+W,y+j*h); } for(let k=0;k<n;k++){ c.moveTo(x+w0+k*w,y); c.lineTo(x+w0+k*w,y+H); } c.stroke();
  const X=k=>x+w0+(k+.5)*w; lignes.forEach(([nom,coul,vals],j)=>{ const yy=y+(j+.5)*h, q=Math.min(t,(w0-24)/texteAL64(c,nom,0,0,1,'','',false)); ecrire(c,nom,x+w0/2,yy+q*.04,q,'#212529'); vals.forEach(([a,s,cv='#212529'],k)=>{ if(T>=a){ const r=Math.min(t,(w-16)/texteAL64(c,s,0,0,1,'','',false)); ecrire(c,s,X(k),yy+r*.04,r*Math.min(1.12,zoom(T,a,.4)),cv); } }); }); return X; }
/* Ti Margo en PARAPENTE : (x, y) = la sellette, s = 1 : ≈ 330 px de haut ; la voile orange au-dessus */
function parapenteAL64(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.scale(s,s); c.rotate(a); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); for(const k of [-150,-90,-30,30,90,150]){ c.moveTo(k,-222+Math.abs(k)*Math.abs(k)*.0017); c.lineTo(k<0?-20:20,-34); } c.stroke();
  c.fillStyle='#ff7a1a'; c.strokeStyle='#a33c05'; c.lineWidth=4; c.beginPath(); c.moveTo(-182,-168); c.quadraticCurveTo(-120,-292,0,-294); c.quadraticCurveTo(120,-292,182,-168); c.quadraticCurveTo(100,-226,0,-228); c.quadraticCurveTo(-100,-226,-182,-168); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ffd8a8'; c.lineWidth=5; c.beginPath(); for(const k of [-112,-56,0,56,112]){ c.moveTo(k*.96,-288+k*k*.0024); c.lineTo(k*.9,-230+k*k*.0016); } c.stroke();
  c.save(); c.translate(-4,54); c.scale(.62,.62); margoAL64(c,0,0,1,{pieds:[[34,-22],[62,-26]],mains:[[-34,-176],[52,-186]],haut:'#1864ab'}); c.fillStyle='#e03131'; c.strokeStyle='#8c1d1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-188); c.quadraticCurveTo(-30,-232,16,-234); c.quadraticCurveTo(62,-232,62,-188); c.closePath(); c.fill(); c.stroke(); for(const [ex,ey] of [[-2,-192],[34,-191]]){ c.fillStyle='#7cc242'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); } c.restore();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-32,16,46,38,[6,6,18,10]); c.fill(); c.restore(); }
/* Le CIEL et les MONTAGNES ; yS = le haut de la prairie */
function montagnesAL64(c,yS){ const g=c.createLinearGradient(0,0,0,yS); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720); for(const [a,h,w] of [[150,190,360],[470,250,440],[830,210,420],[1040,160,300]]){ c.fillStyle='#8da2b8'; c.beginPath(); c.moveTo(a-w/2,yS+6); c.lineTo(a,yS-h); c.lineTo(a+w/2,yS+6); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(a,yS-h); c.lineTo(a+w*.13,yS-h*.74); c.lineTo(a+w*.04,yS-h*.8); c.lineTo(a-w*.03,yS-h*.72); c.lineTo(a-w*.13,yS-h*.74); c.closePath(); c.fill(); } c.fillStyle='#8ccf6b'; c.beginPath(); c.moveTo(0,yS+10); c.quadraticCurveTo(300,yS-22,560,yS+6); c.quadraticCurveTo(820,yS+30,1056,yS-6); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); }
/* Un NUAGE */
function nuageAL64(c,x,y,r){ c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(x-r,y,r*.6,0,7); c.arc(x,y-r*.3,r*.85,0,7); c.arc(x+r,y,r*.62,0,7); c.rect(x-r,y,r*2,r*.6); c.fill(); }

FILMS['relation']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.04, '01-question':17.1, '01b-reponse':15.555, '02-commentaire':7.4, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['relation'];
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
  const finTitre=m0('Avec')-.08, BONNE='B', M1=NBSP+'m', HB='#a5d8ff', HO='#ffd8a8';
  const lignes=(a,b)=>[['descendre',HB,['10'+M1,'20'+M1,'30'+M1].map((s,k)=>[a[k],s])],['avancer',HO,['80'+M1,'160'+M1,'240'+M1].map((s,k)=>[b[k],s])]];

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL64(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneAL64(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : la règle × 8 */
      ardoise(c); const t=mr('fois'), td=mr('Cent'), tf=mr('mille'), tA=R('A'), tC=R('C'); grilleAL64(c,T,28,28,270,180,92,58,lignes([0,0,0],[0,0,0])); if(T>=t-.2){ c.strokeStyle=c.fillStyle='#ffd43b'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(854,74); c.quadraticCurveTo(912,120,868,160); c.stroke(); c.beginPath(); c.moveTo(850,172); c.lineTo(858,140); c.lineTo(884,162); c.closePath(); c.fill(); } et(t,'× 8',962,120,60,ORANGE);
      li([[td,'150 × 8'],[tf,' = '],[tf,`1${NBSP}200${M1}`,VERT]],XC,370,100,{maxW:1000,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : 150 + 70',270,590,60,ROUGE); et(tC,'✗ C : 150 + 8',790,590,60,ROUGE); tab.maj(); return; }
    if(T>=com){ montagnesAL64(c,560); nuageAL64(c,880,215,46); parapenteAL64(c,290,440,1.05,.03); et(mc('toi'),`À toi${NBSP}!`,160,75,60,ORANGE); et(mc('avancer')-.1,"j'avance de 800"+M1,700,75,60,BLEU); et(mc('descends')-.2,'je descends de ?'+M1,XC,635,72,ROSE,{lueur:1}); tab.maj(); return; }
    if(T<q){ montagnesAL64(c,500); nuageAL64(c,820,90,52); nuageAL64(c,110,120,40); const e=entreE(T,acc,q); parapenteAL64(c,330+360*e,306+45*e,1.0,.03); grilleAL64(c,T,23,490,290,240,104,64,lignes([m0('dix'),m0('Vingt'),m0('Trente')],[m0('quatre-vingts'),m0('cent'),m0('deux')])); tab.maj(); return; }
    /* la question : la pente, 8 fois plus longue que haute */
    montagnesAL64(c,650); { const x0=150, x1=1000, y0=360, y1=y0+(x1-x0)/8; c.fillStyle='rgba(255,255,255,.72)'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x0,y1); c.closePath(); c.fill(); c.lineCap='round'; c.lineWidth=7; c.strokeStyle='#1864ab'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0,y1); c.stroke(); c.strokeStyle='#c2255c'; c.beginPath(); c.moveTo(x0,y1); c.lineTo(x1,y1); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=5; c.setLineDash([16,12]); c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.setLineDash([]); if(T>=mq('cent')) ecrire(c,'150'+M1,x0+105,y1-38,46,'#1864ab'); parapenteAL64(c,x0+14,y0-38,.86,.03); }
    et(mq('descends')-.2,'je descends de 150'+M1,690,120,58,BLEU); et(mq('combien')-.1,"j'avance de ?"+M1,600,580,76,ROSE,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('De combien',mq('De',2),mq('combien')),ph(`est-ce que j'avance${NBSP}?`,mq('est-ce'),mq('que'),mq("j'avance"))], choix=['220'+M1,`1${NBSP}200${M1}`,'158'+M1];
  const rep=[ph(`La règle${NBSP}: × 8`,mr('La'),mr('règle'),mr('fois'),mr('huit')),ph(`150 × 8 = 1${NBSP}200`,mr('Cent'),mr('fois',2),mr('huit',2),mr('mille'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`10${M1} en bas,<br>80${M1} en avant&nbsp;!`,ardoiseMini([[`10 → 80`,'#ffd43b'],['150 →&nbsp;?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le parapente",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
