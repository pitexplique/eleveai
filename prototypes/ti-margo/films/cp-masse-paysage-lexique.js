/* ============================================================
   Série Ti Margo, CP masse — PAYSAGE 01 : « Les légumes de la maraîchère » (micro cp_masse_lexique), 25/12/2026.
   Script validé par Frédéric le 25/12 (« Oui aux quatre ») : side-session-notes/local_eff2fd92…/cp-34/SCRIPTS-cp-34.md.
   Voix : manim/voix/cp-masse-lexique-paysage.json (Julie −6). Remplace la paysage Manim de cp_masse_lexique.
   Lina, la maraîchère (chapeau de paille, salopette, bottes) : la citrouille à deux mains (lourde), la salade d'une main (légère),
   je soupèse (la main qui descend tient le plus lourd). Questions : la citrouille ou la fraise, la plus légère → C (la fraise) ;
   le gros sac de feuilles ou le petit seau de cailloux, le plus lourd → A (le seau). Poules, hérisson. Questions à x < 512. Ceinture blanche.
   Les dessins propres à ce film portent le suffixe Cpm.
   ============================================================ */

/* Lina, la maraîchère : chapeau de paille, chemise orange, salopette en jean, bottes vertes ; (x, yBas) = les pieds.
   pose : 'neutre' (bras le long du corps) ; 'deux' (porte devant elle à deux mains : devant(c, cx, cy), cy = le centre de l'objet) ;
   'une' (bras droit à l'écran levé, u 0 → 1, l'objet sur la paume : droite(c, x, yBas)) ; 'soupese' (bras écartés, une main par objet,
   dhG / dhD : la main descend de …) ; 'pend' (le bras gauche à l'écran levé de côté, l'objet pend sous la main : gauche(c, xMain, yMain)).
   flechi (0 → 1) : les genoux pliés, elle force (bouche serrée). */
