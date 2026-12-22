/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 47 : « Les paniers de l'âne » (notion « Les grandeurs », micro gs_masse_pareil), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 47. Voix : manim/voix/margo-gs-masse-pareil-short.json.
   Tout le film en PLEIN ÉCRAN, sur un chemin de montagne. Un âne gris vu de face, un panier de chaque côté.
   Accroche : le panier de gauche est plein de pommes, celui de droite est vide : l'âne penche à gauche ; Ti Margo le retient par sa longe.
   Question : trois balances à deux plateaux sur un grand panneau de bois à deux étagères ; à gauche le même panier de pommes, à droite un sac :
   A bleu (le côté du sac DESCEND), B rouge (balance droite), C vert (le côté du sac MONTE) → B.
   Réponse : la balance rouge s'allume, droite ; puis le sac rouge va dans le panier vide, l'âne se redresse et fait hi-han.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucun gramme.
   ============================================================ */
FILMS['masse-pareil']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.76,'01-question':18.86,'01b-reponse':16.27,'02-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const SOL=1450, HP=250, HR=120, ET1=488, ET2=948;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tAne=m0("l'âne"), tPan=m0('paniers'), tUn=m0('un'), tCote=m0('côté'), tOh=m0('Oh'), tPen=m0('penche'), tMas0=m0('masse');
  const mq=m('01-question'), tPom1=mq('pommes'), tPom2=mq('pommes',2), tBalQ=mq('balance'), tDroQ=mq('droite'), noms=['bleu','rouge','vert'].map(w=>mq(w));
  const mr=m('01b-reponse'), tRouR=mr('rouge'), tBalR=mr('balance'), tDroR=mr('droite'), tMasR=mr('masse'), tBleuR=mr('bleu'), tLouR=mr('lourd'), tVerR=mr('vert'), tLegR=mr('léger'), tVoi=mr('Voilà'), tDroit=mr('droit'), tHi=mr('Hi-han'), tRoute=mr('route');
  const tCam=tVoi-.35, finTitre=tAne-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe AN) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,rr=8)=>c=>c.roundRect(x,y,w,h,rr);
  function lueurAN(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,240,140,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,205,50,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- un sac de couleur : (x, y) = le milieu du dessous ---------- */
  const SACS={bleu:['#4dabf7','#0b4a8f'],rouge:['#ff6b6b','#8f1111'],vert:['#51cf66','#1b6e2d']};
  function sacAN(c,x,y,w,h,coul,{lum=0}={}){ const [k,b]=SACS[coul], hw=w/2, nh=Math.min(48,h*.22), yn=-h+nh; lueurAN(c,x,y-h*.48,w*.85,h*.72,lum);
    c.save(); c.translate(x,y); const z=1+.05*lum; c.scale(z,z); c.lineJoin='round';
    const corps=d=>{ d.moveTo(-hw*.24,yn); d.bezierCurveTo(-hw*.72,yn+3,-hw*1.02,yn+nh*.5,-hw*.98,yn+h*.2); d.bezierCurveTo(-hw*.94,-h*.45,-hw*1.03,-h*.22,-hw*.97,-h*.08); d.quadraticCurveTo(-hw*.93,0,-hw*.7,0); d.lineTo(hw*.7,0); d.quadraticCurveTo(hw*.93,0,hw*.97,-h*.08); d.bezierCurveTo(hw*1.03,-h*.22,hw*.94,-h*.45,hw*.98,yn+h*.2); d.bezierCurveTo(hw*1.02,yn+nh*.5,hw*.72,yn+3,hw*.24,yn); d.closePath(); };
    const tete=d=>{ d.moveTo(-hw*.24,yn); d.lineTo(-hw*.56,-h+4); d.quadraticCurveTo(-hw*.42,-h-nh*.3,-hw*.2,-h-2); d.quadraticCurveTo(0,-h-nh*.35,hw*.2,-h-2); d.quadraticCurveTo(hw*.42,-h-nh*.3,hw*.56,-h+4); d.lineTo(hw*.24,yn); d.closePath(); };
    forme(c,k,b,5,corps); c.save(); c.beginPath(); corps(c); c.clip(); const g=c.createLinearGradient(-hw,0,hw,0); g.addColorStop(0,'rgba(0,0,0,.16)'); g.addColorStop(.35,'rgba(255,255,255,.2)'); g.addColorStop(1,'rgba(0,0,0,.12)'); c.fillStyle=g; c.fillRect(-hw*1.2,-h,w*1.2,h);
    c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; c.setLineDash([9,8]); c.beginPath(); c.moveTo(-hw*.7,-h*.12); c.quadraticCurveTo(0,-h*.08,hw*.7,-h*.12); c.stroke(); c.setLineDash([]); c.restore(); forme(c,null,b,5,corps);
    forme(c,k,b,4,tete); forme(c,'rgba(255,255,255,.25)',null,0,ell(-hw*.1,-h+nh*.35,hw*.14,nh*.22)); forme(c,'#8b5a2b','#4d2c10',3,boite(-hw*.3,yn-7,hw*.6,13,6)); c.restore(); }
  /* ---------- un panier d'osier : (x, y) = le milieu du dessous ; pommes = plein de pommes ; sac = le sac rouge dedans ---------- */
  function panierAN(c,x,y,w,h,{pommes=false,sac=false,lum=0}={}){ const hw=w/2; lueurAN(c,x,y-h*.6,w*.85,h*.85,lum); c.save(); c.translate(x,y); const z=1+.05*lum; c.scale(z,z); c.lineJoin='round';
    if(pommes){ const P=[[-.55,-1.02],[-.18,-1.06],[.2,-1.04],[.56,-1.0],[-.36,-1.24],[.02,-1.28],[.38,-1.22],[-.12,-1.44],[.2,-1.42]];
      for(const [u,v] of P){ const X=u*hw, Y=v*h, R=w*.135; forme(c,'#e03131','#7a0f0f',4,ell(X,Y,R,R*.94)); forme(c,'rgba(255,255,255,.5)',null,0,ell(X-R*.35,Y-R*.35,R*.25,R*.18,-.5));
        c.strokeStyle='#5c3a1e'; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); c.moveTo(X,Y-R*.8); c.lineTo(X+3,Y-R*1.15); c.stroke(); forme(c,'#51cf66','#2b8a3e',2,d=>{ d.moveTo(X+3,Y-R*1.05); d.quadraticCurveTo(X+14,Y-R*1.4,X+22,Y-R*1.1); d.quadraticCurveTo(X+12,Y-R*.95,X+3,Y-R*1.05); d.closePath(); }); } }
    if(sac) sacAN(c,0,-h*.35,w*.78,h*1.05,'rouge');
    const corps=d=>{ d.moveTo(-hw,-h); d.lineTo(hw,-h); d.lineTo(hw*.84,-h*.06); d.quadraticCurveTo(hw*.8,0,hw*.66,0); d.lineTo(-hw*.66,0); d.quadraticCurveTo(-hw*.8,0,-hw*.84,-h*.06); d.closePath(); };
    forme(c,'#c08a48','#6b4420',5,corps); c.save(); c.beginPath(); corps(c); c.clip();
    c.strokeStyle='rgba(107,68,32,.55)'; c.lineWidth=4; for(let v=-h+16;v<0;v+=18){ c.beginPath(); c.moveTo(-hw,v); c.lineTo(hw,v); c.stroke(); }
    c.lineWidth=5; for(let u=-hw+14;u<hw;u+=26){ c.beginPath(); c.moveTo(u,-h); c.lineTo(u*.86,0); c.stroke(); } c.restore(); forme(c,null,'#6b4420',5,corps);
    forme(c,'#d9a35e','#6b4420',4,boite(-hw-6,-h-10,w+12,20,9)); c.restore(); }

  /* ---------- la balance (le même dessin que dans le paysage) ----------
     (cx, yb) = le milieu du dessous du pied ; s = l'échelle ; a > 0 : le côté droit descend. G, D = ce qui est posé dans les plateaux : (c, x, y) = le fond. */
  const MET={bleu:['#4dabf7','#0b4a8f','#d0ebff'],rouge:['#ff6b6b','#8f1111','#ffe3e3'],vert:['#51cf66','#1b6e2d','#d3f9d8']};
  const fondAN=({cx,yb,s=1,a=0,L=200},d)=>[cx+s*d*L*Math.cos(a),yb+s*(-HP+d*L*Math.sin(a)-HR+12)];
  function balanceAN(c,{cx,yb,s=1,a=0,coul='bleu',L=200,W=115,G=null,D=null,lumP=[0,0],lumF=0,niv=0}){ const [f,b,cl]=MET[coul], PIV=-HP, R0=Math.min(100,L*.42);
    c.save(); c.translate(cx,yb); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const bout=d=>[d*L*Math.cos(a),PIV+d*L*Math.sin(a)];
    const pied=d=>{ d.moveTo(-140,0); d.lineTo(-84,-48); d.lineTo(84,-48); d.lineTo(140,0); d.closePath(); }, colonne=boite(-18,PIV,36,-48-PIV,8);
    const fleau=d=>{ d.save(); d.translate(0,PIV); d.rotate(a); d.roundRect(-L-18,-15,2*L+36,30,14); d.restore(); };
    if(lumF>.01){ c.save(); c.globalAlpha=Math.min(1,lumF); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=30; for(const p of [pied,colonne,fleau]){ c.beginPath(); p(c); c.stroke(); } c.restore(); }
    forme(c,'rgba(255,255,255,.92)',b,5,d=>{ d.moveTo(0,PIV); d.arc(0,PIV,R0,-PI/2-.62,-PI/2+.62); d.closePath(); });
    c.strokeStyle=niv>.01?`rgba(47,154,58,${.4+.6*niv})`:b; c.lineWidth=niv>.01?10:6; c.beginPath(); c.moveTo(0,PIV-R0*.62); c.lineTo(0,PIV-R0); c.stroke();
    forme(c,f,b,6,pied); forme(c,f,b,6,colonne); forme(c,'rgba(255,255,255,.45)',null,0,boite(-9,PIV+30,7,-90-PIV,3));
    for(const d of [-1,1]){ const [ex,ey]=bout(d); forme(c,f,b,5,boite(ex-9,ey-HR+40,18,HR-36,6)); }
    c.save(); c.translate(0,PIV); c.rotate(a); forme(c,f,b,6,boite(-L-18,-15,2*L+36,30,14)); forme(c,'rgba(255,255,255,.5)',null,0,boite(-L,-9,2*L,6,3));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-9,-8); d.lineTo(0,-R0*.94); d.lineTo(9,-8); d.closePath(); }); for(const d of [-1,1]) forme(c,cl,b,5,ell(d*L,0,14)); c.restore();
    forme(c,cl,b,5,ell(0,PIV,20)); forme(c,b,null,0,ell(0,PIV,6));
    if(niv>.01){ c.save(); c.globalAlpha=Math.min(1,niv); c.setLineDash([26,16]); c.lineCap='butt'; c.shadowColor='#2f9a3a'; c.shadowBlur=14; c.strokeStyle='#37b24d'; c.lineWidth=9; c.beginPath(); c.moveTo(-L-W-30,PIV-HR); c.lineTo(L+W+30,PIV-HR); c.stroke(); c.restore(); }
    for(const d of [-1,1]){ const [ex,ey]=bout(d), px=ex, py=ey-HR, l=lumP[d<0?0:1], obj=d<0?G:D;
      forme(c,b,null,0,ell(px,py,W,17)); forme(c,'rgba(255,255,255,.18)',null,0,ell(px,py+3,W-14,11));
      if(obj) obj(c,px,py+12);
      const bol=dd=>{ dd.moveTo(px+W,py); dd.ellipse(px,py,W,17,0,0,PI); dd.quadraticCurveTo(px-W*.92,py+44,px,py+44); dd.quadraticCurveTo(px+W*.92,py+44,px+W,py); dd.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); bol(c); c.stroke(); c.restore(); }
      const g=c.createLinearGradient(px-W,0,px+W,0); g.addColorStop(0,b); g.addColorStop(.3,f); g.addColorStop(.55,cl); g.addColorStop(1,f); forme(c,g,b,5,bol); }
    c.restore(); }
  function flecheAN(c,x,y,dir,z,k=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(k*Math.min(1.2,z),k*Math.min(1.2,z)*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }

  /* ---------- l'âne gris, vu de face : (x, y) = le sol entre les sabots ; pen = de combien il penche (< 0 : vers la gauche de l'écran) ----------
     G, D = les paniers de gauche et de droite : (c, x, y) = le dessous du panier. hihan = 0 → 1 (la tête se lève, la bouche s'ouvre) ; pas = il marche. */
  const PIVA=[0,-340], ATTACHE=[34,-552];   /* le point où le corps penche ; l'anneau du licol, où part la longe */
  function aneAN(c,x,y,s,T,{pen=0,G=null,D=null,hihan=0,pas=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; const gr='#9aa1a8', gb='#454b52', cl='#d5d9dd';
    /* les pattes : derrière (plus courtes, plus sombres), puis devant ; les sabots */
    for(const g of [-1,1]){ forme(c,'#868d94',gb,5,boite(g*96-18,-330,36,316,14)); forme(c,'#3a3f45',gb,4,boite(g*96-22,-28,44,26,8)); }
    for(const g of [-1,1]){ const l=pas*Math.max(0,Math.sin(T*7+(g>0?PI:0)))*26; forme(c,gr,gb,5,boite(g*52-23,-350,46,322-l,16)); forme(c,'#3a3f45',gb,4,boite(g*52-28,-32-l,56,30,9)); forme(c,cl,null,0,boite(g*52-15,-110-l,30,40,12)); }
    c.save(); c.translate(...PIVA); c.rotate(pen); c.translate(-PIVA[0],-PIVA[1]);
    /* les paniers pendent de chaque côté, attachés au bât par une sangle */
    for(const g of [-1,1]){ c.strokeStyle='#6b3a1a'; c.lineWidth=12; c.beginPath(); c.moveTo(g*120,-528); c.quadraticCurveTo(g*196,-520,g*214,-492); c.stroke(); }
    if(G) G(c,-222,-310); if(D) D(c,222,-310);
    /* le corps, le poitrail clair, le bât (une couverture rouge et sa sangle) */
    forme(c,gr,gb,6,ell(0,-420,170,128)); forme(c,cl,null,0,ell(0,-388,92,84)); forme(c,'rgba(255,255,255,.18)',null,0,ell(-60,-470,50,30,-.3));
    forme(c,'#c92a2a','#7a1414',5,d=>{ d.moveTo(-150,-488); d.quadraticCurveTo(0,-590,150,-488); d.lineTo(132,-466); d.quadraticCurveTo(0,-556,-132,-466); d.closePath(); });
    c.strokeStyle='#ffd43b'; c.lineWidth=4; c.setLineDash([10,9]); c.beginPath(); c.moveTo(-136,-478); c.quadraticCurveTo(0,-566,136,-478); c.stroke(); c.setLineDash([]);
    /* le cou, la tête : elle se lève un peu au hi-han */
    forme(c,gr,gb,6,d=>{ d.moveTo(-64,-500); d.lineTo(-52,-600); d.lineTo(52,-600); d.lineTo(64,-500); d.closePath(); });
    c.save(); c.translate(0,-34*hihan);
    const ore=.25*(1-hihan)+.05*hihan+(hihan>0?.08*Math.sin(T*18)*hihan:0);
    for(const g of [-1,1]){ c.save(); c.translate(g*36,-756); c.rotate(g*ore); forme(c,gr,gb,6,ell(0,-78,30,88)); forme(c,'#e7c6c6',null,0,ell(0,-70,15,64)); forme(c,'#3a3f45',null,0,d=>{ d.ellipse(0,-78,30,88,0,-PI*.86,-PI*.14); d.closePath(); }); c.restore(); }
    forme(c,gr,gb,6,ell(0,-660,80,118)); forme(c,'#3a3f45',null,0,d=>{ d.moveTo(-26,-770); d.quadraticCurveTo(-34,-812,-8,-806); d.quadraticCurveTo(0,-830,10,-806); d.quadraticCurveTo(34,-812,26,-770); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff',gb,3,ell(g*40,-690,17,19)); forme(c,'#1b1d20',null,0,ell(g*40+g*2,-688,11,13)); forme(c,'#fff',null,0,ell(g*40+g*2+4,-693,3.5)); c.strokeStyle=gb; c.lineWidth=4; c.beginPath(); c.arc(g*40,-694,20,PI*1.15,PI*1.85); c.stroke(); }
    forme(c,'#efe9e1',gb,5,ell(0,-590,66,54));
    for(const g of [-1,1]) forme(c,'#4a3a3a',null,0,ell(g*24,-602,9,12,g*.3));
    if(hihan>.05){ forme(c,'#5c1f2a',gb,4,ell(0,-562,36*hihan+8,22*hihan+4)); forme(c,'#fff',null,0,boite(-18,-578-8*hihan,36,10,3)); }
    else { c.strokeStyle=gb; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-566); c.quadraticCurveTo(0,-556,26,-566); c.stroke(); }
    /* le licol : une bande de cuir sur le museau, l'anneau */
    c.strokeStyle='#8b4a22'; c.lineWidth=11; c.beginPath(); c.moveTo(-70,-614); c.quadraticCurveTo(0,-630,70,-614); c.moveTo(-74,-616); c.lineTo(-78,-700); c.moveTo(74,-616); c.lineTo(78,-700); c.stroke();
    c.strokeStyle='#ced4da'; c.lineWidth=6; c.beginPath(); c.arc(ATTACHE[0],ATTACHE[1],11,0,7); c.stroke(); c.strokeStyle='#8b4a22'; c.lineWidth=9; c.beginPath(); c.moveTo(ATTACHE[0],-614); c.lineTo(ATTACHE[0],ATTACHE[1]-10); c.stroke();
    c.restore(); c.restore(); c.restore(); }
  /* l'anneau du licol à l'écran */
  const anneau=(x,y,s,pen,hihan=0)=>{ const u=ATTACHE[0]-PIVA[0], v=ATTACHE[1]-34*hihan-PIVA[1], co=Math.cos(pen), si=Math.sin(pen); return [x+s*(PIVA[0]+u*co-v*si),y+s*(PIVA[1]+u*si+v*co)]; };
  /* la longe : de l'anneau à la main de Ti Margo, un peu détendue */
  function longe(c,[x0,y0],[x1,y1]){ c.save(); c.lineCap='round'; for(const [k,w] of [['#5c3317',15],['#c08a48',9]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo((x0+x1)/2,Math.max(y0,y1)+50,x1,y1); c.stroke(); } c.restore(); }

  /* ---------- le chemin de montagne ---------- */
  const MONT=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1100); g.addColorStop(0,'#9fd3f7'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1080,1920);
    for(const [x,y,r] of [[200,150,40],[250,136,52],[310,152,38],[780,230,36],[830,214,48]]) forme(c,'rgba(255,255,255,.92)',null,0,ell(x,y,r*1.3,r*.8));
    forme(c,'#8fa3bf','#5f7391',4,d=>{ d.moveTo(-20,900); d.lineTo(260,420); d.lineTo(420,640); d.lineTo(640,340); d.lineTo(900,700); d.lineTo(1100,520); d.lineTo(1100,900); d.closePath(); });
    for(const [x,y,w] of [[260,420,70],[640,340,90]]) forme(c,'#ffffff',null,0,d=>{ d.moveTo(x,y); d.lineTo(x+w*.6,y+w*.8); d.lineTo(x+w*.2,y+w*.62); d.lineTo(x-w*.1,y+w*.84); d.lineTo(x-w*.55,y+w*.74); d.closePath(); });
    g=c.createLinearGradient(0,820,0,1920); g.addColorStop(0,'#8fcf6a'); g.addColorStop(1,'#5f9e3e'); c.fillStyle=g; c.beginPath(); c.moveTo(0,880); c.quadraticCurveTo(500,800,1080,870); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    /* le chemin de terre qui monte */ forme(c,'#d9b98a',null,0,d=>{ d.moveTo(120,1920); d.quadraticCurveTo(300,1500,470,1180); d.quadraticCurveTo(560,1000,600,860); d.lineTo(660,860); d.quadraticCurveTo(660,1020,640,1200); d.quadraticCurveTo(700,1600,980,1920); d.closePath(); });
    for(let k=0;k<26;k++){ const x=(k*173+60)%1040+20, y=1000+(k*97)%880; if(x>300&&x<800&&y<1500) continue; forme(c,['#ffd43b','#ffffff','#f783ac'][k%3],null,0,ell(x,y,9,7)); }
    for(const [x,y,w] of [[90,1240,90],[990,1300,80],[1000,1780,110]]) forme(c,'#adb5bd','#495057',5,d=>{ d.moveTo(x-w,y); d.quadraticCurveTo(x-w,y-w*.8,x,y-w*.85); d.quadraticCurveTo(x+w,y-w*.8,x+w,y); d.closePath(); }); },true);
  /* le grand panneau de bois à deux étagères (la question) */
  const PANNEAU=decorGF(c=>{ forme(c,'#e0b97f','#6b4420',6,boite(24,30,1032,940,18)); c.strokeStyle='rgba(107,68,32,.3)'; c.lineWidth=4; for(let x=110;x<1056;x+=86){ c.beginPath(); c.moveTo(x,36); c.lineTo(x,964); c.stroke(); }
    for(const y of [ET1,ET2]){ forme(c,'#a0673a','#5c3317',5,boite(30,y,1020,24,5)); for(const x of [90,990]) forme(c,'#8b5a2b','#5c3317',4,d=>{ d.moveTo(x-12,y+24); d.lineTo(x+12,y+24); d.lineTo(x,y+60); d.closePath(); }); }
    for(const x of [70,1010]) forme(c,'#7a4a24','#3d2410',4,boite(x-14,964,28,140,6)); },true);

  /* ---------- l'accroche et la fin : l'âne et Ti Margo ---------- */
  const AN={x:470,y:SOL,s:1}, MAINL=[606,1462];   /* la main gauche de Ti Margo, qui tient la longe */
  const PANW=[176,168];
  const penAcc=T=>-.07-.09*passe(T,tOh-.1,tOh+.5)+.025*Math.sin((T-tOh)*7)*Math.exp(-Math.max(0,T-tOh)*2)*(T>tOh?1:0);
  /* le sac rouge vole jusqu'au panier vide, puis l'âne se redresse */
  const VOL=[tCam+.05,tVoi+.55], REDR=[tVoi+.6,tDroit-.05];
  function sceneAN(c,T){ MONT(c);
    const apres=T>=tCam, pen=apres?-.16*(1-passe(T,REDR[0],REDR[1])):penAcc(T), hh=apres?passe(T,tHi-.15,tHi+.15)*(1-passe(T,tHi+1.1,tHi+1.5)):0, pas=T>=tRoute-.1&&T<f?1:0;
    const lb=T<q?lumGF(T,tPan-.1,tUn-.3):0, lg=T<q?Math.max(lb,lumGF(T,tUn-.1,tCote-.3),lumGF(T,tMas0-.1)):0, ld=T<q?Math.max(lb,lumGF(T,tCote-.1,tCote+.9),lumGF(T,tMas0-.1)):lumGF(T,tDroit-.1,tDroit+1);
    const dans=apres&&T>=VOL[1];
    aneAN(c,AN.x,AN.y,AN.s,T,{pen,hihan:hh,pas,G:(d,x,y)=>panierAN(d,x,y,...PANW,{pommes:true,lum:lg}),D:(d,x,y)=>panierAN(d,x,y,...PANW,{sac:dans,lum:ld})});
    if(apres&&!dans&&T>=VOL[0]){ const u=passe(T,VOL[0],VOL[1]), [bx,by]=(()=>{ const co=Math.cos(pen), si=Math.sin(pen), U=222-PIVA[0], V=-310-PIVA[1]; return [AN.x+PIVA[0]+U*co-V*si,AN.y+PIVA[1]+U*si+V*co]; })();
      const x=mel(1180,bx,u), y=mel(-200,by-PANW[1]*.35,u)-260*Math.sin(PI*u)*(1-u); sacAN(c,x,y,PANW[0]*.78,PANW[1]*1.05,'rouge'); }
    longe(c,anneau(AN.x,AN.y,AN.s,pen,hh),MAINL); }

  /* ---------- la question : trois balances sur le panneau ; le panier de pommes à gauche, un sac à droite ---------- */
  const SQ=.62, AQ=.28, BQ=[{cx:270,yb:ET1+4,coul:'bleu',a:AQ},{cx:810,yb:ET1+4,coul:'rouge',a:0},{cx:540,yb:ET2+4,coul:'vert',a:-AQ}];
  const PQ=[190,165], SS=[170,195];
  const cfg=i=>({cx:BQ[i].cx,yb:BQ[i].yb,s:SQ,a:BQ[i].a});
  const FQ=BQ.map((b,i)=>{ const [x,y]=fondAN(cfg(i),1); return {type:'disque',x,y:y-SQ*SS[1]/2,t:SQ*SS[0]}; }), O={dirs:[-PI/2,-PI/2,0]};
  function questionAN(c,T,enR){ MONT(c); PANNEAU(c); const lp=enR?0:Math.max(lumGF(T,tPom1-.1,tPom1+1),lumGF(T,tPom2-.1,tPom2+1));
    BQ.forEach((b,i)=>{ let lF=0, lP=[0,0], niv=0, lS=0;
      if(!enR){ lS=lumGF(T,noms[i],noms[i]+1.05); if(T>=tBalQ-.1&&T<tDroQ+1.2) lF=0; }
      else if(i===1){ lS=lumGF(T,tRouR-.1,tMasR+1.2); const l=lumGF(T,tDroR-.1); lP=[l,l]; niv=l; lF=lumGF(T,tBalR-.1,tDroR-.2); }
      else if(i===0) lS=lumGF(T,tBleuR-.1,tVerR-.3); else lS=lumGF(T,tVerR-.1);
      balanceAN(c,{...cfg(i),coul:b.coul,G:(d,x,y)=>panierAN(d,x,y,...PQ,{pommes:true,lum:lp}),D:(d,x,y)=>sacAN(d,x,y,...SS,b.coul,{lum:lS}),lumF:lF,lumP:lP,niv}); });
    if(enR){ const [xa,ya]=fondAN(cfg(0),1), [xc,yc]=fondAN(cfg(2),1); if(T>=tLouR) flecheAN(c,xa+128,ya-62,1,zoom(T,tLouR,.4),.7); if(T>=tLegR) flecheAN(c,xc+228,yc-72,-1,zoom(T,tLegR,.4),.7); }
    K.pastilles(c,T,0,FQ,O); }

  function dessiner(T){ const c=K.fond; if(T>=q&&T<tCam) questionAN(c,T,T>=r); else sceneAN(c,T); }

  /* la carte : les mêmes dessins */
  const css=document.createElement('style'); const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=186; const d=u.getContext('2d'); d.lineJoin='round'; dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=BQ.map((b,i)=>puce(d=>{ const k=.28; d.save(); d.translate(165,188); d.scale(k,k); balanceAN(d,{cx:0,yb:0,s:1,a:b.a,coul:b.coul,G:(e,x,y)=>panierAN(e,x,y,...PQ,{pommes:true}),D:(e,x,y)=>sacAN(e,x,y,...SS,b.coul)}); d.restore(); },'anQ'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:tCam,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : l'âne qui penche, le panier plein, le panier vide */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.62; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.scale(1000/1080,1000/1080); c.translate(0,-330); MONT(c); c.restore();
    c.save(); c.translate(500-470*.5,-212); c.scale(.5,.5);
    aneAN(c,AN.x,AN.y,AN.s,0,{pen:-.16,G:(d,x,y)=>panierAN(d,x,y,...PANW,{pommes:true}),D:(d,x,y)=>panierAN(d,x,y,...PANW)}); c.restore(); demandeCT(c,880,130,66,1); }
  miniShortGS(outils,q-.3,`Même masse${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:740,sol:1835,ech:190,ry:.05}, PETIT={x:206,sol:1690,ech:150,ry:.14};
  const plein=T=>T>=tCam||T<q?GRAND:PETIT;
  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) : le calcul de mainVersGF, pour l'autre bras */
  function mainGaucheAN(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
    geste:(P,T,g)=>{ if(T<q){ if(T<acc+1.4) return false; g.ouvre(); P.regX=-.25; P.regY=.3; return true; } if(T>=tCam&&T<f){ if(T>=tHi-.2) g.fier(); else { g.ouvre(); P.regX=-.25; P.regY=.3; } return true; } return false; }});
  return { clips,FIN,titre:"Les paniers de l'âne",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(!window.MINI&&(T<q||T>=tCam)) mainGaucheAN(P,...MAINL,GRAND); if(window.MINI) scene.taille=.485; } };
};
