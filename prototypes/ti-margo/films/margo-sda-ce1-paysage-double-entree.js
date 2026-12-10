/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — PAYSAGE 08 : « Les médailles de la maître-nageuse » (micro ce1_donnees_double_entree), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-double-entree-paysage.json.
   Chloé, maître-nageuse (casquette, sifflet, tee-shirt rouge), range les médailles : lignes filles, garçons ; colonnes or, argent ; filles 4 et 6, garçons 5 et 3.
   « Je suis la ligne, puis je descends la colonne » : un doigt suit la ligne, l'autre descend la colonne, ils se croisent sur la réponse.
   Q1 : argent des garçons ? A 6, B 3, C 5 → B. Q2 : les filles en tout ? A 10, B 4, C 6 → A. Questions et réponses à x < 512. Ceinture blanche.
   Dessins propres à l'épisode (suffixe Sda8P) : tableau, encre, doigt, médaille, piscine, Chloé.
   ============================================================ */

function tableauSda8PE(c,o){ const {x,y,lc,lh,cell=()=>{},entete='ligne',lueurL={},lueurC={},lueurK={},z=1}=o;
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
function encreSda8P(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une main qui montre du doigt (recopiée de doigtFgE) : le bout de l'index en (x, y) ; a = la direction (0 = vers la droite) */
function doigtSda8PE(c,x,y,a=0,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(-60,10,58,30,0,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-150,-26,50,52,8); c.fill(); c.stroke();
  c.fillStyle='#e0ac69'; c.strokeStyle='#9c6630'; c.lineWidth=3.5;
  c.beginPath(); c.roundRect(-104,-28,62,56,22); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-52,-26,52,20,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-72,4,26,22,9); c.fill(); c.stroke();
  c.strokeStyle='rgba(156,102,48,.6)'; c.lineWidth=2.5; for(const v of [-6,8]){ c.beginPath(); c.moveTo(-90,v); c.lineTo(-52,v); c.stroke(); }
  c.restore(); }
/* Une médaille (centre du disque x, y ; r = le rayon) : 'or' ou 'argent', avec son ruban */
function medailleSda8PE(c,x,y,r,met,{lueur=0}={}){ const C=met==='or'?['#fcc419','#e67700','#fff3bf']:['#ced4da','#868e96','#f8f9fa'];
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y-r*.4,r*1.8,0,7); c.fill(); }
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(x-r*.9,y-r*2.2); c.lineTo(x-r*.25,y-r*.6); c.lineTo(x+r*.1,y-r*.8); c.lineTo(x-r*.4,y-r*2.2); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x+r*.9,y-r*2.2); c.lineTo(x+r*.25,y-r*.6); c.lineTo(x-r*.1,y-r*.8); c.lineTo(x+r*.4,y-r*2.2); c.closePath(); c.fill();
  c.fillStyle=C[0]; c.strokeStyle=C[1]; c.lineWidth=Math.max(2,r*.14); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.strokeStyle=C[1]; c.lineWidth=Math.max(1.5,r*.07); c.beginPath(); c.arc(x,y,r*.65,0,7); c.stroke();
  c.fillStyle=C[2]; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.2,0,7); c.fill(); }
/* La piscine : le carrelage, l'eau, les lignes d'eau (bouées rouges et blanches) */
function piscineSda8PE(c){ c.fillStyle='#e7f5ff'; c.fillRect(-170,-40,1396,240);
  c.strokeStyle='rgba(116,192,252,.35)'; c.lineWidth=2; for(let x=-170;x<1226;x+=60){ c.beginPath(); c.moveTo(x,-40); c.lineTo(x,200); c.stroke(); } for(let y=-40;y<200;y+=60){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#f1f3f5'; c.fillRect(-170,200,1396,50); c.fillStyle='#22b8cf'; c.fillRect(-170,250,1396,560);
  c.fillStyle='rgba(255,255,255,.18)'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse(-150+(k*137)%1350,290+(k*53)%380,40,5,0,0,7); c.fill(); }
  for(const y of [340,450,570]) for(let x=-170;x<1226;x+=26){ c.fillStyle=Math.floor((x+170)/26)%4<2?'#e03131':'#fff'; c.beginPath(); c.arc(x+13,y,11,0,7); c.fill(); } }
