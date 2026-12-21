/* MOYENNE SECTION 10 « La tournée de la factrice » (ms_quantite_chiffres), plein écran, 20/12/2026. Script : manim/SCRIPTS-ti-margo-ms-lot1.md §7.
   Chaque chiffre a son dessin ; je le reconnais à sa forme. Nina, la factrice (le métier du film, nommé une fois), et son chariot jaune.
   Six portes, deux étages : 1 2 3 en haut, 4 5 6 en bas ; la lettre du 4 passe devant le 1, le 2, puis s'arrête au 4.
   Question : le colis du 5, posé sur le chariot ; les portes VIOLETTE (5) à gauche, verte (2) au milieu, orange (6) à droite → la violette.
   12 s de silence. Les chiffres sont TRACÉS (chiffreCH), comme dans le coach. */
FILMS['chiffres']=function(){
  const PC={1:['#ff8787','#c92a2a'],2:['#69db7c','#2b8a3e'],3:['#74c0fc','#1864ab'],4:['#ffd43b','#e67700'],5:['#b197fc','#6741d9'],6:['#ffa94d','#d9480f']};
  const K=kitMS({'00-accroche':11.491,'01-suite':12.923,'02-lettre':21.415,'03-question':16.159,'03b-reponse':20.375,'04-jeu':15.369},
    {rue:decorRue,immeuble:decorImmeuble,trois:decorTrois,maison:decorMaison},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,suite,lettre]=K.t;
  const m0=K.m('00-accroche'), tNina=m0('nina'), tFact=m0('factrice'), tLettres0=m0('lettres'), tPorte0=m0('porte'), tChiffre0=m0('chiffre');
  const m1=K.m('01-suite'), tPortes1=m1('portes'), dits=[m1('un'),m1('deux'),m1('trois'),m1('quatre'),m1('cinq'),m1('six')];
  const m2=K.m('02-lettre'), tLettre=m2('lettre',1), tQuatre=m2('quatre',1), tCherche=m2('cherche'), tPas1=m2('pas',1), tPas2=m2('pas',2), tVoila=m2('voila'), tQuatre2=m2('quatre',2), tToc=m2('toc',1), tToc2=m2('toc',2), tPour=m2('lettre',2);
  const mq=K.m('03-question'), tColis=mq('colis'), tCinqQ=mq('cinq'), tDessin=mq('dessin'), tPorteQ=mq('porte'), tMontreQ=mq('montre-la');
  const mr=K.m('03b-reponse'), tViolette=mr('violette'), tChapeau=mr('chapeau'), tVentre=mr('ventre'), tVerte=mr('verte'), tDeux=mr('deux'), tOrange=mr('orange'), tSix=mr('six'), tTocR=mr('toc',1), tColisR=mr('colis');
  const mj=K.m('04-jeu'), tPortesJ=mj('portes'), tBoites=mj('boites'), tLequel=mj('lequel'), tBye=mj('bientot');

  /* ---------- les lieux ---------- */
  function ciel(c,h){ const g=c.createLinearGradient(0,0,0,h); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1920,h); }
  function trottoir(c,y=760){ c.fillStyle='#ced4da'; c.fillRect(0,y,1920,1080-y); c.fillStyle='#adb5bd'; c.fillRect(0,y,1920,14); c.strokeStyle='rgba(73,80,87,.25)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,y+14); c.lineTo(x-60,1080); c.stroke(); } }
  /* une petite maison du fond : façade, toit, deux fenêtres, une porte */
  function maisonette(c,x,w,h,coul,toit){ const y=760-h; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=5; c.beginPath(); c.rect(x,y,w,h); c.fill(); c.stroke();
    c.fillStyle=toit; c.beginPath(); c.moveTo(x-20,y); c.lineTo(x+w/2,y-110); c.lineTo(x+w+20,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; for(const k of [.22,.78]){ c.beginPath(); c.rect(x+w*k-36,y+50,72,72); c.fill(); c.stroke(); } c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x+w/2-38,760-150,76,150,[30,30,0,0]); c.fill(); c.stroke(); }
  function decorRue(c){ ciel(c,760); nuageMS(c,560,120,.9); nuageMS(c,1500,90,.7);
    /* relecture 4 : les maisons commencent à droite de la queue de Ti Margo (x > 590) */
    maisonette(c,620,290,380,'#ffe8cc','#e8590c'); maisonette(c,960,300,330,'#e6fcf5','#c92a2a'); maisonette(c,1310,290,400,'#fff3bf','#5f3dc4'); maisonette(c,1636,234,350,'#f3f0ff','#2b8a3e');
    trottoir(c); }
  /* l'immeuble aux six portes : 2 étages ; le balcon du haut est une dalle sous les portes 1, 2, 3 */
  const DX=[1000,1350,1700], DW=210, DH=330, DB=[470,920];
  function decorImmeuble(c){ ciel(c,760); nuageMS(c,420,140,.8); maisonette(c,40,300,300,'#e6fcf5','#c92a2a'); trottoir(c);   /* relecture 4 : plus de maison sous la queue de Ti Margo */
    c.fillStyle='#fff4e6'; c.strokeStyle='#c9a27e'; c.lineWidth=8; c.beginPath(); c.rect(830,40,1060,900); c.fill(); c.stroke();   /* relecture 4 : l'immeuble entier, loin des bords */
    c.fillStyle='rgba(201,162,126,.18)'; for(let y=80;y<920;y+=60) c.fillRect(830,y,1060,4);
    c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(820,470,1080,30,6); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(860,920,1000,22,6); c.fill(); c.stroke(); }
  /* les trois grandes portes de la question */
  const TX=[1010,1340,1670], TW=260, TH=470, TB=900, TQ=[5,2,6];
  function decorTrois(c){ ciel(c,760); nuageMS(c,440,130,.8); maisonette(c,30,320,320,'#ffe8cc','#e8590c'); trottoir(c);
    c.fillStyle='#fff4e6'; c.strokeStyle='#c9a27e'; c.lineWidth=8; c.beginPath(); c.rect(860,260,1010,680); c.fill(); c.stroke(); c.fillStyle='rgba(201,162,126,.18)'; for(let y=300;y<920;y+=60) c.fillRect(860,y,1010,4);
    /* relecture 7 : le toit s'arrête avant le bord droit */ c.lineJoin='round'; c.fillStyle='#c9a27e'; c.beginPath(); c.moveTo(842,262); c.lineTo(1365,150); c.lineTo(1888,262); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#adb5bd'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(870,900,990,40,6); c.fill(); c.stroke(); }
  /* la maison du jeu : une porte avec son numéro, une boîte aux lettres */
  function decorMaison(c){ ciel(c,760); nuageMS(c,700,110,.9); trottoir(c);
    c.fillStyle='#fff3bf'; c.strokeStyle='#c9a27e'; c.lineWidth=8; c.beginPath(); c.rect(880,180,980,700); c.fill(); c.stroke();
    c.fillStyle='#e8590c'; c.beginPath(); c.lineJoin='round'; c.moveTo(852,182); c.lineTo(1370,40); c.lineTo(1888,182); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.rect(1560,300,220,200); c.fill(); c.stroke(); c.beginPath(); c.moveTo(1670,300); c.lineTo(1670,500); c.moveTo(1560,400); c.lineTo(1780,400); c.stroke();
    c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(900,880,940,40,6); c.fill(); c.stroke(); }

  /* ---------- les objets ---------- */
  /* une porte : (x, yBas) = le bas au milieu ; une plaque blanche, un très gros chiffre tracé ; o = 0 fermée → 1 ouverte (elle tourne sur la gauche) */
  function porte(c,x,yBas,w,h,coul,n,{lueur=0,lc={},grand=0,o=0,dh=.5}={}){ const [cl,cf]=coul, x0=x-w/2, y0=yBas-h;
    if(lueur>0) haloMS(c,cc=>cc.roundRect(x0-14,y0-14,w+28,h+14,[24,24,0,0]),lueur);
    c.save(); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.roundRect(x0-14,y0-14,w+28,h+14,[24,24,0,0]); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.fillRect(x0,y0,w,h);   /* le noir de l'entrée, vu quand elle s'ouvre */
    const pw=w*(1-.82*o); c.fillStyle=cl; c.strokeStyle=cf; c.lineWidth=7; c.beginPath(); c.roundRect(x0,y0,pw,h,[14,14,0,0]); c.fill(); c.stroke();
    if(o<.2){ c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.roundRect(x0+w*.16,y0+h*.62,w*.68,h*.3,10); c.fill(); /* la poignée : sous la plaque, jamais contre elle */ const ky=y0+h*dh*1.12+26; c.fillStyle='#ffd43b'; c.strokeStyle='#b08000'; c.lineWidth=4; c.beginPath(); c.arc(x0+w*.86,ky,12,0,7); c.fill(); c.stroke(); }
    c.restore();
    if(o<.2){ const ph=h*dh, pwq=Math.min(w*.72,ph*.78), py=y0+ph*.12+ph/2, k=1+.18*grand; c.save(); c.globalAlpha=1-o*5; c.fillStyle='#fff'; c.strokeStyle=cf; c.lineWidth=6; c.beginPath(); c.roundRect(x-pwq/2,py-ph/2,pwq,ph,18); c.fill(); c.stroke(); c.restore();
      if(lc.tout>0) lueurMS(c,x,py,pwq*.6,ph*.55,lc.tout*.8);
      chiffreCH(c,n,x,py,ph*.62*k,'#343a40',{lueur:lc,ep:.15,alpha:1-o*5}); } }
  /* une enveloppe (ou un colis) : (x, y) = son centre ; un gros chiffre dessus */
  function lettreF(c,x,y,s,n,{lueur=0,lc={}}={}){ c.save(); c.translate(x,y); c.scale(s,s); if(lueur>0) lueurMS(c,0,0,170,130,lueur);
    c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.roundRect(-120,-82,240,164,12); c.fill(); c.stroke();
    c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(-116,-78); c.lineTo(0,10); c.lineTo(116,-78); c.stroke();
    c.fillStyle='#ff8787'; c.strokeStyle='#c92a2a'; c.lineWidth=3; c.beginPath(); c.rect(70,-66,34,40); c.fill(); c.stroke(); c.restore();
    chiffreCH(c,n,x-18*s,y+12*s,120*s,'#343a40',{lueur:lc,ep:.16}); }
  function colis(c,x,y,s,n,{lueur=0,lc={}}={}){ c.save(); c.translate(x,y); c.scale(s,s); if(lueur>0) lueurMS(c,0,0,160,150,lueur);
    c.fillStyle='#d8a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.lineJoin='round'; c.beginPath(); c.roundRect(-110,-95,220,190,10); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-22,-95,44,190); c.fillStyle='#fff'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-72,-62,144,124,12); c.fill(); c.stroke(); c.restore();
    if(lc.tout>0) lueurMS(c,x,y,70*s,70*s,lc.tout*.8);
    chiffreCH(c,n,x,y,108*s,'#343a40',{lueur:lc,ep:.16}); }
  /* le chariot jaune de la factrice : (x, ySol) ; des lettres qui dépassent ; poignée à droite */
  function chariot(c,x,ySol,s=1,{lettres=true,poignee=true}={}){ c.save(); c.translate(x,ySol); c.scale(s,s); c.lineJoin='round';
    if(lettres){ for(const [dx,a,k] of [[-80,-.12,'#fff'],[-30,.06,'#e7f5ff'],[20,-.05,'#fff'],[66,.1,'#fff9db']]){ c.save(); c.translate(dx,-300); c.rotate(a); c.fillStyle=k; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-30,-46,60,70,6); c.fill(); c.stroke(); c.restore(); } }
    c.fillStyle='#ffd43b'; c.strokeStyle='#b08000'; c.lineWidth=7; c.beginPath(); c.roundRect(-150,-300,300,220,18); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.strokeStyle='#b08000'; c.lineWidth=5; c.beginPath(); c.roundRect(-60,-232,120,80,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-58,-230); c.lineTo(0,-188); c.lineTo(58,-230); c.stroke();
    if(poignee){ c.strokeStyle='#495057'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(146,-250); c.lineTo(290,-300); c.stroke(); }
    for(const d of [-90,90]){ c.fillStyle='#343a40'; c.beginPath(); c.arc(d,-46,46,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(d,-46,16,0,7); c.fill(); }
    c.restore(); }
  /* Nina, la factrice : buste de personneMS, jambes, casquette bleue, sacoche à l'épaule */
  function nina(c,x,yHanche,s){ const sol=940;
    for(const d of [-1,1]){ c.save(); c.lineCap='round'; for(const [k,w] of [['rgba(0,0,0,.5)',66*s],['#364fc7',58*s]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x+d*42*s,yHanche); c.lineTo(x+d*50*s,sol-36); c.stroke(); } c.restore();
      c.save(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x+d*60*s,sol-18,50*s,22*s,0,0,7); c.fill(); c.restore(); }
    /* la sacoche, sur son côté droit (loin du chariot) ; sa bandoulière passe sur le buste */
    personneMS(c,x,yHanche,s,{coul:'#4dabf7',coupe:'long',chev:'#3b2a1a',peau:'#c68e64'});
    c.save(); c.strokeStyle='#8a5a2b'; c.lineWidth=12*s; c.beginPath(); c.moveTo(x-70*s,yHanche-200*s); c.lineTo(x+118*s,yHanche-40*s); c.stroke();
    c.fillStyle='#a9744f'; c.strokeStyle='#6b4226'; c.lineWidth=6; c.beginPath(); c.roundRect(x+95*s,yHanche-70*s,110*s,120*s,14); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(x+125*s,yHanche-86*s,50*s,22*s); c.strokeRect(x+125*s,yHanche-86*s,50*s,22*s); c.restore();
    /* la casquette */
    c.save(); c.fillStyle='#1864ab'; c.strokeStyle='#0b3d73'; c.lineWidth=6; c.beginPath(); c.arc(x,yHanche-400*s,94*s,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x+60*s,yHanche-402*s,72*s,16*s,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,yHanche-450*s,14*s,0,7); c.fill(); c.restore(); }
  /* toc, toc : trois petits arcs à côté de la porte */
  function toc(c,x,y,l,d=1){ if(l<=0) return; const a=d>0?0:Math.PI; c.save(); c.globalAlpha=Math.min(1,l); c.strokeStyle='#495057'; c.lineWidth=7; c.lineCap='round'; for(const k of [0,1,2]){ c.beginPath(); c.arc(x,y,30+k*22,a-.6,a+.6); c.stroke(); } c.restore(); }
  /* relecture 6 : un habitant entier derrière la porte (plus de main seule) ; la porte (w × h, bas en yb) le découvre en s'ouvrant ; H = la hauteur des hanches */
  function habitant(c,x,yb,w,h,o,s,H,k){ if(o<=0) return; const cx=x+.09*w, yh=yb-H, x0=x-w/2+w*(1-.82*o)+4; c.save(); c.beginPath(); c.rect(x0,yb-h,x+w/2-x0,h); c.clip();
    c.lineCap='round'; for(const d of [-1,1]){ for(const [q,l] of [['rgba(0,0,0,.5)',62*s],[k.pantalon,52*s]]){ c.strokeStyle=q; c.lineWidth=l; c.beginPath(); c.moveTo(cx+d*42*s,yh); c.lineTo(cx+d*46*s,yb-26*s); c.stroke(); } c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(cx+d*54*s,yb-16*s,44*s,16*s,0,0,7); c.fill(); }
    personneMS(c,cx,yh,s,k); c.restore(); }
  /* ses deux mains, par-dessus ce qu'il tient */
  function tient(c,x,y,s,peau,z){ if(z<=0) return; c.save(); c.globalAlpha*=z; c.fillStyle=peau; c.strokeStyle='#6b432a'; c.lineWidth=3; for(const d of [-1,1]){ c.beginPath(); c.ellipse(x+d*54,y,26*s,20*s,0,0,7); c.fill(); c.stroke(); } c.restore(); }
  const H4={coul:'#f783ac',coupe:'boucles',chev:'#ced4da',peau:'#f1c27d',pantalon:'#5f3dc4'}, H5={coul:'#20c997',coupe:'court',chev:'#212529',peau:'#c68e64',pantalon:'#868e96'};

  /* où est la lettre : près de Ti Margo, puis devant la porte 1, la 2, la 4 ; elle entre au « pour vous » */
  const devantD=i=>[DX[i%3],DB[Math.floor(i/3)]-64];
  const L0=[660,525];   /* relecture 4 : la lettre ne touche plus l'immeuble */

  function dessiner(T){
    if(T>=j){ K.debut('maison'); /* la vraie porte avec son numéro (le 3), la boîte aux lettres */
      porte(fond,1200,880,280,500,['#4dabf7','#1864ab'],3,{lueur:luMS(T,tPortesJ-.3,tBoites-.2)*.8,lc:{tout:luMS(T,tPortesJ-.3,tLequel+1)}});
      { const l=luMS(T,tBoites-.3,tLequel+1); if(l>0) haloMS(fond,cc=>cc.roundRect(1500,600,180,130,20),l*.9);
        fond.save(); fond.fillStyle='#868e96'; fond.fillRect(1580,730,22,150); fond.fillStyle='#ffd43b'; fond.strokeStyle='#b08000'; fond.lineWidth=7; fond.beginPath(); fond.roundRect(1500,600,180,130,20); fond.fill(); fond.stroke(); fond.fillStyle='#343a40'; fond.fillRect(1530,632,120,14); fond.restore(); }
      K.nuit(T); return; }
    if(T>=q){ K.debut('trois'); const R=T>=r;
      /* le chariot de Nina, à gauche des portes ; le colis du 5 est posé dessus, puis il va devant la porte violette */
      chariot(fond,745,940,.62,{lettres:false,poignee:false});
      const ou=R?douxE(entreE(T,tTocR+1.2,tTocR+2.2)):0;
      TQ.forEach((n,i)=>{ let lu=0, lc={};
        if(!R&&T>=tPorteQ-.3) lu=luMS(T,tPorteQ-.3+i*.3,tPorteQ+.6+i*.3)*.5;
        if(R){ if(i===0){ lu=luMS(T,tViolette-.3,tColisR+1.5); lc={chapeau:luMS(T,tChapeau-.3,tVerte-.3),ventre:luMS(T,tVentre-.3,tVerte-.3)}; }
          if(i===1){ lu=luMS(T,tVerte-.3,tOrange-.3)*.8; lc={tout:luMS(T,tDeux-.3,tOrange-.3)}; }
          if(i===2){ lu=luMS(T,tOrange-.3,tTocR-.3)*.8; lc={tout:luMS(T,tSix-.3,tTocR-.3)}; } }
        porte(fond,TX[i],TB,TW,TH,PC[n],n,{lueur:lu,lc,o:i===0?ou:0}); });
      if(R) toc(fond,TX[0]-TW/2-30,TB-300,luMS(T,tTocR-.2,tTocR+1.2),-1);   /* à gauche de la porte : à droite, il toucherait la porte verte */
      const u=R?douxE(entreE(T,tViolette-.2,tViolette+.9)):0, e=R?douxE(entreE(T,tColisR,tColisR+1)):0;
      const cx=745+(TX[0]-745)*u, cy=(940-.62*300-58)+(TB-90-(940-.62*300-58))*u-90*Math.sin(Math.PI*u);
      habitant(fond,TX[0],TB,TW,TH,ou,.7,130,H5);
      { const hx=TX[0]+.09*TW, hy=TB-130; dev.save(); colis(dev,cx+(hx-cx)*e,cy+(hy-28-cy)*e,.62-.1*e,5,{lueur:R?0:luMS(T,tCinqQ-.3,tDessin+1.4)*.8,lc:R?{chapeau:luMS(T,tChapeau-.3,tVerte-.3),ventre:luMS(T,tVentre-.3,tVerte-.3)}:{tout:luMS(T,tDessin-.3,tDessin+1.4)}}); tient(dev,hx,hy,.7,H5.peau,entreE(e,.85,1)); dev.restore(); }
      K.nuit(T); return; }
    if(T>=suite){ K.debut('immeuble'); const L=T>=lettre;
      const o4=L?douxE(entreE(T,tToc2+.4,tToc2+1.3)):0;
      for(let i=0;i<6;i++){ const n=i+1, [x,yb]=[DX[i%3],DB[Math.floor(i/3)]];
        let gr=0, lu=0, lc={};
        if(!L){ gr=luMS(T,dits[i]-.15,dits[i]+.9); lu=luMS(T,tPortes1-.3+i*.12,tPortes1+.8+i*.12)*.35+gr*.6; }
        else { if(i===0) lu=luMS(T,tPas1-.6,tPas1+.9)*.4; if(i===1) lu=luMS(T,tPas2-.6,tPas2+.9)*.4; if(i===3){ lu=luMS(T,tVoila-.3,tPour+1.4); lc={tout:luMS(T,tQuatre2-.3,tToc-.2)}; } }
        porte(fond,x,yb,DW,DH,PC[n],n,{lueur:lu,grand:gr,lc,o:i===3?o4:0,dh:.56}); }
      if(L){ toc(fond,DX[0]+DW/2+40,DB[1]-200,luMS(T,tToc-.2,tToc2+.9));
        /* la lettre : elle vient près de Ti Margo, puis va de porte en porte */
        const etape=[[tCherche+.6,0],[tPas2-.7,1],[tVoila-.7,3]]; let [x,y]=L0, s=1;
        for(const [t,i] of etape){ const v=douxE(entreE(T,t,t+.8)); const [tx,ty]=devantD(i); x+=(tx-x)*v; y+=(ty-y)*v; s+=(.62-s)*v; }
        const e=douxE(entreE(T,tPour-.2,tPour+.8)), z=entreE(T,tLettre-.5,tLettre);
        habitant(fond,DX[0],DB[1],DW,DH,o4,.5,90,H4);
        if(z>0){ const hx=DX[0]+.09*DW, hy=DB[1]-90; dev.save(); dev.globalAlpha=z; lettreF(dev,x+(hx-x)*e,y+(hy-24-y)*e,s-(s-.48)*e,4,{lueur:luMS(T,tQuatre-.3,tCherche)*.8+luMS(T,tQuatre2-.3,tToc-.2)*.6,lc:{tout:luMS(T,tQuatre-.3,tCherche)+luMS(T,tQuatre2-.3,tToc-.2)}}); tient(dev,hx,hy,.55,H4.peau,entreE(e,.85,1)); dev.restore(); } }
      K.nuit(T); return; }
    /* la rue : Nina pousse son chariot jaune */
    K.debut('rue'); chariot(fond,1290,940,1); nina(fond,1640,650,.82);
    if(T>=tNina-.3) lueurMS(fond,1640,330,140,160,luMS(T,tNina-.3,tFact+1.2)*.5);
    if(T>=tLettres0-.3) lueurMS(fond,1290,640,200,80,luMS(T,tLettres0-.3,tLettres0+1.2)*.7);
    if(T<acc+4) ceintureMS(fond,1060,80,.8);
    K.nuit(T); }

  miniMS(tDessin+.6,   /* relecture 6 : pendant la question, aucune porte allumée */ 'Chaque <span style="color:#6741d9">chiffre</span><br>a son dessin !',{x:40,w:780,y:24,fs:84,bas:20,px:700,pw:1160});
  const f=K.film({ cuts:[suite,q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T); camMS(cam); mainD.g.scale.setScalar(1); scene.x=X_MS(250); scene.ry=.18; dessiner(T);
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<suite) T<tNina-.3?g.ouvre():(T<tLettres0-.3?g.montre():g.fier());
      else if(T<lettre) T<dits[0]-.3?g.ouvre():g.montre();
      else if(T<q) T<tCherche-.3?g.donne():(T<tVoila-.3?g.reflechit():(T<tToc-.3?g.montre():g.fier()));
      else if(T<r) T<tMontreQ-.2?g.ouvre():T<K.finQ?g.montre():g.ecoute();
      else if(T<j) T<tViolette-.2?g.ouvre():(T<tTocR-.2?g.montre():g.fier());
      else if(T<tBye-.2) g.montre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI){ g.fier(); P.jaw=.6; } } });
  f.question.rebours=12; return f;
};
