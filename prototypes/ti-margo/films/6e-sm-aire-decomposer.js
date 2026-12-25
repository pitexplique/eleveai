/* ============================================================
   « 6e, 16 micros sans vidéo propre » — SHORT 14 : « Le pré et la mare » (aire_decomposer), ceinture JAUNE, 25/12/2026.
   Voix : manim/voix/6e-aire-decomposer-short.json (Julie −6). Socle : films/6e-sm.js (6e-restes.js, 6e-algebre.js, 6e-commun.js).
   Ti Margo sème de l'herbe pour les moutons : pré 10 × 6 = 60 m², mare 2 × 3 = 6 m², « j'additionne : 66 m² de graines ! »…
   mais il sème aussi sur la mare, et les canards le regardent. Question → C (60 − 6 = 54 m²).
   Ouf : 54 m² d'herbe pour les moutons, la mare pour les canards. Commentaire : la cour de 12 × 5 avec un bac de 2 × 2.
   ⛔ Longueurs JUSTES (alVerifier) : 50 px/m (le pré de 10 × 6 → 500 × 300 ; la mare de 2 × 3 → 100 × 150),
   40 px/m (la cour de 12 × 5 → 480 × 200 ; le bac de 2 × 2 → 80 × 80).
   Ti Margo couvre le bas gauche de l'ardoise (x 150 → 500, y > 600). Dessins propres à ce film : préfixe smC14.
   ============================================================ */
/* Un mouton (de profil, tête à droite si dir = 1), pattes sur yBas ; laine en nuage */
function smC14Mouton(c,x,yBas,s=1,dir=1,T=0){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); c.lineJoin='round';
  c.fillStyle='#343a40'; for(const px of [-22,-8,10,24]) { c.beginPath(); c.roundRect(px-4,-24,8,24,3); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2;
  for(const [dx,dy,r] of [[-24,-40,15],[-8,-50,17],[10,-50,17],[24,-40,15],[-14,-28,14],[2,-30,16],[16,-28,14],[0,-42,18]]){ c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); c.stroke(); }
  const h=1.5*Math.sin(T*1.7);
  c.fillStyle='#495057'; c.beginPath(); c.ellipse(40,-50+h,12,15,.35,0,7); c.fill();
  c.beginPath(); c.ellipse(30,-62+h,8,4,-.5,0,7); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(31,-60+h,8,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(44,-55+h,3.4,0,7); c.fill(); c.fillStyle='#000'; c.beginPath(); c.arc(45,-55+h,1.8,0,7); c.fill();
  c.restore(); }
/* Un canard blanc qui nage (de profil, bec à droite si dir = 1) : (x, y) = le milieu de la ligne d'eau, w = la largeur */
function smC14Canard(c,x,y,w,dir=1,T=0){ c.save(); c.translate(x,y+1.5*Math.sin(T*2)); c.scale(dir,1);
  c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(-w*.55,w*.05); c.quadraticCurveTo(0,w*.14,w*.55,w*.05); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(2,w*.04);
  c.beginPath(); c.ellipse(-w*.06,-w*.08,w*.42,w*.22,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-w*.42,-w*.12); c.lineTo(-w*.56,-w*.3); c.lineTo(-w*.32,-w*.2); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(w*.24,-w*.4,w*.17,0,7); c.fill(); c.stroke();
  c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(w*.38,-w*.42); c.lineTo(w*.56,-w*.36); c.lineTo(w*.38,-w*.3); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(w*.28,-w*.45,w*.04,0,7); c.fill();
  c.restore(); }
