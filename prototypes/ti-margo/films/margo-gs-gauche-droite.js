/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 40 : « Le gardien de but » (notion « Se repérer dans l'espace », micro gs_espace_gauche_droite), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-gauche-droite-short.json.
   Tout le film en PLEIN ÉCRAN, vu de l'intérieur du but : Ti Margo est DE DOS (le vrai personnage 3D, tourné), face au terrain.
   Sa droite = la droite de l'écran. Dans son repère, sa main droite est P.mg (x < 0) : de dos (ry = PI), elle passe à droite de l'écran.
   Question : « Je plonge à droite » ? A jaune, du côté gauche ; B orange, du côté droit ; C bleu, tout droit sur lui → B.
   Réponse : il tend la main droite, plonge à droite et attrape l'orange entre ses deux gants ; le jaune et le bleu tapent les poteaux.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire.
   ============================================================ */
FILMS['gauche-droite']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.5,'01-question':19.745,'01b-reponse':14.52,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tGar=m0('garde'), tDerr=m0('derrière'), tPers=m0('Personne'), tAuj=m0("Aujourd'hui");
  const mq=m('01-question'), tArr=mq('arrivent'), noms=['jaune','orange','bleu'].map(w=>mq(w));
  const mr=m('01b-reponse'), tMain=mr('main'), tJe=mr('Je'), tPlo=mr('plonge'), tAtt=mr("j'attrape"), tOra=mr('orange'), tJau=mr('jaune'), tEt=mr('Et',2), tBle=mr('bleu'), tOuf=mr('Ouf'), tTap=mr('tapent'), tPot=mr('poteaux'), tC=tJe-.28;
  const finTitre=tGar-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, melP=(p,s,u)=>p.map((v,i)=>mel(v,s[i],u));

  /* la carte, plus basse et moins haute : le but reste entièrement visible au-dessus */
  const css=document.createElement('style'); css.textContent=`#carte{top:1168px!important;left:236px!important;right:236px!important;} #carte .choix{min-height:142px!important;margin:3px 2px!important;}`; document.head.append(css);

  /* ---------- le stade, vu de l'intérieur du but (suffixe GB) : BAR = la barre, LIG = la ligne de but, HOR = le bout du terrain ---------- */
  const PG=58, PD=1022, EPP=34;
  const STADE=(BAR,LIG,HOR)=>decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HOR-150); g.addColorStop(0,'#3a9bea'); g.addColorStop(1,'#c4e9ff'); c.fillStyle=g; c.fillRect(0,0,1080,HOR);
    c.fillStyle='#fff'; for(const [x,y,s] of [[300,HOR-330,.9],[800,HOR-385,.75]]){ for(const [dx,dy,rr] of [[-70,10,42],[-20,-14,58],[44,-2,48],[90,16,32]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } c.beginPath(); c.roundRect(x-112*s,y+6*s,234*s,44*s,22*s); c.fill(); }
    /* les tribunes et le public */
    c.fillStyle='#6d7a99'; c.beginPath(); c.moveTo(0,HOR-215); c.lineTo(1080,HOR-215); c.lineTo(1080,HOR); c.lineTo(0,HOR); c.closePath(); c.fill(); c.fillStyle='#495573'; c.fillRect(0,HOR-228,1080,16); const P=['#f8c9a0','#c98a52','#8d5a34','#f2c49b'], V=['#e64980','#12b886','#ffffff','#9775fa','#e03131','#94d82d'];
    for(let j=0;j<5;j++) for(let i=0;i<31;i++){ const x=i*36+(j%2)*18, y=HOR-186+j*35; c.fillStyle=V[(i*5+j*3)%6]; c.beginPath(); c.roundRect(x-13,y+8,26,26,9); c.fill(); c.fillStyle=P[(i*3+j)%4]; c.beginPath(); c.arc(x,y,10,0,7); c.fill(); }
    for(let i=0;i<9;i++){ c.fillStyle=['#e64980','#ffffff','#12b886'][i%3]; c.fillRect(i*120,HOR-26,120,30); }
    /* la pelouse : des bandes qui s'élargissent vers nous */
    for(let k=0;k<9;k++){ const a=HOR+(LIG-HOR)*Math.pow(k/9,1.7), b=HOR+(LIG-HOR)*Math.pow((k+1)/9,1.7); c.fillStyle=k%2?'#58b84a':'#6cc95a'; c.fillRect(0,a,1080,b-a+1); } g=c.createLinearGradient(0,LIG,0,1920); g.addColorStop(0,'#4aa540'); g.addColorStop(1,'#3a8a34'); c.fillStyle=g; c.fillRect(0,LIG,1080,1920-LIG);
    c.strokeStyle='#fff'; const d=LIG-HOR, ln=(w,...p)=>{ c.lineWidth=w; c.beginPath(); p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); }; ln(5,[0,HOR+d*.16],[1080,HOR+d*.16]); ln(9,[-20,LIG],[215,HOR+d*.42],[865,HOR+d*.42],[1100,LIG]); c.lineWidth=5; c.beginPath(); c.ellipse(540,HOR+d*.16,150,d*.05,0,0,7); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(540,HOR+d*.6,15,6,0,0,7); c.fill(); ln(18,[0,LIG],[1080,LIG]);
    /* l'herbe, de notre côté */ c.strokeStyle='rgba(20,80,25,.45)'; c.lineCap='round'; c.lineWidth=6; for(let k=0;k<46;k++){ const x=(k*k*97+k*233+30)%1080, y=LIG+50+(k*137+k*k*41)%(1900-LIG); for(const e of [-10,0,10]){ c.beginPath(); c.moveTo(x+e*.5,y); c.quadraticCurveTo(x+e,y-14,x+e*1.6,y-27); c.stroke(); } } c.strokeStyle='#fff'; c.lineCap='butt';
    /* le but d'en face, tout petit */ ln(5,[500,HOR+4],[500,HOR-32],[580,HOR-32],[580,HOR+4]);
    /* le filet : le toit et les deux côtés, vers nous */
    c.save(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; const t=BAR; for(let i=0;i<=14;i++){ const u=i/14; ln(3,[mel(PG,PD,u),t],[mel(-260,1340,u),t-260]); } for(let j=1;j<5;j++){ const v=j/4; ln(3,[mel(PG,-260,v),t-260*v],[mel(PD,1340,v),t-260*v]); }
    for(const [x0,x1] of [[PG,-260],[PD,1340]]){ for(let j=1;j<4;j++){ const v=j*.055; ln(3,[mel(x0,x1,v),t-260*v],[mel(x0,x1,v),LIG+200*v]); } for(let y=t+60;y<LIG;y+=64) ln(3,[x0,y],[mel(x0,x1,.2),y+((y-t)/(LIG-t)*2-1)*42]); } c.restore();
    /* les poteaux et la barre */
    const pot=(x,y,w,h)=>{ c.fillStyle='#fff'; c.strokeStyle='#4b5563'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,8); c.fill(); c.stroke(); }; c.fillStyle='rgba(20,60,20,.3)'; for(const x of [PG,PD]){ c.beginPath(); c.ellipse(x,LIG+8,44,11,0,0,7); c.fill(); }
    pot(PG-EPP/2,BAR,EPP,LIG-BAR+6); pot(PD-EPP/2,BAR,EPP,LIG-BAR+6); pot(PG-EPP/2,BAR-EPP/2,PD-PG+EPP,EPP); c.fillStyle='rgba(120,130,150,.35)'; c.fillRect(PG+5,BAR+EPP/2+3,9,LIG-BAR-22); c.fillRect(PD+5,BAR+EPP/2+3,9,LIG-BAR-22); c.fillRect(PG-10,BAR+5,PD-PG+20,9); },true);
  const GRAND={BAR:392,LIG:1590,HOR:900}, PETIT={BAR:92,LIG:1086,HOR:560}, FG=STADE(GRAND.BAR,GRAND.LIG,GRAND.HOR), FP=STADE(PETIT.BAR,PETIT.LIG,PETIT.HOR);

  /* ---------- un ballon : la couleur dite, des taches plus foncées, il tourne ---------- */
  const BAL={jaune:['#ffd93b','#e0a100','#7a5200'],orange:['#ff8a1f','#cc5200','#7a2d00'],bleu:['#3b8ef0','#1456ad','#0a2f66']}, RB=92;
  function ballonGB(c,x,y,rr,k,a=0,lueur=0){ if(rr<=1) return; const [f0,f1,b]=BAL[k]; c.save(); c.translate(x,y); if(lueur>0){ c.save(); c.globalAlpha=lueur; c.shadowColor='#fff3a0'; c.shadowBlur=50; c.strokeStyle='#fff3a0'; c.lineWidth=rr*.24; c.beginPath(); c.arc(0,0,rr+4,0,7); c.stroke(); c.stroke(); c.restore(); }
    c.fillStyle=f0; c.beginPath(); c.arc(0,0,rr,0,7); c.fill(); c.save(); c.clip(); c.rotate(a); c.fillStyle=f1; c.strokeStyle=f1; c.lineWidth=rr*.05; const pent=(u,v,s,o)=>{ c.beginPath(); for(let i=0;i<5;i++){ const t=o+i*PI*2/5; i?c.lineTo(u+s*Math.cos(t),v+s*Math.sin(t)):c.moveTo(u+s*Math.cos(t),v+s*Math.sin(t)); } c.closePath(); c.fill(); };
    pent(0,0,rr*.33,-PI/2); for(let i=0;i<5;i++){ const t=-PI/2+i*PI*2/5; c.beginPath(); c.moveTo(rr*.33*Math.cos(t),rr*.33*Math.sin(t)); c.lineTo(rr*.72*Math.cos(t),rr*.72*Math.sin(t)); c.stroke(); pent(rr*.96*Math.cos(t),rr*.96*Math.sin(t),rr*.3,t+PI); } c.restore();
    const g=c.createRadialGradient(-rr*.35,-rr*.4,rr*.1,0,0,rr); g.addColorStop(0,'rgba(255,255,255,.55)'); g.addColorStop(.45,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(0,0,0,.18)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,rr,0,7); c.fill(); c.strokeStyle=b; c.lineWidth=Math.max(2,rr*.075); c.stroke(); c.restore(); }
  /* les traits de vitesse, derrière le ballon, vers l'endroit d'où il vient */
  function vitesseGB(c,x,y,rr,x0,y0,l,T){ if(l<=0) return; const a=Math.atan2(y0-y,x0-x); c.save(); c.translate(x,y); c.rotate(a); c.strokeStyle='#fff'; c.lineCap='round'; for(const [v,d,w] of [[-.55,1.12,9],[0,1.3,11],[.55,1.12,9]]){ const L=rr*(.55+.12*Math.sin(T*9+v*5)); c.globalAlpha=.9*l; c.lineWidth=w*rr/RB; c.beginPath(); c.moveTo(rr*d,v*rr); c.lineTo(rr*d+L,v*rr*.8); c.stroke(); } c.restore(); }
  function haloGB(c,x,y,rr,l,k='255,226,90'){ if(l<=0) return; const g=c.createRadialGradient(x,y,rr*.2,x,y,rr); g.addColorStop(0,`rgba(${k},${.95*l})`); g.addColorStop(.55,`rgba(${k},${.55*l})`); g.addColorStop(1,`rgba(${k},0)`); c.fillStyle=g; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
  function pocGB(c,x,y,l,r0=70,a0=0,n=10){ if(l<=0||l>=1) return; c.save(); c.strokeStyle='#ffe34d'; c.lineCap='round'; c.lineWidth=15*(1-l*.7); for(let k=0;k<n;k++){ const a=a0+k*PI*2/n, d=r0+50*l; c.beginPath(); c.moveTo(x+d*Math.cos(a),y+d*Math.sin(a)); c.lineTo(x+(d+38)*Math.cos(a),y+(d+38)*Math.sin(a)); c.stroke(); } c.restore(); }

  /* ---------- Ti Margo gardien : pas de sac, de gros gants violets, ses deux mains sont ouvertes ---------- */
  sac.visible=false; for(const o of tronc.children) if(o.material===C.sac) o.visible=false;
  { const G=toon(0x9c36b5), B=toon(0xffffff), TG=contour(.014,0x3b0f4a); for(const [M,s] of [[mainG,-1],[mainD,1]]){ M.g.children.forEach(o=>{ o.visible=false; }); const g=new THREE.Group(); M.g.add(g); piece(g,ell(.215,.23,.14),G,[0,.03,0],TG); for(let i=0;i<4;i++){ const d=new THREE.Group(); d.position.set(-.15+.1*i,.2,0); d.rotation.z=(1.5-i)*.16; g.add(d); const geo=new THREE.CapsuleGeometry(.07,.16-.02*Math.abs(i-1.5),5,12); geo.translate(0,.1,0); piece(d,geo,G,null,TG); }
      const p=new THREE.Group(); p.position.set(-s*.17,-.02,0); p.rotation.z=s*.95; g.add(p); const gp=new THREE.CapsuleGeometry(.075,.14,5,12); gp.translate(0,.12,0); piece(p,gp,G,null,TG); piece(g,new THREE.CylinderGeometry(.165,.185,.16,18),B,[0,-.2,0],TG); piece(g,ell(.12,.1,.05),B,[0,.0,-.115],null); piece(g,ell(.12,.1,.05),B,[0,.0,.115],null); } }
  /* l'angle de chaque gant : 0 = doigts en l'air ; +PI/2 = vers la droite de l'écran (de dos) pour la main droite, vers la gauche pour l'autre */
  let angD=0, angG=0; const pM0=poserMain; poserMain=function(M,nom,k){ pM0(M,nom,k); if(M===mainG) M.g.rotation.z=angD; else if(angG!==null) M.g.rotation.z=-angG; else { M.g.position.x+=.17; M.g.position.y-=.06; } };
  /* d = la main droite, g = la main gauche : [[x, y, z], [coude], angle] avec x > 0 vers l'extérieur */
  const PRET=[[1.0,1.9,.3],[.8,1.72,.05],.35], LARGE=[[1.3,2.35,.2],[.86,2.05,0],.95], TENDU=[[1.46,2.28,.1],[.88,2.18,0],1.5], BAL_=[[.56,3.98,.2],[1.0,2.95,.1],-.35], SALUTG=[[1.2,2.85,.15],[1.05,2.0,0],.1];
  const mP=(a,b,u)=>[melP(a[0],b[0],u),melP(a[1],b[1],u),mel(a[2],b[2],u)];
  function poserMains(P,d,g){ P.mg.set(-d[0][0],d[0][1],d[0][2]); P.cg.set(-d[1][0],d[1][1],d[1][2]); angD=d[2]; P.md.set(...g[0]); P.cd.set(...g[1]); angG=g[2]; P.gesteD='ouverte'; P.tetY=0; P.ty=0; P.tetZ=0; }

  /* ---------- les places ---------- */
  const EA=212, EQ=180, EP=186, SA=1620, SQ=1096, SP=1590, VQ=[[222,430],[858,430],[540,322]], LOIN=[[430,575],[650,575],[540,575]], VP=[[205,800],[872,978],[540,640]];
  /* le plongeon : HB = où est le milieu du ballon quand il le tient au-dessus de sa tête, en unités de Ti Margo ; TH = l'angle du plongeon */
  const HB=4.12*.9, TH=.98, tCa=tAtt+.32, tR0=tOra+.62, tR1=tJau-.12, XF=[540,700];
  function plongeon(T){ const u=passe(T,tPlo-.12,tCa), v=passe(T,tR0,tR1), th=TH*u*(1-v), fx=VP[1][0]-HB*EP*Math.sin(TH), fy=VP[1][1]+HB*EP*Math.cos(TH), prep=lumGF(T,tC+.1,tPlo-.1,.25,.15); let x=mel(XF[0],fx,u), y=mel(SP,fy,u); if(v>0){ x=mel(fx,XF[1],v); y=mel(fy,SP,v); } return {x,y,th,u,v,prep}; }
  const tient=T=>T>=tCa;
  function plein(T){ if(T<q) return {x:540,sol:SA,ech:EA,ry:PI}; if(T<tC) return {x:540,sol:SQ,ech:EQ,ry:PI}; if(T<f) return {x:plongeon(T).x,sol:SP,ech:EP,ry:PI}; return {x:384,sol:SA,ech:EA,ry:.04}; }

  const bob=(T,p)=>[5*Math.sin(T*2.1+p),7*Math.sin(T*2.7+p*1.7)];
  function dessiner(T){ racine.rotation.z=0; if(window.MINI) return; const c=K.fond;
    if(T<q){ FG(c); return; }
    if(T<tC){ FP(c); const enR=T>=r, a=1-Math.pow(1-passe(T,tArr-.5,tArr+1.5),1.6), L=['jaune','orange','bleu'], F=L.map((k,i)=>{ const [bx,by]=bob(T,i*2.1); return {type:'disque',x:mel(LOIN[i][0],VQ[i][0]+bx,a),y:mel(LOIN[i][1],VQ[i][1]+by,a)-90*Math.sin(a*PI)*(1-a),t:2*mel(9,RB,a),a:0}; });
      if(T>=tArr-.55) F.forEach((B,i)=>{ const l=enR?0:lumGF(T,noms[i],noms[i]+1.1); vitesseGB(c,B.x,B.y,B.t/2,...LOIN[i],passe(T,tArr+.2,tArr+1),T); ballonGB(c,B.x,B.y,B.t/2*(1+.06*l),L[i],[1,-1,1][i]*(T-q)*.7,l); });
      if(enR) haloGB(c,540+1.46*.9*EQ,SQ-2.35*.9*EQ,135,lumGF(T,tMain+.35,tC));
      K.pastilles(c,T,0,F,{dirs:[-1.95,-1.95,-1.95],ep:12}); return; }
    /* la réponse, en grand */
    FG(c); if(T>=f){ angD=.2; angG=null; c.fillStyle='rgba(20,60,20,.3)'; c.beginPath(); c.ellipse(894,1604,96,18,0,0,7); c.fill(); ballonGB(c,894,1510,96,'orange',.3); return; }
    const p=plongeon(T), t1=tTap+.1, t2=tPot+.05;
    const vole=(T,t,A,B,Q,Z)=>{ if(T<t-.42) return null; if(T<t){ const u=entreE(T,t-.42,t); return [mel(A[0],B[0],u*u*.4+u*.6),mel(A[1],B[1],u),RB]; } const u=1-Math.pow(1-entreE(T,t,t+1.15),1.7); return [(1-u)**2*B[0]+2*u*(1-u)*Q[0]+u*u*Z[0],(1-u)**2*B[1]+2*u*(1-u)*Q[1]+u*u*Z[1],mel(RB,16,u)]; };
    const [jx,jy]=bob(T,0), [bx,by]=bob(T,4.2), J0=[VP[0][0]+jx,VP[0][1]+jy], B0=[VP[2][0]+bx,VP[2][1]+by], CJ=[PG+EPP/2+RB*.98,690], CB=[PD-EPP/2-RB*.98,560], J=vole(T,t1,J0,CJ,[330,560],[330,884]), B=vole(T,t2,B0,CB,[700,360],[450,884]), libre=1;
    const lj=T<t1-.5?lumGF(T,tJau,tEt-.2):0, lb=T<t1-.5?lumGF(T,tBle,tOuf-.2):0;
    if(!J) vitesseGB(c,...J0,RB,430,890,libre,T); if(!B) vitesseGB(c,...B0,RB,540,890,libre,T);
    ballonGB(c,...(J||[...J0,RB]),'jaune',T*.7+(T>t1?(T-t1)*4:0),lj); ballonGB(c,...(B||[...B0,RB]),'bleu',T*.7+(T>t2?(T-t2)*4:0),lb); pocGB(c,PG+EPP/2,CJ[1],(T-t1)/.6,60); pocGB(c,PD-EPP/2,CB[1],(T-t2)/.6,60);
    /* le ballon orange : il arrive, puis il est tenu entre les deux gants */
    let O=[...VP[1]]; if(tient(T)) O=[p.x+HB*EP*Math.sin(p.th),p.y-HB*EP*Math.cos(p.th)]; else { const u=passe(T,tC,tCa); O=[mel(VQ[1][0],VP[1][0],u),mel(900,VP[1][1],u)]; vitesseGB(c,...O,RB,650,890,1-passe(T,tCa-.3,tCa),T); }
    haloGB(c,...O,230,lumGF(T,tCa,tR0+.2)); pocGB(c,...O,(T-tCa)/.6,118); ballonGB(c,...O,RB,'orange',tient(T)?.4:.4-(tCa-T)*1.4);
    c.fillStyle='rgba(20,60,20,.28)'; c.beginPath(); c.ellipse(p.x+260*p.u*(1-p.v),SP+4,mel(100,190,p.u*(1-p.v)),16,0,0,7); c.fill(); }

  /* la carte : les mêmes ballons */
  const img=k=>{ const cv=document.createElement('canvas'); cv.width=330; cv.height=136; ballonGB(cv.getContext('2d'),165,68,62,k,.2); return `<img src="${cv.toDataURL()}" width="330" height="136" style="display:block">`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:tC,choix:['jaune','orange','bleu'].map((k,i)=>[img(k),noms[i]])});

  /* la miniature : Ti Margo de dos dans son but, trois ballons ; il ne tend aucune main */
  function photo(w,h,ech,cy,geste){ const vis=scene3d.children.map(o=>[o,o.visible]); for(const o of scene3d.children) if(!o.isLight) o.visible=false; racine.visible=true; const av=action; scene.ry=PI; scene.x=0; scene.y=0; scene.z=0; scene.taille=.9; scene.couper=true; scene.sansCrayon=true; action={nom:'photo',t:0,def:{d:1e9,f:(t,P)=>{ geste(P); P.qSway=0; }}}; pas(1/60); action=av; scene.couper=false; scene.ry=-.12;
    renderer.setPixelRatio(1); renderer.setSize(w,h,false); const a0=camera.aspect; camera.fov=16; camera.aspect=w/h; const d=h/(ech*2*Math.tan(8*PI/180)); camera.near=d*.2; camera.far=d*3; camera.position.set(0,cy,d); camera.lookAt(0,cy,0); camera.updateProjectionMatrix(); renderer.render(scene3d,camera); const cv=document.createElement('canvas'); cv.width=w; cv.height=h; cv.getContext('2d').drawImage(renderer.domElement,0,0); vis.forEach(([o,v])=>o.visible=v); camera.aspect=a0; return cv; }
  const TMD=photo(1000,560,100,2.1,P=>poserMains(P,PRET,PRET)), MI=document.createElement('canvas'); MI.width=1000; MI.height=560; { const c=MI.getContext('2d'); c.save(); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.scale(1000/1080,1000/1080); c.translate(0,-330); FP(c); c.restore(); ballonGB(c,170,150,88,'jaune',.2); ballonGB(c,500,100,88,'bleu',.5); ballonGB(c,830,150,88,'orange',.9); c.drawImage(TMD,0,56); c.restore(); }
  miniShortGS(outils,q-.3,`Quel ballon est${NBSP}à${NBSP}droite${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image width="1000" height="560" href="${MI.toDataURL()}"/></svg>`);

  return { clips,FIN,titre:'Le gardien de but',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,tC,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,tC]],f,plein,
      geste:(P,T)=>{ const pas2=.05*Math.sin(T*5.2);
        if(T<q){ /* il salue, montre son but, puis se prépare : un petit pas à droite, un petit pas à gauche */ const s=passe(T,acc,acc+.45)*(1-passe(T,tAuj-.35,tAuj+.15)), l=passe(T,tGar-.2,tGar+.4)*(1-passe(T,tDerr-.5,tDerr+.1)), n=passe(T,tPers-.2,tPers+.3); const d=mP(mP(PRET,SALUTG,s),LARGE,Math.max(l,n)); d[2]+=s*.35*Math.sin(T*11); poserMains(P,d,mP(PRET,LARGE,Math.max(l,n))); P.x+=0; scene.x+=n*.32*Math.sin((T-tPers)*4.2); P.hanche-=n*.05*Math.abs(Math.sin((T-tPers)*4.2)); P.sautY=n*.12*Math.abs(Math.sin((T-tPers)*4.2)); return true; }
        if(T<tC){ const u=T>=r?passe(T,tMain-.1,tMain+.5):0, d=mP(PRET,TENDU,u); d[0][1]+=.4*pas2; const g=mP(PRET,PRET,0); g[0][1]+=.4*pas2; poserMains(P,d,g); return true; }
        const p=plongeon(T), tn=mP(PRET,BAL_,p.u); poserMains(P,mP(mP(PRET,TENDU,T<tPlo-.1?1-passe(T,tC+.05,tPlo-.1):0),BAL_,p.u),tn); racine.rotation.z=p.th; scene.y=(SP-p.y)/EP; P.hanche-=.22*p.prep; P.qSway=.3*p.u*(1-p.v); const e=p.u*(1-p.v); P.pg.set(-.33-.12*e,-.0,.1); P.pd.set(.31+.3*e,.34*e,.04); if(T>tOuf) P.sautY=.1*Math.abs(Math.sin((T-tOuf)*5))*0; return true; }}) };
};
