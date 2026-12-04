/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 01 : « Les paniers du vannier » (micro ce1_espace_positions), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-positions-paysage.json.
   Lucien, le vannier (barbe, tablier de cuir), range son atelier : sur / sous, devant / derrière, entre, à gauche / à droite.
   Questions : la boîte de ciseaux est sur le panier → le panier est SOUS la boîte (C) ; le panier à œufs à gauche du panier à pommes → place A.
   Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* une couleur plus sombre (#rrggbb, f < 1) */
function sombreRd1PE(h,f){ const n=parseInt(h.slice(1),16); return `rgb(${(n>>16)*f|0},${((n>>8)&255)*f|0},${(n&255)*f|0})`; }
/* L'atelier : mur de planches claires, plancher */
function atelierRd1PE(c,{sol=600}={}){ c.fillStyle='#fdf0d5'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='#ead2a8'; c.lineWidth=3; for(let x=-170;x<1230;x+=90){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,sol); c.stroke(); }
  c.fillStyle='#b5834a'; c.fillRect(-170,sol,1396,200); c.fillStyle='#9a6a35'; c.fillRect(-170,sol,1396,8);
  c.strokeStyle='#9a6a35'; c.lineWidth=3; for(let x=-170;x<1230;x+=130){ c.beginPath(); c.moveTo(x,sol); c.lineTo(x-30,760); c.stroke(); } }
/* UN PANIER tressé : (x, yBas) = le milieu du fond, w = la largeur du bord ; coul = la couleur de l'osier ; contenu 'pommes' | 'oeufs' */
function panierRd1PE(c,x,yBas,w,{coul='#d4a35a',h=null,anse=true,contenu=null,lueur=0,z=1,rond=false}={}){ if(z<=0) return; h=h??w*.55;
  c.save(); const k=Math.min(1.1,z); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-h*.55,w*.68,h*.95,0,0,7); c.fill(); }
  const fonce=sombreRd1PE(coul,.62);
  if(anse){ c.strokeStyle=fonce; c.lineWidth=Math.max(6,w*.07); c.beginPath(); c.ellipse(0,-h,w*.36,h*.75,0,Math.PI,2*Math.PI); c.stroke();
    c.strokeStyle=coul; c.lineWidth=Math.max(3,w*.035); c.stroke(); }
  if(contenu==='pommes') for(const [dx,co] of [[-.22,'#e03131'],[.02,'#c92a2a'],[.24,'#f03e3e']]){ c.fillStyle=co; c.beginPath(); c.arc(dx*w,-h-w*.06,w*.13,0,7); c.fill();
    c.strokeStyle='#5c3d1e'; c.lineWidth=3; c.beginPath(); c.moveTo(dx*w,-h-w*.18); c.lineTo(dx*w+4,-h-w*.24); c.stroke(); }
  if(contenu==='oeufs') for(const dx of [-.22,0,.22]){ c.fillStyle='#fff4e6'; c.strokeStyle='#d9b88f'; c.lineWidth=2; c.beginPath(); c.ellipse(dx*w,-h-w*.05,w*.09,w*.12,0,0,7); c.fill(); c.stroke(); }
  /* le corps */
  c.beginPath(); c.moveTo(-w/2,-h);
  if(rond){ c.bezierCurveTo(-w/2,-h*.1,-w*.25,0,0,0); c.bezierCurveTo(w*.25,0,w/2,-h*.1,w/2,-h); }
  else { c.lineTo(-w*.4,0); c.lineTo(w*.4,0); c.lineTo(w/2,-h); }
  c.closePath(); c.fillStyle=coul; c.fill(); c.save(); c.clip();
  c.strokeStyle=fonce; c.lineWidth=Math.max(2,w*.018);
  for(let j=1;j<6;j++){ const y=-h+j*h/6; c.beginPath(); for(let x0=-w/2;x0<=w/2;x0+=w/10){ c.moveTo(x0,y); c.quadraticCurveTo(x0+w/20,y-h*.05,x0+w/10,y); } c.stroke(); }
  for(let i=-4;i<=4;i++){ c.beginPath(); c.moveTo(i*w/9,-h); c.lineTo(i*w/11,0); c.stroke(); }
  c.restore(); c.strokeStyle=fonce; c.lineWidth=3; c.stroke();
  c.fillStyle=fonce; c.beginPath(); c.roundRect(-w/2-6,-h-w*.05,w+12,w*.1,w*.05); c.fill();
  c.restore(); }
