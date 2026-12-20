/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 26 : « Ma rue » (micro ps_temps_jour_nuit), 19/12/2026.
   Script : manim/SCRIPTS-ti-margo-ps-lot3.md (§26, numéro 26). Le jour, il fait clair, le soleil est là ;
   la nuit, il fait noir, la lune est là. Mot nouveau : la nuit. Aucun nombre dit ni montré.
   La même rue, sans bouger : le ciel passe lentement du bleu au bleu nuit (jamais noir), la lune, les étoiles, le lampadaire.
   Question : deux images de la mare aux canards → à DROITE, la nuit (la bonne) ; à gauche, le jour. 12 s de silence.
   Écart : Ti Margo n'est pas en pyjama (le personnage 3D garde son sac).
   ============================================================ */
(function(){ if(typeof doudouMA!=='undefined') return; const x=new XMLHttpRequest(); x.open('GET','films/margo-dessins-maternelle.js',false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); })();
FILMS['jour-nuit']=function(outils){
  const DUR={'00-accroche':5.872,'01-jour':8.783,'02-nuit':9.707,'03-question':9.384,'03b-reponse':12.489,'04-jeu':13.151};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor:()=>{},apres:{'03-question':12.4}}), {fond,dev,m}=K, [acc,jou,nui,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tRue=m0('rue'), tCiel=m0('ciel');
  const m1=m('01-jour'), tJour1=m1('jour'), tSoleil1=m1('soleil'), tClair=m1('clair'), tEnfants=m1('enfants');
  const m2=m('02-nuit'), tNuit2=m2('nuit'), tLune2=m2('lune'), tNoir=m2('noir'), tLampes=m2('lampes'), tDormir=m2('dormir');
  const mq=m('03-question'), tMare=mq('mare'), tImages=mq('images'), tMontre=mq('montre');
  const mr=m('03b-reponse'), tIci=mr('ici'), tLuneR=mr('lune'), tCanR=mr('canards'), tEtR=mr('et'), tSoleilR=mr('soleil');
  const mj=m('04-jeu'), tFen=mj('fenetre'), tJourJ=mj('jour'), tNuitJ=mj('nuit'), tBye=mj('bientot');

  const mix=(a,b,u)=>{ const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const A=h(a),B=h(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
  /* le ciel : u = 0 le jour, 1 la nuit (bleu nuit, jamais noir) */
  function ciel(c,x,y,w,h,u){ const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,mix('#4dabf7','#1b2a5e',u)); g.addColorStop(1,mix('#d0ebff','#34508f',u)); c.fillStyle=g; c.fillRect(x,y,w,h); }
  function soleil(c,x,y,R,z,l=0){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,R*1.9,R*1.9,l); c.strokeStyle='#fab005'; c.lineWidth=R*.12; c.lineCap='round';
    for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(x+Math.cos(a)*R*1.2,y+Math.sin(a)*R*1.2); c.lineTo(x+Math.cos(a)*R*1.55,y+Math.sin(a)*R*1.55); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#f08c00'; c.lineWidth=R*.07; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.lineCap='butt'; c.restore(); }
  function lune(c,x,y,R,z,l=0){ if(z<=0) return; c.save(); c.globalAlpha=z; lueurPS(c,x,y,R*1.9,R*1.9,l); c.shadowColor='#fff3bf'; c.shadowBlur=R*.6;
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.shadowBlur=0; c.fillStyle='rgba(230,200,120,.45)';
    for(const [a,b,r] of [[-.35,-.2,.2],[.3,.25,.16],[.1,-.45,.11],[-.15,.45,.12]]){ c.beginPath(); c.arc(x+a*R,y+b*R,r*R,0,7); c.fill(); } c.restore(); }
  function etoiles(c,pts,z){ if(z<=0) return; c.save(); c.globalAlpha=z; c.fillStyle='#fff9db'; for(const [x,y,r] of pts){ c.beginPath(); for(let k=0;k<10;k++){ const a=k*Math.PI/5-Math.PI/2, rr=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); } c.restore(); }
  const ETO=[[300,90,16],[470,190,12],[820,70,18],[1040,190,12],[1250,90,15],[1450,230,11],[1820,330,14],[700,300,10]];
  /* une maison de la rue : x gauche, largeur, haut du mur, couleur du mur, du toit ; fen = la fenêtre allumée la nuit */
  function maison(c,x,w,y,mur,toit,porte){ c.fillStyle=mur; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=5; c.fillRect(x,y,w,800-y); c.strokeRect(x,y,w,800-y);
    c.fillStyle=toit; c.beginPath(); c.moveTo(x-30,y); c.lineTo(x+w/2,y-150); c.lineTo(x+w+30,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.strokeStyle='#1864ab'; c.lineWidth=5; for(const fx of [x+w*.2,x+w*.62]){ c.fillRect(fx,y+60,w*.2,w*.2); c.strokeRect(fx,y+60,w*.2,w*.2); }
    if(porte){ c.fillStyle='#1c7ed6'; c.fillRect(x+w*.4,800-200,w*.22,200); c.strokeRect(x+w*.4,800-200,w*.22,200); } }
  function lampadaire(c,x,on){ c.fillStyle='#495057'; c.fillRect(x-9,380,18,420); c.fillRect(x-9,380,90,14); c.fillStyle=on>0?mix('#dee2e6','#fff3bf',on):'#dee2e6'; c.strokeStyle='#343a40'; c.lineWidth=4;
    c.beginPath(); c.moveTo(x+50,394); c.lineTo(x+100,394); c.lineTo(x+112,440); c.lineTo(x+38,440); c.closePath(); c.fill(); c.stroke(); }
  /* un enfant sans nom qui joue : (x, bas y), t-shirt, cheveux ; les bras bougent */
  function enfant(c,x,y,tee,chev,T,k){ c.save(); c.translate(x,y); c.lineJoin='round'; c.lineCap='round'; const b=Math.sin(T*5+k*2)*.35;
    c.strokeStyle='#343a40'; c.lineWidth=22; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*22,-110); c.lineTo(sx*30,-6); c.stroke(); }
    c.fillStyle='#343a40'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*36,0,24,12,0,0,7); c.fill(); }
    c.strokeStyle='#f3c9a0'; c.lineWidth=18; for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*48,-215); c.lineTo(sx*95,-245+sx*b*60); c.stroke(); }
    c.fillStyle=tee; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=5; c.beginPath(); c.roundRect(-55,-235,110,135,24); c.fill(); c.stroke();
    c.fillStyle='#f3c9a0'; c.beginPath(); c.arc(0,-290,56,0,7); c.fill(); c.stroke();
    c.fillStyle=chev; c.beginPath(); c.arc(0,-300,58,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill();
    c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*20,-290,6,0,7); c.fill(); }
    c.strokeStyle='#c92a2a'; c.lineWidth=5; c.beginPath(); c.arc(0,-272,16,.3,Math.PI-.3); c.stroke(); c.lineCap='butt'; c.restore(); }
  /* la rue entière ; u = nuit (0 → 1), on = les lampes allumées, enf = les enfants et l'oiseau */
  function rue(c,T,u,on,enf,lS=0,lL=0){ ciel(c,0,0,1920,800,u); soleil(c,1720,170,95,1-u,lS);
    c.fillStyle='#69db7c'; c.fillRect(0,740,1920,60);
    maison(c,40,300,430,'#ffe8cc','#e8590c',true); maison(c,720,380,470,'#d3f9d8','#c92a2a',false); maison(c,1380,420,450,'#fff3bf','#1c7ed6',false);   /* ml4 : la maison orange s'arrête à 340, loin de la queue */
    lampadaire(c,1190,on);
    c.fillStyle='#adb5bd'; c.fillRect(0,800,1920,280); c.fillStyle='#ced4da'; c.fillRect(0,800,1920,30); c.fillStyle='#fff'; for(let x=40;x<1920;x+=220) c.fillRect(x,950,120,14);
    if(enf>0){ c.save(); c.globalAlpha=enf; const v=Math.abs(Math.sin(T*2.6));
      enfant(c,930,1010,'#f06595','#5c3a1e',T,0); enfant(c,1560,1010,'#4dabf7','#212529',T,1); balleMA(c,1245,960-200*v,38);
      /* l'oiseau sur le toit de la maison verte */
      c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.ellipse(910,318,34,24,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(938,300,16,0,7); c.fill(); c.stroke();
      c.fillStyle='#fab005'; c.beginPath(); c.moveTo(952,298); c.lineTo(970,304); c.lineTo(952,308); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(942,296,3,0,7); c.fill();
      c.strokeStyle='#1864ab'; c.lineWidth=5; for(const k of [0,1]){ const d=(T*1.3+k*.5)%1; c.globalAlpha=enf*(1-d); c.beginPath(); c.arc(985+30*d+k*20,270-50*d,9,0,7); c.stroke(); c.beginPath(); c.moveTo(994+30*d+k*20,270-50*d); c.lineTo(994+30*d+k*20,236-50*d); c.stroke(); } c.restore(); }
    if(u>0){ c.fillStyle=`rgba(16,28,72,${.42*u})`; c.fillRect(0,0,1920,1080); lune(c,1720,170,90,u,lL); etoiles(c,ETO,u);
      if(on>0){ c.save(); c.globalAlpha=on; const g=c.createRadialGradient(1265,450,10,1265,560,420); g.addColorStop(0,'rgba(255,236,153,.75)'); g.addColorStop(1,'rgba(255,236,153,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(1235,440); c.lineTo(1300,440); c.lineTo(1500,800); c.lineTo(1030,800); c.closePath(); c.fill();
        lampadaire(c,1190,on); c.fillStyle='#ffe066'; c.fillRect(796,530,76,76); c.fillStyle='rgba(255,224,102,.35)'; c.fillRect(780,514,108,108); c.restore(); } } }

  /* un canard de la mare : nage (tête levée) ou dort (tête sous l'aile) */
  function canard(c,x,y,s,dort,l=0){ c.save(); c.translate(x,y); c.scale(s,s); lueurPS(c,0,-20,120,90,l); c.lineJoin='round'; c.lineWidth=5;
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.moveTo(-90,0); c.quadraticCurveTo(-100,-70,-20,-60); c.quadraticCurveTo(70,-60,90,-10); c.quadraticCurveTo(60,20,-90,0); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.beginPath(); c.ellipse(-10,-28,45,22,-.15,0,7); c.fill(); c.stroke();
    if(!dort){ c.fillStyle='#fff'; c.beginPath(); c.arc(60,-90,32,0,7); c.fill(); c.stroke(); c.fillStyle='#fd7e14'; c.strokeStyle='#d9480f'; c.beginPath(); c.moveTo(86,-96); c.lineTo(122,-86); c.lineTo(86,-78); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#000'; c.beginPath(); c.arc(68,-98,5,0,7); c.fill(); }
    else { c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.beginPath(); c.arc(30,-62,30,0,7); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(38,-64,9,.2,Math.PI-.2); c.stroke();
      c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(4,-50); c.lineTo(-18,-44); c.lineTo(4,-40); c.closePath(); c.fill();
      c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.ellipse(-12,-40,40,20,-.3,0,7); c.fill(); c.stroke(); }
    c.restore(); }
  /* une image de la mare : i = 0 le jour, 1 la nuit ; ls = [lumière du soleil ou de la lune, des canards] */
  function mare(c,i,z,l,pale,ls){ if(z<=0) return; const x=[1000,1590][i], y0=170, w=540, h=600; c.save(); c.globalAlpha=z;
    if(l>0) haloPS(c,cc=>cc.roundRect(x-w/2,y0,w,h,34),l,{pale,ep:26});
    c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.roundRect(x-w/2,y0,w,h,34); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.roundRect(x-w/2+4,y0+4,w-8,h-8,30); c.clip(); ciel(c,x-w/2,y0,w,h,i?1:0);
    if(i) { lune(c,x+150,y0+110,58,1,ls[0]); etoiles(c,[[x-170,y0+70,13],[x-40,y0+130,10],[x+10,y0+60,12],[x-200,y0+200,9]],1); } else soleil(c,x+150,y0+110,58,1,ls[0]);
    c.fillStyle=i?'#2b6b3a':'#69db7c'; c.fillRect(x-w/2,y0+300,w,h-300);
    c.fillStyle=i?'#2f4f8f':'#74c0fc'; c.strokeStyle=i?'#1b2a5e':'#1c7ed6'; c.lineWidth=6; c.beginPath(); c.ellipse(x,y0+450,230,100,0,0,7); c.fill(); c.stroke();
    canard(c,x-100,y0+475,.95,!!i,ls[1]); canard(c,x+100,y0+455,.95,!!i,ls[1]);
    if(i){ c.fillStyle='rgba(16,28,72,.2)'; c.fillRect(x-w/2,y0,w,h); } c.restore(); c.restore(); }
  /* le jeu : la fenêtre ; le ciel derrière passe du jour à la nuit */
  function fenetre(c,T){ c.fillStyle='#fff3d6'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,212,120,.22)'; for(let x=0;x<1920;x+=96) c.fillRect(x,0,44,1080);
    const X=860, Y=150, W=660, H=620, u=douxE(entreE(T,tNuitJ-.5,tNuitJ+.8)), z=entreE(T,jeu+.2,jeu+.9);
    c.save(); c.globalAlpha=z; c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=10; c.beginPath(); c.roundRect(X-30,Y-30,W+60,H+60,18); c.fill(); c.stroke();
    ciel(c,X,Y,W,H,u); soleil(c,X+470,Y+180,80,1-u,luPS(T,tJourJ-.2,tJourJ+1.2)); lune(c,X+470,Y+180,76,u,luPS(T,tNuitJ+.4)); etoiles(c,[[X+120,Y+110,14],[X+260,Y+220,11],[X+90,Y+330,10]],u);
    c.fillStyle=mix('#8ce99a','#2b6b3a',u); c.fillRect(X,Y+H-130,W,130);
    c.strokeStyle='#fff'; c.lineWidth=22; c.beginPath(); c.moveTo(X+W/2,Y); c.lineTo(X+W/2,Y+H); c.moveTo(X,Y+H/2); c.lineTo(X+W,Y+H/2); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=6; c.strokeRect(X,Y,W,H);
    c.fillStyle='#e0a96d'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(X-70,Y+H+20,W+140,40,10); c.fill(); c.stroke(); c.restore();
    c.fillStyle='#d8a36c'; c.fillRect(0,950,1920,130); }

  function dessiner(T){ K.debut();
    if(T>=jeu){ fenetre(fond,T); K.nuit(T); return; }
    if(T<q){ const u=T>=nui?douxE(entreE(T,nui,tLune2-.2)):0, on=T>=nui?entreE(T,tLampes-.2,tLampes+.6):0;
      const enf=T<jou?0:(T<nui?entreE(T,tEnfants-.8,tEnfants):1-entreE(T,nui,nui+1.2));
      const lS=Math.max(luPS(T,tCiel-.2,tCiel+1.2)*.6,T<nui?luPS(T,tSoleil1-.2,tClair+1.4):0), lL=luPS(T,tLune2-.2,tNoir+1);
      rue(fond,T,u,on,enf,lS,lL);
      if(T<acc+3.5) ceinturePS(fond,1500,960,.6); }
    else { /* corr-3 : l'écran repeint en entier (mur clair, trottoir) : ni soleil ni lampadaire de la rue autour des deux images */
      { const g=fond.createLinearGradient(0,0,0,800); g.addColorStop(0,'#f8f0fc'); g.addColorStop(1,'#eebefa'); fond.fillStyle=g; fond.fillRect(0,0,1920,800); }
      fond.fillStyle='#adb5bd'; fond.fillRect(0,800,1920,280); fond.fillStyle='#ced4da'; fond.fillRect(0,800,1920,30);
      const enR=T>=r, z=enR?1:entreE(T,q+.2,q+.9);
      const lI=enR?[luPS(T,tEtR-.2,tSoleilR+1.6)*.9,luPS(T,tIci-.3)]:[luPS(T,tImages-.2,tImages+1.2)*.5,luPS(T,tImages-.2,tImages+1.2)*.5];
      mare(fond,0,z,lI[0],enR,[enR?luPS(T,tSoleilR-.2,tSoleilR+1.4):0,0]);
      mare(fond,1,z,lI[1],false,[enR?luPS(T,tLuneR-.2,tLuneR+1.4):0,enR?luPS(T,tCanR-.2,tCanR+1.4):0]); }
    K.nuit(T); }

  miniPS(tLampes+1.2,'Le jour…<br>la <span style="color:#1b2a5e">nuit</span> !',{y:24,fs:76,x:560,w:600});
  const f=K.film({ titre:'Ma rue', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); dessiner(T); scene.x=X_PS(T<q?280:300); scene.ry=.2;
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<jou) T>=tCiel-.5?g.montre():g.ouvre();
      else if(T<nui) T>=tSoleil1-.4&&T<tEnfants-.4?g.montre():g.fier();
      else if(T<q) T>=tDormir-.5?g.ecoute():(T>=tLune2-.4&&T<tNoir?g.montre():g.regarde());
      else if(T<r) T<K.fin('03-question')?(T<tMontre?g.montre():g.ouvre()):g.ecoute();
      else if(T<jeu) T>=tIci-.3&&T<tEtR-.2?g.fier():g.montre();
      else if(T<tBye-.2) T>=tFen-.5&&T<tNuitJ+.8?g.montre():g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.fier(); } });
  f.question.rebours=12; return f;
};