/* Un sac de graines (toile de jute, ouvert, graines qui débordent) : (x, yBas) = le milieu du bas */
function smC14Sac(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  /* la panse souple, plus large en bas, posée et un peu tassée */
  c.fillStyle='#d9a066'; c.strokeStyle='#7c4a03'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-22,-96); c.bezierCurveTo(-46,-84,-70,-46,-62,-12); c.quadraticCurveTo(-58,2,-40,2); c.quadraticCurveTo(0,8,40,2); c.quadraticCurveTo(58,2,62,-12); c.bezierCurveTo(70,-46,46,-84,22,-96); c.closePath(); c.fill(); c.stroke();
  /* la toile de jute : un fin quadrillage clair, dans la panse seulement */
  c.save(); c.clip(); c.strokeStyle='rgba(124,74,3,.22)'; c.lineWidth=1.5;
  for(let k=-80;k<=80;k+=9){ c.beginPath(); c.moveTo(k,-100); c.lineTo(k+30,6); c.stroke(); c.beginPath(); c.moveTo(k,-100); c.lineTo(k-30,6); c.stroke(); }
  c.restore();
  /* deux plis de la toile */
  c.strokeStyle='rgba(124,74,3,.55)'; c.lineWidth=3;
  c.beginPath(); c.moveTo(-14,-90); c.quadraticCurveTo(-30,-60,-34,-24); c.stroke();
  c.beginPath(); c.moveTo(16,-88); c.quadraticCurveTo(26,-62,24,-38); c.stroke();
  /* le haut replié qui s'ouvre en collerette froissée, les graines dedans */
  c.fillStyle='#c98f55'; c.strokeStyle='#7c4a03'; c.lineWidth=4;
  c.beginPath(); c.moveTo(-22,-96); c.lineTo(-40,-114); c.lineTo(-26,-112); c.lineTo(-20,-124); c.lineTo(-8,-114); c.lineTo(2,-126); c.lineTo(12,-114); c.lineTo(24,-124); c.lineTo(28,-111); c.lineTo(42,-114); c.lineTo(22,-96); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e9c46a'; for(const [a,b] of [[-14,-110],[-4,-106],[6,-110],[16,-106],[0,-114],[10,-102],[-10,-102]]){ c.beginPath(); c.ellipse(a,b,4,2.6,.6,0,7); c.fill(); }
  /* la ficelle nouée au cou */
  c.strokeStyle='#5c3d1e'; c.lineWidth=5; c.beginPath(); c.moveTo(-24,-94); c.quadraticCurveTo(0,-88,24,-94); c.stroke();
  c.lineWidth=3.5; c.beginPath(); c.moveTo(18,-92); c.quadraticCurveTo(34,-80,30,-66); c.moveTo(18,-92); c.quadraticCurveTo(38,-90,44,-78); c.stroke();
  /* une pousse imprimée sur la toile */
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(0,-24); c.quadraticCurveTo(-20,-46,0,-64); c.quadraticCurveTo(20,-46,0,-24); c.fill();
  c.restore(); }
/* Un petit cœur : (x, y) = le centre */
function smC14Coeur(c,x,y,r,coul='#ff6b6b'){ c.save(); c.fillStyle=coul; c.beginPath(); c.moveTo(x,y+r); c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.8,y-r*1.4,x,y-r*.5); c.bezierCurveTo(x+r*.8,y-r*1.4,x+r*1.6,y-r*.2,x,y+r); c.fill(); c.restore(); }