/* CHLOÉ, la maître-nageuse : casquette blanche, tee-shirt rouge, short, sifflet au cou ; elle tient une médaille d'or levée */
function chloeSda8PE(c,x,yBas,s=1,{T=0,leve=1}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle=PEAU; c.beginPath(); c.roundRect(-40,-200,32,186,12); c.roundRect(8,-200,32,186,12); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-50,-16,46,16,8); c.roundRect(4,-16,46,16,8); c.fill();
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-56,-250,112,80,14); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-62,-410,124,180,30); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-20,-330); c.lineTo(20,-330); c.lineTo(10,-310); c.lineTo(-10,-310); c.closePath(); c.fill(); c.fillRect(-4,-360,8,36);
  /* le sifflet */
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-404); c.lineTo(0,-350); c.lineTo(26,-404); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-12,-352,26,16,6); c.fill();
  /* bras gauche le long du corps, bras droit levé avec une médaille */
  c.strokeStyle=PEAU; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-60,-390); c.lineTo(-84,-260); c.stroke();
  const hx=84+6*leve, hy=-260-270*leve+4*Math.sin(T*3); c.beginPath(); c.moveTo(60,-390); c.lineTo(hx,hy); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(hx,hy,15,0,7); c.fill(); medailleSda8PE(c,hx,hy+54,24,'or');
  /* la tête, les cheveux bouclés, la casquette */
  c.fillStyle=PEAU; c.fillRect(-14,-440,28,34); c.beginPath(); c.arc(0,-476,46,0,7); c.fill();
  c.fillStyle='#7a4a2a'; for(const [dx,dy] of [[-44,-470],[-40,-446],[44,-470],[40,-446],[-30,-504],[30,-504]]){ c.beginPath(); c.arc(dx,dy,16,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-478,6,0,7); c.arc(16,-478,6,0,7); c.fill();
  c.strokeStyle='#a0522d'; c.lineWidth=4; c.beginPath(); c.arc(0,-462,13,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,-500,46,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.beginPath(); c.roundRect(-6,-506,78,14,7); c.fill();
  c.fillStyle='#e03131'; c.fillRect(-46,-508,92,6);
  c.restore(); }

FILMS['double-entree']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.385,'01-deux':6.455,'02-croiser':10.39,'03-ligne':5.98,'04-question':12.47,'04b-reponse':6.77,
    '05-question':12.405,'05b-reponse':6.62,'06-appris':9.76,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-deux':1.2,'02-croiser':1.2,'03-ligne':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,de,cr,lg,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  let ZM='n'; const effE=tab.effacer; tab.effacer=()=>{ effE(); const c=tab.c;
    if(ZM==='q'){ c.translate(-110,-70); c.scale(1.2,1.2); } else if(ZM==='n'){ c.translate(-106,-76); c.scale(1.2,1.2); } else { c.translate(-79,-85); c.scale(1.15,1.15); } };
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:84px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tChloe0=m0('Chloé'), tNageuse0=m0('maître-nageuse'), tCourse0=m0('course'), tMedailles0=m0('médailles'), tTableau0=m0('tableau');
  const m1=(w,n=1)=>mot('01-deux',w,n), tLignes1=m1('lignes'), tFilles1=m1('filles'), tGarcons1=m1('garçons'), tColonnes1=m1('colonnes'), tOr1=m1('or'), tArgent1=m1('argent');
  const m2=(w,n=1)=>mot('02-croiser',w,n), tOrQ2=m2("d'or"), tFillesQ2=m2('filles'), tSuis2=m2('suis'), tFilles2=m2('filles',2), tDescends2=m2('descends'), tOr2=m2("l'or"), tCroisent2=m2('croisent'), tQuatre2=m2('quatre');
  const m3=(w,n=1)=>mot('03-ligne',w,n), tGarcons3=m3('garçons'), tAdd3=m3("j'additionne"), tCinq3=m3('cinq'), tPlus3=m3('plus'), tTrois3=m3('trois'), tHuit3=m3('huit');
  const mq1=(w,n=1)=>mot('04-question',w,n), tArgentQ1=mq1("d'argent"), tGarconsQ1=mq1('garçons');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tLigne1r=mr1('ligne'), tGarcons1r=mr1('garçons'), tColonne1r=mr1('colonne'), tArgent1r=mr1("l'argent"), tTrois1r=mr1('trois');
  const mq2=(w,n=1)=>mot('05-question',w,n), tToutQ2=mq2('tout'), tFillesQ2b=mq2('filles');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tAdd2=mr2("J'additionne"), tFilles2r=mr2('filles'), tQuatre2r=mr2('quatre'), tPlus2r=mr2('plus'), tSix2r=mr2('six'), tDix2r=mr2('dix');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSuisA=mA('suis'), tDescendsA=mA('descends'), tReponseA=mA('réponse'), tCroisentA=mA('croisent'), tTouteA=mA('toute'), tAddA=mA("j'additionne");
  const finTitre=tChloe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  const V=[[4,6],[5,3]];
  /* le tableau des explications (01 à 03) et celui des questions (x < 512) */
  const TE={x:170,y:70,lc:[270,230,230],lh:[120,124,124]}, TQ={x:14,y:160,lc:[215,138,138],lh:[130,140,140],t:.95,kn:1.05,tn:42,th:36};   /* HD 09/12 : libellés des questions agrandis (39 → 49 px) */
  function tableauMed(c,G,{lL={},lC={},lK={},dimL=0}={}){ const t=G.t??G.lc[1]/230;
    return tableau8(c,{...G,entete:'deux',lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y,w,h)=>{
      if(ri===0&&k===0) return;
      if(ri===0){ medailleSda8PE(c,x,y-2*t,24*t,k===1?'or':'argent'); encreSda8P(c,k===1?'or':'argent',x,y+h/2-(G.th?26:22*t),G.th??46*t,'#1864ab'); return; }
      if(k===0){ encreSda8P(c,ri===1?'filles':'garçons',x,y,G.tn??52*t,'#1864ab'); return; }
      encreSda8P(c,String(V[ri-1][k-1]),x,y,72*t*(G.kn||1)); }}); }
  function tableau8(c,o){ return tableauSda8PE(c,o); }
  /* les deux doigts : l'un suit la ligne ri (u1), l'autre descend la colonne k (u2) ; ils s'arrêtent au bord de la case */
  function deuxDoigts(c,R,G,ri,k,u1,u2,s=1,al=1){ if(al<=0) return; c.save(); c.globalAlpha=al; if(u1>0){ const x0=R.X(1)-20, x1=R.X(k)+12; doigtSda8PE(c,x0+(x1-x0)*douxE(Math.min(1,u1)),R.cy(ri),0,s); }
    if(u2>0){ const y0=G.y+24, y1=R.Y(ri)+12; doigtSda8PE(c,R.cx(k),y0+(y1-y0)*douxE(Math.min(1,u2)),Math.PI/2,s); } c.restore(); }
  /* une addition écrite au mot : parts = [[texte, instant], …] */
  function addition(c,T,parts,x,y,t,coul=CRAIE.blanc){ let txt=''; for(const [p,ti] of parts) if(T>=ti) txt+=p; if(!txt) return;
    etiquetteME(c,txt,x,y,t,{coul}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc)=>{ if(T>=t) ecrire(c,txt,x,y,52*zoom(T,t,.4),coul,'left'); };
      L(tSuisA,'je suis la ligne,',180,220); L(tDescendsA,'puis je descends la colonne',180,305,CRAIE.jaune);
      L(tReponseA,'la réponse est là',180,405); L(tCroisentA-.3,'où elles se croisent',180,480,CRAIE.jaune);
      L(tTouteA,`toute une ligne${NBSP}:`,180,580); L(tAddA,`j'additionne`,630,580,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : les filles en tout ; réponse : la ligne des filles, 4 + 6 = 10 */
      piscineSda8PE(c); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-170,-40,1396,800); const enR=T>=r2;
      const lK={}; if(enR){ if(T>=tQuatre2r) lK['1,1']=1; if(T>=tSix2r) lK['1,2']=1; }
      tableauMed(c,TQ,{lL:enR&&T>=tFilles2r?{1:.6}:{},lK});
      if(!enR){ if(T>=tToutQ2) etiquetteME(c,'en tout',270,100,54,{z:zoom(T,tToutQ2,.45),coul:BLEU}); if(T>=tFillesQ2b) rondNombreE(c,'?',420,100,44,{z:zoom(T,tFillesQ2b,.5),coul:ORANGE}); }
      else { if(T>=tAdd2) etiquetteME(c,`j'additionne`,270,100,50,{z:zoom(T,tAdd2,.45),coul:BLEU});
        addition(c,T,[['4',tQuatre2r],[' + ',tPlus2r],['6',tSix2r],[' = 10',tDix2r]],280,612,58,'#212529'); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : l'argent des garçons ; réponse : les deux doigts se croisent sur 3 */
      piscineSda8PE(c); c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(-170,-40,1396,800); const enR=T>=r1;
      const lL={}, lC={}, lK={};
      if(enR){ if(T>=tGarcons1r) lL[2]=.5; if(T>=tArgent1r) lC[2]=.5; if(T>=tTrois1r) lK['2,2']=1; }
      const R=tableauMed(c,TQ,{lL,lC,lK});
      if(!enR&&T>=tGarconsQ1) rondNombreE(c,'?',270,100,46,{z:zoom(T,tGarconsQ1,.5),coul:ORANGE});
      if(enR){ deuxDoigts(c,R,TQ,2,2,entreE(T,tLigne1r,tGarcons1r+.4),entreE(T,tColonne1r,tArgent1r+.4),.75,1-entreE(T,tTrois1r+.3,tTrois1r+.8));
        if(T>=tTrois1r) etiquetteME(c,'3 médailles',280,612,54,{z:zoom(T,tTrois1r,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    if(T>=de){ /* 01 à 03 : le tableau en grand */
      piscineSda8PE(c); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(-170,-40,1396,800);
      if(T<cr){ const lL={}, lC={};
        if(T>=tLignes1&&T<tColonnes1){ lL[1]=T>=tFilles1?1:.5; lL[2]=T>=tGarcons1?1:.5; }
        if(T>=tColonnes1){ lC[1]=T>=tOr1?1:.5; lC[2]=T>=tArgent1?1:.5; }
        tableauMed(c,TE,{lL,lC});
        if(T>=tLignes1) etiquetteME(c,'des lignes',300,560,52,{z:zoom(T,tLignes1,.45),coul:BLEU,lueur:T<tColonnes1?1:0});
        if(T>=tColonnes1) etiquetteME(c,'des colonnes',760,560,52,{z:zoom(T,tColonnes1,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      if(T<lg){ const lL={}, lC={}, lK={}; if(T>=tFilles2) lL[1]=.5; if(T>=tOr2) lC[1]=.5; if(T>=tQuatre2-.1) lK['1,1']=1;
        const R=tableauMed(c,TE,{lL,lC,lK});
        deuxDoigts(c,R,TE,1,1,entreE(T,tSuis2,tFilles2+.4),entreE(T,tDescends2,tOr2+.4),1,1-entreE(T,tQuatre2+.3,tQuatre2+.8));
        if(T<tSuis2){ if(T>=tOrQ2) medailleSda8PE(c,880,190,40,'or',{lueur:1}); if(T>=tFillesQ2) rondNombreE(c,'?',960,300,44,{z:zoom(T,tFillesQ2,.5),coul:ORANGE}); }
        if(T>=tSuis2) etiquetteME(c,'je suis la ligne',270,530,44,{z:zoom(T,tSuis2,.45),coul:BLEU});
        if(T>=tDescends2) etiquetteME(c,'je descends la colonne',730,530,44,{z:zoom(T,tDescends2,.45),coul:ROSE});
        if(T>=tCroisent2) etiquetteME(c,`elles se croisent${NBSP}: 4`,500,620,48,{z:zoom(T,tQuatre2-.1,.45),coul:VERT,lueur:1});
        tab.maj(); return; }
      const lK={}; if(T>=tCinq3) lK['2,1']=1; if(T>=tTrois3) lK['2,2']=1;
      tableauMed(c,TE,{lL:T>=tGarcons3?{2:.6}:{},lK});
      if(T>=tAdd3) etiquetteME(c,`j'additionne la ligne`,500,520,46,{z:zoom(T,tAdd3,.45),coul:BLEU});
      addition(c,T,[['5',tCinq3],[' + ',tPlus3],['3',tTrois3],[' = 8',tHuit3]],500,612,62,'#212529');
      tab.maj(); return; }

    /* l'accroche : la piscine ; Chloé lève une médaille ; la table des médailles ; puis le tableau */
    piscineSda8PE(c);
    c.fillStyle='#8a5a2b'; c.fillRect(30,400,380,24); c.fillRect(50,424,16,180); c.fillRect(374,424,16,180);
    const lm=T>=tMedailles0&&T<tTableau0?1:0;
    [[80,'or'],[150,'or'],[220,'argent'],[290,'argent'],[360,'or']].forEach(([x,m],i)=>medailleSda8PE(c,x,385,24,m,{lueur:lm}));
    chloeSda8PE(c,860,640,1,{T,leve:entreE(T,tCourse0-.3,tCourse0+.4)});
    if(T>=tChloe0) etiquetteME(c,'Chloé',560,110,56,{z:zoom(T,tChloe0,.45),coul:BLEU});
    if(T>=tNageuse0) etiquetteME(c,'maître-nageuse',560,200,40,{z:zoom(T,tNageuse0,.45),coul:ROUGE});
    if(T>=tMedailles0) etiquetteME(c,'les médailles',220,290,46,{z:zoom(T,tMedailles0,.45),coul:ORANGE});
    if(T>=tTableau0){ c.fillStyle=`rgba(255,255,255,${.5*Math.min(1,entreE(T,tTableau0,tTableau0+.3))})`; c.fillRect(-170,-40,1396,800);
      const z=zoom(T,tTableau0,.45); c.save(); c.translate(535,265); c.scale(Math.min(1,z),Math.min(1,z)); c.translate(-535,-265); tableauMed(c,TE); c.restore(); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa(`Combien de médailles`),qa(`d'argent`),qa(`pour les garçons${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Combien de médailles'),qb('en tout'),qb(`pour les filles${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse B${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6',tqa('A'),tqa('six')],['3',tqa('B'),tqa('trois')],['5',tqa('C'),tqa('cinq')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('La ligne des garçons,'),ra(`la colonne de l'argent${NBSP}:`),ra('elles se croisent'),ra('sur trois.')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['10',tqb('A'),tqb('dix')],['4',tqb('B'),tqb('quatre')],['6',tqb('C'),tqb('six')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],
      reponse:[rb(`J'additionne`),rb(`la ligne des filles${NBSP}:`),rb('quatre plus six,'),rb('dix médailles.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tQuatre2+.6,`Le tableau à<br>double entrée`);
  return { clips,FIN,titre:'Les médailles de la maître-nageuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,de,cr,lg,q1,r1,q2,r2,ap,f],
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