/* Une caisse en bois : (x, yBas) = le milieu du bas ; renvoie le haut */
function caisseRd1PE(c,x,yBas,w,h,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.fillRect(x-w/2-14,yBas-h-14,w+28,h+28); }
  c.fillStyle='#c08552'; c.fillRect(x-w/2,yBas-h,w,h); c.strokeStyle='#7c4a12'; c.lineWidth=5; c.strokeRect(x-w/2,yBas-h,w,h);
  c.lineWidth=3; for(let j=1;j<3;j++){ c.beginPath(); c.moveTo(x-w/2,yBas-h+j*h/3); c.lineTo(x+w/2,yBas-h+j*h/3); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas); c.stroke(); return yBas-h; }
/* L'établi : plateau en bois à la hauteur y, de largeur w, posé sur le sol ySol */
function etabliRd1PE(c,x,y,w,ySol,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.fillRect(x-w/2-12,y-12,w+24,ySol-y+12); }
  c.fillStyle='#6b4423'; c.fillRect(x-w/2+20,y+30,30,ySol-y-30); c.fillRect(x+w/2-50,y+30,30,ySol-y-30);
  c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,y,w,32); c.fillStyle='#a0703f'; c.fillRect(x-w/2,y,w,9); }
/* Un chat roux qui dort, couché en boule : (x, yBas) = le milieu, s = la largeur */
function chatRd1PE(c,x,yBas,s,{lueur=0,dort=true}={}){ c.save(); c.translate(x,yBas); const k=s/200; c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-50,130,80,0,0,7); c.fill(); }
  c.strokeStyle='#e8590c'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(80,-14); c.quadraticCurveTo(110,-8,96,-40); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.ellipse(10,-42,90,44,0,0,7); c.fill();
  c.strokeStyle='#d9480f'; c.lineWidth=6; for(const dx of [-20,10,40]){ c.beginPath(); c.moveTo(dx,-84); c.quadraticCurveTo(dx+8,-60,dx,-40); c.stroke(); }
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(-70,-48,40,0,7); c.fill();
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(-70+s*14,-80); c.lineTo(-70+s*34,-104); c.lineTo(-70+s*36,-70); c.closePath(); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=4; c.lineCap='round';
  for(const s of [-1,1]){ c.beginPath(); if(dort) c.arc(-70+s*15,-52,8,.15*Math.PI,.85*Math.PI); else c.arc(-70+s*15,-52,5,0,7); c.stroke(); }
  c.fillStyle='#e64980'; c.beginPath(); c.arc(-70,-40,5,0,7); c.fill();
  c.restore(); }
/* Une boîte en fer, avec des ciseaux dessinés sur le couvercle : (x, yBas) = le milieu du bas */
function boiteRd1PE(c,x,yBas,w,{lueur=0}={}){ const h=w*.42;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,yBas-h-26,w+32,h+40,18); c.fill(); }
  c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,8); c.fill(); c.stroke();
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(x-w/2-6,yBas-h-12,w+12,20,8); c.fill(); c.stroke();
  /* les ciseaux */
  c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.lineCap='round'; const cy=yBas-h*.48;
  c.beginPath(); c.moveTo(x-w*.05,cy); c.lineTo(x+w*.3,cy-h*.25); c.moveTo(x-w*.05,cy); c.lineTo(x+w*.3,cy+h*.25); c.stroke();
  for(const s of [-1,1]){ c.beginPath(); c.arc(x-w*.18,cy+s*h*.18,h*.13,0,7); c.stroke(); } }
/* Une étagère à trois planches, avec des paniers dessus : (x, yBas), largeur w, hauteur h */
function etagereRd1PE(c,x,yBas,w,h,{paniers=true}={}){ c.fillStyle='#7c4a12'; c.fillRect(x-w/2,yBas-h,22,h); c.fillRect(x+w/2-22,yBas-h,22,h);
  const ys=[yBas-20,yBas-h*.38,yBas-h*.72]; c.fillStyle='#a0703f'; for(const y of ys) c.fillRect(x-w/2,y,w,18); c.fillRect(x-w/2,yBas-h,w,18);
  if(!paniers) return;
  const cols=['#d4a35a','#c9a66b','#e0b36a'];
  ys.slice(1).forEach((y,k)=>{ panierRd1PE(c,x-w*.22,y,w*.3,{coul:cols[k],anse:k===0}); panierRd1PE(c,x+w*.2,y,w*.34,{coul:cols[(k+1)%3],anse:false,rond:true}); }); }