FILMS['aire-decomposer']=function(outils){
  const DUR={'00-accroche':17.5,'01-rater':6.3,'02-question':15.015,'02b-reponse':9.045,'03-ouf':7.435,'04-commentaire':10.895,'05-abonne':6.1};
  const V=rsVoix();
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':.5,'01-rater':.6,'02-question':8.4,'02b-reponse':.6,'03-ouf':.8,'04-commentaire':1.5});
  const A=Object.fromEntries(clips), {dit,marque}=voixDe(A);
  const [acc,rat,q,r,ouf,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['05-abonne']+.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  /* 23/12 (défaut de socle réglé ici, comme les shorts A et B) : bureau et plante réduits, rentrés dans le cadre, montrés seulement en plan large */
  const CL=poserClasse(); CL.bureau.scale.setScalar(.6); CL.bureau.position.x=-1.912; CL.pot.scale.setScalar(.5); CL.pot.position.set(2.74,0,-3.9);
  const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); finShortAl();
  { const css=document.createElement('style'); css.textContent='#cq{font-size:54px!important;line-height:1.12;}#pause{font-size:52px!important;line-height:1.12;}#carte .choix span{font-size:.9em;}'; document.head.append(css); }

  const m0=k=>marque('00-accroche',k), m1=k=>marque('01-rater',k), mq=k=>marque('02-question',k), mr=k=>marque('02b-reponse',k),
        m3=k=>marque('03-ouf',k), m4=k=>marque('04-commentaire',k), m5=k=>marque('05-abonne',k);
  const finTitre=m0(8)-.08, finR=mr(9)-.08, tB=mr(1);
  const JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, N=' ', SF='rgba(0,0,0,0)', EAU='#a5d8ff';
  const KP=55, PX=95, PY=80, PW=10*KP, PH=6*KP, MW=2*KP, MH=3*KP, MX=PX+PW/2-MW/2, MY=PY+PH/2-MH/2, KC=60;
  alVerifier(KP,[[PW,10,'pré 10 m'],[PH,6,'pré 6 m'],[MW,2,'mare 2 m'],[MH,3,'mare 3 m']],'pré et mare');
  alVerifier(KC,[[720,12,'cour 12 m'],[300,5,'cour 5 m'],[120,2,'bac 2 m']],'cour');
  if(10*6-2*3!==54) throw new Error('aire fausse');
  /* les graines : positions fixes (pseudo-hasard), sur TOUT le pré, la mare comprise */
  const GR=[]; for(let k=0;k<150;k++){ const a=Math.abs(Math.sin(k*12.9898)*43758.5453)%1, b=Math.abs(Math.sin(k*78.233)*12345.678)%1; GR.push([PX+10+a*(PW-20),PY+10+b*(PH-20)]); }
  const dansMare=([x,y],m=4)=>x>MX-m&&x<MX+MW+m&&y>MY-m&&y<MY+MH+m;
  const MOUTONS=[[185,200,1],[555,200,-1],[555,390,-1],[185,390,1]];
  const pre=(c,T,{graines=0,mareSans=0,pousses=0,alarme=0,coeurs=0}={})=>{
    c.save(); c.fillStyle='#51cf66'; c.fillRect(PX,PY,PW,PH); c.beginPath(); c.rect(PX,PY,PW,PH); c.clip(); c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.lineCap='round';
    for(let j=0;j<10;j++) for(let i=0;i<12;i++){ const tx=PX+22+i*46+(j%2)*23, ty=PY+22+j*34; c.beginPath(); c.moveTo(tx-6,ty-8); c.lineTo(tx,ty+2); c.lineTo(tx+6,ty-8); c.stroke(); }
    c.restore(); c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.strokeRect(PX,PY,PW,PH);
    /* la mare */
    c.save(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(MX,MY,MW,MH,14); c.fill(); c.strokeStyle='#1864ab'; c.lineWidth=4; c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.lineCap='round'; for(const [wx,wy] of [[MX+20,MY+28],[MX+50,MY+120]]){ c.beginPath(); c.moveTo(wx,wy); c.quadraticCurveTo(wx+8,wy-6,wx+16,wy); c.quadraticCurveTo(wx+24,wy+6,wx+32,wy); c.stroke(); } c.restore();
    /* les graines (puis les pousses, hors de la mare) */
    const n=Math.floor(GR.length*graines);
    for(let k=0;k<n;k++){ const g=GR[k], m=dansMare(g); if(m&&mareSans>=1) continue;
      c.save(); if(m) c.globalAlpha=1-mareSans;
      if(!m&&pousses>0){ c.globalAlpha=pousses; c.strokeStyle='#d3f9d8'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(g[0],g[1]+5); c.lineTo(g[0],g[1]-4); c.moveTo(g[0],g[1]-1); c.lineTo(g[0]-5,g[1]-6); c.moveTo(g[0],g[1]-1); c.lineTo(g[0]+5,g[1]-6); c.stroke(); }
      else { c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(g[0],g[1],3.2,2.2,.6,0,7); c.fill(); }
      c.restore(); }
    if(alarme>0){ const p=.5+.5*Math.sin(T*6); c.save(); c.globalAlpha=alarme; c.strokeStyle=RO; c.lineWidth=5+2*p; c.beginPath(); c.roundRect(MX-9,MY-9,MW+18,MH+18,18); c.stroke(); c.restore(); }
        smC14Canard(c,MX+45,MY+70,50,1,T); smC14Canard(c,MX+65,MY+135,50,-1,T+1);
    for(const [x,y,d] of MOUTONS) smC14Mouton(c,x,y,1.25,d,T+x*.01);
    if(coeurs>0){ c.save(); c.globalAlpha=coeurs; for(const [x,y,d] of MOUTONS) smC14Coeur(c,x+d*100,y-82,11); smC14Coeur(c,MX+82,MY+28,10); c.restore(); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi en commentaire : la cour de 12 × 5, le bac à fleurs de 2 × 2 */
      const x0=168, y0=110, w=12*KC, h=5*KC, bx=x0+w-150, by=y0+30, b=2*KC;
      c.save(); c.globalAlpha=alAp(T,com,.4);
      c.fillStyle='#adb5bd'; c.fillRect(x0,y0,w,h); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.strokeRect(x0,y0,w,h);
      /* une marelle tracée à la craie */
      c.strokeStyle='#fff3bf'; c.lineWidth=3; for(const [cx,cy] of [[x0+80,y0+190],[x0+150,y0+190],[x0+220,y0+160],[x0+220,y0+220],[x0+290,y0+190],[x0+360,y0+160],[x0+360,y0+220]]) c.strokeRect(cx-30,cy-30,60,60);
      c.fillStyle='#8a5a2b'; c.fillRect(bx,by,b,b); c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.strokeRect(bx,by,b,b);
      for(const [fx,fy,co] of [[bx+30,by+32,'#ff6b6b'],[bx+86,by+36,'#ffd43b'],[bx+40,by+86,'#da77f2'],[bx+90,by+88,'#ff922b']]){ c.fillStyle=co; for(let k=0;k<5;k++){ c.beginPath(); c.arc(fx+Math.cos(k*1.256)*10,fy+Math.sin(k*1.256)*10,7,0,7); c.fill(); } c.fillStyle='#fff3bf'; c.beginPath(); c.arc(fx,fy,5,0,7); c.fill(); }
      c.restore();
      if(T>=m4(5)) etiqCraie(c,'12 m',x0+w/2,y0-32,38*alZ(T,m4(5)),JA,SF);
      if(T>=m4(8)) etiqCraie(c,'5 m',x0-44,y0+h/2,38*alZ(T,m4(8)),JA,SF);
      if(T>=m4(8)) etiqCraie(c,'cour : 12 m × 5 m',528,475,48*alZ(T,m4(8)),AL_BLANC);
      if(T>=m4(18)) etiqCraie(c,'bac : 2 m × 2 m',528,545,48*alZ(T,m4(18)),'#ffc078');
      if(T>=m4(23)) etiqCraie(c,'quelle aire pour jouer ?',528,615,44*alZ(T,m4(23)),JA);
      tab.maj(); return; }
    if(T>=finTitre){
      const repOuf=T>=r;
      const graines=T>=m0(30)?Math.min(1,(T-m0(30))/Math.max(.5,m0(35)-m0(30))):0;
      const mareSans=T>=mr(8)?alAp(T,mr(8),.6):0, pousses=T>=m3(3)?alAp(T,m3(3),.8):0;
      const alarme=(T>=m1(5)&&T<q)?alAp(T,m1(5),.4):(T>=mr(3)&&T<mr(12)?alAp(T,mr(3),.4):0);
      c.save(); c.globalAlpha=alAp(T,m0(8),.5); pre(c,T,{graines,mareSans,pousses,alarme,coeurs:T>=m3(13)?alAp(T,m3(13),.5):0}); c.restore();
      if(T>=m0(11)) etiqCraie(c,'10 m',PX+PW/2,PY-32,38*alZ(T,m0(11)),JA,SF);
      if(T>=m0(14)) etiqCraie(c,'6 m',PX-44,PY+PH/2,36*alZ(T,m0(14)),JA,SF);
      if(T>=m0(30)) c.save(), c.globalAlpha=alAp(T,m0(30),.5), smC14Sac(c,862,600,1.1), c.restore();
      rsLigne(c,T,[{s:'pré :',t:m0(8)},{s:'10',t:m0(11)},{s:'×',t:m0(13)},{s:'6',t:m0(14)},{s:'=',t:m0(15)},{s:'60 m²',t:m0(15),coul:JA}],862,140,37);
      rsLigne(c,T,[{s:'mare :',t:m0(21)},{s:'2',t:m0(23)},{s:'×',t:m0(25)},{s:'3',t:m0(26)},{s:'=',t:m0(27)},{s:'6 m²',t:m0(27),coul:EAU}],862,230,37);
      if(!repOuf){
        const faux=T>=m1(2);
        rsLigne(c,T,[{s:'60',t:m0(30)},{s:'+',t:m0(30)},{s:'6',t:m0(30)},{s:'=',t:m0(31)},{s:'66 m²',t:m0(31),coul:faux?RO:JA}],862,320,42,faux?RO:AL_BLANC);
        if(T>=m0(35)&&T<m1(5)) etiqCraie(c,'de graines !',862,405,38*alZ(T,m0(35)),JA);
        if(T>=m1(5)) etiqCraie(c,'aussi sur la mare ?',862,405,36*alZ(T,m1(5)),RO);
        if(T>=m1(11)){ const z=alZ(T,m1(11)); etiqCraie(c,'?',MX+86,MY+38,44*z,JA,SF); etiqCraie(c,'!',MX+26,MY+118,44*z,JA,SF); }
        tab.maj(); return; }
      rsLigne(c,T,[{s:'60',t:mr(9)},{s:'−',t:mr(10)},{s:'6',t:mr(11)},{s:'=',t:mr(12)},{s:'54 m²',t:mr(12),coul:OK}],862,320,44);
      if(T>=ouf&&T>=m3(3)) etiqCraie(c,'herbe : 54 m² ✓',862,405,38*alZ(T,m3(3)),OK);
      tab.maj(); return; }
    tab.maj();
  }

  const a0=dit('00-accroche'), a1=dit('01-rater'), a3=dit('03-ouf'), a4=dit('04-commentaire'), qd=dit('02-question'), dr=dit('02b-reponse');
  const groupes=[
    groupe(acc+.1,finTitre,330,58,a0('Salut ! Je sème de l’herbe'),a0('pour les moutons !')),
    ...suiteDe(rat,60,62,[a0('Le pré mesure 10 mètres sur 6 :'),a0('60 mètres carrés.')],[a0('Au milieu, une mare'),a0('de 2 mètres sur 3 :')],[a0('6 mètres carrés.')],[a0('J’additionne :'),a0('66 mètres carrés de graines !')]),
    ...suiteDe(q,60,62,[a1('Hum… je sème aussi sur la mare ?')],[a1('Les canards me regardent,'),a1('très étonnés !')])];
  qd('Question !');
  const phraseQ=[qd('Quelle est l’aire d’herbe'),qd('à semer ?')];
  const tq=k=>mq(k)-q;
  const choix=[['66'+N+'m²',tq(7),tq(8)],['60'+N+'m²',tq(11),tq(12)],['54'+N+'m²',tq(15),tq(16)]];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  dr.jusque('La'); const rep=[dr('La mare n’a pas d’herbe :'),dr('je l’enlève.')];
  groupes.push(
    ...suiteDe(ouf,60,62,[dr('60 moins 6 :'),dr('54 mètres carrés.')]),
    ...suiteDe(com,60,62,[a3('54 mètres carrés d’herbe'),a3('pour les moutons,')],[a3('et la mare pour les canards.')],[a3('Tout le monde est content !')]),
    ...suiteDe(f,60,60,[a4('À toi : une cour'),a4('de 12 mètres sur 5,')],[a4('avec un bac à fleurs'),a4('de 2 mètres sur 2.')],[a4('Quelle aire reste-t-il'),a4('pour jouer ?')],[a4('Réponds en commentaire !')]));

  const mini=ardoiseMini([['pré : 10 m × 6 m'],['mare : 2 m × 3 m','#a5d8ff']],296,226);
  poserMiniature(outils,acc+1,'Pré et mare\u00a0:<br>66 m²\u00a0?'+PARI,mini);
  alSansVide(groupes);
  V.rendre();
  return { clips,FIN,titre:'Le pré et la mare',ceinture:1,finTitre,groupes,finClip:'05-abonne',
    cuts:[finTitre,rat,q,r,finR,ouf,com,f],
    question:{ qc:'02-question',rc:'02b-reponse',finR,cpt:fin('02-question')+.1,rebours:8,bonne:2,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r,'Réponse '],[tB,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T); majFinAl(T,m5(6),m5(9));
      const dansQ=T>=q&&T<finR, dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansQ&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansQ||dansF}); CL.bureau.visible=CL.pot.visible=(dansQ||dansF)&&!window.MINI;
      /* 23/12 (comme les shorts A et B) : la bonne réponse grossit au plus de 4 % (short.js : 14 %, elle touchait les bords de la carte) */
      { const z=a=>T<tB?1:1+a*Math.sin(Math.min(1,(T-tB)/.8)*Math.PI), e=document.getElementById(['cA','cB','cC'][2]); if(e) e.style.scale=String(z(.04)/z(.14)); }

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.montre();
      else if(T<rat){ T<m0(30)?g.montre():g.fier(); }
      else if(T<q) g.oups();
      else if(T<r) g.reflechit();
      else if(T<finR){ T<tB?g.ouvre():g.pouce(); }
      else if(T<ouf) g.montre();
      else if(T<com) g.fier();
      else if(T<f){ T<m4(19)?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.pouce(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
