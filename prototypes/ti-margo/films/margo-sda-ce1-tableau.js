/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 07 : « Les buts du match » (micro ce1_donnees_lire_tableau), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-tableau-short.json.
   Après le match de foot, mon tableau des buts : Léa 3, Tom 5, Sami 2. Qui a marqué le plus ? A Tom, B Léa, C Sami → A.
   Réponse : 3, 5, 2 s'éclairent au mot ; 5 grossit avec Tom. Commentaire : combien de buts en tout ?
   Dessins propres à l'épisode (suffixe Sda7) : tableau, encre, maillot, cage. Ceinture blanche.
   ============================================================ */

/* Un tableau (recopié de tableauFgE, fin du CP) : lc = largeurs des colonnes, lh = hauteurs des lignes ; lueurL / lueurC / lueurK éclairent une ligne, une colonne, une case */
function tableauSda7E(c,o){ const {x,y,lc,lh,cell=()=>{},entete='ligne',lueurL={},lueurC={},lueurK={},z=1}=o;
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
function encreSda7(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Un maillot de foot (centre x, y ; s = l'échelle, 1 ≈ 70 px) */
function maillotSda7E(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-18,-30); c.lineTo(-40,-18); c.lineTo(-32,0); c.lineTo(-22,-6); c.lineTo(-22,32); c.lineTo(22,32); c.lineTo(22,-6); c.lineTo(32,0); c.lineTo(40,-18); c.lineTo(18,-30);
  c.quadraticCurveTo(0,-18,-18,-30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(-22,6,44,6); c.restore(); }
/* Le terrain : le ciel, les tribunes au loin, la pelouse rayée, la cage à droite */
function terrainSda7E(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#868e96'; c.fillRect(0,170,1056,90);
  for(let k=0;k<40;k++){ c.fillStyle=['#ff6b6b','#4dabf7','#ffd43b','#69db7c'][k%4]; c.beginPath(); c.arc(14+k*27,190+(k%3)*22,9,0,7); c.fill(); }
  for(let i=0;i<8;i++){ c.fillStyle=i%2?'#40a050':'#37944a'; c.fillRect(0,260+57.5*i,1056,58); }
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,300); c.lineTo(1056,300); c.stroke(); }
function cageSda7E(c,x,yBas,w,h){ c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=2;
  for(let k=0;k<=w;k+=24){ c.beginPath(); c.moveTo(x+k,yBas-h); c.lineTo(x+k+20,yBas); c.stroke(); }
  for(let k=0;k<=h;k+=24){ c.beginPath(); c.moveTo(x,yBas-h+k); c.lineTo(x+w,yBas-h+k); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.lineTo(x+w,yBas-h); c.lineTo(x+w,yBas); c.stroke(); }

FILMS['tableau']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.475,'01-question':11.61,'01b-reponse':6.87,'02-commentaire':7.12,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMatch0=m0('match'), tButs0=m0('buts'), tJoueur0=m0('joueur'), tTableau0=m0('tableau');
  const mq=(w,n=1)=>mot('01-question',w,n), tPlusQ=mq('plus'), tAQ=mq('A');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tTrois=mr('Trois'), tCinq=mr('cinq'), tDeux=mr('deux'), tGrand=mr('grand'), tTom=mr('Tom');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tToutC=mc('tout'), tEquipeC=mc("l'équipe"), tDis=mc('Dis-le');
  const finTitre=tMatch0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const J=[['Léa',3,'#f06595'],['Tom',5,'#1c7ed6'],['Sami',2,'#fab005']];
  /* le grand tableau : 2 colonnes (joueur, buts), 4 lignes ; de x = 178 à 878 */
  const TB={x:128,y:56,lc:[500,300],lh:[110,140,140,140]};
  function grand(c,T,{z=1,lK={},lL={},gros={},dim=0}={}){ return tableauSda7E(c,{...TB,z,lueurK:lK,lueurL:lL,cell:(c,ri,k,x,y)=>{
    if(ri===0){ encreSda7(c,k?'buts':'joueur',x,y,60,'#1864ab'); return; }
    const [nom,n,col]=J[ri-1];
    if(k===0){ maillotSda7E(c,x-160,y,1.25,col); encreSda7(c,nom,x+40,y,70); }
    else encreSda7(c,String(n),x,y,84*(gros[ri]||1),gros[ri]>1?'#c92a2a':'#212529'); }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de buts en tout ? */
      terrainSda7E(c); c.fillStyle='rgba(33,37,41,.35)'; c.fillRect(0,0,1056,720);
      grand(c,T,{lK:T>=tToutC?{'1,1':1,'2,1':1,'3,1':1}:{}});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,180,660,54,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tToutC) etiquetteME(c,'en tout',560,660,58,{z:zoom(T,tToutC,.45),coul:BLEU});
      if(T>=tEquipeC) rondNombreE(c,'?',820,660,50,{z:zoom(T,tEquipeC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; terrainSda7E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const lK={}, gros={};
      if(enR){ [[tTrois,1],[tCinq,2],[tDeux,3]].forEach(([t,ri])=>{ if(T>=t) lK[ri+',1']=Math.min(1,entreE(T,t,t+.25)); });
        if(T>=tGrand){ for(const k in lK) if(k!=='2,1') lK[k]=.25; gros[2]=1+.35*douxE(entreE(T,tGrand,tGrand+.4)); } }
      grand(c,T,{lK,gros,lL:enR&&T>=tTom?{2:1}:{}});
      if(!enR&&T>=tPlusQ) etiquetteME(c,'le plus de buts',528,660,56,{z:zoom(T,tPlusQ,.45),coul:ROSE});
      if(!enR&&T>=tAQ) rondNombreE(c,'?',900,660,44,{z:zoom(T,tAQ,.5),coul:ORANGE});
      if(enR&&T>=tGrand) etiquetteME(c,'le plus grand',528,660,58,{z:zoom(T,tGrand,.45),coul:'#c92a2a'});
      tab.maj(); return; }

    /* l'accroche : le terrain, la cage, le ballon ; puis le tableau des buts arrive */
    terrainSda7E(c); cageSda7E(c,740,560,280,200);
    const k=Math.min(1,entreE(T,tButs0-.4,tButs0+.4)); footSda7E(c,560+300*douxE(k),520-60*Math.sin(Math.PI*k),40);
    if(T>=tJoueur0&&T<tTableau0+.3){ [0,1,2].forEach(i=>{ const z=zoom(T,tJoueur0+i*.15,.4); if(z>0){ c.save(); c.translate(150+i*150,560); c.scale(z,z); maillotSda7E(c,0,0,1.5,J[i][2]); c.restore(); } }); }
    if(T>=tButs0&&T<tTableau0) etiquetteME(c,'les buts',880,250,56,{z:zoom(T,tButs0,.45),coul:BLEU});
    if(T>=tTableau0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tTableau0,tTableau0+.3))})`; c.fillRect(0,0,1056,720); grand(c,T,{z:zoom(T,tTableau0,.45)}); }
    tab.maj();
  }
  /* le ballon (blanc, pentagones noirs) */
  function footSda7E(c,x,y,r){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.lineTo(x+r*.38*Math.cos(a),y+r*.38*Math.sin(a)); } c.fill();
    for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; c.beginPath(); c.arc(x+r*.86*Math.cos(a),y+r*.86*Math.sin(a),r*.2,0,7); c.fill(); } }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Qui a marqué'),qd(`le plus de buts${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd('Trois, cinq, deux'+NBSP+':'),rd('cinq est le plus grand.'),rd(`C'est Tom${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#37944a"/>`+
    `<rect x="30" y="40" width="270" height="220" rx="12" fill="#fffdf3" stroke="#343a40" stroke-width="5"/>`+
    `<line x1="190" y1="40" x2="190" y2="260" stroke="#343a40" stroke-width="4"/><line x1="30" y1="113" x2="300" y2="113" stroke="#343a40" stroke-width="4"/><line x1="30" y1="186" x2="300" y2="186" stroke="#343a40" stroke-width="4"/>`+
    `<text x="110" y="92" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">Léa</text><text x="245" y="92" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">3</text>`+
    `<text x="110" y="165" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">Tom</text><text x="245" y="165" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">5</text>`+
    `<text x="110" y="238" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">Sami</text><text x="245" y="238" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle">2</text></svg>`;
  poserMiniature(outils,q-.3,'Qui a marqué<br>le plus&nbsp;?',miniC);
  return { clips,FIN,titre:'Les buts du match',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['Tom',tq('A'),tq('Tom')],['Léa',tq('B'),tq('Léa')],['Sami',tq('C'),tq('Sami')]],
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
      else if(T<com){ T>=tTom?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
