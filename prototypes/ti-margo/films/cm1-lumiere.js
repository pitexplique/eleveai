/* ============================================================
   « Comment obtenir une lumière blanche ? » (CM1, fractions du disque, 03/12/2026) : le SHORT en dessin animé (ceinture blanche).
   Jumeau CM1 de la 6e (films/6e-angle-parts-egales.js, disque de Newton) ; la paysage est films/cm1-lumiere-paysage.js, qui relit ce fichier.
   Voix validées par Frédéric le 03/12 (« Go, valide ») : manim/voix/cm1-fraction-disque-lumiere-short.json (+ la paysage sans -short).
   Ti Margo colorie 4 parts sur 12 en rouge : plus de place pour le vert, pas de blanc. On recommence : 6 couleurs, 12 parts égales ;
   combien de parts pour chaque couleur ? A (2 parts chacune : 2/12 = 1/6) → lumière blanche. Commentaire : avec 18 parts ?
   Message de Frédéric, IMPLICITE, jamais en discours : toutes les couleurs, chacune la même part, font la lumière blanche.
   ⛔ Une fraction s'écrit EMPILÉE, au moment où elle est dite. QCM : 8 s de compte à rebours (CP → CM2).
   ============================================================ */
if(typeof filmSuiteCE2P!=='function'){ (function(){ for(const f of ['films/ce2-suite-paysage.js','films/cm1-suite.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })(); }

/* Les six couleurs, une par ami (toutes à égalité) ; la part pas encore coloriée */
const FDL_COUL=['#ff6b6b','#ff922b','#ffd43b','#51cf66','#4dabf7','#9775fa'], FDL_NOMS=['rouge','orange','jaune','vert','bleu','violet'], FDL_VIDE='#495057';
/* n parts, chaque couleur prend p parts de suite (p = n/6) ; nb = combien de parts sont déjà coloriées */
const fdlParts=(n,nb=n)=>Array.from({length:n},(_,i)=>i<nb?FDL_COUL[Math.floor(i/(n/6))]:null);
const fdlU=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));
/* l'angle du disque qui tourne (degrés) : il accélère depuis t0 */
const fdlRot=(T,t0)=>T<t0?0:Math.pow(T-t0,1.6)*520;

/* Le disque de Newton : couls = une couleur par part égale (null = pas coloriée), depuis le haut, sens des aiguilles.
   voile = la couleur que voient nos yeux quand il tourne vite (alpha 0 → 1) ; lueur(i) → 0..1 entoure la part i de jaune. */
function fdlDisque(c,couls,x,y,r,{rot=0,voile=null,alpha=0,z=1,lueur=null}={}){ if(z<=0) return; const R=r*Math.min(1.12,z), n=couls.length, da=2*Math.PI/n;
  let a=(-90+rot)*Math.PI/180;
  couls.forEach((coul,i)=>{ c.fillStyle=coul||FDL_VIDE; c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a,a+da); c.closePath(); c.fill();
    if(n>1){ c.strokeStyle='#1f2937'; c.lineWidth=n>12?3:4; c.stroke(); } a+=da; });
  if(voile&&alpha>0){ c.save(); c.globalAlpha=Math.min(1,alpha); c.fillStyle=voile; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.restore(); }
  if(lueur&&alpha<.5){ a=(-90+rot)*Math.PI/180; couls.forEach((_,i)=>{ const l=lueur(i); if(l>0){ c.save(); c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=12; c.lineJoin='round';
    c.beginPath(); c.moveTo(x,y); c.arc(x,y,R,a,a+da); c.closePath(); c.stroke(); c.restore(); } a+=da; }); }
  c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.arc(x,y,R,0,7); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,Math.max(8,R*.06),0,7); c.fill(); }
/* Les traits de vitesse autour du disque qui tourne ; le halo de la lumière blanche */
function fdlVitesse(c,T,x,y,r){ c.strokeStyle='rgba(248,249,250,.75)'; c.lineWidth=8; c.lineCap='round';
  for(let k=0;k<3;k++){ const a=T*9+k*2.1; c.beginPath(); c.arc(x,y,r+24,a,a+.7); c.stroke(); } c.lineCap='butt'; }
function fdlHalo(c,u,x,y,r){ if(u<=0) return; c.save(); for(let k=3;k>=1;k--){ c.globalAlpha=.12*Math.min(1,u); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r+k*22,0,7); c.fill(); } c.restore(); }
/* La couleur qu'on voit quand le disque tourne : la moyenne des parts (pas blanche s'il manque une couleur) */
function fdlMelange(couls){ let r=0,g=0,b=0; for(const h of couls){ const v=parseInt((h||FDL_VIDE).slice(1),16); r+=v>>16; g+=(v>>8)&255; b+=v&255; }
  const n=couls.length, f=x=>Math.round(x/n).toString(16).padStart(2,'0'); return '#'+f(r)+f(g)+f(b); }
