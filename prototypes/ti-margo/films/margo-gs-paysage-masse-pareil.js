/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 47 : « Les sacs du meunier » (notion « Les grandeurs », micro gs_masse_pareil), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 47. Voix : manim/voix/margo-gs-masse-pareil-paysage.json.
   Tout le film en PLEIN ÉCRAN, devant le moulin à vent (ses ailes tournent) ; Étienne, meunier tout blanc de farine, derrière sa grande table.
   La balance à DEUX plateaux posés sur le fléau : le fléau tourne autour de son axe, les plateaux restent horizontaux ;
   le côté le plus lourd DESCEND ; « même masse » = fléau HORIZONTAL, plateaux à la même hauteur (trait vert en pointillé).
   Les sacs sont posés DANS les plateaux (le bord du plateau passe devant). « Je pose » : les bras verts de Ti Margo entrent par le haut.
   01 : deux sacs de farine pareils ; la balance bouge un peu, puis reste droite.  02 : un énorme sac de paille, un petit sac de blé : droite.
   Q1 : trois balances, deux sacs de farine pareils sur chacune : A bleue droite, B rouge (penche à gauche), C verte (penche à droite) → A.
   Q2 : le même petit sac de blé à gauche ; à droite A jaune petit (descend), B violet de même taille (monte), C orange très gros (droite) → C ;
        le sac orange s'ouvre : des plumes s'envolent.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucun gramme.
   ============================================================ */
