/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 (lot 7) — SHORT 11 : « Les tours de piste » (micro ce1_donnees_completer_tableau), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-sda-ce1-completer-short.json.
   Mon tableau : lundi 6, mardi ?, total 10. Combien mardi ? A 4, B 16, C 6 → A. Réponse : 10 − 6 = 4 ; je vérifie 6 + 4 = 10.
   Commentaire : mercredi 5 de plus, le nouveau total ? Dessins propres à l'épisode (suffixe Sda11). Ceinture blanche.
   ============================================================ */

/* Un tableau (recopié du 07) : x, y ; lc = largeurs des colonnes ; lh = hauteurs des lignes ; cell(c,r,k,cx,cy,w,h) dessine une case ;
   lueurL[r] éclaire une ligne ; lueurK['r,k'] une case (orange) ; trait = ligne r au-dessus de laquelle le trait est épais (le total) */
function tableauSda11E(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurK={},trait=-1,z=1}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y};
  if(z<=0) return R; c.save(); c.globalAlpha=Math.min(1,z);
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,lc[0],H); if(trait>=0){ c.fillStyle='#fff3bf'; c.fillRect(x,Y(trait),W,H-(Y(trait)-y)); c.fillStyle='#ffe8a1'; c.fillRect(x,Y(trait),lc[0],H-(Y(trait)-y)); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,169,77,${.75*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=r===trait?9:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=7; c.strokeRect(X(k)+4,Y(r)+4,lc[k]-8,lh[r]-8); } }
  c.restore(); return R; }
function encreSda11(c,txt,x,y,t=46,coul='#212529',al='center'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign=al; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* La piste d'athlétisme : tribune, pelouse, couloirs rouges aux lignes blanches */
function pisteSda11E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#adb5bd'; c.fillRect(0,150,1056,110); for(let k=0;k<26;k++){ c.fillStyle=['#ff8787','#74c0fc','#ffd43b','#b2f2bb'][k%4]; c.beginPath(); c.arc(20+k*41,180+(k%2)*40,13,0,7); c.fill(); }
  c.fillStyle='#69db7c'; c.fillRect(0,260,1056,90); c.fillStyle='#e8590c'; c.fillRect(0,350,1056,370);
  c.strokeStyle='#fff'; c.lineWidth=5; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(0,350+k*72); c.lineTo(1056,350+k*72); c.stroke(); }
  c.fillStyle='#fff'; for(let k=0;k<5;k++) ecrire(c,String(k+1),120,386+k*72,40,'#fff'); }