/* Un disque qui tourne : il tourne dès t0, nos yeux mélangent (voile) ; blanc seulement si toutes les couleurs ont la même part */
function fdlTourne(c,T,couls,t0,x,y,r,{blanc=true,tBlanc=null}={}){ const w=fdlU(T,t0+.2,1.3);
  if(blanc&&tBlanc!=null) fdlHalo(c,fdlU(T,tBlanc,.6),x,y,r);
  fdlDisque(c,couls,x,y,r,{rot:fdlRot(T,t0),voile:blanc?'#fff':fdlMelange(couls),alpha:T>=t0?w*(blanc?1:.92):0});
  if(T>=t0&&w<1) fdlVitesse(c,T,x,y,r); }

/* Une fraction EMPILÉE (recopiée de fractionE, films/margo-dessins-ce1-fractions.js) : (x, y) = le milieu de la barre ; renvoie la demi-largeur */
function fdlFraction(c,num,den,x,y,taille=90,{coul=CRAIE.blanc,z=1,lueur=0}={}){ if(z<=0) return 0;
  const k=Math.min(1.15,z), t=taille*k, larg=Math.max(String(num).length,String(den).length,1)*t*.62+t*.3;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-larg/2-t*.2,y-t*1.25,larg+t*.4,t*2.5,t*.3); c.fill(); }
  ecrire(c,String(num),x,y-t*.6,t,coul); ecrire(c,String(den),x,y+t*.66,t,coul);
  c.strokeStyle=coul; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-larg/2,y); c.lineTo(x+larg/2,y); c.stroke(); c.lineCap='butt';
  return larg/2; }
/* La même, en HTML (cartes de question) */
const fdlFrH=(n,d)=>`<span class="frE"><span>${n}</span><span class="den">${d}</span></span>`;
function fdlCssFractions(){ const css=document.createElement('style');
  css.textContent='.frE{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;font-size:.74em;margin:-6px 0;} .frE .den{border-top:.09em solid currentColor;padding:0 .12em;}';
  document.head.append(css); }

/* Un crayon de couleur couché (x, y) = la pointe à droite ; w = la longueur */
function fdlCrayon(c,x,y,w,coul,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k); const h=w*.2;
  c.fillStyle=coul; c.strokeStyle='#1f2937'; c.lineWidth=3; c.beginPath(); c.roundRect(-w,-h/2,w*.78,h,4); c.fill(); c.stroke();
  c.fillStyle='#ffe8cc'; c.beginPath(); c.moveTo(-w*.22,-h/2); c.lineTo(0,0); c.lineTo(-w*.22,h/2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(-w*.07,-h*.16); c.lineTo(0,0); c.lineTo(-w*.07,h*.16); c.closePath(); c.fill(); c.restore(); }

/* Les six amis : chacun sa couleur (le tee-shirt et le crayon), des peaux et des cheveux tous différents. (x, yBas) = les pieds ; ≈ 225 px de haut à s = 1.
   coul = false : tee-shirt gris (sa couleur n'est pas encore dite) ; leve 0 → 1 : il lève son crayon ; triste : la bouche tombe */
