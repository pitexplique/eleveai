/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 08 : « Les coquillages de la plage » (notion « Comparer des quantités »,
   micro gs_quantite_comparer : comparer en comptant), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-comparer-short.json.
   Deux enfants, deux seaux renversés : six coquillages serrés devant le seau rouge, cinq écartés devant le seau bleu.
   Q : qui a le plus de coquillages ? A seau rouge, B seau bleu, C deux mains qui tapent → A.
   Réponse : on compte chaque côté (une bulle au-dessus de chaque tas) ; six vient après cinq. Parents : sept puis quatre.
   GRANDS DESSINS (16/12 au soir) : grands coquillages, la bulle au bout de chaque rangée.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */

FILMS['comparer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.26,'01-question':16.16,'01b-reponse':35.65,'02-commentaire':10.215,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const compte=(mf,mots,rangs,e0)=>{ const d=mots.map((w,k)=>mf(w,rangs[k])); return [d,d.map((t,k)=>k===0?t-.55:mf('encore',e0+k-1))]; };
  const m0=(w,k=1)=>mot('00-accroche',w,k), tPlage0=m0('plage'), tEnfants0=m0('enfants'), tCoquillages0=m0('coquillages'), tSeau0=m0('seau');
  const mq=(w,k=1)=>mot('01-question',w,k), tQuiQ=mq('Qui'), tCoqQ=mq('coquillages'), tCompteQ=mq('Compte-les');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tRouge=mr('rouge'), tBleu=mr('bleu'), tSixF=mr('six',2), tApres=mr('après'), tPlus=mr('plus'), tRougeF=mr('rouge',2);
  const [ditsR,touchR]=compte(mr,['un','deux','trois','quatre','cinq','six'],[1,1,1,1,1,1],1);
  const [ditsB,touchB]=compte(mr,['un','deux','trois','quatre','cinq'],[7,2,2,2,2],6);
  const tCinqF=mr('cinq',3);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tSeptC=mc('sept'), tQuatreC=mc('quatre'), tDemandez=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tPlage0-.3;

  /* ---------- dessins locaux (suffixe CO) ---------- */
  function plageCO(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    if(T<q||window.MINI){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,60,44,0,7); c.fill(); } /* pas de soleil près des bulles */
    c.fillStyle='#4dabf7'; c.fillRect(-200,110,1456,90);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=4; c.beginPath(); for(let x=-40;x<=1100;x+=20){ const y=200+6*Math.sin(x/50+T*1.5); x===-40?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
    c.fillStyle='#ffe8a1'; c.fillRect(-200,204,1456,600);
    c.fillStyle='rgba(201,150,60,.25)'; for(let k=0;k<36;k++){ c.beginPath(); c.arc((k*173)%1060,230+(k*97)%480,3,0,7); c.fill(); } }
  /* un seau de plage : (x, yBas) ; a = penché (renversé ≈ 1.4) */
  function seauCO(c,x,yBas,w,coul,{a=0,lueur=0}={}){ c.save(); c.translate(x,yBas); c.rotate(a);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-w*.4,w*.85,w*.7,0,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-w/2,-w*.8); c.lineTo(w/2,-w*.8); c.lineTo(w*.38,0); c.lineTo(-w*.38,0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-w*.8,w*.45,Math.PI,0); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-w*.3,-w*.7,w*.1,w*.55); c.restore(); }
  function coqCO(c,x,y,r,coul,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='#c2255c'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,y+r*.9); c.arc(x,y,r,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-r*.3,y+r*.7,r*.6,r*.35,3); c.fill(); c.stroke();
    c.strokeStyle='rgba(194,37,92,.6)'; c.lineWidth=2; for(const a of [-1.2,-.6,0,.6,1.2]){ c.beginPath(); c.moveTo(x,y+r*.9); c.lineTo(x+Math.sin(a)*r*.95,y-Math.cos(a)*r*.95+r*.1); c.stroke(); } }

  /* rangée du haut : seau rouge et six coquillages serrés ; rangée du bas : seau bleu et cinq coquillages écartés */
  const yR=340, yB=630, CR=[0,1,2,3,4,5].map(k=>[280+k*118,yR]), CB=[0,1,2,3,4].map(k=>[280+k*174,yB]);
  const CC=['#ffc9c9','#fff3bf','#ffd8a8','#e5dbff','#ffc9c9','#d3f9d8'];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : sept, puis quatre ; « ? » */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
      if(T>=tSeptC) bulleNbGS(c,285,270,7,{r:165,z:zoom(T,tSeptC,.45)});
      if(T>=tQuatreC) bulleNbGS(c,771,270,4,{r:165,z:zoom(T,tQuatreC,.45)});
      if(T>=tDemandez) etiquetteME(c,'?',528,605,130,{z:zoom(T,tDemandez,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    plageCO(c,T);
    if(T<q){ /* l'accroche : deux enfants ramassent des coquillages, chacun son seau */
      if(T>=tEnfants0){ enfantE(c,130,640,1.75,{k:0,bras:.12}); enfantE(c,655,640,1.75,{k:1,bras:.12}); }
      if(T>=tCoquillages0) [[70,676],[250,676],[400,676],[545,676],[780,676],[960,676]].forEach(([x,y],i)=>coqCO(c,x,y,36*zoom(T,tCoquillages0+i*.12,.4),CC[i]));
      if(T>=tEnfants0){ seauCO(c,360,628,200,'#e03131',{lueur:T>=tSeau0?.7:0}); seauCO(c,890,628,200,'#1c7ed6',{lueur:T>=tSeau0?.7:0}); }
      tab.maj(); return; }
    const enR=T>=r;
    seauCO(c,50,yR+15,140,'#e03131',{a:1.35,lueur:enR&&(T>=tA&&T<tRouge+1||T>=tRougeF)?1:0});
    seauCO(c,50,yB+15,140,'#1c7ed6',{a:1.35,lueur:enR&&T>=tBleu&&T<tBleu+1?1:0});
    const lum=(x,y,l)=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.85*l})`; c.beginPath(); c.arc(x,y,60,0,7); c.fill(); } };
    CR.forEach(([x,y],i)=>lum(x,y,enR&&T>=tPlus?1:(enR&&T>=ditsR[i]&&T<tSixF?.6:0))); CB.forEach(([x,y],i)=>lum(x,y,enR&&T>=ditsB[i]&&T<tSixF?.6:0));
    CR.forEach(([x,y],i)=>coqCO(c,x,y,51,CC[i])); CB.forEach(([x,y],i)=>coqCO(c,x,y,51,CC[i]));
    if(enR) for(const [P,t] of [[CR,touchR],[CB,touchB]]) P.forEach(([x,y],i)=>{ if(T>=t[i]-.05&&T<t[i]+.55) mainToucheGS(c,x+4,y-16,.8); });
    if(enR){ const nR=nbDitGS(T,ditsR), nB=nbDitGS(T,ditsB);
      if(nR) bulleNbGS(c,955,184,nR,{r:72,z:Math.min(1.1,zoom(T,ditsR[nR-1],.45)),lueur:T>=tSixF&&T<tCinqF||T>=tPlus?1:0});
      if(nB) bulleNbGS(c,955,474,nB,{r:72,z:Math.min(1.1,zoom(T,ditsB[nB-1],.45)),lueur:T>=tCinqF&&T<tPlus?1:0});
      if(T>=tApres&&T<tPlus+1.5){ /* six vient après cinq : une flèche douce de la bulle 5 vers la bulle 6 */
        const u=entreE(T,tApres,tApres+.8), y0=474-84, y1=184+84; c.strokeStyle=c.fillStyle='#e8590c'; c.lineWidth=12; c.beginPath(); c.moveTo(955,y0); c.lineTo(955,y0+(y1+26-y0)*u); c.stroke();
        if(u>=1){ c.beginPath(); c.moveTo(955,y1-6); c.lineTo(933,y1+32); c.lineTo(977,y1+32); c.closePath(); c.fill(); } } }
    tab.maj();
  }

  const svgSeau=k=>`<svg width="90" height="90" viewBox="0 0 90 90" style="vertical-align:middle"><path d="M22 30 A23 23 0 0 1 68 30" stroke="#495057" stroke-width="4" fill="none"/><path d="M12 30 H78 L68 86 H22 Z" fill="${k}" stroke="#343a40" stroke-width="4"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#ffe8a1"/><rect width="330" height="60" rx="24" fill="#4dabf7"/>`+
    `<path d="M30 110 H96 L86 160 H40 Z" fill="#e03131" stroke="#343a40" stroke-width="4" transform="rotate(-70 63 135)"/><path d="M30 220 H96 L86 270 H40 Z" fill="#1c7ed6" stroke="#343a40" stroke-width="4" transform="rotate(-70 63 245)"/>`+
    [0,1,2,3,4,5].map(k=>`<circle cx="${130+k*30}" cy="135" r="13" fill="#ffc9c9" stroke="#c2255c" stroke-width="2"/>`).join('')+[0,1,2,3,4].map(k=>`<circle cx="${130+k*45}" cy="245" r="13" fill="#ffc9c9" stroke="#c2255c" stroke-width="2"/>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Qui en a${NBSP}le${NBSP}plus${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les coquillages de la plage',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:0,tBon:tA-r,
      phrase:[phraseP('🐚 ?',[tQuiQ,tCoqQ])],pause:[phraseP('☝️ 🐚',[tCompteQ])],
      choix:[[svgSeau('#e03131'),tq('A',2),tq('rouge')],[svgSeau('#1c7ed6'),tq('B'),tq('bleu')],[svgTape,tq('C'),tq('tapent')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[phraseP('6 🐚',[tSixF,tSixF])],suite:[] },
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
      else if(T<com){ T>=tPlus?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
