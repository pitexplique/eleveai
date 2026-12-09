/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 08 : « Les escargots du jardin » (micro ce1_donnees_double_entree), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-double-entree-short.json.
   Après la pluie, mon tableau : lignes matin, soir ; colonnes escargots, limaces ; matin 8 et 2, soir 5 et 7.
   Combien de limaces le soir ? A 5, B 2, C 7 → C. Réponse : un doigt suit la ligne du soir, l'autre descend la colonne des limaces, ils se croisent sur 7.
   Commentaire : combien d'escargots en tout, matin et soir ? Dessins propres à l'épisode (suffixe Sda8). Ceinture blanche.
   ============================================================ */

/* Un tableau (recopié de tableauFgE, fin du CP) : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL / lueurC / lueurK éclairent une ligne, une colonne, une case */
function tableauSda8E(c,o){ const {x,y,lc,lh,cell=()=>{},entete='ligne',lueurL={},lueurC={},lueurK={},z=1}=o;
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
function encreSda8(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une main qui montre du doigt (recopiée de doigtFgE) : le bout de l'index en (x, y) ; a = la direction (0 = vers la droite) */
function doigtSda8E(c,x,y,a=0,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(-60,10,58,30,0,0,7); c.fill();
  c.fillStyle='#2f9e44'; c.strokeStyle='#1b5e20'; c.lineWidth=3; c.beginPath(); c.roundRect(-150,-26,50,52,8); c.fill(); c.stroke();
  c.fillStyle='#e0ac69'; c.strokeStyle='#9c6630'; c.lineWidth=3.5;
  c.beginPath(); c.roundRect(-104,-28,62,56,22); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-52,-26,52,20,10); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-72,4,26,22,9); c.fill(); c.stroke();
  c.strokeStyle='rgba(156,102,48,.6)'; c.lineWidth=2.5; for(const v of [-6,8]){ c.beginPath(); c.moveTo(-90,v); c.lineTo(-52,v); c.stroke(); }
  c.restore(); }
/* Un escargot (centre de la coquille x, y ; s = l'échelle, 1 ≈ 90 px de long) */
function escargotSda8E(c,x,y,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,y); c.scale(dir*s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(4,4,64,44,0,0,7); c.fill(); }
  c.fillStyle='#d8c3a5'; c.strokeStyle='#8d6e4f'; c.lineWidth=3; c.beginPath(); c.moveTo(-44,24); c.quadraticCurveTo(0,32,40,22); c.quadraticCurveTo(58,18,56,-4); c.quadraticCurveTo(50,-10,44,4); c.lineTo(-44,18); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#8d6e4f'; c.lineWidth=3; c.beginPath(); c.moveTo(50,-4); c.lineTo(58,-26); c.moveTo(46,-2); c.lineTo(46,-24); c.stroke(); c.fillStyle='#5c3d1e'; c.beginPath(); c.arc(58,-27,4,0,7); c.arc(46,-25,4,0,7); c.fill();
  c.fillStyle='#c47a2c'; c.strokeStyle='#7a4a12'; c.lineWidth=4; c.beginPath(); c.arc(0,0,28,0,7); c.fill(); c.stroke();
  c.beginPath(); for(let a=0;a<12;a+=.2){ const r=26-a*2; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.stroke(); c.restore(); }
/* Une limace (orange brun, sans coquille) */
function limaceSda8E(c,x,y,s=1,{dir=1,lueur=0}={}){ c.save(); c.translate(x,y); c.scale(dir*s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,4,64,34,0,0,7); c.fill(); }
  c.fillStyle='#e8590c'; c.strokeStyle='#a34a00'; c.lineWidth=3; c.beginPath(); c.moveTo(-52,20); c.quadraticCurveTo(-10,-14,36,-6); c.quadraticCurveTo(58,0,54,18); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(10,4,22,8,-.1,0,7); c.fill();
  c.strokeStyle='#a34a00'; c.beginPath(); c.moveTo(46,-4); c.lineTo(54,-26); c.moveTo(40,-4); c.lineTo(40,-24); c.stroke(); c.fillStyle='#5c1e00'; c.beginPath(); c.arc(54,-27,4,0,7); c.arc(40,-25,4,0,7); c.fill(); c.restore(); }
