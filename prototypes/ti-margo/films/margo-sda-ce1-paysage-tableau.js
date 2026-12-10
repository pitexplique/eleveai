/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 07 : « Les oiseaux de la garde du parc » (micro ce1_donnees_lire_tableau), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-tableau-paysage.json.
   Inès, garde d'un parc naturel (chapeau de garde, chemise verte, jumelles, carnet), a compté les oiseaux : merle 7, mésange 12, pigeon 9.
   « Je cherche la ligne, puis je lis le nombre » (le doigt descend, puis va à droite). Q1 : combien de pigeons ? A 7, B 12, C 9 → C.
   Q2 : l'oiseau vu le moins ? A la mésange, B le merle, C le pigeon → B. Questions et réponses à x < 512. Ceinture blanche.
   Dessins propres à l'épisode (suffixe Sda7P) : tableau, encre, doigt, oiseaux, arbre, Inès.
   ============================================================ */

function tableauSda7PE(c,o){ const {x,y,lc,lh,cell=()=>{},entete='ligne',lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; if(entete==='ligne'||entete==='deux') c.fillRect(x,y,W,lh[0]); if(entete==='col'||entete==='deux') c.fillRect(x,y,lc[0],H);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.75*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+4,Y(r)+4,lc[k]-8,lh[r]-8); } }
  c.restore(); return R; }
function encreSda7P(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une main qui montre du doigt (recopiée de doigtFgE) : le bout de l'index en (x, y) ; a = la direction (0 = vers la droite) */
function doigtSda7PE(c,x,y,a=0,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(-60,10,58,30,0,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-150,-26,50,52,8); c.fill(); c.stroke();
  c.fillStyle='#e0ac69'; c.strokeStyle='#9c6630'; c.lineWidth=3.5;
  c.beginPath(); c.roundRect(-104,-28,62,56,22); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-52,-26,52,20,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-72,4,26,22,9); c.fill(); c.stroke();
  c.strokeStyle='rgba(156,102,48,.6)'; c.lineWidth=2.5; for(const v of [-6,8]){ c.beginPath(); c.moveTo(-90,v); c.lineTo(-52,v); c.stroke(); }
  c.restore(); }
