/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 55 : « Les buissons du paysagiste » (notion « Les motifs », micro gs_motif_intrus), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-intrus-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans un grand parc. Colin est paysagiste : gros gants orange, sécateur, brouette de plantes. Ti Margo tient sa pelle.
   01 : une allée de tulipes rose, jaune (trois fois) ; 02 : rose, jaune, rose, BLEUE, rose, jaune : le doigt de Ti Margo s'arrête sur la bleue, sa main l'arrache et plante une jaune.
   Q1 : neuf tulipes rouge, blanche, blanche, rouge, blanche, VIOLETTE, rouge, blanche, blanche ; choix dans trois pots sur l'établi : A rouge, B blanche, C violette → C.
   Q2 : neuf buissons grand, petit, petit, grand, petit, GRAND, grand, petit, petit ; chapeau sur le 4e, arrosoir sur le 6e, gants sur le 8e : A chapeau, B arrosoir, C gants → B.
   Pendant les questions, rien ne montre l'intrus. À la réponse, le doigt avance d'objet en objet au rythme de la voix et s'arrête sur l'intrus au mot « Stop ».
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans le dessin.
   ============================================================ */
FILMS['motif-intrus']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.795,'01-regle':13.35,'02-intrus':16.365,'03-question':19.275,'03b-reponse':17.445,'04-question':21.745,'04b-reponse':25.225,'05-appris':9.85,'06-fin':3.14};
  /* ---------- les places (lues par les décors : déclarées avant le kit) ---------- */
  const XA=[235,525,815,1105,1395,1685], YA=712, SA=1.6, SOLA=[690,742];                 /* l'allée de 01-02 */
  const XQ=Array.from({length:9},(_,i)=>75+140*i), YQ=792, SQ=1.05, SOLQ=[770,822];       /* la rangée de tulipes de Q1 */
  const XP=[190,430,670], YP=440, SPT=.95;                                                 /* les pots des choix, sur l'établi */
  const XB=XQ, YB=800, SOLB=[780,832];                                                     /* la rangée de buissons de Q2 */
  const GRAND=[122,270], PETIT=[106,100];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-regle':1.4,'02-intrus':1.4,'03-question':10.4,'03b-reponse':1.6,'04-question':10.4,'04b-reponse':2.0,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tCol=m0('Colin'), tCol2=m0('Colin',2), tPays=m0('paysagiste'), tFle=m0('fleurs'), tArb=m0('arbres'), tBui=m0('buissons'), tPour=m0('pour'), tErr=m0('erreurs'), tIntr0=m0('intrus');
  const m1=m('01-regle'), tVoici=m1('Voici'), D1=[m1('rose'),m1('jaune'),m1('rose',2),m1('jaune',2),m1('rose',3),m1('jaune',3)], tRegle1=m1('règle'), tUneR1=m1('rose',4), tUneJ1=m1('jaune',4), tRec1=m1('recommence');
  const m2=m('02-intrus'), D2=[m2('rose'),m2('jaune'),m2('rose',2),m2('bleue')], tStop2=m2('Stop'), tVa2=m2('va'), tIci2=m2('Ici'), tJau2=m2('jaune',2), tBle2=m2('bleue',2), tIntr2=m2("l'intrus"), tRemp=m2('remplace'), tVoila=m2('voilà');
  const mq=m('03-question'), tRouQ=mq('rouge'), tBlaQ=mq('blanches'), tRecQ=mq('recommence'), tQuelle=mq('Quelle'), cq1=[mq('rouge',2),mq('blanche'),mq('violette')];
  const mr=m('03b-reponse'), W1=[mr('rouge'),mr('blanche'),mr('blanche',2),mr('rouge',2),mr('blanche',3),mr('violette')], tStopR=mr('Stop'), tIciR=mr('Ici'), tBlaR=mr('blanche',4), tVioR=mr('violette',2), tIntrR=mr("l'intrus"), tRouges=mr('rouges'), tBlanches=mr('blanches'), tPlaceR=mr('place');
  const mq2=m('04-question'), tGraQ=mq2('grand'), tPetQ=mq2('petits'), tRecQ2=mq2('recommence'), tMais=mq2('Mais'), tPose=mq2('posé'), cq2=[mq2('chapeau'),mq2("l'arrosoir"),mq2('gants')];
  const ms=m('04b-reponse'), W2=[ms('grand'),ms('petit'),ms('petit',2),ms('grand',2),ms('petit',3),ms('grand',3)], tStopS=ms('Stop'), tIciS=ms('Ici'), tPetS=ms('petit',4), tArrS=ms("l'arrosoir"), tIntrS=ms("l'intrus"),
    tChapS=ms('chapeau'), tGraS=ms('grand',4), tPlaceS=ms('place'), tGantsS=ms('gants'), tPetS2=ms('petit',5), tAussi=ms('aussi'), tClic1=ms('Clic'), tClic2=ms('clic',2), tColS=ms('Colin'), tPetit6=ms('petit',6);
  const mA=m('05-appris'), tDisA=mA('dis'), tToutA=mA('tout'), tMontreA=mA('montre'), tObjA=mA('objet'), tQuandA=mA('quand'), tStopA=mA('stop'), tJaiA=mA("J'ai"), tIntrA=mA("l'intrus");
  const finTitre=tCol-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const secoue=(T,t)=>T>t&&T<t+.9?14*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const finR2=tAussi+.45;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe IN) ---------- */
  function toileSvgIN(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
    const pt=(x,y)=>`${n(x)} ${n(y)}`, mul=(a,b,e,g,h,i)=>{ const [A,B,C,D,E,F]=M; M=[A*a+C*b,B*a+D*b,A*e+C*g,B*e+D*g,A*h+C*i+E,B*h+D*i+F]; };
    const o={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',globalAlpha:1,
      save(){ S.push([M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]); }, restore(){ [M,o.fillStyle,o.strokeStyle,o.lineWidth,o.lineCap,o.lineJoin,o.globalAlpha,tiret]=S.pop(); },
      translate(x,y){ mul(1,0,0,1,x,y); }, scale(x,y){ mul(x,0,0,y,0,0); }, rotate(a){ const c=Math.cos(a), s=Math.sin(a); mul(c,s,-s,c,0,0); }, setLineDash(v){ tiret=v.join(' '); },
      beginPath(){ d=''; }, closePath(){ d+='Z'; }, moveTo(x,y){ d+='M'+pt(x,y); }, lineTo(x,y){ d+=(d?'L':'M')+pt(x,y); }, quadraticCurveTo(a,b,x,y){ d+=`Q${pt(a,b)} ${pt(x,y)}`; }, bezierCurveTo(a,b,e,g,x,y){ d+=`C${pt(a,b)} ${pt(e,g)} ${pt(x,y)}`; },
      ellipse(x,y,a,b,r,t0,t1){ const q=t=>[x+a*Math.cos(t)*Math.cos(r)-b*Math.sin(t)*Math.sin(r),y+a*Math.cos(t)*Math.sin(r)+b*Math.sin(t)*Math.cos(r)], D=Math.min(2*PI,t1-t0), k=Math.max(1,Math.ceil(D/2)); d+=(d?'L':'M')+pt(...q(t0)); for(let i=1;i<=k;i++) d+=`A${n(a)} ${n(b)} ${n(r*180/PI)} 0 1 ${pt(...q(t0+D*i/k))}`; if(D>=2*PI-.001) d+='Z'; },
      arc(x,y,r,t0,t1){ o.ellipse(x,y,r,r,0,t0,t1); }, rect(x,y,w,h){ d+=`M${pt(x,y)}h${n(w)}v${n(h)}h${n(-w)}Z`; },
      roundRect(x,y,w,h,r){ const [a,b,e,g]=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)), A=(q,x,y)=>`A${n(q)} ${n(q)} 0 0 1 ${pt(x,y)}`; d+=`M${pt(x+a,y)}L${pt(x+w-b,y)}${A(b,x+w,y+b)}L${pt(x+w,y+h-e)}${A(e,x+w-e,y+h)}L${pt(x+g,y+h)}${A(g,x,y+h-g)}L${pt(x,y+a)}${A(a,x+a,y)}Z`; },
      att(){ return `transform="matrix(${M.map(v=>+v.toFixed(4)).join(' ')})"${o.globalAlpha<1?` opacity="${n(o.globalAlpha)}"`:''}`; },
      fill(){ P.push(`<path d="${d}" fill="${o.fillStyle}" ${o.att()}/>`); }, stroke(){ P.push(`<path d="${d}" fill="none" stroke="${o.strokeStyle}" stroke-width="${n(o.lineWidth)}" stroke-linecap="${o.lineCap}" stroke-linejoin="${o.lineJoin}"${tiret?` stroke-dasharray="${tiret}"`:''} ${o.att()}/>`); },
      fillRect(x,y,w,h){ const g=d; d=''; o.rect(x,y,w,h); o.fill(); d=g; }, svg:()=>P.join('') }; return o; }

  /* ---------- une tulipe : (x, yb) = le pied de la tige ; s = l'échelle ; h = la pousse (0 → 1) ; l = lumière dorée ; rg = l'anneau rouge de l'intrus ---------- */
  const TUL={rose:['#f783ac','#a61e5a'],jaune:['#ffd43b','#a86f00'],bleue:['#3b8ef0','#0b4a8f'],rouge:['#f03e3e','#8f1111'],blanche:['#ffffff','#5c6670'],violette:['#ae3ec9','#5f1f7a']};
  const TIGE=150, COUPE=122;
  function coupeIN(c){ c.beginPath(); c.moveTo(-50,-80); c.bezierCurveTo(-56,-24,-30,0,0,0); c.bezierCurveTo(30,0,56,-24,50,-80); c.lineTo(44,-118); c.lineTo(22,-88); c.lineTo(0,-122); c.lineTo(-22,-88); c.lineTo(-44,-118); c.closePath(); }
  function tulipeIN(c,k,x,yb,{s=1,h=1,l=0,rg=0,alpha=1,bulbe=false,a=0}={}){ if(alpha<=0||h<=0) return; const [f,b]=TUL[k], t=TIGE*h; c.save(); c.translate(x,yb); c.rotate(a); c.scale(s,s); c.globalAlpha*=alpha; c.lineJoin='round'; c.lineCap='round';
    /* le bulbe et ses racines, quand on l'arrache */
    if(bulbe){ c.strokeStyle='#8a6a48'; c.lineWidth=3; for(const u of [-14,-6,2,10,16]){ c.beginPath(); c.moveTo(u*.6,36); c.quadraticCurveTo(u,50,u*1.3,62); c.stroke(); }
      c.fillStyle='#f1e3c6'; c.strokeStyle='#8a6a48'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-4); c.bezierCurveTo(16,6,26,22,18,34); c.quadraticCurveTo(0,42,-18,34); c.bezierCurveTo(-26,22,-16,6,0,-4); c.closePath(); c.fill(); c.stroke(); }
    /* la tige, les deux feuilles */
    c.strokeStyle='#1b5e20'; c.lineWidth=14; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(4,-t*.5,0,-t); c.stroke(); c.strokeStyle='#2f9e44'; c.lineWidth=8; c.stroke();
    const fe=Math.min(1,h*1.3); c.save(); c.scale(fe,fe); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
    c.beginPath(); c.moveTo(-2,-6); c.quadraticCurveTo(-46,-36,-36,-112); c.quadraticCurveTo(-10,-64,-2,-6); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(2,-10); c.quadraticCurveTo(44,-30,32,-96); c.quadraticCurveTo(10,-56,2,-10); c.closePath(); c.fill(); c.stroke(); c.restore();
    /* la fleur */ c.translate(0,-t); const z=Math.max(.05,h); c.scale(z,z);
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; coupeIN(c); c.stroke(); c.stroke(); c.restore(); }
    if(rg>.02){ c.save(); c.globalAlpha*=Math.min(1,rg); c.shadowColor='#e03131'; c.shadowBlur=30; c.strokeStyle='#ff6b6b'; c.lineWidth=11; c.beginPath(); c.ellipse(0,-58,86,92,0,0,2*PI); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=6; c.stroke(); c.restore(); }
    c.fillStyle=f; coupeIN(c); c.fill();
    if(k==='blanche'){ c.fillStyle='rgba(173,181,189,.35)'; c.beginPath(); c.ellipse(20,-52,16,34,.1,0,2*PI); c.fill(); }
    c.strokeStyle=b; c.globalAlpha*=.55; c.lineWidth=4; c.beginPath(); c.moveTo(-24,-90); c.quadraticCurveTo(-30,-18,0,-3); c.quadraticCurveTo(30,-18,24,-90); c.stroke(); c.globalAlpha/=.55;
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-26,-50,8,22,.15,0,2*PI); c.fill();
    c.strokeStyle=b; c.lineWidth=5; coupeIN(c); c.stroke(); c.restore(); }
  /* la terre de la plate-bande, devant le pied des tiges ; trous = les places vides */
  function terreIN(c,x0,x1,[y0,y1],trous=[]){ c.save(); c.fillStyle='#7a4b2a'; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,12); c.fill(); c.fillStyle='#93613a'; c.beginPath(); c.roundRect(x0,y0,x1-x0,14,[12,12,0,0]); c.fill();
    c.fillStyle='rgba(50,25,10,.35)'; for(let x=x0+30;x<x1;x+=57){ c.beginPath(); c.ellipse(x,(y0+y1)/2+((x*7)%13)-4,7,4,0,0,7); c.fill(); }
    for(const [x,o] of trous){ if(o<=.02) continue; c.globalAlpha=o; c.fillStyle='#3b2314'; c.beginPath(); c.ellipse(x,y0+12,34,10,0,0,7); c.fill(); c.globalAlpha=1; }
    c.strokeStyle='#4a2c14'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,12); c.stroke(); c.restore(); }

  /* ---------- un buisson taillé : (x, yb) = le bas ; w, h = largeur, hauteur ---------- */
  function contourBuisIN(c,w,h,e=0){ c.beginPath(); for(let i=0;i<=72;i++){ const a=i/72*2*PI, r=1+.045*Math.sin(a*11)+.02*Math.sin(a*5+1); const x=Math.cos(a)*(w/2+e)*r, y=-h/2+Math.sin(a)*(h/2+e)*r; i?c.lineTo(x,y):c.moveTo(x,y); } c.closePath(); }
  function buissonIN(c,x,yb,w,h,{l=0,rg=0,dx=0}={}){ c.save(); c.translate(x+dx,yb); c.lineJoin='round';
    c.fillStyle='rgba(40,60,20,.3)'; c.beginPath(); c.ellipse(6,4,w*.55,12,0,0,7); c.fill();
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=20; contourBuisIN(c,w,h,6); c.stroke(); c.stroke(); c.restore(); }
    if(rg>.02){ c.save(); c.globalAlpha=Math.min(1,rg); c.shadowColor='#e03131'; c.shadowBlur=30; c.strokeStyle='#ff6b6b'; c.lineWidth=11; c.beginPath(); c.ellipse(0,-h/2,w/2+30,h/2+30,0,0,2*PI); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=6; c.stroke(); c.restore(); }
    c.fillStyle='#2f9e44'; contourBuisIN(c,w,h); c.fill();
    c.save(); contourBuisIN(c,w,h); c.clip(); c.fillStyle='#51cf66'; for(let i=0;i<14;i++){ const u=((i*37)%100)/100-.5, v=((i*61)%100)/100; c.beginPath(); c.ellipse(u*w*.8,-h*(.12+.76*v),9,6,i,0,7); c.fill(); }
    c.fillStyle='rgba(20,70,30,.35)'; c.beginPath(); c.ellipse(w*.18,-h*.42,w*.36,h*.46,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-w*.2,-h*.66,w*.14,h*.2,-.3,0,7); c.fill(); c.restore();
    c.strokeStyle='#1b5e20'; c.lineWidth=5; contourBuisIN(c,w,h); c.stroke(); c.restore(); }
  /* les objets posés : (x, y) = le point posé (le bas) */
  function chapeauIN(c,x,y,{s=1,l=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-26,84,46,0,0,7); c.fill(); c.restore(); }
    c.fillStyle='#e9b44c'; c.strokeStyle='#8a5a1a'; c.lineWidth=5; c.beginPath(); c.ellipse(0,-8,70,16,0,0,2*PI); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-38,-12); c.bezierCurveTo(-40,-62,40,-62,38,-12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#8f1111'; c.lineWidth=3; c.beginPath(); c.moveTo(-39,-14); c.quadraticCurveTo(0,-4,39,-14); c.lineTo(39,-26); c.quadraticCurveTo(0,-16,-39,-26); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(138,90,26,.5)'; c.lineWidth=2.5; for(const u of [-22,-8,8,22]){ c.beginPath(); c.moveTo(u*1.4,-34); c.lineTo(u,-50); c.stroke(); } c.restore(); }
  function arrosoirIN(c,x,y,{s=1,l=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(-14,-50,96,62,0,0,7); c.fill(); c.restore(); }
    /* le bec, vers la gauche, avec sa pomme */ c.strokeStyle='#1864ab'; c.lineWidth=18; c.beginPath(); c.moveTo(-26,-22); c.lineTo(-78,-74); c.stroke(); c.strokeStyle='#4dabf7'; c.lineWidth=10; c.stroke();
    c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.ellipse(-86,-82,16,10,-PI/4,0,2*PI); c.fill(); c.stroke();
    /* la poignée */ c.strokeStyle='#1864ab'; c.lineWidth=14; c.beginPath(); c.moveTo(-14,-72); c.quadraticCurveTo(10,-112,40,-62); c.stroke(); c.strokeStyle='#74c0fc'; c.lineWidth=6; c.stroke();
    /* la cuve */ c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(-32,-70); c.lineTo(32,-70); c.lineTo(38,0); c.lineTo(-38,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#a5d8ff'; c.beginPath(); c.ellipse(0,-70,32,8,0,0,2*PI); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.roundRect(-24,-60,10,50,5); c.fill(); c.restore(); }
  function gantIN(c,a,g){ c.save(); c.rotate(a); c.scale(g,1); c.fillStyle='#f59f00'; c.strokeStyle='#8f4d00'; c.lineWidth=4;
    c.beginPath(); c.roundRect(-30,-22,52,40,14); c.fill(); c.stroke(); for(const [u,v,w] of [[22,-20,34],[24,-8,38],[24,4,36],[20,14,30]]){ c.beginPath(); c.roundRect(u-6,v-5,w,11,5.5); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(-10,-36,14,28,7); c.fill(); c.stroke(); c.fillStyle='#4263eb'; c.strokeStyle='#1c3a9e'; c.beginPath(); c.roundRect(-52,-24,26,44,7); c.fill(); c.stroke(); c.restore(); }
  function gantsIN(c,x,y,{s=1,l=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=30; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-22,80,40,0,0,7); c.fill(); c.restore(); }
    c.save(); c.translate(-22,-18); gantIN(c,-.2,1); c.restore(); c.save(); c.translate(24,-24); gantIN(c,.25,-1); c.restore(); c.restore(); }

  /* ---------- la main de Ti Margo : le doigt (doigtGF), le poing qui tient une tige, la main ouverte « stop » ---------- */
  function brasIN(c,y0){ c.fillStyle='#8cc81e'; c.strokeStyle='#2c6b1f'; c.lineWidth=5; c.beginPath(); c.roundRect(-27,y0,54,1500,10); c.fill(); c.stroke(); c.fillStyle='#4aa02c'; for(let k=0;k<12;k++){ c.beginPath(); c.ellipse(k%2?12:-8,y0+40+k*74,8,11,.4,0,7); c.fill(); } }
  function poingIN(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; brasIN(c,30);
    c.fillStyle='#8cc81e'; c.strokeStyle='#2c6b1f'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,-36,80,78,24); c.fill(); c.stroke();
    for(const v of [-18,0,18]){ c.beginPath(); c.moveTo(-34,v); c.quadraticCurveTo(-8,v+6,6,v); c.stroke(); }
    c.beginPath(); c.roundRect(14,-30,26,46,13); c.fill(); c.stroke(); c.restore(); }
  function mainStopIN(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; brasIN(c,70);
    c.fillStyle='#8cc81e'; c.strokeStyle='#2c6b1f'; c.lineWidth=5; for(const [u,h] of [[-33,70],[-11,84],[11,86],[33,74]]){ c.beginPath(); c.roundRect(u-10,-30-h,20,h+20,10); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(-46,-40,92,112,30); c.fill(); c.stroke(); c.save(); c.translate(-46,30); c.rotate(-.7); c.beginPath(); c.roundRect(-12,-62,24,70,12); c.fill(); c.stroke(); c.restore();
    c.fillStyle='#8cc81e'; c.beginPath(); c.ellipse(-30,12,14,22,-.6,0,7); c.fill(); c.restore(); }
  /* le doigt qui avance de place en place au rythme de la voix ; il arrive d'en bas avant le premier mot, s'arrête sur la dernière place, repart à tOut */
  function doigtSuit(c,T,xs,ts,yTip,tOut,{s=1.05,cadre=null,d=560}={}){ const en=1-passe(T,ts[0]-.9,ts[0]-.25), so=passe(T,tOut,tOut+.55); if(T<ts[0]-.9||so>=1) return;
    let j=0; while(j<ts.length-1&&T>=ts[j+1]-.32) j++; const v=j<ts.length-1?passe(T,ts[j+1]-.32,ts[j+1]-.04):0, x=mel(xs[j],xs[Math.min(j+1,xs.length-1)],v), hop=Math.sin(PI*v)*40*s;
    const o={qui:'margo'}; if(cadre) o.cadre=cadre; doigtGF(c,x,yTip+hop+d*(en+so),s,PI/2,o); }
  /* une bulle de pensée au-dessus de l'intrus : ce qu'il faudrait à sa place */
  function bulleIN(c,x,y,r,tx,ty,z,dessin){ if(z<=.02) return; const k=Math.min(1.1,z); c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5;
    for(const [u,rr] of [[.2,9],[.45,14]]){ c.beginPath(); c.arc(mel(tx,x,u),mel(ty,y,u),rr*k,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(x,y,r*k,0,7); c.fill(); c.stroke(); c.translate(x,y); c.scale(k,k); dessin(c); c.restore(); }
  /* une lumière dorée (ou rouge) autour d'un morceau */
  function cadreIN(c,x0,y0,x1,y1,l,rouge=false){ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor=rouge?'#e03131':'#ff9500'; c.shadowBlur=30;
    for(const [k,w] of rouge?[['#c92a2a',16],['#ff8787',9]]:[['#e8590c',16],['#ffe34d',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,y0,x1-x0,y1-y0,40); c.stroke(); c.shadowBlur=0; } c.restore(); }

  /* ---------- le parc ---------- */
  const ciel=(c,h)=>{ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#9fd6ff'); g.addColorStop(1,'#e7f6ff'); c.fillStyle=g; c.fillRect(0,0,1920,h);
    c.fillStyle='#fff'; for(const [x,y,r] of [[260,120,40],[310,100,52],[370,124,38],[1180,90,36],[1230,72,48],[1286,96,36]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } };
  const arbreFond=(c,x,y,r,k='#69db7c')=>{ c.fillStyle='#8c6a4f'; c.fillRect(x-14,y,28,r*1.3); c.fillStyle=k; for(const [u,v,q] of [[0,-r*.3,r],[-r*.7,0,r*.75],[r*.7,0,r*.75]]){ c.beginPath(); c.arc(x+u,y+v,q,0,7); c.fill(); } };
  const pelouse=(c,y0)=>{ const g=c.createLinearGradient(0,y0,0,1080); g.addColorStop(0,'#c0eb75'); g.addColorStop(1,'#94d82d'); c.fillStyle=g; c.fillRect(0,y0,1920,1080-y0);
    c.strokeStyle='rgba(92,148,13,.45)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<70;k++){ const x=(k*7919+k*k*131)%1900+10, y=y0+20+((k*104729+k*k*37)%997)/997*(1040-y0); c.beginPath(); c.moveTo(x,y); c.lineTo(x-5,y-14); c.moveTo(x+6,y); c.lineTo(x+9,y-12); c.stroke(); } };
  const haie=(c,y0,y1)=>{ c.fillStyle='#2b8a3e'; c.fillRect(0,y0+30,1920,y1-y0-30); c.beginPath(); for(let x=0;x<=1960;x+=60){ c.moveTo(x+40,y0+34); c.arc(x,y0+34,40,0,2*PI); } c.fill();
    c.fillStyle='rgba(81,207,102,.45)'; for(let k=0;k<60;k++){ const x=(k*157)%1920, y=y0+20+(k*83)%Math.max(20,y1-y0-30); c.beginPath(); c.ellipse(x,y,10,6,k,0,7); c.fill(); } };
  const PARC=decorGF(c=>{ ciel(c,640); arbreFond(c,330,330,120); arbreFond(c,820,360,96,'#8ce99a'); arbreFond(c,1240,350,100); haie(c,520,650); pelouse(c,640); },true);
  /* le grand arbre derrière Ti Margo ; la plate-bande de fleurs ; deux buissons ronds */
  function grandArbre(c,l){ c.save(); if(l>.02){ c.shadowColor='#ffd43b'; c.shadowBlur=60*l; } c.fillStyle='#8c5a33'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.moveTo(1740,1000); c.lineTo(1770,430); c.lineTo(1830,430); c.lineTo(1860,1000); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#37b24d'; c.strokeStyle='#2b8a3e'; for(const [x,y,r] of [[1700,300,150],[1860,250,160],[1790,150,140],[1620,190,110],[1900,380,120]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); } c.restore();
    c.fillStyle='rgba(255,255,255,.15)'; c.beginPath(); c.arc(1740,190,60,0,7); c.fill(); }
  function plateBande(c,l){ c.save(); if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.fillStyle='rgba(255,224,102,.75)'; c.beginPath(); c.ellipse(1190,690,250,74,0,0,7); c.fill(); c.restore(); }
    c.fillStyle='#7a4b2a'; c.beginPath(); c.ellipse(1190,722,226,30,0,0,7); c.fill(); ['rose','jaune','rouge','blanche','violette','rose','jaune'].forEach((k,i)=>tulipeIN(c,k,1004+i*62,722,{s:.4})); c.restore(); }
  function deuxBuissons(c,l){ buissonIN(c,110,690,150,120,{l}); buissonIN(c,236,700,120,96,{l}); }
  /* la brouette de Colin, ses roues sur la pelouse ; des plantes dedans */
  function brouette(c){ c.save(); c.lineJoin='round'; c.lineCap='round'; c.fillStyle='rgba(40,60,20,.3)'; c.beginPath(); c.ellipse(900,1004,190,16,0,0,7); c.fill();
    /* les pieds et la roue */ c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(840,880); c.lineTo(830,996); c.moveTo(930,880); c.lineTo(1010,960); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.arc(1018,948,52,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(1018,948,20,0,7); c.fill();
    /* les poignées, vers Colin */ for(const [k,w] of [['#5c3317',16],['#c08a55',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(1000,858); c.lineTo(692,814); c.stroke(); }
    /* des plantes */ tulipeIN(c,'rose',880,800,{s:.5}); tulipeIN(c,'jaune',930,796,{s:.55}); buissonIN(c,995,812,96,90); tulipeIN(c,'rouge',832,806,{s:.45});
    /* la cuve */ c.fillStyle='#e03131'; c.strokeStyle='#8f1111'; c.lineWidth=6; c.beginPath(); c.moveTo(780,790); c.lineTo(1070,790); c.lineTo(1000,900); c.lineTo(820,900); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.roundRect(806,800,236,14,7); c.fill(); c.restore(); }
  /* la pelle de Ti Margo : la lame posée sur la pelouse, le manche passe dans sa main (PELLE = le point tenu) */
  const PELLE=[1404,790];
  function pelle(c){ c.save(); c.lineCap='round'; c.lineJoin='round'; const [px,py]=PELLE, bx=1392, by=918, tx=px+(px-bx)*.42, ty=py+(py-by)*.42;
    c.strokeStyle='#5c3317'; c.lineWidth=16; c.beginPath(); c.moveTo(bx,by); c.lineTo(tx,ty); c.stroke(); c.strokeStyle='#c08a55'; c.lineWidth=9; c.stroke();
    c.strokeStyle='#5c3317'; c.lineWidth=13; c.beginPath(); c.moveTo(tx-22,ty); c.lineTo(tx+22,ty); c.stroke(); c.strokeStyle='#c08a55'; c.lineWidth=6; c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(bx-34,by-6); c.lineTo(bx+34,by-6); c.lineTo(bx+32,by+60); c.quadraticCurveTo(bx,by+96,bx-32,by+60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.roundRect(bx-24,by+4,10,50,5); c.fill(); c.restore(); }

  /* ---------- Colin, le paysagiste : barbe, salopette bleue, tee-shirt jaune, gros gants orange, bottes ; le sécateur dans la main gauche (à gauche de l'écran) ----------
     (x, y) = ses pieds ; s = l'échelle ; mg, md = ses mains en pixels (null : au repos) ; marche = la phase des jambes ; ferme = le sécateur fermé (0 → 1) */
  function secateurIN(c,x,y,a,ferme=0,s=1){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const o=(1-ferme)*.32;
    for(const g of [-1,1]){ c.save(); c.rotate(g*o); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-4*g); c.quadraticCurveTo(34,-10*g,56,-2*g); c.quadraticCurveTo(30,4*g,0,4*g); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    for(const g of [-1,1]){ c.save(); c.rotate(PI-g*o*.8); c.strokeStyle='#8f1111'; c.lineWidth=13; c.beginPath(); c.moveTo(4,0); c.quadraticCurveTo(26,g*6,50,g*10); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=8; c.stroke(); c.restore(); }
    c.fillStyle='#868e96'; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.restore(); }
  function colinIN(c,T,{x,y,s,l=0,mg=null,md=null,marche=0,ferme=0,aSec=null,partie='tout'}){ c.save(); c.lineJoin='round'; c.lineCap='round';
    const X=u=>x+u*s, Y=v=>y+v*s, hoche=2*Math.sin(T*1.6), corps=partie!=='bras';
    if(corps){
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(X(0),Y(-250),40,X(0),Y(-250),330*s); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(X(0)-360*s,Y(-250)-360*s,720*s,720*s); c.restore(); }
    c.fillStyle='rgba(40,60,20,.3)'; c.beginPath(); c.ellipse(X(0),Y(2),80*s,13*s,0,0,7); c.fill();
    /* les jambes, les bottes */ const ph=marche*8.2; [-1,1].forEach(g=>{ const a=marche?g*.34*Math.sin(ph):0; c.save(); c.translate(X(g*18),Y(-130)); c.rotate(a); c.fillStyle='#2f4b9a'; c.strokeStyle='#1c2f66'; c.lineWidth=4; c.beginPath(); c.roundRect(-15*s,0,30*s,104*s,6); c.fill(); c.stroke();
      c.fillStyle='#5c3317'; c.strokeStyle='#2b1a10'; c.beginPath(); c.roundRect(-17*s,92*s,30*s+g*0,36*s,8); c.fill(); c.stroke(); c.beginPath(); c.roundRect(g<0?-30*s:-14*s,116*s,44*s,16*s,7); c.fill(); c.stroke(); c.restore(); });
    /* le tee-shirt jaune, la salopette */ c.fillStyle='#fcc419'; c.strokeStyle='#a86f00'; c.lineWidth=4; c.beginPath(); c.moveTo(X(-46),Y(-292)); c.lineTo(X(46),Y(-292)); c.lineTo(X(52),Y(-160)); c.lineTo(X(-52),Y(-160)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#3b5bdb'; c.strokeStyle='#1c2f66'; c.beginPath(); c.moveTo(X(-34),Y(-240)); c.lineTo(X(34),Y(-240)); c.lineTo(X(38),Y(-190)); c.lineTo(X(54),Y(-176)); c.lineTo(X(56),Y(-118)); c.lineTo(X(-56),Y(-118)); c.lineTo(X(-54),Y(-176)); c.lineTo(X(-38),Y(-190)); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(X(-30),Y(-240)); c.lineTo(X(-36),Y(-290)); c.moveTo(X(30),Y(-240)); c.lineTo(X(36),Y(-290)); c.lineWidth=9*s; c.strokeStyle='#3b5bdb'; c.stroke(); c.lineWidth=4;
    c.fillStyle='#ffd43b'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*30),Y(-236),5*s,0,7); c.fill(); } c.fillStyle='#364fc7'; c.strokeStyle='#1c2f66'; c.beginPath(); c.roundRect(X(-20),Y(-226),40*s,26*s,4); c.fill(); c.stroke();
    /* la tête : cheveux bruns courts, grosse barbe */ c.fillStyle='#e0a370'; c.strokeStyle='#9a6136'; c.lineWidth=3.5; c.beginPath(); c.rect(X(-12),Y(-310),24*s,22*s); c.fill();
    const hy=v=>Y(v)+hoche; for(const g of [-1,1]){ c.beginPath(); c.ellipse(X(g*43),hy(-344),8*s,11*s,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.arc(X(0),hy(-346),43*s,0,7); c.fill(); c.stroke();
    c.fillStyle='#6b3d1e'; c.beginPath(); c.arc(X(0),hy(-356),45*s,PI*1.02,PI*1.98); c.quadraticCurveTo(X(30),hy(-372),X(0),hy(-374)); c.quadraticCurveTo(X(-30),hy(-372),X(-45),hy(-360)); c.fill();
    c.beginPath(); c.moveTo(X(-42),hy(-344)); c.quadraticCurveTo(X(-46),hy(-296),X(0),hy(-288)); c.quadraticCurveTo(X(46),hy(-296),X(42),hy(-344)); c.quadraticCurveTo(X(30),hy(-318),X(0),hy(-318)); c.quadraticCurveTo(X(-30),hy(-318),X(-42),hy(-344)); c.closePath(); c.fill();
    c.fillStyle='#e0a370'; c.beginPath(); c.ellipse(X(0),hy(-322),14*s,7*s,0,0,7); c.fill(); c.strokeStyle='#7a1f1f'; c.lineWidth=4; c.beginPath(); c.arc(X(0),hy(-324),9*s,.3,PI-.3); c.stroke();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15),hy(-350),6*s,0,7); c.fill(); } c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.arc(X(g*15+2),hy(-352),2.2*s,0,7); c.fill(); }
    c.strokeStyle='#6b3d1e'; c.lineWidth=5; for(const g of [-1,1]){ c.beginPath(); c.moveTo(X(g*24),hy(-364)); c.lineTo(X(g*8),hy(-366)); c.stroke(); }
    }
    /* les bras : manches jaunes cernées, gros gants orange ; mg tient le sécateur */
    const repos=[[X(-82),Y(-168)],[X(82),Y(-168)]], mains=[mg||repos[0],md||repos[1]];
    [-1,1].forEach((g,i)=>{ if(partie==='bras'&&i===1||partie==='corps'&&i===0) return; const ex=X(g*44), ey=Y(-280), [hx,hy2]=mains[i], kx=mel(ex,hx,.5)+g*34*s, ky=mel(ey,hy2,.5)+18*s;
      for(const [k,w] of [['#a86f00',27*s],['#fcc419',20*s]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(ex,ey); c.quadraticCurveTo(kx,ky,hx,hy2); c.stroke(); }
      const an=Math.atan2(hy2-ky,hx-kx); c.save(); c.translate(hx,hy2); c.rotate(an); c.fillStyle='#4263eb'; c.strokeStyle='#1c3a9e'; c.lineWidth=3; c.beginPath(); c.roundRect(-20*s,-15*s,16*s,30*s,5); c.fill(); c.stroke(); c.restore();
      if(i===0) secateurIN(c,hx,hy2,aSec??(an-.2),ferme,s*.95);
      c.fillStyle='#f59f00'; c.strokeStyle='#8f4d00'; c.lineWidth=4; c.beginPath(); c.arc(hx,hy2,20*s,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(hx+Math.cos(an+g*1.2)*14*s,hy2+Math.sin(an+g*1.2)*14*s,8*s,0,7); c.fill(); c.stroke(); });
    c.restore(); }
  const CO={x:560,y:1010,s:1.55};
  function parc(c,T,{salut=0}={}){ PARC(c); const fin=T>=f; grandArbre(c,lumGF(T,tArb-.1,tArb+1.1)); plateBande(c,lumGF(T,tFle-.1,tFle+1.1)); deuxBuissons(c,lumGF(T,tBui-.1,tBui+1.3)); brouette(c);
    const sw=salut*Math.sin(T*9)*18; colinIN(c,T,{...CO,l:fin?0:Math.max(lumGF(T,tCol-.1,tCol+1),lumGF(T,tCol2-.1,tPays+1.1)),md:salut>0?[mel(700,CO.x+96*CO.s+sw,salut),mel(812,CO.y-400*CO.s,salut)]:[700,812]});
    pelle(c); }

  /* ---------- 01 et 02 : l'allée de tulipes, en gros plan ---------- */
  const ALLEE=decorGF(c=>{ ciel(c,330); haie(c,300,700); pelouse(c,690); },true);
  const K01=['rose','jaune','rose','jaune','rose','jaune'], K02=['rose','jaune','rose','bleue','rose','jaune'];
  const cadrePaire=(c,i,l,rouge)=>cadreIN(c,XA[2*i]-112,250,XA[2*i+1]+112,760,l,rouge);
  const pousse=(T,t0,i)=>passe(T,t0+i*.18,t0+.55+i*.18);
  function regle(c,T){ ALLEE(c); const lt=lumGF(T,tRec1,1e9,.4);
    for(let i=0;i<3;i++) cadrePaire(c,i,Math.max(lumGF(T,D1[2*i+1]+.25,1e9,.4)*.85,lt));
    K01.forEach((k,i)=>tulipeIN(c,k,XA[i],YA,{s:SA,h:pousse(T,s1+.12,i),l:Math.max(lumGF(T,D1[i],D1[i]+.9),i===0?lumGF(T,tUneR1,tUneJ1+.6):i===1?lumGF(T,tUneJ1,tRec1+.4):0)}));
    terreIN(c,40,1880,SOLA); }
  /* 02 : la main de Ti Margo arrache la bleue (elle sort avec son bulbe), l'emporte, revient avec une jaune et la plante */
  const tG0=tRemp-.75, tG1=tRemp-.3, tG2=tRemp+.15, tG3=tRemp+.6, tG4=tRemp+.7, tG5=tRemp+1.25, tG6=tVoila-.18, tG7=tVoila+.35, LEVE=130, PRISE=YA-170;
  function intrus(c,T){ ALLEE(c);
    cadrePaire(c,0,lumGF(T,D2[1]+.25,1e9,.4)*.85); cadrePaire(c,1,lumGF(T,tVa2-.1,tRemp-.6,.3),true); for(let i=1;i<3;i++) cadrePaire(c,i,lumGF(T,tVoila,1e9,.4)*.85);
    const rg=lumGF(T,tStop2-.05,tG0-.1,.2,.3);
    K02.forEach((k,i)=>{ if(i===3) return; tulipeIN(c,k,XA[i],YA,{s:SA,h:pousse(T,s2+.05,i),l:i<3?lumGF(T,D2[i],D2[i]+.9):0}); });
    /* la place 3 : la bleue (plantée, arrachée, emportée), puis la jaune (apportée, plantée) */
    const x=XA[3]; let yb=YA, kk='bleue', dev=false, poing=null;
    if(T<tG1){ poing=T>=tG0-.6?[x,mel(PRISE+640,PRISE,passe(T,tG0-.6,tG1))]:null; }
    else if(T<tG2){ yb=YA-LEVE*passe(T,tG1,tG2); poing=[x,PRISE-(YA-yb)]; }
    else if(T<tG3){ const u=passe(T,tG2,tG3); yb=YA-LEVE+760*u; poing=[x,PRISE-LEVE+760*u]; dev=true; }
    else if(T<tG4){ yb=1e4; }
    else if(T<tG5){ kk='jaune'; const u=passe(T,tG4,tG5); yb=YA-LEVE+760*(1-u); poing=[x,PRISE-LEVE+760*(1-u)]; dev=true; }
    else if(T<tG6){ kk='jaune'; yb=YA-LEVE*(1-passe(T,tG5+.05,tG6)); poing=[x,PRISE-(YA-yb)]; }
    else { kk='jaune'; poing=T<tG7+.6?[x,mel(PRISE,PRISE+640,passe(T,tG6+.05,tG7+.6))]:null; }
    const lu=kk==='bleue'?Math.max(lumGF(T,D2[3],D2[3]+.9),0):lumGF(T,tVoila,tVoila+1.4), dx=kk==='bleue'?secoue(T,tStop2)+secoue(T,tBle2):0;
    if(!dev&&yb<2000){ c.save(); c.beginPath(); c.rect(0,0,1920,SOLA[0]+12); c.clip(); tulipeIN(c,kk,x+dx,yb,{s:SA,h:pousse(T,s2+.05,3),l:lu,rg:kk==='bleue'?rg:0,bulbe:yb<YA-4}); c.restore(); }
    terreIN(c,40,1880,SOLA,[[x,T>=tG2&&T<tG5+.1?1:0]]);
    if(dev&&yb<2000) tulipeIN(c,kk,x,yb,{s:SA,bulbe:true});
    if(poing) poingIN(c,...poing,1.05);
    doigtSuit(c,T,XA.slice(0,4),D2,SOLA[1]+4,tIci2-.6);
    bulleIN(c,x+150,150,92,x+40,262,T<tJau2-.1?0:zoom(T,tJau2-.1,.4)*(1-passe(T,tG0-.4,tG0)),d=>tulipeIN(d,'jaune',0,72,{s:.55})); }

  /* ---------- Q1 : neuf tulipes ; les choix dans trois pots, sur l'établi ---------- */
  const KQ1=['rouge','blanche','blanche','rouge','blanche','violette','rouge','blanche','blanche'], CH1=['rouge','blanche','violette'];
  const JARDIN1=decorGF(c=>{ ciel(c,560); arbreFond(c,1080,300,110); arbreFond(c,1240,330,90,'#8ce99a'); haie(c,420,800); pelouse(c,790);
    /* l'établi de jardin : un plateau, quatre pieds posés sur la pelouse derrière la plate-bande */
    c.fillStyle='#a9744f'; c.strokeStyle='#5c3317'; c.lineWidth=5; for(const x of [128,148,912,932]){ c.beginPath(); c.rect(x-10,YP+20,20,800-YP-10); c.fill(); c.stroke(); }
    c.fillStyle='#c08a55'; c.beginPath(); c.roundRect(90,YP,880,28,6); c.fill(); c.stroke(); },true);
  function potIN(c,x,yb,s=1){ c.save(); c.translate(x,yb); c.scale(s,s); c.fillStyle='rgba(60,30,10,.3)'; c.beginPath(); c.ellipse(4,2,56,8,0,0,7); c.fill();
    c.fillStyle='#d9703a'; c.strokeStyle='#7a3410'; c.lineWidth=5; c.beginPath(); c.moveTo(-50,-84); c.lineTo(50,-84); c.lineTo(40,0); c.lineTo(-40,0); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-60,-104,120,24,6); c.fill(); c.stroke(); c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(0,-104,52,7,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.2)'; c.beginPath(); c.roundRect(-36,-74,10,60,5); c.fill(); c.restore(); }
  const YPT=YP-100, CUP=(yb,s)=>yb-(TIGE+60)*s;   /* le pied des tulipes des pots ; le milieu d'une fleur */
  const disques1=XP.map(x=>({type:'disque',x,y:CUP(YPT,SPT),t:136})), DIRS1={dirs:[PI,PI,PI],ep:8};
  function pots(c,T,{lum=[],rg=[]}={}){ XP.forEach((x,i)=>{ potIN(c,x,YP,1); tulipeIN(c,CH1[i],x,YPT,{s:SPT,l:Math.max(lumGF(T,cq1[i],cq1[i]+1.1),lum[i]||0)}); }); }
  const cadreTrois=(c,j,l)=>cadreIN(c,XQ[3*j]-64,YQ-(TIGE+COUPE)*SQ-24,XQ[3*j+2]+64,SOLQ[1]+8,l);
  function rangee1(c,T,{lum=()=>0,rg=0,sec=0,place5=null}={}){ KQ1.forEach((k,i)=>{ if(i===5&&place5) return; tulipeIN(c,k,XQ[i]+(i===5?sec:0),YQ,{s:SQ,l:lum(i),rg:i===5?rg:0}); });
    if(place5) place5(); terreIN(c,20,1262,SOLQ,[]); }
  function question1(c,T){ JARDIN1(c); pots(c,T); cadreTrois(c,0,lumGF(T,tRecQ,tQuelle-.4,.3,.3)*.85);
    rangee1(c,T,{lum:i=>i===0?lumGF(T,tRouQ,tQuelle-.4,.2,.3):i<3?lumGF(T,tBlaQ,tQuelle-.4,.2,.3):0}); K.pastilles(c,T,0,disques1,DIRS1); }
  const tV0=tIntrR+.45, tV1=tV0+.5, tV2=tV1+.05, tV3=tV2+.6;
  function reponse1(c,T){ JARDIN1(c); pots(c,T); const lr=lumGF(T,tRouges-.05,1e9,.3), lb=lumGF(T,tBlanches-.05,1e9,.3), lp=lumGF(T,tPlaceR-.1,1e9,.4)*.85;
    for(let j=0;j<3;j++) cadreTrois(c,j,j===0?Math.max(lumGF(T,W1[2]+.25,tStopR,.3,.3)*.85,lp):lp);
    rangee1(c,T,{lum:i=>Math.max(i<6?lumGF(T,W1[i],W1[i]+.9):0,KQ1[i]==='rouge'?lr:KQ1[i]==='blanche'?lb:0),rg:lumGF(T,tStopR-.05,tV0,.2,.25),sec:secoue(T,tStopR)+secoue(T,tVioR),
      place5:()=>{ const x=XQ[5]; c.save(); c.beginPath(); c.rect(0,0,1920,SOLQ[0]+20); c.clip(); if(T<tV1) tulipeIN(c,'violette',x+secoue(T,tStopR)+secoue(T,tVioR),YQ+300*SQ*passe(T,tV0,tV1),{s:SQ,l:lumGF(T,W1[5],W1[5]+.9),rg:lumGF(T,tStopR-.05,tV0,.2,.25)}); c.restore();
        if(T>=tV2) tulipeIN(c,'blanche',x,YQ,{s:SQ,h:passe(T,tV2,tV3),l:Math.max(lumGF(T,tV3-.1,tV3+1.2),lb)}); }});
    doigtSuit(c,T,XQ.slice(0,6),W1,SOLQ[1]+4,tVioR+.5);
    bulleIN(c,XQ[5]+180,250,86,XQ[5]+40,YQ-(TIGE+COUPE)*SQ-12,T<tBlaR-.1?0:zoom(T,tBlaR-.1,.4)*(1-passe(T,tV0-.3,tV0)),d=>tulipeIN(d,'blanche',0,66,{s:.5}));
    K.pastilles(c,T,0,disques1,DIRS1); }

  /* ---------- Q2 : neuf buissons ; un chapeau, un arrosoir, des gants posés dessus ---------- */
  const KQ2=[1,0,0,1,0,1,1,0,0];   /* 1 = grand, 0 = petit */
  const JARDIN2=decorGF(c=>{ ciel(c,600); for(const [x,r,k] of [[120,80,'#8ce99a'],[420,64,'#a9e34b'],[760,76,'#8ce99a'],[1120,70,'#a9e34b'],[1500,86,'#8ce99a'],[1820,70,'#a9e34b']]) arbreFond(c,x,560-r*1.2,r,k); pelouse(c,560); },true);
  const taille=(i,u=0)=>KQ2[i]?[mel(GRAND[0],PETIT[0],u),mel(GRAND[1],PETIT[1],u)]:PETIT;
  const OBJ=[[3,'chapeau'],[5,'arrosoir'],[7,'gants']];
  const disques2=[{type:'disque',x:XB[3],y:YB-GRAND[1]-28,t:130},{type:'disque',x:XB[5]-24,y:YB-GRAND[1]-46,t:150},{type:'disque',x:XB[7],y:YB-PETIT[1]-20,t:120}], DIRS2={dirs:[-2.2,-PI/2,-PI/2],ep:8};
  /* la coupe : deux coups de sécateur ; le buisson 6 passe de grand à petit */
  const coupe=T=>Math.min(.5,.5*passe(T,tClic1,tClic1+.25))+.5*passe(T,tClic2,tClic2+.25);
  function objetsIN(c,T,u,lo=[0,0,0],sec=0){ const h=i=>taille(i,i===5?u:0)[1];
    chapeauIN(c,XB[3],YB-h(3)+6,{l:lo[0]}); arrosoirIN(c,XB[5]+12+sec,YB-h(5)+8,{l:lo[1]}); gantsIN(c,XB[7],YB-h(7)+10,{s:.85,l:lo[2]}); }
  const cadreB=(c,j,l)=>cadreIN(c,XB[3*j]-68,YB-GRAND[1]-92,XB[3*j+2]+66,SOLB[1]+8,l);
  function rangee2(c,T,{lum=()=>0,rg=0,sec=0,u=0,lo}={}){ KQ2.forEach((g,i)=>{ const [w,h]=taille(i,i===5?u:0); buissonIN(c,XB[i],YB,w,h,{l:lum(i),rg:i===5?rg:0,dx:i===5?sec:0}); });
    objetsIN(c,T,u,lo,sec); terreIN(c,20,1262,SOLB,[]); }
  function question2(c,T){ JARDIN2(c); cadreB(c,0,lumGF(T,tRecQ2,tMais-.3,.3,.3)*.85);
    rangee2(c,T,{lum:i=>i===0?lumGF(T,tGraQ,tMais-.3,.2,.3):i<3?lumGF(T,tPetQ,tMais-.3,.2,.3):0,lo:cq2.map(t=>Math.max(lumGF(T,t,t+1.1),lumGF(T,tPose,tPose+1.1)))}); K.pastilles(c,T,1,disques2,DIRS2); }
  /* les feuilles coupées tombent sur le paillis et y restent */
  function feuillesIN(c,T){ for(const [t0,n0] of [[tClic1,0],[tClic2,7]]) for(let k=0;k<7;k++){ if(T<t0) continue; const u=Math.min(1,(T-t0)/.8), x0=XB[5]+((k*37+n0*11)%90)-45, y0=YB-GRAND[1]*(n0?.68:1)+30+((k*23)%40), yf=SOLB[0]+6+(k%3)*6, x=x0+Math.sin((T-t0)*6+k)*14*(1-u)+(k%2?1:-1)*k*3*u;
      c.save(); c.translate(x,mel(y0,yf,u*u)); c.rotate(k+T*3*(1-u)); c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,10,5,0,0,7); c.fill(); c.stroke(); c.restore(); } }
  /* Colin arrive par la droite et coupe le buisson à l'arrosoir */
  const XC2=1000, YC2=770, SC2=1.45, tArr0=finR2+.05, tArr1=tClic1-.45, BAS=150;
  function colinCoupe(c,T,u,partie){ if(T<tArr0) return; const w=passe(T,tArr0,tArr1), x=mel(1640,XC2,w), dy=BAS*passe(T,tArr1-.1,tArr1+.3), y=YC2+dy;
    const rx=x-82*SC2, ry=y-168*SC2, c1=[XB[5]+64,YB-185+16], c2=[XB[5]+62,YB-PETIT[1]+16];
    const v1=passe(T,tArr1,tClic1-.08), v2=passe(T,tClic1+.3,tClic2-.08), hx=mel(mel(rx,c1[0],v1),c2[0],v2), hy=mel(mel(ry,c1[1],v1),c2[1],v2);
    const fe=T<tClic2-.3?passe(T,tClic1-.05,tClic1+.02)-passe(T,tClic1+.08,tClic1+.2):passe(T,tClic2-.05,tClic2+.02)-passe(T,tClic2+.08,tClic2+.2);
    const o={x,y,s:SC2,marche:w>0&&w<1?(T-tArr0):0,mg:[hx,hy],md:[x+64*SC2,y-228*SC2],ferme:fe,aSec:mel(-PI/2-.5,PI,v1),l:lumGF(T,tColS-.1,tColS+1),partie};
    if(partie==='corps'){ c.save(); c.beginPath(); c.rect(0,0,1920,SOLB[0]+4); c.clip(); colinIN(c,T,o); c.restore(); } else colinIN(c,T,o); }
  function reponse2(c,T){ JARDIN2(c); const u=coupe(T), lp=lumGF(T,tPetit6,1e9,.4)*.85;
    for(let j=0;j<3;j++) cadreB(c,j,j===0?Math.max(lumGF(T,W2[2]+.25,tStopS,.3,.3)*.85,lp):lp);
    colinCoupe(c,T,u,'corps');
    rangee2(c,T,{u,lum:i=>Math.max(i<6?lumGF(T,W2[i],W2[i]+.9):0,i===3?lumGF(T,tChapS-.1,tPlaceS+.8):i===7?lumGF(T,tGantsS-.1,tAussi+.5):i===5?lumGF(T,tPetit6,tPetit6+1.6):0),
      rg:lumGF(T,tStopS-.05,tAussi-.3,.2,.3),sec:secoue(T,tStopS)+secoue(T,tIntrS),lo:[lumGF(T,tChapS-.1,tPlaceS+.8),lumGF(T,tArrS-.1,tArrS+1.2),lumGF(T,tGantsS-.1,tAussi+.5)]});
    feuillesIN(c,T); colinCoupe(c,T,u,'bras');
    doigtSuit(c,T,XB.slice(0,6),W2,SOLB[1]+4,tIciS);
    bulleIN(c,XB[5]+170,250,86,XB[5]+40,YB-GRAND[1]-110,T<tPetS-.1?0:zoom(T,tPetS-.1,.4)*(1-passe(T,tIntrS+.6,tIntrS+.9)),d=>buissonIN(d,0,38,PETIT[0]*.7,PETIT[1]*.7));
    if(T<finR2) K.pastilles(c,T,1,disques2,DIRS2); }

  /* ---------- 05 : trois tableaux, un par idée ---------- */
  const P5=j=>[606,26+j*345,1284,338], X5=[780,960,1140,1320], S5=.7;
  const FOND5=decorGF(c=>{ ciel(c,640); haie(c,520,650); pelouse(c,640); c.fillStyle='#8c5a33'; c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.roundRect(586,8,1324,1064,18); c.fill(); c.stroke();
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j); c.save(); c.shadowColor='rgba(50,25,5,.5)'; c.shadowBlur=18; c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.restore();
      c.fillStyle='#c0eb75'; c.beginPath(); c.roundRect(x,y+h-96,w,96,[0,0,18,18]); c.fill(); c.strokeStyle='#4a2c14'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); } },true);
  function appris(c,T){ FOND5(c); const vifs=[lumGF(T,tDisA-.1,tQuandA-.2),lumGF(T,tQuandA-.1,tJaiA-.2),lumGF(T,tJaiA-.1)];
    for(let j=0;j<3;j++){ const [x,y,w,h]=P5(j), yb=y+h-70, cadre=[x+5,y+5,w-10,h-10];
      if(vifs[j]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=20; c.lineWidth=12*vifs[j]; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); c.restore(); }
      const ks=j===0?K01.slice(0,4):['rose','jaune','rose','bleue'];
      ks.forEach((k,i)=>{ if(j>0&&i===3) return; tulipeIN(c,k,X5[i],yb,{s:S5,l:j===0?lumGF(T,tDisA+.1+i*.28,tDisA+.5+i*.28,.12,.2):0}); });
      if(j===1){ tulipeIN(c,'bleue',X5[3],yb,{s:S5,rg:lumGF(T,tStopA-.1,1e9,.3)}); const z=T<tQuandA?0:zoom(T,tQuandA,.4)*(1+.12*Math.sin(PI*passe(T,tStopA-.1,tStopA+.4))); if(z>0){ c.save(); c.beginPath(); c.rect(...cadre); c.clip(); mainStopIN(c,1640,y+150,.95*z); c.restore(); } }
      if(j===2){ const t0=tJaiA+.15, t1=t0+.45, t2=t1+.05, t3=t2+.55; c.save(); c.beginPath(); c.rect(x,y,w,yb-y-4); c.clip(); if(T<t1) tulipeIN(c,'bleue',X5[3],yb+170*passe(T,t0,t1),{s:S5}); c.restore();
        if(T>=t2) tulipeIN(c,'jaune',X5[3],yb,{s:S5,h:passe(T,t2,t3),l:lumGF(T,t3-.1,1e9,.3)}); cadreIN(c,X5[0]-60,y+20,X5[1]+60,yb+20,lumGF(T,t3+.1,1e9,.4)*.85); cadreIN(c,X5[2]-60,y+20,X5[3]+60,yb+20,lumGF(T,t3+.3,1e9,.4)*.85); }
      c.fillStyle='#7a4b2a'; c.fillRect(X5[0]-70,yb-6,X5[3]-X5[0]+140,20);
      if(j===0){ const ts=[0,1,2,3].map(i=>tMontreA+i*.3); doigtSuit(c,T,X5,ts,yb+16,tObjA+.6,{s:.68,cadre,d:330}); } } }

  /* ---------- Ti Margo ---------- */
  const TMP={x:1560,sol:1010,ech:182,ry:-.05}, CACHE={x:-1500,sol:1010,ech:182,ry:0}, APP={x:246,sol:1005,ech:164,ry:.12};
  const plein=T=>T>=f?TMP:T>=ap?APP:T>=s1?CACHE:TMP;
  /* sa main gauche (à gauche de l'écran) va au pixel (px, py) : mainVersGF en miroir */
  function mainGaucheIN(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  function dessiner(T){ const c=K.fond;
    if(T>=f) parc(c,T,{salut:passe(T,f+.1,f+.5)}); else if(T>=ap) appris(c,T);
    else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) intrus(c,T); else if(T>=s1) regle(c,T); else parc(c,T); }

  /* ---------- la carte : les mêmes dessins, écrits en SVG ---------- */
  const carte=(f0,vb='-165 -111 330 222')=>{ const c=toileSvgIN(); f0(c); return `<svg width="330" height="222" viewBox="${vb}" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const svgT=k=>carte(c=>tulipeIN(c,k,0,106,{s:.78}));
  const svgO=[carte(c=>chapeauIN(c,0,52,{s:1.9})),carte(c=>arrosoirIN(c,24,78,{s:1.42})),carte(c=>gantsIN(c,0,46,{s:1.7}))];
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:q2,choix:CH1.map((k,i)=>[svgT(k),cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:finR2,choix:svgO.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : l'allée rose, jaune, rose, bleue, rose, jaune devant la haie ; rien n'est montré du doigt */
  const cm=toileSvgIN(); K02.forEach((k,i)=>tulipeIN(cm,k,95+i*162,470,{s:1.18})); cm.fillStyle='#7a4b2a'; cm.beginPath(); cm.roundRect(10,455,980,60,12); cm.fill(); cm.strokeStyle='#4a2c14'; cm.lineWidth=5; cm.stroke();
  miniPaysageGS(outils,s1+.5,`L'intrus${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><clipPath id="cadreIN"><rect width="1000" height="560" rx="36"/></clipPath><g clip-path="url(#cadreIN)"><rect width="1000" height="560" fill="#9fd6ff"/><rect y="150" width="1000" height="330" fill="#2b8a3e"/><rect y="480" width="1000" height="80" fill="#a9e34b"/>${cm.svg()}</g></svg></div>`);
  const J=jouerGF(K,dessiner,{acc,qs:[[q1,r1,q2],[q2,r2,ap]],f,plein,
    geste:(P,T,g)=>{ if(window.MINI) return false; if(T>=ap&&T<f){ g.pouce(); return true; } return false; }});
  return { clips,FIN,titre:'Les buissons du paysagiste',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ J(P,T,cam); if(!window.MINI&&(T<s1||T>=f)){ mainGaucheIN(P,...PELLE,TMP); } } };
};