FILMS['masse-pareil']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':16.245,'01-droite':14.17,'02-gros-petit':14.535,'03-question':16.735,'03b-reponse':10.9,'04-question':18.71,'04b-reponse':17.92,'05-appris':8.825,'06-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=880, YT=YC+16, HP=250, HR=120, MO={x:185,y:330,R:150};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-droite':1.4,'02-gros-petit':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tMoul=m0('moulin'), tEt1=m0('Étienne'), tEt2=m0('Étienne',2), tBle0=m0('blé'), tFar0=m0('farine'), tAtch=m0('Atchoum'), tPart=m0('partout'), tSacs0=m0('sacs'), tMas0=m0('masse'), tAuj=m0("Aujourd'hui");
  const m1=m('01-droite'), tPose=m1('pose'), tCote1=m1('côté'), tBou=m1('bouge'), tDroi1=m1('droite'), tAuc=m1('Aucun'), tDesc1=m1('descend'), tSacs1=m1('sacs'), tMas1=m1('masse'), tUn1=m1("l'un"), tAut1=m1("l'autre");
  const m2=m('02-gros-petit'), tUn2=m2('un'), tPai=m2('paille'), tUnP=m2('un',2), tBle2=m2('blé'), tDroi2=m2('droite'), tSac3=m2('sac',3), tMai=m2('mais'), tMas2=m2('masse'), tGros3=m2('gros',2);
  const mq=m('03-question'), cq1=['bleue','rouge','verte'].map(w=>mq(w));
  const mr=m('03b-reponse'), tBleuR=mr('bleue'), tDroR=mr('droite'), tSacsR=mr('sacs'), tMasR=mr('masse'), tRouR=mr('rouge'), tVerR=mr('verte'), tPenR=mr('penchent'), tLouR=mr('lourd');
  const mq2=m('04-question'), tPetQ=mq2('petit'), tBleQ=mq2('blé'), tBalsQ=mq2('balances'), cq2=['jaune','violet','orange'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tOrS=ms('orange'), tDroS=ms('droite'), tMasS=ms('masse'), tGrosS=ms('gros'), tPlS=ms('plein'), tPluS=ms('plumes'), tJauS=ms('jaune'), tDescS=ms('descend'), tVioS=ms('violet'), tMonS=ms('monte'), tTaiS=ms('taille');
  const mA=m('05-appris'), tBalA=mA('balance'), tDroA=mA('droite'), tGrosA=mA('gros');
  const finTitre=tEt1-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe MP) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurMP(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,236,120,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,200,40,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- les sacs : (x, y) = le milieu du dessous ; w × h = la taille ; ouvert = 0 → 1 (le nœud se défait, les plumes dépassent) ---------- */
  const SACS={farine:['#fbfbf8','#7d868f','#e3e7eb'],paille:['#d9b26f','#7a5a2b','#f0d9a0'],ble:['#c98f45','#6b4318','#e8b86a'],jaune:['#ffd43b','#a86f00','#fff3bf'],violet:['#9775fa','#4a2aa8','#e5dbff'],orange:['#ff922b','#a84300','#ffe8cc']};
  function sacMP(c,x,y,w,h,coul,{lum=0,ouvert=0}={}){ const [k,b,cl]=SACS[coul], hw=w/2, nh=Math.min(48,h*.22), yn=-h+nh; lueurMP(c,x,y-h*.48,w*.85,h*.72,lum);
    c.save(); c.translate(x,y); const z=1+.05*lum; c.scale(z,z); c.lineJoin='round'; c.lineCap='round';
    const corps=d=>{ d.moveTo(-hw*.24,yn); d.bezierCurveTo(-hw*.72,yn+3,-hw*1.02,yn+nh*.5,-hw*.98,yn+h*.2); d.bezierCurveTo(-hw*.94,-h*.45,-hw*1.03,-h*.22,-hw*.97,-h*.08); d.quadraticCurveTo(-hw*.93,0,-hw*.7,0); d.lineTo(hw*.7,0); d.quadraticCurveTo(hw*.93,0,hw*.97,-h*.08); d.bezierCurveTo(hw*1.03,-h*.22,hw*.94,-h*.45,hw*.98,yn+h*.2); d.bezierCurveTo(hw*1.02,yn+nh*.5,hw*.72,yn+3,hw*.24,yn); d.closePath(); };
    /* le haut froncé, au-dessus du nœud */
    const tete=d=>{ d.moveTo(-hw*.24,yn); d.lineTo(-hw*.56,-h+4); d.quadraticCurveTo(-hw*.42,-h-nh*.3,-hw*.2,-h-2); d.quadraticCurveTo(0,-h-nh*.35,hw*.2,-h-2); d.quadraticCurveTo(hw*.42,-h-nh*.3,hw*.56,-h+4); d.lineTo(hw*.24,yn); d.closePath(); };
    if(ouvert>.01&&coul==='orange'){ /* les plumes qui dépassent du sac ouvert */ for(let i=0;i<5;i++){ const u=-hw*.3+i*hw*.15; plumeMP(c,u,yn-nh*.4-12*ouvert,.55+.1*(i%2),-.5+i*.25,ouvert); } }
    forme(c,k,b,5,corps); c.save(); c.beginPath(); corps(c); c.clip();
    const g=c.createLinearGradient(-hw,0,hw,0); g.addColorStop(0,'rgba(0,0,0,.16)'); g.addColorStop(.35,'rgba(255,255,255,.18)'); g.addColorStop(1,'rgba(0,0,0,.12)'); c.fillStyle=g; c.fillRect(-hw*1.2,-h,w*1.2,h);
    if(coul==='paille'||coul==='ble'){ c.strokeStyle='rgba(90,60,20,.22)'; c.lineWidth=2.5; for(let v=-10;v>-h;v-=12){ c.beginPath(); c.moveTo(-hw*1.1,v); c.lineTo(hw*1.1,v); c.stroke(); } }
    if(coul==='farine'){ for(const [u,v,r] of [[-.4,-.22,.14],[.38,-.3,.11],[.1,-.14,.09]]) forme(c,cl,null,0,ell(u*hw,v*h,r*w,r*w*.7)); c.fillStyle='#4c6ef5'; for(const v of [-.62,-.52]) c.fillRect(-w,v*h,2*w,Math.max(6,h*.045)); }
    /* deux plis qui partent du nœud */ c.strokeStyle='rgba(0,0,0,.2)'; c.lineWidth=3; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*hw*.2,yn+4); c.quadraticCurveTo(g*hw*.5,yn+h*.12,g*hw*.42,yn+h*.26); c.stroke(); }
    if(coul==='ble'){ /* un épi de blé dessiné sur le sac */ c.save(); c.translate(0,-h*.42); const e=Math.min(w,h)/150; c.scale(e,e); c.strokeStyle='#6b4318'; c.lineWidth=5; c.beginPath(); c.moveTo(0,46); c.lineTo(0,-40); c.stroke();
      for(let j=0;j<4;j++) for(const g0 of [-1,1]) forme(c,'#ffd43b','#8a5a00',3,ell(g0*11,-28+j*17,9,14,g0*.5)); forme(c,'#ffd43b','#8a5a00',3,ell(0,-44,7,12)); c.restore(); }
    if(coul!=='farine'&&coul!=='paille'&&coul!=='ble'){ /* une couture */ c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; c.setLineDash([9,8]); c.beginPath(); c.moveTo(-hw*.7,-h*.12); c.quadraticCurveTo(0,-h*.08,hw*.7,-h*.12); c.stroke(); c.setLineDash([]); }
    c.restore(); forme(c,null,b,5,corps);
    if(ouvert<.5||coul!=='orange'){ forme(c,k,b,4,tete); forme(c,'rgba(255,255,255,.25)',null,0,ell(-hw*.1,-h+nh*.35,hw*.14,nh*.22)); }
    if(coul==='paille'){ c.strokeStyle='#e8c65a'; c.lineWidth=4; for(let i=0;i<7;i++){ const u=-hw*.36+i*hw*.12; c.beginPath(); c.moveTo(u*.6,-h+4); c.lineTo(u*1.1+(i%2?6:-6),-h-nh*.9-(i%3)*6); c.stroke(); } }
    if(coul==='ble'){ for(let i=0;i<5;i++) forme(c,'#ffd43b','#8a5a00',2,ell(-hw*.24+i*hw*.12,-h-3-(i%2)*4,5,7)); }
    /* la ficelle du nœud */ if(ouvert<.5||coul!=='orange') forme(c,'#8b5a2b','#4d2c10',3,boite(-hw*.3,yn-7,hw*.6,13,6)); else forme(c,null,b,4,d=>{ d.ellipse(0,yn,hw*.32,7,0,0,2*PI); });
    c.restore(); }
  /* une plume blanche : (x, y) = son milieu, a = l'angle */
  function plumeMP(c,x,y,s=1,a=0,al=1){ if(al<=.01) return; c.save(); c.globalAlpha*=Math.min(1,al); c.translate(x,y); c.rotate(a); c.scale(s,s); forme(c,'#ffffff','#868e96',3,d=>{ d.moveTo(0,-46); d.bezierCurveTo(20,-30,18,22,0,42); d.bezierCurveTo(-18,22,-20,-30,0,-46); d.closePath(); });
    c.strokeStyle='#adb5bd'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(0,-40); c.lineTo(0,54); c.stroke(); c.lineWidth=2; for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(0,k*10); c.lineTo(k%2?12:-12,k*10-8); c.stroke(); } c.restore(); }

  /* ---------- la balance ----------
     (cx, yb) = le milieu du dessous du pied ; s = l'échelle ; a > 0 : le côté droit descend ; L = la moitié du fléau ; W = la demi-largeur d'un plateau.
     G, D = ce qui est posé dans le plateau de gauche, de droite : (c, x, y) = le fond du plateau. lumP = les plateaux allumés ; lumF = toute la balance ;
     niv = le trait vert « même hauteur » (seulement quand le fléau est droit). */
  const MET={acier:['#dde3e8','#56616c','#f8f9fa'],bleu:['#4dabf7','#0b4a8f','#d0ebff'],rouge:['#ff6b6b','#8f1111','#ffe3e3'],vert:['#51cf66','#1b6e2d','#d3f9d8']};
  const fondMP=({cx,yb=YT,s=1,a=0,L=330},d)=>[cx+s*d*L*Math.cos(a),yb+s*(-HP+d*L*Math.sin(a)-HR+12)];
  function balanceMP(c,{cx,yb=YT,s=1,a=0,coul='acier',L=330,W=150,G=null,D=null,lumP=[0,0],lumF=0,niv=0,nivX=50}){ const [f,b,cl]=MET[coul], PIV=-HP, R0=Math.min(100,L*.42);
    c.save(); c.translate(cx,yb); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const bout=d=>[d*L*Math.cos(a),PIV+d*L*Math.sin(a)];
    const pied=d=>{ d.moveTo(-140,0); d.lineTo(-84,-48); d.lineTo(84,-48); d.lineTo(140,0); d.closePath(); }, colonne=boite(-18,PIV,36,-48-PIV,8);
    const fleau=d=>{ d.save(); d.translate(0,PIV); d.rotate(a); d.roundRect(-L-18,-15,2*L+36,30,14); d.restore(); };
    if(lumF>.01){ c.save(); c.globalAlpha=Math.min(1,lumF); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=30; for(const p of [pied,colonne,fleau]){ c.beginPath(); p(c); c.stroke(); } c.restore(); }
    /* le cadran : un éventail fixe, son repère du milieu */
    forme(c,'rgba(255,255,255,.92)',b,5,d=>{ d.moveTo(0,PIV); d.arc(0,PIV,R0,-PI/2-.62,-PI/2+.62); d.closePath(); });
    c.strokeStyle=niv>.01?`rgba(47,154,58,${.4+.6*niv})`:b; c.lineWidth=niv>.01?10:6; c.beginPath(); c.moveTo(0,PIV-R0*.62); c.lineTo(0,PIV-R0); c.stroke();
    forme(c,f,b,6,pied); forme(c,f,b,6,colonne); forme(c,'rgba(255,255,255,.45)',null,0,boite(-9,PIV+30,7,-90-PIV,3));
    /* les tiges qui portent les plateaux : toujours droites */
    for(const d of [-1,1]){ const [ex,ey]=bout(d); forme(c,f,b,5,boite(ex-9,ey-HR+40,18,HR-36,6)); }
    /* le fléau, l'aiguille, l'axe */
    c.save(); c.translate(0,PIV); c.rotate(a); forme(c,f,b,6,boite(-L-18,-15,2*L+36,30,14)); forme(c,'rgba(255,255,255,.5)',null,0,boite(-L,-9,2*L,6,3));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-9,-8); d.lineTo(0,-R0*.94); d.lineTo(9,-8); d.closePath(); }); for(const d of [-1,1]) forme(c,cl,b,5,ell(d*L,0,14)); c.restore();
    forme(c,cl,b,5,ell(0,PIV,20)); forme(c,b,null,0,ell(0,PIV,6));
    /* le trait vert « même hauteur », au bord des plateaux */
    if(niv>.01){ c.save(); c.globalAlpha=Math.min(1,niv); c.setLineDash([26,16]); c.lineCap='butt'; c.shadowColor='#2f9a3a'; c.shadowBlur=14; c.strokeStyle='#37b24d'; c.lineWidth=9; c.beginPath(); c.moveTo(-L-W-nivX,PIV-HR); c.lineTo(L+W+nivX,PIV-HR); c.stroke(); c.restore(); }
    /* les plateaux */
    for(const d of [-1,1]){ const [ex,ey]=bout(d), px=ex, py=ey-HR, l=lumP[d<0?0:1], obj=d<0?G:D;
      forme(c,b,null,0,ell(px,py,W,17)); forme(c,'rgba(255,255,255,.18)',null,0,ell(px,py+3,W-14,11));
      if(obj) obj(c,px,py+12);
      const bol=dd=>{ dd.moveTo(px+W,py); dd.ellipse(px,py,W,17,0,0,PI); dd.quadraticCurveTo(px-W*.92,py+44,px,py+44); dd.quadraticCurveTo(px+W*.92,py+44,px+W,py); dd.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); bol(c); c.stroke(); c.restore(); }
      const g=c.createLinearGradient(px-W,0,px+W,0); g.addColorStop(0,b); g.addColorStop(.3,f); g.addColorStop(.55,cl); g.addColorStop(1,f); forme(c,g,b,5,bol); }
    c.restore(); }
  /* la flèche qui dit « descend » (dir = 1) ou « monte » (dir = -1) */
  function flecheMP(c,x,y,dir,z,k=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(k*Math.min(1.2,z),k*Math.min(1.2,z)*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }

  /* ---------- les bras de Ti Margo, qui entrent par le haut ; la main tient (x, y) par-dessus ---------- */
  function brasMargo(c,x0,y0,x,y){ const a=Math.atan2(y-y0,x-x0); c.save(); c.lineCap='round';
    for(const [k,w] of [['#2c6b1f',58],['#8cc81e',46]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x-Math.cos(a)*30,y-Math.sin(a)*30); c.stroke(); }
    const L=Math.hypot(x-x0,y-y0); c.fillStyle='#4aa02c'; for(let k=1;k*70<L-60;k++){ c.beginPath(); c.ellipse(x0+Math.cos(a)*k*70+Math.sin(a)*(k%2?10:-10),y0+Math.sin(a)*k*70-Math.cos(a)*(k%2?10:-10),8,11,a,0,7); c.fill(); }
    forme(c,'#8cc81e','#2c6b1f',5,ell(x,y-14,34,26)); for(const u of [-22,0,22]) forme(c,'#8cc81e','#2c6b1f',5,boite(x+u-10,y-18,20,46,10)); forme(c,'#8cc81e','#2c6b1f',5,boite(x+28,y-30,18,36,9)); c.restore(); }
  /* u = 0 : la main est en haut, hors de l'écran ; u = 1 : elle tient le sac (prise = du dessous du sac à la main) */
  function tenu(c,u,x0,y0,x,y,prise,dessin){ if(u<=0) return; const X=mel(x0+.6*(x-x0),x,u), Y=mel(-320,y,u); dessin(X,Y); brasMargo(c,x0,y0,X+prise[0],Y+prise[1]); }

  /* ---------- Étienne, meunier, tout blanc de farine : pieds en (x, y) (cachés par la table) ; mg, md = ses mains (unités locales) ---------- */
  const PEAU_E='#f0c29d', PEAU_EB='#9a5b2e';
  function etienne(c,x,y,s,T,{mg=[-54,-150],md=[54,-150],coucou=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    /* la blouse blanche, poudrée de farine ; le foulard rouge ; la ceinture */
    const blouse=d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(68,-100); d.lineTo(-68,-100); d.closePath(); };
    forme(c,'#fcfcfa','#8a919a',5,blouse); c.save(); c.beginPath(); blouse(c); c.clip(); for(const [u,v,r] of [[-30,-250,16],[24,-210,20],[-18,-150,22],[36,-130,14],[4,-268,10]]) forme(c,'rgba(222,226,230,.8)',null,0,ell(u,v,r,r*.7)); c.restore();
    forme(c,'#8b5a2b','#4d2c10',3,boite(-62,-176,124,16,5)); forme(c,'#d9a441','#7a5a10',3,boite(-12,-178,24,20,4));
    forme(c,'#e03131','#7a0f0f',4,d=>{ d.moveTo(-34,-292); d.lineTo(34,-292); d.lineTo(0,-246); d.closePath(); }); forme(c,'#e03131','#7a0f0f',3,ell(0,-290,9,7));
    /* les bras : épaule → coude → main ; manches blanches cernées de gris */
    const bras=(g,[hx,hy])=>{ const sx=g*44, sy=-276, L1=98, L2=92, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      const E=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]).sort((p,q)=>g*q[0]-g*p[0])[0]; hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      c.lineCap='round'; for(const [k,w] of [['#8a919a',32],['#fcfcfa',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; forme(c,PEAU_E,PEAU_EB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.7)',null,0,ell(hx-4,hy-3,7,5)); };
    bras(-1,mg); const v=coucou>0?14*Math.sin(T*9)*coucou:0; bras(1,coucou>0?[mel(md[0],88+v,coucou),mel(md[1],-440,coucou)]:md);
    /* la tête : cheveux bruns poudrés, grosse moustache, joues et nez blancs de farine, béret blanc */
    c.save(); c.translate(0,h); forme(c,PEAU_E,PEAU_EB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU_E,PEAU_EB,3,ell(g*45,-334,8,11));
    forme(c,PEAU_E,PEAU_EB,3,ell(0,-336,42,44));
    for(const g of [-1,1]) forme(c,'#7a5230',null,0,d=>{ d.moveTo(g*44,-350); d.quadraticCurveTo(g*50,-322,g*40,-304); d.lineTo(g*36,-330); d.closePath(); });
    for(const g of [-1,1]){ forme(c,'#fff','#5c3317',2,ell(g*15,-338,8.5,9.5)); forme(c,'#3d2b1f',null,0,ell(g*15+1,-337,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-339.5,1.8)); forme(c,'rgba(255,120,120,.35)',null,0,ell(g*28,-318,8,6)); }
    c.strokeStyle='#e9ecef'; c.lineWidth=5; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*7,-354); c.lineTo(g*24,-358); c.stroke(); }   /* les sourcils blancs de farine */
    forme(c,'#d9906a',null,0,ell(0,-322,6,5)); c.strokeStyle='#8a3a2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-305,9,.3,PI-.3); c.stroke();
    forme(c,'#8a6040','#5c3a1e',2.5,d=>{ d.moveTo(0,-316); d.bezierCurveTo(-12,-322,-30,-318,-34,-306); d.quadraticCurveTo(-18,-310,0,-311); d.quadraticCurveTo(18,-310,34,-306); d.bezierCurveTo(30,-318,12,-322,0,-316); d.closePath(); });
    for(const [u,v,r] of [[-20,-327,5],[22,-330,4],[2,-325,3.5],[-14,-312,3],[16,-311,3]]) forme(c,'rgba(255,255,255,.85)',null,0,ell(u,v,r));   /* la farine sur le visage */
    forme(c,'#ffffff','#8a919a',4,d=>{ d.moveTo(-48,-364); d.bezierCurveTo(-62,-398,-30,-418,8,-414); d.bezierCurveTo(52,-410,66,-384,50,-362); d.quadraticCurveTo(0,-374,-48,-364); d.closePath(); });
    forme(c,'#ffffff','#8a919a',3,ell(10,-416,7,5)); forme(c,'rgba(222,226,230,.9)',null,0,ell(-12,-394,14,6,-.2));
    c.restore(); c.restore(); }
  const ET={x:1630,y:1140,s:1.75};

  /* ---------- le décor : le ciel, les collines, les champs ; la grande table ; le moulin (ses ailes tournent) ---------- */
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YC); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1920,YC+40);
    for(const [x,y,r] of [[700,110,46],[760,96,58],[830,112,44],[1350,150,40],[1405,136,52],[1460,152,38]]) forme(c,'rgba(255,255,255,.92)',null,0,ell(x,y,r*1.3,r*.8));
    forme(c,'#b2d98a',null,0,d=>{ d.moveTo(0,640); d.quadraticCurveTo(420,520,900,600); d.quadraticCurveTo(1400,680,1920,560); d.lineTo(1920,YC+40); d.lineTo(0,YC+40); d.closePath(); });
    forme(c,'#f0c95a',null,0,d=>{ d.moveTo(0,720); d.quadraticCurveTo(600,650,1100,700); d.quadraticCurveTo(1500,740,1920,690); d.lineTo(1920,YC+40); d.lineTo(0,YC+40); d.closePath(); });
    c.strokeStyle='rgba(176,130,40,.45)'; c.lineWidth=3; for(let x=20;x<1920;x+=46){ c.beginPath(); c.moveTo(x,760+(x%3)*12); c.lineTo(x+8,730+(x%3)*12); c.stroke(); }
    forme(c,'#9ccc65',null,0,d=>{ d.moveTo(0,800); d.quadraticCurveTo(900,770,1920,800); d.lineTo(1920,YC+40); d.lineTo(0,YC+40); d.closePath(); }); },true);
  const TABLE=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,34,6)); c.strokeStyle='rgba(107,68,32,.4)'; c.lineWidth=3; for(let x=60;x<1920;x+=260){ c.beginPath(); c.moveTo(x,YC+12); c.quadraticCurveTo(x+80,YC+6,x+160,YC+14); c.stroke(); }
    const g=c.createLinearGradient(0,YC+34,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+34,1920,1080-YC-34); c.fillStyle='#5c3317'; c.fillRect(0,YC+34,1920,8);
    c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+42); c.lineTo(x,1080); c.stroke(); } },true);
  function moulinMP(c,T,l=0){ const {x,y,R}=MO;
    const tour=d=>{ d.moveTo(x-50,y+24); d.lineTo(x+50,y+24); d.lineTo(x+86,YC); d.lineTo(x-86,YC); d.closePath(); };
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=24; c.beginPath(); tour(c); c.stroke(); c.restore(); }
    forme(c,'#f1e3c8','#7a5a3a',5,tour); c.save(); c.beginPath(); tour(c); c.clip(); c.strokeStyle='rgba(122,90,58,.35)'; c.lineWidth=3; for(let v=y+60;v<YC;v+=44){ c.beginPath(); c.moveTo(x-100,v); c.lineTo(x+100,v); c.stroke(); } c.restore();
    forme(c,'#6b4420','#3d2410',4,d=>{ d.moveTo(x-24,YC); d.lineTo(x-24,YC-70); d.arc(x,YC-70,24,PI,0); d.lineTo(x+24,YC); d.closePath(); }); forme(c,'#3d4a5c','#3d2410',4,ell(x,y+150,15,19));
    forme(c,'#9c4a2b','#4d2610',5,d=>{ d.moveTo(x-66,y+30); d.quadraticCurveTo(x,y-74,x+66,y+30); d.closePath(); });
    c.save(); c.translate(x,y); c.rotate(T*.55); for(let k=0;k<4;k++){ c.save(); c.rotate(k*PI/2); forme(c,'#6b4420','#3d2410',3,boite(-6,-R,12,R,4));
      forme(c,'rgba(255,250,240,.92)','#6b4420',4,boite(6,-R,44,R-30,3)); c.strokeStyle='#8b5a2b'; c.lineWidth=3; for(let v=-R+24;v<-34;v+=24){ c.beginPath(); c.moveTo(6,v); c.lineTo(50,v); c.stroke(); } c.beginPath(); c.moveTo(28,-R); c.lineTo(28,-30); c.stroke(); c.restore(); }
    forme(c,'#8b5a2b','#3d2410',4,ell(0,0,17)); c.restore(); }
  /* les sacs de toutes les tailles, sur la table ; l = ils brillent */
  const TAS=[[92,150,190,'farine'],[228,104,128,'paille'],[318,66,80,'ble']];
  const tas=(c,l=0)=>TAS.forEach(([x,w,h,k])=>sacMP(c,x,YT,w,h,k,{lum:l}));
  /* la farine dans l'air : des points blancs qui tombent doucement */
  function poussiere(c,T,l){ if(l<=.01) return; c.save(); c.globalAlpha=Math.min(1,l)*.9; c.fillStyle='#ffffff'; for(let i=0;i<70;i++){ const x=(i*263+40)%1900+10, y=((i*151)%820+T*38*(1+(i%3)*.3))%860+10, r=3+(i%4)*1.6; c.beginPath(); c.arc(x+8*Math.sin(T*1.3+i),y,r,0,7); c.fill(); } c.restore(); }
  /* un nuage de farine qui gonfle et s'efface ; u = 0 → 1 */
  function nuageMP(c,x,y,r,u,dx=0){ if(u<=0||u>=1) return; const a=Math.sin(PI*Math.min(1,u*1.6))*(1-u*.4), k=.5+.8*u; c.save(); c.globalAlpha=Math.min(1,a); for(const [p,q,rr] of [[0,0,1],[-.7,.2,.7],[.7,.15,.75],[-.3,-.6,.65],[.4,-.55,.6],[0,.5,.6]]) forme(c,'rgba(255,255,255,.9)','rgba(206,212,218,.8)',3,ell(x+dx*u+p*r*k,y-u*30+q*r*k,rr*r*k*.7)); c.restore(); }

  /* ---------- 00 et 06 : le moulin ---------- */
  const B0={cx:690,s:.85};
  function accroche(c,T){ MUR(c); moulinMP(c,T,lumGF(T,tMoul-.1,tEt1-.3)); poussiere(c,T,lumGF(T,tPart-.2,tAuj-.2,.5,.8));
    etienne(c,ET.x,ET.y,ET.s,T,{coucou:lumGF(T,tEt1,tEt2+.7,.4,.4)}); TABLE(c); tas(c,lumGF(T,tSacs0-.1,tMas0-.2));
    if(T>=tBle0-.1) sacMP(c,TAS[2][0],YT,TAS[2][1],TAS[2][2],'ble',{lum:lumGF(T,tBle0-.1,tFar0-.3)});
    if(T>=tFar0-.1) sacMP(c,TAS[0][0],YT,TAS[0][1],TAS[0][2],'farine',{lum:lumGF(T,tFar0-.1,tAtch-.6)});
    balanceMP(c,{...B0,lumF:lumGF(T,tMas0-.1)});
    nuageMP(c,TAS[0][0],YT-TAS[0][2]-40,60,entreE(T,tFar0,tFar0+1.6),30); nuageMP(c,1130,650,80,entreE(T,tAtch-.1,tAtch+1.5),-110); }
  function finale(c,T){ MUR(c); moulinMP(c,T); etienne(c,ET.x,ET.y,ET.s,T,{coucou:1}); TABLE(c); tas(c);
    balanceMP(c,{...B0,G:(d,x,y)=>sacMP(d,x,y,150,180,'farine'),D:(d,x,y)=>sacMP(d,x,y,150,180,'farine')}); }

  /* ---------- 01 : deux sacs de farine pareils ---------- */
  const B1={cx:860,s:1,L:330,W:150}, SF=[170,205];
  const P1=[tPose-.35,tCote1-.2,tCote1+.25];   /* les mains arrivent, les sacs sont au fond, les mains repartent */
  const vacille=(T,t0,t1,A0)=>T<t0?0:A0*Math.sin((T-t0)*2*PI/1.15)*Math.exp(-(T-t0)*.9)*(1-passe(T,t1-.7,t1-.1));
  function scene1(c,T){ MUR(c); moulinMP(c,T); etienne(c,ET.x,ET.y,ET.s,T); TABLE(c); tas(c);
    const a=T<tDroi1?vacille(T,tBou-.45,tDroi1,.085):0, cfg={...B1,a}, [gx,gy]=fondMP(cfg,-1), [dx,dy]=fondMP(cfg,1);
    const u=T<P1[2]?passe(T,P1[0],P1[1]-.45):1-passe(T,P1[2],P1[2]+.7), h=70*(1-passe(T,P1[1]-.45,P1[1])), dans=T>=P1[1]-.45;
    const ls=lumGF(T,tSacs1-.1,tMas1+1.2), lg=Math.max(ls,lumGF(T,tUn1-.1,tUn1+.9)), ld=Math.max(ls,lumGF(T,tAut1-.1)), lp=lumGF(T,tAuc-.1,tDesc1+1);
    balanceMP(c,{...cfg,G:dans?(d,x,y)=>sacMP(d,x,y-h,...SF,'farine',{lum:lg}):null,D:dans?(d,x,y)=>sacMP(d,x,y-h,...SF,'farine',{lum:ld}):null,lumP:[lp,lp],niv:lumGF(T,tDroi1-.1,tAuc-.2)});
    if(T>=P1[0]&&u>0){ tenu(c,u,gx-380,-160,gx,gy-h,[0,-SF[1]-4],(X,Y)=>{ if(!dans) sacMP(c,X,Y,...SF,'farine'); }); tenu(c,u,dx+320,-160,dx,dy-h,[0,-SF[1]-4],(X,Y)=>{ if(!dans) sacMP(c,X,Y,...SF,'farine'); }); } }

  /* ---------- 02 : l'énorme sac de paille, le petit sac de blé (tenus jusqu'à « blé », puis lâchés) ---------- */
  const SP=[320,400], SB=[120,135];
  const PA=[tUn2-.55,tPai-.15], PB=[tUnP-.45,tBle2-.1], LACHE=[tBle2+.35,tBle2+1.05];
  function scene2(c,T){ MUR(c); moulinMP(c,T); etienne(c,ET.x,ET.y,ET.s,T); TABLE(c); tas(c);
    const a=vacille(T,LACHE[0]+.2,tDroi2,.03), cfg={...B1,a}, [gx,gy]=fondMP(cfg,-1), [dx,dy]=fondMP(cfg,1);
    const uP=T<LACHE[0]?passe(T,PA[0],PA[1]-.4):1-passe(T,LACHE[0],LACHE[1]), hP=70*(1-passe(T,PA[1]-.4,PA[1])), inP=T>=PA[1]-.4;
    const uB=T<LACHE[0]?passe(T,PB[0],PB[1]-.4):1-passe(T,LACHE[0],LACHE[1]), hB=70*(1-passe(T,PB[1]-.4,PB[1])), inB=T>=PB[1]-.4;
    const l2=lumGF(T,tMai-.1,tMas2+1.2), lP=Math.max(l2,lumGF(T,tPai-.1,tPai+1),lumGF(T,tSac3-.1,tMai-.2),lumGF(T,tGros3-.1)), lB=Math.max(l2,lumGF(T,tBle2-.1,tBle2+1)), lp=lumGF(T,tMas2-.1,tMas2+1.2);
    balanceMP(c,{...cfg,G:inP?(d,x,y)=>sacMP(d,x,y-hP,...SP,'paille',{lum:lP}):null,D:inB?(d,x,y)=>sacMP(d,x,y-hB,...SB,'ble',{lum:lB}):null,lumP:[lp,lp],niv:lumGF(T,tDroi2-.1,tSac3-.3)});
    if(T>=PA[0]&&uP>0) tenu(c,uP,gx-380,-160,gx,gy-hP,[0,-SP[1]-4],(X,Y)=>{ if(!inP) sacMP(c,X,Y,...SP,'paille',{lum:lP}); });
    if(T>=PB[0]&&uB>0) tenu(c,uB,dx+320,-160,dx,dy-hB,[0,-SB[1]-4],(X,Y)=>{ if(!inB) sacMP(c,X,Y,...SB,'ble',{lum:lB}); }); }

  /* ---------- les questions : trois balances côte à côte (la carte est à droite, x > 1280) ---------- */
  const CQ=[226,640,1054], SQ=.7, LQ=170, WQ=100, AQ=.28, SQF=[165,240];
  const cfgQ=(i,a)=>({cx:CQ[i],s:SQ,L:LQ,W:WQ,a});
  /* Q1 : deux sacs de farine pareils sur chaque balance ; A bleue droite, B rouge (penche à gauche), C verte (penche à droite) */
  const Q1=[{coul:'bleu',a:0},{coul:'rouge',a:-AQ},{coul:'vert',a:AQ}];
  const PQ1=Q1.map((q,i)=>({type:'disque',x:CQ[i],y:YT-SQ*(HP+100),t:12})), O1={dirs:[-PI/2,-PI/2,-PI/2]};
  function question1(c,T,enR){ MUR(c); TABLE(c);
    Q1.forEach((q,i)=>{ const cfg=cfgQ(i,q.a); let lF=0, lP=[0,0], niv=0, lS=[0,0];
      if(!enR) lF=lumGF(T,cq1[i],cq1[i]+1.05);
      else if(i===0){ const l=lumGF(T,tDroR-.1); lP=[l,l]; niv=l; const s=lumGF(T,tSacsR-.1,tMasR+1.1); lS=[s,s]; lF=lumGF(T,tBleuR-.1,tDroR-.2); }
      else { lF=lumGF(T,i===1?tRouR-.1:tVerR-.1,tPenR+1.3); const lo=lumGF(T,tLouR-.1); lS=q.a<0?[lo,0]:[0,lo]; lP=lS; }
      balanceMP(c,{...cfg,coul:q.coul,G:(d,x,y)=>sacMP(d,x,y,...SQF,'farine',{lum:lS[0]}),D:(d,x,y)=>sacMP(d,x,y,...SQF,'farine',{lum:lS[1]}),lumF:lF,lumP:lP,niv});
      if(enR&&i>0&&T>=tLouR){ const [x,y]=fondMP(cfg,q.a<0?-1:1); flecheMP(c,x,y-SQ*SQF[1]-70,1,zoom(T,tLouR,.4),.62); } });
    K.pastilles(c,T,0,PQ1,O1); }
  /* Q2 : le même petit sac de blé à gauche ; à droite A jaune petit (descend), B violet de la même taille (monte), C orange très gros (droite) */
  const SBQ=[130,150], Q2=[{coul:'jaune',w:96,h:108,a:AQ},{coul:'violet',w:130,h:150,a:-AQ},{coul:'orange',w:220,h:320,a:0}];
  const PQ2=Q2.map((q,i)=>({type:'disque',x:CQ[i]-(i===2?10:0),y:YT-SQ*(HP+100),t:12})), O2={dirs:[-PI/2,-PI/2,-PI/2]};
  /* les plumes qui s'envolent du sac orange : départ, vitesse, rotation */
  const PLUMES=Array.from({length:13},(_,i)=>({vx:-190+((i*73)%230),vy:-150-((i*41)%110),r:(i%2?1:-1)*(.8+(i%3)*.3),s:.7+(i%3)*.15,d:(i%4)*.08}));
  function plumes(c,T,x0,y0){ const t0=tPluS-.15; if(T<t0) return; PLUMES.forEach(p=>{ const t=Math.max(0,T-t0-p.d), e=1-Math.exp(-t*1.4), x=x0+p.vx*e*1.5+18*Math.sin(t*2+p.r), y=y0+p.vy*e*1.6+22*t*t/(1+t);
    if(t>0) plumeMP(c,Math.min(1235,x),Math.max(60,y),p.s,p.r*t*.6,Math.min(1,t*4)); }); }
  function question2(c,T,enR){ MUR(c); TABLE(c); const lb=enR?0:lumGF(T,tPetQ-.1,tBleQ+1.1);
    Q2.forEach((q,i)=>{ const cfg=cfgQ(i,q.a); let lF=0, lP=[0,0], niv=0, lS=[lb,0], ouvert=0;
      if(!enR){ lS[1]=lumGF(T,cq2[i],cq2[i]+1.05); lF=lumGF(T,tBalsQ-.1,tBalsQ+1.1); }
      else if(i===2){ const l=lumGF(T,tDroS-.1); lP=[l,l]; niv=l; const s=lumGF(T,tMasS-.1,tMasS+1.1); lS=[s,Math.max(s,lumGF(T,tOrS-.1,tDroS-.2),lumGF(T,tGrosS-.1,tPluS+1.2))]; ouvert=passe(T,tPlS-.25,tPlS+.25); }
      else if(i===0){ lS=[0,lumGF(T,tJauS-.1,tVioS-.3)]; }
      else { const t=lumGF(T,tTaiS-.2); lS=[t,Math.max(t,lumGF(T,tVioS-.1,tTaiS-.4))]; }
      balanceMP(c,{...cfg,G:(d,x,y)=>sacMP(d,x,y,...SBQ,'ble',{lum:lS[0]}),D:(d,x,y)=>sacMP(d,x,y,q.w,q.h,q.coul,{lum:lS[1],ouvert}),lumF:lF,lumP:lP,niv}); });
    if(enR){ const [xa,ya]=fondMP(cfgQ(0,AQ),1), [xb,yb]=fondMP(cfgQ(1,-AQ),1), [xc,yc]=fondMP(cfgQ(2,0),1);
      if(T>=tDescS) flecheMP(c,xa,ya-SQ*Q2[0].h-62,1,zoom(T,tDescS,.4),.62); if(T>=tMonS) flecheMP(c,xb,yb-SQ*Q2[1].h-110,-1,zoom(T,tMonS,.4),.62);
      plumes(c,T,xc,yc-SQ*Q2[2].h+10); }
    K.pastilles(c,T,1,PQ2,O2); }

  /* ---------- 05 : trois tableaux ---------- */
  const PAN=[[60,120,560,720],[680,120,560,720],[1300,120,560,720]];
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#fbefd9'); g.addColorStop(1,'#f3dfbd'); c.fillStyle=g; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(214,180,130,.22)'; for(let x=30;x<1920;x+=140) c.fillRect(x,0,60,1080);
    for(const [x,y,w,h] of PAN){ forme(c,'#8b5a2b','#5c3317',6,boite(x-14,y-14,w+28,h+28,22)); forme(c,'#fff9f0','#5c3317',4,boite(x,y,w,h,14)); }
    g=c.createLinearGradient(0,940,0,1080); g.addColorStop(0,'#d9a77a'); g.addColorStop(1,'#c58a55'); c.fillStyle=g; c.fillRect(0,940,1920,140); c.fillStyle='#a0673a'; c.fillRect(0,932,1920,10); },true);
  const TM5={x:1580,sol:815,ech:150,ry:0}, MAINS5=[[1580-198,585],[1580+198,585]];
  function appris(c,T){ D05(c); const L=[lumGF(T,tBalA-.1),lumGF(T,tGrosA-.25),lumGF(T,tDroA-.1)];
    PAN.forEach(([x,y,w,h],i)=>{ if(L[i]>.02){ c.save(); c.strokeStyle='#ffd43b'; c.shadowColor='#ffb700'; c.shadowBlur=30; c.lineWidth=16*L[i]; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,18); c.stroke(); c.restore(); } });
    const yb=822, sA=.74, nv=lumGF(T,tDroA-.1);
    balanceMP(c,{cx:340,yb,s:sA,L:220,W:120,G:(d,x,y)=>sacMP(d,x,y,150,180,'farine'),D:(d,x,y)=>sacMP(d,x,y,150,180,'farine'),niv:nv,nivX:8});
    balanceMP(c,{cx:960,yb,s:sA,L:220,W:120,G:(d,x,y)=>sacMP(d,x,y,250,320,'paille',{lum:lumGF(T,tGrosA-.1)}),D:(d,x,y)=>sacMP(d,x,y,100,112,'ble',{lum:lumGF(T,tGrosA+.25)}),niv:lumGF(T,tGrosA+.4),nivX:8}); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:1290,sol:1066,ech:172,ry:-.22},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const R1F=K.fin('03b-reponse')+.8, R2F=K.fin('04b-reponse')+.8;
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) finale(c,T); else if(T>=ap) appris(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  /* ses deux mains au pixel voulu (même calcul que mainVersGF, pour les deux bras) */
  function mainsVers(P,G,D,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry);
    const res=([px,py])=>{ let mx=px>LARGEUR/2?1:-1, k=1; for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } return [mx,(Y+(HAUTEUR/2-py)/ech*k)/tl]; };
    const [a,b]=res(D), [e,g]=res(G); P.md.set(a,b,mz); P.cd.set(.45+a*.45,(b+1.62)/2,.2); P.mg.set(e,g,mz); P.cg.set(-.45+e*.45,(g+1.62)/2,.2); }
  function geste(P,T,g){ if(T>=f) return false;
    if(T>=ap){ mainsVers(P,...MAINS5,TM5); P.gesteD='pouce'; P.tetZ=-.06; return true; }
    if(T>=tAtch-1&&T<tAtch+.9){ /* Atchoum : la tête part en arrière, les yeux se plissent, puis elle plonge en avant */ g.ouvre(); const u=passe(T,tAtch-1,tAtch-.2), v=passe(T,tAtch-.2,tAtch+.05), w=passe(T,tAtch+.35,tAtch+.9);
      P.tetX=(-.3*u+.52*v)*(1-w); P.jaw=.2+.55*Math.max(u*(1-v),v*(1-w)); P.paupiere=mel(-1.02,1.4,Math.max(u,v)*(1-w)); return true; }
    return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=222; const d=u.getContext('2d'); d.lineJoin='round'; dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const carte=(cfg,k)=>d=>{ d.save(); d.translate(165,217); d.scale(k,k); balanceMP(d,{cx:0,yb:0,s:1,L:LQ,W:WQ,...cfg}); d.restore(); };
  const C1=Q1.map((q,i)=>puce(carte({a:q.a,coul:q.coul,G:(e,x,y)=>sacMP(e,x,y,...SQF,'farine'),D:(e,x,y)=>sacMP(e,x,y,...SQF,'farine')},.325),'mpQ1'+i));
  const C2=Q2.map((q,i)=>puce(carte({a:q.a,G:(e,x,y)=>sacMP(e,x,y,...SBQ,'ble'),D:(e,x,y)=>sacMP(e,x,y,q.w,q.h,q.coul)},.31),'mpQ2'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,finR:R1F,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:R2F,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : l'énorme sac de paille et le petit sac de blé, la balance droite, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(0,-10); c.scale(.56,.56); MUR(c); moulinMP(c,0); TABLE(c);
    balanceMP(c,{...B1,G:(d,x,y)=>sacMP(d,x,y,...SP,'paille'),D:(d,x,y)=>sacMP(d,x,y,...SB,'ble')}); c.restore(); demandeCT(c,900,130,70,1); }
  miniPaysageGS(outils,s1+.5,`Même masse${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q1,r1,R1F],[q2,r2,R2F]],f,plein,geste});
  return { clips,FIN,titre:'Les sacs du meunier',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,ap,f],question:questions[0],questions,jouer:joue };
};
