/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 10 : « La bascule du parc » (micro ce1_masse_soupeser), 02/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-soupeser-short.json.
   Je joue à la bascule avec ma grande sœur : son côté reste en bas. Qui est le plus lourd ?
   Bonne réponse B (ma sœur) : le côté qui descend porte le plus lourd, comme une balance.
   Commentaire : un livre et une plume sur une balance (balanceCal), quel plateau descend ? Ceinture blanche.
   ============================================================ */

/* Un margouillat assis, dessiné (moi à gauche, ma grande sœur à droite, plus grande, avec un nœud rose) : (x, yBas) = l'assise */
function margouLm10E(c,x,yBas,s=1,{noeud=false,sens=1,lueur=0}={}){ c.save(); c.translate(x,yBas); c.scale(s*sens,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,-70,90,110,0,0,7); c.fill(); }
  c.strokeStyle='#2f9e44'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-8); c.quadraticCurveTo(-90,0,-80,-50); c.stroke();
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.ellipse(0,-50,38,52,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(8,-46,20,36,0,0,7); c.fill();
  c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(14,-125,40,32,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffffff'; for(const dx of [2,30]){ c.beginPath(); c.arc(dx,-142,13,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; for(const dx of [5,33]){ c.beginPath(); c.arc(dx,-141,6,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(18,-118,16,.2*Math.PI,.8*Math.PI); c.stroke();
  c.strokeStyle='#51cf66'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(20,-70); c.lineTo(52,-30); c.stroke(); c.lineCap='butt';
  if(noeud){ c.fillStyle='#f06595'; c.beginPath(); c.moveTo(14,-158); c.lineTo(-12,-176); c.lineTo(-12,-140); c.closePath(); c.moveTo(14,-158); c.lineTo(40,-176); c.lineTo(40,-140); c.closePath(); c.fill(); }
  c.restore(); }
/* La bascule : pivot en (x, yPivot), planche de longueur L, angle a (> 0 : côté droit en bas) ; renvoie les deux sièges */
function basculeLm10E(c,x,yP,L,a,{lueurD=0}={}){ const dx=Math.cos(a)*L/2, dy=Math.sin(a)*L/2;
  c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=5; c.beginPath(); c.moveTo(x,yP); c.lineTo(x-70,yP+150); c.lineTo(x+70,yP+150); c.closePath(); c.fill(); c.stroke();
  if(lueurD>0){ c.strokeStyle=`rgba(255,212,59,${.6*lueurD})`; c.lineWidth=46; c.lineCap='round'; c.beginPath(); c.moveTo(x+dx*.35,yP+dy*.35-14); c.lineTo(x+dx,yP+dy-14); c.stroke(); c.lineCap='butt'; }
  c.save(); c.translate(x,yP); c.rotate(a); c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(-L/2,-26,L,26,10); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#495057'; c.fillRect(sx*(L/2-90)-6,-86,12,60); c.fillRect(sx*(L/2-90)-26,-90,52,12); } c.restore();
  c.fillStyle='#868e96'; c.beginPath(); c.arc(x,yP,12,0,7); c.fill();
  return {g:[x-dx,yP-dy-26],d:[x+dx,yP+dy-26]}; }
/* Un gros livre posé, et une plume */
function livreLm10E(c,x,y){ c.fillStyle='#1c7ed6'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(x-120,y-105,240,105,10); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.fillRect(x-112,y-24,224,14); c.fillStyle='#ffd43b'; c.fillRect(x-60,y-82,120,20); }
function plumeLm10E(c,x,y){ c.save(); c.translate(x,y-40); c.rotate(-.3); c.scale(1.4,1.4); c.fillStyle='#e599f7'; c.strokeStyle='#9c36b5'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-70,0); c.quadraticCurveTo(0,-34,70,0); c.quadraticCurveTo(0,26,-70,0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-90,4); c.lineTo(70,0); c.stroke(); c.restore(); }

