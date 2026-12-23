/* MOYENNE SECTION 44 « La course sur la pente » (ms_solide_roule), plein écran, 23/12/2026. Script : manim/SCRIPTS-ti-margo-maternelle-complements.md §44.
   Ce qui est tout rond roule ; ce qui a des faces plates ne roule pas. Ti Margo seul, en haut d'une petite pente d'herbe (vue de côté, un peu de biais :
   trois couloirs de course, une ligne de départ en haut, une ligne d'arrivée en damier en bas), sa caisse d'objets à côté.
   01 : la balle, lâchée au bord, roule jusqu'en bas ; le dé tombe (« Toc ») et reste.   02 : l'orange roule ; la boîte à chaussures reste.
   Question : derrière la barrière de départ, brique (couloir de gauche), BILLE (milieu), cube en bois (droite) → la bille. 12 s de silence.
   Réponse : la barrière se couche, la bille roule jusqu'en bas ; la brique et le cube restent en haut. Fin « C'est fini. À bientôt ! ». */
FILMS['solide-roule']=function(){
  const PI=Math.PI, A=22*PI/180, CA=Math.cos(A), SA=Math.sin(A), TG=Math.tan(A);
  /* la colline : C0 = la crête au bord de devant ; V = un couloir de profondeur (vers le fond, à droite et en haut) ; LS = la longueur de la pente */
  const C0=[660,800], V=[300,-90], LS=620, PROF=[.43,-.13];
  const crete=d=>[C0[0]+V[0]*d,C0[1]+V[1]*d], pied=d=>{ const [x,y]=crete(d); return [x+LS*CA,y+LS*SA]; };
  const surPente=(d,s)=>{ const [x,y]=crete(d); return [x+s*CA,y+s*SA]; };
  const DM=.35, YM=C0[1]+V[1]*DM, LEVE=SOL_MS-YM;          /* Ti Margo debout sur le plateau, en haut */
  const MAIN=[670,450], CAISSE=[965,C0[1]+V[1]*2.55];       /* le poing qui tient l'objet ; la caisse, au fond du plateau */
  const D0=.5, XL=712;                                      /* les essais : couloir de devant ; l'objet tombe juste avant la crête */
  const K=kitMS({'00-accroche':10.782,'01-essais':14.506,'02-orange':13.077,'03-question':9.279,'03b-reponse':10.887,'04-fin':3.484},
    {pente:c=>decor(c)},{'03-question':12.4});
  const {fond,dev,q,r,j}=K, [acc,ess,ora]=K.t;
  const m0=K.m('00-accroche'), tPente=m0('pente'), tCourse=m0('course'), tObj=m0('dobjets'), tBas0=m0('bas');
  const m1=K.m('01-essais'), tLache1=m1('lache',1), tBalle1=m1('balle'), tBas1=m1('bas'), tRonde1=m1('ronde'), tLache2=m1('lache',2), tDe=m1('de'), tToc=m1('toc'), tFaces1=m1('faces'), tPlates1=m1('plates');
  const m2=K.m('02-orange'), tOrange=m2('lorange'), tRonde2=m2('ronde'), tBalle2=m2('balle'), tRoule2=m2('roule'), tBoite=m2('boite'), tChauss=m2('chaussures'), tPlate=m2('plate'), tPartout=m2('partout'), tBouge=m2('bouge');
  const mq=K.m('03-question'), tVoici=mq('voici'), tObjQ=mq('objets'), tMontre=mq('montrele');
  const mr=K.m('03b-reponse'), tBille=mr('bille'), tRondeR=mr('ronde'), tBasR=mr('bas'), tBrique=mr('brique'), tCube=mr('cube'), tFacesR=mr('faces'), tRestent=mr('restent'), tHaut=mr('haut');
  const tBye=K.m('04-fin')('bientot');

  /* ---------- les instants des objets ---------- */
  const T_B={vient:K.fin('00-accroche')+.7, lache:tLache1+.12, roule:[0,4.3]};               /* la balle */
  const T_D={vient:tRonde1+.9, lache:tToc-.33, part:K.fin('01-essais')+.25, p:150};                  /* le dé (retourne dans la caisse après le clip) */
  const T_O={vient:T_D.part+1.35, lache:tBalle2+.55, roule:[0,3.9]};                            /* l'orange */
  const T_X={vient:tBoite-.45, lache:tChauss+.75, p:120};                                            /* la boîte à chaussures */
  const T_R={cales:r+1.0, roule:tRondeR+.15, fin:tRondeR+.15+3.4};                         /* la réponse */
  const VOL=1.2, RET=1.2, CHUTE=.32;   /* sortie de la caisse ; retour dans la caisse ; chute */

  /* ---------- le décor : le ciel, la haie au loin, la pelouse, la colline ---------- */
  function decor(c){
    const g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#8fd0ff'); g.addColorStop(1,'#e3f4ff'); c.fillStyle=g; c.fillRect(0,0,1920,560);
    nuageMS(c,520,150,.85); nuageMS(c,1180,110,.6); nuageMS(c,1600,190,.7);
    /* la pelouse au loin, la haie, deux arbres ronds */
    const p=c.createLinearGradient(0,520,0,1080); p.addColorStop(0,'#b2e08a'); p.addColorStop(1,'#8fcf63'); c.fillStyle=p; c.fillRect(0,520,1920,560);
    c.fillStyle='#4f9a3a'; c.strokeStyle='#2f6b22'; c.lineWidth=4; for(let x=-20;x<1960;x+=78){ c.beginPath(); c.arc(x,505,52,PI,0); c.fill(); } c.fillRect(0,500,1920,30);
    for(const [x,s] of [[1760,1],[1480,.8]]){ c.fillStyle='#7a4e2a'; c.fillRect(x-16*s,360,32*s,170); c.fillStyle='#3f8f33'; for(const [dx,dy,rr] of [[0,-40,110],[-80,20,80],[80,20,80],[0,60,90]]){ c.beginPath(); c.arc(x+dx*s,360+dy*s,rr*s,0,7); c.fill(); } }
    c.lineJoin='round';
    /* le plateau (le dessus de la colline) */
    const [xb,yb]=crete(3), F0=pied(0), F3=pied(3);
    c.fillStyle='#a9db6c'; c.beginPath(); c.moveTo(-60,C0[1]); c.lineTo(...C0); c.lineTo(xb,yb); c.lineTo(-60,yb); c.closePath(); c.fill();
    /* la pente, plus foncée, avec les bandes de tonte */
    const s=c.createLinearGradient(C0[0],C0[1]-100,F0[0],F0[1]); s.addColorStop(0,'#8ccf4f'); s.addColorStop(1,'#74b83e'); c.fillStyle=s;
    c.beginPath(); c.moveTo(...C0); c.lineTo(...F0); c.lineTo(...F3); c.lineTo(xb,yb); c.closePath(); c.fill();
    /* le talus de devant (le côté de la colline) */
    const t=c.createLinearGradient(0,C0[1],0,F0[1]); t.addColorStop(0,'#5f9e35'); t.addColorStop(1,'#4b8a2a'); c.fillStyle=t;
    c.beginPath(); c.moveTo(-60,C0[1]); c.lineTo(...C0); c.lineTo(...F0); c.lineTo(-60,F0[1]); c.closePath(); c.fill();
    c.strokeStyle='#3d7a22'; c.lineWidth=6; c.beginPath(); c.moveTo(-60,C0[1]); c.lineTo(...C0); c.lineTo(...F0); c.stroke();
    c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=5; c.beginPath(); c.moveTo(-60,C0[1]+4); c.lineTo(C0[0],C0[1]+4); c.stroke();
    /* touffes et fleurs sur le talus */
    for(const [x,y] of [[60,880],[210,960],[380,870],[470,990],[120,1010],[300,1000],[560,930],[690,990]]){ c.strokeStyle='#8fcf5a'; c.lineWidth=5; c.lineCap='round'; for(const a of [-.5,0,.5]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.sin(a)*22,y-26); c.stroke(); } }
    for(const [x,y,k] of [[150,900,'#fff'],[420,940,'#ffd43b'],[640,960,'#fff'],[260,1040,'#ffd43b']]){ c.fillStyle=k; for(let i=0;i<5;i++){ const b=i*2*PI/5; c.beginPath(); c.arc(x+Math.cos(b)*9,y+Math.sin(b)*9,7,0,7); c.fill(); } c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); }
    /* la pelouse de devant, au pied de la colline */
    c.fillStyle='#9bd46c'; c.beginPath(); c.moveTo(-60,F0[1]); c.lineTo(...F0); c.lineTo(1980,F0[1]); c.lineTo(1980,1090); c.lineTo(-60,1090); c.closePath(); c.fill();
    /* les bandes de tonte de la pente (dans le sens de la pente) */
    c.save(); c.beginPath(); c.moveTo(...C0); c.lineTo(...F0); c.lineTo(...F3); c.lineTo(xb,yb); c.closePath(); c.clip();
    for(let d=0;d<3;d+=.5){ if((d*2)%2) continue; const [a1,b1]=crete(d), [a2,b2]=crete(d+.5), [a3,b3]=pied(d+.5), [a4,b4]=pied(d); c.fillStyle='rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(a1,b1); c.lineTo(a2,b2); c.lineTo(a3,b3); c.lineTo(a4,b4); c.closePath(); c.fill(); }
    c.restore();
    /* les couloirs : deux traits blancs ; la ligne de départ sur la crête ; l'arrivée en damier au pied */
    c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=6; c.lineCap='round';
    for(const d of [1,2]){ c.beginPath(); c.moveTo(...crete(d)); c.lineTo(...pied(d)); c.stroke(); }
    c.lineWidth=9; c.beginPath(); c.moveTo(...crete(0)); c.lineTo(...crete(3)); c.stroke();
    damier(c);
    /* le bord du fond de la colline */
    c.strokeStyle='#5f9e35'; c.lineWidth=5; c.beginPath(); c.moveTo(-60,yb); c.lineTo(xb,yb); c.lineTo(...F3); c.stroke(); }
  /* la ligne d'arrivée : une bande de damier posée sur la pelouse, juste après le pied */
  function damier(c){ const W=46, n=9; for(let i=0;i<n;i++) for(let k=0;k<2;k++){ const d0=3*i/n, d1=3*(i+1)/n, [x0,y0]=pied(d0), [x1,y1]=pied(d1);
    const o=24+k*W/2, o2=o+W/2; c.fillStyle=(i+k)%2?'#212529':'#ffffff'; c.beginPath(); c.moveTo(x0+o,y0); c.lineTo(x1+o,y1); c.lineTo(x1+o2,y1); c.lineTo(x0+o2,y0); c.closePath(); c.fill(); }
    c.strokeStyle='#343a40'; c.lineWidth=3; const [a,b]=pied(0), [e,f]=pied(3); c.strokeRect(0,0,0,0); c.beginPath(); c.moveTo(a+24,b); c.lineTo(e+24,f); c.lineTo(e+24+W,f); c.lineTo(a+24+W,b); c.closePath(); c.stroke(); }

  /* ---------- les dessins des objets (suffixe 44) ---------- */
  const lerp=(a,b,u)=>a+(b-a)*u;
  /* un pavé vu de biais : (x, y) = le milieu du bord bas de devant ; w × h = la face de devant, p = la profondeur ; a = penché comme la pente ;
     S = {f, t, s, b} les couleurs (devant, dessus, côté, trait) ; df(c, w, h) = le dessin de la face de devant (repère : coin haut gauche) ; fa = les faces allumées */
  function pave44(c,x,y,w,h,p,a,S,{l=0,fa=0,z=1,sq=0}={}){ if(z<=0) return; const k=Math.min(1.12,z);
    const D=[PROF[0]*p,PROF[1]*p], ca=Math.cos(a), sa=Math.sin(a), rot=(u,v)=>[x+(u*ca-v*sa)*k,y+(u*sa+v*ca)*k*(1-sq)];
    const F=[rot(-w/2,-h),rot(w/2,-h),rot(w/2,0),rot(-w/2,0)], Dk=[D[0]*k,D[1]*k*(1-sq)], B=F.map(([u,v])=>[u+Dk[0],v+Dk[1]]);
    if(l>0){ const cx=(F[0][0]+F[2][0])/2+Dk[0]/2, cy=(F[0][1]+F[2][1])/2+Dk[1]/2; lueurMS(c,cx,cy,(w*.75+p*.3)*k,(h*.75+p*.2)*k,l); }
    c.save(); c.globalAlpha*=Math.min(1,z); c.lineJoin='round'; c.strokeStyle=S.b; c.lineWidth=5;
    const quad=(P,col)=>{ c.fillStyle=col; c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); };
    /* les côtés : d'abord ceux qu'on ne voit pas, puis le dessus et le côté droit */
    const cotes=[0,1,2,3].map(i=>{ const P=F[i], Q=F[(i+1)%4], ex=Q[0]-P[0], ey=Q[1]-P[1]; return {i,vis:ey*Dk[0]-ex*Dk[1]>0,P:[P,Q,B[(i+1)%4],B[i]]}; });
    for(const o of cotes) if(!o.vis) quad(o.P,S.s);
    for(const o of cotes) if(o.vis){ quad(o.P,o.i===0?S.t:S.s); if(S.dt&&o.i===0){ c.save(); c.beginPath(); o.P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.clip(); const [P0,P1,,P3]=[o.P[0],o.P[1],o.P[2],o.P[3]]; c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); S.dt(c); c.restore(); }
      if(S.ds&&o.i===1){ c.save(); c.beginPath(); o.P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.clip(); const [P0,P1,,P3]=o.P; c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); S.ds(c); c.restore(); } }
    quad(F,S.f); if(S.df){ c.save(); c.beginPath(); F.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.clip(); c.translate(...F[0]); c.rotate(a); c.scale(k,k*(1-sq)); S.df(c,w,h); c.restore(); }
    if(fa>0){ /* les faces plates s'allument : un liseré doré sur chaque face qu'on voit */ c.save(); c.globalAlpha=Math.min(1,fa); c.shadowColor='#ff9f1a'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=10; c.fillStyle='rgba(255,224,90,.35)';
      for(const P of [F,...cotes.filter(o=>o.vis).map(o=>o.P)]){ c.beginPath(); P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill(); c.stroke(); } c.restore(); }
    c.restore(); }
  const pts=(L,r)=>c=>{ c.fillStyle='#212529'; for(const [u,v] of L){ c.beginPath(); c.ellipse(u,v,r,r,0,0,7); c.fill(); } };
  const DE={f:'#ffffff',t:'#f1f3f5',s:'#d5dadf',b:'#343a40',df:(c,w,h)=>{ c.fillStyle='#212529'; for(const [u,v] of [[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]){ c.beginPath(); c.arc(u*w,v*h,w*.085,0,7); c.fill(); } },
    dt:pts([[.5,.5]],.12), ds:pts([[.25,.25],[.75,.75]],.1)};
  const BRIQUE={f:'#d9480f',t:'#e8590c',s:'#a63c06',b:'#6e2a06',df:(c,w,h)=>{ c.fillStyle='rgba(255,255,255,.14)'; c.fillRect(8,8,w-16,12); c.fillStyle='rgba(110,42,6,.25)'; for(const [u,v] of [[.2,.6],[.55,.4],[.8,.7],[.4,.78]]){ c.beginPath(); c.arc(u*w,v*h,5,0,7); c.fill(); } },
    dt:c=>{ c.fillStyle='#8f3205'; for(const u of [.22,.5,.78]){ c.beginPath(); c.ellipse(u,.5,.08,.22,0,0,7); c.fill(); } }};
  const BOIS={f:'#e9b872',t:'#f3cf94',s:'#c98e4a',b:'#7a4e22',df:(c,w,h)=>{ c.strokeStyle='rgba(122,78,34,.4)'; c.lineWidth=4; for(const v of [.22,.45,.68,.86]){ c.beginPath(); c.moveTo(0,v*h); c.bezierCurveTo(w*.3,v*h-8,w*.6,v*h+8,w,v*h-3); c.stroke(); } c.beginPath(); c.ellipse(w*.66,h*.34,12,7,0,0,7); c.stroke(); },
    dt:c=>{ c.strokeStyle='rgba(122,78,34,.35)'; c.lineWidth=.03; for(const v of [.3,.6]){ c.beginPath(); c.moveTo(0,v); c.lineTo(1,v); c.stroke(); } }};
  const BOITE={f:'#ff922b',t:'#ffa94d',s:'#e8590c',b:'#8a3a06',df:(c,w,h)=>{ c.fillStyle='#e8590c'; c.fillRect(0,0,w,h*.3); c.strokeStyle='#8a3a06'; c.lineWidth=4; c.beginPath(); c.moveTo(0,h*.3); c.lineTo(w,h*.3); c.stroke();
      /* une petite basket dessinée sur la boîte */ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(w*.3,h*.82); c.lineTo(w*.3,h*.52); c.quadraticCurveTo(w*.42,h*.48,w*.48,h*.62); c.quadraticCurveTo(w*.66,h*.64,w*.7,h*.82); c.closePath(); c.fill(); c.stroke(); },
    dt:c=>{ c.fillStyle='rgba(138,58,6,.25)'; c.fillRect(0,0,1,.12); }};

  /* une boule qui tourne : th = l'angle (elle roule) ; type balle, orange, bille ; (x, y) = le centre */
  function boule44(c,x,y,R,th,type,{l=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); R*=k; if(R<8) return; if(l>0) lueurMS(c,x,y,R*1.55,R*1.55,l);
    c.save(); c.globalAlpha*=Math.min(1,z); c.lineJoin='round';
    if(type==='balle'){ c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,R,0,7); c.fill();
      ['#e03131','#fcc419','#1c7ed6'].forEach((col,i)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R,i*2*PI/3,i*2*PI/3+PI/3); c.closePath(); c.fill(); });
      c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,0,R*.16,0,7); c.fill(); c.stroke(); c.restore();
      c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); }
    else if(type==='orange'){ const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R); g.addColorStop(0,'#ffc078'); g.addColorStop(.45,'#ff922b'); g.addColorStop(1,'#f06a00');
      c.fillStyle=g; c.strokeStyle='#a84300'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
      c.save(); c.translate(x,y); c.rotate(th); c.fillStyle='rgba(190,70,0,.45)'; for(let i=0;i<26;i++){ const d=R*.84*Math.sqrt((i+.5)/26), t=i*2.4; c.beginPath(); c.arc(d*Math.cos(t),d*Math.sin(t),R*.03,0,7); c.fill(); }
      /* la petite queue et sa feuille : elles tournent avec l'orange */
      c.fillStyle='#5c3a12'; c.beginPath(); c.ellipse(0,-R*.9,R*.09,R*.07,0,0,7); c.fill();
      c.fillStyle='#40a047'; c.strokeStyle='#1b5e20'; c.lineWidth=3.5; c.beginPath(); c.moveTo(0,-R*.9); c.bezierCurveTo(R*.12,-R*1.24,R*.5,-R*1.15,R*.62,-R*.86); c.bezierCurveTo(R*.4,-R*.78,R*.15,-R*.8,0,-R*.9); c.closePath(); c.fill(); c.stroke(); c.restore();
      c.fillStyle='rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(x-R*.42,y-R*.42,R*.2,R*.12,-.7,0,7); c.fill(); }
    else { /* la bille en verre : bleue, une spirale blanche qui tourne */ const g=c.createRadialGradient(x-R*.3,y-R*.35,R*.1,x,y,R); g.addColorStop(0,'#d0ebff'); g.addColorStop(.55,'#4dabf7'); g.addColorStop(1,'#1864ab');
      c.fillStyle=g; c.strokeStyle='#0b4a85'; c.lineWidth=5; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke();
      c.save(); c.beginPath(); c.arc(x,y,R-3,0,7); c.clip(); c.translate(x,y); c.rotate(th); c.lineCap='round';
      for(const [col,w,o] of [['#ffffff',R*.2,0],['#fcc419',R*.13,PI]]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(let i=0;i<=30;i++){ const u=i/30, a=o+u*PI*1.2, rr=R*(.1+.75*u); i?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.stroke(); }
      c.restore(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(x-R*.4,y-R*.45,R*.2,R*.12,-.7,0,7); c.fill(); }
    c.restore(); }
  /* l'ombre d'une boule posée */
  const ombreB=(c,x,yb,R,a=.25)=>ombreMS(c,x,yb+2,R*.85,12,a);

  /* la caisse d'objets, ouverte : (x, yBas) = le milieu du bas de devant */
  function caisse44(c,x,y,part='tout'){ c.save(); c.lineJoin='round'; const w=190, h=120, D=[PROF[0]*120,PROF[1]*120];
    if(part!=='devant'){ if(part!=='jouets'){ c.fillStyle='#5c3a1e'; c.beginPath(); c.moveTo(x-w/2,y-h); c.lineTo(x-w/2+D[0],y-h+D[1]); c.lineTo(x+w/2+D[0],y-h+D[1]); c.lineTo(x+w/2,y-h); c.closePath(); c.fill(); }
    if(part!=='interieur'){
    /* des jouets qui dépassent : une petite voiture rouge, un seau bleu (pas les objets du film) */
    c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a85'; c.lineWidth=4; c.beginPath(); c.moveTo(x-60,y-h-34); c.lineTo(x-14,y-h-34); c.lineTo(x-20,y-h+8); c.lineTo(x-54,y-h+8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.strokeStyle='#8f1111'; c.beginPath(); c.roundRect(x+6,y-h-24,70,30,8); c.fill(); c.stroke(); c.fillStyle='#212529'; for(const u of [22,60]){ c.beginPath(); c.arc(x+u,y-h+8,9,0,7); c.fill(); } } }
    if(part==='fond'||part==='interieur'||part==='jouets'){ c.restore(); return; }
    c.fillStyle='#c98e55'; c.strokeStyle='#5c3a1e'; c.lineWidth=5;
    c.beginPath(); c.moveTo(x+w/2,y-h); c.lineTo(x+w/2+D[0],y-h+D[1]); c.lineTo(x+w/2+D[0],y+D[1]); c.lineTo(x+w/2,y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#dca86c'; c.beginPath(); c.rect(x-w/2,y-h,w,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,58,30,.55)'; c.lineWidth=4; for(const v of [.36,.68]){ c.beginPath(); c.moveTo(x-w/2,y-h+v*h); c.lineTo(x+w/2,y-h+v*h); c.stroke(); }
    ombreMS(c,x+20,y+2,w*.6,14,.18); c.restore(); }

  /* une cale en bois, posée dans la pente juste en dessous d'un objet (couloir d, à la distance s de la crête) ; u = 0 posée, 1 enlevée */
  function cale44(c,d,s,u){ if(u>=1) return; const g=20*douxE(u), P=surPente(d,s+g), Q=surPente(d,s+g+50), H=[P[0]+34*SA,P[1]-34*CA];
    c.save(); c.globalAlpha=1-douxE(u); c.lineJoin='round'; c.fillStyle='#c98e4a'; c.strokeStyle='#5c3a1e'; c.lineWidth=4;
    c.beginPath(); c.moveTo(...P); c.lineTo(...Q); c.lineTo(...H); c.closePath(); c.fill(); c.stroke(); c.restore(); }

  /* ---------- le chemin d'une boule qui roule : le plateau, la crête, la pente, la pelouse du bas ---------- */
  function chemin(d,x0,R,xStop){ const [xc,yc]=crete(d), [xf,yf]=pied(d), P=[];
    for(let x=x0;x<xc;x+=6) P.push([x,yc-R]);
    for(let i=0;i<=16;i++){ const f=A*i/16; P.push([xc+R*Math.sin(f),yc-R*Math.cos(f)]); }
    const sEnd=LS-R*(1-CA)/SA; for(let s=8;s<=sEnd;s+=8) P.push([xc+s*CA+R*SA,yc+s*SA-R*CA]);
    const [lx]=P[P.length-1]; for(let x=lx+6;x<=xStop;x+=6) P.push([x,yf-R]);
    const L=[0]; for(let i=1;i<P.length;i++) L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
    return { long:L[L.length-1], at(s){ s=Math.max(0,Math.min(L[L.length-1],s)); let i=1; while(i<L.length-1&&L[i]<s) i++; const u=(s-L[i-1])/Math.max(1e-6,L[i]-L[i-1]); return [lerp(P[i-1][0],P[i][0],u),lerp(P[i-1][1],P[i][1],u)]; }, sol(x){ return x<xc?yc:x<xf?yc+(x-xc)*TG:yf; } }; }
  const RB=74, RO=70, RBI=80;
  const CH_B=chemin(D0,XL,RB,1810), CH_O=chemin(D0,XL,RO,1580);
  /* le profil de vitesse : lent sur le plateau, vite dans la pente, freine en bas */
  const prof=u=>{ u=Math.max(0,Math.min(1,u)); return u<.5?2*u*u:1-2*(1-u)*(1-u); };
  /* l'ouverture de la caisse : les objets en sortent et y retournent (derrière la planche de devant) */
  const OUV=[CAISSE[0]+20,CAISSE[1]-92];
  /* le bord haut de la caisse (planche de devant, puis le flanc droit) ; HAUT = le bas d'un objet qui passe au-dessus (30 px au-dessus des jouets) */
  const BORD=CAISSE[1]-120, BORD_D=[CAISSE[0]+95+PROF[0]*120,BORD+PROF[1]*120], HAUT=CAISSE[1]-120-34-30;
  /* on ne voit d'un objet dans la caisse que ce qui dépasse du bord */
  const sousBord=(c,f)=>{ c.save(); c.beginPath(); c.moveTo(0,0); c.lineTo(1920,0); c.lineTo(1920,BORD_D[1]); c.lineTo(...BORD_D); c.lineTo(CAISSE[0]+95,BORD); c.lineTo(0,BORD); c.closePath(); c.clip(); f(); c.restore(); };
  /* sortir de la caisse : monter tout droit au-dessus de l'ouverture, aller de côté, descendre dans la main (A = au fond, M = la main ; le bas à hauteur Y) */
  const sortie=(u,A,M,Y)=>{ const a=douxE(entreE(u,0,.42)), b=douxE(entreE(u,.38,.8)), d=douxE(entreE(u,.78,1)); return {p:[lerp(A[0],M[0],b),lerp(lerp(A[1],Y,a),M[1],d)],derr:u<.42}; };
  /* rentrer : monter, aller au-dessus de l'ouverture, descendre tout droit derrière la planche */
  const rentree=(u,L,A,Y)=>{ const a=douxE(entreE(u,0,.22)), b=douxE(entreE(u,.18,.62)), d=douxE(entreE(u,.58,1)); return {p:[lerp(L[0]-40*douxE(entreE(u,0,.2)),A[0],b),lerp(lerp(L[1],Y,a),A[1],d)],derr:u>.58}; };   /* en montant, il s'écarte un peu du flanc de la caisse */
  /* une boule tenue, lâchée, qui tombe puis roule : {x, y, th, z, derr} (derr = dans la caisse : derrière les jouets et la planche) */
  function bouleEn(T,o,CH,R){ const H=[MAIN[0],MAIN[1]+R*.8], L=[XL,crete(D0)[1]-R];
    if(T<o.vient+VOL){ const {p:[x,y],derr}=sortie(entreE(T,o.vient,o.vient+VOL),[OUV[0],BORD+R+10],H,HAUT-R); return {x,y,th:0,z:1,derr}; }
    if(T<o.lache) return {x:H[0],y:H[1],th:0,z:1};
    if(T<o.lache+CHUTE){ const u=(T-o.lache)/CHUTE; return {x:lerp(H[0],L[0],u),y:lerp(H[1],L[1],u*u),th:0,z:1}; }
    const t=T-o.lache-CHUTE, s=CH.long*prof(t/o.roule[1]), [x,y]=CH.at(s); return {x,y,th:s/R,z:1,pose:true}; }
  /* un pavé tenu, lâché (« Toc »), qui reste au bord ; puis il retourne dans la caisse : {x, y, z, sq, derr} */
  function paveEn(T,o,hh){ const H=[MAIN[0],MAIN[1]+hh+6], L=[XL,crete(D0)[1]];
    const P=o.p||120, FOND=[CAISSE[0],BORD+5+hh+PROF[1]*-P];   /* le pavé caché au fond, au milieu de la caisse (il y tient en largeur) : le haut de sa face arrière sous le bord */
    if(T<o.vient+VOL){ const {p:[x,y],derr}=sortie(entreE(T,o.vient,o.vient+VOL),FOND,H,HAUT); return {x,y,z:1,sq:0,derr}; }
    if(T<o.lache) return {x:H[0],y:H[1],z:1,sq:0};
    if(T<o.lache+CHUTE){ const u=(T-o.lache)/CHUTE; return {x:lerp(H[0],L[0],u),y:lerp(H[1],L[1],u*u),z:1,sq:0}; }
    if(o.part&&T>=o.part){ const {p:[x,y],derr}=rentree(entreE(T,o.part,o.part+RET),L,FOND,HAUT); return {x,y,z:1,sq:0,derr}; }
    const b=T-o.lache-CHUTE; return {x:L[0],y:L[1],z:1,sq:b<.22?.12*Math.sin(PI*b/.22):0}; }

  /* les places de la question : juste après la crête, chacune retenue par une cale */
  const SQ=130, PQ=[surPente(.5,SQ),surPente(1.5,SQ),surPente(2.5,SQ)];
  const CH_Q=(()=>{ const R=RBI, [xs,ys]=PQ[1]; const c0=chemin(1.5,crete(1.5)[0]-1,R,1815); let s0=0; for(let s=0;s<c0.long;s+=2){ if(c0.at(s)[0]>=xs+R*SA){ s0=s; break; } } return {s0,c:c0}; })();

  function dessiner(T){ K.debut('pente');
    if(T<q){ const devant=[], dans=[];
      /* la balle */
      if(T>=T_B.vient){ const o=bouleEn(T,T_B,CH_B,RB), lb=Math.max(luMS(T,tRonde1-.6,tRonde1+1.2),T>=ora?luMS(T,tBalle2-.35,tBalle2+1.1):0)*.85;
        (o.derr?dans:devant).push(()=>{ if(o.pose) ombreB(fond,o.x,CH_B.sol(o.x),RB); boule44(fond,o.x,o.y,RB,o.th,'balle',{l:lb,z:o.z}); }); }
      /* le dé (il retourne dans la caisse après le clip) */
      if(T>=T_D.vient&&T<T_D.part+RET){ const o=paveEn(T,T_D,150), fa=luMS(T,tFaces1-.3,tPlates1+1.2);
        (o.derr?dans:devant).push(()=>pave44(fond,o.x,o.y,150,150,150,0,DE,{z:o.z,sq:o.sq,fa})); }
      /* l'orange */
      if(T>=T_O.vient){ const o=bouleEn(T,T_O,CH_O,RO), lo=Math.max(luMS(T,tOrange-.3,tOrange+1.0),luMS(T,tRonde2-.3,tRonde2+1.1))*.85;
        (o.derr?dans:devant).push(()=>{ if(o.pose) ombreB(fond,o.x,CH_O.sol(o.x),RO); boule44(fond,o.x,o.y,RO,o.th,'orange',{l:lo,z:o.z}); }); }
      /* la boîte à chaussures */
      if(T>=T_X.vient){ const o=paveEn(T,T_X,105), fa=luMS(T,tPlate-.3,tPartout+1.0);
        (o.derr?dans:devant).push(()=>pave44(fond,o.x,o.y,184,105,120,0,BOITE,{z:o.z,sq:o.sq,fa})); }
      caisse44(fond,...CAISSE,'interieur'); sousBord(fond,()=>dans.forEach(f=>f())); caisse44(fond,...CAISSE,'jouets'); caisse44(fond,...CAISSE,'devant'); devant.forEach(f=>f());
      if(T<acc+6) ceintureMS(fond,900,290,.85);
      K.nuit(T); return; }
    /* la question et la réponse : trois couloirs, un objet en haut de chacun */
    const R=T>=r, ap=i=>douxE(entreE(T,tVoici-.3+i*.2,tVoici+.2+i*.2)), pa=R?(1-douxE(entreE(T,r,r+.5)))*luMS(T,tMontre-.3):luMS(T,tMontre-.3);
    caisse44(fond,...CAISSE);
    const lCube=R?Math.max(luMS(T,tCube-.3,tFacesR+1.2),luMS(T,tRestent-.3,tHaut+1.0)):0, lBri=R?Math.max(luMS(T,tBrique-.3,tFacesR+1.2),luMS(T,tRestent-.3,tHaut+1.0)):0;
    const faR=R?luMS(T,tFacesR-.3,tHaut+.8):0;
    /* le couloir du fond : le cube en bois */
    pave44(fond,...PQ[2],160,160,160,A,BOIS,{z:ap(2),l:Math.max(pa*.5,lCube*.8),fa:faR});
    /* le couloir du milieu : la bille */
    { const u=R?entreE(T,T_R.roule,T_R.fin):0, s=CH_Q.s0+(CH_Q.c.long-CH_Q.s0)*prof(u), [x,y]=CH_Q.c.at(s), lb=R?luMS(T,tBille-.35)*.9:0;
      if(ap(1)>.99) ombreB(fond,x,CH_Q.c.sol(x),RBI,.2);
      boule44(fond,x,y,RBI,s/RBI,'bille',{z:ap(1),l:Math.max(pa*.5,lb)}); }
    /* le couloir de devant : la brique */
    pave44(fond,...PQ[0],220,100,100,A,BRIQUE,{z:ap(0),l:Math.max(pa*.5,lBri*.8),fa:faR});
    { const u=R?entreE(T,T_R.cales,T_R.cales+.7):0; if(ap(2)>.99) cale44(fond,2.5,SQ+80,u); if(ap(1)>.99) cale44(fond,1.5,SQ+64,u); if(ap(0)>.99) cale44(fond,.5,SQ+110,u); }
    K.nuit(T); }

  miniMS(q+9.5,'Qu\'est-ce qui <span style="color:#e8590c">roule</span> ?',{x:700,w:1000,y:14,fs:92,bas:16,px:700,pw:1060});
  const f=K.film({ cuts:[q,j],
    jouer(P,T,cam){ const g=gestesMS(P,T);
      /* gestes LOCAUX (aucun geste commun) : la main reste à plus de 40 px de la tête (coucou, montrer, pouce, regarder, main ouverte) */
      g.montre=()=>{ P.gesteD='index'; P.md.set(1.36,2.6+Math.sin(T*3)*.04,.42); P.cd.set(1.02,1.88,.1); P.tetX=-.1; P.regX=-.2; P.regY=.25; };
      g.fier=()=>{ P.gesteD='pouce'; P.md.set(1.38,2.28+Math.sin(T*4)*.05,.45); P.cd.set(1.0,1.7,.14); P.tetZ=-.1; P.tetY=Math.sin(T*2)*.1; };
      g.salut=(t,d=1.4)=>{ const e=douxE(Math.min(1,Math.max(0,t*4)))*douxE(Math.min(1,Math.max(0,(d-t)*4))); P.md.set(1.38,2.12+.58*e,.3); P.cd.set(1.04,1.84,.06); P.gesteD='ouverte'; P.tourneD=Math.sin(T*11)*.42*e; };
      g.regarde=()=>{ P.gesteD='ouverte'; P.md.set(1.3,2.0,.4); P.cd.set(.98,1.6,.14); P.tetY=.34; P.regY=.32; };
      g.ouvre=()=>{ P.gesteD='ouverte'; P.md.set(1.22,2.06+Math.sin(T*3)*.05,.45); P.cd.set(.92,1.62,.18); P.tetY=.08+Math.sin(T*1.7)*.07; }; camMS(cam); mainD.g.scale.setScalar(1); scene.taille=.88; scene.x=X_MS(225); scene.y=H_MS(LEVE); scene.ySol=scene.y; scene.ry=.18; dessiner(T);
      const tient=(o,fin)=>T>=o.vient+.2&&T<fin, prise=o=>T<o.vient+VOL-.15?'ouverte':'poing';
      if(T<acc+1.4) g.salut(T-acc,1.5);
      else if(T<ess-1.4) T<tPente-.3?g.ouvre():T<tCourse-.3?g.montre():T<tObj+.8?g.fier():g.regarde();
      else if(T<q){
        if(tient(T_B,T_B.lache)) g.vers(...MAIN,prise(T_B));
        else if(T>=T_B.lache&&T<T_B.lache+.5) g.vers(...MAIN,'ouverte');
        else if(tient(T_D,T_D.lache)) g.vers(...MAIN,prise(T_D));
        else if(T>=T_D.lache&&T<T_D.lache+.5) g.vers(...MAIN,'ouverte');
        else if(tient(T_O,T_O.lache)) g.vers(...MAIN,prise(T_O));
        else if(T>=T_O.lache&&T<T_O.lache+.5) g.vers(...MAIN,'ouverte');
        else if(tient(T_X,T_X.lache)) g.vers(...MAIN,prise(T_X));
        else if(T>=T_X.lache&&T<T_X.lache+.5) g.vers(...MAIN,'ouverte');
        else if(T>=tFaces1-.3&&T<tPlates1+1) g.montre();
        else if(T>=tPlate-.3&&T<tBouge+.8) g.montre();
        else g.regarde(); }
      else if(T<r) T<K.finQ?g.montre():g.ouvre();
      else if(T<j) T<tBille-.3?g.regarde():T<tBrique-.3?g.fier():T<tHaut+.6?g.montre():g.fier();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.regarde(); } });
  f.question.rebours=12; return f;
};
