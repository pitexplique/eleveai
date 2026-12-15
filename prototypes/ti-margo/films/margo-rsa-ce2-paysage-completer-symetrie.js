/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — PAYSAGE 79 : « La dentelle de la dentellière » (micro ce2_symetrie_completer), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-completer-symetrie-paysage.json.
   Margaux, dentellière : coussin rond, fils, fuseaux de bois ; son motif dessiné sur papier quadrillé.
   Leçon : chaque point a un reflet de l'autre côté de l'axe, même ligne, même distance (3 carreaux | 3 carreaux) ; sur l'axe, il ne bouge pas.
   Q1 : un point à 2 carreaux à gauche de l'axe, où est son reflet ? A 2 carreaux à droite, même ligne ; B 4 carreaux ; C une ligne plus haut → A.
   Q2 : trois apprenties ont complété le motif, laquelle l'a rendu symétrique ? A un point décalé, B recopié sans retourner, C le bon reflet → C.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Cs79P.
   ============================================================ */

/* Une étiquette à plusieurs lignes (lignes centrées) */
function etiquetteLignesCs79P(c,lignes,x,y,taille,{fond='#fff9db',coul='#212529',bord='#868e96',z=1,lueur=0}={}){ if(z<=0) return;
  const k=Math.min(1.15,z), t=taille*k, n=lignes.length; c.save(); c.font=`800 ${Math.round(t)}px "Segoe UI"`;
  const w=Math.max(...lignes.map(l=>c.measureText(l).width))+t*.8, pas=t*1.18, h=pas*n+t*.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,t*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,t*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; lignes.forEach((l,i)=>c.fillText(l,x,y+(i-(n-1)/2)*pas+t*.04)); c.restore(); }
/* L'atelier calme : mur crème, plancher */
function atelierCs79PE(c){ c.fillStyle='#fbf3e4'; c.fillRect(-100,-100,1260,820); c.fillStyle='#d9b38c'; c.fillRect(-100,600,1260,120);
  c.strokeStyle='#c8a07a'; c.lineWidth=3; for(let x=-60;x<1160;x+=120){ c.beginPath(); c.moveTo(x,600); c.lineTo(x-40,720); c.stroke(); } }
/* Le coussin rond de dentellière, ses épingles, ses fils et ses fuseaux de bois : centre (x, y) */
function coussinCs79P(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(8,14,190,90,0,0,7); c.fill();
  c.fillStyle='#74c0fc'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,190,90,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,-10,110,46,0,0,7); c.fill();
  c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(k*22,-48); c.lineTo(k*26+(k%2)*10,40); c.stroke(); }
  c.fillStyle='#e03131'; for(let k=-4;k<=4;k++){ c.beginPath(); c.arc(k*24,-44+Math.abs(k)*3,4.5,0,7); c.fill(); }
  /* les fuseaux qui pendent au bord */
  for(let k=-3;k<=3;k++){ const X=k*44, Y=72; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.moveTo(k*20,20); c.lineTo(X,Y); c.stroke();
    c.fillStyle='#b07a3f'; c.beginPath(); c.roundRect(X-7,Y,14,58,6); c.fill(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(X,Y+62,10,7,0,0,7); c.fill(); }
  c.restore(); }