/* Une botte de tiges d'osier, debout, liée d'une ficelle */
function osierRd1PE(c,x,yBas,h){ c.strokeStyle='#a9783f'; c.lineWidth=4; c.lineCap='round';
  for(let i=-6;i<=6;i++){ c.beginPath(); c.moveTo(x+i*3,yBas); c.quadraticCurveTo(x+i*2,yBas-h*.5,x+i*7,yBas-h); c.stroke(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(x-22,yBas-h*.45); c.lineTo(x+22,yBas-h*.45); c.stroke(); }
/* LUCIEN, le vannier : barbe brune, chemise à carreaux verte, tablier de cuir ; assis (sur un tabouret, un panier sur les genoux) ou debout */
function vannierRd1PE(c,x,yBas,s=1,{assis=false,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0ac69', CUIR='#8b5a2b', BAS=assis?-130:-135;
  if(assis){ c.fillStyle='#6b4423'; c.fillRect(-46,-130,92,16); c.fillRect(-40,-114,12,114); c.fillRect(28,-114,12,114);
    c.fillStyle='#364fc7'; c.fillRect(-30,-150,100,30); c.fillRect(46,-150,28,140); c.fillRect(10,-150,26,140);
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(4,-16,42,16,6); c.roundRect(40,-16,42,16,6); c.fill(); }
  else { c.fillStyle='#364fc7'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(-36,-18,34,18,6); c.roundRect(2,-18,34,18,6); c.fill(); }
  const dy=assis?-15:0, tr=assis?Math.sin(T*5)*5:0;
  c.save(); c.translate(0,dy);
  c.fillStyle='#2f9e44'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-252,88,150,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let i=-30;i<=30;i+=20){ c.beginPath(); c.moveTo(i,-250); c.lineTo(i,-104); c.stroke(); }
  c.fillStyle=CUIR; c.strokeStyle='#5c3d1e'; c.beginPath(); c.roundRect(-36,-212,72,assis?110:172,10); c.fill(); c.stroke();
  c.strokeStyle=CUIR; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-212); c.lineTo(-20,-250); c.moveTo(30,-212); c.lineTo(20,-250); c.stroke();
  /* les bras */
  c.strokeStyle='#2f9e44'; c.lineWidth=17; c.lineCap='round';
  const mg=assis?[20+tr,-150]:[-48,-140], md=assis?[90-tr,-150]:[48,-140];
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(assis?-30:-58,-180); c.lineTo(mg[0],mg[1]); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(assis?70:58,-180); c.lineTo(md[0],md[1]); c.stroke();
  if(assis) panierRd1PE(c,55,-120,110,{anse:false,h:56});
  c.fillStyle=PEAU; c.beginPath(); c.arc(mg[0],mg[1],12,0,7); c.arc(md[0],md[1],12,0,7); c.fill();
  /* la tête */
  c.beginPath(); c.arc(0,-288,35,0,7); c.fill();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(0,-298,37,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-34,-285); c.quadraticCurveTo(-30,-238,0,-236); c.quadraticCurveTo(30,-238,34,-285); c.quadraticCurveTo(18,-262,0,-264); c.quadraticCurveTo(-18,-262,-34,-285); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-12,-292,4,5,0,0,7); c.ellipse(12,-292,4,5,0,0,7); c.fill();
  c.strokeStyle='#8a3c18'; c.lineWidth=3; c.beginPath(); c.arc(0,-272,9,.2*Math.PI,.8*Math.PI); c.stroke();
  c.restore(); c.restore(); }
