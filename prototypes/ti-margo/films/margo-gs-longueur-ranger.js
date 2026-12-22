/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 43 : « Les glaçons du toit » (notion « Grandeurs », micro gs_longueur_ranger), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 43). Voix : manim/voix/margo-gs-longueur-ranger-short.json.
   Tout le film en PLEIN ÉCRAN : un chalet sous la neige. Sous le grand toit (bord en EAVE), cinq places, du plus court au plus long : un escalier
   à l'envers ; la troisième est VIDE. Sous le petit auvent (bord en PORCH), les trois glaçons au choix, pendus eux aussi (jamais en l'air).
   Question : A bleu (juste entre ses deux voisins), B rose (plus court que le premier), C vert (plus long que le dernier) → A.
   À la réponse, un rouge-gorge prend le bleu par le haut (ses pattes serrent l'attache) : il descend, passe sous les glaçons, monte dans le trou.
   « Ploc » : un rayon de soleil, une goutte tombe du glaçon rose sur le nez de Ti Margo (dessinée PAR-DESSUS Ti Margo, calque local).
   Ti Margo seul, bonnet et moufles. Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-ranger']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':8.185,'01-question':19.025,'01b-reponse':17.68,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const EAVE=120, PORCH=306, WG=76, PL=[95,210,325,440,555], LP=[150,230,310,390,470], VIDE=2, CXC=[700,840,980], CH=[['bleu',310],['rose',95],['vert',550]], SOLN=1000;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tSalut=m0('Salut'), tFroid=m0('froid'), tReg0=m0('Regarde'), tGla0=m0('glaçons'), tEsc0=m0('escalier');
  const mq=m('01-question'), tGlaQ=mq('glaçons'), tCourtQ=mq('court'), tLongQ=mq('long'), tManq=mq('manque'), tTrou=mq('trou'), tVois=mq('voisins'), noms=['bleu','rose','vert'].map(w=>mq(w));
  const mr=m('01b-reponse'), tBleuR=mr('bleu'), tAvant=mr("d'avant"), tVoisR=mr('voisin'), tCourtR=mr('court'), tApres=mr("d'après"), tEscR=mr("L'escalier"), tRoseR=mr('rose'), tVertR=mr('vert'), tPloc=mr('Ploc'), tOh=mr('Oh'), tGoutte=mr('goutte');
  const finTitre=tSalut+.6, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tVertR+.85;

  /* ---------- outils (suffixe GT) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };

  /* un glaçon pendu : (x, y0) = son attache sous le bord du toit, L = sa longueur jusqu'à la pointe ; coul = 'glace' (transparent) ou un nom de COUL_GF */
  function glaconGT(c,x,y0,L,coul,{w=WG,lueur=0,alpha=1}={}){ if(alpha<=0) return; const [f,b]=coul==='glace'?['#d7f0ff','#3d86b8']:COUL_GF[coul]; c.save(); c.globalAlpha*=alpha; c.lineJoin='round';
    const n=18, P=[], Q=[]; for(let i=0;i<=n;i++){ const t=i/n, hw=w/2*Math.pow(1-t,.85), y=y0+t*L; P.push([x-hw*(1+.07*Math.sin(t*L/17)),y]); Q.push([x+hw*(1+.07*Math.sin(t*L/17+1.7)),y]); }
    const corps=d=>{ d.moveTo(x-w/2,y0-8); P.forEach(p=>d.lineTo(...p)); for(let i=n;i>=0;i--) d.lineTo(...Q[i]); d.lineTo(x+w/2,y0-8); d.closePath(); };
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=16; forme(c,null,'#ffd43b',16,corps); c.restore(); }
    const g=c.createLinearGradient(x-w/2,0,x+w/2,0); if(coul==='glace'){ g.addColorStop(0,'#b9e3fb'); g.addColorStop(.35,'#ffffff'); g.addColorStop(1,'#9ccff0'); } else { g.addColorStop(0,mix(f,b,.25)); g.addColorStop(.35,mix(f,'#ffffff',.55)); g.addColorStop(1,mix(f,b,.35)); }
    forme(c,g,b,4,corps); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(3,w*.08); c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.18,y0+6); c.quadraticCurveTo(x-w*.14,y0+L*.35,x-w*.04,y0+L*.62); c.stroke(); c.restore(); }
  /* l'escalier à l'envers : une ligne d'or en marches sous les pointes (ids = les places, côte à côte) */
  function escalierGT(c,ids,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.lineJoin='miter'; c.lineCap='round'; c.shadowColor='#ff9d00'; c.shadowBlur=22;
    const P=[[PL[ids[0]]-WG/2-12,EAVE+14]]; ids.forEach(i=>{ const y=EAVE+LP[i]+16; P.push([PL[i]-WG/2-12,y],[PL[i]+WG/2+12,y]); });
    for(const [k,e] of [['#e8590c',17],['#ffe34d',10]]){ c.strokeStyle=k; c.lineWidth=e; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); } c.restore(); }
  /* la place vide : un rond pointillé sous le bord du toit */
  function videGT(c,l,T){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=20; c.strokeStyle='#ffd43b'; c.lineWidth=9; c.setLineDash([14,10]); c.lineDashOffset=-T*30; c.beginPath(); c.arc(PL[VIDE],EAVE+40,42,0,7); c.stroke(); c.restore(); }
  function repereGT(c,xa,xb,y,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#212529'; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(xa,y); c.lineTo(xb,y); c.stroke(); c.restore(); }
  /* un rouge-gorge : ses pattes en (x, y) (elles serrent le haut du glaçon) ; dir = 1 il regarde à gauche, -1 à droite ; T fait battre ses ailes */
  function oiseauGT(c,x,y,T,dir=1){ c.save(); c.translate(x,y); c.scale(dir,1); c.lineJoin='round'; c.lineCap='round';
    c.strokeStyle='#5c3a1a'; c.lineWidth=5; for(const u of [-9,9]){ c.beginPath(); c.moveTo(u,-22); c.lineTo(u,2); c.moveTo(u-7,2); c.lineTo(u+7,2); c.stroke(); }
    forme(c,'#8a5a32','#4a2c14',4,d=>{ d.moveTo(34,-46); d.lineTo(84,-70); d.lineTo(86,-50); d.closePath(); });
    forme(c,'#9c6a3c','#4a2c14',4,ell(4,-44,46,30,-.08)); forme(c,'#ff7a2e','#b54708',3,ell(-18,-38,28,24));
    forme(c,'#9c6a3c','#4a2c14',4,ell(-36,-74,26)); forme(c,'#ff7a2e',null,0,ell(-42,-62,16,12)); forme(c,'#212529',null,0,ell(-44,-80,5)); forme(c,'#fff',null,0,ell(-45.5,-82,1.8));
    forme(c,'#f59f00','#7a4300',3,d=>{ d.moveTo(-58,-78); d.lineTo(-78,-72); d.lineTo(-58,-66); d.closePath(); });
    c.save(); c.translate(14,-52); c.rotate(-.5+.75*Math.sin(T*26)); forme(c,'#7a4a22','#4a2c14',4,ell(26,0,34,15)); c.restore(); c.restore(); }

  /* ---------- le décor : le ciel, la montagne, le chalet, ses deux toits, le poteau de l'auvent, la neige ---------- */
  function decorGT(c){ let g=c.createLinearGradient(0,0,0,1000); g.addColorStop(0,'#8fbbe6'); g.addColorStop(1,'#dcebf7'); c.fillStyle=g; c.fillRect(0,0,1080,1000);
    forme(c,'#f1f6fb','#9fb7cf',4,d=>{ d.moveTo(600,260); d.lineTo(760,150); d.lineTo(840,196); d.lineTo(940,118); d.lineTo(1080,214); d.lineTo(1080,260); d.closePath(); });
    /* le mur de rondins */ g=c.createLinearGradient(0,110,0,1000); g.addColorStop(0,'#b5804c'); g.addColorStop(1,'#9c6a3a'); c.fillStyle=g; c.beginPath(); c.moveTo(0,110); c.lineTo(640,110); c.lineTo(640,300); c.lineTo(1080,300); c.lineTo(1080,1000); c.lineTo(0,1000); c.closePath(); c.fill();
    c.strokeStyle='#6b4220'; c.lineWidth=4; for(let y=150;y<1000;y+=48){ const x0=y<300?0:0, x1=y<300?640:1080; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); } c.strokeStyle='rgba(255,230,190,.35)'; c.lineWidth=3; for(let y=136;y<1000;y+=48){ c.beginPath(); c.moveTo(0,y); c.lineTo(y<300?640:1080,y); c.stroke(); }
    c.fillStyle='rgba(40,25,10,.2)'; c.fillRect(640,300,440,700);
    /* la fenêtre */ forme(c,'#f8f1e3','#5c3317',6,boite(140,650,320,250,10)); g=c.createLinearGradient(0,670,0,880); g.addColorStop(0,'#fff3bf'); g.addColorStop(1,'#ffd8a8'); forme(c,g,'#5c3317',4,boite(160,670,280,210,6)); c.fillStyle='#f8f1e3'; c.fillRect(293,670,14,210); c.fillRect(160,768,280,14);
    forme(c,'#ffffff','#a8c5da',4,d=>{ d.moveTo(128,900); d.quadraticCurveTo(300,884,472,900); d.lineTo(472,918); d.lineTo(128,918); d.closePath(); });
    /* le grand toit : la neige, la planche du bord */ forme(c,'#5c3317','#2b1708',5,boite(-10,90,662,32,4)); forme(c,'#ffffff','#a8c5da',5,d=>{ d.moveTo(-10,0); d.lineTo(650,0); d.lineTo(664,40); d.quadraticCurveTo(668,92,636,96); d.quadraticCurveTo(560,104,480,92); d.quadraticCurveTo(380,100,300,92); d.quadraticCurveTo(200,104,100,92); d.quadraticCurveTo(40,98,-10,94); d.closePath(); });
    c.strokeStyle='rgba(150,185,215,.6)'; c.lineWidth=5; for(const [a,b] of [[60,40],[300,30],[520,46]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+60,b-12,a+120,b); c.stroke(); }
    /* le petit auvent, son poteau */ forme(c,'#7a4a22','#3d230d',5,boite(1046,PORCH-4,32,SOLN-PORCH+20,4)); forme(c,'#5c3317','#2b1708',5,boite(628,PORCH-28,470,30,4));
    forme(c,'#ffffff','#a8c5da',5,d=>{ d.moveTo(626,280); d.lineTo(632,240); d.quadraticCurveTo(760,214,900,226); d.quadraticCurveTo(1000,218,1100,228); d.lineTo(1100,282); d.quadraticCurveTo(980,290,860,282); d.quadraticCurveTo(740,290,626,280); d.closePath(); });
    /* la neige par terre */ g=c.createLinearGradient(0,980,0,1920); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#d6e8f5'); c.fillStyle=g; c.beginPath(); c.moveTo(0,1000); c.quadraticCurveTo(200,966,420,992); c.quadraticCurveTo(700,1016,1080,984); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill(); c.strokeStyle='#a8c5da'; c.lineWidth=5; c.beginPath(); c.moveTo(0,1000); c.quadraticCurveTo(200,966,420,992); c.quadraticCurveTo(700,1016,1080,984); c.stroke();
    c.strokeStyle='rgba(150,185,215,.5)'; c.lineWidth=5; c.lineCap='round'; for(const [x,y] of [[120,1300],[700,1220],[300,1640],[900,1780],[560,1880],[80,1820]]){ c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+60,y-14,x+130,y); c.stroke(); }
    /* un sapin, à gauche */ forme(c,'#6b4220',null,0,boite(96,1430,36,90,4)); for(const [y,w] of [[1180,90],[1280,130],[1380,170]]) forme(c,'#2f7a3a','#1b4d24',5,d=>{ d.moveTo(114,y-110); d.lineTo(114+w,y+60); d.lineTo(114-w,y+60); d.closePath(); });
    for(const [y,w] of [[1180,90],[1280,130],[1380,170]]) forme(c,'#ffffff',null,0,d=>{ d.moveTo(114,y-110); d.lineTo(114+w*.45,y-30); d.quadraticCurveTo(114,y-46,114-w*.45,y-30); d.closePath(); }); }
  const DECOR=decorGF(decorGT,true);
  function soleilGT(c,T,l){ const x=1000, y=80, R=52; c.save(); c.beginPath(); c.rect(640,0,440,228); c.clip(); const g=c.createRadialGradient(x,y,R*.4,x,y,R*3); g.addColorStop(0,`rgba(255,240,160,${.6+.4*l})`); g.addColorStop(1,'rgba(255,240,160,0)'); c.fillStyle=g; c.fillRect(x-R*3,y-R*3,R*6,R*6);
    forme(c,'#ffe066','#f59f00',6,ell(x,y,R)); c.restore();
    if(l>.01){ /* le rayon : du soleil au glaçon rose */ c.save(); c.globalAlpha=.55*l; const gr=c.createLinearGradient(x,y,CXC[1],PORCH+CH[1][1]); gr.addColorStop(0,'rgba(255,236,130,.95)'); gr.addColorStop(1,'rgba(255,236,130,.15)'); c.fillStyle=gr; c.beginPath(); c.moveTo(x-30,y+30); c.lineTo(x+30,y+40); c.lineTo(CXC[1]+40,PORCH+CH[1][1]+10); c.lineTo(CXC[1]-20,PORCH+CH[1][1]-10); c.closePath(); c.fill(); c.restore(); } }
  function neigeGT(c,T){ c.save(); c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<40;k++){ const x=(k*277+Math.sin(T*.8+k)*26+T*12)%1100-10, y=(k*131+T*(40+k%5*10))%1960-20; c.beginPath(); c.arc(x,y,4+k%3*2,0,7); c.fill(); } c.restore(); }

  /* ---------- le bonnet et les moufles de Ti Margo (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.49,-.2); b.rotation.x=-.22; tete.add(b); piece(b,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2).scale(.6,.6,.54),toon(0x1c7ed6)); piece(b,new THREE.TorusGeometry(.58,.085,10,36).rotateX(Math.PI/2).scale(1,1,.92),toon(0xffffff),[0,.02,0],CONTOUR_FIN); piece(b,new THREE.SphereGeometry(.13,16,12),toon(0xffffff),[0,.66,0],CONTOUR_FIN);
    const R=toon(0xe03131); for(const M of [mainG,mainD]){ M.doigts.forEach(d=>{ d.visible=false; }); M.g.traverse(o=>{ if(o.material===C.vert) o.material=R; }); piece(M.g,new THREE.SphereGeometry(1,32,24).scale(.155,.23,.115),R,[0,.15,.01]); piece(M.g,new THREE.TorusGeometry(.115,.045,8,24).rotateX(Math.PI/2),toon(0xffffff),[0,-.1,0],CONTOUR_FIN); } }

  /* ---------- le calque PAR-DESSUS Ti Margo : la goutte ---------- */
  const dessus=document.createElement('canvas'); dessus.width=LARGEUR; dessus.height=HAUTEUR; dessus.style.cssText='position:fixed;left:0;top:0;z-index:3;pointer-events:none;'; document.body.append(dessus); const cd=dessus.getContext('2d');
  const nez=()=>{ const v=tete.localToWorld(new THREE.Vector3(0,.1,.8)).project(camera); return [(v.x+1)*LARGEUR/2,(1-v.y)*HAUTEUR/2]; };
  function goutteGT(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); forme(c,'#74c0fc','#1864ab',4,d=>{ d.moveTo(0,-30); d.quadraticCurveTo(18,-2,16,8); d.arc(0,8,16,0,PI); d.quadraticCurveTo(-18,-2,0,-30); d.closePath(); }); forme(c,'rgba(255,255,255,.85)',null,0,ell(-5,4,4,7,.3)); c.restore(); }
  const xR=CXC[1], yR=PORCH+CH[1][1], tg0=finR+.35, tg1=tPloc-.38;
  function goutte(T){ cd.clearRect(0,0,LARGEUR,HAUTEUR); if(window.MINI||T<tg0||T>=f) return;
    if(T<tg1){ const u=passe(T,tg0,tg1); goutteGT(cd,xR,yR+4+10*u,.5+.5*u); return; }
    const [nx,ny]=nez();
    if(T<tPloc){ const u=entreE(T,tg1,tPloc); goutteGT(cd,mel(xR,nx,u),mel(yR+14,ny-14,u*u)); return; }
    const u=entreE(T,tPloc,tPloc+.45); if(u<1){ cd.save(); cd.fillStyle='#74c0fc'; cd.strokeStyle='#1864ab'; cd.lineWidth=3; for(let k=0;k<6;k++){ const a=-PI*(.1+.8*k/5), d=20+60*u; cd.globalAlpha=1-u; cd.beginPath(); cd.arc(nx+Math.cos(a)*d,ny-6+Math.sin(a)*d+40*u*u,7,0,7); cd.fill(); cd.stroke(); } cd.restore(); }
    /* sur le nez : deux fois plus grosse ; elle gonfle puis dégonfle au mot « goutte » */
    goutteGT(cd,nx,ny-8,1.1*(1+.45*Math.sin(PI*passe(T,tGoutte-.15,tGoutte+.55)))); }

  /* ---------- le film ---------- */
  const F=CXC.map((x,i)=>({type:'disque',x,y:PORCH+CH[i][1],t:0})), O={dirs:[PI/2,PI/2,PI/2],r:40,ep:6};
  /* le bleu : par son attache (x, y0) ; le rouge-gorge le tient par le haut */
  /* [t, x, y, a] : a = l'inclinaison (le glaçon penche, sa pointe en avant à gauche) ; il passe sous la rangée, couché, sans jamais descendre vers la carte, puis se redresse en montant dans le trou */
  const tm0=tBleuR-.05, BL=[[tm0,CXC[0],PORCH,0],[tm0+.25,CXC[0],520,.8],[tm0+.42,640,565,.95],[tm0+.6,580,680,1.3],[tm0+.88,PL[VIDE],680,1.3],[tm0+1.1,PL[VIDE],470,.5],[tm0+1.3,PL[VIDE],260,.12],[tm0+1.45,PL[VIDE],EAVE,0]], tp=BL[BL.length-1][0], tv=tp+.15;
  /* le rouge-gorge : il arrive du ciel, prend le bleu par le haut, le porte, repart */
  const OIS=[[tm0-.75,1180,110],[tm0,CXC[0],PORCH-2]], OUT=[[tv,PL[VIDE],EAVE-2],[tv+.8,760,-140]];
  function rangee(c,T,{lum=[0,0,0,0,0]}={}){ PL.forEach((x,i)=>{ if(i!==VIDE) glaconGT(c,x,EAVE,LP[i],'glace',{lueur:lum[i]}); }); forme(c,'#d7f0ff','#3d86b8',3,ell(PL[VIDE],EAVE+2,12,7)); }
  function dessiner(T){ const c=K.fond; DECOR(c); soleilGT(c,T,T>=finR?passe(T,finR,finR+.5):0); goutte(T);
    if(T<q){ /* l'accroche */ const L=PL.map((_,i)=>lumGF(T,tGla0-.1+i*.14,tGla0+1+i*.14)); rangee(c,T,{lum:L}); CH.forEach(([k,Lc],i)=>glaconGT(c,CXC[i],PORCH,Lc,k)); const le=lumGF(T,tEsc0-.15); escalierGT(c,[0,1],le); escalierGT(c,[3,4],le); neigeGT(c,T); return; }
    if(T<r){ const lq=PL.map((_,i)=>Math.max(lumGF(T,tGlaQ-.1+i*.12,tGlaQ+.9+i*.12),i===0?lumGF(T,tCourtQ-.1,tCourtQ+.9):0,i===4?lumGF(T,tLongQ-.1,tLongQ+.9):0,i===1||i===3?lumGF(T,tVois-.15,tVois+1.1):0));
      rangee(c,T,{lum:lq}); videGT(c,Math.max(lumGF(T,tManq-.1,tManq+1.3),lumGF(T,tTrou-.1,tTrou+1.2)),T); CH.forEach(([k,Lc],i)=>glaconGT(c,CXC[i],PORCH,Lc,k,{lueur:lumGF(T,noms[i],noms[i]+1.05)})); K.pastilles(c,T,0,F,O); neigeGT(c,T); return; }
    /* la réponse */ const [bx,by]=kf(T,BL), pose=T>=tp, ba=kf(T,BL)[2], bt=[bx-CH[0][1]*Math.sin(ba),by+CH[0][1]*Math.cos(ba)], lb=Math.max(lumGF(T,tBleuR-.15,tm0+.1),lumGF(T,tp,tp+.6));
    const lav=lumGF(T,tAvant-.45,tCourtR-.2), lap=lumGF(T,tApres-.45,tEscR-.4), le=lumGF(T,tEscR-.15,finR-.1);
    rangee(c,T,{lum:[0,lav,0,lap,0]}); glaconGT(c,CXC[1],PORCH,CH[1][1],'rose',{lueur:lumGF(T,tRoseR-.1,tVertR-.4)}); glaconGT(c,CXC[2],PORCH,CH[2][1],'vert',{lueur:lumGF(T,tVertR-.1,finR)});
    c.save(); c.translate(bx,by); c.rotate(ba); glaconGT(c,0,0,CH[0][1],'bleu',{lueur:lb}); c.restore();
    if(T>=OIS[0][0]&&T<OUT[1][0]){ const [ox,oy]=T<tm0?kf(T,OIS):T<tv?[bx,by-2]:kf(T,OUT); oiseauGT(c,ox,oy,T,T<tv?1:-1); }
    if(pose){ repereGT(c,PL[1]-WG/2-10,PL[VIDE]+WG/2+24,EAVE+LP[1],lav); repereGT(c,PL[VIDE]-WG/2-10,PL[3]+WG/2+24,EAVE+LP[VIDE],lap); escalierGT(c,[0,1,2,3,4],le); }
    if(T<finR) K.pastilles(c,T,0,[{...F[0],x:bt[0],y:bt[1]},F[1],F[2]],O); neigeGT(c,T); }

  /* la carte : les mêmes glaçons, à la même échelle, pendus à un bout de toit */
  const css=document.createElement('style'), kc=166/550;
  const puce=(i,id)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); forme(d,'#5c3317','#2b1708',3,boite(105,2,120,14,3)); forme(d,'#ffffff','#a8c5da',3,boite(100,-6,130,12,5));
    const [k,L]=CH[i]; glaconGT(d,165,16,L*kc,k,{w:46}); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CARTE=[0,1,2].map(i=>puce(i,'gtA'+i)); document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CARTE.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR,choix:CARTE.map((s,i)=>[s,noms[i]])});
  /* la miniature : le chalet, la rangée avec son trou, les trois glaçons de l'auvent */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'), s=.6; c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.translate(500-540*s,10); c.scale(s,s); DECOR(c); rangee(c,0); CH.forEach(([k,Lc],i)=>glaconGT(c,CXC[i],PORCH,Lc,k)); }
  miniShortGS(outils,q-.3,`Quel glaçon${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const GRAND={x:830,sol:1770,ech:205,ry:-.18}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=finR||T<q?GRAND:PETIT;
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(T>=tFroid-.15&&T<tReg0-.25){ /* il a froid : les moufles serrées, il tremble */ const v=.02*Math.sin(T*48); P.md.set(.2+v,1.84,.5); P.cd.set(.7,1.36,.2); P.mg.set(-.2+v,1.78,.5); P.cg.set(-.7,1.36,.2); P.gesteD='poing'; P.tetZ=v*1.5; P.jaw=.2; return true; }
      if(T>=tReg0-.25&&T<q){ /* il lève la tête vers les glaçons */ g.ouvre(); P.tetX=-.24; P.regY=.4; return true; }
      if(T>=finR&&T<tPloc){ g.ouvre(); P.tetX=-.2; P.regY=.35; return true; }
      if(T>=tPloc&&T<f){ /* Ploc ! Oh… */ g.ouvre(); P.tetX=-.08; P.jaw=T>=tOh-.1&&T<tOh+.5?.7:P.jaw; return true; } return false; }});
  return { clips,FIN,titre:'Les glaçons du toit',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