FILMS['soupeser']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.145,'01-question':11.63,'01b-reponse':7.825,'02-commentaire':9.305,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tBascule0=m0('bascule'), tSoeur0=m0('sœur'), tCote0=m0('côté'), tBas0=m0('bas');
  const mq=(w,n=1)=>mot('01-question',w,n), tLourdQ=mq('lourd');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDesc=mr('descend'), tLourdR=mr('lourd'), tSoeurR=mr('sœur'), tBal=mr('balance');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tLivreC=mc('livre'), tPlumeC=mc('plume'), tBalC=mc('balance'), tQuelC=mc('Quel'), tDis=mc('Dis-le');
  const finTitre=tBascule0-.3;
  const ORANGE='#e67700';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un livre et une plume sur une balance */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,'À toi !',528,62,72*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tBalC-.2) balanceCal(c,528,690,1.1,{gauche:T>=tLivreC?((c,x,y)=>livreLm10E(c,x,y)):null,droite:T>=tPlumeC?((c,x,y)=>plumeLm10E(c,x,y)):null});
      else { if(T>=tLivreC) livreLm10E(c,330,420); if(T>=tPlumeC) plumeLm10E(c,730,420); }
      if(T>=tQuelC) rondNombreE(c,'?',528,190,60,{z:zoom(T,tQuelC,.5),coul:ORANGE});
      tab.maj(); return; }

    /* le parc : le ciel, l'herbe, un arbre */
    c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,560,1056,160);
    
    /* la bascule penche à droite : le côté de ma sœur reste en bas */
    const a=T>=tSoeur0?.22*douxE(entreE(T,tSoeur0,tCote0+.4)):0, enR=T>=r;
    const s=basculeLm10E(c,528,430,900,a,{lueurD:enR&&T>=tDesc?1:0});
    margouLm10E(c,s.g[0]+80,s.g[1],1.3);
    if(T>=tSoeur0-.2) margouLm10E(c,s.d[0]-90,s.d[1],2.0,{noeud:true,sens:-1,lueur:enR&&T>=tSoeurR?1:0});
    if(T>=tSoeur0) ecrire(c,'ma sœur',s.d[0]-90,s.d[1]-395,54*zoom(T,tSoeur0,.4),'#c2255c');
    if(T>=tSoeur0) ecrire(c,'moi',s.g[0]+90,s.g[1]-265,54*zoom(T,tSoeur0,.4),'#2b8a3e');
    if(T>=tBas0||enR){ /* la flèche : ce côté reste en bas */ const x=s.d[0]+20, y=s.d[1]+40; c.strokeStyle=ORANGE; c.lineWidth=10; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+90); c.stroke();
      c.fillStyle=ORANGE; c.beginPath(); c.moveTo(x-24,y+80); c.lineTo(x+24,y+80); c.lineTo(x,y+115); c.closePath(); c.fill(); }
    if(T>=q&&!enR&&T>=tLourdQ) rondNombreE(c,'?',528,90,60,{z:zoom(T,tLourdQ,.5),coul:ORANGE});
    if(enR&&T>=tLourdR) etiquetteME(c,'le plus lourd',528,60,52,{z:zoom(T,tLourdR,.45),coul:'#c2255c',lueur:T>=tSoeurR&&T<tBal?1:0});
    if(enR&&T>=tBal) ecrire(c,'comme une balance !',528,655,60*zoom(T,tBal,.4),'#495057');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question\u00a0!'); const phraseQ=[qd('Qui est le plus lourd\u00a0?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis\u00a0!')];
  const rd=dit('01b-reponse'); rd('Réponse B\u00a0!');
  const rep=[rd('Le côté qui descend'),rd('porte le plus lourd\u00a0:'),rd('ma sœur.'),rd('Comme une balance\u00a0!')];

  const miniB=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#d0ebff" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="12" y="190" width="306" height="48" fill="#8ce99a"/><path d="M165 150 L135 210 L195 210 Z" fill="#e03131"/>`+
    `<g transform="rotate(14 165 150)"><rect x="30" y="140" width="270" height="12" rx="5" fill="#fab005" stroke="#e67700" stroke-width="3"/></g>`+
    `<ellipse cx="70" cy="100" rx="18" ry="24" fill="#51cf66"/><circle cx="74" cy="68" r="17" fill="#51cf66"/>`+
    `<ellipse cx="262" cy="148" rx="26" ry="34" fill="#51cf66"/><circle cx="256" cy="102" r="24" fill="#51cf66"/><path d="M256 78 L240 66 L240 90 Z M256 78 L272 66 L272 90 Z" fill="#f06595"/></svg>`;
  poserMiniature(outils,q-.3,'Qui est<br>le plus lourd ?',miniB);
  return { clips,FIN,titre:'La bascule du parc',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['moi',tq('A'),tq('moi')],['ma sœur',tq('B'),tq('sœur')],['pareil',tq('C'),tq('pareil')]],
      tete:[[r+.1,'Réponse '],[tB,'B\u00a0!']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSoeurR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
