/* ============================================================
   Série Ti Margo, repérage, symétrie et algorithmique CE2 (lot 6 de la fin du CE2) — SHORT 85 : « L'abeille et la fleur » (micro ce2_algo_corriger), 14/12/2026.
   Voix (« go » du 14/12) : manim/voix/margo-rsa-ce2-corriger-short.json.
   Mon abeille suit « avancer de 3 cases, tourner à gauche, avancer de 2 cases » ; elle se pose une case trop loin, après le virage.
   Q : quelle instruction corriger ? A avancer de 3, B tourner à gauche, C avancer de 2 → C (2 − 1 = 1 : avancer d'1 case).
   À toi : une case trop loin AVANT le virage ? Suffixe Ab85. Ceinture blanche.
   ============================================================ */

function champAb85E(c){ c.fillStyle='#d3f9d8'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,330);
  c.fillStyle='#fff'; for(const [x,y] of [[200,70],[760,50]]){ c.beginPath(); c.arc(x,y,26,0,7); c.arc(x+30,y-8,30,0,7); c.arc(x+62,y,24,0,7); c.fill(); } }
function grilleAb85E(c,G){ const {x,y,s,cols,rows}=G; c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(x+6,y+8,cols*s,rows*s);
  for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){ c.fillStyle=(i+j)%2?'#8ce99a':'#b2f2bb'; c.fillRect(x+i*s,y+j*s,s,s); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(let i=0;i<=cols;i++){ c.beginPath(); c.moveTo(x+i*s,y); c.lineTo(x+i*s,y+rows*s); c.stroke(); }
  for(let j=0;j<=rows;j++){ c.beginPath(); c.moveTo(x,y+j*s); c.lineTo(x+cols*s,y+j*s); c.stroke(); } }
const caseAb85=(G,i,j)=>[G.x+(i+.5)*G.s,G.y+(G.rows-1-j+.5)*G.s];
function fleurAb85E(c,x,y,{r=26,coul='#9c36b5',lueur=0}={}){ haloRSA(c,x,y,r*2.1,lueur);
  c.fillStyle=coul; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.arc(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75,r*.55,0,7); c.fill(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,r*.45,0,7); c.fill(); }
/* L'abeille vue de dessus, tête dans la direction a (0 = droite) */
function abeilleAb85E(c,x,y,a,{r=26,bat=0}={}){ c.save(); c.translate(x,y); c.rotate(a);
  c.fillStyle='rgba(255,255,255,.8)'; c.strokeStyle='#74c0fc'; c.lineWidth=2; const w=.5+.5*Math.abs(Math.sin(bat*30));
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(-r*.2,s*r*.75,r*.6,r*.36*w+r*.12,s*.4,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,r,r*.62,0,0,7); c.fill();
  c.fillStyle='#212529'; for(const dx of [-r*.45,0]) c.fillRect(dx-r*.1,-r*.6,r*.22,r*1.2);
  c.beginPath(); c.arc(r*.95,0,r*.38,0,7); c.fill(); c.beginPath(); c.moveTo(-r,0); c.lineTo(-r*1.35,0); c.lineWidth=4; c.strokeStyle='#212529'; c.stroke();
  c.restore(); }