/* MARGAUX, la dentellière : cheveux bruns en chignon, gilet vert, ruban ; (x, yBas), s */
function margauxCs79PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0a370';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-50,-34,44,34,8); c.roundRect(6,-34,44,34,8); c.fill();
  c.fillStyle='#5f3dc4'; c.fillRect(-46,-220,38,190); c.fillRect(8,-220,38,190);
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-64,-420,128,230,26); c.fill(); c.fillStyle='#fff'; c.fillRect(-14,-420,28,200);
  c.strokeStyle='#2f9e44'; c.lineWidth=28; c.lineCap='round';
  c.beginPath(); c.moveTo(-56,-395); c.lineTo(-104,-310); c.lineTo(-150,-330); c.stroke(); c.beginPath(); c.moveTo(56,-395); c.lineTo(84,-300); c.lineTo(70,-230); c.stroke();
  /* un fuseau à la main */
  c.fillStyle=PEAU; c.beginPath(); c.arc(-152,-330,17,0,7); c.arc(70,-228,17,0,7); c.fill();
  c.fillStyle='#b07a3f'; c.save(); c.translate(-160,-330); c.rotate(-.5); c.beginPath(); c.roundRect(-6,-60,12,56,6); c.fill(); c.restore();
  c.fillStyle=PEAU; c.fillRect(-13,-450,26,34); c.beginPath(); c.arc(0,-488,46,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-500,48,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-552,22,0,7); c.fill();
  c.fillStyle='#e64980'; c.fillRect(-14,-536,28,8);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-486,5.5,0,7); c.arc(16,-486,5.5,0,7); c.fill();
  c.strokeStyle='#7a3e1d'; c.lineWidth=4; c.beginPath(); c.arc(0,-470,13,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function margauxBusteCs79P(c,x,y,s){ c.save(); c.beginPath(); c.rect(x-90*s,y-85*s,180*s,165*s); c.clip(); margauxCs79PE(c,x,y+470*s,s); c.restore(); }
/* Une perle du motif sur un croisement */
function perleCs79(c,x,y,{r=12,coul='#5f3dc4',lueur=0,alpha=1}={}){ haloRSA(c,x,y,r*2.6,lueur); c.save(); c.globalAlpha=alpha; c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.restore(); }
/* Le motif : une ligne brisée par les croisements pts = [[i, j], …] du quadrillage R ; perles aux points */
function motifCs79(c,R,pts,{coul='#5f3dc4',lw=7,r=12,alpha=1,perles=true}={}){ if(pts.length<1) return; c.save(); c.globalAlpha=alpha; c.strokeStyle=coul; c.lineWidth=lw; c.lineJoin='round'; c.lineCap='round';
  c.beginPath(); pts.forEach(([i,j],k)=>{ const [x,y]=R.xy(i,j); k?c.lineTo(x,y):c.moveTo(x,y); }); c.stroke(); c.restore();
  if(perles) pts.forEach(([i,j])=>{ const [x,y]=R.xy(i,j); perleCs79(c,x,y,{r,coul,alpha}); }); }
/* Les carreaux comptés le long d'une ligne : de i0 vers i1 sur la ligne j ; n allumés ; numéros au-dessus */
function compteCs79(c,R,i0,i1,j,n,{coul='#fab005',taille=40,dy=-30}={}){ const sg=Math.sign(i1-i0), m=Math.abs(i1-i0);
  for(let k=0;k<m;k++){ const u=Math.max(0,Math.min(1,n-k)); if(u<=0) continue; const [xa,y]=R.xy(i0+sg*k,j), [xb]=R.xy(i0+sg*(k+1),j);
    c.globalAlpha=u; c.strokeStyle=coul; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(xa+sg*8,y); c.lineTo(xb-sg*8,y); c.stroke();
    texteRSA(c,String(k+1),(xa+xb)/2,y+dy,taille,'#d9480f'); c.globalAlpha=1; } }

FILMS['completer-symetrie']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.1,'01-moitie':8.955,'02-meme-distance':10.87,'03-sur-axe':5.07,'04-question':20.77,'04b-reponse':14.95,
    '05-question':12.11,'05b-reponse':14.2,'06-appris':11.34,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.2,'02-meme-distance':1.2,'03-sur-axe':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,mo,md,sa,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:38px!important;min-height:86px;line-height:1.08;} #carte .q{font-size:42px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMarg0=m0('Margaux'), tDent0=m0('dentellière'), tFus0=m0('fuseaux'), tMotif0=m0('motif'), tQuad0=m0('quadrillage');
  const m1=(w,k=1)=>mot('01-moitie',w,k), tMoitie1=m1('moitié'), tGauche1=m1('gauche'), tComp1=m1('compléter'), tSym1=m1('symétrique');
  const m2=(w,k=1)=>mot('02-meme-distance',w,k), tReflet2=m2('reflet'), tCote2=m2('côté'), tLigne2=m2('ligne'), tDist2=m2('distance'), tTrois2=m2('trois'), tAussi2=m2('aussi');
  const m3=(w,k=1)=>mot('03-sur-axe',w,k), tAxe3=m3("l'axe"), tBouge3=m3('bouge'), tLui3=m3('lui-même');
  const mq1=(w,k=1)=>mot('04-question',w,k), tDeuxQ1=mq1('deux'), tGaucheQ1=mq1('gauche'), tRefletQ1=mq1('reflet');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tA1=mr1('A'), tDist1=mr1('distance'), tCote1=mr1('côté'), tLigne1=mr1('ligne'), tDeux1=mr1('deux'), tDroite1=mr1('droite'),
    tQuatre1=mr1('Quatre'), tMonte1=mr1('monté');
  const mq2=(w,k=1)=>mot('05-question',w,k), tAppQ2=mq2('apprenties'), tSymQ2=mq2('symétrique');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tPliee2=mr2('Pliée'), tSup2=mr2('superpose'), tDecale2=mr2('décalé'), tRecop2=mr2('recopié'), tRetour2=mr2('retourner');
  const mA=(w,k=1)=>mot('06-appris',w,k), tCoteA=mA('côté'), tDistA=mA('distance'), tBougeA=mA('bouge');
  const finTitre=tMarg0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a', VIOLET='#5f3dc4';
  const OR='#ffa94d', BL='#74c0fc', J=CRAIE.jaune;
  /* le grand quadrillage de la leçon : 10 × 6 carreaux, axe sur la colonne 5 */
  const G={x:248,y:150,s:56,cols:10,rows:6}, AX=5;
  const GAUCHE=[[5,6],[3,5],[1,4],[2,3],[1,2],[3,1],[5,0]], miroir=pts=>pts.map(([i,j])=>[2*AX-i,j]);
  const grille=c=>quadrillageRSA(c,G,{nombres:false,depart:0,lw:2});
  const axeG=(c,o={})=>{ const [x,y0]=[G.x+AX*G.s,G.y]; axeRSA(c,x,y0-30,x,y0+G.rows*G.s+30,o); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tCoteA) ecrire(c,"de l'autre côté de l'axe",528,250,60,OR);
      if(T>=tDistA) ecrire(c,'même ligne, même distance',528,400,60,BL);
      if(T>=tBougeA) ecrire(c,`sur l'axe${NBSP}: il ne bouge pas`,528,550,60,J);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=mo){ atelierCs79PE(c); const R=grille(c);
      if(T<md){ /* 01 : la moitié gauche ; il manque l'autre moitié */
        axeG(c,{u:entreE(T,tGauche1,tGauche1+.5)});
        motifCs79(c,R,GAUCHE);
        if(T>=tComp1){ c.save(); c.setLineDash([12,10]); motifCs79(c,R,miroir(GAUCHE),{alpha:.35,perles:false}); c.restore(); }
        if(T>=tMoitie1) etiquetteME(c,'la moitié du motif',528,80,54,{z:zoom(T,tMoitie1,.45),coul:VIOLET});
        if(T>=tComp1) etiquetteME(c,T>=tSym1?"il manque l'autre moitié : symétrique ?":"il manque l'autre moitié",528,630,46,{z:zoom(T,tComp1,.45),coul:ROSE,lueur:T>=tSym1?1:0});
        tab.maj(); return; }
      axeG(c); motifCs79(c,R,GAUCHE);
      if(T<sa){ /* 02 : le point à 3 carreaux de l'axe ; son reflet, même ligne, même distance */
        const [px,py]=R.xy(2,3), [qx]=R.xy(8,3);
        perleCs79(c,px,py,{lueur:1});
        if(T>=tLigne2){ c.save(); c.strokeStyle='rgba(28,126,214,.6)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(px,py); c.lineTo(qx,py); c.stroke(); c.restore(); }
        if(T>=tTrois2) compteCs79(c,R,2,5,3,(T-tTrois2)/.35);
        if(T>=tAussi2) compteCs79(c,R,5,8,3,(T-tAussi2)/.3);
        if(T>=tReflet2) perleCs79(c,qx,py,{coul:ROUGE,lueur:T>=tAussi2?1:0,alpha:douxE(entreE(T,tReflet2,tReflet2+.5))});
        if(T>=tCote2&&T<tTrois2) etiquetteME(c,T>=tDist2?'même ligne, même distance':(T>=tLigne2?"de l'autre côté, même ligne":"de l'autre côté"),528,80,50,{z:zoom(T,tCote2,.45),coul:BLEU});
        if(T>=tTrois2) etiquetteME(c,T>=tAussi2?`3 carreaux${NBSP}│${NBSP}3 carreaux`:'3 carreaux',528,630,54,{z:zoom(T,tTrois2,.45),coul:ORANGE,lueur:T>=tAussi2?1:0});
        tab.maj(); return; }
      /* 03 : le point sur l'axe ne bouge pas ; le motif se complète */
      const [px,py]=R.xy(5,6); perleCs79(c,px,py,{lueur:T>=tAxe3?1:0,coul:ROUGE});
      if(T>=tLui3) motifCs79(c,R,miroir(GAUCHE),{coul:ROUGE,alpha:douxE(entreE(T,tLui3,tLui3+.6))});
      if(T>=tAxe3) etiquetteME(c,T>=tBouge3?`sur l'axe${NBSP}: il ne bouge pas`:"sur l'axe",528,80,54,{z:zoom(T,tAxe3,.45),coul:ROUGE});
      if(T>=tLui3) etiquetteME(c,'son reflet = lui-même',528,630,52,{z:zoom(T,tLui3,.45),coul:VERT,lueur:1});
      tab.maj(); return; }
    /* l'accroche : Margaux, son coussin et ses fuseaux ; le motif sur papier quadrillé */
    atelierCs79PE(c);
    c.fillStyle='#b07a3f'; c.fillRect(250,500,460,24); c.fillStyle='#8a5a2b'; c.fillRect(280,524,22,80); c.fillRect(660,524,22,80);
    coussinCs79P(c,480,420,1);
    c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(66,198,190,170); c.fillStyle='#fff'; c.fillRect(60,190,190,170);
    const Rp=quadrillageRSA(c,{x:75,y:205,s:16,cols:10,rows:6},{nombres:false,depart:0,lw:1.5,fond:'#fff'});
    motifCs79(c,Rp,[...GAUCHE,...miroir(GAUCHE).reverse()],{lw:3,r:4});
    margauxCs79PE(c,860,640,.9);
    if(T>=tMarg0) etiquetteME(c,T>=tDent0?'Margaux, dentellière':'Margaux',815,70,52,{z:zoom(T,tMarg0,.45),coul:BLEU});
    if(T>=tFus0) etiquetteME(c,'des fuseaux',480,640,54,{z:zoom(T,tFus0,.45),coul:'#8a5a2b'});
    if(T>=tMotif0) etiquetteLignesCs79P(c,T>=tQuad0?['son motif','sur un quadrillage']:['son motif'],160,T>=tQuad0?98:84,40,{z:zoom(T,tMotif0,.45),coul:VIOLET,lueur:T>=tQuad0?1:0});
    tab.maj();
  }
  /* Q1 (x < 512) : un point à 2 carreaux à gauche de l'axe ; son reflet */
  function question1(c,T){ const enR=T>=r1, G1={x:-40,y:156,s:60,cols:9,rows:5}, ax=4;
    atelierCs79PE(c); margauxBusteCs79P(c,-24,66,.75);
    const R=quadrillageRSA(c,G1,{nombres:false,depart:0,lw:2}), [xa,ya]=R.xy(ax,5), [,yb]=R.xy(ax,0);
    axeRSA(c,xa,ya-12,xa,yb+12,{u:1});
    const [px,py]=R.xy(2,2), [qx]=R.xy(6,2), [bx]=R.xy(8,2), [,cy]=R.xy(6,3);
    perleCs79(c,px,py,{lueur:1});
    if(!enR){
      if(T>=tDeuxQ1) compteCs79(c,R,2,4,2,(T-tDeuxQ1)/.3,{taille:42,dy:-38});
      if(T>=tGaucheQ1) etiquetteME(c,"à 2 carreaux de l'axe",290,64,40,{z:zoom(T,tGaucheQ1,.45),coul:ORANGE});
      if(T>=tRefletQ1) etiquetteME(c,`son reflet${NBSP}?`,256,542,54,{z:zoom(T,tRefletQ1,.45),coul:ROSE,lueur:1});
      return; }
    compteCs79(c,R,2,4,2,(T-tDist1)/.3,{taille:42,dy:-38});
    if(T>=tCote1) compteCs79(c,R,4,6,2,(T-tCote1)/.3,{taille:42,dy:-38});
    if(T>=tQuatre1){ choixSurDessinRSA(c,'B',bx,py,{cote:[0,-40],coul:'#868e96'}); perleCs79(c,bx,py,{coul:'#868e96',alpha:.7}); }
    if(T>=tMonte1){ choixSurDessinRSA(c,'C',qx,cy,{cote:[0,-40],coul:'#868e96'}); perleCs79(c,qx,cy,{coul:'#868e96',alpha:.7}); }
    if(T>=tLigne1) perleCs79(c,qx,py,{coul:ROUGE,lueur:T>=tDeux1?1:0,alpha:douxE(entreE(T,tLigne1,tLigne1+.4))});
    if(T>=tDeux1&&T<tQuatre1) etiquetteME(c,T>=tDroite1?'2 carreaux à droite':'2 carreaux',256,542,50,{z:zoom(T,tDeux1,.45),coul:VERT,lueur:1});
    if(T>=tQuatre1) etiquetteLignesCs79P(c,[`✗ B${NBSP}: 4, du point`,'à son reflet'],256,560,38,{z:zoom(T,tQuatre1,.45),coul:ROUGE});
    if(T>=tMonte1) etiquetteME(c,`✗ C${NBSP}: monté d'une ligne`,256,668,38,{z:zoom(T,tMonte1,.45),coul:ROUGE});
  }
  /* Q2 (x < 512) : les 3 feuilles des apprenties ; la C se plie et se superpose */
  function question2(c,T){ const enR=T>=r2, s=27, H=[[3,6],[1,4],[2,2],[3,0]];
    const FE=[{x:-84,l:'A',droite:[[3,6],[4,4],[4,2],[3,0]]},{x:114,l:'B',droite:H.map(([i,j])=>[i+3,j])},{x:312,l:'C',droite:miroir3(H)}];
    function miroir3(p){ return p.map(([i,j])=>[6-i,j]); }
    atelierCs79PE(c); margauxBusteCs79P(c,-24,66,.75);
    FE.forEach((F,k)=>{ const Gk={x:F.x+10,y:208,s,cols:6,rows:6}, lv=enR?((k===2&&T>=tSup2&&T<tDecale2)||(k===0&&T>=tDecale2&&T<tRecop2)||(k===1&&T>=tRecop2)?1:0):0;
      if(lv){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(F.x-7,143,196,252,16); c.fill(); }
      c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(F.x+5,156,182,234); c.fillStyle='#fff'; c.fillRect(F.x,150,182,234);
      texteRSA(c,F.l,F.x+91,177,34,'#495057');
      const dess=kk=>{ const R=quadrillageRSA(kk,Gk,{nombres:false,depart:0,lw:1.5,fond:'#fff'}); motifCs79(kk,R,H,{lw:5,r:6});
        motifCs79(kk,R,F.droite,{lw:5,r:6,coul:'#e03131'}); };
      const ax=Gk.x+3*s;
      if(k===2&&enR&&T>=tPliee2){ const p=T<tDecale2?douxE(entreE(T,tPliee2,tSup2+.2)):1-douxE(entreE(T,tDecale2-.3,tDecale2+.2)); pliageRSA(c,ax,dess,{p,cote:'droite'}); }
      else dess(c);
      axeRSA(c,ax,Gk.y-12,ax,Gk.y+6*s+12,{u:1,lw:4});
      if(k===0&&enR&&T>=tDecale2){ const [x,y]=[Gk.x+4*s,Gk.y+2*s]; haloRSA(c,x,y,22,(Math.sin(T*9)+1)/2); }
    });
    if(!enR){
      if(T>=tAppQ2) etiquetteME(c,'3 apprenties',256,70,50,{z:zoom(T,tAppQ2,.45),coul:BLEU});
      if(T>=tSymQ2) etiquetteME(c,`laquelle est symétrique${NBSP}?`,214,470,42,{z:zoom(T,tSymQ2,.45),coul:ROSE,lueur:1});
      return; }
    if(T>=tSup2) etiquetteME(c,`✓ C${NBSP}: se superpose`,214,470,46,{z:zoom(T,tSup2,.45),coul:VERT,lueur:T<tDecale2?1:0});
    if(T>=tDecale2) etiquetteME(c,`✗ A${NBSP}: un point décalé`,214,570,42,{z:zoom(T,tDecale2,.45),coul:ROUGE});
    if(T>=tRecop2) etiquetteME(c,T>=tRetour2?`✗ B${NBSP}: recopié, pas retourné`:`✗ B${NBSP}: recopié`,214,665,40,{z:zoom(T,tRecop2,.45),coul:ROUGE});
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Un point du motif'),qa('est à deux carreaux'),qa("à gauche de l'axe."),qa(`Où est son reflet${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Trois apprenties'),qb('ont complété le motif.'),qb("Laquelle l'a rendu"),qb(`symétrique${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[["à 2 carreaux<br>à droite de l'axe,<br>sur la même ligne",tqa('A'),tqa('ligne')],["à 4 carreaux<br>à droite de l'axe",tqa('B'),tqa("l'axe",3)],['à 2 carreaux<br>à droite,<br>une ligne plus haut',tqa('C'),tqa('haut')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('2 carreaux à droite',[tDeux1,mr1('carreaux'),mr1('à',2),tDroite1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la feuille A',tqb('A'),tqb('A')+.4],['la feuille B',tqb('B'),tqb('B')+.4],['la feuille C',tqb('C'),tqb('C')+.4]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[dit('05b-reponse').jusque('sa')('sa moitié se superpose')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,sa+3,'Compléter<br>par symétrie');
  return { clips,FIN,titre:'La dentelle de la dentellière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,mo,md,sa,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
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
