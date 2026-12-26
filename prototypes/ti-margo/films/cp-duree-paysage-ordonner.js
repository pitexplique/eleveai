/* ============================================================
   Série Ti Margo, CP durée — PAYSAGE 04 : « Le bus de Samuel » (micro cp_duree_ordonner), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-duree-ordonner-paysage.json (Julie −6). Remplace la paysage Manim de cp_duree_ordonner.
   Samuel, chauffeur de bus (chemise bleue), son bus scolaire jaune (busE), le tableau de sa journée.
   La journée va du matin au soir ; dans le même matin, la plus petite heure vient d'abord ; 7, 8, 9 se suivent.
   Questions : les canards à 9 heures, le plein à 11 heures → A (les canards d'abord) ; trois cartes → C (départ, déjeuner, enfants).
   Les cartes ne volent pas : dans la réponse, elles paraissent à leur place sur la frise. Questions à x < 512. Ceinture blanche. Suffixe Cpd4.
   ============================================================ */

/* Samuel, le chauffeur : chemise bleu ciel, cravate bleu marine, lunettes ; montre = le bras droit tendu vers l'avant, à hauteur d'épaule */
function samuelCpd4(c,x,yBas,s=1,{dir=1,montre=false}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s);
  const PEAU='#c68642', CH='#74c0fc', BORD='#1864ab';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,118); c.fillRect(4,-135,24,118);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,36,18,6); c.fill();
  const hg=[-58,-142], hd=montre?[112,-214]:[58,-142];
  c.strokeStyle=CH; c.lineWidth=17; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(hg[0],hg[1]); c.stroke(); c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle=CH; c.strokeStyle=BORD; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle='#1f3a93'; c.beginPath(); c.moveTo(-6,-248); c.lineTo(6,-248); c.lineTo(9,-170); c.lineTo(0,-158); c.lineTo(-9,-170); c.closePath(); c.fill();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(16,-226,20,14,3); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-298,35,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-12,-286,8,0,7); c.moveTo(20,-286); c.arc(12,-286,8,0,7); c.moveTo(-4,-286); c.lineTo(4,-286); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,3.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.arc(hd[0],hd[1],12,0,7); c.fill();
  c.restore(); }
/* La tête de Samuel seule (mêmes traits que samuelCpd4), centrée en (x, y), de rayon r */
function teteSamuelCpd4(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r/34,r/34); c.translate(0,288); const PEAU='#c68642';
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-288,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-298,35,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(-12,-286,8,0,7); c.moveTo(20,-286); c.arc(12,-286,8,0,7); c.moveTo(-4,-286); c.lineTo(4,-286); c.stroke();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,3.5,0,7); c.fill(); }
  c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Le bus avec Samuel au volant : son visage dans le pare-brise (à gauche, l'avant du bus) */
function busSamCpd4(c,x,yBas,w){ busE(c,x,yBas,w); const h=w*.42, x0=x-w/2, y0=yBas-h, px=x0+10, pw=w*.13, py=y0+h*.3, ph=h*.36;
  if(w<240){ /* petit bus (cartes) : le phare commun (rayon 9 fixe) mangerait la vitre ; on le recouvre et on en met un à sa taille */
    c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,[34,22,14,14]); c.clip();
    c.fillStyle='#fcc419'; c.fillRect(x0,py+ph-2,pw+16,yBas-(py+ph)+2); c.fillStyle='#1c7ed6'; c.fillRect(x0,yBas-h*.3,pw+16,h*.1); c.restore();
    c.fillStyle='#343a40'; c.beginPath(); c.arc(x0+w*.2,yBas,h*.16,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*.2,yBas,h*.07,0,7); c.fill();
    c.strokeStyle='#5c3d0a'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,w,h,[34,22,14,14]); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#5c3d0a'; c.lineWidth=3; c.beginPath(); c.roundRect(px,py,pw,ph,[16,6,6,6]); c.fill(); c.stroke();
    const rp=Math.max(2.5,h*.06); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x0+5+rp,yBas-h*.13,rp,0,7); c.fill(); }
  c.save(); c.beginPath(); c.roundRect(px,py,pw,ph,[16,6,6,6]); c.clip();
  c.fillStyle='#74c0fc'; c.fillRect(px,py+ph*.78,pw,ph*.3);
  teteSamuelCpd4(c,px+pw/2,py+ph*.48,Math.min(pw,ph)*.4); c.restore(); }
