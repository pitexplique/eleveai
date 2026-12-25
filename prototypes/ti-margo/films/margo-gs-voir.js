/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 66 : « La coccinelle s'envole » (micro gs_quantite_voir, « coup d'œil »), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 01 (short). Voix : manim/voix/margo-gs-voir-short.json.
   Tout le film en PLEIN ÉCRAN, au jardin : une grande coccinelle (vue de dessus, quatre points noirs en carré : deux en haut, deux en bas)
   se pose sur une grande feuille ; à « elle ouvre ses ailes », ses élytres s'ouvrent ; à « s'envoler », elle part en haut à droite.
   Question : la feuille est VIDE (les points ne se voient plus) ; trois ardoises pendues à la branche, A 5, B 4, C 3 (le chiffre à son mot) → B.
   Réponse : un nuage de pensée (« je les ai vus ») montre la coccinelle et ses quatre points ; les deux du haut, puis les deux du bas s'allument ;
   à « Bzzz, la revoilà ! », le nuage s'efface et la vraie coccinelle revient par la gauche (sous les ardoises) se poser sur la feuille.
   Ceinture blanche. Compte à rebours 10 s. Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : VC.
   ============================================================ */
FILMS['voir']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.885,'01-question':15.755,'01b-reponse':10.905,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tCocc0=m0('coccinelle'), tPts0=m0('points'), tDos0=m0('dos'), tOuv0=m0('ouvre'), tEnv0=m0("s'envoler");
  const mq=m('01-question'), tPartie=mq('partie'), noms=[mq('cinq'),mq('quatre'),mq('trois')];
  const mr=m('01b-reponse'), tQuatR=mr('quatre'), tCarR=mr('carré'), tDeuxH=mr('deux'), tDeuxB=mr('deux',2), tCoupR=mr('coup'), tBzzz=mr('bzzz'), tRev=mr('revoilà');
  const finTitre=tCocc0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);

  /* ---------- la coccinelle, vue de dessus, la tête en haut : (x, y) = le milieu du dos ----------
     a = l'ouverture des élytres (0 fermées → 1), bat = battement des ailes, l = lumière de chaque point [hg, hd, bg, bd], cpt = anneaux d'or,
     dessous = élytres levées vues par en dessous (rouge sombre, sans point : pour la miniature). */
  const PTS=[[-62,-22],[62,-22],[-62,96],[62,96]];   /* deux en haut, deux en bas : un carré */
  function coccinelleVC(c,x,y,s,{a=0,bat=0,l=[],cpt=[],dessous=false,rot=0}={}){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    /* les six pattes, posées sur la feuille */
    c.strokeStyle='#101214'; c.lineWidth=11; for(const g of [-1,1]) for(const [y0,dx,dy] of [[-62,62,-40],[22,70,0],[104,60,44]]){ c.beginPath(); c.moveTo(g*110,y0); c.lineTo(g*(110+dx*.6),y0+dy*.3-10); c.lineTo(g*(110+dx),y0+dy); c.stroke(); }
    forme(c,'#212529','#101214',4,ell(0,26,132,150));
    /* les ailes fines, sous les élytres ouvertes */
    if(a>.05){ const k=.82+.18*Math.sin(bat); for(const g of [-1,1]){ c.save(); c.translate(g*16,-96); c.rotate(g*(.55+.35*a)); c.scale(k,1); forme(c,'rgba(231,245,255,.82)','#868e96',3,ell(g*20,150,70,170)); c.strokeStyle='rgba(134,142,150,.6)'; c.lineWidth=2.5; c.beginPath(); c.moveTo(g*6,0); c.lineTo(g*26,300); c.moveTo(g*10,60); c.lineTo(g*70,200); c.stroke(); c.restore(); } }
    /* les deux élytres : chacune tourne autour de sa charnière, à l'avant */
    for(const g of [-1,1]){ c.save(); c.translate(g*2,-112); c.rotate(g*a*.62); c.translate(-g*2,112);
      const ch=d=>{ d.moveTo(g*2,-112); d.ellipse(0,28,142,152,0,-PI/2,PI/2,g<0); d.closePath(); };
      /* 25/12 relecture 66 n°4 : dès qu'elles s'ouvrent, les élytres se lèvent et se voient par en dessous (rouge sombre, sans point) :
         jamais un point à moitié caché par l'autre élytre */
      const lev=dessous?1:Math.min(1,Math.max(0,(a-.05)/.3)), mixC=(u,v)=>Math.round(u+(v-u)*lev);
      forme(c,lev>=1?'#9c1f1f':`rgb(${mixC(240,156)},${mixC(62,31)},${mixC(62,31)})`,'#8f1111',5,ch);
      if(lev<1){ c.save(); c.globalAlpha*=1-lev; c.save(); c.beginPath(); ch(c); c.clip(); forme(c,'rgba(255,255,255,.28)',null,0,ell(g*60,-60,34,22,g*.5)); c.restore();
        PTS.forEach(([px,py],i)=>{ if(Math.sign(px)!==g) return; const li=l[i]||0, ci=cpt[i]||0;
          if(li>.01){ c.save(); const G=c.createRadialGradient(px,py,0,px,py,62); G.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,li)})`); G.addColorStop(1,'rgba(255,200,40,0)'); c.fillStyle=G; c.beginPath(); c.arc(px,py,62,0,7); c.fill(); c.restore(); }
          if(ci>.01){ c.save(); c.globalAlpha*=Math.min(1,ci); forme(c,null,'#e8590c',11,ell(px,py,42)); forme(c,null,'#ffd43b',5,ell(px,py,42)); c.restore(); }
          forme(c,'#101214',null,0,ell(px,py,31)); }); c.restore(); }
      c.restore(); }
    /* le corselet et la tête : noirs, deux taches blanches, de grands yeux, deux antennes */
    forme(c,'#212529','#101214',4,ell(0,-118,96,44)); for(const g of [-1,1]) forme(c,'#fff',null,0,ell(g*58,-122,20,16));
    c.strokeStyle='#101214'; c.lineWidth=6; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*16,-196); c.quadraticCurveTo(g*30,-236,g*54,-246); c.stroke(); forme(c,'#101214',null,0,ell(g*56,-247,9)); }
    forme(c,'#212529','#101214',4,ell(0,-170,50,40));
    for(const g of [-1,1]){ forme(c,'#fff','#101214',2,ell(g*20,-176,13,14)); forme(c,'#101214',null,0,ell(g*20,-174,7)); forme(c,'#fff',null,0,ell(g*20+3,-177,2.5)); }
    c.strokeStyle='#fff'; c.lineWidth=3.5; c.beginPath(); c.arc(0,-160,12,.3,PI-.3); c.stroke();
    c.restore(); }

  /* ---------- le jardin : la branche des ardoises, la grande feuille sur sa tige, l'herbe et des fleurs ---------- */
  const FEUILLE={x:580,y:650,rx:330,ry:175,a:-.1}, SOLC=960;
  const JARDIN=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,SOLC); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,SOLC+10);
    c.fillStyle='#fff'; for(const [x,y,s] of [[930,450,.5],[230,410,.5]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } }
    for(let i=0;i<9;i++) forme(c,i%2?'#69db7c':'#51cf66','#2b8a3e',3,ell(60+i*125,SOLC-8,90,44));
    g=c.createLinearGradient(0,SOLC,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#51cf66'); c.fillStyle=g; c.fillRect(0,SOLC,1080,1920);
    c.strokeStyle='rgba(43,138,62,.45)'; c.lineWidth=4; for(let i=0;i<70;i++){ const x=(i*233)%1080, y=SOLC+60+(i*397)%900; c.beginPath(); c.moveTo(x,y); c.lineTo(x-6,y-18); c.moveTo(x+6,y); c.lineTo(x+10,y-16); c.stroke(); }
    for(const [x,y] of [[980,1780],[880,1850],[1030,1880],[90,1000],[1010,1010]]){ for(let k=0;k<5;k++){ const a=k*2*PI/5; forme(c,'#fff','#adb5bd',2,ell(x+Math.cos(a)*13,y+Math.sin(a)*13,9)); } forme(c,'#ffd43b','#e8590c',2,ell(x,y,8)); }
    /* l'arbre de gauche et sa grande branche, en haut */ forme(c,'#8b5a2b','#5c3317',5,boite(-30,-10,70,SOLC+20,10));
    forme(c,'#8b5a2b','#5c3317',5,d=>{ d.moveTo(30,30); d.quadraticCurveTo(500,18,1060,40); d.lineTo(1060,62); d.quadraticCurveTo(500,44,30,62); d.closePath(); });
    for(const [x,y] of [[300,30],[700,34],[1000,40]]) forme(c,'#69db7c','#2b8a3e',3,ell(x,y-18,34,18,-.3));
    /* la tige et la grande feuille */ c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=22; c.beginPath(); c.moveTo(330,SOLC+6); c.quadraticCurveTo(300,840,262,700); c.stroke(); c.strokeStyle='#51cf66'; c.lineWidth=12; c.stroke();
    const {x,y,rx,ry,a}=FEUILLE; c.save(); c.translate(x,y); c.rotate(a); forme(c,'#51cf66','#2b8a3e',6,d=>{ d.moveTo(-rx,0); d.quadraticCurveTo(-rx*.4,-ry*1.25,rx,0); d.quadraticCurveTo(-rx*.4,ry*1.25,-rx,0); d.closePath(); });
    /* nervures : rentrées dans la feuille (bout à 70 % de sa demi-hauteur locale) et clippées par son contour */
    const gvDemi=X=>{ let lo=0,hi=1; for(let i=0;i<30;i++){ const t=(lo+hi)/2, xt=-rx*(1-t)*(1-t)-0.8*rx*t*(1-t)+rx*t*t; if(xt<X) lo=t; else hi=t; } const t=(lo+hi)/2; return 2.5*ry*t*(1-t); };
    c.save(); c.beginPath(); c.moveTo(-rx,0); c.quadraticCurveTo(-rx*.4,-ry*1.25,rx,0); c.quadraticCurveTo(-rx*.4,ry*1.25,-rx,0); c.closePath(); c.clip();
    c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.beginPath(); c.moveTo(-rx+10,0); c.lineTo(rx-20,0); c.stroke(); c.lineWidth=3.5; for(let k=1;k<6;k++){ const u=-rx+k*rx*.32, L=Math.min(90,(rx-30-u)*.75), he=gvDemi(u+L)*.7; for(const g of [-1,1]){ c.beginPath(); c.moveTo(u,0); c.quadraticCurveTo(u+L*.45,g*he*.55,u+L,g*he); c.stroke(); } }
    c.restore();
    forme(c,'rgba(255,255,255,.18)',null,0,ell(-rx*.2,-ry*.4,rx*.45,ry*.18,-.1)); c.restore(); },true);
  const POSE={x:580,y:652,s:1}, DEP=[1330,300] /* 25/12 relecture 66 n°9 : elle s'envole par le bord DROIT, sous la branche des ardoises (jamais devant elle) */, DROITE=[1360,520];

  /* ---------- la coccinelle à l'instant T : où elle est, ses élytres, ses ailes ---------- */
  function coccinelle(T){ const fini=T>=f;
    if(fini) return {x:POSE.x,y:POSE.y,a:0,vol:false};
    if(T<q){ /* elle arrive (0,6 → 2,0), élytres levées (aucun point visible) ; elle les referme juste avant « points » (coup d'œil d'environ 3 s) ;
         à « ouvre », elle les rouvre ; à « s'envoler », elle part en haut à droite */
      const ferme=1-passe(T,tPts0-.5,tPts0-.05);
      if(T<2.0){ const u=douxE(entreE(T,.6,2.0)); return {x:mel(DROITE[0],POSE.x,u),y:mel(DROITE[1],POSE.y,u)-30*Math.sin(u*PI*2)*(1-u),a:ferme,vol:u<1,rot:-.9*(1-u)}; }
      const a=Math.max(ferme,passe(T,tOuv0-.05,tOuv0+.45)); if(T<tEnv0) return {x:POSE.x,y:POSE.y,a,vol:T<2.3||T>=tOuv0};
      const u=douxE(entreE(T,tEnv0,tEnv0+1.3)); return {x:mel(POSE.x,DEP[0],u)+30*Math.sin(u*PI*3),y:mel(POSE.y,DEP[1],u),a:1,vol:true,rot:.5*u}; }
    /* la réponse : elle revient par la droite, sous les ardoises, à « Bzzz », se pose à « revoilà » */
    if(T>=r&&T>=tBzzz-.1){ const u=douxE(entreE(T,tBzzz-.1,tRev+.1)); return {x:mel(DROITE[0],POSE.x,u),y:mel(DROITE[1],POSE.y,u)-26*Math.sin(u*PI*2)*(1-u),a:1-passe(T,tRev+.05,tRev+.55),vol:u<1,rot:-.9*(1-u)}; }
    return null; }

  /* ---------- le nuage de pensée : Ti Margo se souvient (la réponse, jusqu'à « Bzzz ») ---------- */
  const NU={x:560,y:650,s:.9};   /* le nuage : de y 360 à 940 (au-dessus de la carte, sous les pastilles) */
  function nuageVC(c,z){ if(z<=0) return; c.save(); c.globalAlpha*=Math.min(1,z); c.fillStyle='rgba(0,0,0,.12)';
    const bosses=[[-290,-60,120],[-170,-170,120],[0,-180,125],[170,-170,120],[300,-60,115],[290,90,115],[150,170,120],[-20,175,120],[-180,165,120],[-300,80,110],[0,0,230]];
    for(const [dx,dy,rr] of bosses){ c.beginPath(); c.arc(NU.x+dx+6,NU.y+dy+8,rr,0,7); c.fill(); }
    c.fillStyle='#fff'; c.strokeStyle='#91a7ff'; c.lineWidth=6; for(const [dx,dy,rr] of bosses){ c.beginPath(); c.arc(NU.x+dx,NU.y+dy,rr,0,7); c.stroke(); } for(const [dx,dy,rr] of bosses){ c.beginPath(); c.arc(NU.x+dx,NU.y+dy,rr-3,0,7); c.fill(); }
    for(const [x,y,rr] of [[316,968,26],[262,1040,18],[228,1096,12]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- les ardoises (pendues à la branche) ---------- */
  const AW=240, AH=140, XS=[190,540,890], YS=150;
  function ardoiseVC(c,x,y,n,{z=1,l=0,pale=0}={}){ if(z<=0) return; c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*AW*.32,52); c.lineTo(x+g*AW*.32,y-AH/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=26; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-AW/2-4,-AH/2-4,AW+8,AH+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-AW/2,-AH/2,AW,AH,14)); forme(c,'#2f3e46','#1d262b',3,boite(-AW/2+15,-AH/2+15,AW-30,AH-30,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*AW*.32,-AH/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 100px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,5); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-AW/2-3,-AH/2-3,AW+6,AH+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgVC=n=>`<svg width="330" height="186" viewBox="0 0 330 186" style="display:block"><rect x="50" y="8" width="230" height="170" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="65" y="23" width="200" height="140" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="99" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="112" fill="#fff">${n}</text></svg>`;
  const ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:AW,r:AW/AH})), O={dirs:[PI/2,PI/2,PI/2]};

  function dessiner(T){ const c=K.fond; JARDIN(c);
    const enQ=T>=q, enR=T>=r, fini=T>=f;
    /* l'accroche : les quatre points s'allument à « points noirs » */
    const C=coccinelle(T);
    if(C){ const l0=!enQ?lumGF(T,tPts0-.1,tDos0+.9):0; coccinelleVC(c,C.x,C.y,POSE.s,{a:C.a,bat:C.vol?T*40:0,l:[l0,l0,l0,l0],rot:C.rot||0}); }
    /* la réponse : le nuage de pensée, la coccinelle dedans ; les deux du haut, puis les deux du bas */
    if(enR&&!fini){ const z=zoom(T,r+.35,.35)*(1-passe(T,tBzzz-.15,tBzzz+.3)); if(z>0){ c.save(); c.translate(NU.x-60,NU.y+250); c.scale(.92*Math.min(1,z),.92*Math.min(1,z)); /* .92 : le haut du nuage à ~60 px de la pastille B (relecture 66 n°4) */ c.translate(-(NU.x-60),-(NU.y+250)); nuageVC(c,1);
        const lt=Math.max(lumGF(T,tQuatR-.1,tCarR+1),lumGF(T,tCoupR-.1,tCoupR+1)), lh=lumGF(T,tDeuxH-.1,tDeuxH+1), lb=lumGF(T,tDeuxB-.1,tDeuxB+1), ct=passe(T,tQuatR-.08,tQuatR+.12);
        coccinelleVC(c,NU.x-30,NU.y+20,NU.s,{l:[Math.max(lt,lh),Math.max(lt,lh),Math.max(lt,lb),Math.max(lt,lb)],cpt:[ct,ct,ct,ct]});
        if(T>=tQuatR) bulleNbGS(c,NU.x-290,NU.y-130,4,{r:50,z:Math.min(z,zoom(T,tQuatR,.3)),lueur:lt});
        const yH=NU.y+20+(PTS[0][1]+28-28)*NU.s, yB=NU.y+20+PTS[2][1]*NU.s;
        if(T>=tDeuxH) bulleNbGS(c,NU.x+230,yH,2,{r:38,z:Math.min(z,zoom(T,tDeuxH,.3)),lueur:lh});
        if(T>=tDeuxB) bulleNbGS(c,NU.x+230,yB,2,{r:38,z:Math.min(z,zoom(T,tDeuxB,.3)),lueur:lb}); c.restore(); } }
    if(enQ&&!fini){ const [,,L,tOk,bonne]=K.Qs[0];
      XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseVC(c,x,YS,T>=noms[k]?[5,4,3][k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
      K.pastilles(c,T,0,ANCRES,O); } }

  /* ---------- Ti Margo : les gestes du socle (corrigés le 23/12) ---------- */
  const GRAND={x:330,sol:1790,ech:200,ry:.05}, PETIT={x:160,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:PETIT;
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), enQ=T>=q&&T<f; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T<acc+1.4) g.salut(T-acc,1.4); else if(enQ) T<r?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=-1.2; scene.taille=.6; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.76; cam.d=9.2; cam.e=.04; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:f,choix:[5,4,3].map((n,i)=>[ardoiseSvgVC(n),noms[i]])});
  /* la miniature : la feuille, la coccinelle qui s'envole, élytres levées vues par en dessous (aucun point visible : aucune réponse), un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(40,-360); JARDIN(c);
    coccinelleVC(c,690,610,.72,{a:1.15,bat:1,dessous:true,rot:.35}); c.restore(); demandeCT(c,250,150,62,1); }
  miniShortGS(outils,q-.3,`Combien de points${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:"La coccinelle s'envole",ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,jouer };
};
