/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 03 : « Le plan du parc » (micro ce1_espace_representation), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-plan-short.json.
   Le plan du parc, VU D'EN HAUT : en haut, de gauche à droite, le bac à sable, le toboggan, le kiosque à glaces ; l'entrée en bas.
   Les flèches partent de l'entrée, montent à côté du toboggan, tournent à droite et s'arrêtent au kiosque. Bonne réponse C.
   Commentaire : à gauche du toboggan (le bac à sable). Ceinture blanche.
   ============================================================ */

/* LE PLAN DU PARC vu d'en haut : pelouse, allées, et les trois lieux ; lueurs {bac, tob, kio, entree} */
function parcRd3E(c,{lueurs={},noms={},T=0}={}){ c.fillStyle='#8a5a2b'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(16,16,1024,688);
  c.fillStyle='#f3d9a4'; c.fillRect(498,380,60,324); c.fillRect(498,380,372,60); c.fillRect(810,300,60,140); c.fillRect(140,380,400,60); c.fillRect(170,300,60,140);
  c.fillStyle='#2f9e44'; for(const [x,y] of [[80,560],[160,640],[330,600],[700,600],[860,560],[960,650],[960,110],[60,110]]){ c.beginPath(); c.arc(x,y,34,0,7); c.fill(); }
  const L=k=>Math.min(1,lueurs[k]||0), halo=(x,y,w,h,l)=>{ if(l>0){ c.fillStyle=`rgba(255,212,59,${.85*l})`; c.beginPath(); c.roundRect(x-w/2-18,y-h/2-18,w+36,h+36,24); c.fill(); } };
  /* le bac à sable */
  halo(200,200,240,190,L('bac')); c.fillStyle='#a0703f'; c.fillRect(80,105,240,190); c.fillStyle='#ffe066'; c.fillRect(96,121,208,158);
  c.fillStyle='#e03131'; c.beginPath(); c.arc(160,170,18,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(220,200,40,30);
  /* le toboggan, vu d'en haut : l'échelle et la glissière */
  halo(528,200,170,220,L('tob')); c.fillStyle='#d0ebff'; c.fillRect(443,90,170,220);
  c.fillStyle='#e8590c'; c.fillRect(480,110,96,180); c.fillStyle='#ffa94d'; c.fillRect(496,110,64,180);
  c.strokeStyle='#495057'; c.lineWidth=5; for(let y=118;y<170;y+=14){ c.beginPath(); c.moveTo(484,y); c.lineTo(572,y); c.stroke(); }
  /* le kiosque à glaces : toit rond à rayures */
  halo(840,200,210,190,L('kio')); c.save(); c.beginPath(); c.arc(840,190,92,0,7); c.clip();
  for(let k=0;k<12;k++){ c.fillStyle=k%2?'#fff':'#f06595'; c.beginPath(); c.moveTo(840,190); c.arc(840,190,92,k*Math.PI/6,(k+1)*Math.PI/6); c.closePath(); c.fill(); } c.restore();
  c.fillStyle='#f06595'; c.beginPath(); c.arc(840,190,16,0,7); c.fill();
  /* l'entrée : le portail */
  halo(528,668,170,60,L('entree')); c.fillStyle='#495057'; c.fillRect(448,652,30,40); c.fillRect(578,652,30,40);
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(478,660); c.lineTo(578,660); c.stroke();
  const nm=(k,txt,x,y)=>{ const t=noms[k]; if(t==null||T<t) return; c.font='800 52px "Segoe UI"'; const w=c.measureText(txt).width;
    c.fillStyle='rgba(255,255,255,.93)'; c.beginPath(); c.roundRect(x-w/2-12,y-33,w+24,66,14); c.fill(); c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); };
  nm('bac','bac à sable',200,58); nm('tob','toboggan',528,52); nm('kio','kiosque',840,58); nm('entree','entrée',730,668); }
/* Un petit Ti Margo vu d'en haut (une tête verte et deux yeux) */
function margoHautRd3E(c,x,y,r){ c.fillStyle='#7bc043'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+s*r*.38,y-r*.25,r*.3,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(x+s*r*.38,y-r*.28,r*.14,0,7); c.fill(); } }

