/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 08 : « Les grandes cartes » (micro ps_quantite_associer), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot1.md (§6). Le chiffre dit combien il y en a : les doigts, puis les points, puis le chiffre.
   Seul film du lot où l'on voit des chiffres (1, 2, 3), jamais avant leurs doigts et leurs points, et toujours dits ; TRACÉS (chiffreCH de la GS).
   Question : quel chiffre va avec la carte à trois points ? → la carte ROUGE, à droite (3). 12 s de silence.
   ============================================================ */
(function(){ if(typeof mainDoigtsMA==='undefined'){ const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
    const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); }
  /* les chiffres tracés de la GS : seulement les outils, avant le film « chiffres » */
  if(typeof chiffreCH==='undefined'){ const x=new XMLHttpRequest(); x.open('GET','films/margo-gs-paysage-chiffres.js',false); x.send();
    const s=document.createElement('script'); s.textContent=x.responseText.split("FILMS['chiffres']")[0]; document.head.append(s); } })();

FILMS['associer']=function(outils){
  const DUR={'00-accroche':6.839,'01-un-deux':11.286,'02-trois':9.285,'03-question':9.418,'03b-reponse':15.531,'04-jeu':14.3};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor,apres:{'03-question':12.4}}), {FIN,fond,dev,m}=K, [acc,und,tro,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tOh=m0('Oh'), tCartes=m0('cartes');
  const m1=m('01-un-deux'), m2=m('02-trois');
  /* pour chaque rangée : [doigts, points, « chiffre », le nombre dit] */
  const RG=[[m1('doigt'),m1('point'),m1('chiffre',1),m1('un',3)],[m1('doigts'),m1('points'),m1('chiffre',2),m1('deux',3)],[m2('doigts'),m2('points'),m2('chiffre',1),m2('trois',3)]];
  const tComb=m2('combien');
  const mq=m('03-question'), tReg=mq('Regarde'), tQuel=mq('Quel');
  const mr=m('03b-reponse'), tP=[1,2,3].map(k=>mr('point',k)), tTP=mr('points'), tTrois=mr('trois',2), tRouge=mr('rouge'), tVerte=mr('verte'), tDeux=mr('deux');
  const mj=m('04-jeu'), tDess=mj('dessine'), tGP=mj('points'), tChJ=mj('chiffre'), tTrJ=mj('trois',2), tBye=mj('bientôt');

  function decor(c){ let g=c.createLinearGradient(0,0,0,680); g.addColorStop(0,'#fff4da'); g.addColorStop(1,'#ffe8bd'); c.fillStyle=g; c.fillRect(0,0,1920,700);
    c.fillStyle='rgba(255,255,255,.4)'; for(let x=40;x<1920;x+=140) c.fillRect(x,0,60,690);
    /* des étagères de jouets, à gauche, pâles */
    c.fillStyle='#e4b37f'; c.strokeStyle='#a8784a'; c.lineWidth=5; for(const y of [250,450]){ c.beginPath(); c.roundRect(20,y,520,20,6); c.fill(); c.stroke(); }
    for(const [x,y,co] of [[80,250,'#ff8787'],[170,250,'#74c0fc'],[400,250,'#ffd43b'],[110,450,'#8ce99a'],[330,450,'#b197fc'],[450,450,'#ffa94d']]){ c.fillStyle=co; c.beginPath(); c.roundRect(x-36,y-72,72,72,12); c.fill(); }
    /* le plancher et le grand tapis */
    g=c.createLinearGradient(0,690,0,1080); g.addColorStop(0,'#deb887'); g.addColorStop(1,'#c99c66'); c.fillStyle=g; c.fillRect(0,690,1920,390);
    c.strokeStyle='rgba(120,80,40,.18)'; c.lineWidth=3; for(let y=740;y<1080;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    c.fillStyle='#9ad0c2'; c.strokeStyle='#5c9e8f'; c.lineWidth=8; c.beginPath(); c.roundRect(560,720,1340,330,60); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=10; c.setLineDash([30,22]); c.beginPath(); c.roundRect(590,745,1280,280,46); c.stroke(); c.setLineDash([]); }

  const W=300, H=320, carteTr=(x,y,w=W,h=H)=>c=>c.roundRect(x-w/2,y-h/2,w,h,30);
  /* une carte qui se retourne : u = 0 (le dos) → 1 (la face) ; face(c) dessine la face autour de (0, 0) */
  function carteRet(c,x,y,u,face,{w=W,h=H,coul='#ffffff',bord='#868e96',l=0}={}){ if(u<0) return; haloPS(c,carteTr(x,y,w,h),l,{ep:26});
    const sx=Math.abs(Math.cos(Math.PI*Math.min(1,u))), dos=u<.5; c.save(); c.translate(x,y); c.scale(Math.max(.02,sx),1);
    c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.roundRect(-w/2+8,-h/2+12,w,h,30); c.fill();
    c.fillStyle=dos?'#4263eb':coul; c.strokeStyle=dos?'#253a9c':bord; c.lineWidth=9; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,30); c.fill(); c.stroke();
    if(dos){ c.fillStyle='rgba(255,255,255,.55)'; for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){ c.beginPath(); c.arc(i*w*.28,j*h*.28,14,0,7); c.fill(); } }
    else face(c); c.restore(); }
  /* les points d'un dé ; lp = la lumière de chaque point */
  const PTS={1:[[0,0]],2:[[-.26,-.26],[.26,.26]],3:[[-.28,-.28],[0,0],[.28,.28]]};
  const points=(n,s,lp=[],coul='#212529')=>c=>PTS[n].forEach(([a,b],i)=>{ lueurPS(c,a*s,b*s,s*.3,s*.3,lp[i]||0); c.fillStyle=coul; c.beginPath(); c.arc(a*s,b*s,s*.15,0,7); c.fill(); });
  const main=n=>c=>mainDoigtsMA(c,30,H/2-34,1.55,n,'#ffffff');
  const chiffre=(n,u,coul='#17452a',h=230)=>c=>chiffreCH(c,n,0,0,h,coul,{u});
  /* une grande carte vue de face, sans retournement */
  function cartePS(c,x,y,w,h,coul,bord,face,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.roundRect(x-w/2+8,y-h/2+12,w,h,30); c.fill();
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=10; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,30); c.fill(); c.stroke(); c.translate(x,y); face(c); c.restore(); }
  /* une feuille de papier (le jeu) */
  function feuillePS(c,z){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z*1.5); c.translate(1230,560); c.rotate(-.03); c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-470,-330,960,680);
    c.fillStyle='#ffffff'; c.strokeStyle='#adb5bd'; c.lineWidth=5; c.fillRect(-480,-340,960,680); c.strokeRect(-480,-340,960,680); c.restore(); }

  const XC=[830,1230,1630], YR=[195,545,895];
  function dessiner(T){ K.debut();
    if(T>=jeu){ feuillePS(fond,entreE(T,tDess-.8,tDess-.2)); const lj=luPS(T,tTrJ-.1);
      [[-.3,-.3],[0,0],[.3,.3]].forEach(([a,b],i)=>{ const z=entreE(T,tDess+.3+i*.45,tDess+.6+i*.45); if(z<=0) return; const x=1000+a*560, y=560+b*480;
        lueurPS(fond,x,y,90,90,Math.max(luPS(T,tGP-.2,tChJ-.4),lj)); fond.fillStyle='#212529'; fond.beginPath(); fond.arc(x,y,62*douxE(z),0,7); fond.fill(); });
      chiffreCH(fond,3,1520,560,380,'#e03131',{u:entreE(T,tChJ-.2,tTrJ+.2)}); if(lj>0) lueurPS(fond,1520,560,170,230,lj*.6); }
    else if(T>=q){ const enR=T>=r, z=entreE(T,tReg-.6,tReg), zc=entreE(T,tQuel-.6,tQuel);
      const lp=enR?tP.map(t=>Math.max(luPS(T,t-.15,t+1),luPS(T,tTP-.1,tRouge-.2))):[];
      haloPS(fond,carteTr(1230,270,380,380),enR?luPS(T,tTP-.1,tRouge-.2):0,{ep:30});
      cartePS(fond,1230,270,380,380,'#ffffff','#868e96',points(3,380,lp),z);
      const u=enR?douxE(entreE(T,tRouge,tRouge+1)):0, RX=1450+(1640-1450)*u, RY=790+(270-790)*u;
      haloPS(fond,carteTr(1010,790,300,360),enR?luPS(T,tVerte-.1):0,{pale:true}); haloPS(fond,carteTr(RX,RY,300,360),enR?luPS(T,tTrois-.1):0,{ep:40});
      cartePS(fond,1010,790,300,360,'#8ce99a','#2b8a3e',chiffre(2,1,'#17452a',250),zc); cartePS(fond,RX,RY,300,360,'#ff8787','#c92a2a',chiffre(3,1,'#17452a',250),zc); }
    else if(T>=und){ RG.forEach(([td,tp,tc,tn],i)=>{ const n=i+1, lc=i===2?luPS(T,tComb-.2):0, y=YR[i];
        carteRet(fond,XC[0],y,entreE(T,td-.7,td-.1),main(n),{l:Math.max(luPS(T,td,td+1.1),lc)});
        carteRet(fond,XC[1],y,entreE(T,tp-.7,tp-.1),points(n,H*.92),{l:Math.max(luPS(T,tp,tp+1.1),lc)});
        carteRet(fond,XC[2],y,entreE(T,tc-.7,tc-.1),chiffre(n,entreE(T,tc-.05,tn+.25)),{l:Math.max(luPS(T,tn,tn+1.2),lc)}); }); }
    else { const l=luPS(T,tCartes-.3,tCartes+1.6); for(let k=4;k>=0;k--) carteRet(fond,1240+k*26,820-k*18,0,()=>{},{w:380,h:400,l:k===0?l:0}); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1740,110,1);
    K.nuit(T); }

  miniPS(tro+5.5,'Le chiffre dit<br><span style="color:#d9480f">combien</span> il y en a',{y:22,fs:62,x:1080,w:800});
  const f=K.film({ titre:'Les grandes cartes', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<und) T>=tOh?g.ouvre():g.montre();
      else if(T<q) T>=tComb-.2&&T<tComb+1.6?g.fier():g.montre();
      else if(T<r) T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T>=tTrois&&T<tVerte-.3?g.fier():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