FILMS['completer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.07,'01-question':13.94,'01b-reponse':8.235,'02-commentaire':9.855,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCourse0=m0('course'), tJours0=m0('jours'), tDix0=m0('dix'), tTours0=m0('tours');
  const mq=(w,n=1)=>mot('01-question',w,n), tLundiQ=mq('Lundi'), tMardiQ=mq('mardi');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDixR=mr('Dix'), tMoinsR=mr('moins'), tSixR=mr('six'), tQuatreR=mr('quatre'), tVerifieR=mr('vérifie'), tSixR2=mr('six',2), tPlusR=mr('plus'), tQuatreR2=mr('quatre',2), tDixR2=mr('dix',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tMercrediC=mc('mercredi'), tCinqC=mc('cinq'), tTotalC=mc('total'), tDis=mc('Dis-le');
  const finTitre=tCourse0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  function tableauJours(c,G,lignes,{lL={},lK={}}={},T=0){
    return tableauSda11E(c,{...G,trait:lignes.length-1,lueurL:lL,lueurK:lK,cell:(c,ri,k,x,y)=>{
      const [jour,v,tv]=lignes[ri];
      if(k===0){ encreSda11(c,jour,x,y,72,ri===lignes.length-1?'#c2255c':'#1864ab'); return; }
      if(v===null||(tv!=null&&T<tv)){ encreSda11(c,'?',x,y,92,ORANGE); return; }
      const z=tv!=null?Math.min(1.15,zoom(T,tv,.4)):1; encreSda11(c,String(v),x,y,92*z,tv!=null?VERT:'#212529'); }}); }
  function egalite(c,T,parts,x,y,t,{coul=BLEU,lueur=0}={}){ let txt=''; for(const [p,ti] of parts) if(T>=ti) txt+=p; if(!txt) return; etiquetteME(c,txt,x,y,t,{coul,lueur}); }
  const TB={x:140,y:50,lc:[440,330],lh:[150,150,160]}, TC={x:140,y:36,lc:[440,330],lh:[118,118,118,128]};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : mercredi, 5 tours de plus ; le nouveau total ? */
      pisteSda11E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const lignes=[['lundi',6],['mardi',4],['mercredi',5,tCinqC],['total',null]];
      tableauJours(c,TC,lignes,{lL:T>=tMercrediC?{2:.6}:{},lK:T>=tTotalC?{'3,1':1}:{}},T);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,590,60,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tTotalC) etiquetteME(c,'le nouveau total',528,670,54,{z:zoom(T,tTotalC,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q){ /* la question ; la réponse : 10 − 6 = 4 ; je vérifie 6 + 4 = 10 */
      const enR=T>=r; pisteSda11E(c); c.fillStyle='rgba(33,37,41,.3)'; c.fillRect(0,0,1056,720);
      const lignes=[['lundi',6],['mardi',4,enR?tQuatreR:1e9],['total',10]];
      const lL={}; if(!enR){ if(T>=tLundiQ&&T<tMardiQ) lL[0]=.6; if(T>=tMardiQ) lL[1]=.6; } else if(T>=tDixR&&T<tQuatreR){ lL[2]=.5; lL[0]=T>=tSixR?.5:0; }
      tableauJours(c,TB,lignes,{lL,lK:enR&&T>=tQuatreR?{'1,1':1}:{}},T);
      if(enR){ if(T<tVerifieR) egalite(c,T,[['10',tDixR],[' − 6',tSixR],[' = 4',tQuatreR]],528,610,70,{coul:T>=tQuatreR?VERT:BLEU,lueur:T>=tQuatreR?1:0});
        else { etiquetteME(c,'je vérifie',528,580,54,{z:zoom(T,tVerifieR,.45),coul:ROSE});
          egalite(c,T,[['6',tSixR2],[' + 4',tQuatreR2],[' = 10',tDixR2],[' ✓',tDixR2+.3]],528,665,66,{coul:T>=tDixR2?VERT:BLEU,lueur:T>=tDixR2?1:0}); } }
      else if(T>=tMardiQ) rondNombreE(c,'?',528,610,50,{z:zoom(T,tMardiQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : la piste ; mon tableau : lundi 6, mardi ?, total 10 */
    pisteSda11E(c);
    if(T>=tJours0){ c.fillStyle=`rgba(33,37,41,${.3*Math.min(1,entreE(T,tJours0,tJours0+.3))})`; c.fillRect(0,0,1056,720);
      tableauJours(c,{...TB,z:zoom(T,tJours0-.2,.45)},[['lundi',6],['mardi',null],['total',10]],{lK:T>=tDix0?{'2,1':1}:{}},T);
      if(T>=tTours0) etiquetteME(c,'10 tours de piste',528,610,62,{z:zoom(T,tTours0,.45),coul:VERT}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Lundi, six tours.'),qd('Combien de'),qd(`tours mardi${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse A${NBSP}!`);
  const rep=[rd(`Dix moins six${NBSP}:`),rd('quatre tours.'),rd(`Je vérifie${NBSP}:`),rd(`six plus quatre, dix${NBSP}!`)];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#fff"/>`+
    `<rect x="30" y="40" width="270" height="220" rx="14" fill="#fffdf3" stroke="#343a40" stroke-width="5"/><rect x="30" y="40" width="150" height="220" fill="#d0ebff"/>`+
    `<line x1="30" y1="113" x2="300" y2="113" stroke="#343a40" stroke-width="4"/><line x1="30" y1="186" x2="300" y2="186" stroke="#343a40" stroke-width="8"/><line x1="180" y1="40" x2="180" y2="260" stroke="#343a40" stroke-width="4"/>`+
    `<text x="105" y="88" font-family="Segoe UI" font-weight="800" font-size="34" fill="#1864ab" text-anchor="middle">lundi</text><text x="240" y="90" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">6</text>`+
    `<text x="105" y="161" font-family="Segoe UI" font-weight="800" font-size="34" fill="#1864ab" text-anchor="middle">mardi</text><text x="240" y="164" font-family="Segoe UI" font-weight="900" font-size="44" fill="#e67700" text-anchor="middle">?</text>`+
    `<text x="105" y="234" font-family="Segoe UI" font-weight="800" font-size="34" fill="#c2255c" text-anchor="middle">total</text><text x="240" y="236" font-family="Segoe UI" font-weight="800" font-size="40" text-anchor="middle">10</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de tours&nbsp;?',miniC);
  return { clips,FIN,titre:'Les tours de piste',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['16',tq('B'),tq('seize')],['6',tq('C'),tq('six',2)]],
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
      else if(T<com){ T>=tQuatreR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
