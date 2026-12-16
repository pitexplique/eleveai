/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 09 : « Les nids du grand arbre » (notion « Comparer des quantités »,
   micro gs_quantite_ranger), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-ranger-short.json.
   Trois nids dans le grand arbre : oiseau bleu (3 œufs), jaune (2), vert (5). Q : on range du moins au plus ;
   quel nid va à la fin ? A bleu, B jaune, C vert → C. Réponse : une bulle au-dessus de chaque nid ; les nids se rangent
   jaune, bleu, vert. Parents : trois verres avec un, quatre et deux grains de raisin. Ceinture jaune. 10 s.
   ============================================================ */

FILMS['ranger']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.5,'01-question':20.245,'01b-reponse':32.86,'02-commentaire':12.68,'03-abonne':6.1};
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
  const m0=(w,k=1)=>mot('00-accroche',w,k), tArbre0=m0('arbre'), tOiseaux0=m0('oiseaux'), tNid0=m0('nid'), tOeufs0=m0('œufs');
  const mq=(w,k=1)=>mot('01-question',w,k), tRangeQ=mq('range'), tQuelQ=mq('Quel'), tFinQ=mq('fin'), tCompteQ=mq('Compte');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tJaune=mr('jaune'), tBleu=mr('bleu'), tVert=mr('vert');
  const [ditsJ,touchJ]=compte(mr,['un','deux'],[1,1],1), [ditsB,touchB]=compte(mr,['un','deux','trois'],[3,2,1],2), [ditsV,touchV]=compte(mr,['un','deux','trois','quatre','cinq'],[6,3,2,1,1],4);
  const tDeuxF=mr('deux',4), tTroisF=mr('trois',3), tCinqF=mr('cinq',2), tFin=mr('fin'), tPlus=mr('plus');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tPosez=mc('posez'), tUnC=mc('un'), tQuatreC=mc('quatre'), tDeuxC=mc('deux'), tDemandez=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tArbre0-.3;

  /* ---------- dessins locaux (suffixe RA) ---------- */
  function arbreRA(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(80,70,42,0,7); c.fill();
    c.fillStyle='#8ce99a'; c.fillRect(-200,660,1456,200);
    c.fillStyle='#69db7c'; for(const [x,y,r] of [[300,80,150],[520,30,170],[760,70,160],[160,200,110],[920,190,120],[520,170,170]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#8a5a2b'; c.beginPath(); c.moveTo(440,720); c.lineTo(470,200); c.lineTo(560,200); c.lineTo(600,720); c.closePath(); c.fill();
    c.strokeStyle='#8a5a2b'; c.lineCap='round';
    for(const [x0,y0,x1,y1,l] of [[480,380,150,350,24],[540,320,930,280,22],[560,560,940,560,22]]){ c.lineWidth=l; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo((x0+x1)/2,y1-30,x1,y1); c.stroke(); }
    c.lineCap='butt';
    c.fillStyle='#f783ac'; for(const [x,y] of [[260,140],[400,60],[650,120],[820,60],[150,260],[900,250],[580,40]]){ c.beginPath(); c.arc(x,y,9,0,7); c.fill(); } }
  function oeufRA(c,x,y,h=40,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(x,y,h*.6,h*.72,0,0,7); c.fill(); }
    c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=2.5; c.beginPath(); c.ellipse(x,y,h*.36,h*.48,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(116,192,252,.5)'; c.beginPath(); c.arc(x-h*.1,y-h*.1,h*.06,0,7); c.arc(x+h*.12,y+h*.1,h*.05,0,7); c.fill(); }
  /* un nid : (x, y) = le haut du bord ; n œufs posés dedans */
  function nidRA(c,x,y,n,{lueur=0,lueurO=()=>0}={}){ const w=Math.max(150,n*38+40);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(x,y,w*.7,72,0,0,7); c.fill(); }
    for(let i=0;i<n;i++) oeufRA(c,x+(i-(n-1)/2)*36,y-8,44,{lueur:lueurO(i)});
    c.fillStyle='#a0663a'; c.strokeStyle='#5c3317'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x,y+80,x+w/2,y); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#c08552'; c.lineWidth=3; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(x-w/2+10+k*6,y+6+k*6); c.quadraticCurveTo(x,y+30+k*8,x+w/2-10-k*6,y+6+k*6); c.stroke(); } }
  function oiseauRA(c,x,y,coul,{T=0,dir=1,lueur=0}={}){ c.save(); c.translate(x,y); c.scale(dir,1);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,-4,46,0,7); c.fill(); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-28,0); c.lineTo(-50,-14); c.lineTo(-46,8); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(0,0,30,24,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(24,-20,16,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-4,-2+3*Math.sin(T*4),16,10,-.3,0,7); c.fill();
    c.fillStyle='#f08c00'; c.beginPath(); c.moveTo(38,-22); c.lineTo(52,-17); c.lineTo(38,-13); c.closePath(); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(29,-24,3.5,0,7); c.fill(); c.restore(); }
  function verreRA(c,x,yBas){ c.fillStyle='rgba(208,235,255,.6)'; c.strokeStyle='#1971c2'; c.lineWidth=4; c.beginPath(); c.moveTo(x-70,yBas-200); c.lineTo(x+70,yBas-200); c.lineTo(x+56,yBas); c.lineTo(x-56,yBas); c.closePath(); c.fill(); c.stroke(); }
  function raisinRA(c,x,y,r=20){ const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#d0bfff'); g.addColorStop(1,'#7048e8');
    c.fillStyle=g; c.strokeStyle='#5f3dc4'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }

  /* les nids dans l'arbre : bleu (3), jaune (2), vert (5) ; puis rangés jaune, bleu, vert */
  const NIDS=[{coul:'#4dabf7',n:3,p:[190,330],fin:[528,610]},{coul:'#fcc419',n:2,p:[860,255],fin:[190,610]},{coul:'#51cf66',n:5,p:[820,535],fin:[866,610]}];
  const DITS=[[ditsB,touchB],[ditsJ,touchJ],[ditsV,touchV]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : trois verres, un, quatre et deux grains de raisin ; « ? » */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#e8a865'; c.fillRect(-200,560,1456,300);
      if(T>=tPosez) [200,528,856].forEach(x=>verreRA(c,x,560));
      if(T>=tUnC){ raisinRA(c,200,535); bulleNbGS(c,200,250,1,{r:62,z:zoom(T,tUnC,.45)}); }
      if(T>=tQuatreC){ [[490,535],[530,535],[570,535],[530,500]].forEach(([x,y])=>raisinRA(c,x,y)); bulleNbGS(c,528,250,4,{r:62,z:zoom(T,tQuatreC,.45)}); }
      if(T>=tDeuxC){ [[836,535],[876,535]].forEach(([x,y])=>raisinRA(c,x,y)); bulleNbGS(c,856,250,2,{r:62,z:zoom(T,tDeuxC,.45)}); }
      if(T>=tDemandez) etiquetteME(c,'?',528,110,90,{z:zoom(T,tDemandez,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    arbreRA(c);
    const enR=T>=r, u=enR?douxE(entreE(T,tDeuxF-.2,tCinqF+.6)):0;
    NIDS.forEach((N,i)=>{ if(T<q&&T<tNid0-.3) { if(T>=tOiseaux0) oiseauRA(c,N.p[0]+(i===0?110:-110),N.p[1]-200*(1-douxE(entreE(T,tOiseaux0+i*.2,tOiseaux0+i*.2+1))),N.coul,{T,dir:i===0?-1:1}); return; }
      const x=N.p[0]+(N.fin[0]-N.p[0])*u, y=N.p[1]+(N.fin[1]-N.p[1])*u;
      const [d,t]=DITS[i];
      const l=!enR?0:(i===2&&T>=tFin)?1:(T>=d[0]&&T<d[d.length-1]+1.2?.5:0);
      const ov=T<q&&T<tOeufs0?0:N.n;
      nidRA(c,x,y,ov,{lueur:l,lueurO:k=>enR&&T>=d[k]&&T<tDeuxF?.6:0});
      oiseauRA(c,x+(i===0?-115:115)*(1-u*0),y-40+(u>0?-50*u:0),N.coul,{T,dir:i===0?-1:1,lueur:enR&&i===2&&T>=tPlus?1:0});
      if(enR) t.forEach((tt,k)=>{ if(T>=tt-.05&&T<tt+.55) mainToucheGS(c,x+(k-(N.n-1)/2)*36,y-26,.8); });
      if(enR){ const n=nbDitGS(T,d); if(n) bulleNbGS(c,x,y-125,n,{r:50,z:zoom(T,d[n-1],.45),lueur:(i===1&&T>=tDeuxF&&T<tTroisF)||(i===0&&T>=tTroisF&&T<tCinqF)||(i===2&&T>=tCinqF)?1:0}); } });
    tab.maj();
  }

  const svgOis=k=>`<svg width="96" height="76" viewBox="0 0 96 76" style="vertical-align:middle"><path d="M22 44 L4 30 L8 54 Z" fill="${k}" stroke="#495057" stroke-width="2.5"/><ellipse cx="44" cy="46" rx="28" ry="22" fill="${k}" stroke="#495057" stroke-width="2.5"/><circle cx="68" cy="26" r="15" fill="${k}" stroke="#495057" stroke-width="2.5"/><path d="M82 22 L94 27 L82 31 Z" fill="#f08c00"/><circle cx="72" cy="23" r="3.2" fill="#212529"/></svg>`;
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/><rect x="140" y="60" width="50" height="240" fill="#8a5a2b"/><circle cx="165" cy="40" r="110" fill="#69db7c"/>`+
    [[70,150,2],[165,230,3],[260,150,5]].map(([x,y,n])=>`<path d="M${x-50} ${y} Q${x} ${y+50} ${x+50} ${y} Z" fill="#a0663a" stroke="#5c3317" stroke-width="3"/>`+Array.from({length:n},(_,i)=>`<ellipse cx="${x+(i-(n-1)/2)*18}" cy="${y-6}" rx="8" ry="11" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2"/>`).join('')).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Quel nid${NBSP}à${NBSP}la${NBSP}fin${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les nids du grand arbre',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:2,tBon:tC-r,
      phrase:[phraseP('🪺 ➜ 🪺 ➜ ?',[tQuelQ,tFinQ])],pause:[phraseP('☝️ 🥚',[tCompteQ])],
      choix:[[svgOis('#4dabf7'),tq('A',5),tq('bleu')],[svgOis('#fcc419'),tq('B'),tq('jaune')],[svgOis('#51cf66'),tq('C'),tq('vert')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[phraseP('2 · 3 · 5',[tDeuxF,tCinqF])],suite:[] },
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
      else if(T<com){ T>=tFin?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