FILMS['plan']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.89,'01-question':15.675,'01b-reponse':9.27,'02-commentaire':7.78,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tEntree0=m0("l'entrée"), tFleches0=m0('flèches');
  const mq=(w,n=1)=>mot('01-question',w,n), tParsQ=mq('pars'), tSuisQ=mq('suis'), tOuQ=mq('Où'), tTobQ=mq('toboggan'), tBacQ=mq('bac'), tKioQ=mq('kiosque');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPassentR=mr('passent'), tTobR=mr('toboggan'), tArretR=mr("s'arrêtent"), tKioR=mr('kiosque'), tGlaceR=mr('glace');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tGaucheC=mc('gauche'), tTobC=mc('toboggan'), tDis=mc('Dis-le');
  const finTitre=tEntree0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  const NOMS={entree:tEntree0,tob:tTobQ,bac:tBacQ,kio:tKioQ};
  const PTS=[[528,640],[528,410],[840,410],[840,300]];
  /* les flèches, l'une après l'autre (u de 0 à 3) ; renvoie la position du bout */
  function fleches(c,u){ let p=PTS[0]; for(let k=0;k<3;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const [a,b]=[PTS[k],PTS[k+1]];
      const dx=Math.sign(b[0]-a[0])*22, dy=Math.sign(b[1]-a[1])*22;
      flecheRD(c,a[0]+dx,a[1]+dy,b[0]-dx,b[1]-dy,{u:v,coul:'#e8590c',lw:12}); p=[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]; } return p; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : qu'y a-t-il à gauche du toboggan ? */
      parcRd3E(c,{lueurs:{tob:T>=tTobC?1:0},noms:{entree:0,tob:0,kio:0},T});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,230,560,64,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tGaucheC) etiquetteME(c,`à gauche${NBSP}?`,330,470,50,{z:zoom(T,tGaucheC,.45),coul:ORANGE});
      tab.maj(); return; }
    const enR=T>=r;
    parcRd3E(c,{lueurs:{entree:T<q&&T>=tEntree0?1:0,tob:enR&&T>=tTobR&&T<tArretR?1:0,kio:enR&&T>=tKioR?1:0},noms:NOMS,T});
    if(T>=q){ /* la question, puis la réponse : le petit Ti Margo suit les flèches */
      fleches(c,T>=tSuisQ?3*entreE(T,tSuisQ,tSuisQ+1.6):0);
      if(enR){ const p=fleches(c,3*entreE(T,tPassentR,tKioR)); margoHautRd3E(c,p[0],p[1],30); }
      else if(T>=tParsQ) margoHautRd3E(c,528,640,30);
      if(!enR&&T>=tOuQ) rondNombreE(c,'?',980,560,52,{z:zoom(T,tOuQ,.5),coul:ORANGE});
      if(enR&&T>=tGlaceR) etiquetteME(c,`Une glace${NBSP}!`,800,495,56,{z:zoom(T,tGlaceR,.45),coul:ROSE});
      tab.maj(); return; }
    /* l'accroche : le plan, et les flèches */
    if(T>=tFleches0) fleches(c,3);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Je pars de l'entrée"),qd('et je suis les flèches.'),qd("Où est-ce que j'arrive ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd('Les flèches passent'),rd('à côté du toboggan,'),rd("mais elles s'arrêtent"),rd('au kiosque.'),rd('Une glace,'),rd("s'il vous plaît !")];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#b2f2bb" stroke="#8a5a2b" stroke-width="10"/>`+
    `<rect x="130" y="40" width="70" height="100" fill="#e8590c"/><circle cx="270" cy="80" r="44" fill="#f06595"/><rect x="30" y="40" width="80" height="80" fill="#ffe066" stroke="#a0703f" stroke-width="8"/>`+
    `<path d="M165 270 L165 180 L262 180 L262 140" fill="none" stroke="#e8590c" stroke-width="12"/><path d="M247 150 L262 125 L277 150 Z" fill="#e8590c"/></svg>`;
  poserMiniature(outils,q-.3,'Suis les<br>flèches&nbsp;!',miniC);
  return { clips,FIN,titre:'Le plan du parc',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['au toboggan',apres('01-question','A',tOuQ)-q,tq('toboggan')],['au bac à sable',tq('B'),tq('sable')],['au kiosque',tq('C'),tq('kiosque')]],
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
      else if(T<com){ T>=tGlaceR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
