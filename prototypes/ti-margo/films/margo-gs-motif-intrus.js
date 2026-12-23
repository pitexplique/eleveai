/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 55 : « La ligne de la piscine » (notion « Les motifs », micro gs_motif_intrus), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md. Voix : manim/voix/margo-gs-motif-intrus-short.json.
   Tout le film en PLEIN ÉCRAN : une grande piscine vue d'un peu au-dessus. Ti Margo SEUL, bonnet de bain rouge et lunettes de natation, au bord ; une libellule rouge.
   Une ligne d'eau, une corde tendue d'un bord à l'autre, neuf gros flotteurs : bleu, jaune, jaune, bleu, VERT, jaune, bleu, jaune, jaune.
   Question : quel flotteur est l'intrus ? Choix posés sur la plage du fond : A le vert, B le bleu, C le jaune → A.
   Pendant la question, rien ne montre l'intrus. Réponse : le doigt avance de flotteur en flotteur au rythme de la voix et s'arrête sur le vert au mot « Stop » ;
   le vert plonge et remonte plus loin : c'était un ballon ! Le jaune de la plage saute à sa place. « Plouf » : Ti Margo saute dans l'eau, et dit au revoir dans la piscine.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre, aucune lettre dans le dessin.
   ============================================================ */
FILMS['motif-intrus']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.565,'01-question':18.235,'01b-reponse':20.05,'02-fin':3.14};
  /* ---------- les places (lues par les décors : déclarées avant le kit) ---------- */
  const EAU=[300,1240], BORD=22, YL=640, RF=50, XF=Array.from({length:9},(_,i)=>80+115*i), KF=['bleu','jaune','jaune','bleu','vert','jaune','bleu','jaune','jaune'];
  const XC=[210,520,830], YC=190, RC=72, CH=['vert','bleu','jaune'];
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPisc=m0('piscine'), tReg0=m0('Regarde'), tFlo0=m0('flotteurs'), tEau0=m0("l'eau"), tRang=m0('rangés'), tRegle0=m0('règle');
  const mq=m('01-question'), tBleuQ=mq('bleu'), tJauQ=mq('jaunes'), tRecQ=mq('recommence'), tQuel=mq('Quel'), noms=[mq('vert'),mq('bleu',2),mq('jaune')];
  const mr=m('01b-reponse'), W=[mr('bleu'),mr('jaune'),mr('jaune',2),mr('bleu',2),mr('vert')], tStop=mr('Stop'), tIci=mr('Ici'), tJauR=mr('jaune',3), tVertR=mr('vert',2), tIntr=mr("l'intrus"),
    tOh=mr('Oh'), tBallon=mr('ballon'), tBleus=mr('bleus'), tJaunes=mr('jaunes'), tPlace=mr('place'), tMaint=mr('maintenant'), tPlouf=mr('plouf');
  const finTitre=tPisc-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;
  const secoue=(T,t)=>T>t&&T<t+.9?13*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const finR=tOh-.2;

  /* ---------- une fausse toile qui écrit du SVG : la carte a exactement les mêmes dessins (suffixe PI) ---------- */
  function toileSvgPI(){ let M=[1,0,0,1,0,0], d='', tiret=''; const P=[], S=[], n=v=>+v.toFixed(2);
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

  /* ---------- un flotteur vu d'un peu au-dessus : (x, y) = son milieu ; r = le rayon ; l = lumière dorée ; rg = l'anneau rouge de l'intrus ; balle = il devient un ballon (0 → 1) ---------- */
  const COUL={bleu:['#1971c2','#0b3d91','#4dabf7'],jaune:['#ffd43b','#a86f00','#fff3bf'],vert:['#40c057','#1b6e2d','#8ce99a']};
  function flotteurPI(c,k,x,y,{r=RF,l=0,rg=0,alpha=1,balle=0,rot=0,ombre=true}={}){ if(alpha<=0||r<=0) return; const [f,b,cl]=COUL[k]; c.save(); c.translate(x,y); c.globalAlpha*=alpha; c.lineJoin='round';
    if(l>.02){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=20; c.beginPath(); c.arc(0,0,r+9,0,2*PI); c.stroke(); c.stroke(); c.restore(); }
    if(rg>.02){ c.save(); c.globalAlpha*=Math.min(1,rg); c.shadowColor='#e03131'; c.shadowBlur=30; c.strokeStyle='#ff6b6b'; c.lineWidth=11; c.beginPath(); c.arc(0,0,r+26,0,2*PI); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=6; c.stroke(); c.restore(); }
    if(ombre){ c.fillStyle='rgba(10,60,100,.28)'; c.beginPath(); c.ellipse(6,r*.62,r*.98,r*.42,0,0,2*PI); c.fill(); }
    c.rotate(rot); c.fillStyle=f; c.beginPath(); c.arc(0,0,r,0,2*PI); c.fill();
    if(balle<.5){ /* le flotteur : deux bourrelets, la corde qui passe au milieu */ c.globalAlpha*=1-balle*2; c.strokeStyle=b; c.globalAlpha*=.45; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*r*.42,0,r*.16,r*.92,0,0,2*PI); c.stroke(); } c.globalAlpha/=.45;
      c.fillStyle=cl; c.globalAlpha*=.55; c.beginPath(); c.ellipse(-r*.1,-r*.52,r*.5,r*.2,0,0,2*PI); c.fill(); c.globalAlpha/=.55; c.globalAlpha/=Math.max(.001,1-balle*2); }
    else { /* le ballon de plage : des quartiers blancs, une pastille blanche au milieu */ const v=balle*2-1; c.globalAlpha*=v; c.fillStyle='#fff';
      for(const a of [0,2*PI/3,4*PI/3]){ c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,a,a+PI/3); c.closePath(); c.fill(); } c.beginPath(); c.arc(0,0,r*.2,0,2*PI); c.fill(); c.strokeStyle=b; c.lineWidth=3; c.stroke(); c.globalAlpha/=Math.max(.001,v); }
    c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-r*.42,-r*.44,r*.2,r*.12,-.7,0,2*PI); c.fill();
    c.strokeStyle=b; c.lineWidth=6; c.beginPath(); c.arc(0,0,r,0,2*PI); c.stroke(); c.restore(); }

  /* ---------- la piscine ---------- */
  const PISCINE=decorGF(c=>{ /* le ciel, la haie, la plage du fond */ let g=c.createLinearGradient(0,0,0,90); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,90);
    c.fillStyle='#2f9e44'; c.fillRect(0,56,1080,44); c.beginPath(); for(let x=0;x<=1120;x+=46){ c.moveTo(x+30,62); c.arc(x,62,30,0,2*PI); } c.fill();
    const dalles=(y0,y1)=>{ c.fillStyle='#f1e3c6'; c.fillRect(0,y0,1080,y1-y0); c.strokeStyle='rgba(166,138,100,.45)'; c.lineWidth=3; for(let x=0;x<=1080;x+=120){ c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y1); c.stroke(); } for(let y=y0;y<=y1;y+=110){ c.beginPath(); c.moveTo(0,y); c.lineTo(1080,y); c.stroke(); } };
    dalles(96,EAU[0]); dalles(EAU[1],1920);
    c.save(); c.translate(930,1580); c.rotate(-.12); c.scale(.8,.8); c.fillStyle='rgba(120,90,50,.18)'; c.fillRect(-150,-232,320,480); const R=['#ff6b6b','#fff','#4dabf7','#fff'];
    for(let k=0;k<8;k++){ c.fillStyle=R[k%4]; c.fillRect(-160,-240+k*60,320,60); } c.strokeStyle='#c92a2a'; c.lineWidth=5; c.strokeRect(-160,-240,320,480); c.restore();
    for(const [x,y,a] of [[820,1850,-.2],[890,1862,.1]]){ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#fcc419'; c.strokeStyle='#a86f00'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,30,62,0,0,2*PI); c.fill(); c.stroke();
      c.strokeStyle='#e03131'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,-38); c.lineTo(-22,4); c.moveTo(0,-38); c.lineTo(22,4); c.stroke(); c.restore(); }
    /* l'eau : un dégradé, la ligne noire du fond, des reflets */ g=c.createLinearGradient(0,EAU[0],0,EAU[1]); g.addColorStop(0,'#66d9e8'); g.addColorStop(1,'#3bc9db'); c.fillStyle=g; c.fillRect(0,EAU[0],1080,EAU[1]-EAU[0]);
    c.fillStyle='rgba(11,61,145,.22)'; c.fillRect(110,1000,860,26); c.fillRect(110,980,26,66); c.fillRect(944,980,26,66);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<34;k++){ const x=(k*197)%1000+40, y=EAU[0]+40+(k*113)%(EAU[1]-EAU[0]-80); c.beginPath(); c.moveTo(x,y); c.bezierCurveTo(x+18,y-10,x+30,y+10,x+50,y); c.stroke(); }
    /* les margelles : le fond, les côtés, le bord devant */ c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.rect(-5,EAU[0]-14,1090,24); c.fill(); c.stroke();
    c.beginPath(); c.rect(-5,EAU[0],BORD+5,EAU[1]-EAU[0]); c.fill(); c.stroke(); c.beginPath(); c.rect(1080-BORD,EAU[0],BORD+5,EAU[1]-EAU[0]); c.fill(); c.stroke();
    c.fillStyle='rgba(10,60,100,.25)'; c.fillRect(0,EAU[1]-12,1080,12); c.fillStyle='#f8f9fa'; c.beginPath(); c.rect(-5,EAU[1],1090,26); c.fill(); c.stroke();
    /* la corde de la ligne d'eau, accrochée à deux anneaux */ for(const x of [BORD-2,1082-BORD]){ c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(x,YL,11,0,2*PI); c.fill(); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.moveTo(BORD,YL); c.lineTo(1080-BORD,YL); c.stroke(); c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.stroke(); },true);
  /* de petites vagues autour des flotteurs */
  const vague=(c,x,y,rr,a)=>{ if(a<=.02) return; c.save(); c.globalAlpha=a; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.ellipse(x,y,rr,rr*.45,0,0,2*PI); c.stroke(); c.restore(); };
  const flotte=(T,i)=>2.2*Math.sin(T*2.1+i*1.3);
  /* la libellule rouge, au-dessus de l'eau, en haut à droite */
  function libellulePI(c,T){ const x=960+18*Math.sin(T*.7), y=420+10*Math.sin(T*1.3); c.save(); c.translate(x,y); c.rotate(-.25+.05*Math.sin(T*.9)); c.lineJoin='round';
    const b=.5+.5*Math.abs(Math.sin(T*40)); c.fillStyle=`rgba(231,245,255,${.55+.25*b})`; c.strokeStyle='#5c7cfa'; c.lineWidth=2.5;
    for(const [g,a] of [[-1,-.35],[1,.35],[-1,.25],[1,-.25]]){ c.save(); c.rotate((g<0?PI:0)+a*b); c.beginPath(); c.ellipse(32,0,32,8,0,0,2*PI); c.fill(); c.stroke(); c.restore(); }
    c.fillStyle='#e03131'; c.strokeStyle='#8f1111'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-10,12,70,6); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-14,10,0,2*PI); c.fill(); c.stroke();
    c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*6,-18,4,0,2*PI); c.fill(); } c.restore(); }

  /* ---------- le doigt de Ti Margo : il avance de flotteur en flotteur, au rythme de la voix ; son bras est coupé net au bord de la piscine ---------- */
  const CADRE=[BORD,EAU[0],1080-2*BORD,EAU[1]-EAU[0]];
  function doigtSuit(c,T,xs,ts,yTip,tOut){ const en=1-passe(T,ts[0]-.9,ts[0]-.25), so=passe(T,tOut,tOut+.55); if(T<ts[0]-.9||so>=1) return;
    let j=0; while(j<ts.length-1&&T>=ts[j+1]-.32) j++; const v=j<ts.length-1?passe(T,ts[j+1]-.32,ts[j+1]-.04):0, x=mel(xs[j],xs[Math.min(j+1,xs.length-1)],v), hop=Math.sin(PI*v)*38;
    doigtGF(c,x,yTip+hop+620*(en+so),.95,PI/2,{qui:'margo',cadre:CADRE}); }
  function bullePI(c,x,y,rr,tx,ty,z,dessin){ if(z<=.02) return; const k=Math.min(1.1,z); c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5;
    for(const [u,q] of [[.2,9],[.45,14]]){ c.beginPath(); c.arc(mel(tx,x,u),mel(ty,y,u),q*k,0,7); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(x,y,rr*k,0,7); c.fill(); c.stroke(); c.translate(x,y); c.scale(k,k); dessin(c); c.restore(); }
  function cadrePI(c,j,l){ if(l<=.02) return; const x0=XF[3*j]-RF-22, x1=XF[3*j+2]+RF+22; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=28;
    for(const [k,w] of [['#e8590c',14],['#ffe34d',8]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(x0,YL-RF-26,x1-x0,2*RF+52,40); c.stroke(); c.shadowBlur=0; } c.restore(); }

  /* ---------- la réponse : le vert plonge et remonte en ballon ; le jaune de la plage saute dans la ligne ---------- */
  const tP0=tOh-.05, tP1=tP0+.5, tB0=tBallon-.25, tB1=tB0+.35, tJ0=tBallon+.35, tJ1=tJ0+.75, BX=800, BY=930;
  function ballon(c,T){ if(T<tB0) return; const u=passe(T,tB0,tB1), dx=60*passe(T,tB1,f+4), x=BX+dx, y=BY+4*Math.sin(T*2.2);
    vague(c,x,y+40,80+40*u,(1-u)*.9); vague(c,x,y+30,70,.5); flotteurPI(c,'vert',x,y,{r:62*u,balle:1,rot:.6*Math.sin(T*1.4)+dx*.03}); }
  function jauneSaute(c,T,l){ if(T<tJ0) return flotteurPI(c,'jaune',XC[2],YC,{r:RC,l}); if(T>=tJ1) return; const u=passe(T,tJ0,tJ1), x=mel(XC[2],XF[4],u), y=mel(YC,YL,u)-Math.sin(PI*u)*170;
    flotteurPI(c,'jaune',x,y,{r:mel(RC,RF,u),ombre:false}); }
  function ligne(c,T,{lum=()=>0,rg=0,sec=0,place4=null}={}){ KF.forEach((k,i)=>{ const y=YL+flotte(T,i); if(i===4&&place4) return place4(y); vague(c,XF[i],y+RF*.62,RF*1.05,.35); flotteurPI(c,k,XF[i]+(i===4?sec:0),y,{l:lum(i),rg:i===4?rg:0}); }); }

  /* ---------- Ti Margo : bonnet de bain et lunettes de natation (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.25,-.25); b.rotation.x=-.5; tete.add(b);
    piece(b,new THREE.SphereGeometry(1,32,16,0,PI*2,0,PI/2).scale(.6,.52,.54),toon(0xe03131)); piece(b,new THREE.TorusGeometry(.575,.05,10,36).rotateX(PI/2).scale(1,1,.92),toon(0xc92a2a),[0,.02,0],CONTOUR_FIN);
    const ORA=toon(0xff922b); for(const s of [-1,1]){ const o=new THREE.Group(); o.position.set(s*.3,.31,.32); o.rotation.y=s*.22; tete.add(o); piece(o,new THREE.TorusGeometry(.185,.042,10,32),ORA,[0,0,.13],CONTOUR_FIN); }
    piece(tete,new THREE.TorusGeometry(.5,.03,8,48).rotateX(PI/2).scale(1.05,1,.95),ORA,[0,.31,-.04],CONTOUR_FIN); }
  /* le calque DEVANT Ti Margo : l'eau qui le cache jusqu'à la taille, les éclaboussures */
  const toileAV=document.createElement('canvas'); toileAV.width=LARGEUR; toileAV.height=HAUTEUR; toileAV.style.cssText='position:fixed;left:0;top:0;z-index:2;pointer-events:none;'; document.body.append(toileAV); const av=toileAV.getContext('2d');
  const GRAND={x:400,sol:1800,ech:200,ry:.1}, PETIT={x:190,sol:1765,ech:145,ry:.14}, DANS={x:420,sol:1335,ech:150,ry:.05}, LIGNE_EAU=DANS.sol-1.68*DANS.ech;
  const tS0=tPlouf-.8, tS1=tPlouf-.02;
  const saut=T=>{ const u=passe(T,tS0,tS1); return {x:mel(PETIT.x,DANS.x,u),sol:mel(PETIT.sol,DANS.sol,u)-Math.sin(PI*u)*300,ech:mel(PETIT.ech,DANS.ech,u),ry:mel(PETIT.ry,DANS.ry,u)}; };
  const plein=T=>T<q?GRAND:T<tS0?PETIT:T<tS1?saut(T):DANS;
  function devant(T){ av.clearRect(0,0,LARGEUR,HAUTEUR); toileAV.style.display=window.MINI?'none':'block'; if(window.MINI||T<tS1-.05) return;
    /* l'eau recopiée devant lui, sous la ligne d'eau */ av.save(); av.beginPath(); av.rect(120,LIGNE_EAU+6*Math.sin(T*2.2),680,DANS.sol+60-LIGNE_EAU); av.clip(); PISCINE(av); av.restore();
    const x=DANS.x, y=LIGNE_EAU+6*Math.sin(T*2.2); for(let k=0;k<3;k++){ const u=((T-tS1)*.6+k/3)%1; vague(av,x,y,90+150*u,(1-u)*.8); }
    const e=entreE(T,tS1-.05,tS1+.9); if(e<1){ av.save(); av.fillStyle='#fff'; av.strokeStyle='#74c0fc'; av.lineWidth=3; for(let k=0;k<22;k++){ const a=-PI*(.04+.92*k/21), d=50+260*e, h=-260*Math.sin(PI*Math.min(1,e*1.2))*(.6+.4*Math.sin(k*1.7)); av.globalAlpha=1-e; av.beginPath(); av.arc(x+Math.cos(a)*d,y+Math.sin(a)*d*.35+h*(1-e)*.6,14+8*(k%3),0,2*PI); av.fill(); av.stroke(); } av.restore(); } }

  function dessiner(T){ const c=K.fond; PISCINE(c); libellulePI(c,T); devant(T);
    if(T<q){ ligne(c,T,{lum:i=>Math.max(lumGF(T,tFlo0+i*.12,tFlo0+.8+i*.12),lumGF(T,tRegle0,tRegle0+1))}); return; }
    const enR=T>=r, z=i=>T<q+.1+i*.15?0:zoom(T,q+.1+i*.15,.3);
    if(!enR){ cadrePI(c,0,lumGF(T,tRecQ,tQuel-.4,.3,.3)*.85); ligne(c,T,{lum:i=>i===0?lumGF(T,tBleuQ,tQuel-.4,.2,.3):i<3?lumGF(T,tJauQ,tQuel-.4,.2,.3):0});
      XC.forEach((x,i)=>{ const s=z(i); if(s>0) flotteurPI(c,CH[i],x,YC,{r:RC*Math.min(1,s),l:lumGF(T,noms[i],noms[i]+1.1)}); }); K.pastilles(c,T,0,disques,DIRS); return; }
    /* la réponse */ const lb=lumGF(T,tBleus-.05,1e9,.3), lj=lumGF(T,tJaunes-.05,1e9,.3), lp=lumGF(T,tPlace-.1,1e9,.4)*.85;
    for(let j=0;j<3;j++) cadrePI(c,j,j===0?Math.max(lumGF(T,W[2]+.25,tStop,.3,.3)*.85,lp):lp);
    const rg=lumGF(T,tStop-.05,tP0,.2,.25), sec=secoue(T,tStop)+secoue(T,tVertR);
    ligne(c,T,{lum:i=>Math.max(i<5?lumGF(T,W[i],W[i]+.9):0,KF[i]==='bleu'?lb:lj),rg,sec,place4:y=>{ const x=XF[4];
      if(T<tP1){ const u=passe(T,tP0,tP1); vague(c,x,y+RF*.4,RF*(1+1.2*u),u>0?(1-u)*.9:.35); flotteurPI(c,'vert',x+sec,y+16*u,{r:RF*(1-.65*u),alpha:1-u,l:lumGF(T,W[4],W[4]+.9),rg}); }
      if(T>=tJ1){ vague(c,x,y+RF*.62,RF*1.05,.35); flotteurPI(c,'jaune',x,y,{l:Math.max(lumGF(T,tJ1,tJ1+1.2),lj)}); } }});
    ballon(c,T);
    flotteurPI(c,'vert',XC[0],YC,{r:RC}); flotteurPI(c,'bleu',XC[1],YC,{r:RC}); jauneSaute(c,T,0);
    doigtSuit(c,T,XF.slice(0,5),W,YL+RF+8,tIci-.5);
    bullePI(c,XF[4]+150,455,74,XF[4]+30,YL-RF-10,T<tJauR-.1?0:zoom(T,tJauR-.1,.4)*(1-passe(T,tIntr+.5,tIntr+.8)),d=>flotteurPI(d,'jaune',0,0,{r:44,ombre:false}));
    if(T<finR) K.pastilles(c,T,0,disques,DIRS); }

  const disques=XC.map(x=>({type:'disque',x,y:YC,t:2*RC})), DIRS={dirs:[PI,PI,PI],ep:6};
  const svg=k=>{ const c=toileSvgPI(); flotteurPI(c,k,0,-4,{r:78,ombre:false}); return `<svg width="330" height="186" viewBox="-165 -93 330 186" style="display:block;overflow:visible">${c.svg()}</svg>`; };
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR,choix:CH.map((k,i)=>[svg(k),noms[i]])});
  /* la miniature : l'eau, la corde et les neuf flotteurs ; rien ne montre l'intrus */
  const cm=toileSvgPI(); cm.save(); cm.strokeStyle='#495057'; cm.lineWidth=12; cm.beginPath(); cm.moveTo(0,290); cm.lineTo(1000,290); cm.stroke(); cm.strokeStyle='#f8f9fa'; cm.lineWidth=6; cm.stroke(); cm.restore();
  KF.forEach((k,i)=>flotteurPI(cm,k,76+i*106,290,{r:46}));
  miniShortGS(outils,q-.3,`L'intrus${NBSP}?`,`<svg width="1000" height="500" viewBox="0 0 1000 500"><clipPath id="cadrePI"><rect width="1000" height="500" rx="40"/></clipPath><g clip-path="url(#cadrePI)"><rect width="1000" height="500" fill="#3bc9db"/><path d="M60 120 q 20 -12 40 0 M300 430 q 20 -12 40 0 M700 140 q 20 -12 40 0 M820 450 q 20 -12 40 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>${cm.svg()}</g></svg>`);
  return { clips,FIN,titre:'La ligne de la piscine',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T<q){ if(T>=tReg0-.2&&T<tRegle0+1){ g.montre(); return true; } return false; }
        if(T>=tS0-.3&&T<tS1){ const u=passe(T,tS0,tS1); P.gesteD='ouverte'; P.md.set(.5,mel(2.2,3.3,u),.3); P.mg.set(-.5,mel(2.2,3.3,u),.3); P.cd.set(.6,2.2,.1); P.cg.set(-.6,2.2,.1); P.pg.y=.25*Math.sin(PI*u); P.pd.y=.25*Math.sin(PI*u); P.jaw=.62; return true; }
        if(T>=tS1&&T<f){ g.fier(); scene.y+=.03*Math.sin(T*2.2); return true; } if(T>=tOh-.2&&T<tS0-.3){ g.oups(); return true; } return false; }}) };
};