function linaCpm(c,x,yBas,s=1,{pose='neutre',flechi=0,u=1,lev=1,gauche=null,droite=null,devant=null,dhG=0,dhD=0,prise=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#c68642', JEAN='#3b5bdb', JEAN_F='#2541b2', CHEMISE='#c92a2a';
  const oy=22*flechi, kx=34*flechi; /* genoux pliés lisibles, pas de galette */
  /* les jambes (le jean de la salopette), les genoux qui s'écartent quand elle plie */
  c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=JEAN; c.lineWidth=28;
  for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*16,-132+oy); c.lineTo(sg*(17+kx),-92+oy*.5); c.lineTo(sg*17,-60); c.stroke(); }
  /* les bottes en caoutchouc */
  c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=3;
  for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*17-15,-70,30,62,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(sg*17-19,-12,38,12,5); c.fill(); c.stroke(); }
  c.translate(0,oy);
  let hg=[-60,-140], hd=[60,-140];
  if(pose==='deux'){ hg=prise?[-prise[0],prise[1]]:[-72,-134]; hd=prise?[prise[0],prise[1]]:[72,-134]; } /* prise = [x, y] des mains (le seau : sur son bord) */
  if(pose==='une'){ hd=[60+82*u,-140-112*u]; }
  if(pose==='soupese'){ hg=[-138,-170+dhG]; hd=[138,-170+dhD]; }
  if(pose==='pend'){ hg=[-150,-230-140*lev]; }
  const bras=(h,sx)=>{ c.strokeStyle=CHEMISE; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(sx*38,-232); c.lineTo(h[0],h[1]); c.stroke(); c.lineCap='butt'; };
  const main=h=>{ c.fillStyle=PEAU; c.beginPath(); c.arc(h[0],h[1],12,0,7); c.fill(); };
  if(pose!=='deux'){ bras(hg,-1); bras(hd,1); }
  /* le buste : la chemise, la salopette (bavette, bretelles, poche) */
  c.fillStyle=CHEMISE; c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.fillStyle=JEAN; c.strokeStyle=JEAN_F; c.beginPath(); c.roundRect(-32,-208,64,96,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-44,-140,88,40,8); c.fill(); c.stroke();
  c.lineWidth=9; c.strokeStyle=JEAN; c.beginPath(); c.moveTo(-26,-204); c.lineTo(-30,-250); c.moveTo(26,-204); c.lineTo(30,-250); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-26,-200,5,0,7); c.arc(26,-200,5,0,7); c.fill();
  c.strokeStyle=JEAN_F; c.lineWidth=3; c.strokeRect(-14,-180,28,24);
  /* la tête : la natte, le visage, le chapeau de paille */
  c.fillStyle='#4a2c12'; c.beginPath(); c.ellipse(-30,-262,11,22,.25,0,7); c.fill(); c.beginPath(); c.ellipse(-36,-238,8,12,.2,0,7); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,35,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-284,4,5,0,0,7); c.fill(); }
  if(flechi>.3){ c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.moveTo(-9,-268); c.lineTo(9,-268); c.stroke();
    c.fillStyle='rgba(250,82,82,.35)'; c.beginPath(); c.arc(-22,-272,7,0,7); c.arc(22,-272,7,0,7); c.fill(); }
  else { c.strokeStyle='#5c2d0e'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,10,.15*Math.PI,.85*Math.PI); c.stroke(); }
  c.fillStyle='#f2d388'; c.strokeStyle='#b08a2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-309,64,13,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-34,-346,68,40,[18,18,4,4]); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.fillRect(-34,-318,68,8);
  /* les bras : par-dessus l'objet porté devant elle (pose 'deux') */
  if(pose==='deux'){ if(devant) devant(c,0,-134); bras(hg,-1); bras(hd,1); }
  main(hg); main(hd);
  if(pose==='une'&&droite) droite(c,hd[0],hd[1]-8);
  if(pose==='soupese'){ if(gauche) gauche(c,hg[0],hg[1]-8); if(droite) droite(c,hd[0],hd[1]-8); }
  if(pose==='pend'&&gauche){ gauche(c,hg[0],hg[1]); main(hg);
    /* 25/12 (5e fille) : la main serre le bord du sac : un poing cerné, le bord de toile replié par-dessus les doigts */
    c.strokeStyle='#8d5a2b'; c.lineWidth=2.5; c.beginPath(); c.arc(hg[0],hg[1],12,0,7); c.stroke();
    c.strokeStyle='#8a6a2f'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(hg[0]-17,hg[1]+3); c.quadraticCurveTo(hg[0],hg[1]+9,hg[0]+17,hg[1]+3); c.stroke(); } /* la main se voit, elle tient le haut du sac */
  c.restore(); }

