/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 62 : « Le carré dans le sable » (micro gs_solide_empreinte), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-maternelle-complements.md § 62. Voix : manim/voix/margo-gs-solide-empreinte-short.json.
   Ti Margo sur la plage, dans le sable mouillé (on voit le sable un peu d'en haut : un creux a la vraie forme du dessous de l'objet).
   00 : il appuie le bout d'une boîte de conserve dans le sable → un disque creusé.
   01 : quel objet laisse un carré ? A balle, B boîte de conserve, C cube. Compte à rebours 10 s.
   01b : C ; Ti Margo appuie le cube → un carré creusé ; la boîte de conserve et son disque ; la balle ne fait qu'un petit creux ; une mouette marche sur le carré.
   Ceinture jaune. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['solide-empreinte']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.965,'01-question':16.1,'01b-reponse':15.845,'02-fin':3.14};
  const KV=.45, KA=.15;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tObj0=m0('objets'), tSab0=m0('sable'), tBou0=m0('bout'), tCon0=m0('conserve'), tFai0=m0('fait'), tDis0=m0('disque');
  const mq=m('01-question'), tCarQ=mq('carré'), noms=[mq('balle'),mq('conserve'),mq('cube')];
  const mr=m('01b-reponse'), tCubR=mr('cube'), tFacR=mr('faces'), tCarsR=mr('carrées'), tLaiR=mr('laisse'), tCarR=mr('carré'), tBoiR=mr('boîte'), tConR=mr('conserve'), tDisR=mr('disque'),
    tBalR=mr('balle'), tRonR=mr('ronde'), tPetR=mr('petit'), tCreR=mr('creux'), tOhR=mr('Oh'), tMouR=mr('mouette'), tCar2R=mr('carré',2);
  const finTitre=acc+1.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  /* la caméra change : la carte s'en va, on revient près de Ti Margo pour le voir appuyer le cube */
  const tCam=r+1.3;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const poly=P=>c=>{ P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); };
  const piste=(T,P)=>{ if(T<=P[0][0]) return P[0].slice(1); for(let i=1;i<P.length;i++) if(T<P[i][0]){ const u=douxE((T-P[i-1][0])/(P[i][0]-P[i-1][0])); return P[i].slice(1).map((v,k)=>mel(P[i-1][k+1],v,u)); } return P[P.length-1].slice(1); };
  function haloSE(c,x,y,rx,ry,l){ if(l<=.02) return; c.save(); c.translate(x,y); c.scale(rx,ry); const g=c.createRadialGradient(0,0,.3,0,0,1); g.addColorStop(0,`rgba(255,214,60,${.9*Math.min(1,l)})`); g.addColorStop(.62,`rgba(255,200,40,${.5*Math.min(1,l)})`); g.addColorStop(1,'rgba(255,190,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
  function allumeSE(c,chemin,l,ep=5){ if(l<=.02) return; c.save(); c.lineJoin='miter'; c.fillStyle=`rgba(255,224,90,${.5*Math.min(1,l)})`; c.beginPath(); chemin(c); c.fill(); c.shadowColor='rgba(255,136,0,.9)'; c.shadowBlur=22*l;
    c.strokeStyle='#e8590c'; c.lineWidth=ep*2.4*l; c.beginPath(); chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=ep*1.4*l; c.beginPath(); chemin(c); c.stroke(); c.restore(); }
  function bordOr(c,chemin,l,w=12){ if(l<=.02) return; c.save(); c.lineJoin='miter'; c.shadowColor='rgba(255,136,0,.95)'; c.shadowBlur=26*l; c.strokeStyle='#e8590c'; c.lineWidth=w*l; c.beginPath(); chemin(c); c.stroke(); c.shadowBlur=0; c.strokeStyle='#ffe34d'; c.lineWidth=w*.55*l; c.beginPath(); chemin(c); c.stroke(); c.restore(); }
  function surFace(c,P0,P1,P3,fn){ c.save(); c.transform(P1[0]-P0[0],P1[1]-P0[1],P3[0]-P0[0],P3[1]-P0[1],P0[0],P0[1]); fn(c); c.restore(); }

  /* ---------- les solides, vus un peu d'en haut : (gx, gy) = le milieu du dessous, z = soulevé (le dessus est décalé de (a, -H)) ---------- */
  const base=(gx,gy,z)=>[gx+KA*z,gy-z];
  function cubeSE(c,bx,by,w,S,{l=0,fa=0,ep=5,ombre=true}={}){ const d=w, H=KV*w, a=KA*H;
    const TBL=[bx+a-w/2,by-H-d/2], TBR=[bx+a+w/2,by-H-d/2], TFR=[bx+a+w/2,by-H+d/2], TFL=[bx+a-w/2,by-H+d/2], BFL=[bx-w/2,by+d/2], BFR=[bx+w/2,by+d/2], BBL=[bx-w/2,by-d/2];
    const TOP=[TBL,TBR,TFR,TFL], FR=[TFL,TFR,BFR,BFL], SI=[TBL,TFL,BFL,BBL];
    haloSE(c,bx+a/2,by-H/2,(w+a)*.78+26,(d+H)*.78+26,l);
    if(ombre) forme(c,'rgba(90,60,20,.22)',null,0,boite(bx-w/2-6,by-d/2-4,w+12,d+12,10));
    const face=(P,k,dess)=>{ forme(c,k,null,0,poly(P)); if(dess){ c.save(); forme(c,null,null,0,poly(P)); c.clip(); surFace(c,P[0],P[1],P[3],dess); c.restore(); } };
    face(SI,S.s,S.ds); face(FR,S.f,S.df); face(TOP,S.t,S.dt);
    c.lineJoin='miter'; for(const P of [SI,FR,TOP]) forme(c,null,S.b,ep,poly(P));
    allumeSE(c,poly(TOP),fa,ep); }
  /* le cube : un cube en bois peint, une étoile sur chaque face */
  const etoile=(k)=>c=>{ c.fillStyle=k; c.beginPath(); for(let i=0;i<10;i++){ const a=-PI/2+i*PI/5, rr=i%2?.15:.33; c.lineTo(.5+rr*Math.cos(a),.52+rr*Math.sin(a)); } c.closePath(); c.fill(); };
  const CUBE={t:'#ff8787',f:'#f03e3e',s:'#c92a2a',b:'#7a1010',dt:etoile('#ffe066'),df:etoile('#ffd43b'),ds:etoile('#fcc419')};
  function cylSE(c,bx,by,r,ht,{l=0,haut=0,ep=5,ombre=true}={}){ const H=KV*ht, a=KA*H, tx=bx+a, ty=by-H, L=Math.hypot(a,H), nx=H/L, ny=a/L, th=Math.atan2(ny,nx);
    const corps=d=>{ d.moveTo(tx+r*nx,ty+r*ny); d.lineTo(bx+r*nx,by+r*ny); d.arc(bx,by,r,th,th+PI,false); d.lineTo(tx-r*nx,ty-r*ny); d.arc(tx,ty,r,th+PI,th+2*PI,false); d.closePath(); };
    const bande=(s0,s1)=>d=>{ const c0=[tx-a*s0,ty+H*s0], c1=[tx-a*s1,ty+H*s1]; d.moveTo(c0[0]+r*nx,c0[1]+r*ny); d.arc(c0[0],c0[1],r,th,th+PI,false); d.lineTo(c1[0]-r*nx,c1[1]-r*ny); d.arc(c1[0],c1[1],r,th+PI,th,true); d.closePath(); };
    haloSE(c,bx+a/2,by-H/2,r*1.45+20,(H+2*r)*.62+20,l);
    if(ombre) forme(c,'rgba(90,60,20,.22)',null,0,ell(bx,by+3,r+6));
    c.save(); forme(c,null,null,0,corps); c.clip();
    let g=c.createLinearGradient(tx-r*nx,ty-r*ny,tx+r*nx,ty+r*ny); g.addColorStop(0,'#f1f3f5'); g.addColorStop(.35,'#c5ccd2'); g.addColorStop(1,'#7d868e'); c.fillStyle=g; c.fillRect(tx-r-200,ty-r-60,2*r+400,H+2*r+120);
    c.fillStyle='#e03131'; c.beginPath(); bande(.16,.84)(c); c.fill(); c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); bande(.16,.24)(c); c.fill();
    const X=tx-a*.5-r*.05, Y=ty+H*.5+r*.72; forme(c,'#fff3d6',null,0,ell(X,Y,r*.5,r*.24)); forme(c,'#e8291c','#8f1111',2.5,ell(X,Y+2,r*.22,r*.15)); forme(c,'#2f9e44',null,0,d=>{ d.moveTo(X-9,Y-r*.1); d.lineTo(X,Y-r*.2); d.lineTo(X+9,Y-r*.1); d.closePath(); });
    g=c.createLinearGradient(tx-r*nx,0,tx+r*nx,0); g.addColorStop(0,'rgba(0,0,0,.18)'); g.addColorStop(.3,'rgba(255,255,255,.2)'); g.addColorStop(.6,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.26)'); c.fillStyle=g; c.fillRect(tx-r-200,ty-r-60,2*r+400,H+2*r+120);
    c.restore(); forme(c,null,'#5c1a1a',ep,corps);
    forme(c,'#e3e8ec','#5c1a1a',ep,ell(tx,ty,r)); forme(c,'#cfd6db','#8d979f',3,ell(tx,ty,r*.84)); forme(c,'#dfe5e9',null,0,ell(tx,ty,r*.7)); forme(c,'#8d979f','#5c656c',3,ell(tx+r*.05,ty-r*.22,r*.24,r*.2)); forme(c,'#dfe5e9',null,0,ell(tx+r*.05,ty-r*.22,r*.12,r*.1));
    allumeSE(c,ell(tx,ty,r),haut,ep); }
  /* la balle : une balle de tennis (son centre est à la hauteur r au-dessus du sable) ; ro = elle a roulé de ro (radians) */
  function balleSE(c,bx,by,r,{l=0,ro=0,ombre=true}={}){ const H=KV*r, a=KA*H, x=bx+a, y=by-H; haloSE(c,x,y,r*1.55,r*1.55,l);
    if(ombre) forme(c,'rgba(90,60,20,.25)',null,0,ell(bx+8,by+r*.35,r*.95,r*.42));
    const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); g.addColorStop(0,'#f4ff8a'); g.addColorStop(.7,'#c0e020'); g.addColorStop(1,'#8fb010'); forme(c,g,'#5c7a00',5,ell(x,y,r));
    c.save(); forme(c,null,null,0,ell(x,y,r)); c.clip(); c.translate(x,y); c.rotate(ro); c.strokeStyle='#fff'; c.lineWidth=r*.11; for(const s of [-1,1]){ c.beginPath(); c.arc(s*r*1.32,0,r*.92,0,2*PI); c.stroke(); } c.restore();
    forme(c,'rgba(255,255,255,.4)',null,0,ell(x-r*.38,y-r*.42,r*.2,r*.12,-.6)); }

  /* ---------- les creux dans le sable mouillé : la vraie forme, plus sombre, ombre sur le bord du fond ---------- */
  function creuxSE(c,chemin,{l=0,bord=0}={}){ if(l>.02){ c.save(); c.shadowColor=`rgba(255,180,0,${Math.min(1,l)})`; c.shadowBlur=34; c.fillStyle='#a8834e'; c.beginPath(); chemin(c); c.fill(); c.restore(); }
    c.save(); c.strokeStyle='#f0d8a8'; c.lineWidth=9; c.lineJoin='miter'; c.beginPath(); chemin(c); c.stroke(); c.restore();
    c.fillStyle='#a8834e'; c.beginPath(); chemin(c); c.fill();
    c.save(); c.beginPath(); chemin(c); c.clip(); c.shadowColor='rgba(70,45,15,.75)'; c.shadowBlur=18; c.shadowOffsetY=14; c.strokeStyle='#6b4a20'; c.lineWidth=14; c.beginPath(); chemin(c); c.stroke(); c.restore();
    c.strokeStyle='#7a5628'; c.lineWidth=3; c.beginPath(); chemin(c); c.stroke();
    bordOr(c,chemin,bord,12); }
  const carre=(x,y,w)=>d=>d.rect(x-w/2,y-w/2,w,w), rond=(x,y,r)=>d=>d.arc(x,y,r,0,2*PI);

  /* ---------- la mouette : de profil, debout, elle regarde à droite ; (x, y) = entre ses pattes ; pas = l'avancée du pas (0 → 1) ---------- */
  function mouetteSE(c,x,y,{pas=0,marche=false,k=1}={}){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    const s=marche?Math.sin(pas*2*PI):0, b=marche?-Math.abs(Math.sin(pas*2*PI))*4:0;
    forme(c,'rgba(90,60,20,.22)',null,0,ell(0,2,46,9));
    /* les pattes orange */ for(const [u,v] of [[-8+s*12,0],[8-s*12,0]]){ c.strokeStyle='#e8590c'; c.lineWidth=6; c.beginPath(); c.moveTo(u*.4,-48+b); c.lineTo(u,v-2); c.stroke(); forme(c,'#e8590c',null,0,d=>{ d.moveTo(u-4,v-4); d.lineTo(u+16,v-3); d.lineTo(u+14,v+3); d.lineTo(u-4,v+2); d.closePath(); }); }
    c.translate(0,b);
    /* la queue noire et blanche, le corps blanc, l'aile grise repliée */
    forme(c,'#212529','#111',3,d=>{ d.moveTo(-52,-66); d.lineTo(-96,-74); d.lineTo(-90,-60); d.lineTo(-50,-54); d.closePath(); });
    forme(c,'#ffffff','#495057',4,d=>{ d.moveTo(-60,-66); d.quadraticCurveTo(-40,-40,6,-44); d.quadraticCurveTo(44,-46,50,-78); d.quadraticCurveTo(40,-100,0,-96); d.quadraticCurveTo(-40,-94,-60,-66); d.closePath(); });
    forme(c,'#adb5bd','#495057',4,d=>{ d.moveTo(-74,-70); d.quadraticCurveTo(-30,-98,24,-86); d.quadraticCurveTo(6,-62,-34,-58); d.quadraticCurveTo(-58,-58,-74,-70); d.closePath(); });
    c.strokeStyle='#495057'; c.lineWidth=3; for(const u of [-50,-36]){ c.beginPath(); c.moveTo(u,-64); c.lineTo(u-20,-70); c.stroke(); } forme(c,'#212529',null,0,d=>{ d.moveTo(-74,-70); d.lineTo(-58,-66); d.lineTo(-62,-74); d.closePath(); });
    /* le cou, la tête ronde, l'œil, le bec jaune et sa tache rouge */
    forme(c,'#ffffff','#495057',4,d=>{ d.moveTo(28,-84); d.quadraticCurveTo(30,-112,42,-124); d.lineTo(58,-108); d.quadraticCurveTo(52,-90,44,-76); d.closePath(); });
    forme(c,'#ffffff','#495057',4,ell(48,-124,22,20));
    forme(c,'#ffd43b','#b08900',3,d=>{ d.moveTo(64,-130); d.lineTo(98,-124); d.quadraticCurveTo(100,-119,94,-118); d.lineTo(66,-116); d.closePath(); }); forme(c,'#e03131',null,0,ell(88,-120,3.4));
    forme(c,'#111',null,0,ell(52,-128,4.6)); forme(c,'#fff',null,0,ell(53.5,-129.5,1.6));
    c.restore(); }
  /* une trace de patte : trois doigts en V, ouverte vers l'avant (vers la droite) */
  function patteSE(c,x,y,l=1){ c.save(); c.globalAlpha=l; c.strokeStyle='#7a5628'; c.lineWidth=4.5; c.lineCap='round'; c.beginPath(); for(const a of [-.55,0,.55]){ c.moveTo(x,y); c.lineTo(x+15*Math.cos(a),y+15*Math.sin(a)*.8); } c.stroke(); c.restore(); }

  /* ---------- la plage ---------- */
  const PLAGE=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,340); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,340);
    forme(c,'#ffe066','#fab005',5,ell(890,120,62)); c.fillStyle='#fff'; for(const [x,y,s] of [[230,110,.7],[620,190,.5]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    g=c.createLinearGradient(0,330,0,560); g.addColorStop(0,'#1c7ed6'); g.addColorStop(1,'#4dabf7'); c.fillStyle=g; c.fillRect(0,330,1080,232);
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; for(const [y,o] of [[380,0],[430,60],[490,20]]){ c.beginPath(); for(let x=-40;x<1120;x+=80){ c.moveTo(x+o,y); c.quadraticCurveTo(x+o+20,y-10,x+o+40,y); } c.stroke(); }
    /* un bateau à voile, au loin */ forme(c,'#e03131','#8f1111',3,d=>{ d.moveTo(160,372); d.lineTo(240,372); d.lineTo(226,388); d.lineTo(174,388); d.closePath(); }); forme(c,'#fff','#868e96',3,d=>{ d.moveTo(200,368); d.lineTo(200,300); d.lineTo(240,366); d.closePath(); });
    /* l'écume, puis le sable mouillé (plus foncé près de l'eau) */
    g=c.createLinearGradient(0,550,0,1920); g.addColorStop(0,'#c9a46a'); g.addColorStop(.25,'#d9b77e'); g.addColorStop(1,'#e8cc98'); c.fillStyle=g; c.fillRect(0,550,1080,1370);
    forme(c,'rgba(255,255,255,.9)',null,0,d=>{ d.moveTo(0,548); for(let x=0;x<=1080;x+=60) d.quadraticCurveTo(x+30,574+(x%120?8:-4),x+60,556); d.lineTo(1080,540); d.lineTo(0,540); d.closePath(); });
    c.fillStyle='rgba(120,90,40,.18)'; for(let i=0;i<260;i++){ const x=(i*397)%1080, y=600+(i*263)%1320; c.beginPath(); c.arc(x,y,2.2,0,7); c.fill(); }
    /* des coquillages */ for(const [x,y,a] of [[90,980,.3],[1010,1010,-.4],[960,620,.2],[120,1860,0]]){ c.save(); c.translate(x,y); c.rotate(a); forme(c,'#ffe3e3','#c2255c',3,d=>{ d.moveTo(-18,8); d.quadraticCurveTo(-20,-16,0,-20); d.quadraticCurveTo(20,-16,18,8); d.closePath(); }); c.strokeStyle='#c2255c'; c.lineWidth=2; for(const u of [-9,0,9]){ c.beginPath(); c.moveTo(0,8); c.lineTo(u,-16); c.stroke(); } c.restore(); } },true);

  /* ---------- les places : la même plage avant et après la question ---------- */
  const GRAND={x:820,sol:1780,ech:205,ry:-.08}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const RC=78, HTC=180, TCU=150, RB=62;
  const D=[532,1611];        /* au début : le disque de la boîte de conserve (sous sa main) */
  const C=[470,1300];        /* dans la réponse : le carré du cube (sous sa main) */
  const BAL=[205,1690], BAL2=[85,1720], PCREUX=24;
  const CUBE0=[230,1190];    /* au début, le cube attend à gauche */
  const CONS2=[370,1800];   /* dans la réponse : le disque reste à sa place (D) ; la boîte de conserve est posée debout juste à côté, en bas */
  const CUBE2=[660,1465];    /* le cube posé à droite du carré, entre le carré et le disque, près de Ti Margo */
  /* la main gauche de Ti Margo tient le dessus de l'objet (son milieu) */
  const dessusCyl=(gx,gy,z)=>{ const [bx,by]=base(gx,gy,z), H=KV*HTC; return [bx+KA*H,by-H]; };
  const dessusCube=(gx,gy,z)=>{ const [bx,by]=base(gx,gy,z), H=KV*TCU; return [bx+KA*H,by-H]; };
  /* la boîte de conserve, au début : posée, appuyée (elle s'enfonce un peu), soulevée */
  const P_CONS=[[tBou0-.6,...D,0],[tCon0-.3,...D,0],[tCon0+.05,D[0]-3,D[1]+9,0],[tFai0-.25,D[0]-3,D[1]+9,0],[tFai0+.35,...D,260]];
  /* le cube, dans la réponse : appuyé, soulevé, posé un peu plus loin */
  const P_CUBE=[[tCam,...C,0],[r+3,...C,0],[r+3.3,C[0]-3,C[1]+9,0],[r+3.5,C[0]-3,C[1]+9,0],[r+3.8,...C,80],[r+4.25,CUBE2[0],CUBE2[1]-40,40],[r+4.5,...CUBE2,0]];
  const lacheCube=f-.6;   /* la main reste posée sur le cube (le bras devant lui, comme on tient un objet posé) jusqu'au salut de la fin */
  /* la main : [x, y, poids] (poids 0 = la main est au repos) */
  function main(T){ if(T<q){ const w=passe(T,tBou0-1.2,tBou0-.6); return [...dessusCyl(...piste(T,P_CONS)),w]; }
    if(T<tCam) return null;
    const w=T<lacheCube?passe(T,tCam,tCam+.55):1-passe(T,lacheCube,lacheCube+.55); if(w<=0) return null; return [...dessusCube(...piste(T,P_CUBE)),w]; }

  function dessiner(T){ const c=K.fond; PLAGE(c);
    if(T>=q&&T<tCam){ /* la question : les trois objets en haut, sur le sable */
      const enR=T>=r, L=enR?[0,0,lumGF(T,r+.5,1e9)]:noms.map(t=>lumGF(T,t-.1,t+1.05));
      balleSE(c,XC[0],YB,95,{l:L[0]}); cylSE(c,XC[1],YB,85,200,{l:L[1]}); cubeSE(c,XC[2],YB,170,CUBE,{l:L[2]});
      K.pastilles(c,T,0,ANCRES,{dirs:[-2.2,-2.2,-2.2]}); return; }
    if(T<q){ /* le début : la balle, le cube un peu plus loin, Ti Margo appuie la boîte de conserve */
      const lO=i=>lumGF(T,tObj0-.1+i*.25,tObj0+.9+i*.15), [gx,gy,z]=piste(T,P_CONS);
      if(z>2||gy>D[1]) creuxSE(c,rond(...D,RC),{l:lumGF(T,tDis0-.2,tDis0+1.1)*.8,bord:lumGF(T,tDis0-.08,tDis0+1.1)});
      balleSE(c,...BAL,RB,{l:lO(0)}); cubeSE(c,...CUBE0,TCU,CUBE,{l:lO(1)});
      cylSE(c,...base(gx,gy,z),RC,HTC,{l:Math.max(lO(2),lumGF(T,tBou0-.1,tBou0+.9)),haut:lumGF(T,tBou0-.08,tBou0+.9),ombre:z<2}); return; }
    /* la réponse, près de Ti Margo */
    const [gx,gy,z]=piste(T,P_CUBE), enfonce=gy>C[1]+1||z>2||T>=r+3.5, ro=passe(T,tPetR-.7,tPetR-.05), [bx,by]=[mel(BAL[0],BAL2[0],ro),mel(BAL[1],BAL2[1],ro)];
    creuxSE(c,rond(...D,RC),{l:lumGF(T,tDisR-.15,tDisR+1.2)*.8,bord:lumGF(T,tDisR-.08,tDisR+1.2)});
    if(ro>0) creuxSE(c,rond(...BAL,PCREUX),{l:lumGF(T,tPetR-.1,tCreR+1)*.8,bord:lumGF(T,tPetR-.08,tCreR+1)});
    if(enfonce) creuxSE(c,carre(...C,TCU),{l:Math.max(lumGF(T,tCarR-.2,tCarR+1.2),lumGF(T,tCar2R-.15,tCar2R+1.2))*.8,bord:Math.max(lumGF(T,tCarR-.08,tCarR+1.2),lumGF(T,tCar2R-.08,tCar2R+1.2))});
    /* les traces de la mouette, puis la mouette */
    const g=mouette(T); for(const [x,y,t0] of PAS) if(T>=t0) patteSE(c,x,y);
    cylSE(c,...CONS2,RC,HTC,{l:lumGF(T,tBoiR-.1,tConR+.9)});
    balleSE(c,bx,by,RB,{l:lumGF(T,tBalR-.1,tRonR+.9),ro:ro*3.2});
    cubeSE(c,...base(gx,gy,z),TCU,CUBE,{l:lumGF(T,tCubR-.1,tCubR+.9),fa:lumGF(T,tFacR-.08,tCarsR+.8),ombre:z<2});
    if(g) mouetteSE(c,g.x,g.y,{...g,k:1.15}); }

  /* la mouette arrive par la gauche (« Oh ! ») et marche jusqu'à la moitié droite du carré (ses pas restent visibles à gauche) ; elle laisse ses pas sur le sable */
  const M0=-150, M1=C[0]+40, YM=C[1]+16, tM0=tOhR-.2, tM1=tCar2R-.25, PASL=42;
  const PAS=[]; for(let x=M0+PASL/2,i=0;x<=M1+PASL*.5;x+=PASL,i++){ const u=(x-M0)/(M1-M0); PAS.push([x+(i%2?6:-6),YM+(i%2?8:-8),tM0+(tM1-tM0)*Math.min(1,Math.max(0,u))]); }
  function mouette(T){ if(T<tM0) return null; const u=Math.min(1,(T-tM0)/(tM1-tM0)), x=mel(M0,M1,u); return {x,y:YM,marche:u<1,pas:(x-M0)/(PASL*2)}; }

  /* ---------- la question : en haut, sur le sable ---------- */
  const YB=850, XC=[220,560,880];
  const ANCRES=[{type:'disque',x:XC[0]+15,y:YB-43,t:2*95+16},{type:'disque',x:XC[1]+16,y:YB-45,t:2*85+130},{type:'disque',x:XC[2]+13,y:YB-38,t:170*1.75}];

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const DESS=[d=>balleSE(d,0,0,95),d=>cylSE(d,0,0,85,200),d=>cubeSE(d,0,0,170,CUBE)], BOX=[[-95,-138,205,195],[-85,-175,205,260],[-85,-162,215,247]];
  const puce=(i,id)=>{ const u=document.createElement('canvas'); u.width=660; u.height=372; const d=u.getContext('2d'), [x0,y0,w,h]=BOX[i], k=Math.min(300/w,168/h,1); d.scale(2,2); d.translate(165-(x0+w/2)*k,93-(y0+h/2)*k); d.scale(k,k); DESS[i](d);
    css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=[0,1,2].map(i=>puce(i,'seQ'+i)); document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:tCam,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : le carré creusé dans le sable, la mouette à côté, et un « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-30,-1100); PLAGE(c);
    creuxSE(c,carre(560,1400,200)); for(const [x,y] of [[500,1390],[545,1414],[590,1388]]) patteSE(c,x,y); mouetteSE(c,330,1450,{k:1.6}); c.restore(); demandeCT(c,840,250,80,1); }
  miniShortGS(outils,q-.3,`Quel objet${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);

  /* ---------- Ti Margo : sa main gauche (à gauche de l'écran) tient l'objet ---------- */
  function mainGauche(P,px,py,w,{sol,ech}){ const Dd=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1;
    for(let i=0;i<3;i++){ k=(Dd-tl*(mz*co-mx*si))/Dd; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; }
    const m0=P.mg.clone(), c0=P.cg.clone(); P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,(P.mg.y+1.62)/2,.2); P.mg.lerpVectors(m0,P.mg.clone(),w); P.cg.lerpVectors(c0,P.cg.clone(),w); }
  const plein=T=>T>=f||T<q||T>=tCam?GRAND:PETIT;
/* pouce de la miniature : celui du socle (cp-commun.js, 2ce5f5335 du 23/12), à plus de 80 px du visage.
   salut LOCAL : le salut du socle (main à 1,32) sort la main du bord droit de ce short (Ti Margo à x 820) ;
   on la ramène vers la gauche et plus haut que le haut de la tête (là où elle s arrondit), balancement réduit de moitié. */
  const salutDansLecran=(P,T)=>{ if(!window.MINI&&(T>=f||T<acc+1.4)){ const l=v=>{ v=Math.max(0,Math.min(1,v)); return v*v*(3-2*v); }, t=T>=f?T-f:T-acc, d=T>=f?FIN-f+1:1.4, e=l(t*4)*l((d-t)*4);
    P.md.x-=.35; P.md.y+=1+.45*(1-e); P.cd.x-=.04; P.cd.y+=.35; P.tourneD*=.25; } };  /* main basse (avant et après le coucou) : montée d autant, elle ne passe jamais contre la joue */
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
    geste:(P,T,g)=>{ /* gestes LOCAUX : aucune main près du visage (ni « je réfléchis » au menton, ni main à l'oreille) */
      g.reflechit=()=>{ P.gesteD='ouverte'; P.md.set(1.1,2.28+Math.sin(T*3)*.04,.45); P.cd.set(.86,1.7,.16); P.tetZ=.12; P.tetX=-.06; P.regX=-.25; P.regY=.32; }; if(g.montre) g.ecoute=g.montre; if(T<acc+1.4) return false; const M=main(T); if(T<q){ if(!M||M[2]<=0) return false; g.ouvre(); mainGauche(P,M[0],M[1],M[2],GRAND); return true; }
      if(T>=tCam&&T<f){ g.ouvre(); if(M) mainGauche(P,M[0],M[1],M[2],GRAND); return true; } return false; }});
  return { clips,FIN,titre:'Le carré dans le sable',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,jouer:(P,T,cam)=>{ joue(P,T,cam); salutDansLecran(P,T); } };
};
