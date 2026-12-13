/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 54 : « Les médailles du club » (micro ce2_donnees_double_entree), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-double-entree-short.json.
   Les médailles de mon club de natation : filles or 3, argent 5, bronze 2 ; garçons or 4, argent 1, bronze 6.
   Combien de médailles d'argent pour les garçons ? A 1, B 5, C 4 → A. Ligne des garçons (flèche orange), colonne argent (flèche bleue) : 1.
   5 = l'argent des filles (✗). À toi : filles, bronze ? Dessins propres à l'épisode (suffixe Dd54). Ceinture blanche.
   ============================================================ */

/* Un tableau : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL / lueurC / lueurK éclairent une ligne, une colonne, une case */
function tableauDd54E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]); c.fillRect(x,y,lc[0],H);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,146,43,${.35*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(77,171,247,${.35*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,212,59,${.9*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=8; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd54(c,txt,x,y,t=46,coul='#212529',maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(txt).width; if(w>maxW){ t*=maxW/w; c.font=`800 ${t}px "Segoe UI"`; }
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une flèche (pointe en x, y) : a = 0 vers la droite, a = π/2 vers le bas */
function flecheDd54E(c,x,y,s=1,a=0,coul='#ff922b',bord='#d9480f'){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(-50,-36); c.lineTo(-50,-16); c.lineTo(-108,-16); c.lineTo(-108,16); c.lineTo(-50,16); c.lineTo(-50,36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une médaille (centre du disque x, y ; r = rayon) avec son ruban */
function medailleDd54E(c,x,y,r,met,{brille=0}={}){ const COUL={or:['#fcc419','#e67700'],argent:['#dee2e6','#868e96'],bronze:['#e8a36b','#a0522d']}[met];
  c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(x-r*.9,y-r*2.2); c.lineTo(x-r*.3,y-r*2.2); c.lineTo(x+r*.15,y-r*.6); c.lineTo(x-r*.35,y-r*.5); c.closePath(); c.fill();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x+r*.9,y-r*2.2); c.lineTo(x+r*.3,y-r*2.2); c.lineTo(x-r*.15,y-r*.6); c.lineTo(x+r*.35,y-r*.5); c.closePath(); c.fill();
  if(brille>0){ c.fillStyle=`rgba(255,243,191,${.5*brille})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  c.fillStyle=COUL[0]; c.strokeStyle=COUL[1]; c.lineWidth=Math.max(3,r*.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.beginPath(); c.arc(x,y,r*.66,0,7); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-r*.3,y-r*.35,r*.22,r*.12,-.6,0,7); c.fill(); }
function gymnaseDd54E(c){ c.fillStyle='#e7f5ff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#d0ebff'; for(let i=0;i<8;i++) c.fillRect(-200+i*190,-200,90,640);
  c.fillStyle='#d9a066'; c.fillRect(-200,440,1456,480); c.strokeStyle='#b97a3a'; c.lineWidth=3; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-200+i*110,440); c.lineTo(-260+i*130,920); c.stroke(); }
  c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.moveTo(-200,560); c.lineTo(1256,560); c.stroke(); }

FILMS['double-entree']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.925,'01-question':12.395,'01b-reponse':8.52,'02-commentaire':6.15,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tVoici0=m0('Voici'), tMedailles0=m0('médailles'), tNatation0=m0('natation'), tTableau0=m0('tableau');
  const mq=(w,k=1)=>mot('01-question',w,k), tArgentQ=mq("d'argent"), tGarconsQ=mq('garçons');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tLigneR=mr('Ligne'), tGarconsR=mr('garçons'), tColonneR=mr('colonne'), tArgentR=mr('argent'), tUneR=mr('une'), tMedailleR=mr('médaille'),
    tCinqR=mr('Cinq'), tFillesR=mr('filles');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tBronzeC=mc('bronze'), tFillesC=mc('filles'), tReponds=mc('Réponds');
  const finTitre=tVoici0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const MET=['or','argent','bronze'], LIG=[['filles',[3,5,2]],['garçons',[4,1,6]]];
  /* le grand tableau : 4 colonnes (—, or, argent, bronze), 3 lignes ; de x = 43 à 1013 */
  const TB={x:43,y:50,lc:[280,230,230,230],lh:[180,170,170]};
  function grand(c,{z=1,lK={},lL={},lC={},barre={}}={}){ return tableauDd54E(c,{...TB,z,lueurK:lK,lueurL:lL,lueurC:lC,cell:(c,ri,k,x,y,w)=>{
    if(ri===0){ if(k){ medailleDd54E(c,x,y-2,38,MET[k-1]); encreDd54(c,MET[k-1],x,y+62,46,'#1864ab'); } return; }
    const [nom,ns]=LIG[ri-1];
    if(k===0) encreDd54(c,nom,x,y,64,'#212529',w-24);
    else { encreDd54(c,String(ns[k-1]),x,y,96);
      if(barre[ri+','+k]>0){ const u=Math.min(1,barre[ri+','+k]); c.strokeStyle='#e03131'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-46,y+36); c.lineTo(x-46+92*u,y-36); c.stroke(); } } }}); }
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : filles, bronze ? */
      gymnaseDd54E(c); voile(c);
      grand(c,{lL:T>=tFillesC?{1:.8}:{},lC:T>=tBronzeC?{3:.8}:{}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,230,640,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tBronzeC) etiquetteME(c,`filles, bronze${NBSP}?`,680,640,56,{z:zoom(T,tBronzeC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; gymnaseDd54E(c); voile(c);
      const lK={}, lL={}, lC={}, barre={};
      if(enR){ if(T>=tLigneR) lL[2]=Math.min(1,entreE(T,tLigneR,tGarconsR+.2)); if(T>=tColonneR) lC[2]=Math.min(1,entreE(T,tColonneR,tArgentR+.2));
        if(T>=tUneR) lK['2,2']=1; if(T>=tCinqR) barre['1,2']=entreE(T,tCinqR,tCinqR+.4); }
      const R=grand(c,{lK,lL,lC,barre});
      if(enR&&T>=tLigneR){ const x0=R.cx(0)-40, x1=R.cx(2)+30; flecheDd54E(c,x0+(x1-x0)*douxE(entreE(T,tLigneR,tUneR)),R.cy(2)+56,.6); }
      if(enR&&T>=tColonneR){ const y0=R.cy(0)+20, y1=R.cy(2)-6; flecheDd54E(c,R.X(2)+40,y0+(y1-y0)*douxE(entreE(T,tColonneR,tUneR)),.6,Math.PI/2,'#4dabf7','#1864ab'); }
      if(!enR&&T>=tGarconsQ) etiquetteME(c,`garçons, argent${NBSP}?`,528,640,58,{z:zoom(T,tGarconsQ,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tUneR&&T<tCinqR) etiquetteME(c,'garçons, argent → 1',528,640,56,{z:zoom(T,tUneR,.45),coul:BLEU});
      if(enR&&T>=tCinqR) etiquetteME(c,`✗ 5${NBSP}: l'argent des filles`,528,640,52,{z:zoom(T,tCinqR,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    /* l'accroche : le gymnase, trois médailles qui brillent ; puis le tableau arrive */
    gymnaseDd54E(c);
    MET.forEach((m,i)=>{ const z=zoom(T,tMedailles0+i*.2,.45); if(z>0){ c.save(); c.translate(250+i*280,330); c.scale(Math.min(1.1,z),Math.min(1.1,z)); medailleDd54E(c,0,0,80,m,{brille:.6+.4*Math.sin(T*4+i)}); c.restore(); } });
    if(T>=tNatation0&&T<tTableau0) etiquetteME(c,'mon club de natation',528,620,56,{z:zoom(T,tNatation0,.45),coul:BLEU});
    if(T>=tTableau0){ voile(c,.35*Math.min(1,entreE(T,tTableau0,tTableau0+.3))); grand(c,{z:zoom(T,tTableau0,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("Combien de médailles d'argent"),qd(`pour les garçons${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('une médaille',[tUneR,tMedailleR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#e7f5ff"/>`+
    `<circle cx="80" cy="150" r="52" fill="#fcc419" stroke="#e67700" stroke-width="8"/><circle cx="165" cy="150" r="52" fill="#dee2e6" stroke="#868e96" stroke-width="8"/><circle cx="250" cy="150" r="52" fill="#e8a36b" stroke="#a0522d" stroke-width="8"/>`+
    `<text x="165" y="168" font-family="Segoe UI" font-weight="800" font-size="56" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Garçons, argent${NBSP}:<br>combien${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les médailles du club',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['1',tq('A'),tq('une')],['5',tq('B'),tq('cinq')],['4',tq('C'),tq('quatre')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tUneR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
