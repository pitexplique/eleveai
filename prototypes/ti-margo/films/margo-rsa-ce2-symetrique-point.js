/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 80 : « Les yeux du hibou » (micro ce2_symetrie_construire), 15/12/2026.
   Voix : manim/voix/margo-rsa-ce2-symetrique-point-short.json.
   À la tombée de la nuit, Ti Margo dessine un hibou sur un quadrillage, l'axe au milieu du bec ; l'œil gauche à 3 carreaux de l'axe.
   Q : où dessiner l'œil droit ? A à 6 carreaux de l'axe, B à 3 carreaux à la même hauteur, C à 3 carreaux plus bas → B.
   À toi : œil gauche à 4 carreaux de l'axe, combien de carreaux entre les 2 yeux ? Dessins propres à l'épisode (suffixe Hb80). Ceinture blanche.
   ============================================================ */

/* La forêt à la tombée de la nuit : ciel violet, lune, sapins */
function foretHb80E(c){ const g=c.createLinearGradient(0,-200,0,900); g.addColorStop(0,'#364fc7'); g.addColorStop(1,'#7048e8'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(1006,54,34,0,7); c.fill();
  c.fillStyle='#1b3a2f'; for(let k=0;k<12;k++){ const x=-80+k*110, h=260+(k*53)%120; c.beginPath(); c.moveTo(x,720); c.lineTo(x+60,720-h); c.lineTo(x+120,720); c.fill(); }
  c.fillStyle='#14281f'; c.fillRect(-200,700,1456,220); }
/* Le hibou dessiné sur la feuille : yeux sur la ligne yE, à xG et xD ; axe x = cx ; oeilG / oeilD de 0 (fermé ou absent) à 1 (ouvert) */
/* le hibou réduit (k) autour de (cx, yE) ; les yeux restent sur leurs croisements */
function hibouHb80(c,cx,yE,xG,xD,o={}){ const k=.86; c.save(); c.translate(cx,yE); c.scale(k,k); c.translate(-cx,-yE);
  hibouBrutHb80(c,cx,yE,cx+(xG-cx)/k,cx+(xD-cx)/k,o); c.restore(); }
function hibouBrutHb80(c,cx,yE,xG,xD,{oeilG=1,oeilD=1,cligne=0}={}){
  c.fillStyle='#a47148'; c.strokeStyle='#5c3d1e'; c.lineWidth=6;
  /* les aigrettes, la tête, le corps */
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(cx+s*150,yE-120); c.lineTo(cx+s*215,yE-200); c.lineTo(cx+s*225,yE-80); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.ellipse(cx,yE+150,200,160,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(cx,yE+10,250,150,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ddb892'; c.beginPath(); c.ellipse(cx,yE+190,120,110,0,0,7); c.fill();
  c.strokeStyle='#a47148'; c.lineWidth=4; for(let k=0;k<3;k++) for(let m=-1;m<=1;m++){ c.beginPath(); c.arc(cx+m*60,yE+150+k*44,14,.2*Math.PI,.8*Math.PI); c.stroke(); }
  /* le bec, sur l'axe */
  c.fillStyle='#f59f00'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.moveTo(cx-24,yE+40); c.lineTo(cx+24,yE+40); c.lineTo(cx,yE+92); c.closePath(); c.fill(); c.stroke();
  /* les yeux */
  for(const [x,o] of [[xG,oeilG],[xD,oeilD]]){ if(o<=0) continue;
    const ouv=o*(1-cligne); c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.arc(x,yE,54,0,7); c.fill(); c.stroke();
    if(ouv>.15){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,yE,38,38*ouv,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(x,yE,20,20*ouv,0,0,7); c.fill();
      c.fillStyle='#fff'; c.beginPath(); c.arc(x+7,yE-7*ouv,6,0,7); c.fill(); }
    else { c.strokeStyle='#5c3d1e'; c.lineWidth=7; c.beginPath(); c.arc(x,yE-8,32,.15*Math.PI,.85*Math.PI); c.stroke(); } } }

FILMS['symetrique-point']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.685,'01-question':16.175,'01b-reponse':8.94,'02-commentaire':9.145,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:44px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tHibou0=m0('hibou'), tAxe0=m0("L'axe"), tBec0=m0('bec'), tOeil0=m0('œil'), tTrois0=m0('trois');
  const mq=(w,k=1)=>mot('01-question',w,k), tDroitQ=mq('droit');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tDist=mr('distance'), tCote=mr('côté'), tHaut=mr('hauteur'), tYeux=mr('yeux');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tQuatreC=mc('quatre'), tDeuxC=mc('deux'), tReponds=mc('Réponds');
  const finTitre=tHibou0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', VIOLET='#7048e8';
  const G={x:204,y:136,s:54,cols:12,rows:8}, AXI=6, JE=5;
  const feuille=c=>{ c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(G.x-18+8,G.y-18+10,G.cols*G.s+36,G.rows*G.s+36); return quadrillageRSA(c,G,{nombres:false,depart:0,lw:2}); };
  /* les carreaux comptés sur la ligne des yeux, de i0 vers i1 ; n allumés */
  function compte(c,R,i0,i1,n,{dy=-74}={}){ const sg=Math.sign(i1-i0); for(let k=0;k<Math.abs(i1-i0);k++){ const u=Math.max(0,Math.min(1,n-k)); if(u<=0) continue;
    const [xa,y]=R.xy(i0+sg*k,JE), [xb]=R.xy(i0+sg*(k+1),JE); c.globalAlpha=u; c.fillStyle='rgba(250,176,5,.55)'; c.fillRect(Math.min(xa,xb)+3,y-2*G.s+3,G.s-6,G.s-6);
    texteRSA(c,String(k+1),(xa+xb)/2,y-1.5*G.s,40,'#c92a2a'); c.globalAlpha=1; } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    foretHb80E(c); const R=feuille(c), [xA]=R.xy(AXI,0), [xG,yE]=R.xy(AXI-3,JE), [xD]=R.xy(AXI+3,JE);
    const axe=(o={})=>axeRSA(c,xA,G.y-12,xA,G.y+G.rows*G.s+12,o);
    if(T>=com){ /* à toi : œil gauche à 4 carreaux ; entre les 2 yeux ? */
      const [x4]=R.xy(AXI-4,JE), [x4d]=R.xy(AXI+4,JE);
      hibouHb80(c,xA,yE,x4,x4d); axe();
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,128,52,52,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tQuatreC){ compte(c,R,AXI-4,AXI,(T-tQuatreC)/.3); }
      if(T>=tQuatreC) etiquetteME(c,`œil gauche${NBSP}: 4 carreaux de l'axe`,604,52,42,{z:zoom(T,tQuatreC,.45),coul:BLEU});
      if(T>=tDeuxC) etiquetteME(c,`entre les 2 yeux${NBSP}: ?`,528,652,52,{z:zoom(T,tDeuxC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){
      const enR=T>=r, ouvre=enR?douxE(entreE(T,tHaut,tHaut+.5)):0, cl=enR&&T>=tYeux?Math.max(0,Math.sin((T-tYeux)*6))*(T<tYeux+1.1?1:0):0;
      hibouHb80(c,xA,yE,xG,xD,{oeilD:ouvre,cligne:cl}); axe();
      const PT={A:R.xy(AXI+6,JE),B:R.xy(AXI+3,JE),C:R.xy(AXI+3,JE-1)};
      ['A','B','C'].forEach(L=>{ if(T<mq(L)) return; if(enR&&L==='B'&&T>=tHaut) return; const [x,y]=PT[L];
        c.save(); c.globalAlpha=enR&&L!=='B'&&T>=tB?.45:1; c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([6,5]); c.beginPath(); c.arc(x,y,16,0,7); c.fill(); c.stroke(); c.setLineDash([]);
        choixSurDessinRSA(c,L,x,y,{cote:L==='C'?[0,50]:[0,-50],coul:enR&&L==='B'&&T>=tB?VERT:VIOLET,lueur:enR&&L==='B'&&T>=tB?1:0}); c.restore(); });
      if(enR){ if(T>=tDist) compte(c,R,AXI-3,AXI,(T-tDist)/.3); if(T>=tCote) compte(c,R,AXI,AXI+3,(T-tCote)/.3); }
      if(!enR){ if(T>=tDroitQ) etiquetteME(c,`l'œil droit${NBSP}?`,528,652,54,{z:zoom(T,tDroitQ,.45),coul:ROSE,lueur:1}); }
      else { if(T>=tDist) etiquetteME(c,T>=tHaut?'même distance, même hauteur':'même distance',528,652,50,{z:zoom(T,tDist,.45),coul:VERT,lueur:T>=tHaut?1:0}); }
      tab.maj(); return; }

    /* l'accroche : le hibou, l'œil gauche seulement ; l'axe au milieu du bec ; 3 carreaux */
    hibouHb80(c,xA,yE,xG,xD,{oeilD:0});
    if(T>=tAxe0) axe({u:entreE(T,tAxe0,tAxe0+.5),lueur:T>=tBec0&&T<tOeil0?1:0});
    if(T>=tTrois0) compte(c,R,AXI-3,AXI,(T-tTrois0)/.3);
    if(T>=tHibou0) etiquetteME(c,'un hibou',528,52,54,{z:zoom(T,tHibou0,.45),coul:ORANGE});
    if(T>=tBec0&&T<tOeil0) etiquetteME(c,`l'axe${NBSP}: au milieu du bec`,528,652,50,{z:zoom(T,tBec0,.45),coul:'#e03131'});
    if(T>=tOeil0) etiquetteME(c,T>=tTrois0?`l'œil gauche${NBSP}: 3 carreaux`:"l'œil gauche",528,652,52,{z:zoom(T,tOeil0,.45),coul:BLEU,lueur:T>=tTrois0?1:0});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Où dois-je dessiner'),qd(`l'œil droit${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const qr=dit('01b-reponse'); qr.jusque('Même'); const rep=[qr('Même distance,'),qr("de l'autre côté,"),qr('à la même hauteur.')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#5f3dc4"/>`+
    `<ellipse cx="165" cy="170" rx="130" ry="100" fill="#a47148" stroke="#5c3d1e" stroke-width="6"/>`+
    `<circle cx="105" cy="160" r="38" fill="#ffd43b" stroke="#e67700" stroke-width="6"/><circle cx="105" cy="160" r="16" fill="#212529"/>`+
    `<circle cx="225" cy="160" r="38" fill="#fff" stroke="#868e96" stroke-width="6" stroke-dasharray="10 8"/>`+
    `<text x="225" y="182" font-family="Segoe UI" font-weight="900" font-size="64" text-anchor="middle" fill="#c92a2a">?</text>`+
    `<path d="M150 190 L180 190 L165 222 Z" fill="#f59f00"/><line x1="165" y1="40" x2="165" y2="285" stroke="#e03131" stroke-width="6" stroke-dasharray="16 10"/></svg>`;
  poserMiniature(outils,q-.3,`Où est<br>l'œil droit${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les yeux du hibou',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[["à 6 carreaux<br>de l'axe",tq('A'),tq("l'axe")],["à 3 carreaux<br>de l'axe,<br>à la même hauteur",tq('B'),tq('hauteur')],["à 3 carreaux<br>de l'axe,<br>mais plus bas",tq('C'),tq('bas')]],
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
      else if(T<com){ T>=tHaut?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
