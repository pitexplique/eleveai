/* MOYENNE SECTION, SHORT 31 « Le tampon » (ms_forme_pareille), 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot4.md §6.
   Ti Margo tamponne un carré bleu, droit ; il tourne le tampon, tamponne encore : un carré sur sa pointe. C'est le même carré.
   Question : le carré rouge bien droit en haut ; trois empreintes vertes : triangle penché à gauche, CARRÉ SUR SA POINTE au milieu,
   disque à droite → le carré tourne et recouvre le rouge. 12 s de silence. */
FILMS['forme-pareille']=function(outils){
  const P1=[320,700], P2=[760,700], PS=230, QS=250, ROUGE=[540,440], CX=[230,540,865], CY=820;
  const DUR={'00-accroche':19.063,'01-question':13.259,'01b-reponse':10.619,'02-jeu':15.307};
  const K=kitMSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const a0=m('00-accroche'), tTampon0=a0('tampon',1), tTchac1=a0('tchac',1), tCarre0=a0('carre',1), tTourne0=a0('tourne'), tTchac2=a0('tchac',2), tOh0=a0('oh'), tPenche=a0('penche'), tTampon2=a0('tampon',3), tMeme2=a0('meme',2);
  const mq=m('01-question'), tRouge=mq('rouge'), tVertes=mq('vertes'), tLaquelle=mq('laquelle'), tTournee=mq('tournee'), tMontre=mq('montrela');
  const mr=m('01b-reponse'), tMilieu=mr('milieu'), tTourneR=mr('tourne'), tCotes=mr('cotes'), tForme=mr('forme');
  const mj=m('02-jeu'), tDecoupe=mj('decoupe'), tTourneJ=mj('tournele'), tCarreJ=mj('carre',2), tBye=mj('bientot');

  function decor(c){ c.fillStyle='#e3fafc'; c.fillRect(0,0,1080,1920); c.fillStyle='rgba(102,217,232,.18)'; for(let x=0;x<1080;x+=120) c.fillRect(x,0,56,1920);
    /* la grande table de peinture et sa feuille blanche */
    c.fillStyle='#e9c07a'; c.strokeStyle='#a0682e'; c.lineWidth=8; c.beginPath(); c.roundRect(-20,250,1120,1700,30); c.fill(); c.stroke();
    c.fillStyle='rgba(160,104,46,.18)'; for(let y=300;y<1900;y+=70){ c.fillRect(0,y,1080,6); }
    c.save(); c.shadowColor='rgba(0,0,0,.18)'; c.shadowBlur=18; c.shadowOffsetY=8; c.fillStyle='#fff'; c.fillRect(60,300,960,780); c.restore();
    /* des taches de peinture, dans les coins */
    for(const [x,y,k] of [[110,1200,'#ff8787'],[980,1260,'#ffd43b'],[90,1580,'#74c0fc'],[1000,1620,'#b197fc']]){ c.fillStyle=k; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.beginPath(); c.arc(x+38,y+20,14,0,7); c.fill(); } }
  /* ---------- les formes plates ---------- */
  function sommets(x,y,n,s,a){ if(n===4){ const R=s/Math.SQRT2; return [0,1,2,3].map(k=>[x+R*Math.cos(a+Math.PI/4+k*Math.PI/2),y+R*Math.sin(a+Math.PI/4+k*Math.PI/2)]); }
    const R=s/Math.sqrt(3); return [0,1,2].map(k=>[x+R*Math.cos(a-Math.PI/2+k*2*Math.PI/3),y+R*Math.sin(a-Math.PI/2+k*2*Math.PI/3)]); }
  const COUL={rouge:['#fa5252','#a51111'],bleu:['#339af0','#1864ab'],vert:['#51cf66','#2b8a3e']};
  /* une empreinte de tampon : la couleur, un peu mouchetée ; z = elle apparaît */
  function forme(c,x,y,n,s,a,coul,{l=0,cotes=[],alpha=1,z=1}={}){ if(z<=0) return; const [f,b]=COUL[coul];
    if(l>0) lueurMS(c,x,y,s*.85,s*.85,l);
    c.save(); c.globalAlpha=alpha*Math.min(1,z); c.fillStyle=f; c.strokeStyle=b; c.lineWidth=7; c.lineJoin='round';
    c.beginPath(); if(n===0) c.arc(x,y,s/2,0,7); else sommets(x,y,n,s,a).forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); c.fill(); c.stroke(); c.clip();
    c.fillStyle='rgba(255,255,255,.28)'; for(const [u,v,rr] of [[-.25,-.2,.05],[.2,-.1,.035],[-.05,.22,.04],[.24,.2,.03],[-.3,.12,.025]]){ c.beginPath(); c.arc(x+u*s,y+v*s,rr*s,0,7); c.fill(); } c.restore();
    if(n){ const P=sommets(x,y,n,s,a); cotes.forEach((lc,k)=>{ if(lc>0) haloMS(c,cc=>{ cc.moveTo(...P[k]); cc.lineTo(...P[(k+1)%n]); },lc,{ep:20}); }); } }
  /* le tampon vu d'en haut : un bloc de bois carré, un gros bouton ; h = il est levé (plus grand, ombre décalée) */
  function tampon(c,x,y,a,h,l=0){ const k=1+.12*h; if(l>0) lueurMS(c,x,y,190,190,l);
    c.save(); c.fillStyle=`rgba(0,0,0,${.14+.1*h})`; c.translate(x+18+30*h,y+22+40*h); c.rotate(a); c.beginPath(); c.roundRect(-PS*.56,-PS*.56,PS*1.12,PS*1.12,22); c.fill(); c.restore();
    c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k); c.lineJoin='round'; c.fillStyle='#c98a4b'; c.strokeStyle='#7c4f24'; c.lineWidth=7; c.beginPath(); c.roundRect(-PS*.56,-PS*.56,PS*1.12,PS*1.12,22); c.fill(); c.stroke();
    c.strokeStyle='rgba(124,79,36,.35)'; c.lineWidth=4; for(const d of [-.3,0,.3]){ c.beginPath(); c.moveTo(-PS*.5,d*PS); c.lineTo(PS*.5,d*PS+10); c.stroke(); }
    c.fillStyle='#e03131'; c.strokeStyle='#8a1c1c'; c.lineWidth=6; c.beginPath(); c.arc(0,0,PS*.22,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.arc(-PS*.07,-PS*.07,PS*.07,0,7); c.fill(); c.restore(); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,tDecoupe-.5,tDecoupe+.1), a=Math.PI/4*douxE(entreE(T,tTourneJ-.1,tTourneJ+1.3)), l=luMS(T,tCarreJ-.3,tBye)*.8;
      if(z>0){ fond.save(); fond.globalAlpha=z; if(l>0) lueurMS(fond,540,680,300,300,l); fond.translate(540,680); fond.rotate(a); fond.fillStyle='#fff3bf'; fond.strokeStyle='#e67700'; fond.lineWidth=7; fond.beginPath(); fond.rect(-190,-190,380,380); fond.fill(); fond.stroke();
        fond.strokeStyle='rgba(230,119,0,.3)'; fond.lineWidth=4; fond.setLineDash([16,12]); fond.beginPath(); fond.moveTo(-190,-190); fond.lineTo(190,190); fond.stroke(); fond.restore(); }
      K.nuit(T); return; }
    if(T<q){ /* les deux empreintes bleues, le tampon qui va et vient */
      const lb=luMS(T,tMeme2-.3)*.85;
      forme(fond,...P1,4,PS,0,'bleu',{z:entreE(T,tTchac1,tTchac1+.15),l:Math.max(luMS(T,tCarre0-.3,tCarre0+1.4)*.8,lb)});
      forme(fond,...P2,4,PS,Math.PI/4,'bleu',{z:entreE(T,tTchac2,tTchac2+.15),l:Math.max(luMS(T,tOh0-.3,tPenche+1.4)*.85,lb)});
      const zt=entreE(T,tTampon0-.6,tTampon0); if(zt>0&&!window.MINI){
        /* où est le tampon, son angle, sa hauteur */
        const v=douxE(entreE(T,tTchac1+.5,tTchac1+1.6)), w=douxE(entreE(T,tTchac2+.5,tTchac2+1.8));
        /* relecture 4 : après le 2e coup, le tampon se redresse et se pose sur la table, en bas à gauche, hors de la feuille (plus en haut hors zone sûre) */
        let x=P1[0]+(P2[0]-P1[0])*v+(200-P2[0])*w, y=P1[1]+(P2[1]-P1[1])*v+(1250-P2[1])*w;
        const a=Math.PI/4*douxE(entreE(T,tTourne0-.1,tTourne0+1.1))*(1-w), pr=t=>Math.max(0,1-Math.abs(T-t)/.25);
        dev.save(); dev.globalAlpha=zt; tampon(dev,x,y,a,(T<tTchac1?1-pr(tTchac1):1-pr(tTchac2))*(1-w),luMS(T,tTampon2-.3,tTampon2+1.4)*.8); dev.restore(); }
      if(T<acc+4) ceintureMS(fond,540,240,.7);
      K.nuit(T); return; }
    const R=T>=r;
    /* le carré rouge, bien droit, en haut */
    forme(fond,...ROUGE,4,QS,0,'rouge',{l:!R?luMS(T,tRouge-.3,tRouge+1.4)*.8:0});
    /* les trois empreintes vertes */
    [0,1,2].forEach(i=>{ const pa=!R?Math.max(luMS(T,tVertes-.3+i*.25,tLaquelle)*.7,luMS(T,tMontre-.4)*.6):0, lu=R&&i===1?luMS(T,tMilieu-.3,tTourneR+.2)*.9:0;
      if(pa>0||lu>0) lueurMS(fond,CX[i],CY,200,200,Math.max(pa,lu)); });
    forme(fond,CX[0],CY,3,240,.45,'vert'); forme(fond,CX[2],CY,0,240,0,'vert');
    { const u=R?douxE(entreE(T,tTourneR-.2,tTourneR+1.6)):0, x=CX[1]+(ROUGE[0]-CX[1])*u, y=CY+(ROUGE[1]-CY)*u, a=Math.PI/4*(1-u), cot=R?[0,1,2,3].map(()=>luMS(T,tCotes-.3,tForme+1.2)*.85):[];
      forme(dev,x,y,4,QS,a,'vert',{alpha:u>=1?.85:1,cotes:cot,l:R?luMS(T,tForme-.3)*.6:0}); }
    K.nuit(T); }

  miniMSv(tPenche+.8,'Tourné,<br><span style="color:#e8590c">c’est le même carré</span> !',{y:215,fs:64,x:90,w:900});
  const f=K.film({ titre:'Le tampon', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMSv(cam); mainD.g.scale.setScalar(1); placerV(540,0); scene.taille=.85; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T<tTchac1-.4?g.montre():T<tOh0-.3?g.regarde():T<tMeme2-.3?g.reflechit():g.fier();
      else if(T<r) T<tMontre-.2?g.montre():T<K.fin('01-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tMilieu-.3?g.regarde():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
