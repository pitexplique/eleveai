/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 07 : « Les abeilles et les fleurs » (notion « Comparer des quantités »,
   micro gs_quantite_autant : un pour un, sans compter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-autant-short.json.
   Six abeilles serrées en vrac dans le ciel, six fleurs écartées sur toute la largeur. Q : plus d'abeilles, plus de fleurs,
   ou autant ? A abeille, B fleur, C deux mains qui tapent → C. Réponse : chaque abeille se pose sur une fleur ; aucune fleur seule.
   Aucun nombre dit dans la question ni la réponse : aucun chiffre. Parents : six cuillères, cinq bols. Ceinture jaune. 10 s.
   ============================================================ */

FILMS['autant']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.31,'01-question':17.425,'01b-reponse':11.67,'02-commentaire':11.25,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPre0=m0('pré'), tAbeilles0=m0('abeilles'), tFleurs0=m0('fleurs'), tChaque0=m0('Chaque');
  const mq=(w,k=1)=>mot('01-question',w,k), tYQ=mq('Y'), tAutantQ=mq('autant'), tRelieQ=mq('relie');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tPose=mr('pose'), tToutes=mr('Toutes'), tReste=mr('reste'), tAutant=mr('autant');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tPosez=mc('posez'), tSix=mc('six'), tCinq=mc('cinq'), tDemandez=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tPre0-.3;

  /* ---------- dessins locaux (suffixe AU) ---------- */
  function preAU(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,80,48,0,7); c.fill();
    c.fillStyle='#b2f2bb'; c.fillRect(-200,520,1456,600); c.fillStyle='#8ce99a'; c.fillRect(-200,600,1456,600);
    c.strokeStyle='#51cf66'; c.lineWidth=3; for(let x=0;x<1080;x+=26){ c.beginPath(); c.moveTo(x,640); c.lineTo(x+6,622); c.stroke(); } }
  function abeilleAU(c,x,y,s=1,T=0,{lueur=0,pose=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,44,0,7); c.fill(); }
    const b=pose?.2:Math.abs(Math.sin(T*22+x));
    c.fillStyle='rgba(231,245,255,.9)'; c.strokeStyle='#74c0fc'; c.lineWidth=2;
    c.beginPath(); c.ellipse(-6,-20-4*b,12,20*(.6+.4*b),-.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(8,-20-4*b,12,20*(.6+.4*b),.5,0,7); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,28,19,0,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.ellipse(0,0,28,19,0,0,7); c.clip(); c.fillStyle='#343a40'; c.fillRect(-12,-20,8,40); c.fillRect(4,-20,8,40); c.restore();
    c.fillStyle='#343a40'; c.beginPath(); c.arc(28,-2,11,0,7); c.fill(); c.beginPath(); c.moveTo(-28,0); c.lineTo(-38,-3); c.lineTo(-28,6); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(32,-5,3.5,0,7); c.fill(); c.restore(); }
  function fleurAU(c,x0,yBas0,h0,coul,{lueur=0}={}){ const x=0, yBas=0, h=h0/SF; c.save(); c.translate(x0,yBas0); c.scale(SF,SF); c.strokeStyle='#2f9e44'; c.lineWidth=7; c.beginPath(); c.moveTo(x,yBas); c.quadraticCurveTo(x-10,yBas-h*.5,x,yBas-h); c.stroke();
    c.fillStyle='#51cf66'; c.beginPath(); c.ellipse(x-16,yBas-h*.4,18,7,-.6,0,7); c.fill();
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,yBas-h,58,0,7); c.fill(); }
    c.fillStyle=coul; for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.beginPath(); c.ellipse(x+Math.cos(a)*22,yBas-h+Math.sin(a)*22,17,11,a,0,7); c.fill(); }
    c.fillStyle='#fab005'; c.beginPath(); c.arc(x,yBas-h,14,0,7); c.fill(); c.restore(); }
  function cuillereAU(c,x0,y0,s=1.6){ const x=0, y=0; c.save(); c.translate(x0,y0); c.scale(s,s); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x-5,y,10,100,5); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y-18,20,28,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function bolAU(c,x0,y0,coul,s=1.05){ const x=0, y=0; c.save(); c.translate(x0,y0); c.scale(s,s); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-62,y-36); c.quadraticCurveTo(x-58,y+30,x,y+30); c.quadraticCurveTo(x+58,y+30,x+62,y-36); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x,y-36,62,12,0,0,7); c.fill(); c.stroke(); c.restore(); }

  /* les six grosses abeilles en deux rangs, les six fleurs écartées ; l'ordre est celui des envols : le rang du bas part d'abord */
  const SF=1.85, SA=1.75, SV=2.6, ABE=[[270,332],[220,126],[560,332],[500,126],[850,332],[780,126]] /* grands dessins */;
  const FLE=[[88,'#e64980'],[264,'#ffffff'],[440,'#9775fa'],[616,'#ff8787'],[792,'#ffffff'],[968,'#e64980']], yFl=712, hFl=196;
  /* l'ordre des posés : chaque abeille va sur une fleur ; abeille i → fleur i */
  const tPoseK=k=>tPose-.4+k*.45;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : six cuillères, cinq bols ; « ? » */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
      c.fillStyle='#e8a865'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,-30,1176,780,16); c.fill(); c.stroke();
      if(T>=tPosez) [0,1,2,3,4,5].forEach(k=>cuillereAU(c,228+k*148,140));
      if(T>=tSix) bulleNbGS(c,76,180,6,{r:62,z:Math.min(1.1,zoom(T,tSix,.45))});
      if(T>=tCinq) ['#4dabf7','#ff8787','#ffd43b','#69db7c','#b197fc'].forEach((k,i)=>bolAU(c,228+i*148,530,k,1));
      if(T>=tCinq) bulleNbGS(c,76,525,5,{r:62,z:Math.min(1.1,zoom(T,tCinq,.45))});
      if(T>=tDemandez) etiquetteME(c,'?',598,384,84,{z:Math.min(1.1,zoom(T,tDemandez,.45)),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    preAU(c,T);
    const enR=T>=r;
    FLE.forEach(([x,k],i)=>{ if(T<q&&T<tFleurs0-.2) return; fleurAU(c,x,yFl,hFl,k,{lueur:enR&&T>=tAutant?1:0}); });
    ABE.forEach(([x,y],i)=>{ if(T<q&&T<tAbeilles0-.2) return;
      let px=x, py=y, pose=0, sa=SV;
      if(T<q){ const u=douxE(entreE(T,tAbeilles0-.2,tAbeilles0+1.1)); px=x+900*(1-u); py=y-120*(1-u); }
      if(enR){ const u=douxE(entreE(T,tPoseK(i),tPoseK(i)+.9)); const [fx]=FLE[i]; px=x+(fx-x)*u; py=y+(yFl-hFl-56-y)*u-Math.sin(Math.PI*u)*30; pose=u>=1?1:0; sa=SV+(SA-SV)*Math.min(1,u*1.4); /* elle se fait petite pour sa fleur */ }
      abeilleAU(c,px+(pose?0:5*Math.sin(T*3+i)),py+(pose?0:5*Math.cos(T*2.5+i)),sa,T,{pose,lueur:enR&&T>=tAutant?1:0}); });
    tab.maj();
  }

  const svgAbe=`<svg width="96" height="76" viewBox="0 0 96 76" style="vertical-align:middle"><ellipse cx="38" cy="18" rx="12" ry="18" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2" transform="rotate(-25 38 18)"/><ellipse cx="54" cy="18" rx="12" ry="18" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2" transform="rotate(25 54 18)"/><ellipse cx="44" cy="46" rx="28" ry="19" fill="#fcc419" stroke="#343a40" stroke-width="3"/><rect x="32" y="28" width="8" height="36" fill="#343a40"/><rect x="48" y="28" width="8" height="36" fill="#343a40"/><circle cx="74" cy="44" r="11" fill="#343a40"/><path d="M16 46 L4 42 L16 52 Z" fill="#343a40"/></svg>`;
  const svgFle=`<svg width="80" height="96" viewBox="0 0 80 96" style="vertical-align:middle"><path d="M40 92 Q34 64 40 40" stroke="#2f9e44" stroke-width="6" fill="none"/><ellipse cx="28" cy="70" rx="14" ry="6" fill="#51cf66" transform="rotate(-30 28 70)"/>${[0,1,2,3,4,5].map(i=>{ const a=i*Math.PI/3; return `<ellipse cx="${(40+Math.cos(a)*16).toFixed(1)}" cy="${(30+Math.sin(a)*16).toFixed(1)}" rx="13" ry="8" fill="#e64980" transform="rotate(${(a*180/Math.PI).toFixed(0)} ${(40+Math.cos(a)*16).toFixed(1)} ${(30+Math.sin(a)*16).toFixed(1)})"/>`; }).join('')}<circle cx="40" cy="30" r="10" fill="#fab005"/></svg>`;
  const svgTape=`<svg width="120" height="88" viewBox="0 0 120 88" style="vertical-align:middle"><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M60 4 V16"/><path d="M34 10 L42 20"/><path d="M86 10 L78 20"/></g>`+
    `<g transform="translate(56 50) rotate(-18)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g>`+
    `<g transform="translate(64 50) rotate(18) scale(-1 1)"><rect x="-26" y="-22" width="26" height="40" rx="10" fill="#f1c27d" stroke="#a0612b" stroke-width="2.5"/><rect x="-24" y="-34" width="8" height="18" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-14" y="-38" width="8" height="22" rx="4" fill="#f1c27d" stroke="#a0612b" stroke-width="2"/><rect x="-26" y="16" width="26" height="12" rx="4" fill="#4dabf7"/></g></svg>`;

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#d0ebff"/><rect y="220" width="330" height="80" fill="#8ce99a"/>`+
    [50,130,210,290].map(x=>`<path d="M${x} 280 V200" stroke="#2f9e44" stroke-width="5"/><circle cx="${x}" cy="195" r="20" fill="#e64980"/><circle cx="${x}" cy="195" r="8" fill="#fab005"/>`).join('')+
    [[130,70],[165,55],[200,75],[150,110]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="12" fill="#fcc419" stroke="#343a40" stroke-width="2"/><rect x="${x-6}" y="${y-12}" width="5" height="24" fill="#343a40"/>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Autant${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les abeilles et les fleurs',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:2,tBon:tC-r,
      phrase:[phraseP('🐝 🌸 ?',[tYQ,tAutantQ])],pause:[phraseP('☝️ 🐝 ➜ 🌸',[tRelieQ])],
      choix:[[svgAbe,tq('A',2),tq('labeille')],[svgFle,tq('B'),tq('fleur',2)],[svgTape,tq('C'),tq('tapent')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[phraseP('🐝 🌸 👏',[tAutant,tAutant])],suite:[] },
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
      else if(T<com){ T>=tAutant?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