/* Les légumes : (x, yBas) = le bas de l'objet posé ; r = la demi-largeur */
function citrouilleCpm(c,x,yBas,r,{lueur=0}={}){ const y=yBas-r*.82;
  if(lueur>0) lueurCP(c,x,y,r*1.45,lueur);
  c.fillStyle='#fd7e14'; c.strokeStyle='#c2410c'; c.lineWidth=Math.max(3,r*.05);
  for(const [dx,k] of [[-.48,.62],[.48,.62],[0,.7]]){ c.beginPath(); c.ellipse(x+dx*r,y,r*k,r*.82,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#5c940d'; c.beginPath(); c.roundRect(x-r*.08,y-r*1.02,r*.16,r*.26,4); c.fill(); }
function radisCpm(c,x,yBas,r){ const y=yBas-r;
  c.strokeStyle='#2f9e44'; c.lineWidth=5; c.lineCap='round'; for(const a of [-.45,0,.45]){ c.beginPath(); c.moveTo(x,y-r*.8); c.lineTo(x+Math.sin(a)*r*1.4,y-r*.8-Math.cos(a)*r*1.3); c.stroke(); } c.lineCap='butt';
  c.fillStyle='#2f9e44'; for(const a of [-.45,0,.45]){ c.beginPath(); c.ellipse(x+Math.sin(a)*r*1.4,y-r*.8-Math.cos(a)*r*1.3,r*.32,r*.2,a+Math.PI/2,0,7); c.fill(); }
  c.fillStyle='#e64980'; c.strokeStyle='#a61e4d'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff0f6'; c.beginPath(); c.moveTo(x-r*.35,y+r*.8); c.lineTo(x,y+r*1.35); c.lineTo(x+r*.35,y+r*.8); c.closePath(); c.fill(); }
function pdtCpm(c,x,yBas,r){ c.fillStyle='#c08552'; c.strokeStyle='#7f4f24'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yBas-r*.7,r,r*.7,.1,0,7); c.fill(); c.stroke();
  c.fillStyle='#7f4f24'; for(const [dx,dy] of [[-.4,-.8],[.3,-.6],[.1,-1.05]]){ c.beginPath(); c.arc(x+dx*r,yBas+dy*r,3,0,7); c.fill(); } }
/* Une caisse en bois à claire-voie : (x, yBas), w × h */
function caisseCpm(c,x,yBas,w,h){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4;
  for(let k=0;k<3;k++){ const hh=h/3-6; c.beginPath(); c.roundRect(x-w/2,yBas-h+k*h/3+3,w,hh,4); c.fill(); c.stroke(); }
  c.fillStyle='#b5793e'; c.fillRect(x-w/2,yBas-h,12,h); c.fillRect(x+w/2-12,yBas-h,12,h); }
/* Le seau de cailloux : (x, yBas) = le milieu du fond, w = la largeur du haut */
function seauCaillouxCpm(c,x,yBas,w,{lueur=0}={}){ const yH=yBas-w*.7;
  if(lueur>0) lueurCP(c,x,yBas-w*.45,w*.72,lueur);
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=3;
  for(const [dx,dy,r] of [[-.3,-.02,.17],[-.05,-.08,.19],[.22,-.03,.17],[.08,.06,.14],[-.2,.08,.13]]){ c.beginPath(); c.arc(x+dx*w,yH+dy*w,r*w,0,7); c.fill(); c.stroke(); }
  seauCoulE(c,x,yBas,w,'#4dabf7','#1864ab');
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(x,yH,w*.5,Math.PI*1.05,Math.PI*1.95); c.stroke(); }
/* Le gros sac de toile plein de feuilles mortes : (x, yBas) = le milieu du fond ; w × h (sans les feuilles qui dépassent) */
function sacFeuillesCpm(c,x,yBas,w,h,{lueur=0}={}){ const yH=yBas-h;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.ellipse(x,yBas-h*.5,w*.7,h*.66,0,0,7); c.fill(); }
  const FEUILLES=['#e8590c','#f59f00','#c92a2a','#fab005','#d9480f','#e67700'];
  for(let k=0;k<9;k++){ const dx=(k/8-.5)*w*.78, a=-.9+k*.22; c.save(); c.translate(x+dx,yH-8-10*Math.abs(Math.sin(k*1.7))); c.rotate(a);
    c.fillStyle=FEUILLES[k%6]; c.beginPath(); c.ellipse(0,-14,13,24,0,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,6); c.lineTo(0,-34); c.stroke(); c.restore(); }
  c.fillStyle='#d8b47a'; c.strokeStyle='#8a6a2f'; c.lineWidth=5; c.beginPath();
  c.moveTo(x-w*.45,yH); c.quadraticCurveTo(x-w*.56,yBas-h*.45,x-w*.48,yBas-12); c.quadraticCurveTo(x-w*.48,yBas,x-w*.36,yBas);
  c.lineTo(x+w*.36,yBas); c.quadraticCurveTo(x+w*.48,yBas,x+w*.48,yBas-12); c.quadraticCurveTo(x+w*.56,yBas-h*.45,x+w*.45,yH); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(138,106,47,.45)'; c.lineWidth=2; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x-w*.46,yH+k*h/6); c.lineTo(x+w*.46,yH+k*h/6); c.stroke(); }
  c.strokeStyle='#8a6a2f'; c.lineWidth=6; c.beginPath(); c.moveTo(x-w*.45,yH+6); c.lineTo(x+w*.45,yH+6); c.stroke(); }
/* Un hérisson : (x, yBas) = le sol sous son ventre ; dir = 1 le museau à droite */
function herissonCpm(c,x,yBas,s=1,{dir=1,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(dir*s,s);
  c.fillStyle='#5c3d1e'; c.beginPath(); c.moveTo(-62,0);
  for(let k=0;k<=12;k++){ const a=Math.PI+k/12*Math.PI*.82, R=(k%2?74:58); c.lineTo(Math.cos(a)*R*1.05-4,Math.sin(a)*R*.86); }
  c.lineTo(30,0); c.closePath(); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(-6,-24,54,26,0,Math.PI,2*Math.PI); c.fill();
  /* le museau clair, pointu, et le nez noir */
  const n=1.5*Math.sin(T*3);
  c.fillStyle='#e9c46a'; c.strokeStyle='#b08a2e'; c.lineWidth=2.5; c.beginPath(); c.moveTo(18,-44); c.quadraticCurveTo(54,-30,76+n,-12); c.quadraticCurveTo(50,2,18,-2); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(77+n,-12,6,0,7); c.fill(); c.beginPath(); c.arc(42,-28,4.5,0,7); c.fill();
  c.fillStyle='#b08a2e'; c.beginPath(); c.arc(26,-40,7,0,7); c.fill();
  c.fillStyle='#4a2c12'; c.fillRect(-30,-6,12,8); c.fillRect(14,-6,12,8);
  c.restore(); }
/* La brouette verte, vide : (x, yBas) = le sol sous la roue ; vers la droite */
function brouetteCpm(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-200,-110); c.lineTo(20,-60); c.moveTo(-130,-80); c.lineTo(-140,0); c.stroke(); c.lineCap='butt';
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=5; c.beginPath(); c.moveTo(-160,-160); c.lineTo(40,-160); c.lineTo(0,-70); c.lineTo(-120,-70); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#1b5e20'; c.fillRect(-160,-166,200,10);
  c.fillStyle='#343a40'; c.beginPath(); c.arc(20,-38,38,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(20,-38,13,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-214,-118,30,14,6); c.fill();
  c.restore(); }
/* Une poule qui picore : elle penche la tête vers le sol de temps en temps (rotation autour des pattes) */
function pouleCpm(c,x,yBas,s,T,dir=1,k=0){ const ph=(T*.55+k*.37)%1, p=ph<.18?Math.sin(ph/.18*Math.PI):0;
  c.save(); c.translate(x,yBas); c.rotate(dir*.32*p); pouleE(c,0,0,s,{T,dir}); c.restore(); }
/* Le potager : le ciel, les haies, la terre ; rangs = les rangs de légumes au fond */
function potagerCpm(c,T,{rangs=true}={}){
  c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,440);
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(1080,70,40,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(150,410,560,110,0,Math.PI,2*Math.PI); c.ellipse(900,410,600,130,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#d8b47a'; c.fillRect(-170,400,1396,360);
  if(rangs){ for(const [y,h,r] of [[420,22,14],[470,28,19],[536,34,24]]){ c.fillStyle='#8a5a2b'; c.fillRect(-170,y,1396,h);
      for(let xx=-140;xx<1240;xx+=r*4.2) saladeE(c,xx,y+h*.6,r); } }
  c.fillStyle='#a9e34b'; c.fillRect(-170,690,1396,70); }

FILMS['lexique']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.66,'01-lourd':6.53,'02-leger':6.415,'03-soupeser':7.375,'04-question':14.43,'04b-reponse':7.995,
    '05-question':17.39,'05b-reponse':10.615,'06-appris':7.15,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-lourd':1.2,'02-leger':1.2,'03-soupeser':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,lo,le,so,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  const SALLE=poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  /* la bonne réponse ne grossit plus (le socle la grossissait de 14 % et elle débordait de la carte) : surcharge locale */
  { const st=document.createElement('style'); st.textContent='#carte .choix{transform:none!important;}'; document.head.append(st); }
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;} html.cpmLexQ2 #carte .choix{font-size:42px!important;white-space:nowrap;} html.cpmLexR2 #carte .q{font-size:42px!important;line-height:1.04;}'; document.head.append(css);
  { const css=document.createElement('style'); css.textContent='#legende{left:830px;right:190px;padding:8px 26px;}'; document.head.append(css); } /* « Ce que tu as appris » centré sur le tableau */

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLina0=m0('Lina'), tLeg0=m0('légumes'), tBrouette0=m0('brouette'), tLourd0=m0('lourd'), tLeger0=m0('léger');
  const m1=(w,n=1)=>mot('01-lourd',w,n), tPorte1=m1('porte'), tForce1=m1('force'), tLourd1=m1('lourde');
  const m2=(w,n=1)=>mot('02-leger',w,n), tSouleve2=m2('soulève'), tLeger2=m2('légère');
  const m3=(w,n=1)=>mot('03-soupeser',w,n), tSoupese3=m3('soupèse'), tLegume3=m3('légume'), tDesc3=m3('descend'), tLourd3=m3('lourd');
  const mq1=(w,n=1)=>mot('04-question',w,n), tCitQ1=mq1('citrouille'), tFraiseQ1=mq1('fraise'), tLegereQ1=mq1('légère');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tLegere1r=mr1('légère');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSacQ2=mq2('sac'), tSeauQ2=mq2('seau'), tLourdQ2=mq2('lourd');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tSac2r=mr2('sac'), tRien2r=mr2('rien'), tCail2r=mr2('cailloux'), tLourds2r=mr2('lourds'), tGros2r=mr2('Gros',2), tLourd2r=mr2('lourd');
  const mA=(w,n=1)=>mot('06-appris',w,n), tLourdA=mA('Lourd'), tLegerA=mA('léger'), tSoupA=mA('soupèse'), tGrosA=mA('gros'), tToujA=mA('toujours');
  const finTitre=tLina0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', FONCE='#212529';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : deux mains qui soupèsent ; gros ne veut pas dire lourd */
      const dh=T>=tSoupA?70*douxE(entreE(T,tSoupA,tSoupA+.7)):0;
      linaCpm(c,270,690,1.3,{pose:'soupese',dhG:40+dh*.5,dhD:-25,gauche:(c,x,y)=>pdtCpm(c,x,y,44),droite:(c,x,y)=>radisCpm(c,x,y,19)});
      if(T>=tLourdA) etiquetteME(c,'lourd',90,645,52,{z:zoom(T,tLourdA,.45),coul:ROSE});
      if(T>=tLegerA) etiquetteME(c,'léger',450,645,52,{z:zoom(T,tLegerA,.45),coul:BLEU});
      if(T>=tSoupA) ecrire(c,'je soupèse',800,290,76*zoom(T,tSoupA,.4),CRAIE.jaune);
      if(T>=tGrosA) ecrire(c,'gros ne veut pas',800,440,62*zoom(T,tGrosA,.4),'#8ce99a');
      if(T>=tToujA) ecrire(c,'dire lourd\u00a0!',800,530,62*zoom(T,tToujA,.4),'#8ce99a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le gros sac de feuilles, le petit seau de cailloux */
      potagerCpm(c,T,{rangs:false}); const enR=T>=r2;
      if(!enR){
        if(T>=tSacQ2-.2){ herissonCpm(c,-18,690,.75,{dir:-1,T}); sacFeuillesCpm(c,165,690,170,201); }
        if(T>=tSeauQ2-.2) seauCaillouxCpm(c,322,690,110);
        linaCpm(c,452,690,.95);
        if(T>=tLourdQ2) rondNombreE(c,'?',220,110,54,{z:zoom(T,tLourdQ2,.5),coul:ORANGE}); }
      else if(T<tCail2r-.15){ /* elle soulève le sac d'une seule main */
        herissonCpm(c,-18,690,.75,{dir:-1,T});
        const lev=douxE(entreE(T,r2+.2,r2+.9));
        linaCpm(c,300,690,1.05,{pose:'pend',lev,gauche:(c,xm,ym)=>sacFeuillesCpm(c,xm-20,ym+222,181,214)});
        seauCaillouxCpm(c,430,690,100,{lueur:T>=tA2?1:0});
        if(T>=tRien2r) etiquetteME(c,'léger',130,190,48,{z:zoom(T,tRien2r,.45),coul:BLEU}); }
      else { /* le seau, à deux mains, et elle force */
        herissonCpm(c,-18,690,.75,{dir:-1,T}); sacFeuillesCpm(c,165,690,170,201);
        etiquetteME(c,'léger',165,330,48,{coul:BLEU});
        linaCpm(c,360,690,1.05,{pose:'deux',flechi:douxE(entreE(T,tCail2r,tCail2r+.6)),prise:[60,-178],devant:(c,cx,cy)=>seauCaillouxCpm(c,cx,cy+44,128)}); /* 25/12 : les mains sur le bord du seau */
        if(T>=tLourds2r) etiquetteME(c,'lourd',385,280,48,{z:zoom(T,tLourds2r,.45),coul:ROSE}); }
      if(enR&&T>=tGros2r){ ecrire(c,'gros ne veut pas',220,90,54*zoom(T,tGros2r,.4),ROSE); }
      if(enR&&T>=tLourd2r){ ecrire(c,'dire lourd\u00a0!',220,160,54*zoom(T,tLourd2r,.4),ROSE); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la grosse citrouille et la fraise, chacune sur sa caisse */
      potagerCpm(c,T,{rangs:false}); const enR=T>=r1;
      if(!enR){
        if(T>=tCitQ1-.2){ caisseCpm(c,110,690,180,110); citrouilleCpm(c,110,580,70); }
        if(T>=tFraiseQ1-.2){ caisseCpm(c,300,690,120,110); fraiseCraie(c,300,544,32); }
        linaCpm(c,452,690,.95);
        if(T>=tLegereQ1) rondNombreE(c,'?',200,110,54,{z:zoom(T,tLegereQ1,.5),coul:ORANGE}); }
      else { /* Lina soupèse : la main de la fraise monte */
        const u=douxE(entreE(T,r1+.3,r1+1.1));
        citrouilleCpm(c,62,690,70);
        linaCpm(c,230,690,1.4,{pose:'une',u:.6+.4*u,droite:(c,x,y)=>fraiseCraie(c,x,y-26,20,1,T>=tC1?1:0)});
        if(T>=tLegere1r) etiquetteME(c,'légère',418,505,48,{z:zoom(T,tLegere1r,.45),coul:BLEU}); }
      tab.maj(); return; }

    if(T>=so){ /* je soupèse : la pomme de terre et le radis ; la main qui descend tient le plus lourd */
      potagerCpm(c,T);
      const dh=T>=tDesc3?58*douxE(entreE(T,tDesc3,tDesc3+.6)):0;
      linaCpm(c,520,690,1.9,{pose:'soupese',dhG:dh,gauche:T>=tLegume3-.2?((c,x,y)=>pdtCpm(c,x,y,46)):null,droite:T>=tLegume3-.2?((c,x,y)=>radisCpm(c,x,y,20)):null});
      if(T>=tSoupese3) ecrire(c,'je soupèse',150,90,60*zoom(T,tSoupese3,.4),FONCE);
      if(T>=tDesc3) flecheBasLm10Cpm(c,110,330,120);
      if(T>=tLourd3) etiquetteME(c,'le plus lourd',220,620,52,{z:zoom(T,tLourd3,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=le){ /* la salade, d'une seule main, le bras levé sans effort */
      potagerCpm(c,T);
      const u=T>=tSouleve2?douxE(entreE(T,tSouleve2,tSouleve2+.7)):0;
      linaCpm(c,420,690,1.9,{pose:'une',u,droite:(c,x,y)=>saladeE(c,x,y,40)});
      if(T>=tLeger2) etiquetteME(c,'léger',900,330,80,{z:zoom(T,tLeger2,.45),coul:BLEU});
      tab.maj(); return; }

    if(T>=lo){ /* la citrouille, à deux mains : elle plie les genoux, elle force */
      potagerCpm(c,T);
      const fl=T>=tPorte1?douxE(entreE(T,tPorte1,tPorte1+.6)):0;
      linaCpm(c,420,690,1.9,{pose:'deux',flechi:fl,devant:(c,cx,cy)=>citrouilleCpm(c,cx,cy+12,57)});
      if(T>=tForce1){ c.strokeStyle=ORANGE; c.lineWidth=6; c.lineCap='round'; for(const sg of [-1,1]) for(const k of [0,1,2]){ c.beginPath(); c.moveTo(420+sg*(125+k*24),300+k*26); c.lineTo(420+sg*(147+k*24),310+k*26); c.stroke(); } c.lineCap='butt'; }
      if(T>=tLourd1) etiquetteME(c,'lourd',880,330,80,{z:zoom(T,tLourd1,.45),coul:ROSE});
      tab.maj(); return; }

    /* le potager de Lina : les rangs, la brouette vide, deux poules qui picorent */
    potagerCpm(c,T);
    if(T>=tBrouette0-.3) brouetteCpm(c,610,690,1.1);
    pouleCpm(c,850,690,.68,T,1,0); pouleCpm(c,1075,690,.62,T,-1,1); /* têtes écartées */
    linaCpm(c,150,690,1.9);
    if(T>=tLourd0) etiquetteME(c,'lourd\u00a0?',560,180,62,{z:zoom(T,tLourd0,.45),coul:ROSE});
    if(T>=tLeger0) etiquetteME(c,'léger\u00a0?',880,180,62,{z:zoom(T,tLeger0,.45),coul:BLEU});
    tab.maj();
  }
  /* Une flèche vers le bas (le plus lourd descend) */
  function flecheBasLm10Cpm(c,x,y,L=90,coul=ORANGE){ c.strokeStyle=coul; c.lineWidth=10; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+L-20); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.moveTo(x-24,y+L-30); c.lineTo(x+24,y+L-30); c.lineTo(x,y+L+6); c.closePath(); c.fill(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question\u00a0!'); const phrase1=[qa('Une citrouille'),qa('et une fraise\u00a0:'),qa('laquelle est'),qa('la plus légère\u00a0?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis\u00a0!')];
  qb('Question\u00a0!'); const phrase2=[qb('Un gros sac'),qb('de feuilles mortes,'),qb('et un petit seau'),qb('de cailloux.'),qb('Lequel est'),qb('le plus lourd\u00a0?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis\u00a0!')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse C\u00a0!'); const rb=dit('05b-reponse'); rb('Réponse A\u00a0!');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la citrouille',tqa('A'),tqa('citrouille',2)],['pareil',tqa('B'),tqa('pareil')],['la fraise',tqa('C'),tqa('fraise',2)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C\u00a0!']],
      reponse:[ra('La fraise'),ra('est toute petite.'),ra('Dans la main,'),ra('on la sent à peine\u00a0:'),ra('elle est légère.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['le seau de cailloux',tqb('A'),tqb('seau',2)],['le sac de feuilles',tqb('B'),tqb('sac',2)],['pareil',tqb('C'),tqb('pareil')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A\u00a0!']],
      reponse:[rb('Le sac est gros,'),rb('mais les feuilles'),rb('ne pèsent presque rien.'),rb('Les cailloux,'),rb('eux, sont lourds.'),rb('Gros ne veut pas'),rb('dire lourd\u00a0!')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-lourd')-.3,'Lourd<br>ou léger&nbsp;?');
  return { clips,FIN,titre:'Les légumes de la maraîchère',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,lo,le,so,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(!gros&&!dansF) scene.x=-3.3; /* la queue de Ti Margo loin du montant du tableau */
      if(dansF) scene.x=-3.45; /* 25/12 : écran de fin, le poing de Ti Margo à plus de 10 px du bord gauche (le socle le met à -3,6) */
      /* 25/12 (5e fille) : le petit bureau de la classe est caché pendant le tableau et l’écran de fin : la queue de Ti Margo passait devant lui */
      if(SALLE?.bureau) SALLE.bureau.visible=gros&&!window.MINI; /* miniature : sans bureau ni plante (queue devant le bureau, pot sous le bandeau) */
      if(SALLE?.pot) SALLE.pot.visible=(gros||dansF)&&!window.MINI; /* la plante, cachée derrière le tableau, ne laissait voir que son pot */
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);
      document.documentElement.classList.toggle('cpmLexQ2',T>=q2&&T<ap); document.documentElement.classList.toggle('cpmLexR2',T>=r2&&T<ap);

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
