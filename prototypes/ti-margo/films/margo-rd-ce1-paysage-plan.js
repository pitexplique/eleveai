/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — PAYSAGE 03 : « Le plan de la factrice » (micro ce1_espace_representation), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-plan-paysage.json.
   Mireille, la factrice (à vélo, grosse sacoche de lettres). Le village vu de côté, puis VU D'EN HAUT : le plan en cases.
   Plan (3 × 3) :  poste | fontaine | maison  /  maison | école | stade  /  boulangerie | maison | jardin.
   Chemin : poste → fontaine → école. Q1 : poste → ↓ → ↓ = boulangerie (A). Q2 : juste à droite de l'école = le stade (B), la fontaine est au-dessus.
   Questions et réponses à x < 512 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* Le ciel et l'herbe */
function fondRd3PE(c,{sol=560}={}){ const g=c.createLinearGradient(0,-40,0,sol); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-170,-40,1396,sol+40);
  c.fillStyle='#8ce99a'; c.fillRect(-170,sol,1396,240); c.fillStyle='#ced4da'; c.fillRect(-170,sol+60,1396,70); }
/* Une maison vue de CÔTÉ (mur, toit, porte, fenêtre) */
function maisonCoteRd3PE(c,x,yBas,w,mur,toit){ const h=w*.7; c.fillStyle=mur; c.fillRect(x-w/2,yBas-h,w,h);
  c.fillStyle=toit; c.beginPath(); c.moveTo(x-w/2-14,yBas-h); c.lineTo(x,yBas-h-w*.45); c.lineTo(x+w/2+14,yBas-h); c.closePath(); c.fill();
  c.fillStyle='#8a5a2b'; c.fillRect(x-w*.12,yBas-h*.5,w*.24,h*.5); c.fillStyle='#d0ebff'; c.fillRect(x+w*.2,yBas-h*.75,w*.2,w*.18); }
function arbreCoteRd3PE(c,x,yBas,h){ c.fillStyle='#8a5a2b'; c.fillRect(x-8,yBas-h*.45,16,h*.45); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,yBas-h*.65,h*.3,0,7); c.fill(); }
/* Un oiseau (deux ailes en V) */
function oiseauRd3PE(c,x,y,s,T){ const a=Math.sin(T*8)*.35; c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x-s,y-s*.4*(1+a)); c.quadraticCurveTo(x-s*.4,y-s*.6,x,y); c.quadraticCurveTo(x+s*.4,y-s*.6,x+s,y-s*.4*(1+a)); c.stroke(); }
/* Le vélo de la factrice, vu de côté, avec sa sacoche jaune ; (x, yBas) = le sol */
function veloRd3PE(c,x,yBas,s,{factrice=false,T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.strokeStyle='#343a40'; c.lineWidth=6; for(const dx of [-60,60]){ c.beginPath(); c.arc(dx,-38,36,0,7); c.stroke(); }
  c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-60,-38); c.lineTo(-10,-38); c.lineTo(20,-90); c.lineTo(-30,-90); c.closePath(); c.moveTo(-10,-38); c.lineTo(-30,-100); c.moveTo(20,-90); c.lineTo(60,-38); c.moveTo(20,-90); c.lineTo(30,-120); c.stroke();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(-95,-110,60,46,8); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.fillRect(-85,-100,30,20); c.strokeStyle='#adb5bd'; c.beginPath(); c.moveTo(-85,-100); c.lineTo(-70,-90); c.lineTo(-55,-100); c.stroke();
  if(factrice){ const P='#8d5524';
    c.strokeStyle='#1864ab'; c.lineWidth=16; c.beginPath(); c.moveTo(-26,-118); c.lineTo(-2,-70); c.lineTo(Math.sin(T*6)*8,-50); c.stroke();
    c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-46,-200,44,86,14); c.fill();
    c.fillStyle='#fcc419'; c.fillRect(-46,-170,44,10);
    c.strokeStyle='#1c7ed6'; c.lineWidth=13; c.beginPath(); c.moveTo(-20,-186); c.lineTo(26,-124); c.stroke();
    c.fillStyle=P; c.beginPath(); c.arc(28,-122,9,0,7); c.fill(); c.beginPath(); c.arc(-22,-224,26,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-26,-232,27,Math.PI*1.05,Math.PI*1.9); c.closePath(); c.fill(); c.beginPath(); c.arc(-46,-222,12,0,7); c.fill();
    c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-50,-256,58,16,6); c.fill(); c.fillRect(-4,-248,20,6);
    c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-226,3,0,7); c.fill(); }
  c.restore(); }