/* Un canard qui se dandine (local tourné vers la droite) */
function canardCpd4(c,x,yBas,s=1,{dir=1,T=0,k=0}={}){ c.save(); c.translate(x,yBas); c.rotate(.08*Math.sin(T*6+k)); c.scale(s*dir,s);
  c.strokeStyle='#f76707'; c.lineWidth=5; c.beginPath(); c.moveTo(-6,-14); c.lineTo(-10,0); c.moveTo(8,-14); c.lineTo(10,0); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,-34,38,24,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-34,-40); c.lineTo(-52,-54); c.lineTo(-38,-26); c.closePath(); c.fill();
  c.beginPath(); c.arc(28,-66,17,0,7); c.fill(); c.stroke();
  c.fillStyle='#f59f00'; c.beginPath(); c.ellipse(48,-63,12,5,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(33,-70,3.5,0,7); c.fill();
  c.strokeStyle='#dee2e6'; c.lineWidth=3; c.beginPath(); c.arc(-4,-34,14,.2,2.6); c.stroke();
  c.restore(); }
/* La pompe à essence : (x, yBas) ; h de haut ; le tuyau et le pistolet pendus sur le côté */
function pompeCpd4(c,x,yBas,h){ const w=h*.42, x0=x-w/2, y0=yBas-h;
  c.fillStyle='#e03131'; c.strokeStyle='#8f1d1d'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y0,w,h,[14,14,4,4]); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(x0+w*.14,y0+h*.12,w*.72,h*.22,6); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(x0+w*.22,y0+h*.18,w*.56,h*.1);
  c.fillStyle='#f8f9fa'; c.fillRect(x0+w*.14,y0+h*.48,w*.72,h*.1);
  c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.moveTo(x0+w,y0+h*.4); c.quadraticCurveTo(x0+w+h*.2,y0+h*.6,x0+w+h*.08,y0+h*.86); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x0+w+h*.02,y0+h*.84,h*.12,h*.07,4); c.fill();
  c.fillStyle='#868e96'; c.fillRect(x0-6,yBas-8,w+12,10); }
/* La campagne : le ciel, les champs, la route (y 560 → 680) et sa ligne blanche */
function routeCpd4(c){ const g=c.createLinearGradient(0,0,0,460); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,520);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(200,470,560,110,0,Math.PI,0); c.ellipse(950,480,520,130,0,Math.PI,0); c.fill();
  c.fillStyle='#b2f2bb'; c.fillRect(-170,460,1396,100);
  c.fillStyle='#868e96'; c.fillRect(-170,560,1396,120);
  c.fillStyle='#f8f9fa'; for(let x=-160;x<1230;x+=110) c.fillRect(x,616,60,8);
  c.fillStyle='#b2f2bb'; c.fillRect(-170,680,1396,80); }
