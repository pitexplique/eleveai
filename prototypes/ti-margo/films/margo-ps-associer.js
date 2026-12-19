/* ============================================================
   Ti Margo, PETITE SECTION — SHORT 08 : « La marelle » (micro ps_quantite_associer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§6). La cour vue d'en haut : tout est posé par terre, à la craie.
   Question : trois cerceaux ; quel chiffre va avec ? → la case JAUNE, à gauche (3) ; la bleue porte le 1. 12 s de silence.
   Chiffres TRACÉS (chiffreCH de la GS), jamais avant d'être dits.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA==='undefined'){ const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
    const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); }
  if(typeof chiffreCH==='undefined'){ const x=new XMLHttpRequest(); x.open('GET','films/margo-gs-paysage-chiffres.js',false); x.send();
    const s=document.createElement('script'); s.textContent=x.responseText.split("FILMS['chiffres']")[0]; document.head.append(s); } })();

FILMS['associer']=function(outils){
  const DUR={'00-accroche':10.146,'01-question':8.79,'01b-reponse':14.471,'02-jeu':10.652};
  const K=kitPSv(outils,DUR,{decor}), {fond,dev,m}=K, [acc,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tMar=m0('marelle'), tSaute=m0('saute'), tDeux=m0('deux',1), tDoigts=m0('doigts');
  const mq=m('01-question'), tCer=mq('cerceaux'), tQuel=mq('Quel');
  const mr=m('01b-reponse'), tU=[mr('un',1),mr('un',2),mr('un',3)], tTrois=mr('trois'), tJaune=mr('jaune'), tBleue=mr('bleue');
  const mj=m('02-jeu'), tChJ=mj('chiffre'), tDeuxJ=mj('deux'), tBye=mj('bientôt');

  /* la cour vue d'en haut : le bitume partout, une bande d'herbe et le mur de l'école tout en haut, pâles */
  function decor(c){ c.fillStyle='#c9ced4'; c.fillRect(0,0,1080,1920);
    c.fillStyle='rgba(255,255,255,.18)'; for(let k=0;k<260;k++){ const x=(k*397)%1080, y=(k*733)%1920; c.beginPath(); c.arc(x,y,3+(k%3),0,7); c.fill(); }
    c.fillStyle='rgba(73,80,87,.12)'; for(let k=0;k<200;k++){ const x=(k*571+40)%1080, y=(k*389+90)%1920; c.beginPath(); c.arc(x,y,2+(k%2),0,7); c.fill(); }
    c.fillStyle='#ffe3b8'; c.fillRect(0,0,1080,150); c.fillStyle='#f4c58b'; c.fillRect(0,150,1080,14);
    c.fillStyle='#a5d8ff'; c.strokeStyle='#e8a15c'; c.lineWidth=6; for(const x of [110,430,750]){ c.beginPath(); c.roundRect(x,26,220,100,10); c.fill(); c.stroke(); }
    c.fillStyle='#b2e09a'; c.fillRect(0,164,1080,40); }

  /* une case à la craie, posée par terre : (x, y) le milieu ; le chiffre tracé dedans */
  const CW=380, caseTrace=(x,y)=>c=>c.roundRect(x-CW/2-14,y-CW/2-14,CW+28,CW+28,30);
  function caseCraie(c,x,y,n,coul,u,l){ lueurPS(c,x,y,CW*.7,CW*.7,l); c.save(); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle='rgba(255,255,255,.22)'; c.strokeStyle=coul; c.lineWidth=16; c.beginPath(); c.roundRect(x-CW/2,y-CW/2,CW,CW,18); c.fill(); c.stroke();
    c.globalAlpha=.35; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.roundRect(x-CW/2+6,y-CW/2+6,CW-12,CW-12,14); c.stroke(); c.restore();
    if(u>0) chiffreCH(c,n,x,y,270,coul,{u,ombre:false}); }
  /* un gros cerceau couché par terre, vu d'en haut : r ≈ 118 */
  const RC=118;
  function cerceau(c,x,y,l,a=0){ lueurPS(c,x,y,RC*1.45,RC*1.45,l); ombrePS(c,x+8,y+12,RC*1.05,RC*1.05,.18);
    c.save(); c.translate(x,y); c.rotate(a); c.lineWidth=34; c.strokeStyle='#a61e4d'; c.beginPath(); c.arc(0,0,RC,0,7); c.stroke();
    c.lineWidth=24; c.strokeStyle='#f06595'; c.beginPath(); c.arc(0,0,RC,0,7); c.stroke();
    c.lineWidth=24; c.strokeStyle='#ffd43b'; for(const b of [0,2.1,4.2]){ c.beginPath(); c.arc(0,0,RC,b,b+.32); c.stroke(); } c.restore(); }
  /* une grande carte à main */
  const WC=280, HC=360;
  function carte(c,x,y,n,l){ lueurPS(c,x,y,WC*.75,HC*.65,l); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); c.roundRect(x-WC/2,y-HC/2,WC,HC,34); c.fill(); c.stroke();
    if(n>0) mainDoigtsMA(c,x+42,y+HC/2-56,2,n,'#4dabf7'); }
  /* une porte de maison, un grand 2 dessus */
  function porte(c,x,yBas,l){ c.fillStyle='#ffe8cc'; c.fillRect(0,210,1080,yBas-210); c.fillStyle='#f4c58b'; c.fillRect(0,yBas,1080,20);
    c.fillStyle='#c98b5a'; c.strokeStyle='#7a4a1e'; c.lineWidth=10; c.beginPath(); c.roundRect(x-240,yBas-720,480,720,[40,40,0,0]); c.fill(); c.stroke();
    c.strokeStyle='rgba(122,74,30,.45)'; c.lineWidth=6; for(const [dx,dy] of [[-190,-670],[20,-670],[-190,-320],[20,-320]]){ c.beginPath(); c.roundRect(x+dx,yBas+dy,170,300,14); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#a07a2c'; c.lineWidth=5; c.beginPath(); c.arc(x+180,yBas-360,22,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#7a4a1e'; c.lineWidth=8; c.beginPath(); c.roundRect(x-120,yBas-640,240,250,24); c.fill(); c.stroke(); }

  const CJ=[272,760], CB=[808,760], XC=[200,540,880], YC=380;
  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=entreE(T,jeu,jeu+.6); fond.save(); fond.globalAlpha=z; porte(fond,540,1010);
      const l=luPS(T,tDeuxJ-.1); lueurPS(fond,540,495,170,170,l); chiffreCH(fond,2,540,495,190,'#e03131',{u:entreE(T,tChJ-.3,tDeuxJ+.1),ombre:false}); fond.restore(); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,q,q+.8); fond.save(); fond.globalAlpha=z;
      haloPS(fond,caseTrace(...CJ),enR?luPS(T,tJaune-.1):0,{ep:40}); haloPS(fond,caseTrace(...CB),enR?luPS(T,tBleue-.1):0,{pale:true});
      caseCraie(fond,...CJ,3,'#fcc419',1,0); caseCraie(fond,...CB,1,'#4dabf7',1,0); fond.restore();
      XC.forEach((x,i)=>{ const v=douxE(entreE(T,tCer-.9+i*.35,tCer+.3+i*.35)); if(v<=0) return; const dx=(1-v)*(1200-x);
        const l=enR?Math.max(luPS(T,tU[i]-.15,tTrois+1.6),luPS(T,tJaune-.1,tBleue-.4)):0; cerceau(fond,x+dx,YC,l,-dx/RC); }); }
    else { const z=entreE(T,acc+.2,acc+1); fond.save(); fond.globalAlpha=z;
      caseCraie(fond,380,650,2,'#ffffff',entreE(T,tSaute-.2,tDeux+.2),Math.max(luPS(T,tDeux-.1,tDoigts+.8),0)); fond.restore();
      if(T>=tDoigts-1.2){ fond.save(); fond.globalAlpha=entreE(T,tDoigts-1.2,tDoigts-.6); carte(fond,850,700,T>=tDoigts-.5?2:0,luPS(T,tDoigts-.4)); fond.restore(); }
      if(T<acc+3.5) ceinturePS(fond,900,300,.8); }
    K.nuit(T); }

  miniPSv(tDoigts+.6,'Le chiffre <span style="color:#d9480f">deux</span>,<br>comme deux doigts !',{y:225,fs:66});
  const f=K.film({ titre:'La marelle', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPSv(cam); dessiner(T); placerV(540,0);
      const s=entreE(T,tSaute-.1,tSaute+.7); scene.y=s>0&&s<1?H_V(70)*Math.sin(Math.PI*s):0; scene.ySol=0;
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(T<q) T>=tDoigts-.4?g.fier():(T>=tSaute-.1?g.montre():g.ouvre());
      else if(T<r) T<K.fin('01-question')?(T<tQuel-.2?g.donne():g.montre()):g.ecoute();
      else if(T<jeu) T>=tJaune-.2&&T<tBleue-.4?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  return f;
};
