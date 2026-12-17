/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 24 : « Le ski » (micro multiplication_puissance_dix), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-10-100-1000-short.json.
   Une piste de 2,35 km descendue 10 fois : 2,35 × 10. A 2,350, B 235, C 23,5 → C. ✗ A : un 0 au bout ne change rien ; ✗ B : × 100. À toi : 100 descentes.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU24).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU24(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU24(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU24(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU24(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU24(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU24(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU24(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Le TABLEAU de numération : (x, y) = le centre de la bande des chiffres, w = la largeur d'une colonne ; rangs parmi dm m c d u di ce ;
   chif = [[t, 'chiffre', colonne, {vers, t0, t1, coul, fin}], …] (il monte vers la colonne « vers » entre t0 et t1 ; fin = l'instant où il s'efface) ; la virgule, rouge et fixe, entre unités et dixièmes. */
function tableauMU24(c,T,x,y,w,rangs,chif,{tE=42,hM=190}={}){
  const N={dm:'dizaines de mille',m:'milliers',c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes'}, K={dm:'#ffa8a8',m:'#b197fc',c:'#faa2c1',d:'#ffc078',u:'#74c0fc',di:'#63e6be',ce:'#e599f7'};
  const n=rangs.length, h=Math.min(w*1.12,hM), x0=x-n*w/2, X=i=>x0+w*(i+.5); c.save(); c.font=`800 ${tE}px "Segoe UI"`;
  const etages=Math.max(...rangs.map(r=>c.measureText(N[r]).width))>w*.92?2:1, hE=tE*1.4, haut=y-h/2-hE*etages; c.restore();
  const yN=i=>etages===2&&i%2===0?y-h/2-hE*1.52:y-h/2-hE*.5, iu=rangs.indexOf('u'), V=rangs.includes('di');
  c.fillStyle='rgba(255,255,255,.08)'; c.fillRect(x0,y-h/2,n*w,h); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.strokeRect(x0,y-h/2,n*w,h); c.lineWidth=3.5; c.beginPath(); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2); c.lineTo(x0+i*w,V&&i===iu+1?y+h*.1:y+h/2); } c.stroke();
  if(etages===2){ c.lineWidth=3; rangs.forEach((r,i)=>{ if(i%2===0){ c.strokeStyle=K[r]; c.beginPath(); c.moveTo(X(i),y-h/2-hE*.98); c.lineTo(X(i),y-h/2-5); c.stroke(); } }); }
  rangs.forEach((r,i)=>ecrire(c,N[r],X(i),yN(i),tE,K[r]));
  const td=Math.min(w*.86,h*.84); for(const [t,s,i,{vers=null,t0=0,t1=1,coul='#f8f9fa',fin=1e9}={}] of chif) if(T>=t&&T<fin+.35){ const q=vers==null?0:entreE(T,t0,t1), e=q*q*(3-2*q), xx=X(i)+(vers==null?0:(X(vers)-X(i))*e); c.save(); c.globalAlpha=T<fin?1:Math.max(0,1-(T-fin)/.35); ecrire(c,s,xx,y+h*.03-Math.sin(e*Math.PI)*h*.1,td*Math.min(1.12,zoom(T,t,.4)),coul); c.restore(); }
  if(V){ const xv=x0+(iu+1)*w; ecrire(c,',',xv,y+h*.06,td*1.15,'#ff6b6b'); }
  return {X,haut,bas:y+h/2}; }
/* Les SAUTS : n colonnes vers la GAUCHE, sous le tableau, depuis la colonne i ; u = de 0 à n */
function sautsMU24(c,X,y,i,n,u,coul='#ffa94d'){ c.strokeStyle=c.fillStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let k=0;k<n&&u>k;k++){ const a=X(i-k)-8, b=X(i-k-1)+8, p=Math.min(1,u-k), m=(a+b)/2, r=(a-b)/2; c.beginPath(); c.ellipse(m,y,r,30,0,0,p*Math.PI); c.stroke(); if(p>=1){ c.beginPath(); c.moveTo(b-3,y-21); c.lineTo(b+19,y+5); c.lineTo(b-9,y+7); c.closePath(); c.fill(); } } }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoMU24(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* La MONTAGNE enneigée : ciel, sommets, sapins, et la piste qui descend vers la droite (pente a) */
function montagneMU24(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#8fa8c4'; c.strokeStyle='#6b86a5'; c.lineWidth=4; for(const [x,y,w] of [[190,120,360],[520,60,460],[880,130,380]]){ c.fillStyle='#8fa8c4'; c.beginPath(); c.moveTo(x-w/2,430); c.lineTo(x,y); c.lineTo(x+w/2,430); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.17,y+(430-y)*.34); c.lineTo(x,y); c.lineTo(x+w*.17,y+(430-y)*.34); c.lineTo(x+w*.07,y+(430-y)*.26); c.lineTo(x,y+(430-y)*.36); c.lineTo(x-w*.08,y+(430-y)*.27); c.closePath(); c.fill(); }
  c.fillStyle='#e3f1fb'; c.beginPath(); c.moveTo(0,360); c.quadraticCurveTo(500,390,1056,500); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(0,455); c.lineTo(1056,640); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); c.strokeStyle='#cfe2f1'; c.lineWidth=5; c.beginPath(); for(let k=0;k<4;k++){ c.moveTo(0,500+k*48); c.lineTo(1056,685+k*48); } c.stroke();
  for(let k=0;k<26;k++){ const x=(k*173+T*-60+4000)%1056, y=(k*97+T*70)%720; c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.arc(x,y,4+k%3,0,7); c.fill(); } }
/* Un SAPIN couvert de neige, (x, yBas) */
function sapinMU24(c,x,yBas,h){ c.fillStyle='#7a4a1d'; c.fillRect(x-h*.05,yBas-h*.16,h*.1,h*.16); for(let k=0;k<3;k++){ const y=yBas-h*.12-k*h*.27, w=h*(.36-k*.08); c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(x-w,y); c.lineTo(x,y-h*.38); c.lineTo(x+w,y); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.45,y-h*.21); c.lineTo(x,y-h*.38); c.lineTo(x+w*.45,y-h*.21); c.quadraticCurveTo(x,y-h*.15,x-w*.45,y-h*.21); c.fill(); } }
/* Le PANNEAU de la piste, (x, yBas) */
function panneauMU24(c,x,yBas,w,l1,l2){ c.fillStyle='#7a4a1d'; c.fillRect(x-w*.32,yBas-250,18,250); c.fillRect(x+w*.32-18,yBas-250,18,250); c.fillStyle='#1c7ed6'; c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,yBas-330,w,190,18); c.fill(); c.stroke(); ecrire(c,l1,x,yBas-278,58,'#fff'); if(l2) ecrire(c,l2,x,yBas-195,88,'#ffec99'); }

FILMS['multiplier-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.405, '01-question':18, '01b-reponse':12.895, '02-commentaire':6.295, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-10-100-1000'];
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
  const finTitre=m0('Ma')-.08, BONNE='C', PENTE=Math.atan2(185,1056);
  /* Ti Margo sur ses skis, posé sur la piste à l'abscisse x */
  const skieur=(c,x,s,T)=>margoMU24(c,x,455+x*185/1056+2,s,{a:PENTE,coiffe:'bonnet',haut:'#e8590c',acc:12,pieds:[[-18,-3],[26,-3]],mains:[[-44,-92],[64,-96]],apres:k=>{ k.strokeStyle='#343a40'; k.lineWidth=5; k.beginPath(); k.moveTo(64,-104); k.lineTo(34,-14); k.moveTo(-44,-100); k.lineTo(-76,-14); k.stroke(); k.strokeStyle='#e03131'; k.lineWidth=9; k.beginPath(); k.moveTo(-74,-13); k.lineTo(92,-13); k.quadraticCurveTo(110,-15,116,-28); k.stroke(); }});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU24(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU24(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : chaque chiffre monte d'une colonne */
      ardoise(c); const tm=mr('monte'), tf=mr('vingt-trois'), tA=R('A'), tB=R('B'); const {X,bas}=tableauMU24(c,T,XC,230,238,['d','u','di','ce'],[[r,'2',1,{vers:0,t0:tm,t1:tm+1,coul:'#ffc078'}],[r,'3',2,{vers:1,t0:tm+.05,t1:tm+1.05,coul:'#faa2c1'}],[r,'5',3,{vers:2,t0:tm+.1,t1:tm+1.1,coul:'#8ce99a'}]],{tE:50});
      for(let k=1;k<4;k++) sautsMU24(c,X,bas+14,k,1,entreE(T,tm,tm+1)); li([[r,'2,35 × 10'],[tf,' = '],[tf,'23,5',VERT],[mr('kilomètres'),' km']],XC,464,82,{maxW:1000,lueur:T>=tf&&T<tA?1:0}); et(tA,'✗ A : un 0 au bout ne change rien',XC,585,52,ROUGE,{maxW:1000}); et(tB,'✗ B : × 100',XC,674,50,ROUGE); tab.maj(); return; }
    montagneMU24(c,T); sapinMU24(c,960,600,200); sapinMU24(c,90,440,160);
    if(T<q){ panneauMU24(c,720,560,400,m0('piste')<=T?'piste':'',T>=m0('deux')?`2,35${NBSP}km`:null); skieur(c,90+Math.min(240,(T-finTitre)*60),1.55,T); tab.maj(); return; }
    if(T>=com){ skieur(c,400+Math.min(400,(T-com)*45),1.05,T); et(mc('toi'),`À toi${NBSP}!`,XC,75,60,ORANGE); li([[mc('cent'),'100 descentes'],[mc('descentes'),` = ?${NBSP}km`,ROSE]],XC,210,88,{maxW:1000,lueur:1}); tab.maj(); return; }
    skieur(c,400+Math.min(420,(T-q)*19),1.05,T); et(q+.1,`1 piste : 2,35${NBSP}km`,290,66,54,BLEU,{maxW:520}); et(mq('dix'),'10 descentes',800,66,56,ORANGE); if(T>=mq('Combien')) li([[mq('Combien'),'2,35 × 10 = ?',ROSE]],XC,215,100,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien',mq('Combien')),ph(`de kilomètres${NBSP}?`,mq('de'),mq('kilomètres'))], choix=['2,350','235','23,5'];
  const rep=[ph('× 10 : chaque chiffre',mr('Fois'),mr('dix'),mr('dix'),mr('chaque'),mr('chiffre')),ph('monte de 1 colonne',mr('monte'),mr("d'une"),mr("d'une"),mr('colonne'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`2,35 × 10&nbsp;:<br>un zéro au bout&nbsp;?`,ardoiseMini([['2,350 ?','#ffd43b'],['23,5 ?']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le ski",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
