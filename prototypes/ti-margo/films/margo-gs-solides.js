/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 37 : « La boule du bousier » (micro gs_solide_decrire, avec de vrais objets), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-solides-short.json.
   Tout le film en PLEIN ÉCRAN : un chemin de terre au soleil. Le bousier pousse sa boule avec ses pattes arrière, la tête en bas : il recule.
   Question : quel objet roule dans tous les sens, comme la boule ? A la boîte à chaussures, B la boîte de conserve, C la balle → C.
   Réponse : la balle roule par ici, par là ; la conserve se couche et roule tout droit ; la boîte à chaussures ne bouge pas.
   Tout ce qui roule tourne vraiment (rotation = distance ÷ rayon) : les pailles de la boule, les taches de la balle, les tomates de la conserve.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['solides']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':14.745,'01-question':19.945,'01b-reponse':16.975,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':1.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tReg=m0('Regarde'), tPou=m0('pousse'), tEno=m0('énorme'), tCac=m0('caca'), tRep=m0('repas'), tBeu=m0('Beurk');
  const mq=m('01-question'), tBouQ=mq('boule'), tElle=mq('elle'), noms=[mq('chaussures')-.25,mq('conserve')-.15,mq('balle')];
  const mr=m('01b-reponse'), tBal=mr('balle'), tBou=mr('boule'), tIci=mr('ici'), tLa=mr('là',2), tTous=mr('tous'), tSens=mr('sens'), tCon=mr('conserve'), tQua=mr('quand'), tCou=mr('couchée'), tCha=mr('chaussures'), tTout=mr('tout'), tBon=mr('Bon'), tCam=tBon-.35;
  const finTitre=tReg-.25;
  const passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, ptM=(a,b,u)=>[mel(a[0],b[0],u),mel(a[1],b[1],u)];

  /* ---------- de vrais objets : un petit dessin en volume (suffixe BO) ----------
     Un objet = son centre et trois directions à l'écran (U, V, W, dans le bon ordre) ; versNous dit quelles faces on voit. */
  const croix=(a,b)=>a[0]*b[1]-a[1]*b[0], plus=(p,...L)=>L.reduce((q,[v,k])=>[q[0]+v[0]*k,q[1]+v[1]*k],p), melV=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
  const versNous=(U,V,W)=>[-croix(V,W),-croix(W,U),-croix(U,V)];
  const chemin=(c,P)=>{ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  function enveloppe(P){ const Q=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]), demi=L=>{ const H=[]; for(const p of L){ while(H.length>1&&croix([H[H.length-1][0]-H[H.length-2][0],H[H.length-1][1]-H[H.length-2][1]],[p[0]-H[H.length-1][0],p[1]-H[H.length-1][1]])<=0) H.pop(); H.push(p); } H.pop(); return H; }; return [...demi(Q),...demi(Q.reverse())]; }
  const haloBO=(c,x,y,rx,ry,l)=>{ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.45,0,0,1); g.addColorStop(0,`rgba(255,196,0,${.95*l})`); g.addColorStop(.55,`rgba(255,212,59,${.6*l})`); g.addColorStop(1,'rgba(255,224,102,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); };
  const ombreBO=(c,x,y,rx,ry=12,al=.3)=>{ if(rx<=0||al<=0) return; c.save(); c.fillStyle=`rgba(40,20,5,${al})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); c.restore(); };
  /* une image de la carte ou de la miniature : le même dessin que dans le film */
  const imageBO=(w,h,peindre)=>{ const cv=document.createElement('canvas'); cv.width=w*2; cv.height=h*2; const d=cv.getContext('2d'); d.scale(2,2); peindre(d); return cv.toDataURL(); };
  /* La boîte de conserve : O = le centre d'un bout, W = la direction de l'autre bout ; tourne = de combien elle a roulé (la languette et les tomates tournent avec elle).
     or = {cote, bouts} : ce qui s'allume. */
  function conserveBO(c,O,U,V,W,{r,h,tourne=0,ep=5,or={}}={}){ const N=versNous(U,V,W), f0=Math.atan2(N[1],N[0]), pt=(f,z,k=1)=>plus(O,[U,r*k*Math.cos(f)],[V,r*k*Math.sin(f)],[W,h*z]);
    const bande=(z0,z1,a=-PI/2,b=PI/2)=>{ const P=[]; for(let i=0;i<=20;i++) P.push(pt(f0+a+(b-a)*i/20,z0)); for(let i=20;i>=0;i--) P.push(pt(f0+a+(b-a)*i/20,z1)); chemin(c,P); };
    c.save(); c.lineJoin='round'; const F=(k,...a)=>{ c.fillStyle=k; bande(...a); c.fill(); }; F('#ced4da',0,1); F('#e03131',.09,.91); F('#fff3d6',.24,.76);
    const borne=f=>{ let d=(f-f0)%(2*PI); if(d>PI) d-=2*PI; if(d<-PI) d+=2*PI; return d; }, tache=(f,z,rx,rz,k)=>{ const d=borne(f); if(Math.abs(d)>PI/2+rx) return; const P=[]; for(let i=0;i<24;i++){ const a=i*PI/12; P.push(pt(f0+Math.max(-PI/2,Math.min(PI/2,d+rx*Math.cos(a))),z+rz*Math.sin(a))); } c.fillStyle=k; chemin(c,P); c.fill(); };
    for(let i=0;i<3;i++){ const f=tourne+PI/2*3+i*2*PI/3, q=.2*h/r; tache(f,.49,q,.2,'#e8291c'); tache(f-.4*q,.56,.24*q,.045,'#ff8f80'); tache(f,.68,.5*q,.04,'#2f9e44'); tache(f,.72,.12*q,.05,'#2f9e44'); }
    for(let i=0;i<14;i++){ const a=-PI/2+i*PI/14, s=Math.sin(a+PI/28); c.fillStyle=s>0?`rgba(60,10,10,${.3*s*s})`:`rgba(60,10,10,${.2*s*s})`; bande(0,1,a,a+PI/14+.01); c.fill(); }
    c.fillStyle='rgba(255,255,255,.3)'; bande(.02,.98,-.62,-.38); c.fill();
    if(or.cote>0){ c.fillStyle=`rgba(255,212,59,${.62*or.cote})`; bande(0,1,-PI/2,-PI/2+PI*Math.min(1,or.cote)); c.fill(); }
    const rond=(z,k)=>Array.from({length:48},(_,i)=>pt(i*PI/24,z,k)); c.strokeStyle='#4a1d1d'; c.lineWidth=ep; chemin(c,enveloppe([...rond(0,1),...rond(1,1)])); c.stroke();
    const z=N[2]>0?1:0, q=(a,b)=>{ const t=tourne, x=a*Math.cos(t)-b*Math.sin(t), y=a*Math.sin(t)+b*Math.cos(t); return plus(O,[U,r*x],[V,r*y],[W,h*z]); }, cercle=(x,y,a,b)=>Array.from({length:28},(_,i)=>q(x+a*Math.cos(i*PI/14),y+b*Math.sin(i*PI/14)));
    c.fillStyle='#e3e8ec'; chemin(c,rond(z,1)); c.fill(); c.stroke(); c.lineWidth=ep*.7; c.strokeStyle='#8d979f'; c.fillStyle='#cfd6db'; chemin(c,rond(z,.84)); c.fill(); c.stroke(); c.fillStyle='#dfe5e9'; chemin(c,rond(z,.74)); c.fill();
    c.fillStyle='#8d979f'; c.strokeStyle='#5c656c'; c.lineWidth=ep*.6; chemin(c,cercle(0,.4,.24,.3)); c.fill(); c.stroke(); c.fillStyle='#dfe5e9'; chemin(c,cercle(0,.45,.13,.16)); c.fill(); c.stroke(); c.fillStyle='#8d979f'; chemin(c,cercle(0,.02,.13,.13)); c.fill(); c.stroke();
    if(or.bouts>0){ c.save(); c.shadowColor=`rgba(255,136,0,${or.bouts})`; c.shadowBlur=26; c.fillStyle=`rgba(255,212,59,${.6*or.bouts})`; chemin(c,rond(z,1)); c.fill(); for(const [k,w] of [['#e8590c',ep*3.2],['#ffe34d',ep*2]]){ c.strokeStyle=k; c.lineWidth=w*or.bouts; chemin(c,rond(z,1)); c.stroke(); const P=[]; for(let i=0;i<=20;i++) P.push(pt(f0-PI/2+PI*i/20,1-z)); c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); c.shadowBlur=0; } c.restore(); }
    c.restore(); }
  /* Une boîte : O = son centre, A (à droite), B (en haut), C (vers nous) = ses demi-côtés à l'écran ; faces = {a, b, c} : [couleur, dessin(c) dans le carré -1 → 1] */
  function boiteBO(c,O,A,B,C,faces,{bord='#343a40',ep=5}={}){ const N=versNous(A,B,C), ax={a:A,b:B,c:C}; c.save(); c.lineJoin='round'; ['a','b','c'].forEach((n,i)=>{ const s=Math.sign(N[i]); if(Math.abs(N[i])<1e-6) return; const o=plus(O,[ax[n],s]), [X,Y]=n==='a'?[plus([0,0],[C,-s]),B]:n==='b'?[A,plus([0,0],[C,-s])]:[plus([0,0],[A,s]),B], [f,d]=faces[n];
      const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>plus(o,[X,u],[Y,v])); c.fillStyle=f; chemin(c,P); c.fill(); if(d){ c.save(); chemin(c,P); c.clip(); c.transform(X[0],X[1],-Y[0],-Y[1],o[0],o[1]); d(c); c.restore(); } c.strokeStyle=bord; c.lineWidth=ep; chemin(c,P); c.stroke(); }); c.restore(); }
  /* ---------- la boule du bousier : terre brune, brins de paille ; a = de combien elle a tourné ---------- */
  function boule(c,x,y,r,a=0,ep=7){ c.save(); c.translate(x,y); const g=c.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r); g.addColorStop(0,'#b98550'); g.addColorStop(.5,'#8f5e30'); g.addColorStop(1,'#64401d'); c.fillStyle=g; c.strokeStyle='#3b230d'; c.lineWidth=ep; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,0,r-ep/2,0,7); c.clip(); c.rotate(a);
    for(let k=0;k<30;k++){ const d=r*.93*Math.sqrt((k+.4)/30), t=k*2.4, z=r*(.05+.045*((k*7)%4)/3); c.fillStyle=k%2?'rgba(59,35,13,.38)':'rgba(214,166,110,.42)'; c.beginPath(); c.ellipse(d*Math.cos(t),d*Math.sin(t),z*1.35,z,k,0,7); c.fill(); }
    c.lineCap='round'; for(const [d,t,u,l] of [[.62,.2,.7,.34],[.3,1.7,2.2,.3],[.72,2.5,1,.3],[.5,3.5,.1,.38],[.76,4.4,2.6,.28],[.58,5.4,1.8,.34],[.12,4.6,.5,.24]]){ const X=d*r*Math.cos(t), Y=d*r*Math.sin(t), L=l*r/2; for(const [k,w] of [['#5c3a12',r*.07],['#e9c46a',r*.04]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(X-L*Math.cos(u),Y-L*Math.sin(u)); c.lineTo(X+L*Math.cos(u),Y+L*Math.sin(u)); c.stroke(); } } c.restore();
    c.save(); c.fillStyle='rgba(255,240,210,.26)'; c.beginPath(); c.ellipse(x-r*.42,y-r*.5,r*.24,r*.13,-.7,0,7); c.fill(); c.restore(); }

  /* ---------- le bousier, noir et brillant ---------- sa tête est en bas à droite, ses pattes arrière poussent la boule (à gauche) ; il recule.
     (bx, sol) = où la boule touche le sol, r = son rayon, s = l'échelle du bousier ; pas = la distance parcourue ; content = les yeux qui rient */
  function bousier(c,bx,sol,r,s,pas,{content=0,T=0}={}){ const ox=bx+r+142*s, P=(u,v)=>[ox+u*s,sol+v*s], AX=.4, co=Math.cos(AX), si=Math.sin(AX), corps=(u,v)=>P(u*co-v*si,-142+u*si+v*co); c.save(); c.lineJoin='round'; c.lineCap='round';
    ombreBO(c,ox+20*s,sol+3,190*s,17*s,.3);
    const patte=(L,k=1)=>{ for(const [q,w] of [['#05070b',21],['#3a4254',11]]){ c.strokeStyle=q; c.lineWidth=w*s*k; c.beginPath(); L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); } }, ph=pas/(46*s);
    /* un pas : la patte se pose, recule avec le sol, se lève */
    const marche=(o,L=26)=>{ const u=((ph+o)%1+1)%1; return u<.6?[mel(-L,L,u/.6),0]:[mel(L,-L,(u-.6)/.4),-20*Math.sin((u-.6)/.4*PI)]; }, sur=(o,f0)=>{ const u=((ph+o)%1+1)%1, d=u<.6?mel(-.17,.17,u/.6):mel(.17,-.17,(u-.6)/.4), z=u<.6?0:13*s*Math.sin((u-.6)/.4*PI); return [bx+(r+6*s+z)*Math.cos(f0-d),sol-r+(r+6*s+z)*Math.sin(f0-d)]; };
    const avant=(o,u,k)=>{ const [d,h]=marche(o); patte([corps(82,22),P(u-18+d*.3,-62),P(u+d,h-7)],k); }, milieu=(o,u,k)=>{ const [d,h]=marche(o); patte([corps(4,40),P(u-30+d*.4,-56),P(u+d,h-7)],k); }, arriere=(o,f0,k)=>{ const p=sur(o,f0), h=corps(-76,-4); patte([h,[(h[0]+p[0])/2+16*s,Math.min(h[1],p[1])-34*s],p],k); };
    /* les pattes de l'autre côté */ arriere(.5,-.62,.85); milieu(.55,-26,.85); avant(.05,176,.85);
    /* la tête, avec sa pelle ; les antennes */ const te=corps(164,4); c.save(); c.translate(...te); c.rotate(AX+.12*Math.sin(ph*PI)); c.scale(s,s); for(const g of [-1,1]){ c.strokeStyle='#05070b'; c.lineWidth=7; c.beginPath(); c.moveTo(12,-34); c.quadraticCurveTo(30,-66,48+g*12,-72-g*7); c.stroke(); c.fillStyle='#ff922b'; c.strokeStyle='#8a3d00'; c.lineWidth=4; c.beginPath(); c.ellipse(52+g*13,-75-g*8,14,9,-.6,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#262c38'; c.strokeStyle='#05070b'; c.lineWidth=7; c.beginPath(); c.moveTo(-20,-44); c.quadraticCurveTo(36,-50,56,-20); c.lineTo(68,-14); c.lineTo(62,0); c.lineTo(72,10); c.lineTo(60,20); c.lineTo(62,34); c.quadraticCurveTo(20,54,-20,44); c.closePath(); c.fill(); c.stroke(); c.restore();
    /* le corselet, les élytres */ const gr=(u,v,a,b)=>{ const g=c.createRadialGradient(u-a*.25,v-b*.55,4,u,v,a*1.05); g.addColorStop(0,'#8c9cc0'); g.addColorStop(.3,'#465170'); g.addColorStop(1,'#141821'); return g; };
    c.save(); c.translate(...corps(0,0)); c.rotate(AX); c.scale(s,s); c.strokeStyle='#05070b'; c.lineWidth=7; c.fillStyle=gr(98,-2,66,66); c.beginPath(); c.ellipse(98,-2,58,68,0,0,7); c.fill(); c.stroke(); c.fillStyle=gr(-20,-6,130,84); c.beginPath(); c.moveTo(70,-66); c.quadraticCurveTo(-30,-104,-104,-50); c.quadraticCurveTo(-146,-6,-104,40); c.quadraticCurveTo(-30,80,70,60); c.quadraticCurveTo(88,0,70,-66); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(5,7,11,.75)'; c.lineWidth=4; for(const v of [-44,-16,14,40]){ c.beginPath(); c.moveTo(74,v*.95); c.quadraticCurveTo(-20,v*1.3,-112,v*.55); c.stroke(); } c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-26,-58,48,8,-.07,0,7); c.fill(); c.beginPath(); c.ellipse(92,-46,20,6,.1,0,7); c.fill(); c.restore();
    /* le visage */ c.save(); c.translate(...te); c.rotate(AX*.35); c.scale(s,s); if(content>.5){ c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.arc(8,-12,19,PI+.25,-.25); c.stroke(); } else { c.fillStyle='#fff'; c.strokeStyle='#05070b'; c.lineWidth=5; c.beginPath(); c.arc(8,-18,23,0,7); c.fill(); c.stroke(); c.fillStyle='#141821'; const cl=((T%3.7)<.12)?.12:1; c.beginPath(); c.ellipse(13,-16,11,12*cl,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(17,-21,4,0,7); c.fill(); }
    c.fillStyle='rgba(255,130,130,.75)'; c.beginPath(); c.ellipse(-12,14,11,7,0,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=5.5; c.beginPath(); c.arc(20,8,18,.35,PI-.5); c.stroke(); c.restore();
    /* les pattes de ce côté */ milieu(.05,14,1); avant(.55,126,1); arriere(0,-.3,1); c.restore(); }

  /* ---------- la balle rouge : une vraie boule, ses taches tournent dans tous les sens ; M = son orientation ---------- */
  const ID=[[1,0,0],[0,1,0],[0,0,1]], foisM=(A,B)=>A.map(l=>[0,1,2].map(j=>l[0]*B[0][j]+l[1]*B[1][j]+l[2]*B[2][j])), foisV=(A,v)=>A.map(l=>l[0]*v[0]+l[1]*v[1]+l[2]*v[2]);
  const tourneM=([x,y,z],a)=>{ const k=Math.cos(a), s=Math.sin(a), t=1-k; return [[t*x*x+k,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+k,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+k]]; };
  const TACHES=[[0,.35,.94,.34],[.9,-.1,.3,.3],[-.85,.2,.35,.3],[.1,-.95,.2,.3],[0,.93,-.36,.3],[-.35,-.35,-.88,.34],[.55,.3,-.78,.3]].map(([x,y,z,d])=>{ const n=Math.hypot(x,y,z), N=[x/n,y/n,z/n], h=Math.abs(N[1])<.9?[0,1,0]:[1,0,0], cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], e=cr(h,N), l=Math.hypot(...e), E=e.map(v=>v/l), G=cr(N,E); return Array.from({length:30},(_,i)=>{ const t=i*PI/15, q=d*(i%6<3?1:1); return N.map((v,j)=>v*Math.cos(q)+(E[j]*Math.cos(t)+G[j]*Math.sin(t))*Math.sin(q)); }).concat([N]); });
  function balle(c,x,y,r,M=ID,ep=6){ c.save(); c.translate(x,y); c.fillStyle='#f03e3e'; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.save(); c.beginPath(); c.arc(0,0,r,0,7); c.clip(); c.fillStyle='#fff'; for(const t of TACHES){ const P=t.map(v=>foisV(M,v)), N=P[30]; if(N[2]<-.32) continue; c.beginPath(); for(let i=0;i<30;i++){ let [u,v,w]=P[i]; if(w<0){ const n=Math.hypot(u,v)||1; u*=1.05/n; v*=1.05/n; } i?c.lineTo(u*r,-v*r):c.moveTo(u*r,-v*r); } c.closePath(); c.fill(); }
    const g=c.createRadialGradient(-r*.35,-r*.45,r*.15,0,0,r); g.addColorStop(0,'rgba(255,255,255,.28)'); g.addColorStop(.5,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(90,0,0,.4)'); c.fillStyle=g; c.fillRect(-r,-r,2*r,2*r); c.restore(); c.strokeStyle='#7a0e0e'; c.lineWidth=ep; c.beginPath(); c.arc(0,0,r,0,7); c.stroke(); c.restore(); }

  /* ---------- la boîte à chaussures : (x, y) = le milieu du bas de la face avant ---------- */
  function chaussure(c){ c.save(); c.lineJoin='round'; c.lineWidth=5; c.strokeStyle='#0b4a8f'; c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(-56,-30); c.quadraticCurveTo(-34,-22,-16,-34); c.lineTo(14,-10); c.quadraticCurveTo(30,-2,50,2); c.quadraticCurveTo(66,8,62,24); c.lineTo(-58,24); c.quadraticCurveTo(-66,-4,-56,-30); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-64,20,132,14,7); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [0,1,2]){ c.beginPath(); c.moveTo(-10+k*11,-24+k*9); c.lineTo(-20+k*11,-10+k*9); c.stroke(); } c.restore(); }
  function boiteCh(c,x,y,k=1){ const w=136*k, h=70*k, C=[-24*k,14*k], net=(W,H,d)=>q=>{ q.save(); q.scale(1/W,1/H); d(q); q.restore(); }; ombreBO(c,x+16*k,y-2,w*1.12,15*k); boiteBO(c,[x-C[0],y-h-C[1]],[w,0],[0,-h],C,{c:['#ffa94d',net(136,70,d=>{ d.fillStyle='#fff3d6'; d.beginPath(); d.roundRect(-82,-26,164,84,12); d.fill(); d.save(); d.translate(0,16); d.scale(.95,.95); chaussure(d); d.restore(); d.fillStyle='#e8590c'; d.fillRect(-136,-70,272,34); d.fillStyle='rgba(0,0,0,.22)'; d.fillRect(-136,-37,272,6); })],b:['#ff8a3d'],a:['#d9691a']},{bord:'#7a3300',ep:6*k}); }

  /* ---------- le décor vu de près : derrière Ti Margo, puis (devant lui) le talus et le chemin ---------- */
  const devant=document.createElement('canvas'); devant.width=LARGEUR; devant.height=HAUTEUR; devant.style.cssText='position:fixed;left:0;top:0;z-index:2;display:none;'; document.body.append(devant); const av=devant.getContext('2d');
  const nuage=(c,x,y,s)=>{ c.fillStyle='#fff'; for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); };
  const soleil=(c,x,y,rr)=>{ const g=c.createRadialGradient(x,y,rr*.5,x,y,rr*3.4); g.addColorStop(0,'rgba(255,240,170,.95)'); g.addColorStop(1,'rgba(255,240,170,0)'); c.fillStyle=g; c.fillRect(x-rr*4,y-rr*4,rr*8,rr*8); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); };
  const herbe=(c,x,y,n,h,k)=>{ c.lineCap='round'; for(let i=0;i<n;i++){ const u=i-(n-1)/2, H=h*(.65+.35*((i*37)%10)/10); c.strokeStyle=k[i%k.length]; c.lineWidth=h*.085; c.beginPath(); c.moveTo(x+u*h*.1,y); c.quadraticCurveTo(x+u*h*.13,y-H*.6,x+u*h*.26,y-H); c.stroke(); } };
  const CIEL=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,1150); g.addColorStop(0,'#4db5f7'); g.addColorStop(1,'#e2f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,1920); soleil(c,900,330,82); nuage(c,210,450,.95); nuage(c,560,250,.6); c.fillStyle='#a8dd8c'; c.beginPath(); c.moveTo(0,960); c.quadraticCurveTo(260,800,600,930); c.quadraticCurveTo(860,840,1080,900); c.lineTo(1080,1300); c.lineTo(0,1300); c.closePath(); c.fill(); herbe(c,60,1130,9,330,['#7cc653','#94d46c']); herbe(c,1010,1130,9,360,['#7cc653','#94d46c']); },true);
  const SOLA=1690, TALUS=decorGF(c=>{ let g=c.createLinearGradient(0,1040,0,1300); g.addColorStop(0,'#7fce52'); g.addColorStop(1,'#4c9f34'); c.fillStyle=g; c.beginPath(); c.moveTo(0,1130); c.quadraticCurveTo(520,1010,1080,1112); c.lineTo(1080,1400); c.lineTo(0,1400); c.closePath(); c.fill(); for(let k=0;k<30;k++){ const x=(k*37.3)%1080, y=1135-88*Math.sin(x/1080*PI)+14+(k*29)%60; herbe(c,x,y+34,5,62+(k*13)%30,['#4c9f34','#8fdc5f','#66b844']); }
    g=c.createLinearGradient(0,1240,0,1920); g.addColorStop(0,'#e3ad6c'); g.addColorStop(1,'#bd7f42'); c.fillStyle=g; c.beginPath(); c.moveTo(0,1290); c.bezierCurveTo(260,1250,700,1300,1080,1262); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill(); c.strokeStyle='rgba(110,65,25,.5)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,1290); c.bezierCurveTo(260,1250,700,1300,1080,1262); c.stroke();
    for(let k=0;k<46;k++){ const x=(k*211+30)%1080, y=1330+(k*97)%560, s=.5+(y-1300)/700; c.fillStyle=k%3?'rgba(110,65,25,.26)':'rgba(255,232,190,.5)'; c.beginPath(); c.ellipse(x,y,16*s,7*s,0,0,7); c.fill(); } for(const [x,y,s] of [[96,1440,1],[980,1390,.8],[860,1840,1.5],[170,1860,1.3]]){ c.fillStyle='#b9b2a6'; c.strokeStyle='#6e665a'; c.lineWidth=5; c.beginPath(); c.ellipse(x,y,38*s,24*s,.1,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-10*s,y-9*s,13*s,6*s,.1,0,7); c.fill(); } },true);
  const RB=205, X0=410, avance=T=>T<q?192*Math.pow(entreE(T,acc,q),1.05):0;
  /* l'odeur : trois petites vagues vertes au-dessus de la boule, jamais devant Ti Margo */
  function odeur(c,x,y,T,l){ if(l<=.02) return; c.save(); c.globalAlpha=l; c.strokeStyle='#e6f07a'; c.lineWidth=12; c.lineCap='round'; for(const k of [-1,0,1]){ const X=x+k*66, h=170*l, b=(T*46+k*20)%22; c.beginPath(); for(let i=0;i<=20;i++){ const Y=y-i/20*h-b, U=X+15*Math.sin(i*.5+T*4+k); i?c.lineTo(U,Y):c.moveTo(U,Y); } c.stroke(); } c.restore(); }
  const coeur=(c,x,y,s)=>{ if(s<=0) return; c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#ff6b9d'; c.strokeStyle='#8f1547'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(0,34); c.bezierCurveTo(-58,-6,-34,-50,0,-20); c.bezierCurveTo(34,-50,58,-6,0,34); c.closePath(); c.fill(); c.stroke(); c.restore(); };
  function pres(c,T,bx,d,o={}){ CIEL(c); av.clearRect(0,0,LARGEUR,HAUTEUR); TALUS(av); av.save(); av.strokeStyle='rgba(110,65,25,.3)'; av.lineWidth=20; av.lineCap='round'; if(d>4){ av.beginPath(); av.moveTo(bx+20,SOLA+3); av.lineTo(Math.min(1100,bx+20+d),SOLA+3); av.stroke(); } av.restore(); ombreBO(av,bx+12,SOLA+4,RB*.72,18); boule(av,bx,SOLA-RB,RB*(1+.03*(o.l||0)),-d/RB); bousier(av,bx,SOLA,RB,1.12,d,{T,content:o.content||0}); if(o.odeur) odeur(av,bx-40,SOLA-2*RB-16,T,o.odeur); if(o.coeur) coeur(av,bx+RB+300,SOLA-330,1.25*o.coeur); }

  /* ---------- la question ---------- trois objets sur la terre ; en bas, le bousier avance toujours */
  const YS=850, XQ=[172,462,926], RBAL=118, RCA=80, HCA=204, FACE=[[1,0],[0,-.26],[0,-.965]];
  const CHAMP=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,640); g.addColorStop(0,'#4db5f7'); g.addColorStop(1,'#e2f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,700); nuage(c,250,170,.95); nuage(c,830,120,.75); c.fillStyle='#a8dd8c'; c.beginPath(); c.moveTo(0,640); c.quadraticCurveTo(260,470,560,590); c.quadraticCurveTo(840,480,1080,560); c.lineTo(1080,760); c.lineTo(0,760); c.closePath(); c.fill(); c.fillStyle='#6fc148'; c.beginPath(); c.moveTo(0,668); c.quadraticCurveTo(540,620,1080,664); c.lineTo(1080,790); c.lineTo(0,790); c.closePath(); c.fill(); for(let k=0;k<26;k++) herbe(c,(k*43.7)%1080,732+(k*17)%20,5,48,['#4c9f34','#8fdc5f']);
    g=c.createLinearGradient(0,720,0,1920); g.addColorStop(0,'#ecbd80'); g.addColorStop(1,'#c4884a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,744); c.quadraticCurveTo(540,712,1080,740); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill(); for(let k=0;k<64;k++){ const x=(k*211+30)%1080, y=790+(k*137)%1110, s=.4+(y-740)/1100; c.fillStyle=k%3?'rgba(110,65,25,.2)':'rgba(255,232,190,.45)'; c.beginPath(); c.ellipse(x,y,15*s,6*s,0,0,7); c.fill(); } },true);
  const ech=y=>1+(y-YS)*.00036, FUITE=.6;                          /* plus près = un peu plus grand ; la profondeur est écrasée */
  function can(c,x,y,k,{th=0,tourne=0,l=0}={}){ const s=ech(y)*k, A=[mel(0,.2,th/(PI/2)),-.26], D=[1,0], H=[0,-.965], co=Math.cos(th), si=Math.sin(th), U=plus([0,0],[D,co],[H,-si]), W=plus([0,0],[D,si],[H,co]);
    /* elle bascule sur le bord de son bout, puis elle est couchée : (x, y) = le milieu de ce qui touche le sol */
    const piv=[x+RCA*s,y], O=plus(piv,[U,-RCA*s],[A,-RCA*s*0]); haloBO(c,x+(RCA+HCA/2)*s*Math.sin(th),y-HCA*s*.5+30*si*s,190*s,185*s,l); ombreBO(c,x+mel(10,RCA+HCA/2,si)*s,y-2,mel(RCA*1.1,HCA*.56,si)*s,17*s); conserveBO(c,[O[0],O[1]-RCA*s*.26*co*0-8*s],U,A,W,{r:RCA*s,h:HCA*s,tourne,ep:6}); }
  const ballePosee=(c,x,y,M,l=0,k=1)=>{ const s=ech(y)*k, rr=RBAL*s; haloBO(c,x,y-rr,rr*1.7,rr*1.7,l); ombreBO(c,x+10,y-2,rr*.75,16*s); balle(c,x,y-rr,rr,M); };
  const PAST=XQ.map(x=>({type:'disque',x,y:492,t:10})), piquets=c=>{ for(const x of XQ){ c.fillStyle='#b9793f'; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.roundRect(x-10,480,20,YS-484,6); c.fill(); c.stroke(); } }, pasT=(c,T)=>K.pastilles(c,T,0,PAST,{dirs:[PI/2,PI/2,PI/2],r:42,ep:14});
  const petit=(c,T)=>{ const d=20*(T-q), x=640-d*.55, dd=d*.55; const l=T<r?Math.max(lumGF(T,tBouQ,tBouQ+1.6),lumGF(T,tElle,tElle+1)):0; haloBO(c,x,1880-82,150,145,l); ombreBO(c,x+6,1883,62,9); boule(c,x,1880-82,82,-dd/82,5); bousier(c,x,1880,82,.46,dd,{T}); };
  function questionBO(c,T){ CHAMP(c); piquets(c); const L=noms.map(t=>lumGF(T,t,t+1.2)); haloBO(c,XQ[0]+10,YS-75,210,150,L[0]); boiteCh(c,XQ[0],YS,1+.05*L[0]); can(c,XQ[1],YS,1+.05*L[1],{l:L[1]}); ballePosee(c,XQ[2],YS,ID,L[2],1+.05*L[2]); pasT(c,T); petit(c,T); }

  /* ---------- la réponse ---------- la balle roule par ici, par là ; ses étapes sur le sol, avec l'instant de départ et d'arrivée */
  const ETAPES=[[XQ[2],YS],[620,1230],[910,1440],[650,1540],[860,1090],[XQ[2],YS]], TPS=[[tIci-.3,tIci+.42],[tLa-.22,tLa+.42],[tTous-.15,tTous+.41],[tSens+.13,tSens+.69],[tSens+.74,tSens+1.28]];
  function roulante(T){ let M=ID, p=ETAPES[0], i0=-1; for(let i=0;i<TPS.length;i++){ const u=passe(T,...TPS[i]); if(u<=0) break; const a=ETAPES[i], b=ETAPES[i+1], v=[b[0]-a[0],(b[1]-a[1])/FUITE], L=Math.hypot(...v); p=ptM(a,b,u); i0=i; M=foisM(tourneM([v[1]/L,0,-v[0]/L],L*u/(RBAL*ech((a[1]+b[1])/2))),M); } return {p,M,i:i0}; }
  const trait=(c,a,b,u,l,w=16)=>{ if(u<=0||l<=0) return; const e=ptM(a,b,u); c.save(); c.globalAlpha=.55*l; c.strokeStyle='#8a5526'; c.lineWidth=w; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(...e); c.stroke(); c.restore(); };
  const tB0=tQua-.85, tB1=tQua-.05, tR0=tCou-.05, tR1=tCou+1.25, YCF=1470;
  function reponseBO(c,T){ CHAMP(c); piquets(c); const {p,M}=roulante(T), l=1-passe(T,tSens+1.4,tSens+1.9), lb=Math.max(lumGF(T,tBal,tIci-.4)); TPS.forEach((t,i)=>trait(c,ETAPES[i],ETAPES[i+1],passe(T,...t),l));
    const lA=lumGF(T,tCha-.4,tTout+.7); haloBO(c,XQ[0]+10,YS-75,210,150,lA); boiteCh(c,XQ[0],YS,1);
    const u=passe(T,tR0,tR1), y=mel(YS,YCF,u), th=PI/2*Math.min(1,Math.pow(entreE(T,tB0,tB1),1.8)), xc=XQ[1]+RCA+HCA/2; if(u>0) for(const g of [-1,1]) trait(c,[xc+g*HCA*.36,YS],[xc+g*HCA*.36*ech(YCF),YCF],u,1,12);
    const dx=u>0?xc-(RCA+HCA/2)*ech(y):XQ[1]; const dessCan=()=>can(c,dx,y,1,{th,tourne:(y-YS)/FUITE/(RCA*ech((y+YS)/2)),l:lumGF(T,tCon-.5,tB0)}); const dessBal=()=>ballePosee(c,p[0],p[1],M,lb);
    if(p[1]>y){ dessCan(); dessBal(); } else { dessBal(); dessCan(); } pasT(c,T); petit(c,T); }

  /* ---------- Ti Margo ---------- */
  const PRES={x:690,sol:1700,ech:330,ry:-.1}, PETIT={x:205,sol:1650,ech:150,ry:.14};
  const plein=T=>T<q||T>=tCam?PRES:PETIT;
  const d2=T=>58*(T-tCam)+6*(T-tCam)**1.6;
  function dessiner(T){ const c=K.fond, pr=plein(T)===PRES&&!window.MINI; devant.style.display=pr?'block':'none';
    if(T<q){ const d=avance(T); pres(c,T,X0-d,d,{l:lumGF(T,tEno,tEno+1),odeur:lumGF(T,tCac-.05,1e9,.5),coeur:lumGF(T,tRep,tBeu-.2,.3),content:T>=tRep-.1&&T<tBeu-.1?1:0}); }
    else if(T>=tCam){ const d=d2(T); pres(c,T,436-d,d,{content:T>=tBon&&T<f?1:0,coeur:lumGF(T,tBon+.2,f-.2,.3)}); }
    else if(T<r) questionBO(c,T); else reponseBO(c,T); }
  /* il se bouche le nez et il rit */
  const pince=(P,T,l)=>{ P.md.set(mel(.9,.1,l),mel(2.2,2.86,l),mel(.32,.98,l)); P.cd.set(mel(.72,.86,l),mel(1.63,2.05,l),mel(.08,.62,l)); P.gesteD=l>.5?'poing':'ouverte'; const h=Math.sin(T*13); P.jaw=.42+.2*h*l; P.tetZ=.1*l+.03*h*l; P.sautY=.025*h*l; P.paupiere=mel(-1.02,.15,l); P.regX=.3; P.regY=-.35; };

  const carte=peindre=>`<img src="${imageBO(330,186,peindre)}" width="330" height="186" style="display:block">`;
  const cartes=[carte(c=>{ c.translate(158,150); boiteCh(c,0,0,.86); }),carte(c=>conserveBO(c,[165,160],...FACE,{r:58,h:140,ep:5})),carte(c=>balle(c,165,93,80,ID,5))];
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:tBal-.25,choix:cartes.map((s,i)=>[s,noms[i]])});
  const mini=imageBO(1000,560,c=>{ c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); const g=c.createLinearGradient(0,0,0,400); g.addColorStop(0,'#4db5f7'); g.addColorStop(1,'#e2f5ff'); c.fillStyle=g; c.fillRect(0,0,1000,560); c.fillStyle='#7cc653'; c.beginPath(); c.moveTo(0,330); c.quadraticCurveTo(500,250,1000,326); c.lineTo(1000,560); c.lineTo(0,560); c.fill(); c.fillStyle='#deaa69'; c.beginPath(); c.moveTo(0,420); c.quadraticCurveTo(500,390,1000,424); c.lineTo(1000,560); c.lineTo(0,560); c.fill(); ombreBO(c,300,512,165,18); boule(c,290,510-225,225,-.4,8); bousier(c,290,510,225,1.18,29.8,{T:1}); });
  miniShortGS(outils,q-.3,`Quelle énorme boule${NBSP}!`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${mini}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:'La boule du bousier',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T<q&&T>=tCac-.4){ pince(P,T,passe(T,tCac-.4,tCac+.1)); return true; } if(T<q&&T>=acc+1.4){ g.ouvre(); P.regX=.35; P.regY=-.35; P.tetX=.08; return true; }
        if(T>=tCam){ g.fier(); P.regX=.3; P.regY=-.4; return true; } return false; }}) };
};