/* Une place vide en pointillés, avec sa lettre */
function placeRd1PE(c,x,yBas,w,h,lettre,{z=1,lueur=0}={}){ if(z<=0) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*Math.min(1,lueur)})`; c.fillRect(x-w/2-10,yBas-h-10,w+20,h+20); }
  c.save(); c.setLineDash([12,9]); c.strokeStyle='#495057'; c.lineWidth=4; c.strokeRect(x-w/2,yBas-h,w,h); c.restore();
  rondNombreE(c,lettre,x,yBas-h/2,34,{z,coul:'#e8590c',fond:'rgba(255,255,255,.92)'}); }

FILMS['positions']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.575,'01-sur-sous':9.56,'02-devant-derriere':6.825,'03-entre':8.32,'04-question':16.39,'04b-reponse':9.875,
    '05-question':11.95,'05b-reponse':9.865,'06-appris':8.16,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-sur-sous':1.2,'02-devant-derriere':1.2,'03-entre':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ss,dd,en,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=cadrePaysageE();
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLucien0=m0('Lucien'), tTresse0=m0('tresse'), tRanger0=m0('ranger');
  const m1=(w,n=1)=>mot('01-sur-sous',w,n), tRond1=m1('rond'), tSur1=m1('sur'), tChat1=m1('chat'), tSous1=m1('sous'), tDessus1=m1('dessus'), tDessous1=m1('dessous');
  const m2=(w,n=1)=>mot('02-devant-derriere',w,n), tDevant2=m2('devant'), tPetit2=m2('petit'), tDerriere2=m2('derrière'), tPeine2=m2('peine');
  const m3=(w,n=1)=>mot('03-entre',w,n), tVert3=m3('vert'), tEntre3=m3('entre'), tRouge3=m3('rouge'), tBleu3=m3('bleu'), tRougeB3=m3('rouge',2), tGauche3=m3('gauche'),
    tBleuB3=m3('bleu',2), tDroite3=m3('droite');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPoseQ1=mq1('pose'), tOuQ1=mq1('Où');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tBoite1r=mr1('boîte'), tSur1r=mr1('sur'), tDonc1r=mr1('Donc'), tSous1r=mr1('sous'), tSurB1r=mr1('Sur'), tRet1r=mr1('retourne');
  const mq2=(w,n=1)=>mot('05-question',w,n), tOeufsQ2=mq2('œufs'), tPommesQ2=mq2('pommes'), tOuQ2=mq2('Où');
  const tAQ2=apres('05-question','A',tOuQ2), tBQ2=apres('05-question','B',tOuQ2), tCQ2=apres('05-question','C',tOuQ2);
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tGauche2r=mr2('gauche'), tPlace2r=mr2('place'), tB2r=apres('05b-reponse','B',tPlace2r),
    tDroite2r=mr2('droite'), tC2r=apres('05b-reponse','C',tDroite2r), tSur2r=mr2('sur');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSurA=mA('sur'), tSousA=mA('sous'), tDevantA=mA('devant'), tDerriereA=mA('derrière'), tEntreA=mA('entre'),
    tGaucheA=mA('gauche'), tDroiteA=mA('droite');
  const finTitre=tLucien0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#e03131';
  const lu=(T,t)=>T>=t?Math.min(1,(T-t)/.3):0;
  const flecheD=(c,x1,y1,x2,y2,u)=>flecheRD(c,x1,y1,x2,y2,{u,coul:'#e8590c',lw:9});

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const cel=(t,cx,cy,txt,des)=>{ if(T<t-.2) return; c.save(); const z=zoom(T,t-.2,.4); c.translate(cx,cy); c.scale(Math.min(1.08,z),Math.min(1.08,z)); c.translate(-cx,-cy); des(); c.restore(); };
      cel(tSurA,270,320,'',()=>{ c.fillStyle='#a0703f'; c.fillRect(170,330,200,16); c.fillStyle='#8a5a2b'; c.fillRect(180,346,14,70); c.fillRect(346,346,14,70);
        panierRd1PE(c,270,330,120,{anse:false}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(270,392,24,0,7); c.fill(); });
      if(T>=tSurA) ecrire(c,T>=tSousA?'sur / sous':'sur',270,470,56*zoom(T,tSurA,.4),CRAIE.jaune);
      cel(tDevantA,790,320,'',()=>{ panierRd1PE(c,830,380,110,{coul:'#c9a66b',anse:false}); panierRd1PE(c,770,415,170,{anse:false}); });
      if(T>=tDevantA) ecrire(c,T>=tDerriereA?'devant / derrière':'devant',790,470,56*zoom(T,tDevantA,.4),CRAIE.r0);
      cel(tEntreA,270,590,'',()=>{ panierRd1PE(c,160,620,90,{coul:'#e03131',anse:false}); panierRd1PE(c,270,620,90,{coul:'#40c057',anse:false,lueur:1}); panierRd1PE(c,380,620,90,{coul:'#339af0',anse:false}); });
      if(T>=tEntreA) ecrire(c,'entre',270,680,56*zoom(T,tEntreA,.4),CRAIE.ok);
      cel(tGaucheA,790,590,'',()=>{ panierRd1PE(c,790,630,110,{anse:false}); });
      if(T>=tGaucheA){ flecheD(c,720,590,630,590,entreE(T,tGaucheA,tGaucheA+.3)); ecrire(c,T>=tDroiteA?'à gauche / à droite':'à gauche',790,680,50*zoom(T,tGaucheA,.4),CRAIE.r1); }
      if(T>=tDroiteA){ flecheD(c,860,590,950,590,entreE(T,tDroiteA,tDroiteA+.3)); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le panier à œufs, à gauche du panier à pommes */
      atelierRd1PE(c,{sol:640}); const enR=T>=r2, Y=560;
      etabliRd1PE(c,260,Y,500,640);
      panierRd1PE(c,260,Y,160,{contenu:'pommes',anse:false,z:zoom(T,tPommesQ2-.3,.4)});
      const lA=enR&&T>=tA2?1:0;
      if(!enR||T<tA2) placeRd1PE(c,95,Y,140,110,'A',{z:zoom(T,tAQ2,.5)});
      placeRd1PE(c,425,Y,140,110,'B',{z:zoom(T,tBQ2,.5),lueur:0});
      placeRd1PE(c,260,Y-110,140,100,'C',{z:zoom(T,tCQ2,.5)});
      /* le panier à œufs : dans les mains de Lucien (en haut), puis posé sur A */
      const u=enR?douxE(entreE(T,tA2,tA2+.9)):0, px=360+(95-360)*u, py=250+(Y-250)*u;
      if(u<1&&T>=tOeufsQ2-.3){ c.fillStyle='#e0ac69'; c.beginPath(); c.arc(px-72,py-40,16,0,7); c.arc(px+72,py-40,16,0,7); c.fill();
        c.strokeStyle='#2f9e44'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(px-80,py-46); c.lineTo(px-120,py-140); c.moveTo(px+80,py-46); c.lineTo(px+120,py-140); c.stroke(); }
      panierRd1PE(c,px,py,130,{contenu:'oeufs',z:zoom(T,tOeufsQ2-.3,.4),lueur:lA});
      if(!enR&&T>=tOuQ2) rondNombreE(c,'?',480,130,46,{z:zoom(T,tOuQ2,.5),coul:ORANGE});
      if(enR){ if(T>=tGauche2r){ flecheD(c,180,360,60,360,entreE(T,tGauche2r,tGauche2r+.3)); ecrire(c,'gauche',105,300,50*zoom(T,tGauche2r,.4),ROUGE); }
        if(T>=tDroite2r) ecrire(c,'à droite',430,Y-132,40*zoom(T,tDroite2r,.4),BLEU);
        if(T>=tSur2r) ecrire(c,'sur',300,Y-238,48*zoom(T,tSur2r,.4),BLEU); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la boîte de ciseaux posée SUR le panier */
      atelierRd1PE(c,{sol:600}); const enR=T>=r1;
      const u=douxE(entreE(T,tPoseQ1,tPoseQ1+1));
      panierRd1PE(c,210,620,300,{anse:false,lueur:enR&&T>=tDonc1r?1:0});
      boiteRd1PE(c,210,90+(620-300*.55-16-90)*u,210,{lueur:enR&&T>=tBoite1r&&T<tDonc1r?1:0});
      if(!enR&&T>=tOuQ1) rondNombreE(c,'?',450,130,48,{z:zoom(T,tOuQ1,.5),coul:ORANGE});
      if(enR&&T>=tSur1r) etiquetteME(c,'sur',455,340,54,{z:zoom(T,tSur1r,.45),coul:BLEU});
      if(enR&&T>=tSous1r) etiquetteME(c,'sous',455,520,54,{z:zoom(T,tSous1r,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tRet1r){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.arc(500,430,62,-1.2,1.2); c.stroke(); flecheD(c,522,488,508,494,1); }
      tab.maj(); return; }

    if(T>=en){ /* entre, à gauche, à droite : trois paniers sur l'établi */
      atelierRd1PE(c,{sol:640}); etabliRd1PE(c,528,420,960,640);
      [[228,'#e03131',tRouge3,tRougeB3],[528,'#40c057',tVert3,tEntre3],[828,'#339af0',tBleu3,tBleuB3]].forEach(([x,co,t,tl])=>
        panierRd1PE(c,x,420,210,{coul:co,lueur:(T>=tl&&T<tl+1.6)?1:0}));
      if(T>=tEntre3){ etiquetteME(c,'entre',528,520,50,{z:zoom(T,tEntre3,.45),coul:VERT}); }
      if(T>=tGauche3) etiquetteME(c,'à gauche du vert',228,590,40,{z:zoom(T,tGauche3,.45),coul:ROUGE});
      if(T>=tDroite3) etiquetteME(c,'à droite du vert',828,590,40,{z:zoom(T,tDroite3,.45),coul:BLEU});
      if(T>=tEntre3+.3&&T<tGauche3){ flecheD(c,430,140,340,140,entreE(T,tEntre3+.3,tEntre3+.6)); flecheD(c,626,140,716,140,entreE(T,tEntre3+.3,tEntre3+.6)); }
      tab.maj(); return; }

    if(T>=dd){ /* devant l'étagère ; le petit panier derrière le grand */
      atelierRd1PE(c,{sol:620}); etagereRd1PE(c,300,620,380,470);
      vannierRd1PE(c,300,660,1.4,{T});
      if(T>=tDevant2) etiquetteME(c,'devant',300,120,56,{z:zoom(T,tDevant2,.45),coul:BLEU});
      if(T>=tPetit2-.3){ const z=zoom(T,tPetit2-.3,.4);
        panierRd1PE(c,850,560,150,{coul:'#c9a66b',anse:false,z,lueur:T>=tPeine2?entreE(T,tPeine2,tPeine2+.4):0});
        panierRd1PE(c,790,640,280,{z}); }
      if(T>=tDerriere2) etiquetteME(c,'derrière',820,230,56,{z:zoom(T,tDerriere2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=ss){ /* sur la caisse ; sous l'établi */
      atelierRd1PE(c,{sol:640});
      const yC=caisseRd1PE(c,250,640,260,200);
      panierRd1PE(c,250,yC,220,{rond:true,z:zoom(T,tRond1-.3,.4),lueur:T>=tSur1&&T<tChat1?1:0});
      etabliRd1PE(c,760,400,460,640);
      chatRd1PE(c,760,640,220,{lueur:T>=tSous1&&T<tDessus1?1:0});
      osierRd1PE(c,980,400,170);
      if(T>=tSur1) etiquetteME(c,'sur',250,130,62,{z:zoom(T,tSur1,.45),coul:BLEU});
      if(T>=tDessus1){ etiquetteME(c,'dessus',250,225,44,{z:zoom(T,tDessus1,.45)}); }
      if(T>=tSous1) etiquetteME(c,'sous',760,260,62,{z:zoom(T,tSous1,.45),coul:ROSE});
      if(T>=tDessous1) etiquetteME(c,'dessous',760,350,44,{z:zoom(T,tDessous1,.45)});
      tab.maj(); return; }

    /* l'atelier : Lucien tresse, assis ; l'étagère ; les bottes d'osier */
    atelierRd1PE(c,{sol:620});
    etagereRd1PE(c,820,620,360,470);
    osierRd1PE(c,520,620,230); osierRd1PE(c,580,620,200);
    panierRd1PE(c,600,700,150,{rond:true,anse:false});
    vannierRd1PE(c,250,690,1.5,{assis:true,T:T>=tTresse0?T:0});
    if(T>=tRanger0) rondNombreE(c,'?',640,130,50,{z:zoom(T,tRanger0,.5),coul:ORANGE});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Lucien pose sa boîte'),qa('de ciseaux'),qa('sur le panier.'),qa('Où est le panier ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Lucien veut le panier'),qb('à œufs'),qb('à gauche'),qb('du panier à pommes.'),qb('Où le pose-t-il ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1;
  const ra=dit('04b-reponse'); ra('Réponse C !'); const rb=dit('05b-reponse'); rb('Réponse A !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['sur la boîte',tqa('A'),tqa('boîte',2)],['à côté<br>de la boîte',tqa('B'),tqa('boîte',3)],['sous la boîte',tqa('C'),tqa('boîte',4)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],
      reponse:[ra('La boîte est'),ra('sur le panier.'),ra('Donc le panier'),ra('est sous la boîte.'),ra('Sur et sous,'),ra('ça se retourne !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['',tAQ2-q2,tAQ2-q2],['',tBQ2-q2,tBQ2-q2],['',tCQ2-q2,tCQ2-q2]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb('À gauche'),rb('du panier à pommes,'),rb('c\'est la place A.'),rb('B, c\'est à droite.'),rb('C, c\'est'),rb('sur le panier.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tDessous1+.6,'Sur, sous,<br>devant,<br>entre…');
  return { clips,FIN,titre:'Les paniers du vannier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ss,dd,en,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); ZM=T>=ap?'a':(T>=q1?'q':'n'); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
