/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 10 : « La balade à vélo » (micro ps_comparer_chacun), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§9). Un casque pour chacun ; aucun nombre n'est dit.
   Question : sur quel banc chacun a-t-il un casque ? → le banc ROUGE (deux enfants casqués), en bas ; sur le vert, en haut, un enfant tête nue. 12 s de silence.
   ============================================================ */
FILMS['chacun']=function(outils){
  const DUR={'00-accroche':13.556,'01-question':9.074,'01b-reponse':10.077,'02-jeu':10.391};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tVelo=m0('vélo'), tC=[m0('casque',1),m0('casque',2),m0('casque',3)], tPour=[m0('fille'),m0('garçon'),m0('moi')], tChacun=m0('Chacun');
  const mq=m('01-question'), tBancs=mq('bancs'), tChq=mq('chacun');
  const mr=m('01b-reponse'), tRouge=mr('rouge'), tChR=mr('chacun'), tVert=mr('vert'), tManque=mr('manque');
  const mj=m('02-jeu'), tCuil=mj('cuillère'), tChaque=mj('chaque'), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,420);
    /* l'école, pâle : un mur crème, des fenêtres, un toit */
    c.fillStyle='#ffe3c4'; c.fillRect(40,200,1000,560); c.fillStyle='#e8590c'; c.globalAlpha=.55; c.beginPath(); c.moveTo(10,210); c.lineTo(540,90); c.lineTo(1070,210); c.closePath(); c.fill(); c.globalAlpha=1;
    c.fillStyle='#d0ebff'; c.strokeStyle='#f0b47a'; c.lineWidth=6; for(const x of [90,330,590,830]) for(const y of [260,470]){ c.beginPath(); c.roundRect(x,y,160,140,10); c.fill(); c.stroke(); }
    /* la cour */
    g=c.createLinearGradient(0,760,0,1920); g.addColorStop(0,'#dee2e6'); g.addColorStop(1,'#c3c9cf'); c.fillStyle=g; c.fillRect(0,760,1080,1160);
    c.fillStyle='#b2e09a'; c.fillRect(0,740,1080,24); }

  /* les enfants : peau, habit, cheveux ; fille = deux couettes */
  const LOOK={fille:['#e0ac69','#f783ac','#7a4a2a'],garcon:['#c68642','#fd7e14','#343a40'],f2:['#8d5524','#7950f2','#212529'],g2:['#f1c27d','#12b886','#7a4a2a'],g3:['#c68642','#4c6ef5','#212529']};
  const CASQ={fille:'#e03131',garcon:'#1c7ed6',f2:'#fab005',g2:'#e03131',g3:'#1c7ed6'};
  /* un casque de vélo posé sur une tête (x, y) de rayon R ; d = de combien il est encore au-dessus */
  function casque(c,x,y,R,coul,d=0,l=0){ const yy=y-d-R*.42; lueurPS(c,x,yy-R*.6,R*1.9,R*1.3,l); c.save(); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
    c.beginPath(); c.ellipse(x,yy-R*.15,R*1.28,R*1.18,0,Math.PI,0); c.lineTo(x+R*1.32,yy+R*.02); c.lineTo(x-R*1.32,yy+R*.02); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.75)'; for(const dx of [-.55,0,.55]){ c.beginPath(); c.ellipse(x+dx*R,yy-R*.75,R*.14,R*.32,dx*.6,0,7); c.fill(); }
    if(d<R*.3){ c.strokeStyle='#343a40'; c.lineWidth=R*.1; for(const k of [-1,1]){ c.beginPath(); c.moveTo(x+k*R*1.08,yy); c.lineTo(x+k*R*.98,y+R*.6); c.stroke(); } } c.restore(); }
  function visage(c,x,y,R,type){ const [peau,,chev]=LOOK[type]; c.fillStyle=chev;
    if(type==='fille'||type==='f2'){ c.beginPath(); c.ellipse(x,y+R*.4,R*1.15,R*1.3,0,Math.PI,0); c.lineTo(x+R*1.15,y+R*1.2); c.lineTo(x-R*1.15,y+R*1.2); c.closePath(); c.fill();
      for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*R*1.25,y-R*.1,R*.38,0,7); c.fill(); } }
    c.fillStyle=peau; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
    c.fillStyle=chev; c.beginPath(); c.arc(x,y-R*.15,R*1.02,Math.PI*1.05,Math.PI*1.95); c.fill();
    c.fillStyle='#212529'; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*R*.38,y,R*.12,0,7); c.fill(); }
    c.strokeStyle='#212529'; c.lineWidth=Math.max(2,R*.08); c.beginPath(); c.arc(x,y+R*.25,R*.35,.3,Math.PI-.3); c.stroke(); }
  /* un enfant debout : tête en (x, y) */
  function debout(c,x,y,R,type){ const [peau,coul]=LOOK[type]; c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3;
    c.fillStyle='#1c3d7a'; c.fillRect(x-R*.75,y+R*3.7,R*.6,R*2.6); c.fillRect(x+R*.15,y+R*3.7,R*.6,R*2.6);
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x-R*.5,y+R*6.35,R*.5,R*.22,0,0,7); c.ellipse(x+R*.5,y+R*6.35,R*.5,R*.22,0,0,7); c.fill();
    c.fillStyle=coul; c.beginPath(); c.roundRect(x-R*1.25,y+R*.85,R*2.5,R*3.1,[R*.9,R*.9,R*.3,R*.3]); c.fill(); c.stroke(); visage(c,x,y,R,type); }
  /* un enfant assis de face sur un banc : la planche du banc en ySiege */
  function assis(c,x,ySiege,R,type){ const [peau,coul]=LOOK[type], y=ySiege-R*3.95; c.lineJoin='round'; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3;
    c.fillStyle='#1c3d7a'; c.beginPath(); c.roundRect(x-R*1.05,ySiege-R*.6,R*2.1,R*.9,R*.3); c.fill(); c.fillRect(x-R*.9,ySiege,R*.65,R*1.9); c.fillRect(x+R*.25,ySiege,R*.65,R*1.9);
    c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x-R*.55,ySiege+R*2,R*.5,R*.22,0,0,7); c.ellipse(x+R*.55,ySiege+R*2,R*.5,R*.22,0,0,7); c.fill();
    c.fillStyle=coul; c.beginPath(); c.roundRect(x-R*1.25,y+R*.85,R*2.5,R*2.9,[R*.9,R*.9,R*.3,R*.3]); c.fill(); c.stroke(); visage(c,x,y,R,type); return y; }
  /* un banc de couleur : x1 → x2, planche en y */
  function banc(c,x1,x2,y,coul,bord){ c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=7;
    c.beginPath(); c.roundRect(x1+10,y-200,x2-x1-20,44,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x1+10,y-140,x2-x1-20,44,12); c.fill(); c.stroke();
    c.fillStyle='#495057'; for(const x of [x1+40,x2-60]){ c.fillRect(x,y-160,20,160); c.fillRect(x,y,20,120); } c.fillStyle=coul; c.beginPath(); c.roundRect(x1,y-10,x2-x1,40,12); c.fill(); c.stroke(); }
  /* un petit vélo vu de côté : (x, yBas) ; ≈ 300 px de large à s = 1 */
  function velo(c,x,yBas,s,coul){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
    c.strokeStyle='#343a40'; c.lineWidth=12; for(const dx of [-95,95]){ c.beginPath(); c.arc(dx,-62,58,0,7); c.stroke(); }
    c.strokeStyle='#adb5bd'; c.lineWidth=3; for(const dx of [-95,95]) for(let a=0;a<3;a++){ c.beginPath(); c.moveTo(dx+50*Math.cos(a),-62+50*Math.sin(a)); c.lineTo(dx-50*Math.cos(a),-62-50*Math.sin(a)); c.stroke(); }
    c.strokeStyle=coul; c.lineWidth=14; c.beginPath(); c.moveTo(-95,-62); c.lineTo(-20,-62); c.lineTo(60,-140); c.lineTo(-45,-140); c.lineTo(-95,-62); c.moveTo(-20,-62); c.lineTo(-45,-140); c.moveTo(60,-140); c.lineTo(95,-62); c.stroke();
    c.lineWidth=10; c.beginPath(); c.moveTo(60,-140); c.lineTo(52,-176); c.lineTo(84,-182); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-74,-166,58,20,8); c.fill(); c.restore(); }
  /* un bol et sa cuillère */
  function bol(c,x,yBas,z,l){ lueurPS(c,x,yBas-80,200,130,l); ombrePS(c,x,yBas+4,150,22,.25); c.lineJoin='round';
    if(z>0){ const k=douxE(Math.min(1,z)); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(0,-160*(1-k)); c.strokeStyle='#868e96'; c.lineWidth=5; c.fillStyle='#dee2e6';
      c.save(); c.translate(x+40,yBas-150); c.rotate(.5); c.beginPath(); c.roundRect(-11,-150,22,190,10); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,52,30,40,0,0,7); c.fill(); c.stroke(); c.restore(); c.restore(); }
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=8; c.beginPath(); c.moveTo(x-135,yBas-150); c.quadraticCurveTo(x-126,yBas,x,yBas); c.quadraticCurveTo(x+126,yBas,x+135,yBas-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,yBas-150,135,28,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.beginPath(); c.ellipse(x,yBas-146,115,18,0,0,7); c.fill();
    if(z>0){ const k=douxE(Math.min(1,z)); c.save(); c.globalAlpha=Math.min(1,z*1.6); c.translate(0,-160*(1-k)); c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=5;
      c.save(); c.translate(x+40,yBas-150); c.rotate(.5); c.beginPath(); c.roundRect(-11,-150,22,130,10); c.fill(); c.stroke(); c.restore(); c.restore(); } }

  /* le casque de Ti Margo, en 3D, sur sa tête */
  const cas=new THREE.Group(); cas.rotation.set(-.12,0,.05); tete.add(cas);
  const TRC=contour(.014,0x0b4f8a); piece(cas,new THREE.SphereGeometry(.56,24,16,0,Math.PI*2,0,Math.PI/2),toon(0x1c7ed6),[0,0,0],TRC);
  piece(cas,new THREE.TorusGeometry(.55,.05,10,32),toon(0xffffff),[0,0,0],TRC).rotation.x=Math.PI/2;

  const RV=56, KV=[[270,'fille'],[810,'garcon']], YV=985;                       /* accroche : les deux enfants debout, tête en YV - 6,3 R */
  const BV=[[250,'f2',1],[540,'g2',0],[830,'g3',1]], YBV=515, BR=[[395,'fille'],[685,'garcon']], YBR=912, RB=56;
  const ZR=c=>c.roundRect(215,YBR-312,650,445,40), ZTN=c=>c.ellipse(540,YBV-RB*3.95-10,RB*1.9,RB*1.9,0,0,7);
  function dessiner(T){ K.debut();
    if(T>=jeu){ fond.fillStyle='#c98b5a'; fond.strokeStyle='#8a5a2b'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(30,960,1020,36,10); fond.fill(); fond.stroke(); for(const x of [80,980]){ fond.beginPath(); fond.roundRect(x,996,24,90,6); fond.fill(); fond.stroke(); }
      [190,540,890].forEach((x,i)=>bol(fond,x,955,entreE(T,tCuil-.9+i*.3,tCuil-.2+i*.3),luPS(T,tChaque-.1+i*.25))); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      haloPS(fond,ZR,enR?luPS(T,tRouge-.1,tVert-.4):0,{ep:40}); haloPS(fond,ZTN,enR?luPS(T,tVert-.1):0,{pale:true,ep:22});
      banc(fond,90,990,YBV,'#69db7c','#2b8a3e'); BV.forEach(([x,ty,c])=>{ const y=assis(fond,x,YBV,RB,ty); if(c) casque(fond,x,y,RB,CASQ[ty]); });
      banc(fond,245,835,YBR,'#ff8787','#c92a2a'); BR.forEach(([x,ty],i)=>{ const y=assis(fond,x,YBR,RB,ty); casque(fond,x,y,RB,CASQ[ty],0,enR?luPS(T,tChR-.1+i*.35,tVert-.4):0); });
      fond.restore(); }
    else { const z=entreE(T,acc+.2,acc+1); fond.save(); fond.globalAlpha=z;
      velo(fond,180,1690,.95,'#40c057');
      KV.forEach(([x,ty],i)=>{ const y=YV-RV*6.35; debout(fond,x,y,RV,ty); velo(fond,x+(i?-30:30),YV+10,1,i?'#fd7e14':'#f783ac');
        const u=douxE(entreE(T,tC[i]-.1,tPour[i]+.1)); if(u>0) casque(fond,x,y,RV,CASQ[ty],(1-u)*260,Math.max(luPS(T,tPour[i],tPour[i]+1),luPS(T,tChacun-.1))); });
      fond.restore(); if(T<acc+3.5) ceinturePS(fond,900,300,.8); }
    K.nuit(T); }

  miniPSv(tChacun+.5,'Un casque<br>pour <span style="color:#d9480f">chacun</span> !',{y:225,fs:66,x:190,w:700});
  const f=K.film({ titre:'La balade à vélo', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      const u=douxE(entreE(T,tC[2]-.1,tPour[2]+.1)); cas.visible=T<q&&u>0; cas.position.set(0,.36+(1-u)*1.4,-.02);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tChacun-.2?g.fier():(T>=tPour[2]-.3?g.ouvre():g.montre());
      else if(T<r) T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tChR-.2&&T<tVert-.3?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
