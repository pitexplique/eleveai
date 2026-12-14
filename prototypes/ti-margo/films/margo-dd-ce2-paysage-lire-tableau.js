/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 53 : « Les champignons de la champignonniste » (micro ce2_donnees_lire_tableau), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-lire-tableau-paysage.json.
   Clara, champignonniste, note sa cueillette : lundi 12, mardi 9, mercredi 15, jeudi 11 (kilos). Le doigt (flèche orange) sur le jour, je glisse sur la ligne.
   Q1 : jeudi ? A 15, B 9, C 11 → C (15 = mercredi, 9 = mardi : mauvaise ligne). Q2 : le moins ? A mardi, B mercredi, C lundi → A.
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd53P.
   ============================================================ */

/* Un tableau (blanc, opaque) : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL / lueurC / lueurK éclairent une ligne, une colonne, une case */
function tableauDd53PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.8*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd53P(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Un texte réduit s'il dépasse maxW */
function ecrireDd53P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* La flèche orange (pointe en x, y, vers la droite) */
function flecheDd53PE(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(-50,-36); c.lineTo(-50,-16); c.lineTo(-108,-16); c.lineTo(-108,16); c.lineTo(-50,16); c.lineTo(-50,36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un champignon de Paris (pied en x, y ; r = rayon du chapeau) */
function champiDd53PE(c,x,y,r){ c.fillStyle='#f1e7d8'; c.beginPath(); c.roundRect(x-r*.32,y-r*.75,r*.64,r*.8,r*.15); c.fill();
  c.fillStyle='#fffaf0'; c.strokeStyle='#c9b79c'; c.lineWidth=Math.max(2,r*.08); c.beginPath(); c.ellipse(x,y-r*.7,r,r*.72,0,Math.PI,2*Math.PI); c.closePath(); c.fill(); c.stroke(); }
/* Un long bac de culture rempli de terreau et de champignons */
function bacDd53PE(c,x,y,w,n,r=26){ c.fillStyle='#4a3424'; c.fillRect(x,y-18,w,22); for(let i=0;i<n;i++) champiDd53PE(c,x+w*(i+.5)/n+(i%2?6:-6),y-8+(i%3)*4,r*(i%3===1?.8:1));
  c.fillStyle='#8a5a2b'; c.fillRect(x-6,y,w+12,40); c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.strokeRect(x-6,y,w+12,40); c.beginPath(); c.moveTo(x-6,y+20); c.lineTo(x+w+6,y+20); c.stroke(); }
/* Une cagette pleine de champignons */
function cagetteDd53PE(c,x,y,w){ const h=w*.42; for(let i=0;i<5;i++) champiDd53PE(c,x-w*.36+i*w*.18,y-h+8+(i%2)*6,w*.13);
  c.fillStyle='#d9a066'; c.fillRect(x-w/2,y-h,w,h); c.strokeStyle='#9c6630'; c.lineWidth=4; c.strokeRect(x-w/2,y-h,w,h);
  for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2,y-h+k*h/3); c.lineTo(x+w/2,y-h+k*h/3); c.stroke(); } }
/* La cave : murs de pierre */
function caveDd53PE(c){ c.fillStyle='#4b4540'; c.fillRect(-100,0,1220,720);
  for(let r=0;r<12;r++) for(let i=0;i<10;i++){ const x=-100+i*130+(r%2)*65, y=r*60; c.fillStyle=(r*7+i*3)%4?'#5d5650':'#686058'; c.beginPath(); c.roundRect(x+4,y+4,122,52,14); c.fill(); }
  c.fillStyle='#2e2a26'; c.fillRect(-100,640,1220,80); }
/* CLARA, la champignonniste : veste verte, tablier, bottes jaunes, lampe frontale */
function claraDd53PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-46,-120,40,120,8); c.roundRect(6,-120,40,120,8); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-240,34,124,8); c.roundRect(6,-240,34,124,8); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-58,-440,116,230,26); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-44,-380,88,190,12); c.fill();
  c.strokeStyle='#2f9e44'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-415); c.lineTo(-84,-310); c.moveTo(46,-415); c.lineTo(80,-320); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-304,16,0,7); c.arc(84,-314,16,0,7); c.fill();
  champiDd53PE(c,98,-306,24);
  c.fillStyle=PEAU; c.fillRect(-12,-472,24,36); c.beginPath(); c.arc(0,-504,42,0,7); c.fill();
  c.fillStyle='#6b3e1f'; c.beginPath(); c.arc(0,-516,44,Math.PI*.95,Math.PI*2.05); c.fill(); c.beginPath(); c.ellipse(-40,-470,16,40,.3,0,7); c.fill();
  c.fillStyle='#212529'; c.fillRect(-44,-534,88,12); c.fillStyle='#fff3bf'; c.beginPath(); c.roundRect(-14,-542,28,26,6); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke();
  c.fillStyle='rgba(255,243,191,.25)'; c.beginPath(); c.moveTo(14,-536); c.lineTo(220,-620); c.lineTo(220,-440); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-500,5,0,7); c.arc(14,-500,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-486,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['lire-tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.295,'01-tableau':10.11,'02-doigt':6.825,'03-plus':5.855,'04-question':12.74,'04b-reponse':14.575,
    '05-question':13.385,'05b-reponse':10.885,'06-appris':7.17,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-doigt':1.2,'03-plus':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tb,dg,pl,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:56px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tClara0=m0('Clara'), tChampi0=m0('champignonniste'), tCave0=m0('cave'), tCueillette0=m0('cueillette'), tTableau0=m0('tableau');
  const m1=(w,k=1)=>mot('01-tableau',w,k), tTableau1=m1('tableau'), tTitre1=m1('titre'), tKilos1=m1('kilos'), tJours1=m1('jours'), tKilos1b=m1('kilos',2);
  const m2=(w,k=1)=>mot('02-doigt',w,k), tDoigt2=m2('doigt'), tJour2=m2('jour'), tGlisse2=m2('glisse'), tMardi2=m2('mardi'), tNeuf2=m2('neuf'), tKilos2=m2('kilos');
  const m3=(w,k=1)=>mot('03-plus',w,k), tPlus3=m3('plus'), tQuinze3=m3('quinze'), tMercredi3=m3('mercredi');
  const mq1=(w,k=1)=>mot('04-question',w,k), tJeudiQ=mq1('jeudi');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tDoigtR=mr1('doigt'), tJeudiR=mr1('jeudi'), tGlisseR=mr1('glisse'), tOnzeR=mr1('onze'), tKilosR=mr1('kilos'),
    tQuinzeR=mr1('Quinze'), tMercrediR=mr1('mercredi'), tNeufR=mr1('neuf'), tMardiR=mr1('mardi'), tMauvaiseR=mr1('mauvaise');
  const mq2=(w,k=1)=>mot('05-question',w,k), tMoinsQ=mq2('moins');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tDouze2=mr2('Douze'), tNeuf2r=mr2('neuf'), tQuinze2=mr2('quinze'), tOnze2=mr2('onze'), tLe2=mr2('le'), tPlus2=mr2('plus'), tPetit2=mr2('petit'),
    tNeuf2b=mr2('neuf',2), tMardi2r=mr2('mardi'), tMercredi2=mr2('Mercredi'), tGrand2=mr2('grand');
  const mA=(w,k=1)=>mot('06-appris',w,k), tTitreA=mA('titre'), tDoigtA=mA('doigt'), tLigneA=mA('ligne'), tGlisseA=mA('glisse'), tCaseA=mA('case');
  const finTitre=tClara0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787';
  const JOURS=[['lundi',12],['mardi',9],['mercredi',15],['jeudi',11]];
  const TITRE='Ma cueillette (en kilos)';
  /* le tableau de la leçon, celui des questions (x < 512) */
  const TL={x:170,y:124,lc:[400,260],lh:[90,96,96,96,96]}, TQ={x:-70,y:92,lc:[282,150],lh:[74,80,80,80,80]};
  function cueillette(c,G,{lL={},lC={},lK={},gros={},barre={},z=1,lueurTitre=0,lueurKilos=0}={}){ const k0=G.lh[1]/98;
    const R=tableauDd53PE(c,{...G,z,lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y)=>{
      if(ri===0){ encreDd53P(c,k?'kilos':'jour',x,y,62*k0,'#1864ab'); return; }
      const [jour,n]=JOURS[ri-1];
      if(k===0) encreDd53P(c,jour,x,y,58*k0);
      else { encreDd53P(c,String(n),x,y,78*k0*(gros[ri]||1),gros[ri]>1?ROUGE:'#212529');
        if(barre[ri]>0){ c.strokeStyle=ROUGE; c.lineWidth=7; c.beginPath(); c.moveTo(x-44*k0,y+20*k0); c.lineTo(x-44*k0+88*k0*Math.min(1,barre[ri]),y-20*k0); c.stroke(); } } }});
    if(z>0){ const cxT=G.x+R.W/2, yT=G.y-48*k0, tt=Math.round(54*k0);
      if(lueurTitre>0||lueurKilos>0){ c.font=`800 ${tt}px "Segoe UI"`; const w=c.measureText(TITRE).width, wk=c.measureText('(en kilos)').width;
        if(lueurTitre>0) lueurE(c,cxT,yT,w/2+18,tt*.75,lueurTitre*2);
        if(lueurKilos>0) lueurE(c,cxT+w/2-wk/2,yT,wk/2+14,tt*.7,lueurKilos*2.5); }
      c.save(); c.globalAlpha=Math.min(1,z); ecrireDd53P(c,TITRE,cxT,yT,tt,J,R.W+60); c.restore(); }
    return R; }
  /* la flèche glisse sur la ligne ri : de la case du jour (u = 0) à celle des kilos (u = 1), sous les mots */
  function fleche(c,R,ri,u,s){ return; /* HD 13/12 : flèche retirée, le surlignage de la ligne suffit */ const x0=R.cx(0)+30*s/.5, x1=R.X(1)-18, d=douxE(Math.min(1,u)); flecheDd53PE(c,x0+(x1-x0)*d,R.cy(ri)+30*s/.45*(1-d),s); } /* HD : la pointe s'arrête HORS de la case, au milieu de la ligne */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tTitreA) ecrireDd53P(c,'① je lis le titre',500,250,74,J,900);
      if(T>=tDoigtA) ecrireDd53P(c,'② le doigt sur la ligne',500,400,74,B,900);
      if(T>=tGlisseA) ecrireDd53P(c,'③ je glisse jusqu\'à la case',500,550,74,OK,960);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=tb){ /* 01 à 03 : le tableau, le doigt, le plus grand */
      const lC={}, lK={}, lL={}, gros={};
      if(T<dg){ if(T>=tJours1&&T<tKilos1b) lC[0]=Math.min(1,entreE(T,tJours1-.3,tJours1)); if(T>=tKilos1b) lC[1]=Math.min(1,entreE(T,tKilos1b-.2,tKilos1b+.1)); }
      else if(T<pl){ if(T>=tMardi2) lL[2]=Math.min(1,entreE(T,tMardi2-.2,tMardi2+.2)); if(T>=tNeuf2){ lK['2,1']=1; gros[2]=1+.25*douxE(entreE(T,tNeuf2,tNeuf2+.4)); } }
      else { if(T>=tQuinze3){ lK['3,1']=1; gros[3]=1+.3*douxE(entreE(T,tQuinze3,tQuinze3+.4)); } if(T>=tMercredi3) lL[3]=Math.min(1,entreE(T,tMercredi3-.2,tMercredi3+.2)); }
      const lT=T<dg&&T>=tTitre1&&T<tKilos1+1.2?1:0, lKi=T<dg&&T>=tKilos1&&T<tKilos1+1.2?1:0;
      const R=cueillette(c,TL,{lC,lK,lL,gros,z:zoom(T,tTableau1,.45),lueurTitre:lT,lueurKilos:lKi});
      if(T>=dg&&T<pl&&T>=tDoigt2) fleche(c,R,2,entreE(T,tGlisse2,tNeuf2),.55);
      if(T>=dg&&T<pl&&T>=tNeuf2) etiquetteME(c,`mardi → 9 kilos`,500,662,56,{z:zoom(T,tNeuf2,.45),coul:BLEU});
      if(T>=pl&&T>=tPlus3) etiquetteME(c,'le plus grand nombre',500,662,56,{z:zoom(T,tPlus3,.45),coul:ROUGE});
      tab.maj(); return; }
    /* l'accroche : la cave, les bacs, Clara */
    caveDd53PE(c);
    bacDd53PE(c,-40,300,560,9,30); bacDd53PE(c,-40,520,560,9,30); cagetteDd53PE(c,600,640,190); cagetteDd53PE(c,600,520,190);
    claraDd53PE(c,860,700,.95);
    if(T>=tClara0) etiquetteME(c,'Clara',860,86,62,{z:zoom(T,tClara0,.45),coul:BLEU});
    if(T>=tChampi0) etiquetteME(c,'champignonniste',300,86,56,{z:zoom(T,tChampi0,.45),coul:ORANGE});
    if(T>=tCueillette0){ c.fillStyle=`rgba(33,37,41,${.55*Math.min(1,entreE(T,tCueillette0,tCueillette0+.3))})`; c.fillRect(-100,0,1220,720);
      etiquetteME(c,'sa cueillette',400,300,64,{z:zoom(T,tCueillette0,.45),coul:VERT}); }
    if(T>=tTableau0) etiquetteME(c,'dans un tableau',400,440,64,{z:zoom(T,tTableau0,.45),coul:BLEU});
    tab.maj();
  }
  /* Q1 : jeudi ? → 11 ; 15 = la ligne de mercredi, 9 = la ligne de mardi */
  function question1(c,T){ const enR=T>=r1, lL={}, lK={}, gros={}, barre={};
    if(!enR){ if(T>=tJeudiQ) lK['4,0']=.6; }
    else { if(T>=tJeudiR) lL[4]=Math.min(1,entreE(T,tJeudiR-.2,tJeudiR+.2)); if(T>=tOnzeR){ lK['4,1']=1; gros[4]=1+.2*douxE(entreE(T,tOnzeR,tOnzeR+.4)); }
      if(T>=tQuinzeR) barre[3]=entreE(T,tQuinzeR,tQuinzeR+.4); if(T>=tNeufR) barre[2]=entreE(T,tNeufR,tNeufR+.4); }
    const R=cueillette(c,TQ,{lL,lK,gros,barre});
    cagetteDd53PE(c,448,330,110); champiDd53PE(c,448,246,38); /* HD : ≥ 30 px du tableau */
    if(!enR&&T>=tJeudiQ) rondNombreE(c,'?',420,R.cy(4),40,{z:zoom(T,tJeudiQ,.5),coul:ORANGE});
    if(!enR) return;
    if(T>=tDoigtR) fleche(c,R,4,entreE(T,tGlisseR,tOnzeR),.45);
    if(T>=tOnzeR) etiquetteME(c,'jeudi → 11 kilos',220,552,50,{z:zoom(T,tOnzeR,.45),coul:BLEU});
    if(T>=tQuinzeR) ecrireDd53P(c,`✗ 15${NBSP}: ligne de mercredi`,220,622,44,RG,560);
    if(T>=tNeufR) ecrireDd53P(c,`✗ 9${NBSP}: ligne de mardi`,220,680,44,RG,560);
  }
  /* Q2 : le moins ? 12, 9, 15, 11 → 9, mardi */
  function question2(c,T){ const enR=T>=r2, lL={}, lK={}, gros={};
    if(enR){ [[tDouze2,1],[tNeuf2r,2],[tQuinze2,3],[tOnze2,4]].forEach(([t,ri])=>{ if(T>=t&&T<tPetit2) lK[ri+',1']=Math.min(1,entreE(T,t,t+.25)); });
      if(T>=tNeuf2b){ lK['2,1']=1; gros[2]=1+.25*douxE(entreE(T,tNeuf2b,tNeuf2b+.4)); } if(T>=tMardi2r) lL[2]=Math.min(1,entreE(T,tMardi2r-.2,tMardi2r+.2)); }
    const R=cueillette(c,TQ,{lL,lK,gros,lC:!enR&&T>=tMoinsQ?{1:.6}:{}});
    cagetteDd53PE(c,448,330,110); champiDd53PE(c,448,246,38); /* HD : ≥ 30 px du tableau */
    if(!enR&&T>=tMoinsQ) etiquetteME(c,`le moins${NBSP}?`,190,575,56,{z:zoom(T,tMoinsQ,.45),coul:ROSE,lueur:1});
    if(!enR) return;
    if(T>=tPlus2) etiquetteME(c,T>=tNeuf2b?`le plus petit${NBSP}: 9`:'le plus petit',200,560,52,{z:zoom(T,tPlus2,.45),coul:BLEU});
    if(T>=tMercredi2) ecrireDd53P(c,`mercredi${NBSP}: le plus grand`,200,640,46,RG,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Combien de kilos'),qa('Clara a-t-elle'),qa(`cueillis jeudi${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Quel jour Clara a-t-elle'),qb('cueilli le moins'),qb(`de champignons${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['15',tqa('A'),tqa('quinze')],['9',tqa('B'),tqa('neuf')],['11',tqa('C'),tqa('onze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('jeudi → 11 kilos',[tJeudiR,tJeudiR,tOnzeR,tKilosR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['mardi',tqb('A'),tqb('mardi')],['mercredi',tqb('B'),tqb('mercredi')],['lundi',tqb('C'),tqb('lundi')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE(`9 kilos${NBSP}: mardi`,[tNeuf2b,tNeuf2b,tMardi2r])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tNeuf2+.8,`Lire<br>un tableau`);
  return { clips,FIN,titre:'Les champignons de la champignonniste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tb,dg,pl,q1,r1,q2,r2,ap,f],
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