/* Le ciel, le soleil, la lune (comme dans « La journée de la garde forestière ») : 0 matin, 1 midi, 2 après-midi, 3 soir */
function cielCpd4(c,x0,y0,w,h,k){ const g=c.createLinearGradient(0,y0,0,y0+h);
  if(k===0){ g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#ffc9a8'); } else if(k===3){ g.addColorStop(0,'#0b1d3a'); g.addColorStop(1,'#25436f'); }
  else { g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#e7f5ff'); }
  c.fillStyle=g; c.fillRect(x0,y0,w,h); }
function soleilCpd4(c,x,y,r){ c.strokeStyle='#fab005'; c.lineWidth=Math.max(3,r*.12); c.lineCap='round';
  for(let k=0;k<10;k++){ const a=k/10*2*Math.PI; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.25,y+Math.sin(a)*r*1.25); c.lineTo(x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6); c.stroke(); }
  c.lineCap='butt'; c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
function luneCpd4(c,x,y,r,fond){ c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle=fond; c.beginPath(); c.arc(x+r*.45,y-r*.2,r*.85,0,7); c.fill(); }
/* Une case de frise (moment k) : (cx, y0) le milieu du haut, w × h, son nom dans la bande blanche du bas */
const MOMENTS_CPD4=['le matin','midi','l\'après-midi','le soir'];
function caseCpd4(c,cx,y0,w,h,k,{z=1,lueur=0,taille=null}={}){ if(z<=0) return; const kk=Math.min(1.1,z);
  c.save(); c.translate(cx,y0+h/2); c.scale(kk,kk); c.translate(-cx,-(y0+h/2)); const x0=cx-w/2, hc=h*.72;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0-12,y0-12,w+24,h+24,26); c.fill(); }
  c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,18); c.clip();
  cielCpd4(c,x0,y0,w,hc,k); c.fillStyle=k===3?'#1f4d36':'#69db7c'; c.fillRect(x0,y0+hc*.8,w,hc*.2);
  const r=Math.min(w,hc)*.14;
  if(k===0) soleilCpd4(c,cx-w*.22,y0+hc*.72,r); else if(k===1) soleilCpd4(c,cx,y0+hc*.3,r); else if(k===2) soleilCpd4(c,cx+w*.24,y0+hc*.48,r);
  else { luneCpd4(c,cx+w*.18,y0+hc*.32,r,'#14294b'); c.fillStyle='#fff3bf'; for(const [dx,dy] of [[-.3,.25],[-.08,.5],[-.22,.62]]){ c.beginPath(); c.arc(cx+w*dx,y0+hc*dy,3.5,0,7); c.fill(); } }
  c.fillStyle='#fff'; c.fillRect(x0,y0+hc,w,h-hc); c.restore();
  c.strokeStyle=lueur>.5?'#f08c00':'#495057'; c.lineWidth=lueur>.5?7:4; c.beginPath(); c.roundRect(x0,y0,w,h,18); c.stroke();
  let t=taille||Math.round(h*.16); c.font=`800 ${t}px "Segoe UI"`; const tx=MOMENTS_CPD4[k], mw=c.measureText(tx).width; if(mw>w-18){ t=Math.floor(t*(w-18)/mw); c.font=`800 ${t}px "Segoe UI"`; } c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(MOMENTS_CPD4[k],cx,y0+hc+(h-hc)/2+2); c.restore(); }
/* Une flèche horizontale de x1 à x2 (y) */
function flecheCpd4(c,x1,x2,y,coul='#495057',ep=8,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=ep;
  c.beginPath(); c.moveTo(x1,y); c.lineTo(x2-ep*2.2,y); c.stroke(); c.beginPath(); c.moveTo(x2,y); c.lineTo(x2-ep*3,y-ep*2); c.lineTo(x2-ep*3,y+ep*2); c.closePath(); c.fill(); c.restore(); }