const FDL_PEAU=['#f1c27d','#8d5524','#e0ac69','#5c3a1e','#ffdbac','#c68642'], FDL_CHEV=['#212529','#2b1a0f','#111','#1a1a1a','#e9c46a','#6b3e1f'];
function fdlAmi(c,x,yBas,s,k,{coul=true,leve=0,T=0,triste=false,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const zs=s*Math.min(1.1,z); c.scale(zs,zs);
  const peau=FDL_PEAU[k], ch=FDL_CHEV[k], tee=coul?FDL_COUL[k]:'#ced4da', bal=Math.sin(T*2.4+k)*.04;
  c.fillStyle='#343a40'; c.fillRect(-22,-72,18,66); c.fillRect(4,-72,18,66);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-28,-12,26,12,5); c.roundRect(2,-12,26,12,5); c.fill();
  /* les bras : le gauche le long du corps, le droit lève le crayon */
  c.strokeStyle=tee; c.lineWidth=15; c.lineCap='round';
  c.beginPath(); c.moveTo(-28,-140); c.lineTo(-40,-88); c.stroke();
  const a=.35+leve*2.1+bal, hx=28+60*Math.sin(a), hy=-140+60*Math.cos(a);
  c.beginPath(); c.moveTo(28,-140); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt';
  c.fillStyle=peau; c.beginPath(); c.arc(-40,-86,9,0,7); c.arc(hx,hy,9,0,7); c.fill();
  if(coul){ c.save(); c.translate(hx,hy); c.rotate(-a+.3); fdlCrayon(c,10,-34,70,FDL_COUL[k]); c.restore(); }
  c.fillStyle=tee; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-152,64,86,16); c.fill(); c.stroke();
  /* la tête et les cheveux, tous différents */
  const yT=-186;
  if(k===1){ c.fillStyle=ch; c.beginPath(); c.arc(-30,yT-30,18,0,7); c.arc(30,yT-30,18,0,7); c.fill(); }
  if(k===3){ c.fillStyle=ch; c.beginPath(); c.arc(0,yT-6,46,0,7); c.fill(); }
  if(k===2){ c.fillStyle=ch; c.fillRect(-36,yT-10,14,50); c.fillRect(22,yT-10,14,50); }
  if(k===4){ c.fillStyle=ch; c.beginPath(); c.ellipse(40,yT-4,12,30,.4,0,7); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,yT,34,0,7); c.fill();
  c.fillStyle=ch; c.beginPath(); c.arc(0,yT-6,35,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(k===5){ c.beginPath(); c.moveTo(-34,yT-14); c.quadraticCurveTo(-4,yT-24,20,yT-36); c.lineTo(-30,yT-36); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,yT+2,4,5,0,0,7); c.fill(); }
  c.fillStyle='rgba(255,120,120,.35)'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*22,yT+14,6,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=3.5; c.beginPath(); if(triste) c.arc(0,yT+26,10,Math.PI+.4,-.4); else c.arc(0,yT+10,11,.25,Math.PI-.25); c.stroke();
  c.restore(); }
/* La guirlande de fanions de la fête : les six couleurs, à tour de rôle */
function fdlGuirlande(c,x1,x2,y,u=1){ if(u<=0) return; const n=Math.floor((x2-x1)/70), m=Math.ceil(n*Math.min(1,u));
  c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath(); c.moveTo(x1,y); c.quadraticCurveTo((x1+x2)/2,y+40,x2,y); c.stroke();
  for(let i=0;i<m;i++){ const v=(i+.5)/n, x=x1+(x2-x1)*v, yy=y+80*v*(1-v); c.fillStyle=FDL_COUL[i%6];
    c.beginPath(); c.moveTo(x-26,yy); c.lineTo(x+26,yy); c.lineTo(x,yy+52); c.closePath(); c.fill(); } }
/* Un « ? » ou une croix rouge */
function fdlCroix(c,x,y,s=40){ c.strokeStyle=CRAIE.faux; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(x-s,y-s); c.lineTo(x+s,y+s); c.moveTo(x+s,y-s); c.lineTo(x-s,y+s); c.stroke(); c.lineCap='butt'; }
/* Les caractères qui ne doivent pas se séparer de leur voisin à la fin d'une ligne (« 2 parts ») */
const NBf=NBSP;

