/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 26 : « Les flamants roses du lac » (notion « Ajouter et enlever »,
   micro gs_pb_retrait), 20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-retrait-short.json.
   Neuf flamants sur le lac, quatre vont s'envoler : combien restent ? A 5, B 4, C 6 → A.
   Pendant la question, les quatre lèvent les ailes mais restent posés ; à la réponse ils s'envolent un à un,
   la bulle DESCEND (8, 7, 6, 5) et les doigts se baissent en même temps. Parents : six morceaux de pomme, il en mange deux.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['retrait']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.015,'01-question':19.805,'01b-reponse':22.39,'02-commentaire':12.23,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tFl0=m0('flamants'), tDorm=m0('dorment'), tPatte=m0('patte'), tMoi=m0('moi'), tArrive=m0('arrive');
  const mq=m('01-question'), t9=mq('neuf'), tFlQ=mq('flamants'), t4=mq('quatre'), tEnv=mq("s'envoler"), tComb=mq('combien'), tLeve=mq('lève'), t9b=mq('neuf',2);
  const mr=m('01b-reponse'), t9r=mr('neuf'), U=[mr('un'),mr('encore'),mr('encore',2),mr('encore',3)], N=[mr('huit'),mr('sept'),mr('six'),mr('cinq')], tReste=mr('reste'), tF4=mr('quatre'), tF6=mr('six',2);
  const mc=m('02-commentaire'), t6c=mc('six'), tMange=mc('mange'), tDeuxC=mc('deux'), tCombC=mc('combien'), tEcrivez=mc('écrivez');
  const finTitre=tFl0-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe FL) ---------- */
  /* relecture 7 : la bulle ne grossit plus que de 8 % (son halo ne sort pas du cadre) ; la lueur suit le contour de l'objet (e = son épaisseur), jamais celle du voisin */
  const zoomFL=(T,t,k)=>Math.min(1.08,zoom(T,t,k));
  const contourFL=(c,l,e,trace)=>{ if(l<=0) return; c.save(); c.setLineDash([]); c.lineJoin='round'; c.fillStyle=c.strokeStyle=`hsl(48 100% ${Math.round(80-18*Math.min(1,l))}%)`; c.lineWidth=2*e; c.beginPath(); trace(); c.stroke(); c.fill(); c.restore(); };
  const EAU=420;
  function lacFL(c,T){ const g=c.createLinearGradient(0,0,0,EAU); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(-200,-200,1456,EAU+200);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(70,64,44,0,7); c.fill();
    c.fillStyle='#fff'; for(const [x,y,r] of [[668,52,22],[698,44,28],[728,54,20],[196,56,20],[222,46,28],[250,58,18]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#b2d8a8'; c.beginPath(); c.ellipse(250,EAU+6,420,70,0,Math.PI,0); c.fill(); c.fillStyle='#a3cf98'; c.beginPath(); c.ellipse(860,EAU+6,380,90,0,Math.PI,0); c.fill();
    const h=c.createLinearGradient(0,EAU,0,760); h.addColorStop(0,'#74c0fc'); h.addColorStop(1,'#339af0'); c.fillStyle=h; c.fillRect(-200,EAU,1456,560);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; for(let k=0;k<14;k++){ const x=((k*173+T*14)%1300)-120, y=EAU+40+(k*61)%260; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y); c.stroke(); } }
  /* un flamant rose tourné vers la droite : (x, y) = les pattes (dans l'eau) ; aile = les ailes levées (0 → 1) ; patte = une seule patte ; dort = les yeux fermés */
  function flamantFL(c,x,y,s,{aile=0,patte=0,dort=0,vol=0,envol=0,T=0,l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); if(vol) haloCT(c,8*s,-250*s,132*s,100*s,l); else haloCT(c,4*s,-215*s,62*s,170*s,l); c.scale(s,s); /* en vol, l'oiseau est couché : lueur large ; posé, lueur haute */
    if(!vol&&!envol){ c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(0,0,46,10,0,0,7); c.fill(); }
    c.strokeStyle='#e8829a'; c.lineWidth=7; c.lineCap='round';
    if(vol){ c.beginPath(); c.moveTo(-30,-212); c.lineTo(-110,-186); c.moveTo(-30,-205); c.lineTo(-108,-176); c.stroke(); }
    else { c.beginPath(); c.moveTo(-6,-190); c.lineTo(-8,-95); c.lineTo(-6,0); c.stroke(); if(patte){ c.beginPath(); c.moveTo(8,-190); c.lineTo(26,-128); c.lineTo(6,-108); c.stroke(); } else { c.beginPath(); c.moveTo(8,-190); c.lineTo(10,-95); c.lineTo(8,0); c.stroke(); } }
    c.lineCap='butt';
    { const avant=true;
    /* les ailes : pliées sur le dos, ou levées en V au-dessus (sans dépasser la largeur du corps) */
    if(aile<=0&&!avant){ c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(-4,-220,34,18,-.12,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-34,-214,10,7,0,0,7); c.fill(); }
    else if(aile>0&&avant){ const b=vol?Math.sin(T*16)*.35:0; for(const g of [-1,1]){ c.save(); c.translate(g*10,-228); c.rotate(g*(.28+.25*(1-aile))+b*g); c.fillStyle='#faa2c1'; c.strokeStyle='#c2255c'; c.lineWidth=4;
      c.beginPath(); c.ellipse(0,-62*aile,20,62*aile+2,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-108*aile,14,20*aile+1,0,0,7); c.fill(); c.restore(); } }
    }
    /* le cou en S, la tête, le bec */
    const hx=vol?92:30, hy=vol?-250:-345; c.strokeStyle='#c2255c'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(34,-232); if(vol) c.quadraticCurveTo(70,-250,hx,hy); else c.bezierCurveTo(88,-262,-18,-298,hx,hy); c.stroke();
    c.strokeStyle='#f783ac'; c.lineWidth=12; c.stroke(); c.lineCap='butt';
    c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.arc(hx+4,hy-6,19,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(hx+18,hy-12); c.quadraticCurveTo(hx+44,hy-6,hx+40,hy+18); c.lineTo(hx+26,hy+4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(hx+38,hy+4); c.quadraticCurveTo(hx+44,hy+10,hx+40,hy+20); c.lineTo(hx+32,hy+10); c.closePath(); c.fill();
    if(dort){ c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(hx+8,hy-9,4.5,.2,Math.PI-.2); c.stroke(); } else { c.fillStyle='#212529'; c.beginPath(); c.arc(hx+9,hy-10,4,0,7); c.fill(); }
    /* le corps */
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(-44,-206,16,9,.3,0,7); c.fill();
    c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-214,48,32,-.12,0,7); c.fill(); c.stroke();
    { const avant=false;
    /* les ailes : pliées sur le dos, ou levées en V au-dessus (sans dépasser la largeur du corps) */
    if(aile<=0&&!avant){ c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(-4,-220,34,18,-.12,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(-34,-214,10,7,0,0,7); c.fill(); }
    else if(aile>0&&avant){ const b=vol?Math.sin(T*16)*.35:0; for(const g of [-1,1]){ c.save(); c.translate(g*10,-228); c.rotate(g*(.28+.25*(1-aile))+b*g); c.fillStyle='#faa2c1'; c.strokeStyle='#c2255c'; c.lineWidth=4;
      c.beginPath(); c.ellipse(0,-62*aile,20,62*aile+2,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,-108*aile,14,20*aile+1,0,0,7); c.fill(); c.restore(); } }
    }
    c.restore(); }
  const croixFL=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* un morceau de pomme (quartier) : peau rouge dessous, chair claire, deux pépins */
  function pommeFL(c,x,y,w,{l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y);
    contourFL(c,l,11,()=>{ c.moveTo(-w/2,0); c.quadraticCurveTo(0,w*.42,w/2,0); c.quadraticCurveTo(0,-w*.38,-w/2,0); c.closePath(); });
    c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,0); c.quadraticCurveTo(0,w*.42,w/2,0); c.quadraticCurveTo(0,-w*.38,-w/2,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.moveTo(-w*.44,-w*.02); c.quadraticCurveTo(0,w*.3,w*.44,-w*.02); c.quadraticCurveTo(0,-w*.34,-w*.44,-w*.02); c.closePath(); c.fill();
    c.fillStyle='#5c3b1e'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*w*.09,-w*.04,w*.035,w*.06,g*.4,0,7); c.fill(); } c.restore(); }

  /* neuf flamants aérés (23 px entre deux) ; les quatre de DROITE s'envolent, de droite à gauche, chacun vers sa place dans le ciel à droite (loin des mains et de la bulle) */
  const X9=i=>67+i*114, YP=700, S9=.68, VOLE=[8,7,6,5], BUL=[534,134,82], CIEL=[[900,190],[940,350],[740,258],[770,378]], SC=.45;
  /* le vol : d'abord une montée VERTICALE, pattes pendantes, jusqu'au-dessus des têtes des voisins (il ne croise personne), puis il plane vers sa place en rapetissant */
  const volFL=(k,u)=>{ const x0=X9(VOLE[k]), [X,Y]=CIEL[k], x1=k===0?x0-38:x0; if(u<.3){ const v=douxE(u/.3); return [x0+(x1-x0)*v,YP-165*v,S9,1]; } const v=douxE((u-.3)/.7); return [x1+(X-x1)*v,YP-165+(Y-YP+165)*v-40*Math.sin(Math.PI*v),S9+(SC-S9)*v,0]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,430);
      /* l'assiette, six morceaux ; une petite main en prend deux */
      c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(406,580,375,120,0,0,7); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.ellipse(400,570,375,120,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#e9ecef'; c.beginPath(); c.ellipse(400,566,290,84,0,0,7); c.stroke();
      const P=[[205,528],[400,528],[595,528],[205,626],[400,626],[595,626]], va=k=>k%3===2?entreE(T,tMange-.1,tDeuxC+.6):0; /* les deux de DROITE partent ensemble, l'un sous l'autre : aucun ne passe sur un morceau qui reste */
      const CIBLE={2:[884,544],5:[884,642]}, pos=k=>{ const [x,y]=P[k], v=douxE(va(k)); if(!v) return [x,y,0]; const [X,Y]=CIBLE[k]; return [x+(X-x)*v,y+(Y-y)*v-50*Math.sin(Math.PI*v),v]; };
      P.forEach((p,k)=>{ const [x,y,v]=pos(k); pommeFL(c,x,y,155,{a:Math.min(1,zoomFL(T,t6c-.3+k*.1,.4)),l:T>=t6c-.1&&T<tMange-.4?.6:(v>0&&T<tCombC-.2?.7:0)}); });
      if(T>=tMange-.4&&T<tDeuxC+1.4){ const [x,y]=pos(2); mainToucheGS(c,x+14,y-22,1,{manche:'#ff922b'}); }
      if(T>=t6c) bulleNbGS(c,300,150,6,{r:100,z:zoomFL(T,t6c,.4)}); if(T>=tCombC) demandeCT(c,820,150,94,zoomFL(T,tCombC,.4));
      tab.maj(); return; }
    lacFL(c,T);
    if(T<q){ /* ils dorment sur une patte */ for(let i=0;i<5;i++) flamantFL(c,130+i*200,690,1.12,{patte:1,dort:T>=tDorm-.1?1:0,l:T>=tFl0-.1&&T<tDorm-.3?.5:0}); tab.maj(); return; }
    const enR=T>=r, n=enR?nbDitGS(T,N):0, gr=enR&&T>=tF4-.1;
    for(let i=0;i<9;i++){ const k=VOLE.indexOf(i), a=enR?1:Math.min(1,entreE(T,q+.2+i*.07,q+.5+i*.07));
      if(k>=0){ const u=enR?entreE(T,U[k]-.1,N[k]+.6):0;
        if(u>0){ const [x,y,s,monte]=volFL(k,Math.min(1,u)); /* il monte tout droit, pattes pendantes, puis il plane */ flamantFL(c,x,y,s,{aile:1,vol:monte?0:1,envol:1,T,a:1-entreE(u,.75,1),l:u<.75?.8:0}); continue; }
        flamantFL(c,X9(i),YP,S9,{aile:enR?1:entreE(T,t4-.1,t4+.5),a,l:!enR&&T>=t4-.1&&T<tComb-.3?.8:!enR&&T>=tFlQ-.1&&T<t4-.4?.5:0}); continue; } /* « neuf flamants » : les neuf s'allument, pas seulement ceux qui vont rester */
      flamantFL(c,X9(i),YP,S9,{a,l:enR&&T>=tReste-.1&&!gr?.75:!enR&&T>=tFlQ-.1&&T<t4-.4?.5:0}); }
    /* « Quatre, ce sont ceux qui s'envolent » : les quatre partis reviennent un instant dans le ciel, en transparence */
    if(enR){ const z=entreE(T,tF4-.2,tF4+.3)-entreE(T,tF6-.6,tF6-.2); if(z>0) for(let k=0;k<4;k++) flamantFL(c,CIEL[k][0],CIEL[k][1],SC,{aile:1,vol:1,T,a:.5*z,l:.6*z}); }
    if(enR){ if(T>=tF6){ bulleNbGS(c,...BUL.slice(0,2),6,{r:BUL[2],z:zoomFL(T,tF6,.4),coul:GRIS}); croixFL(c,BUL[0],BUL[1],54,zoomFL(T,tF6+.5,.4)); }
      else if(T>=tF4){ bulleNbGS(c,...BUL.slice(0,2),4,{r:BUL[2],z:zoomFL(T,tF4,.4),coul:GRIS}); croixFL(c,BUL[0],BUL[1],54,zoomFL(T,tF4+.5,.4)); }
      else { const i=n, t0=i?N[i-1]:r, u=entreE(T,t0,t0+.55), dy=i?32*Math.sin(Math.PI*u):0; bulleNbGS(c,BUL[0],BUL[1]+dy,9-n,{r:BUL[2],lueur:i===4&&T>=tReste-.1||u<1&&i>0||T>=t9r-.1&&T<t9r+.8?1:0});
        mainsCT(c,190,300,9-n,1.3); } }
    else { if(T>=t9) bulleNbGS(c,...BUL.slice(0,2),9,{r:BUL[2],z:zoomFL(T,t9,.4),lueur:T<t9+1?1:0}); if(T>=tComb) demandeCT(c,880,130,80,zoomFL(T,tComb,.4)); if(T>=t9b-.1) mainsCT(c,190,300,9,1.3*Math.min(1,zoomFL(T,t9b-.1,.4))); }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🦩 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[tLeve]),
    choix:[[mainsSvgGS(5),mq('cinq')],[mainsSvgGS(4),mq('quatre',3)],[mainsSvgGS(6),mq('six')]],reponse:phraseCT(`🦩${NBSP}${NBSP}5`,[N[3]])});
  /* la miniature : le lac, des flamants posés, deux qui s'envolent (aucune réponse) */
  const flM=(x,y,s,vol)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#c2255c" stroke-width="4">${vol?'<path d="M-30 -212 L-110 -186 M-30 -205 L-108 -176" stroke="#e8829a" stroke-width="7"/>':'<path d="M-6 -190 L-6 0 M8 -190 L8 0" stroke="#e8829a" stroke-width="7"/>'}<path d="${vol?'M34 -232 Q70 -250 92 -250':'M34 -232 C88 -262 -18 -298 30 -345'}" fill="none" stroke="#f783ac" stroke-width="14"/><circle cx="${vol?96:34}" cy="${vol?-256:-351}" r="19" fill="#f783ac"/><path d="M${vol?110:48} ${vol?-262:-357} q26 6 22 30 l-14 -14 z" fill="#fff"/><circle cx="${vol?101:39}" cy="${vol?-260:-355}" r="4" fill="#212529" stroke="none"/><ellipse cx="-44" cy="-206" rx="16" ry="9" fill="#212529" stroke="none"/><ellipse cx="0" cy="-214" rx="48" ry="32" fill="#f783ac"/>${vol?'<ellipse cx="-14" cy="-290" rx="20" ry="64" fill="#faa2c1" transform="rotate(-25 -10 -228)"/><ellipse cx="14" cy="-290" rx="20" ry="64" fill="#faa2c1" transform="rotate(25 10 -228)"/>':'<ellipse cx="-4" cy="-220" rx="34" ry="18" fill="#faa2c1"/>'}</g>`;
  const miniD=`<svg width="1000" height="540" viewBox="0 0 1000 540"><rect width="1000" height="540" rx="40" fill="#d0ebff"/><path d="M0 300 H1000 V500 A40 40 0 0 1 960 540 H40 A40 40 0 0 1 0 500 Z" fill="#4dabf7"/>${[120,320,520].map(x=>flM(x,520,1.18,0)).join('')}${flM(690,500,.8,1)}${flM(845,335,.8,1)}</svg>`;
  miniShortGS(outils,q-.3,`Combien vont rester${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les flamants roses du lac',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:N[3],tEcrivez,special:(P,T,g)=>{ if(T<tPatte-.3||T>=tArrive+1.4) return false; scene.x+=.5*douxE(Math.min(1,(T-tPatte+.3)/.4,(tArrive+1.4-T)/.4)); /* un peu à droite : sa main gauche reste dans l'image */ /* Ti Margo essaie de tenir sur une patte, et vacille */
      const w=T>=tMoi-.2?Math.sin(T*7)*.16:Math.sin(T*3)*.05; g.oups(); P.pg.y=.34; P.pg.z=.3; P.tz=w; P.tx=.03+w*.4; P.md.set(1.3,2.35+w,.3); P.mg.set(-1.3,2.35-w,.3); return true; }}) };
};
