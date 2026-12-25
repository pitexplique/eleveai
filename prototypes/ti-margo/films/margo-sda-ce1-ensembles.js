/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 — SHORT 19 : « Où va l'abeille ? » (micro ce1_tri_ensembles), 25/12/2026.
   Série « 16 micros sans vidéo », script § 05 validé par Frédéric le 25/12. Voix : manim/voix/margo-sda-ce1-ensembles-short.json.
   Deux cercles qui se croisent : « volent » (bleu, à gauche) et « six pattes » (orange, à droite). La fourmi (vue de dessus, six pattes) dans « six pattes » seulement,
   le pigeon dans « volent » seulement. Q : l'abeille vole et a six pattes → B (au milieu) ; elle y vole à la réponse.
   Commentaire : l'escargot, à côté des cercles, avec un « ? » (pas de réponse à l'écran). Ceinture blanche. Dessins locaux (suffixe En19).
   ============================================================ */

/* LA FOURMI vue de dessus, la tête vers le haut : ses six pattes bien écartées (trois de chaque côté) */
function fourmiEn19(c,x,y,s=1,{T=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#212529'; c.lineWidth=6;
  for(const sg of [-1,1]) for(const [y0,ang] of [[-12,-.7],[2,0],[16,.7]]){ c.beginPath(); c.moveTo(sg*8,y0); c.lineTo(sg*34,y0+ang*22); c.lineTo(sg*56,y0+ang*46+10); c.stroke(); }
  c.fillStyle='#5c2d0e'; c.beginPath(); c.ellipse(0,46,20,30,0,0,7); c.fill();
  c.fillStyle='#7a3b12'; c.beginPath(); c.ellipse(0,2,13,20,0,0,7); c.fill();
  c.fillStyle='#5c2d0e'; c.beginPath(); c.arc(0,-34,17,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*6,-48); c.quadraticCurveTo(sg*14,-70,sg*30,-74); c.stroke(); }
  c.fillStyle='#fff'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*7,-38,4,0,7); c.fill(); }
  c.restore(); }
/* L'ABEILLE vue de dessus, la tête vers le haut : six pattes, deux ailes qui battent (ail = 0 → 1) */
function abeilleEn19(c,x,y,s=1,{T=0,bat=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#212529'; c.lineWidth=5;
  for(const sg of [-1,1]) for(const [y0,ang] of [[-6,-.6],[6,.1],[18,.8]]){ c.beginPath(); c.moveTo(sg*10,y0); c.lineTo(sg*32,y0+ang*20); c.lineTo(sg*48,y0+ang*40+12); c.stroke(); }
  c.fillStyle='#fab005'; c.beginPath(); c.ellipse(0,44,24,34,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const dy of [30,48,64]){ c.fillRect(-23,dy,46,8); }
  c.fillStyle='#f59f00'; c.beginPath(); c.ellipse(0,4,16,18,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-24,14,0,7); c.fill();
  c.lineWidth=3; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*5,-36); c.quadraticCurveTo(sg*10,-54,sg*22,-58); c.stroke(); }
  const a=bat?Math.sin(T*40)*.35:0;
  c.fillStyle='rgba(208,235,255,.85)'; c.strokeStyle='#74c0fc'; c.lineWidth=3;
  for(const sg of [-1,1]){ c.save(); c.translate(sg*10,0); c.rotate(sg*(-.5+a)); c.beginPath(); c.ellipse(sg*30,-18,32,17,sg*.2,0,7); c.fill(); c.stroke(); c.restore(); }
  c.restore(); }