FILMS['corriger']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.65,'01-question':14.39,'01b-reponse':11.645,'02-commentaire':8.71,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAbeille0=m0('abeille'), tProg0=m0('programmé'), tViolette0=m0('violette'), tMais0=m0('Mais'), tLoin0=m0('loin'), tVirage0=m0('virage');
  const mq=(w,k=1)=>mot('01-question',w,k), tInstrQ=mq('instruction');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tApres=mr('Après'), tLoin=mr('loin'), tDeux=mr('deux'), tMoins=mr('moins'), tUn=mr('un'), tAvancer=mr('avancer'), tUne=mr("d'une"), tBzz=mr('Bzz'), tButine=mr('butine');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tAvantC=mc('AVANT'), tQuelleC=mc('quelle'), tReponds=mc('Réponds');
  const finTitre=tAbeille0-.3;
  const ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ORANGE='#e67700', ROUGE='#c92a2a', VIOLET='#7048e8';
  const G={x:40,y:190,s:110,cols:5,rows:4}, FV=[3,1];
  const DECOR=[[[1,2],'#f783ac'],[[0,3],'#fab005'],[[2,1],'#f783ac'],[[4,3],'#fab005'],[[2,3],'#fab005'],[[0,1],'#f783ac']];
  const BX=630, BW=410, BH=84, BY=[210,312,414];
  const blocs=(c,{ec=[0,0,0],txt3='avancer de 2 cases',barre=0,clign=0}={})=>{
    blocRSA(c,BX,BY[0],BW,BH,'avancer de 3 cases',{dir:'d',taille:32,enCours:ec[0]});
    blocRSA(c,BX,BY[1],BW,BH,'tourner à gauche',{taille:32,enCours:ec[1],coul:VIOLET});
    blocRSA(c,BX,BY[2],BW,BH,txt3,{dir:'h',taille:32,enCours:Math.max(ec[2],clign),barre}); };
  const decor=(c,lv=0)=>{ DECOR.forEach(([p,col])=>fleurAb85E(c,...caseAb85(G,...p),{coul:col,r:22})); fleurAb85E(c,...caseAb85(G,...FV),{lueur:lv}); };
  /* l'abeille suit : avancer n1 vers la droite, tourner à gauche, avancer n2 vers le haut ; u de 0 à 3 */
  const etat=(n1,n2,u)=>{ const a=Math.min(1,u), b=Math.max(0,Math.min(1,u-1)), d=Math.max(0,Math.min(1,u-2)); return {i:n1*douxE(a),j:n2*douxE(d),ang:-Math.PI/2*douxE(b)}; };
  const trace=(c,n1,n2,u,coul=ORANGE)=>{ const [a,b]=caseAb85(G,0,0); const e=etat(n1,n2,u);
    c.save(); c.strokeStyle=coul; c.lineWidth=8; c.setLineDash([16,10]); c.lineCap='round'; c.beginPath(); c.moveTo(a,b); const [m,n]=caseAb85(G,e.i,0); c.lineTo(m,n);
    if(e.j>0){ const [p,qq]=caseAb85(G,e.i,e.j); c.lineTo(p,qq); } c.stroke(); c.restore(); return e; };
  const depart=c=>{ const [x,y]=caseAb85(G,0,0); c.strokeStyle='#2f9e44'; c.lineWidth=6; c.setLineDash([12,9]); c.strokeRect(x-48,y-48,96,96); c.setLineDash([]); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    champAb85E(c); grilleAb85E(c,G); depart(c);
    if(T>=com){ /* à toi : une case trop loin AVANT le virage */
      decor(c,1); const e=trace(c,4,2,3,ROUGE); abeilleAb85E(c,...caseAb85(G,e.i,e.j),e.ang,{bat:T}); blocs(c);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,95,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tAvantC) etiquetteME(c,'trop loin AVANT',835,560,44,{z:zoom(T,tAvantC,.45),coul:ROUGE});
      if(T>=tQuelleC) etiquetteME(c,`quelle instruction${NBSP}?`,835,640,40,{z:zoom(T,tQuelleC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    if(T<r){ /* accroche et question : 3 →, tourne à gauche, 2 ↑ : une case trop loin après le virage */
      decor(c,T>=tViolette0?1:0);
      const u=T<q?entreE(T,tMais0,tLoin0+.1)*3:3, e=trace(c,3,2,u);
      abeilleAb85E(c,...caseAb85(G,e.i,e.j),e.ang,{bat:T});
      if(T>=tProg0||T>=q) blocs(c,{ec:T<q&&u>0&&u<3?[u<1?1:0,u>=1&&u<2?1:0,u>=2?1:0]:[0,0,0],z:1});
      if(T<q){ if(T>=tLoin0) etiquetteME(c,T>=tVirage0?'une case trop loin, après le virage':'une case trop loin',528,95,42,{z:zoom(T,tLoin0,.45),coul:ROUGE}); }
      else if(T>=tInstrQ) etiquetteME(c,`quelle instruction corriger${NBSP}?`,528,95,46,{z:zoom(T,tInstrQ,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }
    /* réponse : le dernier bloc clignote ; 2 − 1 = 1 ; « avancer d'1 case » ; l'abeille se pose sur la fleur violette */
    decor(c,T>=tUne?1:0);
    const corr=T>=tAvancer, u=corr?2+entreE(T,tUne,tUne+.6):3, e=trace(c,3,corr?1:2,u,corr?VERT:ORANGE);
    abeilleAb85E(c,...caseAb85(G,e.i,e.j).map((v,k)=>k===1&&T>=tBzz?v+Math.sin((T-tBzz)*14)*4:v),e.ang,{bat:T});
    blocs(c,{txt3:corr?"avancer d'1 case":'avancer de 2 cases',clign:!corr&&T>=tApres?(Math.sin((T-tApres)*9)>0?1:0):0,ec:[0,0,corr&&T<tBzz?1:0]});
    const s=T>=tUn?'2 − 1 = 1':(T>=tMoins?'2 −':(T>=tDeux?'2':''));
    if(s) etiquetteME(c,s,835,570,64,{fond:'#fff',coul:VERT,lueur:T>=tUn?1:0});
    if(T>=tLoin&&T<tDeux) etiquetteME(c,'trop loin',835,570,52,{coul:ROUGE});
    if(T>=tButine) etiquetteME(c,'la bonne fleur',528,95,54,{z:zoom(T,tButine,.45),coul:VIOLET,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quelle instruction'),qd(`dois-je corriger${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE("avancer d'1 case",[tAvancer,tUne,mr('case')])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#b2f2bb"/>`+
    `<path d="M100 215 Q 104 255 96 290" stroke="#2b8a3e" stroke-width="8" fill="none"/><ellipse cx="100" cy="160" rx="24" ry="17" fill="#9c36b5" transform="rotate(-90 100 160)"/><ellipse cx="129" cy="181" rx="24" ry="17" fill="#9c36b5" transform="rotate(-18 129 181)"/><ellipse cx="118" cy="214" rx="24" ry="17" fill="#9c36b5" transform="rotate(54 118 214)"/><ellipse cx="82" cy="214" rx="24" ry="17" fill="#9c36b5" transform="rotate(126 82 214)"/><ellipse cx="71" cy="181" rx="24" ry="17" fill="#9c36b5" transform="rotate(198 71 181)"/><circle cx="100" cy="190" r="17" fill="#fcc419"/>`+
    `<path d="M135 160 Q 165 120 195 100" stroke="#c92a2a" stroke-width="5" stroke-dasharray="10 8" fill="none"/>`+
    `<ellipse cx="236" cy="64" rx="20" ry="14" fill="#e7f5ff" stroke="#74c0fc" stroke-width="3"/><ellipse cx="262" cy="60" rx="20" ry="14" fill="#e7f5ff" stroke="#74c0fc" stroke-width="3"/>`+
    `<ellipse cx="248" cy="97" rx="38" ry="26" fill="#fcc419" stroke="#212529" stroke-width="3"/><rect x="236" y="72" width="9" height="50" fill="#212529"/><rect x="256" y="72" width="9" height="50" fill="#212529"/>`+
    `<circle cx="209" cy="95" r="15" fill="#212529"/><circle cx="204" cy="91" r="4" fill="#fff"/>`+
    `<text x="250" y="262" font-family="Segoe UI" font-weight="900" font-size="100" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Quelle<br>erreur${NBSP}?`,miniC);
  return { clips,FIN,titre:"L'abeille et la fleur",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['avancer de 3 cases',tq('A'),tq('cases')],['tourner à gauche',tq('B'),tq('gauche')],['avancer de 2 cases',tq('C'),tq('cases',2)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tBzz?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
