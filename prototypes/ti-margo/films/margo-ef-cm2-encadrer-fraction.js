/* ============================================================
   Série Ti Margo, entiers et fractions CM2 (lot 1 de la fin du CM2) — SHORT 06 : « La tortue géante » (micro fraction_encadrer), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ef-cm2-encadrer-fraction-short.json.
   1 pas = 1/3 de mètre ; 14 pas = 14/3 m. Entre : A 14 et 15, B 3 et 4, C 4 et 5 → C (14 ÷ 3 = 4, reste 2 ; 14/3 = 4 + 2/3).
   À toi : 20 pas. Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe EF06). Ceinture blanche.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou [haut, bas] (fraction EMPILÉE), couleur?], …] ;
   réduite pour tenir dans maxW ; fond = null → à la craie, sans carton ; gauche = x est le bord gauche ; barre = l'instant où un trait rouge la barre ; 6e élément d'une fraction = l'instant où son dénominateur est entouré */
function formuleEF06(c,T,parts,x,y,taille,{coul=null,fond='#fff9db',lueur=0,maxW=2000,gauche=false,barre=1e9}={}){ if(T<parts[0][0]) return; c.save(); coul=coul||(fond?'#212529':CRAIE.blanc);
  const large=(p,t)=>{ if(Array.isArray(p)){ c.font=`800 ${t*.84}px "Segoe UI"`; return Math.max(c.measureText(String(p[0])).width,c.measureText(String(p[1])).width)+t*.5; } c.font=`800 ${t}px "Segoe UI"`; return c.measureText(p).width; };
  let ws=parts.map(p=>large(p[1],taille)), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,maxW/(W+(fond?taille*.8:0)));
  if(k<1){ taille*=k; ws=parts.map(p=>large(p[1],taille)); W=ws.reduce((a,b)=>a+b,0); }
  const fr=parts.some(p=>Array.isArray(p[1])), w=W+taille*.8, h=taille*(fr?2.35:1.45); if(gauche) x+=W/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-12,y-h/2-12,w+24,h+24,taille*.4); c.fill(); }
  if(fond){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ const co=p[2]||coul;
      if(Array.isArray(p[1])){ const xm=xx+ws[i]/2, t=taille*.84; ecrire(c,String(p[1][0]),xm,y-t*.6,t,p[3]||co); ecrire(c,String(p[1][1]),xm,y+t*.68,t,p[4]||co);
        c.strokeStyle=co; c.lineWidth=Math.max(4,t*.09); c.lineCap='round'; c.beginPath(); c.moveTo(xm-ws[i]/2+taille*.16,y); c.lineTo(xm+ws[i]/2-taille*.16,y); c.stroke();
        if(p[5]&&T>=p[5]){ c.strokeStyle='#4dabf7'; c.lineWidth=Math.max(5,taille*.08); c.beginPath(); c.arc(xm,y+t*.66,t*.62,0,7); c.stroke(); } }
      else ecrire(c,p[1],xx,y+taille*.04,taille,co,'left'); }
    xx+=ws[i]; });
  if(T>=barre){ const u=Math.min(1,(T-barre)/.4), a=x-w/2+10, b=y+h*.3; c.strokeStyle='#e03131'; c.lineWidth=Math.max(7,taille*.13); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); c.lineTo(a+(w-20)*u,b-h*.6*u); c.stroke(); }
  c.restore(); return {w,h}; }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqEF06(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une TORTUE GÉANTE de côté, tournée vers la droite : (x, yBas) = sous le ventre ; ≈ 470 × 270 px à s = 1 ; T fait avancer les pattes (marche = 0 : immobile) */
function tortueEF06(c,x,yBas,s,T=0,marche=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const a=marche*Math.sin(T*3)*.2, P='#8a9a5b', PB='#56632f';
  c.strokeStyle=PB; c.lineWidth=5; c.fillStyle='#75854a'; for(const [px,d] of [[-92,-a],[112,a]]){ c.save(); c.translate(px,-86); c.rotate(d); c.beginPath(); c.roundRect(-27,0,54,84,16); c.fill(); c.stroke(); c.restore(); }
  c.fillStyle=P; c.beginPath(); c.moveTo(-176,-96); c.quadraticCurveTo(-214,-88,-220,-62); c.quadraticCurveTo(-190,-66,-168,-74); c.closePath(); c.fill(); c.stroke();
  const n=4*Math.sin(T*1.5); c.beginPath(); c.moveTo(150,-124); c.quadraticCurveTo(212,-130,222,-196+n); c.lineTo(262,-184+n); c.quadraticCurveTo(252,-92,160,-74); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(254,-206+n,44,33,.08,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(266,-214+n,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(268,-217+n,2.5,0,7); c.fill(); c.lineWidth=4; c.beginPath(); c.moveTo(292,-196+n); c.quadraticCurveTo(272,-188+n,258,-194+n); c.stroke(); c.lineWidth=5;
  c.fillStyle=P; for(const [px,d] of [[-132,a],[146,-a]]){ c.save(); c.translate(px,-90); c.rotate(d); c.beginPath(); c.roundRect(-30,0,60,90,18); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; for(const u of [-16,0,16]){ c.beginPath(); c.arc(u,84,6,Math.PI,0); c.fill(); } c.restore(); c.fillStyle=P; }
  c.fillStyle='#7a6a3a'; c.strokeStyle='#463b18'; c.lineWidth=6; c.beginPath(); c.moveTo(-190,-88); c.quadraticCurveTo(-176,-272,0,-274); c.quadraticCurveTo(176,-272,186,-92); c.quadraticCurveTo(0,-62,-190,-88); c.closePath(); c.fill(); c.stroke();
  c.save(); c.clip(); c.strokeStyle='#463b18'; c.lineWidth=5; c.fillStyle='#9a8748'; for(const [u,v,r] of [[0,-200,50],[-96,-170,42],[96,-170,42],[-46,-106,34],[48,-106,34],[-150,-112,30],[150,-112,30]]){ c.beginPath(); for(let k=0;k<6;k++){ const g=k*Math.PI/3+.52; k?c.lineTo(u+r*Math.cos(g),v+r*Math.sin(g)*.82):c.moveTo(u+r*Math.cos(g),v+r*Math.sin(g)*.82); } c.closePath(); c.fill(); c.stroke(); } c.restore();
  c.restore(); }
/* La prairie */
function prairieEF06(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(240,330,460,130,0,Math.PI,0); c.fill(); c.beginPath(); c.ellipse(860,330,480,100,0,Math.PI,0); c.fill();
  c.fillStyle='#69db7c'; c.fillRect(0,320,1056,400); c.strokeStyle='#37b24d'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<46;k++){ const x=(k*173)%1056, y=350+(k*67)%360, d=3*Math.sin(T*2+k); c.beginPath(); c.moveTo(x,y); c.lineTo(x-6+d,y-17); c.moveTo(x,y); c.lineTo(x+7+d,y-15); c.stroke(); } }

FILMS['encadrer-fraction']=function(outils){
  const NBSP='\u00A0', DUR={'00-accroche':7.96,'01-question':17.14,'01b-reponse':10.7,'02-commentaire':6.59,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:110px;font-size:54px!important;} 
    .frEF06{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.94em;}
    .frEF06 span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frEF06 span:last-child{padding-top:2px;}`; document.head.append(css);

  /* l'instant du k-ième mot dit dans chaque clip */
  const m00=(w,k=1)=>mot('00-accroche',w,k),
    m01=(w,k=1)=>mot('01-question',w,k),
    m01b=(w,k=1)=>mot('01b-reponse',w,k),
    m02=(w,k=1)=>mot('02-commentaire',w,k);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529';
  const et=(c,T,t,txt,x,y,taille,coul,o)=>etiqEF06(c,T,t,txt,x,y,taille,coul,o), fo=(c,T,parts,x,y,taille,o)=>formuleEF06(c,T,parts,x,y,taille,o);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* le chemin : n pas égaux, un bâton par pas ; la tortue avance (pas = fraction de pas faits) */
  const chemin=(c,T,n,fait,y)=>{ const x0=70, l=916/n; c.fillStyle='#e9d8a6'; c.fillRect(x0-40,y,996,40); for(let i=0;i<=n;i++){ c.strokeStyle=i<=fait?'#d9480f':'#a08a50'; c.lineWidth=i<=fait?8:5; c.beginPath(); c.moveTo(x0+i*l,y+2); c.lineTo(x0+i*l,y+38); c.stroke(); } return i=>x0+i*l; };
  const finTitre=m00('Je')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<r||T>=com){ prairieEF06(c,T); const co=T>=com;
      if(T<q){ const u=entreE(T,m00('chaque'),m00('avance')+.8), X=chemin(c,T,6,T>=m00('chaque')?2+u:2,600); tortueEF06(c,X(2+u)-20,600,1.25,T,T<m00('mètre')+1?1:0);
        fo(c,T,[[m00('pas'),'1 pas'],[m00('avance'),' = '],[m00("d'un"),[1,3],ORANGE],[m00('mètre'),' de mètre']],528,120,68,{lueur:T>=m00('mètre')?1:0}); }
      else { const n=co?20:14, ta=co?m02('vingt'):m01('fait'), tb=co?m02('est')+.6:m01('mètre'), u=n*entreE(T,ta,tb), X=chemin(c,T,n,u,484);
        const s=.82; tortueEF06(c,130+(X(n)-190-130)*u/n,484,s,T,u>0&&u<n?1:0);
        if(co){ et(c,T,m02('toi'),`À toi${NBSP}!`,190,70,58,ORANGE); fo(c,T,[[m02('vingt'),'20 pas'],[m02('pas'),' = '],[m02('pas'),[20,3],ORANGE,ORANGE,BLEU],[m02('pas'),' m']],650,130,64); }
        else fo(c,T,[[m01('quatorze'),'14 pas'],[m01('quatorze',2),' = '],[m01('quatorze',2),[14,3],ORANGE,ORANGE,BLEU],[m01('mètre'),' m']],528,120,68);
        et(c,T,co?m02('entre'):m01('Entre'),`entre quels nombres de mètres${NBSP}?`,528,620,52,ROSE,{lueur:1}); }
      tab.maj(); return; }
    /* la réponse : 14 ÷ 3 = 4, reste 2 ; la droite graduée en tiers */
    ardoise(c); const L={}; for(let k=0;k<=6;k++) L[k*3]=String(k); const tF=m01b('tiers'), X=droiteNA(c,T,60,996,200,18,{ecrits:L,taille:50,pasLueur:i=>i>=12&&i<15&&T>=tF+.5?.8:0,lueurs:{12:T>=tF+.5?1:0,15:T>=tF+.5?1:0}});
    const u=14*entreE(T,r+.2,m01b('trois')); c.strokeStyle='#ff922b'; c.lineWidth=10; c.beginPath(); c.moveTo(X(0),200); c.lineTo(X(u),200); c.stroke(); c.fillStyle='#ff922b'; c.beginPath(); c.arc(X(u),200,14,0,7); c.fill(); tortueEF06(c,Math.max(110,X(u)-58),180,.56,T,u<14?1:0);
    fo(c,T,[[m01b('Quatorze'),'14'],[m01b('divisé'),' ÷ 3'],[m01b('quatre'),' = 4, '],[m01b('reste'),'reste 2',ORANGE]],528,338,60);
    fo(c,T,[[m01b('quatre',2),[14,3]],[m01b('quatre',2),' = 4'],[m01b('deux',2),' + '],[m01b('deux',2),[2,3],ORANGE]],282,456,56);
    fo(c,T,[[tF+.5,'4',VERT],[tF+.5,' < '],[tF+.5,[14,3]],[tF+.5,' < '],[tF+.5,'5',VERT]],774,456,56,{lueur:1});
    et(c,T,m01b('A'),'✗ A : des pas, pas des mètres',528,566,42,ROUGE); et(c,T,m01b('B'),'✗ B : un mètre oublié',528,644,42,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Elle fait quatorze pas :'),qd('quatorze tiers de mètre.'),qd('Entre quels nombres'),qd(`de mètres${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:m01b('C')-r,
    phrase:phraseQ,pause:pauseQ,
    choix:[['14 et 15',m01('A')-q,m01('quatorze',3)-q],['3 et 4',m01('B')-q,m01('trois')-q],['4 et 5',m01('C')-q,m01('quatre',2)-q]],
    tete:[[r+.1,'Réponse '],[m01b('C'),'C !']],reponse:[phraseE('entre 4 m et 5 m',Array(6).fill(m01b('tiers')+.5))],suite:[] };

  poserMiniature(outils,q-.3,'Encadrer<br>une fraction',ardoiseMini([['14 tiers','#ffd43b'],[`entre ?`]]));
  return { clips,FIN,titre:"La tortue géante",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<m02('Réponds')?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