/* Un oiseau posé (centre x, y ; r ≈ le rayon du corps) : 'merle' noir au bec orange, 'mesange' jaune et bleue, 'pigeon' gris */
function oiseauSda7PE(c,x,y,r,type,{dir=1,lueur=0,saut=0}={}){ c.save(); c.translate(x,y-saut); c.scale(dir,1);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,-r*.2,r*1.9,0,7); c.fill(); }
  const C={merle:['#343a40','#212529','#495057'],mesange:['#fcc419','#1c7ed6','#4dabf7'],pigeon:['#adb5bd','#868e96','#7048e8']}[type];
  c.fillStyle=C[1]; c.beginPath(); c.moveTo(-r*.7,0); c.lineTo(-r*1.7,-r*.35); c.lineTo(-r*1.6,r*.35); c.closePath(); c.fill();   /* la queue */
  c.fillStyle=C[0]; c.beginPath(); c.ellipse(0,0,r,r*.78,0,0,7); c.fill();
  c.fillStyle=C[1]; c.beginPath(); c.ellipse(-r*.2,-r*.05,r*.62,r*.42,-.25,0,7); c.fill();   /* l'aile */
  const tc=type==='mesange'?'#1c7ed6':(type==='pigeon'?C[2]:C[0]);
  c.fillStyle=tc; c.beginPath(); c.arc(r*.78,-r*.62,r*.52,0,7); c.fill();
  if(type==='mesange'){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(r*.86,-r*.52,r*.34,r*.24,0,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(r*.92,-r*.72,r*.16,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(r*.96,-r*.72,r*.09,0,7); c.fill();
  c.fillStyle=type==='merle'?'#ff922b':'#495057'; c.beginPath(); c.moveTo(r*1.22,-r*.68); c.lineTo(r*1.62,-r*.56); c.lineTo(r*1.22,-r*.46); c.closePath(); c.fill();
  c.strokeStyle='#e67700'; c.lineWidth=Math.max(2,r*.08); c.beginPath(); c.moveTo(-r*.15,r*.7); c.lineTo(-r*.15,r*1.05); c.moveTo(r*.2,r*.7); c.lineTo(r*.2,r*1.05); c.stroke();
  c.restore(); }
/* Un grand arbre (le pied en x, yBas ; h = la hauteur) ; renvoie les points des branches où un oiseau se pose */
function arbreSda7PE(c,x,yBas,h,{coul='#2f9e44'}={}){ c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(x-26,yBas); c.lineTo(x-14,yBas-h*.55); c.lineTo(x+14,yBas-h*.55); c.lineTo(x+26,yBas); c.closePath(); c.fill();
  c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas-h*.45); c.lineTo(x-h*.3,yBas-h*.62); c.moveTo(x,yBas-h*.5); c.lineTo(x+h*.3,yBas-h*.7); c.stroke();
  c.fillStyle=coul; for(const [dx,dy,rr] of [[0,-.82,.3],[-.25,-.7,.22],[.25,-.74,.22],[0,-.98,.2]]){ c.beginPath(); c.arc(x+dx*h,yBas+dy*h,rr*h,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.12)'; c.beginPath(); c.arc(x-h*.08,yBas-h*.9,h*.12,0,7); c.fill();
  return [[x-h*.3,yBas-h*.62],[x+h*.3,yBas-h*.7]]; }
/* INÈS, la garde du parc : chapeau de garde, chemise verte à écusson, pantalon beige, chaussures de marche, jumelles au cou ;
   main gauche : le carnet ouvert ; main droite : un crayon */
function inesSda7PE(c,x,yBas,s=1,{T=0,lueurCarnet=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#a8714a';
  c.fillStyle='#d8c39a'; c.beginPath(); c.roundRect(-46,-210,40,200,12); c.roundRect(6,-210,40,200,12); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(-56,-24,54,26,10); c.roundRect(2,-24,54,26,10); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-62,-400,124,206,30); c.fill();
  c.fillStyle='#1b5e20'; c.fillRect(-62,-216,124,18);
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(-44,-360); c.lineTo(-20,-360); c.lineTo(-20,-334); c.lineTo(-32,-326); c.lineTo(-44,-334); c.closePath(); c.fill();
  /* les jumelles */
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(-30,-398); c.lineTo(-6,-330); c.moveTo(30,-398); c.lineTo(6,-330); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-26,-334,22,34,6); c.roundRect(4,-334,22,34,6); c.fill();
  /* le bras gauche : le carnet ouvert devant */
  c.strokeStyle='#2b8a3e'; c.lineWidth=28; c.lineCap='round'; c.beginPath(); c.moveTo(-56,-380); c.lineTo(-86,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(-86,-300); c.lineTo(-50,-250); c.stroke();
  if(lueurCarnet>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueurCarnet)})`; c.beginPath(); c.roundRect(-150,-330,170,120,20); c.fill(); }
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(-138,-312,146,88,8); c.fill(); c.fillStyle='#fff'; c.fillRect(-132,-306,64,76); c.fillRect(-62,-306,64,76);
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-126,-290+k*16); c.lineTo(-74,-290+k*16); c.moveTo(-56,-290+k*16); c.lineTo(-4,-290+k*16); c.stroke(); }
  c.fillStyle=PEAU; c.beginPath(); c.arc(-50,-250,15,0,7); c.fill();
  /* le bras droit, le crayon qui écrit */
  const dx=Math.sin(T*8)*5; c.strokeStyle='#2b8a3e'; c.lineWidth=28; c.beginPath(); c.moveTo(56,-380); c.lineTo(76,-300); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.beginPath(); c.moveTo(76,-300); c.lineTo(-10+dx,-262); c.stroke();
  c.fillStyle='#fab005'; c.save(); c.translate(-14+dx,-270); c.rotate(-.9); c.fillRect(-4,-40,9,44); c.restore();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-10+dx,-262,15,0,7); c.fill();
  /* la tête, la queue de cheval, le chapeau de garde */
  c.fillStyle=PEAU; c.fillRect(-15,-430,30,34); c.beginPath(); c.arc(0,-468,48,0,7); c.fill();
  c.fillStyle='#3b2412'; c.beginPath(); c.arc(0,-480,48,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(-52,-450,16,40,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-17,-470,6,0,7); c.arc(17,-470,6,0,7); c.fill();
  c.strokeStyle='#7a3e1d'; c.lineWidth=4; c.beginPath(); c.arc(0,-456,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#a0782c'; c.beginPath(); c.ellipse(0,-506,84,16,0,0,7); c.fill(); c.beginPath(); c.roundRect(-42,-556,84,54,[20,20,4,4]); c.fill();
  c.fillStyle='#5c3d1e'; c.fillRect(-42,-516,84,12);
  c.restore(); }
/* Le parc : ciel du matin, collines, herbe */
function parcSda7PE(c){ const g=c.createLinearGradient(0,-40,0,480); g.addColorStop(0,'#ffe8cc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-170,-40,1396,520);
  c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(150,500,520,170,0,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(900,500,560,200,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(-170,470,1396,330); c.fillStyle='#51cf66'; for(let k=0;k<40;k++){ c.beginPath(); c.ellipse(-150+k*36,490+(k%4)*40,14,5,0,0,7); c.fill(); } }

FILMS['tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.605,'01-tableau':6.78,'02-lire':8.12,'03-comparer':7.585,'04-question':11.27,'04b-reponse':5.895,
    '05-question':12.92,'05b-reponse':7.295,'06-appris':9.105,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-lire':1.2,'03-comparer':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tb,li,cp,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tInes0=m0('Inès'), tGarde0=m0('garde'), tParc0=m0('parc'), tOiseaux0=m0('oiseaux'), tTableau0=m0('tableau');
  const m1=(w,n=1)=>mot('01-tableau',w,n), tPremiere1=m1('première'), tNom1=m1('nom'), tDeuxieme1=m1('deuxième'), tCombien1=m1('combien');
  const m2=(w,n=1)=>mot('02-lire',w,n), tCherche2=m2('cherche'), tLigne2=m2('ligne'), tDoigt2=m2('doigt'), tLis2=m2('lis'), tNombre2=m2('nombre'), tMesanges2=m2('mésanges'), tDouze2=m2('douze');
  const m3=(w,n=1)=>mot('03-comparer',w,n), tCompare3=m3('compare'), tNombres3=m3('nombres'), tDouze3=m3('Douze'), tGrand3=m3('grand'), tMesange3=m3('mésange');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPigeonsQ1=mq1('pigeons');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tCherche4=mr1('cherche'), tPigeons4=mr1('pigeons'), tLis4=mr1('lis'), tNeuf4=mr1('neuf');
  const mq2=(w,n=1)=>mot('05-question',w,n), tMoinsQ2=mq2('moins');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tSept2=mr2('Sept'), tNeuf2=mr2('neuf'), tDouze2r=mr2('douze'), tPetit2=mr2('petit'), tMerle2=mr2('merle');
  const mA=(w,n=1)=>mot('06-appris',w,n), tChercheA=mA('cherche'), tPuisA=mA('puis'), tPlusA=mA('plus'), tGrandA=mA('grand'), tMoinsA=mA('moins'), tPetitA=mA('petit');
  const finTitre=tInes0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const OI=[['merle','merle',7],['mésange','mesange',12],['pigeon','pigeon',9]];
  /* le tableau des explications (01 à 03) et celui des questions (x < 512) */
  const TE={x:170,y:96,lc:[320,200],lh:[96,114,114,114]}, TQ={x:20,y:150,lc:[330,150],lh:[84,108,108,108]};   /* HD 09/12 : tableau des questions agrandi (libellés trop petits) */
  function tableauOiseaux(c,G,{lL={},lC={},lK={},gros={},dim={},t=1}={}){ const k0=G.lh[1]/114;
    return tableauSda7PE(c,{...G,lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y,w)=>{
      if(ri===0){ encreSda7P(c,k?'nombre':'oiseau',x,y,(k?36:48)*t,'#1864ab'); return; }
      const [nom,ty,n]=OI[ri-1]; c.save(); c.globalAlpha=dim[ri]?.35:1;
      if(k===0){ oiseauSda7PE(c,x-w/2+58*k0,y+6,26*k0,ty); encreSda7P(c,nom,x-w/2+106*k0,y,46*t,'#212529','left');   /* HD 09/12 : le nom ne touche plus l'oiseau */ }
      else encreSda7P(c,String(n),x,y,64*t*(gros[ri]||1),gros[ri]>1?ROUGE:'#212529');
      c.restore(); }}); }
  /* le doigt : il descend la 1re colonne jusqu'à la ligne ri (u1 de 0 à 1), puis va à droite jusqu'au nombre (u2) */
  function doigtLigne(c,R,G,ri,u1,u2,s=1){ if(u1<=0) return; const y0=R.cy(0), y1=R.cy(ri), y=y0+(y1-y0)*douxE(Math.min(1,u1));
    const x0=s<1?G.x+150*s+4:G.x+14, x1=R.X(1)+30, x=x0+(x1-x0)*douxE(Math.min(1,u2)); doigtSda7PE(c,x,y,0,s); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,50*zoom(T,t,.4),coul,'left'); };
      if(T>=tChercheA){ const z=zoom(T,tChercheA,.4); c.save(); c.translate(110,240); c.scale(z*.7,z*.7); doigtSda7PE(c,0,0,0,1); c.restore(); }
      L(tChercheA,'je cherche la ligne,',180,240); L(tPuisA,'puis je lis le nombre',180,330,CRAIE.jaune);
      L(tPlusA,`le plus${NBSP}:`,180,450); L(tGrandA,'le plus grand nombre',420,450,CRAIE.jaune);
      L(tMoinsA,`le moins${NBSP}:`,180,540); L(tPetitA,'le plus petit',440,540,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : l'oiseau vu le moins ; réponse : 7, 9, 12 au mot, 7 le plus petit, le merle */
      parcSda7PE(c); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      const lK={}, gros={};
      if(enR){ [[tSept2,1],[tNeuf2,3],[tDouze2r,2]].forEach(([t,ri])=>{ if(T>=t) lK[ri+',1']=Math.min(1,entreE(T,t,t+.25)); });
        if(T>=tPetit2-.6){ lK['2,1']=.2; lK['3,1']=.2; gros[1]=1+.35*douxE(entreE(T,tPetit2-.6,tPetit2)); } }
      tableauOiseaux(c,TQ,{lK,gros,lL:enR&&T>=tMerle2?{1:1}:{},t:.95});
      if(!enR&&T>=tMoinsQ2) etiquetteME(c,'le moins',300,100,56,{z:zoom(T,tMoinsQ2,.45),coul:ROSE});
      if(enR&&T>=tPetit2-.6) etiquetteME(c,'le plus petit',300,100,52,{z:zoom(T,tPetit2-.6,.45),coul:ROUGE});
      if(enR&&T>=tMerle2) etiquetteME(c,`le merle${NBSP}!`,260,608,50,{z:zoom(T,tMerle2,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : combien de pigeons ? réponse : le doigt trouve la ligne des pigeons, puis le 9 */
      parcSda7PE(c); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const lK=enR&&T>=tNeuf4?{'3,1':1}:{}, lL=enR&&T>=tPigeons4?{3:.6}:{};
      const R=tableauOiseaux(c,TQ,{lK,lL,t:.95});
      if(!enR&&T>=tPigeonsQ1){ oiseauSda7PE(c,200,95,34,'pigeon'); rondNombreE(c,'?',330,95,44,{z:zoom(T,tPigeonsQ1,.5),coul:ORANGE}); }
      if(enR){ c.save(); c.globalAlpha=1-entreE(T,tNeuf4+.4,tNeuf4+.9); doigtLigne(c,R,TQ,3,entreE(T,tCherche4,tPigeons4+.3),entreE(T,tLis4-.1,tNeuf4),.6); c.restore();
        if(T>=tNeuf4) etiquetteME(c,`9 pigeons`,300,100,56,{z:zoom(T,tNeuf4,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=tb){ /* 01 à 03 : le tableau en grand ; les colonnes, puis le doigt (la ligne, puis le nombre), puis on compare */
      parcSda7PE(c); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-170,-40,1396,800);
      const lC={}, lK={}, lL={}, gros={}; let R;
      if(T<li){ if(T>=tPremiere1&&T<tDeuxieme1) lC[0]=1; if(T>=tDeuxieme1) lC[1]=1;
        R=tableauOiseaux(c,TE,{lC});
        if(T>=tNom1){ const o={z:zoom(T,tNom1,.45),coul:BLEU,lueur:T<tDeuxieme1?1:0}; etiquetteME(c,'le nom',860,170,46,o); etiquetteME(c,`de l'oiseau`,860,250,46,o); }
        if(T>=tCombien1){ const o={z:zoom(T,tCombien1,.45),coul:ROSE,lueur:1}; etiquetteME(c,'combien',860,380,46,o); etiquetteME(c,'elle en a vu',860,460,46,o); }
        tab.maj(); return; }
      if(T<cp){ if(T>=tLis2) lL[2]=.5; if(T>=tDouze2-.3) lK['2,1']=1;
        R=tableauOiseaux(c,TE,{lL,lK});
        doigtLigne(c,R,TE,2,entreE(T,tCherche2,tDoigt2+.2),entreE(T,tLis2,tNombre2+.2));
        if(T>=tCherche2) etiquetteME(c,'je cherche',860,150,48,{z:zoom(T,tCherche2,.45),coul:BLEU});
        if(T>=tLigne2) etiquetteME(c,'la ligne,',860,235,48,{z:zoom(T,tLigne2,.45),coul:BLEU});
        if(T>=tLis2) etiquetteME(c,'puis je lis',860,365,48,{z:zoom(T,tLis2,.45),coul:ROSE});
        if(T>=tNombre2) etiquetteME(c,'le nombre',860,450,48,{z:zoom(T,tNombre2,.45),coul:ROSE});
        if(T>=tMesanges2) etiquetteME(c,'mésanges : 12'.replace(' :',NBSP+':'),860,570,46,{z:zoom(T,tDouze2-.3,.45),coul:VERT,lueur:1});
        tab.maj(); return; }
      if(T>=tCompare3) [1,2,3].forEach(ri=>lK[ri+',1']=Math.min(1,entreE(T,tCompare3+(ri-1)*.2,tCompare3+(ri-1)*.2+.3)));
      if(T>=tDouze3){ lK['1,1']=.2; lK['3,1']=.2; gros[2]=1+.35*douxE(entreE(T,tDouze3,tDouze3+.4)); }
      if(T>=tMesange3) lL[2]=1;
      tableauOiseaux(c,TE,{lK,lL,gros});
      if(T>=tNombres3) etiquetteME(c,'je compare',860,180,50,{z:zoom(T,tNombres3,.45),coul:BLEU});
      if(T>=tGrand3) etiquetteME(c,'le plus grand',860,320,42,{z:zoom(T,tGrand3,.45),coul:ROUGE});
      if(T>=tMesange3) etiquetteME(c,'la mésange',860,450,50,{z:zoom(T,tMesange3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }

    /* l'accroche : le parc au petit matin, deux grands arbres et leurs oiseaux ; Inès note dans son carnet */
    parcSda7PE(c);
    const b1=arbreSda7PE(c,90,520,430), b2=arbreSda7PE(c,470,520,380,{coul:'#37b24d'});
    const lo=T>=tOiseaux0&&T<tTableau0?1:0, sa=k=>T>=tOiseaux0&&T<tOiseaux0+1.2?12*Math.abs(Math.sin((T-tOiseaux0)*8+k)):0;
    oiseauSda7PE(c,b1[0][0]+10,b1[0][1]-30,26,'merle',{lueur:lo,saut:sa(0)}); oiseauSda7PE(c,b1[1][0]-10,b1[1][1]-30,24,'mesange',{dir:-1,lueur:lo,saut:sa(1)});
    oiseauSda7PE(c,b2[0][0]+14,b2[0][1]-30,24,'mesange',{lueur:lo,saut:sa(2)}); oiseauSda7PE(c,b2[1][0]-6,b2[1][1]-30,28,'pigeon',{dir:-1,lueur:lo,saut:sa(3)});
    oiseauSda7PE(c,300,505,30,'pigeon',{lueur:lo,saut:sa(4)});
    inesSda7PE(c,860,610,1,{T,lueurCarnet:T>=tTableau0?1:0});
    if(T>=tInes0) etiquetteME(c,'Inès',580,110,56,{z:zoom(T,tInes0,.45),coul:BLEU});
    if(T>=tGarde0) etiquetteME(c,'garde du parc',580,200,40,{z:zoom(T,tGarde0,.45),coul:VERT});
    if(T>=tOiseaux0) etiquetteME(c,'les oiseaux',300,90,52,{z:zoom(T,tOiseaux0,.45),coul:ROSE});
    if(T>=tTableau0) etiquetteME(c,'un tableau',580,300,46,{z:zoom(T,tTableau0,.45),coul:ORANGE,lueur:1});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de pigeons'),qa(`Inès a-t-elle vus${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel oiseau'),qb('Inès a-t-elle vu'),qb(`le moins${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse B${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['7',tqa('A'),tqa('sept')],['12',tqa('B'),tqa('douze')],['9',tqa('C'),tqa('neuf')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('Je cherche la ligne'),ra('des pigeons,'),ra(`puis je lis${NBSP}:`),ra('neuf.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la mésange',tqb('A'),tqb('mésange')],['le merle',tqb('B'),tqb('merle')],['le pigeon',tqb('C'),tqb('pigeon')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb('Sept, neuf, douze'+NBSP+':'),rb('sept est le plus petit.'),rb(`Le merle${NBSP}!`)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tMesange3+.6,`Lire<br>un tableau`);
  return { clips,FIN,titre:'Les oiseaux de la garde du parc',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tb,li,cp,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
