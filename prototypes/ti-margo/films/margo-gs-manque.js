/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 27 : « Les coquilles des bernard-l'ermite » (notion « Ajouter et enlever »,
   micro gs_pb_manque), 20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-manque-short.json.
   Huit bernard-l'ermite, cinq coquilles : combien en manque-t-il ? A 5, B 3, C 4 → B.
   Réponse : cinq se glissent dans une coquille ; la bulle 6, 7, 8 sur les trois autres, un doigt à chaque fois ;
   une vague apporte trois coquilles. Parents : quatre assiettes, deux verres.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['manque']=function(outils){
  const zoomB=(T,t,d)=>Math.min(1.08,zoom(T,t,d)); /* une bulle grossit à peine : sa lueur ne mord ni sur le bord ni sur un objet */
  const NBSP=' ';
  const DUR={'00-accroche':11.55,'01-question':20.15,'01b-reponse':25.56,'02-commentaire':11.215,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tAnim=m0('animaux'), tCoq0=m0('coquille'), tMais0=m0('maison');
  const mq=m('01-question'), t8=mq('huit'), t5=mq('cinq'), tCoqQ=mq('coquilles'), tComb=mq('combien'), tDis=mq('dis'), tDoigt=mq('doigt'), t8b=mq('huit',2);
  const mr=m('01b-reponse'), t5r=mr('cinq'), E=[mr('encore'),mr('encore',2),mr('encore',3)], N=[mr('six'),mr('sept'),mr('huit')], tManq=mr('manque'), tF5=mr('cinq',2), tF4=mr('quatre'), tOh=mr('oh'), t3v=mr('trois',2), tMonde=mr('monde');
  const mc=m('02-commentaire'), t4c=mc('quatre'), tAss=mc('assiettes'), t2c=mc('deux'), tCombC=mc('combien'), tEcrivez=mc('écrivez');
  const finTitre=tAnim-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe BE) ---------- */
  const MER=230;
  function plageBE(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,MER+200); c.fillStyle='#4dabf7'; c.fillRect(-200,MER-90,1456,120);
    c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(-200,MER+30); for(let x=-200;x<=1260;x+=40) c.lineTo(x,MER+22+Math.sin(x*.03+T*2)*8); c.lineTo(1260,MER-90); c.lineTo(-200,MER-90); c.closePath(); c.fill();
    c.fillStyle='#f3d9a4'; c.fillRect(-200,MER+20,1456,900); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=6; c.beginPath(); for(let x=-200;x<=1260;x+=40) c.lineTo(x,MER+24+Math.sin(x*.03+T*2)*8); c.stroke();
    c.fillStyle='#e3c27f'; for(let k=0;k<26;k++){ c.beginPath(); c.ellipse((k*197)%1100,MER+80+(k*83)%440,7,4,0,0,7); c.fill(); } }
  /* la coquille vide (spirale) : (x, y) = le bas ; r = la taille ; vide = son contour en pointillé */
  function coquilleBE(c,x,y,r,{l=0,a=1,vide=false}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); haloCT(c,x,y-r*.8,r*1.5,r*1.2,l); c.translate(x,y-r*.85);
    const forme=()=>{ c.beginPath(); c.moveTo(-r*1.25,-r*.55); c.quadraticCurveTo(-r*.6,-r*1.1,r*.25,-r*.95); c.quadraticCurveTo(r*1.1,-r*.8,r*1.05,r*.05); c.quadraticCurveTo(r,r*.85,r*.1,r*.85); c.quadraticCurveTo(-r*.85,r*.8,-r*.95,r*.1); c.closePath(); };
    if(vide){ c.setLineDash([10,8]); c.strokeStyle='#e8590c'; c.lineWidth=5; forme(); c.stroke(); c.restore(); return; }
    c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,r*.85,r*1.05,r*.16,0,0,7); c.fill();
    c.fillStyle='#fbe8cc'; c.strokeStyle='#a07b48'; c.lineWidth=4; forme(); c.fill(); c.stroke();
    c.strokeStyle='#d9a066'; c.lineWidth=6; c.beginPath(); c.arc(r*.1,0,r*.62,-2.6,1.2); c.stroke(); c.beginPath(); c.arc(r*.1,-r*.05,r*.32,-2.2,2); c.stroke();
    c.fillStyle='#6b4a2b'; c.beginPath(); c.ellipse(r*.62,r*.48,r*.34,r*.3,-.4,0,7); c.fill(); c.restore(); }
  /* le bernard-l'ermite, tourné vers la droite : (x, y) = les pattes ; coq = dans sa coquille */
  function bernardBE(c,x,y,s,{coq=0,l=0,lt=0,T=0,k=0}={}){ c.save(); c.translate(x,y); haloCT(c,0,-40*s,78*s,49*s,l); c.scale(s,s);
    const p=Math.sin(T*6+k)*3;
    c.strokeStyle='#d9480f'; c.lineWidth=5; c.lineCap='round'; for(const [a,b] of [[0,-6],[14,8],[28,20]]){ c.beginPath(); c.moveTo(a+4,-28); c.lineTo(a+b*.4+4,-12); c.lineTo(a+b+p,0); c.stroke(); }
    if(coq) coquilleBE(c,-22,0,50); else { c.fillStyle='#ffc9c9'; c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.ellipse(-28,-26,34,22,.2,0,7); c.fill(); c.stroke(); /* le ventre tout nu : teinte unie, sans spirale (sinon on croirait une coquille) */ haloCT(c,-28,-26,44,32,lt); }
    c.fillStyle='#ff922b'; c.strokeStyle='#c2410c'; c.lineWidth=3; c.beginPath(); c.ellipse(20,-32,24,18,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(50,-24,14,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(44,-44,9,0,7); c.fill(); c.stroke();
    c.strokeStyle='#c2410c'; c.lineWidth=4; for(const [a,b] of [[24,40],[32,36]]){ c.beginPath(); c.moveTo(a,-46); c.lineTo(b,-70); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(b,-72,5,0,7); c.fill(); }
    c.lineCap='butt'; c.restore(); }
  const croixBE=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };

  /* huit crabes en deux rangées de quatre, bien écartés (aucune coquille ne touche le bord) ; les cinq coquilles en rangée sur le sable, au-dessus (jamais dans l'eau) */
  const XB=i=>[140,385,630,875][i%4], YB=i=>i<4?478:694, SB=1.3, XC=[330,480,630,780,930], YC=[342,342,342,342,342], RC=42, BUL=[450,138,76];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,430);
      const XA=[140,390,640,890];
      for(let k=0;k<2;k++){ const z=Math.min(1,zoom(T,t2c-.2+k*.2,.4)); if(z<=0) continue; const x=XA[k]; haloCT(c,x,480,80,110,T>=t2c-.1&&T<tCombC-.3?.8:0); c.save(); c.translate(x,560); c.scale(z*1.35,z*1.35); c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.moveTo(-34,-120); c.lineTo(34,-120); c.lineTo(26,0); c.lineTo(-26,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(-22,-110,8,90); c.restore(); }
      XA.forEach((x,k)=>{ const z=Math.min(1,zoom(T,t4c-.2+k*.15,.4)); if(z<=0) return; haloCT(c,x,594,114,50,T>=t4c-.1&&T<t2c-.3?.8:0); c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x+5,600,104*z,40*z,0,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.beginPath(); c.ellipse(x,594,104*z,40*z,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#e9ecef'; c.beginPath(); c.ellipse(x,592,72*z,26*z,0,0,7); c.stroke(); });
      if(T>=t4c) bulleNbGS(c,520,160,4,{r:88,z:zoomB(T,t4c,.4)}); if(T>=tCombC) demandeCT(c,860,160,84,zoomB(T,tCombC,.4));
      tab.maj(); return; }
    plageBE(c,T);
    if(T<q){ for(let i=0;i<4;i++){ const u=entreE(T,tAnim-1,tAnim+1.3); /* les quatre avancent ensemble, en rangée rigide : jamais l un sur l autre */ bernardBE(c,140+i*260-760*(1-douxE(u)),470,1.55,{T:u<1?T*3:0,k:i,l:T>=tAnim-.1&&T<tCoq0-.4?.4:0}); }
      for(let i=0;i<2;i++) coquilleBE(c,300+i*440,690,70,{l:T>=tCoq0-.1&&T<tMais0+1?.7:0}); tab.maj(); return; }
    const enR=T>=r, n=enR?nbDitGS(T,N):0, gr=enR&&T>=tF5-.1;
    const uV=enR?entreE(T,tOh-.2,t3v+.6):0;
    /* les cinq coquilles du sable vont sur les cinq premiers ; la vague apporte les trois autres */
    for(let i=0;i<8;i++){ let coq=0;
      if(i===4&&enR){ /* la 5e part la première : à droite des crabes, puis entre les deux rangées, puis sur son crabe : elle ne passe sur aucune autre coquille */
        const u=entreE(T,r+.6,r+2.6); coq=u>=1?1:0; if(!coq){ const P=[[XC[4],YC[4],RC],[1003,400,30],[1003,585,30],[XB(4)-22*SB,585,40],[XB(4)-22*SB,YB(4),50*SB]], F=[0,.14,.32,.85,1], v=douxE(u);
          let j=0; while(j<3&&v>F[j+1]) j++; const w=(v-F[j])/(F[j+1]-F[j]), [x,y,rr]=P[j].map((a,h)=>a+(P[j+1][h]-a)*w); coquilleBE(c,x,y,rr); } }
      else if(i<5){ const u=enR?entreE(T,r+1.2+i*.25,r+1.9+i*.25):0; coq=u>=1?1:0; if(!coq){ const v=douxE(u), x=XC[i]+(XB(i)-22*SB-XC[i])*v, y=YC[i]+(YB(i)-YC[i])*v-(i?20:0)*Math.sin(Math.PI*v); coquilleBE(c,x,y,RC+(50*SB-RC)*v,{l:!enR&&T>=t5-.1&&T<tComb-.3?.7:0}); } }
      else { const u=entreE(T,tOh+.4+(i-5)*.2,t3v+.1+(i-5)*.2); coq=u>=1?1:0; if(u>0&&!coq){ /* la vague la pose entre les deux rangées, elle glisse depuis la droite, puis descend sur son crabe : elle ne passe sur aucune autre coquille */
        const v=douxE(u), tx=XB(i)-22*SB; let x,y,r; if(v<.7){ const w=v/.7; x=1120+(tx-1120)*w; y=585; r=45; } else { const w=(v-.7)/.3; x=tx; y=585+(YB(i)-585)*w; r=45+(50*SB-45)*w; } coquilleBE(c,x,y,r); } }
      const k=i-5, lt=enR&&!coq&&k>=0&&(T>=E[k]-.1&&T<N[k]+.7||T>=tManq-.1&&T<tF5-.3)?.9:0;
      bernardBE(c,XB(i),YB(i),SB,{coq,k:i,T:enR&&T<t3v+.5?0:T,lt,l:enR&&(T>=t5r-.1&&T<E[0]-.3&&i<5&&coq||T>=tMonde-.2)?.6:!enR&&T>=t8-.1&&T<t5-.3?.5:0});
      if(enR&&k>=0&&!coq&&T>=tManq-.1&&T<tOh) coquilleBE(c,XB(i)-22*SB,YB(i),50*SB,{vide:true}); }
    if(uV>0&&uV<1){ const h=Math.sin(Math.PI*uV); c.fillStyle='rgba(116,192,252,.45)'; c.beginPath(); c.moveTo(-200,MER); for(let x=-200;x<=1260;x+=40) c.lineTo(x,MER+40+h*360+Math.sin(x*.025+T*3)*14); c.lineTo(1260,MER); c.closePath(); c.fill();
      c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=8; c.beginPath(); for(let x=-200;x<=1260;x+=40) c.lineTo(x,MER+40+h*360+Math.sin(x*.025+T*3)*14); c.stroke(); }
    if(enR){ if(T>=tF4&&T<tOh){ bulleNbGS(c,BUL[0],BUL[1],4,{r:BUL[2],z:zoomB(T,tF4,.4),coul:GRIS}); croixBE(c,BUL[0],BUL[1],56,zoom(T,tF4+.6,.4)); }
      else if(gr&&T<tOh){ bulleNbGS(c,BUL[0],BUL[1],5,{r:BUL[2],z:zoomB(T,tF5,.4),coul:GRIS}); croixBE(c,BUL[0],BUL[1],56,zoom(T,tF5+.6,.4)); }
      else if(T<tOh){ const ts=[t5r,...N]; let i=-1; ts.forEach((t,j)=>{ if(T>=t) i=j; }); if(i>=0) bulleNbGS(c,BUL[0],BUL[1],5+i,{r:BUL[2],z:zoomB(T,ts[i],.4),lueur:T<ts[i]+.7||i===3&&T>=tManq-.1?.9:0});
        if(T>=t5r-.2) mainLeveeE(c,160,250,1.05,n,'#1c7ed6',{lueur:N.some(t=>T>=t&&T<t+.6)?.9:0}); } }
    else { if(T>=t8) bulleNbGS(c,BUL[0],BUL[1],8,{r:BUL[2],z:zoomB(T,t8,.4),lueur:T<t8+1?1:0}); if(T>=tComb) demandeCT(c,790,138,70,zoomB(T,tComb,.4)); if(T>=tDoigt-.3) mainLeveeE(c,160,250,1.05*Math.min(1,zoom(T,tDoigt-.3,.4)),0,'#1c7ed6'); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:com,phrase:phraseCT(`🐚 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[tDis]),
    choix:[[mainsSvgGS(5),mq('cinq',3)],[mainsSvgGS(3),mq('trois')],[mainsSvgGS(4),mq('quatre')]],reponse:phraseCT(`🐚${NBSP}${NBSP}3`,[mr('trois')])});
  /* la miniature : deux bernard-l'ermite dans leur coquille, deux sans coquille (aucune réponse) */
  const crM=(x,coq)=>`<g transform="translate(${x} 436) scale(1.38)" stroke-linecap="round"><path d="M4 -28 L2 -12 L-6 0 M18 -28 L21 -12 L26 0 M32 -28 L40 -12 L48 0" stroke="#d9480f" stroke-width="5" fill="none"/>${coq?'<g transform="translate(-22 -42.5)"><path d="M-62 -27 Q-30 -55 12 -47 Q55 -40 52 2 Q50 42 5 42 Q-42 40 -47 5 Z" fill="#fbe8cc" stroke="#a07b48" stroke-width="4"/><path d="M-20 -30 A31 31 0 1 1 25 20" fill="none" stroke="#d9a066" stroke-width="6"/><ellipse cx="31" cy="24" rx="17" ry="15" fill="#6b4a2b"/></g>':'<ellipse cx="-28" cy="-26" rx="34" ry="22" fill="#ffc9c9" stroke="#e8590c" stroke-width="3"/>'}<ellipse cx="20" cy="-32" rx="24" ry="18" fill="#ff922b" stroke="#c2410c" stroke-width="3"/><circle cx="50" cy="-24" r="14" fill="#ff922b" stroke="#c2410c" stroke-width="3"/><path d="M24 -46 L40 -70 M32 -46 L36 -70" stroke="#c2410c" stroke-width="4"/><circle cx="40" cy="-72" r="5" fill="#212529"/><circle cx="36" cy="-72" r="5" fill="#212529"/></g>`;
  const miniD=`<svg width="1000" height="540" viewBox="0 0 1000 540"><rect width="1000" height="540" rx="40" fill="#f3d9a4"/><path d="M40 0 H960 A40 40 0 0 1 1000 40 V160 Q750 186 500 162 T0 160 V40 A40 40 0 0 1 40 0 Z" fill="#4dabf7"/><path d="M0 150 Q250 120 500 150 T1000 150 V172 Q750 196 500 176 T0 172 Z" fill="#fff"/>${crM(162,1)+crM(396,1)+crM(626,0)+crM(856,0)}</svg>`;
  miniShortGS(outils,q-.3,`Combien en manque-t-il${NBSP}?`,miniD);
  return { clips,FIN,titre:"Les bernard-l'ermite",ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:N[2],tEcrivez}) };
};
