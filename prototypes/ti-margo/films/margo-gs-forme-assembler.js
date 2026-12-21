/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 36 : « Le pont des ours blancs » (notion « Les formes », micro gs_forme_assembler), 21/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-formes-reperes.md. Voix : manim/voix/margo-gs-forme-assembler-short.json.
   Tout le film en PLEIN ÉCRAN : la banquise, un pont de glace avec un trou ; le petit ours d'un côté, sa maman de l'autre. Ti Margo en bonnet et moufles.
   TAILLES EXACTES : le trou et le bloc bleu ont les MÊMES dimensions (HL × HH) ; le contour est dessiné À L'INTÉRIEUR ; aucun bloc ne grossit jamais (halo seulement).
   Question : « quel bloc remplit tout le trou ? » A blanc, trop court ; B bleu, debout, la bonne taille ; C vert, un triangle → B.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['forme-assembler']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.99,'01-question':15.195,'01b-reponse':19.33,'02-fin':3.14};
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.6});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tBrr=m0('Brrr'), tLe=m0('Le'), tOurs=m0('ours'), tRej=m0('rejoindre'), tMam=m0('maman'), tMais=m0('Mais'), tTrou=m0('trou');
  const mq=m('01-question'), tTrQ=mq('trou'), noms=['blanc','bleu','vert'].map(w=>mq(w));
  const mr=m('01b-reponse'), tCou=mr('couche'), tToc=mr('Toc'), tRem=mr('remplit'), tBla=mr('blanc'), tCrt=mr('court'), tVid=mr('vide'), tVer=mr('vert'), tTri=mr('triangle'), tFor=mr('forme'), tFin=mr('petit')-.2, tTrav=mr('traverse'), tGros=mr('gros');
  const finTitre=tLe-.25, tCam=tFin-.4, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les blocs (suffixe PO) : la forme exacte, le contour à l'intérieur ---------- */
  const W=8, chemPO=(c,F)=>{ c.beginPath(); pointsGF(F).forEach(([u,v],k)=>k?c.lineTo(u,v):c.moveTo(u,v)); c.closePath(); };
  function haloPO(c,F,l){ if(l<=.01) return; c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.globalAlpha*=Math.min(1,l); c.lineJoin='round'; c.shadowColor='#ff9500'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=28; chemPO(c,F); c.stroke(); c.stroke(); c.restore(); }
  function blocPO(c,F,coul,{lueur=0}={}){ const [f0,b0]=COUL_GF[coul]; haloPO(c,F,lueur); c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.fillStyle=f0; chemPO(c,F); c.fill(); c.clip(); const R=F.t; c.fillStyle=coul==='blanc'?'rgba(150,200,235,.45)':'rgba(255,255,255,.32)'; for(const [p,l] of [[-.26,.1],[-.1,.04],[.2,.07]]){ c.beginPath(); c.moveTo((p-.5)*R,R); c.lineTo((p-.5+l)*R,R); c.lineTo((p+.5+l)*R,-R); c.lineTo((p+.5)*R,-R); c.closePath(); c.fill(); }
    c.strokeStyle=b0; c.lineWidth=2*W; c.lineJoin='miter'; c.miterLimit=12; chemPO(c,F); c.stroke(); c.restore(); }
  function trouPO(c,F,{l=0,bord=0}={}){ haloPO(c,F,bord); c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.fillStyle='#173f63'; chemPO(c,F); c.fill(); c.clip(); c.save(); c.shadowColor='rgba(0,0,0,.8)'; c.shadowBlur=18; c.shadowOffsetX=6; c.shadowOffsetY=10; c.strokeStyle='#0c2740'; c.lineWidth=6; chemPO(c,F); c.stroke(); c.restore(); if(l>0){ c.globalAlpha*=l; c.fillStyle='#ffd43b'; chemPO(c,F); c.fill(); } c.restore(); }
  const pointsPO=(c,F,k,ep=7)=>{ c.save(); c.translate(F.x,F.y); c.rotate(F.a||0); c.strokeStyle=k; c.lineWidth=ep; c.setLineDash([16,12]); chemPO(c,F); c.stroke(); c.restore(); };
  let nSvg=0; const blocSvg=(F,coul,k)=>{ const [f0,b0]=COUL_GF[coul], id='po'+(++nSvg), P=pointsGF(F).map(p=>p.map(v=>+v.toFixed(2)).join(',')).join(' '), R=F.t, n=v=>+(v*R).toFixed(2), [bx,by]=boiteGF({...F,x:0,y:0});
    return `<svg width="330" height="186" viewBox="-165 -93 330 186" style="display:block;overflow:visible"><g transform="scale(${k}) translate(${-bx} ${-by}) rotate(${(F.a||0)*180/PI})"><clipPath id="${id}"><polygon points="${P}"/></clipPath><g clip-path="url(#${id})"><polygon points="${P}" fill="${f0}"/>${[[-.26,.1],[-.1,.04],[.2,.07]].map(([p,l])=>`<polygon points="${n(p-.5)},${n(1)} ${n(p-.5+l)},${n(1)} ${n(p+.5+l)},${n(-1)} ${n(p+.5)},${n(-1)}" fill="${coul==='blanc'?'#96c8eb':'#fff'}" fill-opacity="${coul==='blanc'?.45:.32}"/>`).join('')}<polygon points="${P}" fill="none" stroke="${b0}" stroke-width="${2*W}" stroke-miterlimit="12"/></g></g></svg>`; };

  /* ---------- les places : YT = le dessus du pont ; tout est décalé de DY vers le bas dans l'accroche et la fin ---------- */
  const YT=446, HL=320, HH=124, HR=HL/HH, DY=230, SOLB=950;
  const TROU={type:'rectangle',x:540,y:YT+HH/2,t:HL,r:HR,a:0};
  const BL=[['blanc',{type:'rectangle',x:165,y:SOLB-HH/2,t:200,r:200/HH,a:0}],['bleu',{type:'rectangle',x:540,y:SOLB-HL/2,t:HL,r:HR,a:PI/2}],['vert',{type:'triangle',x:885,y:SOLB-200/(2*Math.sqrt(3)),t:200,a:0}]];
  const COPA={...TROU,x:165-100+HL/2,y:SOLB-HH/2}, COPC={...TROU,x:885,y:SOLB-HH/2};   /* le trou, recopié derrière un mauvais bloc */

  /* ---------- la banquise ---------- */
  function banquise(c,dy){ let g=c.createLinearGradient(0,0,0,520+dy); g.addColorStop(0,'#3f7fd0'); g.addColorStop(.55,'#8fb6ec'); g.addColorStop(1,'#ffc79e'); c.fillStyle=g; c.fillRect(-400,-60,1900,620+dy);
    /* le grand soleil, bas sur l'horizon */ g=c.createRadialGradient(540,400+dy,60,540,400+dy,420); g.addColorStop(0,'rgba(255,240,190,.95)'); g.addColorStop(1,'rgba(255,240,190,0)'); c.fillStyle=g; c.fillRect(-400,-60,1900,620+dy); c.fillStyle='#ffe066'; c.beginPath(); c.arc(540,400+dy,96,0,7); c.fill();
    /* la mer */ g=c.createLinearGradient(0,520+dy,0,930+dy); g.addColorStop(0,'#5fa9dc'); g.addColorStop(1,'#1f6ba8'); c.fillStyle=g; c.fillRect(-400,520+dy,1900,440);
    /* des icebergs au loin */ for(const [x,s] of [[330,.8],[770,1]]){ c.fillStyle='#d7ecf8'; c.strokeStyle='#6f9fc4'; c.lineWidth=4; c.beginPath(); c.moveTo(x-80*s,700+dy); c.lineTo(x-52*s,652+dy); c.lineTo(x-10*s,664+dy); c.lineTo(x+20*s,640+dy); c.lineTo(x+76*s,700+dy); c.closePath(); c.fill(); c.stroke(); }
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<11;k++){ const x=190+(k*173)%680, y=722+(k*41)%150+dy; c.beginPath(); c.moveTo(x,y); c.lineTo(x+50+k%3*16,y); c.stroke(); }
    /* le pont : une grande arche de glace */ const pont=()=>{ c.beginPath(); c.moveTo(-420,YT+dy); c.lineTo(1500,YT+dy); c.lineTo(1500,960+dy); c.lineTo(955,960+dy); c.bezierCurveTo(930,720+dy,780,622+dy,540,622+dy); c.bezierCurveTo(300,622+dy,150,720+dy,125,960+dy); c.lineTo(-420,960+dy); c.closePath(); };
    g=c.createLinearGradient(0,YT+dy,0,960+dy); g.addColorStop(0,'#a5dbf4'); g.addColorStop(1,'#6fb7de'); c.fillStyle=g; pont(); c.fill(); c.save(); c.clip(); c.fillStyle='rgba(255,255,255,.3)'; for(const [x,w] of [[-120,50],[20,34],[190,60],[330,26],[760,40],[880,64],[1020,30],[1160,60]]){ c.beginPath(); c.moveTo(x,960+dy); c.lineTo(x+w,960+dy); c.lineTo(x+w+190,YT+dy); c.lineTo(x+190,YT+dy); c.closePath(); c.fill(); } c.restore();
    c.strokeStyle='#2b6a94'; c.lineWidth=9; c.lineJoin='round'; pont(); c.stroke();
    /* la glace, devant */ g=c.createLinearGradient(0,880+dy,0,1920); g.addColorStop(0,'#eef8fd'); g.addColorStop(.35,'#d3eaf6'); g.addColorStop(1,'#a9d2e9'); const bord=()=>{ c.moveTo(-420,898+dy); c.bezierCurveTo(-60,872+dy,160,908+dy,380,884+dy); c.bezierCurveTo(620,862+dy,840,908+dy,1500,880+dy); }; c.fillStyle=g; c.beginPath(); bord(); c.lineTo(1500,1960); c.lineTo(-420,1960); c.closePath(); c.fill(); c.strokeStyle='#5b9cc4'; c.lineWidth=8; c.beginPath(); bord(); c.stroke();
    c.strokeStyle='rgba(91,156,196,.45)'; c.lineWidth=5; for(const [x,y] of [[70,1240],[820,1180],[330,1770],[700,1840],[930,1660],[110,1560]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+70,y+26); c.lineTo(x+110,y+10); c.lineTo(x+180,y+44); c.stroke(); } }
  const VUE={0:decorGF(c=>banquise(c,0),true),1:decorGF(c=>banquise(c,DY),true)};
  function neige(c,T){ c.save(); c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<46;k++){ const x=(k*277+Math.sin(T*.8+k)*26+T*14)%1100-10, y=(k*131+T*(46+k%5*12))%1960-20; c.beginPath(); c.arc(x,y,4+k%3*2,0,7); c.fill(); } c.restore(); }

  /* ---------- les ours : d'abord le tour de toutes les parties, puis le blanc ---------- */
  const OE=1.15, TRAIT='#4a6076', POIL='#fffdf8', OMBRE='#d9e3ec';
  function corpsPO(c,parts,coul,ep=6){ const trace=p=>{ c.beginPath(); if(p.length===3) c.arc(...p,0,7); else c.ellipse(p[0],p[1],p[2],p[3],p[4]||0,0,7); }; c.strokeStyle=TRAIT; c.lineWidth=2*ep; for(const p of parts){ trace(p); c.stroke(); } c.fillStyle=coul; for(const p of parts){ trace(p); c.fill(); } }
  function pattePO(c,x0,y0,x1,y1,w,coul){ c.lineCap='round'; for(const [k,l] of [[TRAIT,w+12],[coul,w]]){ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); } }
  const oeilPO=(c,x,y,rr,ferme)=>{ if(ferme){ c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(x,y-3,rr*1.5,.3,PI-.3); c.stroke(); } else { c.fillStyle='#212529'; c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x+rr*.3,y-rr*.35,rr*.35,0,7); c.fill(); } };
  /* le petit ours, de profil, tourné vers la droite ; ph = la marche (0 = arrêté), penche = il baisse la tête, content = les yeux fermés */
  function petitOurs(c,x,y,{ph=null,penche=0,content=0}={}){ const s=v=>ph===null?0:Math.sin(ph+v), b=ph===null?0:-4*Math.abs(Math.sin(ph)); c.save(); c.translate(x,y); c.scale(OE,OE);
    pattePO(c,-44,-58+b,-44-20*s(0),-22,28,OMBRE); pattePO(c,34,-58+b,34+20*s(0),-22,28,OMBRE);
    c.save(); c.translate(0,b); corpsPO(c,[[-84,-92,12],[-14,-82,76,46]],POIL); c.restore();
    pattePO(c,-58,-56+b,-58+20*s(0),-22,30,POIL); pattePO(c,20,-56+b,20-20*s(0),-22,30,POIL); c.save(); c.translate(0,b); c.fillStyle=POIL; c.beginPath(); c.ellipse(-14,-82,73,43,0,0,7); c.fill(); c.restore();
    c.save(); c.translate(56,-108+b); c.rotate(.32*penche); corpsPO(c,[[-22,-38,14],[16,-41,14],[0,0,42],[36,11,24,17]],POIL); c.fillStyle='#ffc9d4'; for(const u of [-22,16]){ c.beginPath(); c.arc(u,-40,7,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.ellipse(55,5,8,6.5,0,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(40,14,10,.3,1.9); c.stroke(); oeilPO(c,13,-9,6,content); c.fillStyle='rgba(255,130,150,.4)'; c.beginPath(); c.arc(8,10,8,0,7); c.fill(); c.restore(); c.restore(); }
  /* la maman, assise, tournée vers la gauche ; bras = où va sa patte (repère de l'ours) */
  function mamanOurs(c,x,y,{bras=[-62,-60],content=0,derriere=false}={}){ c.save(); c.translate(x,y); c.scale(OE,OE); const B=()=>pattePO(c,-34,-150,bras[0],bras[1],40,POIL);
    corpsPO(c,[[104,-46,16],[24,-98,96,98],[-44,-24,54,24]],POIL); if(derriere) B();
    corpsPO(c,[[-66,-280,18],[0,-284,18],[-32,-226,60],[-84,-210,34,25]],POIL); c.fillStyle='#ffc9d4'; for(const u of [-66,0]){ c.beginPath(); c.arc(u,-281,9,0,7); c.fill(); } c.fillStyle='#212529'; c.beginPath(); c.ellipse(-112,-219,10,8,0,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(-90,-206,14,1.2,2.9); c.stroke(); oeilPO(c,-52,-238,7.5,content); c.fillStyle='rgba(255,130,150,.4)'; c.beginPath(); c.arc(-46,-210,11,0,7); c.fill();
    c.strokeStyle='rgba(74,96,118,.6)'; c.lineWidth=5; c.beginPath(); c.arc(52,-46,46,PI*.95,PI*1.75); c.stroke(); if(!derriere) B(); c.restore(); }
  function coeurPO(c,x,y,s,a){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); c.scale(s,s); c.fillStyle='#ff4d6d'; c.strokeStyle='#a4133c'; c.lineWidth=4; c.beginPath(); c.moveTo(0,22); c.bezierCurveTo(-40,-8,-22,-34,0,-14); c.bezierCurveTo(22,-34,40,-8,0,22); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function buee(c,x,y,T,t0,l,dir=1){ if(l<=0) return; c.save(); for(let i=0;i<3;i++){ const ph=((T-t0)*.8+i/3)%1; if(ph<0) continue; c.globalAlpha=l*.85*(1-ph); c.fillStyle='#fff'; c.beginPath(); c.arc(x+dir*ph*90,y-ph*46,14+ph*24,0,7); c.fill(); } c.restore(); }
  /* la corde et sa ventouse : elles descendent du ciel et portent le bloc bleu */
  function cordePO(c,x,y){ c.save(); for(const [k,w] of [['#5c3317',13],['#e0a458',7]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(x,-20); c.lineTo(x,y); c.stroke(); } c.fillStyle='#ff922b'; c.strokeStyle='#8a3d00'; c.lineWidth=5; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc078'; c.beginPath(); c.arc(x-6,y-6,8,0,7); c.fill(); c.restore(); }
  function toc(c,F,u){ if(u<=0||u>=1) return; c.save(); c.strokeStyle='#ffffff'; c.lineCap='round'; c.lineWidth=11*(1-.7*u); const x0=F.x-HL/2, y0=F.y-HH/2, d=24+26*u; for(const v of [.2,.5,.8]) for(const [y,g] of [[y0,-1],[y0+HH,1]]){ c.beginPath(); c.moveTo(x0+HL*v,y+g*d); c.lineTo(x0+HL*v,y+g*(d+24)); c.stroke(); } for(const [x,g] of [[x0,-1],[x0+HL,1]]){ c.beginPath(); c.moveTo(x+g*d,F.y); c.lineTo(x+g*(d+24),F.y); c.stroke(); } c.restore(); }

  /* ---------- le bonnet et les moufles de Ti Margo (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.49,-.2); b.rotation.x=-.22; tete.add(b); piece(b,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2).scale(.6,.6,.54),toon(0xe03131)); piece(b,new THREE.TorusGeometry(.58,.085,10,36).rotateX(Math.PI/2).scale(1,1,.92),toon(0xffffff),[0,.02,0],CONTOUR_FIN); piece(b,new THREE.SphereGeometry(.13,16,12),toon(0xffffff),[0,.66,0],CONTOUR_FIN);
    const R=toon(0xe03131); for(const M of [mainG,mainD]){ M.doigts.forEach(d=>{ d.visible=false; }); M.g.traverse(o=>{ if(o.material===C.vert) o.material=R; }); piece(M.g,ell(.155,.23,.115),R,[0,.15,.01]); piece(M.g,new THREE.TorusGeometry(.115,.045,8,24).rotateX(Math.PI/2),toon(0xffffff),[0,-.1,0],CONTOUR_FIN); } }

  /* ---------- le film ---------- */
  const XO=228, XF=716, GRAND={x:492,sol:1650,ech:205,ry:.06}, PETIT={x:206,sol:1690,ech:150,ry:.14};
  const O={dirs:[-PI/2,-2.6,-2.2],tourne:[0,1,0],ep:10};
  function dessiner(T){ const c=K.fond, grand=T<q||T>=tCam, dy=grand?DY:0; VUE[grand?1:0](c); neige(c,T); c.save(); c.translate(0,dy);
    if(T<q){ /* l'accroche */ trouPO(c,TROU,{bord:lumGF(T,tTrou-.1,1e9,.3)}); const u=passe(T,tLe-.2,tRej+.1), app=passe(T,tMam-.3,tMam+.2)-passe(T,tMais+.2,tMais+.8); mamanOurs(c,905,YT,{bras:[mel(-62,-128+10*Math.sin(T*8),app),mel(-60,-138+12*Math.sin(T*8+1),app)]}); petitOurs(c,mel(128,XO,u),YT,{ph:u>0&&u<1?u*7:null,penche:passe(T,tMais,tTrou)}); buee(c,mel(128,XO,u)+140,YT-118,T,tBrr,lumGF(T,tBrr,tBrr+1.8,.3,.5)); buee(c,764,YT-238,T,tBrr+.3,lumGF(T,tBrr+.3,tBrr+2,.3,.5),-1); c.restore();
      const lb=lumGF(T,tBrr-.1,tLe-.1,.3,.4); if(lb>0){ const v=tete.getWorldPosition(new THREE.Vector3()).project(camera); buee(c,(v.x+1)*540+105,(1-v.y)*960+30,T,tBrr,lb); } return; }
    if(T>=tCam){ /* le petit ours traverse, le gros câlin */ blocPO(c,TROU,'bleu'); const u=passe(T,tFin,tGros-.05), cal=T>=f?1:passe(T,tGros-.25,tGros+.3), x=mel(XO,XF,entreE(T,tFin,tGros-.05)); for(const i of [0,2]) blocPO(c,BL[i][1],BL[i][0]);
      mamanOurs(c,905,YT,{derriere:cal>.02,content:cal>.6,bras:[mel(-62,-196,cal),mel(-60,-112,cal)]}); petitOurs(c,x+3*cal*Math.sin(T*3),YT,{ph:u>0&&u<1?(T-tFin)*9:null,content:cal>.6});
      if(cal>.5) for(let k=0;k<3;k++){ const p=((T-tGros)*.38+k/3)%1; coeurPO(c,664+22*Math.sin(p*5+k*2),YT-225-p*150,.9+.3*(k%2),Math.min(1,p*5,(1-p)*3)); } c.restore(); return; }
    const enR=T>=r, B=BL[1][1], t0=tCou-.25, t1=tCou+.75, t3=tToc-.02, a=enR?passe(T,t0,t1):0, u=enR?passe(T,t1+.08,t3):0, pose=enR&&T>=t3, F={...B,a:PI/2*(1-a),y:mel(B.y,TROU.y,u)};
    trouPO(c,TROU,{bord:enR?0:lumGF(T,tTrQ-.5,tTrQ+1)}); mamanOurs(c,905,YT,{}); petitOurs(c,XO,YT,{penche:enR?1-passe(T,tToc,tToc+.5):1}); if(pose){ blocPO(c,TROU,'bleu',{lueur:Math.max(lumGF(T,t3,t3+.7),lumGF(T,tRem,tBla-.6))}); toc(c,TROU,(T-t3)/.5); }
    const ca=enR?passe(T,tCrt-.75,tCrt-.2):0, cc=enR?passe(T,tFor-.75,tFor-.3):0; c.save(); if(ca>0){ c.globalAlpha=ca; trouPO(c,COPA,{bord:Math.max(lumGF(T,tVid-.7,tVid-.1),lumGF(T,tVid+.15,tVer-.5))}); } if(cc>0){ c.globalAlpha=cc; trouPO(c,COPC); } c.restore();
    if(enR&&T>=t1+.08) pointsPO(c,{...B,t:HL-14,r:(HL-14)/(HH-14)},'#ffffff');
    const lu=i=>enR?0:lumGF(T,noms[i],noms[i]+1.1); blocPO(c,BL[0][1],'blanc',{lueur:enR?lumGF(T,tBla,tCrt-.8):lu(0)}); blocPO(c,BL[2][1],'vert',{lueur:enR?Math.max(lumGF(T,tVer,tVer+.4),lumGF(T,tTri,tFor-.8)):lu(2)}); if(cc>.5) pointsPO(c,COPC,'#ffffff',9);
    K.pastilles(c,T,0,BL.map((v,i)=>i===1?{...v[1],x:v[1].x-34}:v[1]),O);
    if(!pose) blocPO(c,F,'bleu',{lueur:lu(1)}); if(enR&&T<tToc+1.3) cordePO(c,540,mel(-60,F.y,passe(T,tCou-1.35,tCou-.35))-passe(T,tToc+.25,tToc+1.2)*(TROU.y+80));
    c.restore(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR:tCam,choix:BL.map(([k,F],i)=>[blocSvg(F,k,.55),noms[i]])});
  /* la miniature : le pont, le trou, les trois blocs, les deux ours */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.66; c.save(); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.translate(500-540*s,246-YT*s); c.scale(s,s); banquise(c,0); trouPO(c,TROU); mamanOurs(c,1020,YT); petitOurs(c,90,YT,{penche:1}); c.translate(0,-38); blocPO(c,{...BL[0][1],x:80},'blanc'); blocPO(c,BL[1][1],'bleu'); blocPO(c,{...BL[2][1],x:985},'vert'); c.restore(); }
  miniShortGS(outils,q-.3,`Quel bloc de glace${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const plein=T=>T>=tCam||T<q?GRAND:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,tCam]],f,plein,
    geste:(P,T,g)=>{ if(T>=tCam){ g.fier(); return true; } if(T>=tBrr-.15&&T<tLe-.2){ /* il a froid : les moufles serrées sur la poitrine, il tremble */ const v=.02*Math.sin(T*48); P.md.set(.2+v,1.84,.5); P.cd.set(.7,1.36,.2); P.mg.set(-.2+v,1.78,.5); P.cg.set(-.7,1.36,.2); P.gesteD='poing'; P.tetZ=v*1.5; P.jaw=.2; return true; } return false; }});
  return { clips,FIN,titre:'Le pont des ours blancs',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,tCam,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
