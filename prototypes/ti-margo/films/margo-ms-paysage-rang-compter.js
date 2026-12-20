/* MOYENNE SECTION 19 « Les cabines de la plage » (ms_rang_compter), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot3.md §2.
   Pour trouver le quatrième, je pars du début : le premier, le deuxième, le troisième, le quatrième.
   Six cabines (rouge, bleue, jaune, verte, orange, violette) à partir du drapeau ; la quatrième (verte) cache la bouée.
   Question : la pelle est dans la cinquième ; bleue à gauche, ORANGE au milieu, violette à droite → l'orange. 12 s de silence. */
FILMS['rang-compter']=function(){
  const CX=[722,926,1130,1334,1538,1742], CB=830, CW=160, DRAP=600;   /* (20/12, relecture 4) cabines plus étroites : les toits ne se touchent plus, le mât est dégagé */
  const COUL=[['#e03131','#ffc9c9'],['#1c7ed6','#d0ebff'],['#fab005','#fff3bf'],['#2f9e44','#d3f9d8'],['#f76707','#ffe8cc'],['#7950f2','#e5dbff']];
  const K=kitMS({'00-accroche':11.208,'01-compter':15.326,'02-ouvrir':13.143,'03-question':11.204,'03b-reponse':18.553,'04-jeu':15.776},
    {plage:decorPlage,chambre:decorChambre},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,cpt,ouv]=K.t;
  const m0=K.m('00-accroche'), tCabines=m0('cabines'), tQuat0=m0('quatrieme'), tDrap0=m0('drapeau');
  const m1=K.m('01-compter'), tDrap1=m1('drapeau'), tTouche=m1('touche'), c1=['premiere','deuxieme','troisieme','quatrieme'].map(w=>m1(w)), tVerte=m1('verte');
  const m2=K.m('02-ouvrir'), tToc=m2('toc',1), tOuvre=m2('jouvre'), tBouee=m2('bouee'), tQuat2=m2('quatrieme'), tMienne=m2('mienne'), tDrap2=m2('drapeau');
  const mq=K.m('03-question'), tPelleQ=mq('pelle'), tDrapQ=mq('drapeau'), tQuelle=mq('quelle'), tOuvreQ=mq('jouvre');
  const mr=K.m('03b-reponse'), tDrapR=mr('drapeau'), cr=['premiere','deuxieme','troisieme','quatrieme','cinquieme'].map(w=>mr(w)), tOrange=mr('orange'), tPelle=mr('pelle');
  const mj=K.m('04-jeu'), tChauss=mj('chaussures'), tDeuxJ=mj('deuxieme'), tQuatJ=mj('quatrieme'), tBye=mj('bientot');

  /* ---------- décors ---------- */
  function decorPlage(c){ const g=c.createLinearGradient(0,0,0,470); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,470);
    c.fillStyle='#ffe066'; c.beginPath(); c.arc(1700,110,60,0,7); c.fill(); nuageMS(c,900,110,.7); nuageMS(c,1400,248,.5);
    const m=c.createLinearGradient(0,330,0,470); m.addColorStop(0,'#1c7ed6'); m.addColorStop(1,'#74c0fc'); c.fillStyle=m; c.fillRect(0,330,1920,140);
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; for(const [x,y] of [[300,380],[760,420],[1240,370],[1620,430]]){ c.beginPath(); c.moveTo(x-50,y); c.quadraticCurveTo(x,y-16,x+50,y); c.stroke(); }
    const s=c.createLinearGradient(0,470,0,1080); s.addColorStop(0,'#ffe8a3'); s.addColorStop(1,'#f2c96b'); c.fillStyle=s; c.fillRect(0,470,1920,610);
    c.fillStyle='rgba(200,150,60,.35)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc(60+(k*197)%1860,880+(k*71)%180,4,0,7); c.fill(); }
    /* le grand drapeau, d'où l'on compte */
    c.fillStyle='#868e96'; c.fillRect(DRAP-8,290,16,420); c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=5; c.beginPath(); c.moveTo(DRAP-8,300); c.quadraticCurveTo(DRAP-80,280,DRAP-150,312); c.lineTo(DRAP-150,412); c.quadraticCurveTo(DRAP-80,380,DRAP-8,400); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(DRAP-78,354,22,0,7); c.fill(); }
  function decorChambre(c){ chambreMS(c,{sol:600,fenetre:[1450,110,360,280]}); c.fillStyle='#e9ecef'; c.fillRect(0,560,1920,40); }

  /* ---------- une cabine rayée : ouvre (0 → 1) = la porte qui s'ouvre ; dedans = ce qu'il y a derrière ---------- */
  function cabine(c,i,{l=0,pale=0,ouvre=0,dedans=null,secoue=0}={}){ const x=CX[i], [k,clair]=COUL[i], y0=CB-330;
    const contour=cc=>{ cc.moveTo(x-CW/2,CB); cc.lineTo(x-CW/2,y0+4); cc.lineTo(x-CW/2-12,y0+4); cc.lineTo(x,y0-86); cc.lineTo(x+CW/2+12,y0+4); cc.lineTo(x+CW/2,y0+4); cc.lineTo(x+CW/2,CB); cc.closePath(); };
    if(pale>0) haloMS(c,contour,pale,{pale:true}); if(l>0){ lueurMS(c,x,CB-200,150,260,l*.7); haloMS(c,contour,l*.9,{ep:22}); }
    c.save(); c.translate(secoue,0); c.lineJoin='round';
    c.fillStyle=clair; c.fillRect(x-CW/2,y0,CW,330); c.fillStyle=k; for(let a=0;a<6;a+=2) c.fillRect(x-CW/2+a*CW/6,y0,CW/6,330);
    c.strokeStyle='#495057'; c.lineWidth=6; c.strokeRect(x-CW/2,y0,CW,330);
    c.fillStyle=k; c.beginPath(); c.moveTo(x-CW/2-12,y0+4); c.lineTo(x,y0-86); c.lineTo(x+CW/2+12,y0+4); c.closePath(); c.fill(); c.stroke();
    /* l'intérieur, puis la porte (elle tourne vers la gauche) */
    const dw=110, dh=236, dx=x-dw/2, dy=CB-dh; c.fillStyle='#343a40'; c.fillRect(dx,dy,dw,dh); if(dedans&&ouvre>0) dedans(c,x,CB-110);
    const w=dw*(1-.82*ouvre); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(dx,dy,w,dh,8); c.fill(); c.stroke();
    c.fillStyle=k; c.beginPath(); c.arc(dx+w/2,dy+60,Math.max(4,22*(1-.8*ouvre)),0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.arc(dx+w-16,dy+140,6,0,7); c.fill();
    c.restore(); }
  function bouee(c,x,y){ c.save(); c.lineWidth=30; for(let a=0;a<8;a++){ c.strokeStyle=a%2?'#fff':'#e03131'; c.beginPath(); c.arc(x,y,40,a*Math.PI/4,(a+1)*Math.PI/4+.02); c.stroke(); } c.restore(); }
  function pelle(c,x,y){ c.save(); c.lineCap='round'; c.strokeStyle='#8d5524'; c.lineWidth=12; c.beginPath(); c.moveTo(x,y-100); c.lineTo(x,y+30); c.stroke();
    c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x-22,y-120,44,20,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x-34,y+24); c.lineTo(x+34,y+24); c.lineTo(x+26,y+90); c.quadraticCurveTo(x,y+104,x-26,y+90); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  /* le doigt qui touche la porte k à l'instant t */
  const doigt=(T,L)=>{ for(let k=L.length-1;k>=0;k--) if(T>=L[k]-.25&&T<L[k]+1.1){ mainMA(dev,CX[k]+40,CB-140,1,1); return; } };
  const nb=(T,L)=>L.filter(t=>T>=t-.15).length;
  function drapeauLueur(c,l){ if(l>0) lueurMS(c,DRAP-70,360,130,110,l); }

  function dessiner(T){
    if(T>=j){ K.debut('chambre');
      for(let k=0;k<6;k++){ const z=entreE(T,tChauss-.5+k*.12,tChauss+k*.12); if(z<=0) continue; const x=750+k*205, l=k===1?luMS(T,tDeuxJ-.3,tQuatJ-.4)*.95:k===3?luMS(T,tQuatJ-.3,tBye)*.95:0;
        if(l>0) lueurMS(fond,x,820,150,100,l); fond.save(); fond.globalAlpha=z; chaussureMA(fond,x,840,1.25,['#e03131','#4dabf7','#fab005','#2f9e44','#f76707','#7950f2'][k]); fond.restore(); }
      K.nuit(T); return; }
    K.debut('plage');
    if(T<q){ let dl=0; if(T>=cpt&&T<ouv) dl=luMS(T,tDrap1-.3,tTouche)*.9; if(T<cpt) dl=luMS(T,tDrap0-.3,tDrap0+1.2)*.9; if(T>=ouv) dl=luMS(T,tDrap2-.3)*.9; drapeauLueur(fond,dl);
      for(let i=0;i<6;i++){ let l=0, ouvre=0, sec=0;
        if(T<cpt) l=luMS(T,tCabines-.3,tQuat0-.4)*.4;
        else if(T<ouv){ const n=nb(T,c1); if(i<n) l=i===n-1&&T<c1[i]+1.1?1:.4; if(i===3&&T>=tVerte-.3) l=Math.max(l,luMS(T,tVerte-.3)*1); }
        else if(i===3){ sec=T<tOuvre-.3?Math.sin(T*40)*5*luMS(T,tToc-.1,tOuvre-.4):0; ouvre=douxE(entreE(T,tOuvre-.2,tOuvre+.6)); l=Math.max(luMS(T,tBouee-.3,tQuat2-.3)*.6,luMS(T,tQuat2-.3,tDrap2-.4)*.95); }
        cabine(fond,i,{l,ouvre,secoue:sec,dedans:i===3?(c,x,y)=>{ if(T>=tBouee-.3) lueurMS(c,x,y,70,70,luMS(T,tBouee-.3,tMienne)*.9); bouee(c,x,y); }:null}); }
      if(T>=cpt&&T<ouv) doigt(T,c1);
      if(T<acc+4) ceintureMS(fond,1200,1000,.7);
      K.nuit(T); return; }
    const R=T>=r; drapeauLueur(fond,!R?luMS(T,tDrapQ-.3,tQuelle-.4)*.9:luMS(T,tDrapR-.3,cr[0]-.2)*.9);
    for(let i=0;i<6;i++){ let l=0, ouvre=0, pale=0;
      if(!R) pale=[1,4,5].includes(i)?luMS(T,tQuelle-.4)*.6:0;
      else { const n=nb(T,cr); if(i<n) l=i===n-1&&T<cr[i]+1.1?1:.4; if(i===4){ ouvre=douxE(entreE(T,tOrange-.2,tOrange+.6)); if(T>=tOrange-.3) l=Math.max(l,luMS(T,tOrange-.3)*1); } }
      cabine(fond,i,{l,pale,ouvre,dedans:i===4?(c,x,y)=>{ if(T>=tPelle-.3) lueurMS(c,x,y,60,90,luMS(T,tPelle-.3)*.9); pelle(c,x,y); }:null}); }
    if(R) doigt(T,cr);
    K.nuit(T); }

  miniMS(tMienne,'La <span style="color:#e8590c">quatrième</span> cabine',{x:560,w:1320,y:24,fs:96,bas:20,px:560,pw:1320});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(225); scene.ry=.2; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<cpt) T<tCabines-.3?g.ouvre():(T<tQuat0-.3?g.montre():g.reflechit());
      else if(T<ouv) T<c1[0]-.3?g.montre():(T<tVerte-.3?g.regarde():g.fier());
      else if(T<q) T<tBouee-.3?g.regarde():(T<tDrap2-.6?g.fier():g.montre());
      else if(T<r) T<tQuelle-.3?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tOrange-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