/* LE PLAN vu d'en haut : 3 × 3 cases de côté s, coin haut gauche (x0, y0) ; noms : {lieu: instant où son nom paraît} ;
   lueurs : {lieu: 0 → 1} ; renvoie le centre d'une case. */
const PLAN_RD3=[['poste','fontaine','maison'],['maison','ecole','stade'],['boulangerie','maison','jardin']];
const NOMS_RD3={poste:'poste',fontaine:'fontaine',ecole:'école',stade:'stade',boulangerie:'boulangerie'};
function planRd3PE(c,x0,y0,s,{noms={},lueurs={},T=0,taille=null,z=1}={}){ const ctr=(i,j)=>[x0+(i+.5)*s,y0+(j+.5)*s]; if(z<=0) return ctr;
  const k=Math.min(1.06,z); c.save(); c.translate(x0+1.5*s,y0+1.5*s); c.scale(k,k); c.translate(-x0-1.5*s,-y0-1.5*s);
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x0+8,y0+8,3*s,3*s); c.fillStyle='#ced4da'; c.fillRect(x0,y0,3*s,3*s);
  const m=s*.09, ts=taille||Math.round(s*.2);
  PLAN_RD3.forEach((ligne,j)=>ligne.forEach((lieu,i)=>{ const [cx,cy]=ctr(i,j), a=cx-s/2+m, b=cy-s/2+m, w=s-2*m, l=Math.min(1,lueurs[lieu]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.85*l})`; c.fillRect(a-m*.8,b-m*.8,w+m*1.6,w+m*1.6); }
    if(lieu==='maison'){ c.fillStyle='#8ce99a'; c.fillRect(a,b,w,w); c.fillStyle='#e8590c'; c.fillRect(a+w*.18,b+w*.18,w*.64,w*.5);
      c.strokeStyle='#c2410c'; c.lineWidth=3; c.beginPath(); c.moveTo(a+w*.18,b+w*.43); c.lineTo(a+w*.82,b+w*.43); c.stroke();
      c.fillStyle='#2f9e44'; c.beginPath(); c.arc(a+w*.25,b+w*.84,w*.11,0,7); c.arc(a+w*.75,b+w*.84,w*.11,0,7); c.fill(); }
    else if(lieu==='jardin'){ c.fillStyle='#8ce99a'; c.fillRect(a,b,w,w); c.fillStyle='#2f9e44'; for(const [p,q] of [[.3,.3],[.7,.3],[.5,.7],[.2,.75],[.8,.72]]){ c.beginPath(); c.arc(a+w*p,b+w*q,w*.13,0,7); c.fill(); } }
    else if(lieu==='fontaine'){ c.fillStyle='#e9ecef'; c.fillRect(a,b,w,w); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(cx,cy-ts*.5,w*.34,0,7); c.fill();
      c.fillStyle='#4dabf7'; c.beginPath(); c.arc(cx,cy-ts*.5,w*.27,0,7); c.fill(); c.fillStyle='#d0ebff'; c.beginPath(); c.arc(cx,cy-ts*.5,w*.09,0,7); c.fill(); }
    else if(lieu==='stade'){ c.fillStyle='#51cf66'; c.fillRect(a,b,w,w); c.strokeStyle='#fff'; c.lineWidth=3; c.strokeRect(a+w*.1,b+w*.1,w*.8,w*.62);
      c.beginPath(); c.moveTo(cx,b+w*.1); c.lineTo(cx,b+w*.72); c.stroke(); c.beginPath(); c.arc(cx,b+w*.41,w*.1,0,7); c.stroke(); }
    else { const toit={poste:'#fcc419',ecole:'#e03131',boulangerie:'#a0522d'}[lieu]; c.fillStyle='#e9ecef'; c.fillRect(a,b,w,w);
      c.fillStyle=toit; c.fillRect(a+w*.1,b+w*.08,w*.8,w*.6); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(a+w*.1,b+w*.38); c.lineTo(a+w*.9,b+w*.38); c.stroke();
      const ix=cx, iy=b+w*.38;
      if(lieu==='poste'){ c.fillStyle='#fff'; c.fillRect(ix-w*.2,iy-w*.13,w*.4,w*.26); c.strokeStyle='#495057'; c.lineWidth=3; c.strokeRect(ix-w*.2,iy-w*.13,w*.4,w*.26);
        c.beginPath(); c.moveTo(ix-w*.2,iy-w*.13); c.lineTo(ix,iy+w*.02); c.lineTo(ix+w*.2,iy-w*.13); c.stroke(); }
      if(lieu==='ecole'){ c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.moveTo(ix,iy+w*.15); c.lineTo(ix,iy-w*.2); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(ix,iy-w*.2,w*.2,w*.12); }
      if(lieu==='boulangerie'){ c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.ellipse(ix,iy,w*.3,w*.09,-.3,0,7); c.fill(); c.stroke();
        for(const d of [-.15,0,.15]){ c.beginPath(); c.moveTo(ix+w*d-6,iy+4+w*d*.3); c.lineTo(ix+w*d+6,iy-4+w*d*.3); c.stroke(); } } }
    const tn=noms[lieu]; if(tn!=null&&T>=tn&&NOMS_RD3[lieu]) nomLieuRd3PE(c,cx,cy,w,ts,NOMS_RD3[lieu]); }));
  c.restore(); return ctr; }
/* Le nom d'un lieu, sur son étiquette blanche, dans sa case (centre cx, cy ; w = côté utile de la case ; ts = taille du texte) */
function nomLieuRd3PE(c,cx,cy,w,ts,tx){
  c.font=`800 ${ts}px "Segoe UI"`; let tw=c.measureText(tx).width; /* 04/12 : un nom trop long (boulangerie) rétrécit pour tenir dans sa case */
  let ts2=ts; if(tw>w-14){ ts2=Math.floor(ts*(w-14)/tw); c.font=`800 ${ts2}px "Segoe UI"`; tw=c.measureText(tx).width; }
  c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(cx-tw/2-6,cy+w*.24-ts*.62,tw+12,ts*1.24,8); c.fill();
  c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx,cx,cy+w*.24); }
/* Un petit vélo vu d'en haut (un rond bleu avec sa sacoche) qui suit le chemin */
function veloHautRd3PE(c,x,y,r){ c.fillStyle='#1c7ed6'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,r*.45,0,7); c.fill(); }
/* Suivre un chemin (liste de points) : flèches tracées l'une après l'autre ; u de 0 à n (une flèche par unité) ; renvoie la position au bout */
function cheminRd3PE(c,pts,u,{coul='#e8590c',lw=10,raccourci=.22}={}){ let pos=pts[0];
  for(let k=0;k+1<pts.length;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const [a,b]=[pts[k],pts[k+1]];
    const dx=(b[0]-a[0])*raccourci, dy=(b[1]-a[1])*raccourci;
    flecheRD(c,a[0]+dx,a[1]+dy,b[0]-dx,b[1]-dy,{u:v,coul,lw}); pos=[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]; }
  return pos; }

FILMS['plan']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.565,'01-vu-d-en-haut':7.55,'02-reperes':5.895,'03-chemin':7.61,'04-question':15.93,'04b-reponse':5.95,
    '05-question':14.24,'05b-reponse':11.52,'06-appris':11.695,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-vu-d-en-haut':1.2,'02-reperes':1.2,'03-chemin':1.4,
    '04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,vh,rp,ch,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse().pot.visible=false; const tab=cadrePaysageE(); /* 05/12 (HD 4e passe) : la plante du décor, cachée par le tableau, laissait voir son pot rouge (comme au 04) */
  /* zoom local : la zone visible du tableau va de x ≈ −170 à 1226 ; on agrandit (×1,2), les questions restent à gauche de la carte */
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMireille0=m0('Mireille'), tLettres0=m0('lettres'), tPlan0=m0('plan');
  const m1=(w,n=1)=>mot('01-vu-d-en-haut',w,n), tHaut1=m1('haut'), tOiseau1=m1('oiseau'), tToits1=m1('toits'), tRues1=m1('rues'), tJardins1=m1('jardins');
  const m2=(w,n=1)=>mot('02-reperes',w,n), tReperes2=m2('repères'), tPoste2=m2('poste'), tEcole2=m2("l'école"), tFontaine2=m2('fontaine');
  const m3=(w,n=1)=>mot('03-chemin',w,n), tPart3=m3('part'), tSuit3=m3('suit'), tFontaine3=m3('fontaine'), tArrive3=m3('arrive'), tEcole3=m3("l'école");
  const mq1=(w,n=1)=>mot('04-question',w,n), tNouv1=mq1('nouvelles'), tOuQ1=mq1('Où'), tBoulQ1=mq1('boulangerie');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tSuis1r=mr1('suis'), tBout1r=mr1('bout'), tBoul1r=mr1('boulangerie');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDroiteQ2=mq2('droite'), tEcoleQ2=mq2("l'école"), tStadeQ2=mq2('stade');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tEcole2r=mr2("l'école"), tCase2r=mr2('case'), tDroite2r=mr2('droite'), tStade2r=mr2('stade'), tFontaine2r=mr2('fontaine'), tDessus2r=mr2('au-dessus');
  const mA=(w,n=1)=>mot('06-appris',w,n), tHautA=mA('haut'), tReperesA=mA('repères'), tCheminA=mA('chemin'), tVoisinsA=mA('voisins'),
    tDroiteA=mA('droite'), tGaucheA=mA('gauche'), tDessusA=mA('au-dessus'), tDessousA=mA('dessous');
  const finTitre=tMireille0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  /* le nom d'un lieu paraît quand il est dit pour la première fois */
  const NOMS={poste:tPoste2,ecole:tEcole2,fontaine:tFontaine2,boulangerie:tBoulQ1,stade:tStadeQ2};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=[[tHautA,"un plan : vu d'en haut",150,CRAIE.blanc],[tReperesA,'je cherche des repères',240,CRAIE.r1],
        [tCheminA,'je suis le chemin',330,CRAIE.ok],[tVoisinsA,'ou je regarde les voisins :',420,CRAIE.r0]];
      L.forEach(([t,s,y,co])=>{ if(T<t) return; c.fillStyle=co; c.beginPath(); c.arc(80,y,12,0,7); c.fill(); ecrire(c,s,110,y,52*zoom(T,t,.4),co,'left'); });
      [[tDroiteA,'d','à droite',130],[tGaucheA,'g','à gauche',370],[tDessusA,'h','au-dessus',620],[tDessousA,'b','en dessous',890]].forEach(([t,d,s,x])=>{ if(T<t) return;
        const z=zoom(T,t,.4), L=40; const [dx,dy]={d:[1,0],g:[-1,0],h:[0,-1],b:[0,1]}[d];
        flecheRD(c,x-dx*L,530-dy*L,x+dx*L,530+dy*L,{coul:'#ffd43b',lw:12}); ecrire(c,s,x,615,44*z,CRAIE.jaune); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : juste à droite de l'école */
      fondRd3PE(c,{sol:900}); const enR=T>=r2;
      const L={ecole:(!enR&&T>=tEcoleQ2)||(enR&&T>=tEcole2r&&T<tStade2r)?1:0,stade:enR&&T>=tStade2r?1:0,fontaine:enR&&T>=tFontaine2r?.7:0};
      const ctr=planRd3PE(c,30,150,160,{noms:NOMS,lueurs:L,T});
      if(!enR&&T>=tDroiteQ2) rondNombreE(c,'?',470,112,40,{z:zoom(T,tDroiteQ2,.5),coul:ORANGE});
      if(enR&&T>=tCase2r){ const [a,b]=ctr(1,1), [p]=ctr(2,1); flecheRD(c,a+40,b-30,p-40,b-30,{u:entreE(T,tCase2r,tDroite2r+.2),coul:'#e8590c',lw:10}); }
      if(enR&&T>=tDroite2r) etiquetteME(c,'à droite',ctr(2,1)[0]+12,112,36,{z:zoom(T,tDroite2r,.45),coul:BLEU}); /* 05/12 : 36 px, un peu à droite : laisse la place à « au-dessus » */
      if(enR&&T>=tDessus2r){ const [a,b]=ctr(1,1); flecheRD(c,a-40,b-20,a-40,b-96,{u:entreE(T,tDessus2r,tDessus2r+.3),coul:VERT,lw:10}); /* 05/12 (HD 3e passe) : pointe 24 px plus bas, ≈ 13 px sous l'étiquette « fontaine » */
        etiquetteME(c,'au-dessus',240,112,36,{z:zoom(T,tDessus2r,.45),coul:VERT}); } /* 05/12 (HD 2e passe) : au-dessus de la FONTAINE (sur sa flèche verte), plus de la poste */
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : les nouvelles flèches, de la poste à la boulangerie */
      fondRd3PE(c,{sol:900}); const enR=T>=r1;
      const L={poste:!enR&&T>=q1&&T<tNouv1?1:0,boulangerie:enR&&T>=tBoul1r?1:0};
      const ctr=planRd3PE(c,30,150,160,{noms:NOMS,lueurs:L,T});
      const pts=[ctr(0,0),ctr(0,1),ctr(0,2)];
      cheminRd3PE(c,pts,T>=tNouv1?2*entreE(T,tNouv1,tNouv1+1.2):0,{coul:'#e8590c',raccourci:.3});
      if(enR){ const v=2*entreE(T,tSuis1r,tBout1r+.3), k=Math.min(1,Math.floor(v)), w=v-k, a=pts[k], b=pts[Math.min(2,k+1)];
        veloHautRd3PE(c,a[0]+(b[0]-a[0])*w-34,a[1]+(b[1]-a[1])*w-36,24); }
      if(!enR&&T>=tOuQ1) rondNombreE(c,'?',470,112,40,{z:zoom(T,tOuQ1,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=rp){ /* les repères, puis le chemin poste → fontaine → école */
      fondRd3PE(c,{sol:900});
      const L={poste:(T>=tPoste2&&T<tEcole2)||(T>=tPart3&&T<tSuit3)?1:0,ecole:(T>=tEcole2&&T<tFontaine2)||T>=tEcole3?1:0,fontaine:(T>=tFontaine2&&T<ch)||(T>=tFontaine3&&T<tArrive3)?1:0};
      const ctr=planRd3PE(c,270,90,200,{noms:NOMS,lueurs:L,T});
      if(T<ch&&T>=tReperes2) rondNombreE(c,'?',890,140,50,{z:zoom(T,tReperes2,.5),coul:ORANGE});
      if(T>=ch){ const pts=[ctr(0,0),ctr(1,0),ctr(1,1)];
        const u=T>=tSuit3?entreE(T,tSuit3,tFontaine3+.2)+entreE(T,tFontaine3+.2,tEcole3):0;
        const p=cheminRd3PE(c,pts,u,{coul:'#e8590c',raccourci:.28});
        if(T>=tPart3) veloHautRd3PE(c,p[0],p[1]-40,26);
        /* 05/12 (HD 3e passe) : l'étiquette « fontaine » redessinée PAR-DESSUS le vélo (il passait sur le mot en descendant) */
        if(T>=tPart3){ const [fx,fy]=ctr(1,0), s=200; nomLieuRd3PE(c,fx,fy,s-2*s*.09,Math.round(s*.2),'fontaine'); } }
      tab.maj(); return; }

    if(T>=vh){ /* de côté, puis vu d'en haut, comme un oiseau */
      if(T<tHaut1+.3){ fondRd3PE(c,{sol:560});
        maisonCoteRd3PE(c,180,560,180,'#fff4e6','#e8590c'); arbreCoteRd3PE(c,360,560,200); maisonCoteRd3PE(c,540,560,200,'#fff9db','#c92a2a'); maisonCoteRd3PE(c,820,560,170,'#e7f5ff','#e8590c'); }
      else { c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800);
        const z=zoom(T,tHaut1+.3,.4);
        planRd3PE(c,320,150,170,{lueurs:{maison:T>=tToits1&&T<tRues1?1:0,jardin:T>=tJardins1?1:0},T,z});
        if(T>=tRues1&&T<tJardins1){ c.strokeStyle='rgba(255,212,59,.9)'; c.lineWidth=12; c.strokeRect(320,150,510,510); }
        etiquetteME(c,"un plan : vu d'en haut",575,85,42,{z:zoom(T,tHaut1+.3,.45),coul:BLEU}); }
      if(T>=tOiseau1-.3) oiseauRd3PE(c,940,240+Math.sin(T*2)*12,46,T);
      tab.maj(); return; }

    /* l'accroche : le village, Mireille à vélo */
    fondRd3PE(c,{sol:560});
    maisonCoteRd3PE(c,140,560,170,'#fff4e6','#e8590c'); maisonCoteRd3PE(c,420,560,190,'#fff9db','#c92a2a'); arbreCoteRd3PE(c,640,560,190); maisonCoteRd3PE(c,880,560,170,'#e7f5ff','#e8590c');
    const xv=-80+560*douxE(entreE(T,tMireille0-.6,tLettres0));
    veloRd3PE(c,xv,665,1.5,{factrice:true,T});
    if(T>=tPlan0){ const z=Math.min(1.06,zoom(T,tPlan0,.4)); c.save(); c.translate(760,220); c.scale(z,z); c.translate(-760,-220); planRd3PE(c,640,100,80,{T}); c.restore(); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Mireille part'),qa('de la poste et suit'),qa('les nouvelles flèches.'),qa('Où arrive-t-elle ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Sur le plan,'),qb("qu'y a-t-il juste"),qb("à droite de l'école ?")];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse A !'); const rb=dit('05b-reponse'); rb('Réponse B !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['la boulangerie',apres('04-question','A',tOuQ1)-q1,tqa('boulangerie')],["l'école",tqa('B'),tqa("l'école")],['la fontaine',tqa('C'),tqa('fontaine')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],
      reponse:[ra('Je suis les flèches'),ra("jusqu'au bout :"),ra("elles s'arrêtent"),ra('à la boulangerie.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la fontaine',apres('05-question','A',q2+tqb("l'école"))-q2,tqb('fontaine')],['le stade',tqb('B'),tqb('stade')],['la poste',tqb('C'),tqb('poste')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],
      reponse:[rb("Je trouve l'école,"),rb('puis je regarde'),rb("la case d'à côté,"),rb('à droite :'),rb("c'est le stade."),rb('La fontaine, elle,'),rb('est au-dessus'),rb("de l'école.")],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tEcole3+.6,'Le plan,<br>vu d\'en haut');
  return { clips,FIN,titre:'Le plan de la factrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,vh,rp,ch,q1,r1,q2,r2,ap,f],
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