/* Le soleil du matin et la lune du soir (petits dessins des lignes) */
function soleilSda8E(c,x,y,r){ c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#fcc419'; c.lineWidth=4; c.lineCap='round';
  for(let k=0;k<8;k++){ const a=k*Math.PI/4; c.beginPath(); c.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3); c.lineTo(x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7); c.stroke(); } }
function luneSda8E(c,x,y,r){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#fffdf3'; c.beginPath(); c.arc(x+r*.5,y-r*.3,r*.85,0,7); c.fill(); }
/* Le jardin après la pluie : herbe, flaques, gouttes sur les feuilles */
function jardinSda8E(c){ c.fillStyle='#ced4da'; c.fillRect(0,0,1056,720); c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(300,90,200,60,0,0,7); c.ellipse(780,120,240,70,0,0,7); c.fill();
  c.fillStyle='#51cf66'; c.fillRect(0,280,1056,440); c.fillStyle='#40c057'; for(let k=0;k<30;k++){ c.beginPath(); c.ellipse(20+k*36,300+(k%5)*80,22,8,0,0,7); c.fill(); }
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(260,560,140,34,0,0,7); c.ellipse(820,470,110,28,0,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(230,552,50,8,0,0,7); c.ellipse(800,464,40,7,0,0,7); c.fill();
  c.fillStyle='#2f9e44'; for(const [x,y] of [[120,330],[560,320],[960,340]]){ c.beginPath(); c.ellipse(x,y,70,30,-.3,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x+20,y-8,6,0,7); c.fill(); c.fillStyle='#2f9e44'; } }

FILMS['double-entree']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.68,'01-question':11.91,'01b-reponse':6.01,'02-commentaire':7.87,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tPluie0=m0('pluie'), tEscargots0=m0('escargots'), tLimaces0=m0('limaces'), tMatin0=m0('matin'), tSoir0=m0('soir');
  const mq=(w,n=1)=>mot('01-question',w,n), tLimacesQ=mq('limaces'), tSoirQ=mq('soir');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tLigneR=mr('ligne'), tSoirR=mr('soir'), tColonneR=mr('colonne'), tLimacesR=mr('limaces'), tSeptR=mr('sept');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tEscargotsC=mc("d'escargots"), tToutC=mc('tout'), tSoirC=mc('soir'), tDis=mc('Dis-le');
  const finTitre=tPluie0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le tableau à double entrée : 3 colonnes (vide, escargots, limaces), 3 lignes (titres, matin, soir) */
  const TB={x:118,y:70,lc:[270,280,280],lh:[150,160,160]}, V=[[8,2],[5,7]];
  function grand(c,{z=1,lL={},lC={},lK={}}={}){ return tableauSda8E(c,{...TB,entete:'deux',z,lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y)=>{
    if(ri===0&&k===0) return;
    if(ri===0){ if(k===1) escargotSda8E(c,x-6,y-32,.95); else limaceSda8E(c,x,y-30,.95); encreSda8(c,k===1?'escargots':'limaces',x,y+44,46,'#1864ab'); return; }
    if(k===0){ if(ri===1) soleilSda8E(c,x-100,y,22); else luneSda8E(c,x-100,y,24); encreSda8(c,ri===1?'matin':'soir',x+34,y,56,'#1864ab'); return; }
    encreSda8(c,String(V[ri-1][k-1]),x,y,86); }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien d'escargots en tout ? */
      jardinSda8E(c); c.fillStyle='rgba(33,37,41,.35)'; c.fillRect(0,0,1056,720);
      grand(c,{lC:T>=tEscargotsC?{1:1}:{}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,200,640,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tToutC) etiquetteME(c,'en tout',560,640,58,{z:zoom(T,tToutC,.45),coul:BLEU});
      if(T>=tSoirC) rondNombreE(c,'?',820,640,50,{z:zoom(T,tSoirC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : la ligne du soir, la colonne des limaces, ils se croisent sur 7 */
      const enR=T>=r; jardinSda8E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const lL={}, lC={}, lK={};
      if(enR){ if(T>=tSoirR) lL[2]=.6; if(T>=tLimacesR) lC[2]=.6; if(T>=tSeptR) lK['2,2']=1; }
      else { if(T>=tLimacesQ) lC[2]=.35; if(T>=tSoirQ) lL[2]=.35; }
      const R=grand(c,{lL,lC,lK});
      if(enR){ const u1=douxE(entreE(T,tLigneR,tSoirR+.4)), u2=douxE(entreE(T,tColonneR,tLimacesR+.4));
        /* les mains s'effacent une fois le 7 trouvé : le 5 et le 2 restent lisibles */
        c.save(); c.globalAlpha=1-entreE(T,tSeptR+.3,tSeptR+.8);
        if(T>=tLigneR) doigtSda8E(c,TB.x+40+(R.X(2)+16-TB.x-40)*u1,R.cy(2),0,1);
        if(T>=tColonneR) doigtSda8E(c,R.cx(2),TB.y+30+(R.Y(2)+12-TB.y-30)*u2,Math.PI/2,1);
        c.restore();
        if(T>=tSeptR) etiquetteME(c,`7 limaces le soir`,528,650,54,{z:zoom(T,tSeptR,.45),coul:VERT,lueur:1}); }
      else if(T>=tSoirQ) rondNombreE(c,'?',528,650,46,{z:zoom(T,tSoirQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : le jardin après la pluie, les escargots et les limaces ; puis le tableau, matin et soir */
    jardinSda8E(c);
    const le=T>=tEscargots0&&T<tLimaces0?1:0, ll=T>=tLimaces0&&T<tMatin0?1:0;
    if(T>=tEscargots0-.2){ const z=zoom(T,tEscargots0-.2,.4); [[150,450,1.5],[470,620,1.3],[700,380,1.2],[930,600,1.4]].forEach(([x,y,s],i)=>escargotSda8E(c,x,y,s*z,{dir:i%2?-1:1,lueur:le})); }
    if(T>=tLimaces0-.2){ const z=zoom(T,tLimaces0-.2,.4); [[360,380,1.4],[640,560,1.5],[930,380,1.2]].forEach(([x,y,s],i)=>limaceSda8E(c,x,y,s*z,{dir:i%2?1:-1,lueur:ll})); }
    if(T>=tEscargots0&&T<tMatin0) etiquetteME(c,'les escargots',300,220,52,{z:zoom(T,tEscargots0,.45),coul:'#8a5a2b'});
    if(T>=tLimaces0&&T<tMatin0) etiquetteME(c,'les limaces',780,220,52,{z:zoom(T,tLimaces0,.45),coul:'#e8590c'});
    if(T>=tMatin0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tMatin0,tMatin0+.3))})`; c.fillRect(0,0,1056,720);
      grand(c,{z:zoom(T,tMatin0,.45),lL:T>=tSoir0?{2:.5}:{1:.5}}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de limaces'),qd(`le soir${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  const rep=[rd('La ligne du soir,'),rd('la colonne des limaces'+NBSP+':'),rd('sept.')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#51cf66"/>`+
    `<rect x="24" y="40" width="282" height="220" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<rect x="24" y="40" width="282" height="70" fill="#d0ebff"/><rect x="24" y="40" width="94" height="220" fill="#d0ebff"/>`+
    `<line x1="118" y1="40" x2="118" y2="260" stroke="#343a40" stroke-width="4"/><line x1="212" y1="40" x2="212" y2="260" stroke="#343a40" stroke-width="4"/>`+
    `<line x1="24" y1="110" x2="306" y2="110" stroke="#343a40" stroke-width="4"/><line x1="24" y1="185" x2="306" y2="185" stroke="#343a40" stroke-width="4"/>`+
    `<rect x="214" y="187" width="90" height="71" fill="#ffa94d"/>`+
    `<text x="165" y="160" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">8</text><text x="259" y="160" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">2</text>`+
    `<text x="165" y="236" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">5</text><text x="259" y="236" font-family="Segoe UI" font-weight="900" font-size="54" fill="#c92a2a" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>le soir&nbsp;?',miniC);
  return { clips,FIN,titre:'Les escargots du jardin',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['5',tq('A'),tq('cinq')],['2',tq('B'),tq('deux')],['7',tq('C'),tq('sept')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSeptR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