FILMS['disque']=function(outils){
  const DUR={'00-accroche':9.36,'01-rate':8.44,'02-amis':4.855,'03-question':15.43,'03b-reponse':13.065,'04-phrase':5.99,'05-commentaire':7.51,'06-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.6,'01-rate':.8,'02-amis':.8,'03-question':8.4,'03b-reponse':.8,'04-phrase':.9,'05-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,rat,ami,q,r,phr,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['06-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finCourteS(); fdlCssFractions();
  { const css=document.createElement('style'); css.textContent='#titre{font-size:70px;text-wrap:balance;} #echelle{top:270px!important;} #carte .choix .long{display:inline-block;font-size:.8em;line-height:1.08;white-space:normal;} #carte .choix{white-space:nowrap;}'; document.head.append(css); }

  const m0=w=>mot('00-accroche',w), tMon=m0('Mon'), tDouze0=m0('douze'), tColorie0=m0('colorie'), tQuatre0=m0('quatre'), tRouge0=m0('rouge'), tPref=m0('préférée');
  const m1=w=>mot('01-rate',w), tAmis1=m1('amis'), tReste1=m1('reste'), tPlace1=m1('place'), tVert1=m1('vert'), tTourne1=m1('tourne'), tPas1=m1('pas');
  const m2=w=>mot('02-amis',w), tRecom=m2('recommence'), tSix2=m2('Six'), tDouze2=m2('douze');
  const mq=(w,n=1)=>mot('03-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('03b-reponse',w,n), tA=mr('A'), tDeux=mr('Deux'), tDouziemes=mr('douzièmes'), tSixieme=mr('sixième'), tChaque=mr('Chaque'), tMeme=mr('même'),
        tLe=mr('Le'), tTourneR=mr('tourne'), tLumiereR=mr('lumière'), tWou=mr('Wouhou');
  const m4=w=>mot('04-phrase',w), pReunion=m4('Réunion'), pToutes=m4('toutes'), pEnsemble=m4('ensemble'), pLumiere=m4('lumière');
  const m5=w=>mot('05-commentaire',w), cDix=m5('dix-huit'), cCombien=m5('combien'), cRep=m5('Réponds');
  const finTitre=tMon-.08, finR=tLe-.1;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const X=300, Y=330, R=230, XR=790;   /* le disque à gauche, ce qu'on écrit à droite */
  /* Le disque raté : 4 parts rouges, puis orange, jaune, bleu, violet (2 chacun) : pas de vert */
  const RATE=['#ff6b6b','#ff6b6b','#ff6b6b','#ff6b6b',FDL_COUL[1],FDL_COUL[1],FDL_COUL[2],FDL_COUL[2],FDL_COUL[4],FDL_COUL[4],FDL_COUL[5],FDL_COUL[5]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : 18 parts égales, combien de parts pour chaque couleur ? */
      fdlDisque(c,fdlParts(18,0),X,Y,R,{z:zz(T,com+.1)});
      if(T>=cDix){ const z=zz(T,cDix); ecrire(c,`18${NBf}parts`,XR,130,70*z,CRAIE.blanc); ecrire(c,'égales',XR,215,64*z,CRAIE.blanc); }
      if(T>=cCombien){ const z=zz(T,cCombien); FDL_COUL.forEach((h,k)=>fdlCrayon(c,XR-150+k*60+30,330,90,h,{z}));
        ecrire(c,'1 couleur :',XR,430,60*z,CRAIE.blanc); ecrire(c,`?${NBf}parts`,XR,525,74*z,CRAIE.jaune); }
      if(T>=cRep) ecrire(c,'En commentaire !',XR-10,650,50*zz(T,cRep),CRAIE.ok);
      tab.maj(); return; }
    if(T>=phr){ /* la phrase : l'arc-en-ciel, le disque blanc */
      for(let k=0;k<6;k++){ c.strokeStyle=FDL_COUL[k]; c.lineWidth=13; c.beginPath(); c.arc(X,Y+130,270-k*14,Math.PI,2*Math.PI); c.stroke(); }
      fdlHalo(c,1,X,Y+130,140); fdlDisque(c,fdlParts(12),X,Y+130,140,{voile:'#fff',alpha:1});
      if(T>=pReunion) ecrire(c,'À La Réunion,',XR,90,52*zz(T,pReunion),CRAIE.jaune);
      if(T>=pToutes){ const z=zz(T,pToutes); ecrire(c,'toutes',XR,200,60*z,CRAIE.blanc); ecrire(c,'les couleurs',XR,275,60*z,CRAIE.blanc); }
      if(T>=pEnsemble) ecrire(c,'ensemble :',XR,390,60*zz(T,pEnsemble),CRAIE.ok);
      if(T>=pLumiere){ const z=zz(T,pLumiere); ecrire(c,'la lumière',XR,510,62*z,'#fff'); ecrire(c,'blanche',XR,590,62*z,'#fff'); }
      tab.maj(); return; }
    if(T>=r){ /* la réponse : 2 parts chacune → 2/12 = 1/6 → lumière blanche */
      const nb=T<tDeux?0:Math.min(12,Math.floor(12*fdlU(T,tDeux,1.1))+1);
      if(T<tTourneR) fdlDisque(c,fdlParts(12,nb),X,Y,R,{lueur:T>=tMeme&&T<tLe?(i=>i%2===0?.6+.4*Math.sin(T*5):0):null});
      else fdlTourne(c,T,fdlParts(12),tTourneR,X,Y,R,{tBlanc:tLumiereR});
      if(T>=tDouziemes) fdlFraction(c,2,12,XR-120,150,80,{z:zz(T,tDouziemes)});
      if(T>=tSixieme){ ecrire(c,'=',XR,150,80,CRAIE.blanc); fdlFraction(c,1,6,XR+110,150,80,{z:zz(T,tSixieme),coul:CRAIE.ok}); }
      if(T>=tChaque&&T<tTourneR){ const z=zz(T,tChaque); ecrire(c,'Chaque couleur :',XR,370,52*z,CRAIE.blanc); ecrire(c,'la même place',XR,450,56*z,CRAIE.jaune); }
      if(T>=tLumiereR){ const z=zz(T,tLumiereR); ecrire(c,'Lumière',XR,390,76*z,'#fff'); ecrire(c,'blanche !',XR,480,76*z,'#fff'); }
      if(T>=tWou) coche(c,XR-70,620,.5);
      tab.maj(); return; }
    if(T>=ami){ /* on recommence : six couleurs, douze parts égales */
      fdlDisque(c,fdlParts(12,0),X,Y,R,{z:zz(T,tRecom)});
      if(T>=q&&T>=tCombien) ecrire(c,'?',X,Y,110*zz(T,tCombien),CRAIE.jaune);
      if(T>=tSix2){ const z=zz(T,tSix2); FDL_COUL.forEach((h,k)=>fdlCrayon(c,XR-150+(k%3)*130+60,100+Math.floor(k/3)*70,110,h,{z}));
        ecrire(c,`6${NBf}couleurs`,XR,290,64*z,CRAIE.blanc); }
      if(T>=tDouze2){ const z=zz(T,tDouze2); ecrire(c,`12${NBf}parts`,XR,420,64*z,CRAIE.blanc); ecrire(c,'égales',XR,500,64*z,CRAIE.blanc); }
      tab.maj(); return; }
    if(T>=rat){ /* mes amis colorient le reste… plus de place pour le vert ; le disque tourne : pas blanc */
      const nb=4+Math.min(8,Math.floor(8*fdlU(T,tAmis1,tReste1+.5-tAmis1))), couls=RATE.map((h,i)=>i<nb?h:null);
      if(T<tTourne1) fdlDisque(c,couls,X,Y,R); else fdlTourne(c,T,RATE,tTourne1,X,Y,R,{blanc:false});
      [0,1,2,4,5].forEach(k=>{ const t=k===0?rat:tAmis1+(k-1)*.25; if(T>=t) fdlCrayon(c,640+[0,1,2,3,3,4][k]*100,110,95,FDL_COUL[k],{z:k?zz(T,t):1}); });
      if(T>=tVert1){ const z=zz(T,tVert1); fdlCrayon(c,XR+80,250,170,FDL_COUL[3],{z}); fdlCroix(c,XR-5,250,50); }
      if(T>=tPlace1&&T<tTourne1){ ecrire(c,'Plus de place',XR,370,56*zz(T,tPlace1),CRAIE.faux); ecrire(c,'pour le vert',XR,440,56*zz(T,tPlace1),CRAIE.faux); }
      if(T>=tPas1){ const z=zz(T,tPas1); ecrire(c,'Pas de lumière',XR,420,52*z,CRAIE.faux); ecrire(c,'blanche.',XR,495,52*z,CRAIE.faux); }
      tab.maj(); return; }
    /* mon disque : 12 parts ; j'en colorie 4 en rouge */
    if(T>=finTitre){ const nb=T<tQuatre0?0:Math.min(4,Math.floor(4*fdlU(T,tQuatre0,.8))+1);
      fdlDisque(c,RATE.map((h,i)=>i<nb?h:null),X,Y,R,{z:zz(T,finTitre)}); }
    if(T>=tDouze0) ecrire(c,`12${NBf}parts`,XR,150,72*zz(T,tDouze0),CRAIE.blanc);
    if(T>=tQuatre0) ecrire(c,`4${NBf}parts`,XR,320,72*zz(T,tQuatre0),FDL_COUL[0]);
    if(T>=tRouge0) ecrire(c,'en rouge',XR,410,64*zz(T,tRouge0),FDL_COUL[0]);
    if(T>=tPref){ const z=zz(T,tPref); c.save(); c.translate(XR,560); c.scale(z*1.4,z*1.4); c.fillStyle=FDL_COUL[0]; c.beginPath(); c.moveTo(0,30);
      c.bezierCurveTo(-60,-10,-30,-55,0,-25); c.bezierCurveTo(30,-55,60,-10,0,30); c.fill(); c.restore(); }
    tab.maj();
  }

  const qd=dit('03-question'), rd=dit('03b-reponse');
  qd('Question !'); const phraseQ=[qd('Combien de parts'),qd('pour chaque couleur ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  rd('Réponse A !'); const rep=[rd('Deux parts sur douze :'),rd('deux douzièmes,'),rd("c'est un sixième.")];
  const tq=(w,n=1)=>mq(w,n)-q;
  const choix=[[`2${NBf}parts chacune`,tq('A'),tq('chacune')],['<span class="long">4 pour le rouge,<br>2 pour les autres</span>',tq('B'),tq('autres')],[`1${NBf}part chacune`,tq('C'),tq('chacune',2)]];

  const sect=(n,k,coul)=>{ const a1=(-90+360/n*k)*Math.PI/180, a2=(-90+360/n*(k+1))*Math.PI/180;
    return `<path d="M120 125 L${120+95*Math.cos(a1)} ${125+95*Math.sin(a1)} A95 95 0 0 1 ${120+95*Math.cos(a2)} ${125+95*Math.sin(a2)} Z" fill="${coul}" stroke="#1f2937" stroke-width="3"/>`; };
  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    fdlParts(12).map((h,k)=>sect(12,k,h)).join('')+`<circle cx="120" cy="125" r="95" fill="none" stroke="#f8f9fa" stroke-width="5"/>`+
    `<text x="268" y="168" font-family="Segoe UI" font-weight="800" font-size="110" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,ami+1,'12 parts,<br>6 couleurs…<br>combien<br>chacune ?',mini);
  return { clips,FIN,titre:'Comment obtenir une lumière blanche ?',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',
    cuts:[finTitre,rat,ami,q,r,finR,phr,com,f],
    question:{ qc:'03-question',rc:'03b-reponse',finR,cpt:fin('03-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<finR) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<rat){ T<tQuatre0?g.montre():g.fier(); }
      else if(T<ami){ T<tVert1?g.montre():g.oups(); }
      else if(T<q){ T<tSix2?g.ouvre():g.montre(); }
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tA?g.ouvre():g.pouce(); }
      else if(T<phr){ T<tWou?g.montre():g.fier(); }
      else if(T<com) g.ouvre();
      else if(T<f){ T<cRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.fier(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
