/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 53 : « Les traces dans la neige » (micro ce2_donnees_lire_tableau), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-lire-tableau-short.json.
   Je compte les traces d'animaux dans la neige : renard 3, lièvre 7, chevreuil 5. Combien de traces de lièvre ? A 3, B 7, C 5 → B.
   Réponse : la flèche orange se pose sur le lièvre et glisse sur la ligne jusqu'à 7. À toi : quel animal a laissé le moins de traces ?
   Dessins propres à l'épisode (suffixe Dd53) : tableau, flèche, renard, lièvre, chevreuil, sapins, traces. Ceinture blanche.
   ============================================================ */

/* Un tableau : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL / lueurC / lueurK éclairent une ligne, une colonne, une case */
function tableauDd53E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurC={},lueurK={},z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]);
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.8*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd53(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* La flèche orange (pointe en x, y, vers la droite) */
function flecheDd53E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.moveTo(4,6); c.lineTo(-46,-30); c.lineTo(-46,-12); c.lineTo(-104,-12); c.lineTo(-104,24); c.lineTo(-46,24); c.lineTo(-46,42); c.closePath(); c.fill();
  c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(-50,-36); c.lineTo(-50,-16); c.lineTo(-108,-16); c.lineTo(-108,16); c.lineTo(-50,16); c.lineTo(-50,36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le renard (centre x, y ; s = 1 ≈ 120 px de long), de profil vers la droite */
function renardDd53E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(-62,-4,34,13,-.35,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(-88,4,11,8,-.35,0,7); c.fill();
  c.strokeStyle='#d9480f'; c.lineWidth=8; c.lineCap='round'; for(const lx of [-26,-14,22,34]){ c.beginPath(); c.moveTo(lx,4); c.lineTo(lx+(lx<0?-3:3),36); c.stroke(); } c.fillStyle='#212529'; for(const lx of [-26,-14,22,34]){ c.beginPath(); c.ellipse(lx+(lx<0?-3:3)+3,40,7,5,0,0,7); c.fill(); }
  c.fillStyle='#f76707'; c.beginPath(); c.ellipse(4,0,40,22,0,0,7); c.fill();
  c.beginPath(); c.moveTo(32,-10); c.lineTo(46,-44); c.lineTo(58,-20); c.lineTo(72,-40); c.lineTo(76,-10); c.lineTo(100,0); c.lineTo(66,10); c.lineTo(38,8); c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(70,4); c.lineTo(100,0); c.lineTo(68,12); c.closePath(); c.fill(); c.beginPath(); c.ellipse(8,10,24,9,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(100,0,5,0,7); c.arc(62,-12,4,0,7); c.fill(); c.restore(); }
/* Le lièvre : gris-brun, grandes oreilles, queue blanche */
function lievreDd53E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='#a07a55'; c.beginPath(); c.ellipse(-10,6,44,28,-.1,0,7); c.fill(); c.beginPath(); c.ellipse(-36,24,26,14,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-54,0,10,0,7); c.fill();
  c.fillStyle='#a07a55'; c.beginPath(); c.ellipse(34,-14,22,18,.2,0,7); c.fill();
  c.save(); c.translate(26,-26); c.rotate(-.35); c.beginPath(); c.ellipse(0,-30,8,32,0,0,7); c.fill(); c.fillStyle='#e6b8a2'; c.beginPath(); c.ellipse(0,-30,4,24,0,0,7); c.fill(); c.restore();
  c.save(); c.translate(36,-26); c.rotate(-.1); c.fillStyle='#8d6a48'; c.beginPath(); c.ellipse(0,-30,8,32,0,0,7); c.fill(); c.restore();
  c.fillStyle='#8d6a48'; c.beginPath(); c.ellipse(18,32,14,7,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(42,-18,4.5,0,7); c.arc(55,-10,3,0,7); c.fill(); c.restore(); }
/* Le chevreuil : brun, longues pattes, petits bois */
function chevreuilDd53E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#7a4a24'; c.lineWidth=8; c.lineCap='round'; for(const lx of [-34,-22,22,34]){ c.beginPath(); c.moveTo(lx,0); c.lineTo(lx,46); c.stroke(); }
  c.fillStyle='#9c5f2e'; c.beginPath(); c.ellipse(0,-4,48,22,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(-46,-6,9,12,0,0,7); c.fill();
  c.fillStyle='#9c5f2e'; c.beginPath(); c.moveTo(28,-16); c.lineTo(46,-54); c.lineTo(62,-50); c.lineTo(48,-8); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(60,-56,18,11,.3,0,7); c.fill(); c.beginPath(); c.ellipse(46,-68,6,11,-.5,0,7); c.fill();
  c.strokeStyle='#5c3a1e'; c.lineWidth=4; c.beginPath(); c.moveTo(54,-66); c.lineTo(52,-90); c.moveTo(53,-80); c.lineTo(44,-88); c.moveTo(60,-64); c.lineTo(64,-88); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(62,-58,3.5,0,7); c.arc(76,-52,3.5,0,7); c.fill(); c.restore(); }
function sapinDd53E(c,x,yBas,h){ c.fillStyle='#6b4423'; c.fillRect(x-8,yBas-h*.18,16,h*.18);
  for(let i=0;i<3;i++){ const yb=yBas-h*.15-i*h*.25, w=h*(.42-i*.1); c.fillStyle='#2b6e45'; c.beginPath(); c.moveTo(x-w,yb); c.lineTo(x,yb-h*.42); c.lineTo(x+w,yb); c.closePath(); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(x-w*.5,yb-h*.21); c.lineTo(x,yb-h*.42); c.lineTo(x+w*.5,yb-h*.21); c.quadraticCurveTo(x,yb-h*.27,x-w*.5,yb-h*.21); c.fill(); } }
/* Une piste de traces dans la neige (n empreintes, de x0, y0 vers la droite) */
function pisteDd53E(c,x0,y0,n,pas,coul,{dy=0}={}){ c.fillStyle=coul; for(let i=0;i<n;i++){ const x=x0+i*pas, y=y0+(i%2?14:-14)+dy*i;
  c.beginPath(); c.ellipse(x,y,9,12,0,0,7); c.fill(); for(const a of [-.6,0,.6]){ c.beginPath(); c.arc(x+15*Math.sin(a)+6,y-12*Math.cos(a)-2,3.5,0,7); c.fill(); } } }
function foretDd53E(c){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5c8e4'); g.addColorStop(1,'#e7f1fa'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-200,330); c.quadraticCurveTo(300,280,600,320); c.quadraticCurveTo(900,350,1256,300); c.lineTo(1256,920); c.lineTo(-200,920); c.closePath(); c.fill();
  for(const [x,h] of [[60,260],[190,320],[330,240],[760,300],[900,250],[1010,330]]) sapinDd53E(c,x,340,h); }

FILMS['lire-tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.19,'01-question':11.365,'01b-reponse':6.415,'02-commentaire':5.95,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCompte0=m0('compte'), tTraces0=m0('traces'), tNeige0=m0('neige'), tNote0=m0('note'), tTableau0=m0('tableau');
  const mq=(w,k=1)=>mot('01-question',w,k), tTracesQ=mq('traces'), tLievreQ=mq('lièvre');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDoigtR=mr('doigt'), tLievreR=mr('lièvre'), tGlisseR=mr('glisse'), tLigneR=mr('ligne'), tSeptR=mr('sept'), tTracesR=mr('traces');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tAnimalC=mc('animal'), tMoinsC=mc('moins'), tReponds=mc('Réponds');
  const finTitre=tCompte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const AN=[['renard',3,renardDd53E],['lièvre',7,lievreDd53E],['chevreuil',5,chevreuilDd53E]];
  /* le grand tableau : 2 colonnes (animal, traces), 4 lignes ; de x = 88 à 968 */
  const TB={x:88,y:36,lc:[580,300],lh:[100,140,140,140]}; /* HD : tableau moins haut, étiquettes du bas à ≥ 30 px du panneau */
  function grand(c,{z=1,lK={},lL={},lC={},gros={}}={}){ return tableauDd53E(c,{...TB,z,lueurK:lK,lueurL:lL,lueurC:lC,cell:(c,ri,k,x,y)=>{
    if(ri===0){ encreDd53(c,k?'traces':'animal',x,y,62,'#1864ab'); return; }
    const [nom,n,dessin]=AN[ri-1];
    if(k===0){ dessin(c,x-(ri===1?160:180),y+[0,0,18,11][ri],[0,.85,.85,.77][ri]); /* HD : animaux −15 % et centrés dans leur ligne (≥ 12 px des traits) */ encreDd53(c,nom,x+90,y,66); }
    else encreDd53(c,String(n),x,y,90*(gros[ri]||1),gros[ri]>1?'#c92a2a':'#212529'); }}); }
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : le moins de traces ? */
      foretDd53E(c); voile(c);
      grand(c,{lC:T>=tMoinsC?{1:.6}:{}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,250,640,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tMoinsC) etiquetteME(c,`le moins${NBSP}?`,690,640,58,{z:zoom(T,tMoinsC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; foretDd53E(c); voile(c);
      const lK={}, lL={}, gros={};
      if(enR){ if(T>=tLievreR) lL[2]=Math.min(1,entreE(T,tLievreR,tLievreR+.3));
        if(T>=tSeptR){ lK['2,1']=1; gros[2]=1+.3*douxE(entreE(T,tSeptR,tSeptR+.4)); } }
      else if(T>=tLievreQ) lK['2,0']=.5;
      const R=grand(c,{lK,lL,gros});
      if(false&&enR&&T>=tDoigtR){ /* HD 13/12 : flèche retirée (elle couvrait « lièvre »), le surlignage de la ligne suffit */ const x0=R.cx(0)+60, x1=R.X(1)-20, u=douxE(entreE(T,tGlisseR,tSeptR)); flecheDd53E(c,x0+(x1-x0)*u,R.cy(2)+46*(1-u),.6); /* HD : pointe hors de la case du 7 */ }
      if(!enR&&T>=tTracesQ) etiquetteME(c,`? traces de lièvre`,528,640,54,{z:zoom(T,tLievreQ,.45),coul:ROSE,lueur:1});
      if(enR&&T>=tSeptR) etiquetteME(c,'lièvre → 7 traces',528,640,56,{z:zoom(T,tSeptR,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    /* l'accroche : la forêt enneigée, les pistes de traces ; puis le tableau arrive */
    foretDd53E(c);
    if(T>=tTraces0){ const u=entreE(T,tTraces0,tTraces0+1.2);
      pisteDd53E(c,120,450,Math.ceil(6*u),70,'#adb5bd'); pisteDd53E(c,160,580,Math.ceil(8*u),80,'#9aa6b2'); pisteDd53E(c,560,500,Math.ceil(5*u),80,'#adb5bd'); }
    if(T<tTableau0){ renardDd53E(c,860,470,1.2); lievreDd53E(c,560,640,1.1); }
    if(T>=tNeige0&&T<tTableau0) etiquetteME(c,'des traces dans la neige',528,90,52,{z:zoom(T,tNeige0,.45),coul:BLEU});
    if(T>=tTableau0){ voile(c,.35*Math.min(1,entreE(T,tTableau0,tTableau0+.3))); grand(c,{z:zoom(T,tTableau0,.45)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de traces'),qd('de lièvre ai-je'),qd(`comptées${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`le lièvre${NBSP}: 7 traces`,[tLievreR,tLievreR,tSeptR,tTracesR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#dbe9f6"/>`+
    `<rect x="30" y="40" width="270" height="220" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<line x1="200" y1="40" x2="200" y2="260" stroke="#343a40" stroke-width="4"/><line x1="30" y1="113" x2="300" y2="113" stroke="#343a40" stroke-width="4"/><line x1="30" y1="186" x2="300" y2="186" stroke="#343a40" stroke-width="4"/>`+
    `<text x="115" y="90" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">renard</text><text x="250" y="92" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">3</text>`+
    `<text x="115" y="163" font-family="Segoe UI" font-weight="800" font-size="34" text-anchor="middle">lièvre</text><text x="250" y="165" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle" fill="#c92a2a">?</text>`+
    `<text x="115" y="236" font-family="Segoe UI" font-weight="800" font-size="32" text-anchor="middle">chevreuil</text><text x="250" y="238" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">5</text></svg>`;
  poserMiniature(outils,q-.3,`Combien de traces<br>de lièvre${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les traces dans la neige',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['3',tq('A'),tq('trois')],['7',tq('B'),tq('sept')],['5',tq('C'),tq('cinq')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