/* Une carte dessinée (k : 0 le bus part au soleil levant, 1 Samuel déjeune à midi, 2 les enfants descendent du bus l'après-midi) */
const CARTES_CPD4=['départ','déjeuner','enfants'];
function carteCpd4(c,cx,cy,w,h,k,{z=1,lueur=0}={}){ if(z<=0) return; const kk=Math.min(1.1,z), x0=cx-w/2, y0=cy-h/2, hc=h*.72;
  c.save(); c.translate(cx,cy); c.scale(kk,kk); c.translate(-cx,-cy);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x0-12,y0-12,w+24,h+24,24); c.fill(); }
  c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,16); c.clip();
  cielCpd4(c,x0,y0,w,hc,k===0?0:k===1?1:2); c.fillStyle='#868e96'; c.fillRect(x0,y0+hc*.78,w,hc*.22);
  const s=Math.min(w/360,hc/108);
  if(k===0){ soleilCpd4(c,x0+w*.09+hc*.136,y0+hc*.5,hc*.085); /* 26/12 (7e fille, ORD13) : soleils à 9 % des bords */ busSamCpd4(c,cx+w*.12,y0+hc*.8,w*.5); }
  else if(k===1){ soleilCpd4(c,x0+w*.09+hc*.144+3,y0+w*.09+hc*.144,hc*.09);
    { const bx=cx+w*.27, bb=y0+hc*.78, rt=hc*.13; c.fillStyle='#74c0fc'; c.strokeStyle='#1864ab'; c.lineWidth=2; c.beginPath(); c.roundRect(bx-rt*1.3,bb-rt*2.2,rt*2.6,rt*2.2,[rt*.6,rt*.6,0,0]); c.fill(); c.stroke(); teteSamuelCpd4(c,bx,bb-rt*3.1,rt); }
    c.fillStyle='#a0692e'; c.fillRect(cx-w*.32,y0+hc*.74,Math.max(w*.52,w*.59-hc*.169+14),hc*.06); /* 26/12 (7e fille, ORD16) : la table passe sous Samuel */ c.fillRect(cx-w*.3,y0+hc*.8,w*.025,hc*.2); c.fillRect(cx+w*.155,y0+hc*.8,w*.025,hc*.2);
    c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(cx-w*.08,y0+hc*.7,Math.min(w*.2,w*.35-hc*.169-16),hc*.08,0,0,7) /* 25/12 (6e fille) : l'assiette à 10 px de Samuel, même dans la petite carte */; c.fill(); c.stroke();
    c.fillStyle='#e9b872'; c.strokeStyle='#a0692e'; c.beginPath(); c.roundRect(cx-w*.08,y0+hc*.55,w*.14,hc*.11,6); c.fill(); c.stroke(); /* le sandwich, petit, devant Samuel */
    c.fillStyle='#8ce99a'; c.fillRect(cx-w*.07,y0+hc*.59,w*.12,hc*.03);
    c.fillStyle='#ff8787'; c.beginPath(); c.arc(cx-w*.2,y0+hc*.63,hc*.06,0,7); c.fill(); }
  else { busSamCpd4(c,cx-w*.17,y0+hc*.8,w*.44); /* 25/12 (6e fille) : enfants séparés et loin du bus ; 26/12 (7e fille, ORD12) : bus un peu plus petit, enfants calés à 12 px du bord droit */
    const hk=hc*(w<250?.85:1); /* 26/12 (7e fille, ORD16) : enfants un peu plus petits dans la carte étroite, loin du bus */
    const xK2=Math.min(cx+w*.22+hk*.27,x0+w*.9-hk*.07);
    { const rS=hc*.055, xD=xK2+hk*.07, libre=x0+w-xD, aDroite=libre>=rS*3.2+20, yS=aDroite?y0+hc*.15+rS*1.6:y0+w*.09+rS*1.6; /* 26/12 (7e fille, ORD14) : soleil en haut à droite s'il y a la place (grande carte), sinon au-dessus du bus (petite carte) ; dessiné après le bus, jamais caché */
      soleilCpd4(c,aDroite?(xD+x0+w)/2:cx-w*.17,yS,rS); }
    for(const [dx,col] of [[0,'#f783ac'],[1,'#ffa94d']]){ const xx=xK2-(1-dx)*hk*.27, yb=y0+hc*.86; c.fillStyle=col; c.beginPath(); c.roundRect(xx-hk*.07,yb-hk*.3,hk*.14,hk*.22,5); c.fill();
      c.fillStyle='#c68642'; c.beginPath(); c.arc(xx,yb-hk*.38,hk*.08,0,7); c.fill(); c.fillStyle='#495057'; c.fillRect(xx-hk*.06,yb-hk*.08,hk*.04,hk*.08); c.fillRect(xx+hk*.02,yb-hk*.08,hk*.04,hk*.08); } }
  c.fillStyle='#fff'; c.fillRect(x0,y0+hc,w,h-hc); c.restore();
  c.strokeStyle=lueur>.5?'#f08c00':'#495057'; c.lineWidth=lueur>.5?6:4; c.beginPath(); c.roundRect(x0,y0,w,h,16); c.stroke();
  c.font=`800 ${Math.round((h-hc)*.62)}px "Segoe UI"`; c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(CARTES_CPD4[k],cx,y0+hc+(h-hc)/2+2);
  c.restore(); }
/* Le tableau de Samuel, sur son pied : les quatre moments en petit */
function tableauCpd4(c,x,y,z=1){ if(z<=0) return; const k=Math.min(1.1,z);
  c.fillStyle='#5c3d1e'; c.fillRect(x-8,y+70,16,640-y-70);
  c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#5c3d1e'; c.lineWidth=8; c.beginPath(); c.roundRect(-112,-72,224,144,12); c.fill(); c.stroke();
  for(let i=0;i<4;i++) caseCpd4(c,-78+i*52,-50,44,96,i,{taille:1});
  c.restore(); }