/* LE PIGEON de profil, posé (deux pattes), tourné vers la droite */
function pigeonEn19(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.strokeStyle='#e8590c'; c.lineWidth=5; for(const px of [-6,12]){ c.beginPath(); c.moveTo(px,-30); c.lineTo(px,0); c.lineTo(px+10,2); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(-40,-60); c.lineTo(-80,-46); c.lineTo(-74,-34); c.closePath(); c.fill();
  c.fillStyle='#adb5bd'; c.beginPath(); c.ellipse(0,-58,48,30,-.15,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.ellipse(-10,-62,30,15,-.2,0,7); c.fill(); c.fillStyle='#495057'; c.fillRect(-26,-62,10,8); c.fillRect(-10,-64,10,8);
  c.fillStyle='#2b8a3e'; c.beginPath(); c.ellipse(34,-80,16,18,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(42,-100,17,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(56,-102); c.lineTo(70,-96); c.lineTo(56,-92); c.closePath(); c.fill();
  c.fillStyle='#fd7e14'; c.beginPath(); c.arc(48,-104,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(48,-104,2.5,0,7); c.fill();
  c.restore(); }
/* L'ESCARGOT de profil, tourné vers la droite */
function escargotEn19(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#e9c46a'; c.beginPath(); c.moveTo(-60,0); c.lineTo(52,0); c.quadraticCurveTo(70,-4,66,-34); c.lineTo(48,-34); c.quadraticCurveTo(40,-14,-50,-14); c.closePath(); c.fill();
  c.strokeStyle='#e9c46a'; c.lineWidth=5; c.beginPath(); c.moveTo(58,-32); c.lineTo(66,-62); c.moveTo(64,-32); c.lineTo(80,-56); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(66,-64,5,0,7); c.arc(81,-58,5,0,7); c.fill();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(-6,-50,42,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=5; c.beginPath(); for(let k=0;k<=60;k++){ const a=k*.22, r=4+k*.6; const px=-6+Math.cos(a)*r, py=-50+Math.sin(a)*r; k?c.lineTo(px,py):c.moveTo(px,py); } c.stroke();
  c.restore(); }
function cerclesEn19(c,B,J,r,{zb=1,zj=1,lb=0,lj=0,lm=0}={}){ c.save(); const rond=(P)=>{ c.beginPath(); c.arc(P[0],P[1],r,0,7); };
  c.fillStyle='rgba(116,192,252,.25)'; if(zb>0){ rond(B); c.fill(); } c.fillStyle='rgba(255,169,77,.25)'; if(zj>0){ rond(J); c.fill(); }
  if(lb>0){ c.fillStyle=`rgba(116,192,252,${.4*lb})`; rond(B); c.fill(); } if(lj>0){ c.fillStyle=`rgba(255,169,77,${.45*lj})`; rond(J); c.fill(); }
  if(lm>0){ c.save(); rond(B); c.clip(); c.fillStyle=`rgba(140,233,154,${.6*lm})`; rond(J); c.fill(); c.restore(); }
  c.lineWidth=9; if(zb>0){ c.strokeStyle='#4dabf7'; rond(B); c.stroke(); } if(zj>0){ c.strokeStyle='#ff922b'; rond(J); c.stroke(); } c.restore(); }

FILMS['ensembles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.815,'01-question':16.195,'01b-reponse':9.2,'02-commentaire':5.465,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:42px!important;min-height:76px;line-height:1.08;margin:5px 2px!important;} #carte .q{font-size:48px!important;} body.repEn19 #carte .q{font-size:40px!important;line-height:1.05;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDeux0=m0('deux'), tVol0=m0('volent'), tSix0=m0('six'), tFou0=m0('fourmi'), tPig0=m0('pigeon');
  const mq=(w,n=1)=>mot('01-question',w,n), tAb=mq("l'abeille"), tVoleQ=mq('vole'), tSixQ=mq('six');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tVoleR=mr('vole'), tSixR=mr('six'), tMil=mr('milieu'), tFois=mr('fois'), tBz=mr('Bzzz');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToi=mc('toi'), tEsc=mc("l'escargot"), tOu=mc('où'), tRep=mc('Réponds');
  const lettreT=(clip,l)=>{ const W=window.CUES['ensembles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const finTitre=tDeux0-.08;
  const BLEU='#1864ab', ORANGE='#d9480f', ROUGE='#c92a2a', VERT='#2b8a3e';
  const CB=[370,370], CJ=[690,370], R=250, ATT=[530,75], MIL=[530,370];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<finTitre){ tab.maj(); return; }
    const enR=T>=r&&T<com, apresR=T>=r;
    const zb=T>=tDeux0?Math.min(1,(T-tDeux0)/.4):0;
    cerclesEn19(c,CB,CJ,R,{zb,zj:zb,lb:enR&&T>=tVoleR&&T<tSixR?1:0,lj:enR&&T>=tSixR&&T<tMil?1:0,lm:enR&&T>=tMil?1:0});
    if(T>=tVol0) etiquetteME(c,'volent',220,62,44,{z:zoom(T,tVol0,.45),coul:BLEU,lueur:enR&&T>=tVoleR&&T<tSixR?1:0});
    if(T>=tSix0) etiquetteME(c,'six pattes',840,62,44,{z:zoom(T,tSix0,.45),coul:ORANGE,lueur:enR&&T>=tSixR&&T<tMil?1:0});
    if(T>=tFou0) fourmiEn19(c,850,350,1.25*Math.min(1.1,zoom(T,tFou0,.4)));
    if(T>=tPig0) pigeonEn19(c,255,440,1.35*Math.min(1.1,zoom(T,tPig0,.4)));
    /* l'abeille : en haut pendant la question, au milieu à la réponse (elle y vole) */
    if(T>=tAb){ const u=apresR?douxE(entreE(T,tMil-.3,tMil+.9)):0, P=[ATT[0],ATT[1]+(MIL[1]-ATT[1])*u];
      abeilleEn19(c,P[0],P[1]-20,(.8+.15*u)*Math.min(1.1,zoom(T,tAb,.4)),{T,bat:(u>0&&u<1)||(apresR&&T>=tBz&&T<tBz+1.2)}); }
    if(T>=com){ escargotEn19(c,960,705,1.1*Math.min(1.1,zoom(T,tEsc,.4)));
      if(T>=tRep) etiquetteME(c,`Réponds en commentaire${NBSP}!`,500,672,42,{z:zoom(T,tRep,.45),coul:ROUGE});
      else if(T>=tOu) etiquetteME(c,`et l'escargot, où va-t-il${NBSP}?`,500,672,44,{z:zoom(T,tOu,.45),coul:ORANGE});
      else if(T>=tToi) etiquetteME(c,`À toi${NBSP}!`,500,672,50,{z:zoom(T,tToi,.45),coul:ROUGE}); }
    else if(enR&&T>=tFois) etiquetteME(c,'dans les deux à la fois',530,670,44,{z:zoom(T,tFois,.45),coul:VERT,lueur:1});
    else if(!apresR&&T>=q){ if(T>=tSixQ) etiquetteME(c,'elle vole, elle a six pattes',530,670,44,{z:zoom(T,tSixQ,.45),coul:ORANGE}); else if(T>=tVoleQ) etiquetteME(c,'elle vole',530,670,44,{z:zoom(T,tVoleQ,.45),coul:BLEU}); }
    tab.maj(); }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd(`Où va l'abeille${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Elle vole, et elle a six pattes :'),rd('elle va au milieu,'),rd('dans les deux cercles à la fois.')];

  const svg=`<svg width="330" height="250" viewBox="0 0 330 250"><circle cx="120" cy="140" r="95" fill="rgba(116,192,252,.3)" stroke="#4dabf7" stroke-width="8"/><circle cx="215" cy="140" r="95" fill="rgba(255,169,77,.3)" stroke="#ff922b" stroke-width="8"/>`+
    `<text x="165" y="48" font-size="64" text-anchor="middle">🐝</text><text x="300" y="70" font-family="Segoe UI" font-weight="900" font-size="80" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,`Où va<br>l'abeille${NBSP}?`,svg);
  return { clips,FIN,titre:"Où va l'abeille ?",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:lettreT('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['dehors',lettreT('01-question','A')-q,tq('dehors')],['au milieu',lettreT('01-question','B')-q,tq('milieu')],['dans le cercle des animaux<br>qui volent, seulement',lettreT('01-question','C')-q,tq('seulement')]],
      tete:[[r+.1,'Réponse '],[lettreT('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repEn19',T>=r&&T<com); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tMil?g.fier():g.montre(); }
      else if(T<f){ T<tRep?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
