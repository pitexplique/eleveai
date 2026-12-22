/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 45 : « La balance du hérisson » (notion « Les grandeurs », micro gs_masse_balance), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md § 45. Voix : manim/voix/margo-gs-masse-balance-short.json.
   Tout le film en PLEIN ÉCRAN, dans un sous-bois. Une bûche couchée, vue par le bout ; une planche posée dessus, en équilibre : c'est la balance.
   Accroche : la planche est vide et DROITE ; Ti Margo tient une grosse boule de mousse ; le hérisson renifle, à côté d'un tapis de mousse.
   Question : la grosse boule de mousse à gauche (en haut), le petit caillou à droite (en bas : le bout de la planche touche le sol).
   Les objets sont posés SUR la planche et tournent avec elle ; la mousse a le dessous plat (elle ne roule pas).
   A le caillou, B la mousse, C les deux côte à côte → A. À la fin, le hérisson va se rouler en boule dans le tapis de mousse.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['masse-balance']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.525,'01-question':20.3,'01b-reponse':16.78,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPla=m0('planche'), tBuc=m0('bûche'), tBal=m0('balance'), tHer=m0('hérisson'), tJou=m0('jouer');
  const mq=m('01-question'), tMou=mq('mousse'), tCai=mq('caillou'), tLou=mq('lourd'), noms=['caillou','mousse','pareils'].map(w=>mq(w,w==='caillou'?2:w==='mousse'?2:1));
  const mr=m('01b-reponse'), tDes=mr('descend'), tCaiR=mr('caillou'), tLouR=mr('lourd'), tMouR=mr('mousse'), tGro=mr('grosse'), tLeg=mr('légère'), tSil=mr("s'ils"), tDro=mr('droite'), tOh=mr('Oh'), tHerR=mr('hérisson'), tLit=mr('lit'), tDou=mr('doux');
  const tCam=tOh-.35, finTitre=tPla-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin (suffixe HE) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,rr=8)=>c=>c.roundRect(x,y,w,h,rr);
  function lueurHE(c,x,y,rx,ry,l){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(255,240,140,${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(255,205,50,${.55*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }

  /* ---------- les objets : (0, 0) = le milieu du dessous ---------- */
  /* la grosse boule de mousse, le dessous plat */
  const BOSSES=Array.from({length:15},(_,i)=>{ const a=PI+i*PI/14; return [Math.cos(a)*118,-100+Math.sin(a)*96,34+(i%3)*6]; });
  function mousse(c,x,y,s,{lum=0,a=0}={}){ c.save(); c.translate(x,y); c.rotate(a); lueurHE(c,0,-100*s,190*s,165*s,lum); c.scale(s*(1+.05*lum),s*(1+.05*lum)); c.lineJoin='round';
    const corps=d=>{ d.moveTo(-132,0); d.lineTo(132,0); d.bezierCurveTo(150,-40,150,-120,118,-160); d.bezierCurveTo(80,-214,-80,-214,-118,-160); d.bezierCurveTo(-150,-120,-150,-40,-132,0); d.closePath(); };
    forme(c,'#4f8f2a','#2b5a12',6,corps); for(const [u,v,rr] of BOSSES) forme(c,'#5fa833','#2b5a12',5,ell(u,v,rr,rr*.92)); forme(c,'#5fa833',null,0,corps);
    c.save(); c.beginPath(); corps(c); c.clip(); for(let i=0;i<26;i++){ const u=-110+(i*53)%220, v=-18-(i*37)%170; forme(c,i%3?'#7cc44a':'#9bd96a',null,0,ell(u,v,16+i%4*4,12+i%3*3)); } forme(c,'rgba(40,80,20,.35)',null,0,boite(-140,-26,280,26,0)); c.restore();
    c.strokeStyle='#3f7a1c'; c.lineWidth=3.5; c.lineCap='round'; for(let i=0;i<16;i++){ const u=-100+(i*47)%200, v=-30-(i*61)%150; c.beginPath(); c.moveTo(u,v); c.lineTo(u+(i%2?6:-6),v-12); c.stroke(); }
    for(const [u,v] of [[-60,-150],[44,-170],[90,-90]]){ for(let k=0;k<5;k++) forme(c,'#fff',null,0,ell(u+7*Math.cos(k*1.26),v+7*Math.sin(k*1.26),5)); forme(c,'#ffd43b',null,0,ell(u,v,4)); }
    c.restore(); }
  /* le petit caillou */
  function caillou(c,x,y,s,{lum=0,a=0}={}){ c.save(); c.translate(x,y); c.rotate(a); lueurHE(c,0,-38*s,110*s,80*s,lum); c.scale(s*(1+.05*lum),s*(1+.05*lum)); c.lineJoin='round';
    const corps=d=>{ d.moveTo(-66,0); d.bezierCurveTo(-80,-30,-56,-76,-6,-76); d.bezierCurveTo(46,-78,74,-46,68,-14); d.quadraticCurveTo(66,0,50,0); d.closePath(); };
    forme(c,'#8d969e','#3f464e',6,corps); c.save(); c.beginPath(); corps(c); c.clip(); forme(c,'#a9b2ba',null,0,ell(-14,-50,46,22,-.15)); for(const [u,v,rr] of [[-34,-24,7],[20,-18,5],[40,-44,6],[-8,-58,4]]) forme(c,'#6c757d',null,0,ell(u,v,rr)); forme(c,'rgba(0,0,0,.18)',null,0,boite(-80,-14,160,14,0)); c.restore();
    forme(c,'rgba(255,255,255,.6)',null,0,ell(-30,-56,13,6,-.4)); c.restore(); }
  /* le hérisson, vu de côté, le nez vers la droite (sens = -1 : vers la gauche) ; boule = 0 → 1 (il se roule en boule, les yeux fermés) */
  function herisson(c,x,y,s,T,{sens=1,boule=0,lum=0,renifle=0,pas=0}={}){ c.save(); c.translate(x,y); c.scale(s*sens,s); c.lineJoin='round'; lueurHE(c,10,-60,180,110,lum);
    const b=Math.min(1,Math.max(0,boule)), h=renifle*2.5*Math.sin(T*17);
    /* le manteau de piquants : des pointes autour d'une ellipse, de l'arrière jusqu'au-dessus de la tête */
    const manteau=(cx,cy,rx,ry,a0,a1,n,L)=>{ c.beginPath(); for(let i=0;i<=n;i++){ const u=a0+(a1-a0)*i/n, um=a0+(a1-a0)*(i+.5)/n, bx=cx+rx*Math.cos(u), by=cy+ry*Math.sin(u); i?c.lineTo(bx,by):c.moveTo(bx,by); if(i<n){ const tx=cx+(rx+L)*Math.cos(um), ty=cy+(ry+L)*Math.sin(um); c.lineTo(tx,ty); } } };
    if(b<1){ c.save(); c.globalAlpha*=1-b;
      for(const [u,k] of [[-58,0],[-22,1],[34,0],[66,1]]){ const v=pas*7*Math.sin(T*12+k*PI); forme(c,'#6b4423','#3b2310',3,ell(u+v,-6,14,8)); }
      forme(c,'#d9b48a','#5c3a1e',4,ell(4,-46,98,42));
      manteau(-6,-52,90,50,PI*.92,PI*1.86,17,40); c.lineTo(58,-30); c.quadraticCurveTo(0,-16,-92,-38); c.closePath(); c.fillStyle='#6b4423'; c.fill(); c.strokeStyle='#3b2310'; c.lineWidth=4; c.stroke();
      manteau(-8,-50,66,32,PI*1.0,PI*1.8,12,26); c.strokeStyle='#a0703f'; c.lineWidth=4; c.stroke();
      /* la tête : un museau pointu, le nez noir qui renifle */ forme(c,'#e8c9a0','#7a5230',4,d=>{ d.moveTo(42,-100); d.bezierCurveTo(82,-96,118,-66,140+h,-46); d.quadraticCurveTo(120,-26,72,-22); d.quadraticCurveTo(38,-24,30,-50); d.quadraticCurveTo(28,-86,42,-100); d.closePath(); });
      forme(c,'#e8c9a0','#7a5230',3.5,ell(52,-96,12,11)); forme(c,'#d9a3a3',null,0,ell(52,-96,6,5.5)); forme(c,'#1b120b',null,0,ell(142+h,-46,10,9)); forme(c,'#fff',null,0,ell(139+h,-50,3));
      forme(c,'#1b120b',null,0,ell(88,-66,7,8)); forme(c,'#fff',null,0,ell(90,-69,2.4)); forme(c,'rgba(255,130,130,.35)',null,0,ell(98,-42,9,6)); c.strokeStyle='#7a5230'; c.lineWidth=3; c.beginPath(); c.moveTo(118,-34); c.quadraticCurveTo(110,-28,100,-30); c.stroke();
      if(renifle>0){ c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=3.5; c.lineCap='round'; for(const k of [0,1]){ const u=((T*1.6+k*.5)%1); c.globalAlpha=(1-b)*renifle*(1-u); c.beginPath(); c.arc(160+u*30,-50,7+u*10,-.9,.9); c.stroke(); } }
      c.restore(); }
    if(b>0){ c.save(); c.globalAlpha*=b; const R=mel(40,62,b);
      manteau(0,-R-4,R,R,0,2*PI,22,30); c.closePath(); c.fillStyle='#6b4423'; c.fill(); c.strokeStyle='#3b2310'; c.lineWidth=4; c.stroke(); manteau(0,-R-4,R*.7,R*.7,0,2*PI,16,18); c.strokeStyle='#a0703f'; c.lineWidth=3.5; c.stroke();
      /* le petit visage rentré, endormi */ forme(c,'#e8c9a0','#7a5230',3.5,ell(R*.42,-R*.62,R*.42,R*.32,-.3)); c.strokeStyle='#1b120b'; c.lineWidth=3.5; c.beginPath(); c.arc(R*.36,-R*.7,7,.2,PI-.2); c.stroke(); forme(c,'#1b120b',null,0,ell(R*.78,-R*.5,6,5)); c.restore(); }
    c.restore(); }

  /* ---------- la bûche, la planche ---------- */
  const SOL=790, LX=540, LR=80, LY=SOL-LR, PV=[LX,SOL-2*LR], DEMI=430, EP=30, AMAX=Math.asin((SOL-PV[1])/DEMI);
  const UM=-306, UC=352;   /* où sont posés la mousse et le caillou, le long de la planche */
  const surPlanche=(a,u)=>[PV[0]+u*Math.cos(a)+EP*Math.sin(a),PV[1]+u*Math.sin(a)-EP*Math.cos(a)];
  function buche(c,l=0){ if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); c.arc(LX,LY,LR+8,0,7); c.stroke(); c.restore(); }
    c.fillStyle='rgba(40,30,10,.3)'; c.beginPath(); c.ellipse(LX,SOL+4,LR*1.3,14,0,0,7); c.fill();
    forme(c,'#6b4423','#3b2310',6,ell(LX,LY,LR)); forme(c,'#e3b77a','#8a5a32',4,ell(LX,LY,LR-16)); c.strokeStyle='rgba(150,100,50,.6)'; c.lineWidth=3.5; for(const rr of [46,30,15]){ c.beginPath(); c.arc(LX+3,LY+2,rr,0,7); c.stroke(); }
    c.strokeStyle='#3b2310'; c.lineWidth=3; for(let k=0;k<12;k++){ const a=k*PI/6+.2; c.beginPath(); c.moveTo(LX+Math.cos(a)*(LR-14),LY+Math.sin(a)*(LR-14)); c.lineTo(LX+Math.cos(a)*(LR-2),LY+Math.sin(a)*(LR-2)); c.stroke(); } }
  function planche(c,a,{l=0,G=null,D=null}={}){ c.save(); c.translate(...PV); c.rotate(a); c.lineJoin='round';
    if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=22; c.beginPath(); c.rect(-DEMI,-EP,2*DEMI,EP); c.stroke(); c.restore(); }
    forme(c,'#c8924f','#6b4420',6,boite(-DEMI,-EP,2*DEMI,EP,5)); c.strokeStyle='rgba(107,68,32,.45)'; c.lineWidth=3; for(const [u,v,w] of [[-380,-20,200],[-120,-11,260],[170,-20,190],[-260,-8,90],[60,-8,110]]){ c.beginPath(); c.moveTo(u,v); c.quadraticCurveTo(u+w/2,v-4,u+w,v); c.stroke(); }
    forme(c,'rgba(255,255,255,.25)',null,0,boite(-DEMI+8,-EP+5,2*DEMI-16,5,2)); c.restore();
    if(G) G(c,...surPlanche(a,UM),a); if(D) D(c,...surPlanche(a,UC),a); }
  function flecheHE(c,x,y,dir,z){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.2,z),Math.min(1.2,z)*dir); forme(c,'#ff922b','#a84300',6,d=>{ d.moveTo(-20,-74); d.lineTo(20,-74); d.lineTo(20,6); d.lineTo(46,6); d.lineTo(0,70); d.lineTo(-46,6); d.lineTo(-20,6); d.closePath(); }); c.restore(); }

  /* ---------- le sous-bois ---------- */
  const TAPIS=[142,968];   /* le tapis de mousse, par terre */
  const BOIS=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,SOL); g.addColorStop(0,'#cfeedd'); g.addColorStop(1,'#a8d8b4'); c.fillStyle=g; c.fillRect(0,0,1080,SOL+20);
    /* des rayons de soleil entre les arbres */ c.fillStyle='rgba(255,250,210,.35)'; for(const [x,w] of [[300,70],[560,40],[760,90]]){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+w,0); c.lineTo(x+w+260,SOL); c.lineTo(x+120,SOL); c.closePath(); c.fill(); }
    /* les arbres au fond, puis plus près */ for(const [x,w,k] of [[120,46,'#7c9a7e'],[420,36,'#86a487'],[690,50,'#7c9a7e'],[980,40,'#86a487']]){ c.fillStyle=k; c.fillRect(x-w/2,0,w,SOL-150); }
    for(const [x,y,rx,ry,k] of [[100,40,220,120,'#6fae6e'],[480,10,260,120,'#78b878'],[900,50,240,130,'#6fae6e']]) forme(c,k,null,0,ell(x,y,rx,ry));
    for(const [x,w] of [[36,78],[1040,90]]){ forme(c,'#6b4a2b','#3b2814',5,boite(x-w/2,-20,w,SOL+10,8)); c.strokeStyle='rgba(40,25,10,.45)'; c.lineWidth=4; for(let k=0;k<8;k++){ c.beginPath(); c.moveTo(x-w/4+(k%3)*10,60+k*95); c.quadraticCurveTo(x,90+k*95,x+w/4-(k%2)*8,70+k*95); c.stroke(); } }
    /* le sol de la forêt */ g=c.createLinearGradient(0,SOL-200,0,1920); g.addColorStop(0,'#8fb05a'); g.addColorStop(.2,'#7a9a48'); g.addColorStop(1,'#56703a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,SOL-150); c.quadraticCurveTo(300,SOL-190,600,SOL-160); c.quadraticCurveTo(860,SOL-130,1080,SOL-170); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    for(let k=0;k<70;k++){ const x=(k*157+30)%1080, y=SOL-120+(k*89)%1080; if(Math.hypot((x-LX)/150,(y-SOL)/40)<1) continue; forme(c,['#c07a32','#d9a03a','#a05a28'][k%3],null,0,ell(x,y,12,6,(k%5)*.6)); }
    /* des fougères sur les côtés, des champignons */ for(const [x,y,s,g0] of [[1040,960,1,-1],[50,1160,1.1,1],[1030,1300,1.2,-1]]) for(let k=0;k<5;k++){ c.save(); c.translate(x,y); c.rotate(g0*(-.9+k*.32)); c.scale(s,s); c.strokeStyle='#2f7a2a'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-190); c.stroke(); c.fillStyle='#4caf50'; for(let j=1;j<9;j++) for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*14,-j*21,16-j,6,g*.5,0,7); c.fill(); } c.restore(); }
    for(const [x,y] of [[930,1000],[980,1020]]){ forme(c,'#fff8e6','#9a8a6a',3,boite(x-9,y-34,18,34,6)); forme(c,'#e03131','#8f1111',4,d=>{ d.ellipse(x,y-32,32,22,0,PI,0); d.closePath(); }); for(const [u,v] of [[-12,-42],[8,-46],[16,-36]]) forme(c,'#fff',null,0,ell(x+u,y+v,4.5)); } },true);
  function tapis(c){ const [x,y]=TAPIS; c.fillStyle='rgba(30,50,10,.3)'; c.beginPath(); c.ellipse(x,y+8,128,18,0,0,7); c.fill(); forme(c,'#5fa833','#2b5a12',5,d=>{ d.moveTo(x-120,y+6); for(let i=0;i<=7;i++){ const u=x-120+i*30; d.quadraticCurveTo(u+15,y-46-(i%2)*14,u+30,y-10); } d.lineTo(x+120,y+6); d.closePath(); });
    for(let i=0;i<9;i++) forme(c,i%2?'#7cc44a':'#9bd96a',null,0,ell(x-96+i*24,y-16-(i%3)*8,12,8)); }

  /* ---------- le film ---------- */
  const GRAND={x:470,sol:1740,ech:215,ry:.04}, PETIT={x:206,sol:1690,ech:150,ry:.14};
  const HE=[362,966], MAIN0=[222,1300];   /* le hérisson ; la main de Ti Margo qui tient la mousse (accroche) */
  /* le hérisson va au tapis, puis se roule en boule */
  const VA=[tHerR-.2,tLit-.2], ROULE=[tLit-.15,tDou+.2];
  function heri(c,T){ const u=passe(T,VA[0],VA[1]), x=mel(HE[0],TAPIS[0]-6,u), k=Math.min(1,Math.max(0,(TAPIS[0]+175-x)/70)), y=mel(HE[1],TAPIS[1]-30,k*k*(3-2*k)), en=T>=VA[0]&&T<VA[1];
    herisson(c,x,y,.8,T,{sens:T>=VA[0]?-1:1,boule:passe(T,ROULE[0],ROULE[1]),renifle:T<q?Math.max(lumGF(T,tHer-.4,tJou+1.2),.3):T<VA[0]?.3:0,lum:T<q?lumGF(T,tHer-.1,tJou+.4):0,pas:en?1:0}); }
  const F=[{type:'disque',x:0,y:0,t:130},{type:'disque',x:0,y:0,t:250},{type:'disque',x:LX,y:LY,t:LR*2}], O={dirs:[-PI/2,-PI/2,PI/2],r:42,ep:4};
  function dessiner(T){ const c=K.fond; BOIS(c); tapis(c);
    if(T<q){ /* l'accroche : la planche vide, bien droite ; la mousse est dans la main de Ti Margo */ buche(c,Math.max(lumGF(T,tBuc-.1,tBal-.2),lumGF(T,tBal-.1,tHer-.3)));
      planche(c,0,{l:Math.max(lumGF(T,tPla-.1,tBuc-.15),lumGF(T,tBal-.1,tHer-.3))}); heri(c,T); mousse(c,MAIN0[0],MAIN0[1]+26,.78); return; }
    const a=AMAX, enR=T>=r, ld=enR?lumGF(T,tDes-.1,tLouR+1.1):0, lc=enR?Math.max(ld,lumGF(T,tCaiR-.1,tLouR+1.1)):lumGF(T,noms[0],noms[0]+1.05)||lumGF(T,tCai-.1,tCai+1.1);
    const lm=enR?lumGF(T,tMouR-.1,tLeg+1.2):Math.max(lumGF(T,noms[1],noms[1]+1.05),lumGF(T,tMou-.1,tMou+1.1));
    const l2=!enR?lumGF(T,noms[2],noms[2]+1.05):0;
    buche(c,l2); planche(c,a,{l:l2,G:(d,x,y,aa)=>mousse(d,x,y,1,{a:aa,lum:Math.max(lm,l2)}),D:(d,x,y,aa)=>caillou(d,x,y,1.1,{a:aa,lum:Math.max(lc,l2)})});
    if(enR){ const [cx,cy]=surPlanche(a,UC), [mx,my]=surPlanche(a,UM); if(T>=tDes) flecheHE(c,cx-150,cy-200,1,zoom(T,tDes,.4)*(1-passe(T,tLouR+1,tLouR+1.3))); if(T>=tLeg) flecheHE(c,mx+190,my-110,-1,zoom(T,tLeg,.4)*(1-passe(T,tSil-.4,tSil-.1)));
      /* « s'ils étaient pareils, la planche resterait droite » : un trait droit, en pointillé */ const ln=lumGF(T,tDro-.2,tOh-.2,.4); if(ln>.01){ c.save(); c.globalAlpha=ln; c.setLineDash([24,16]); c.strokeStyle='#2f9a3a'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(PV[0]-DEMI,PV[1]-EP/2); c.lineTo(PV[0]+DEMI,PV[1]-EP/2); c.stroke(); c.restore(); } }
    heri(c,T);
    if(T<tCam){ const [cx,cy]=surPlanche(a,UC), [mx,my]=surPlanche(a,UM); F[0].x=cx; F[0].y=cy-40; F[1].x=mx; F[1].y=my-112; K.pastilles(c,T,0,F,O); } }

  /* la carte : les mêmes dessins */
  const css=document.createElement('style'); const puce=(dessin,id)=>{ const u=document.createElement('canvas'); u.width=330; u.height=186; const d=u.getContext('2d'); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=[puce(d=>caillou(d,165,150,1.5),'heA'),puce(d=>mousse(d,165,180,.78),'heB'),puce(d=>{ mousse(d,100,176,.6); caillou(d,248,160,1.02); },'heC')]; document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:tCam,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : la planche sur la bûche, la mousse et le caillou à côté, le hérisson */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.92; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(500-540*s,-470*s); c.scale(s,s); BOIS(c); tapis(c); buche(c); planche(c,0); mousse(c,190,965,.62); caillou(c,860,945,1); herisson(c,430,1000,.8,0); c.restore(); }
  miniShortGS(outils,q-.3,`Le plus lourd${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=tCam||T<q?GRAND:PETIT;
  /* sa main GAUCHE (à gauche de l'écran) au pixel (px, py) : le calcul de mainVersGF, pour l'autre bras */
  function mainGaucheHE(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
    geste:(P,T,g)=>{ if(T<q){ mainGaucheHE(P,...MAIN0,GRAND); if(T>=acc+1.4){ g.ouvre(); P.regX=-.25; P.regY=.3; return true; } return false; } if(T>=tCam&&T<f){ g.fier(); return true; } return false; }});
  return { clips,FIN,titre:'La balance du hérisson',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