FILMS['ordonner']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.68,'01-ordre':7.545,'02-heures':8.885,'03-suivante':8.475,'04-question':21.405,'04b-reponse':7.665,
    '05-question':19.89,'05b-reponse':12.565,'06-appris':9.73,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-ordre':1.4,'02-heures':1.4,'03-suivante':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,or,he,su,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:34px!important;min-height:66px;line-height:1.05;} #carte .q{font-size:37px!important;line-height:1.03;} html.cpd4R #carte .q{font-size:36px!important;line-height:1.02;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); }

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSamuel0=m0('Samuel'), tTableau0=m0('tableau'), tNote0=m0('note');
  const m1=(w,n=1)=>mot('01-ordre',w,n), tAbord1=m1('D\'abord'), tMidi1=m1('midi'), tPuis1=m1('Puis'), tAprem1=m1('l\'après-midi'), tPuisB1=m1('Puis',2), tEnfin1=m1('enfin'), tSoir1=m1('soir');
  const m2=(w,n=1)=>mot('02-heures',w,n), tPart2=m2('part'), tSept2=m2('7'), tEcole2=m2('l\'école'), tHuit2=m2('8'), tPetite2=m2('petite'), tPremier2=m2('premier');
  const m3=(w,n=1)=>mot('03-suivante',w,n), tSuivent3=m3('suivent'), tNombres3=m3('nombres'), tAvant3=m3('Avant'), tSept3=m3('7'), tApres3=m3('Après'), tNeuf3=m3('9');
  const mq1=(w,n=1)=>mot('04-question',w,n), tNeufQ1=mq1('9'), tCanardsQ1=mq1('canards'), tPleinQ1=mq1('plein'), tOnzeQ1=mq1('11'), tPremierQ1=mq1('premier');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tNeuf1r=mr1('9'), tOnze1r=mr1('11'), tAbord1r=mr1('d\'abord');
  const mq2=(w,n=1)=>mot('05-question',w,n), tOrdreQ2=mq2('ordre'), tA_Q2=mq2('A');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tPart2r=mr2('part'), tDej2r=mr2('déjeune'), tRam2r=mr2('ramène'), tAvance2r=mr2('avance');
  const mA=(w,n=1)=>mot('06-appris',w,n), tMatinA=mA('matin'), tSoirA=mA('soir'), tPetiteA=mA('petite'), tAbordA=mA('d\'abord'), tSuivA=mA('suivante');
  const finTitre=tSamuel0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', FONCE='#212529', ROSE='#c2255c';
  const lu=(T,t,d=.5)=>T>=t?Math.min(1,(T-t)/d):0;
  const voile=(c,a=.55)=>{ c.fillStyle=`rgba(255,255,255,${a})`; c.fillRect(-170,-40,1396,800); };
  /* la grande frise : 4 cases de 230 × 300, des flèches entre elles */
  const FX=[75,371,667,963], FW=230, FY=170, FH=300;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : la frise, puis 7 → 8 → 9 */
      routeCpd4(c); voile(c,.62);
      const AX=[130,390,650,910];
      for(let k=0;k<4;k++){ caseCpd4(c,AX[k],120,200,180,k,{lueur:k===0?lu(T,tMatinA)*(T<tSoirA?1:.3):k===3?lu(T,tSoirA)*(T<tPetiteA?1:.3):0});
        if(k<3) flecheCpd4(c,AX[k]+110,AX[k+1]-110,210,'#495057',6); }
      if(T>=tSoirA) etiquetteME(c,'du matin au soir',520,353,40,{z:zoom(T,tSoirA,.45),coul:FONCE});
      const NX=[390,520,650];
      [7,8,9].forEach((n,i)=>{ rondNombreE(c,String(n),NX[i],445,44,{coul:i===0&&T>=tPetiteA&&T<tSuivA?CRAIE.jaune:'#fff'}); if(i<2) flecheCpd4(c,NX[i]+50,NX[i+1]-50,445,'#495057',5,lu(T,tSuivA)); });
      if(T>=tPetiteA) etiquetteME(c,'la plus petite heure d\'abord',520,545,40,{z:zoom(T,tPetiteA,.45),coul:BLEU});
      if(T>=tSuivA) etiquetteME(c,'puis la suivante',520,630,40,{z:zoom(T,tSuivA,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : trois cartes, dans le désordre ; réponse : elles paraissent sur la frise, dans l'ordre C */
      routeCpd4(c); voile(c,.6); const enR=T>=r2;
      if(!enR){ const ordre=[1,2,0];
        ordre.forEach((k,i)=>carteCpd4(c,215,140+i*185,360,160,k,{z:zoom(T,q2+.3+i*.35,.45)}));
        if(T>=tA_Q2) rondNombreE(c,'?',460,325,40,{z:zoom(T,tA_Q2,.5),coul:ORANGE}); }
      else { const RX=[22,197,372] /* la 1re carte loin du bord du tableau */, tt=[tPart2r,tDej2r,tRam2r];
        if(T<tPart2r-.15){ c.save(); c.globalAlpha=.45; [1,2,0].forEach((k,i)=>carteCpd4(c,215,140+i*185,360,160,k)); c.restore(); }
        for(let i=0;i<3;i++) if(T>=tt[i]-.15) carteCpd4(c,RX[i],330,160,165,i,{z:zoom(T,tt[i],.45),lueur:lu(T,tt[i])*(T<(tt[i+1]||tAvance2r)?1:0)});
        if(T>=tAvance2r){ flecheCpd4(c,-50,450,470,ROSE,7,lu(T,tAvance2r)); etiquetteME(c,'du matin vers le soir',185,545,38,{z:zoom(T,tAvance2r,.45),coul:ROSE}); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : les canards à 9 heures, le plein à 11 heures */
      routeCpd4(c); const enR=T>=r1;
      pompeCpd4(c,380,445,190);
      busSamCpd4(c,330,640,380);
      const parti=enR?douxE(entreE(T,tAbord1r,tAbord1r+4)):0; /* les canards traversent lentement, puis s'effacent au bord */
      c.save(); c.globalAlpha=Math.max(0,1-Math.max(0,parti-.35)*1.6); for(let k=0;k<3;k++) canardCpd4(c,-60+k*72-parti*150,677,.55,{dir:-1,T,k:k*1.7}); c.restore();
      if(T>=tNeufQ1) etiquetteME(c,'9'+NBSP+'heures',22,480,40,{z:zoom(T,tNeufQ1,.45),coul:FONCE,lueur:enR?lu(T,tNeuf1r):0});
      if(T>=tOnzeQ1) etiquetteME(c,'11'+NBSP+'heures',380,190,40,{z:zoom(T,tOnzeQ1,.45),coul:FONCE,lueur:enR&&T>=tOnze1r?.35:0});
      if(!enR&&T>=tPremierQ1) rondNombreE(c,'?',140,300,44,{z:zoom(T,tPremierQ1,.5),coul:ORANGE});
      if(enR&&T>=tNeuf1r) etiquetteME(c,'d\'abord',22,390,34,{z:zoom(T,tNeuf1r,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=su){ /* les heures se suivent comme les nombres : 7, 8, 9 */
      routeCpd4(c); voile(c,.62);
      if(T>=tSuivent3) etiquetteME(c,'les heures se suivent',520,55,40,{z:zoom(T,tSuivent3,.45),coul:FONCE});
      if(T>=tNombres3) etiquetteME(c,'comme les nombres',520,135,40,{z:zoom(T,tNombres3,.45),coul:FONCE});
      const NX=[260,520,780], tn=[tSept3,tAvant3,tNeuf3];
      [7,8,9].forEach((n,i)=>{ if(T<tn[i]-.1) return; const z=zoom(T,tn[i],.45);
        rondNombreE(c,String(n),NX[i],318,62,{z,coul:i===1?CRAIE.jaune:'#fff'}); horlogeDO(c,NX[i],540,92,{h:n,z}); });
      if(T>=tSept3){ flecheCpd4(c,NX[0]+76,NX[1]-76,318,BLEU,8); etiquetteME(c,'avant',390,228,38,{z:zoom(T,tSept3,.45),coul:BLEU}); }
      if(T>=tApres3){ flecheCpd4(c,NX[1]+76,NX[2]-76,318,ROSE,8); etiquetteME(c,'après',650,228,38,{z:zoom(T,tApres3,.45),coul:ROSE}); }
      tab.maj(); return; }

    if(T>=he){ /* le matin : départ à 7 heures, l'école à 8 heures ; la plus petite heure vient en premier */
      routeCpd4(c); voile(c,.5);
      horlogeDO(c,260,320,150,{h:7,lueur:{h:lu(T,tSept2)}});
      if(T>=tEcole2-.2) horlogeDO(c,780,320,150,{h:8,lueur:{h:lu(T,tHuit2)},z:zoom(T,tEcole2,.45)});
      if(T>=tSept2) etiquetteME(c,'départ\u00a0: 7'+NBSP+'heures',260,540,42,{z:zoom(T,tSept2,.45),coul:ORANGE});
      if(T>=tHuit2) etiquetteME(c,'école\u00a0: 8'+NBSP+'heures',780,540,42,{z:zoom(T,tHuit2,.45),coul:BLEU});
      if(T>=tPetite2) flecheCpd4(c,440,600,320,ROSE,9,lu(T,tPetite2));
      if(T>=tPremier2) etiquetteME(c,'la plus petite heure d\'abord',520,625,40,{z:zoom(T,tPremier2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=or){ /* d'abord le matin, puis midi, puis l'après-midi, et enfin le soir */
      routeCpd4(c); voile(c,.6);
      const tt=[tAbord1,tMidi1,tAprem1,tSoir1], mots=[['d\'abord',tAbord1],['puis',tPuis1],['puis',tPuisB1],['enfin',tEnfin1]];
      for(let k=0;k<4;k++){ if(T<tt[k]-.2) continue;
        caseCpd4(c,FX[k],FY,FW,FH,k,{z:zoom(T,tt[k],.45),lueur:lu(T,tt[k])*(T<(tt[k+1]||fin('01-ordre'))?1:0)});
        if(k>0) flecheCpd4(c,FX[k-1]+FW/2+8,FX[k]-FW/2-8,FY+FH/2,'#495057',7);
        if(T>=mots[k][1]) etiquetteME(c,mots[k][0],FX[k],100,40,{z:zoom(T,mots[k][1],.45),coul:k===0?BLEU:k===3?ROSE:FONCE}); }
      tab.maj(); return; }

    /* la route de campagne : le bus jaune, Samuel, le tableau de sa journée */
    routeCpd4(c);
    busE(c,790,640,560);
    if(T>=tTableau0-.2) tableauCpd4(c,400,250,zoom(T,tTableau0,.45));
    samuelCpd4(c,150,690,1.6,{montre:T>=tNote0});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Ce matin,'),qa('Samuel s\'arrête'),qa('à 9 heures,'),qa('pour laisser passer'),qa('des canards.'),qa('Il fait le plein'),qa('à 11 heures.'),qa('Que fait-il'),qa('en premier\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Quel est le bon ordre\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse C\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['s\'arrêter pour les canards',tqa('A'),tqa('canards',2)],['faire le plein',tqa('B'),tqa('plein',2)],['en même temps',tqa('C'),tqa('temps')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A\u00a0!']],
      reponse:[ra('9 heures vient'),ra('avant 11 heures.'),ra('Samuel s\'arrête'),ra('d\'abord pour les canards.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['enfants, déjeuner, départ',tqb('A'),tqb('matin')],['déjeuner, départ, enfants',tqb('B'),tqb('enfants',2)],['départ, déjeuner, enfants',tqb('C'),tqb('enfants',3)]],
      tete:[[r2+.1,'Réponse '],[tC2,'C\u00a0!']],
      reponse:[rb('Le matin, il part.'),rb('À midi, il déjeune.'),rb('L\'après-midi,'),rb('il ramène les enfants.'),rb('On avance'),rb('du matin vers le soir.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-ordre')-.3,'Dans<br>quel ordre&nbsp;?');
  return { clips,FIN,titre:'Le bus de Samuel',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,or,he,su,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.25; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpd4R',(T>=r1&&T<q2)||(T>=r2&&T<ap));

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
