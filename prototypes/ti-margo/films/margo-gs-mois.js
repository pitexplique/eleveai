/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 51 : « Le long sommeil du loir » (notion « Le temps », micro gs_temps_mois), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 51). Voix : manim/voix/margo-gs-mois-short.json.
   Tout le film en PLEIN ÉCRAN. La forêt sous la neige (hémisphère nord) ; un grand arbre et son creux ; dedans, un petit loir roulé en boule,
   sa queue touffue sur le nez, qui ronfle (il respire, de petites bulles montent). Ti Margo SEUL, bonnet et manteau, chuchote (le doigt sur la bouche).
   Question : en haut, l'arbre et le loir qui dort ; dessous, trois paysages, le même arbre : A le printemps (fleurs roses, petites feuilles),
   B l'automne (feuilles orange qui tombent), C l'été (grand soleil, arbre tout vert) → A. Aucun mot, aucun chiffre.
   Réponse : la neige fond, les fleurs arrivent ; puis, au printemps, le loir s'étire et bâille : « Bonjour, petit loir ! ».
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['mois']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':11.815,'01-question':16.695,'01b-reponse':18.85,'02-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const SOLG=1400, PQ=[24,382,740].map(x=>[x,622,316,300]), GQ=940;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tSalut=m0('Salut'), tChut=m0('Chut'), tArbre0=m0('arbre'), tLoir0=m0('loir'), tDort0=m0('dort'), tHiv0=m0("l'hiver"), tChange0=m0('changera');
  const mq=m('01-question'), tLoirQ=mq('loir'), tHivQ=mq("l'hiver"), tOrdre=mq("l'ordre"), noms=[mq('printemps'),mq("l'automne"),mq("l'été")];
  const mr=m('01b-reponse'), tHivR=mr("l'hiver"), tPrinR=mr('printemps'), tNeigeR=mr('neige'), tFond=mr('fond'), tFleurR=mr('fleurs'), tEteR=mr("l'été"), tAutR=mr("l'automne"), tAvant=mr('avant'), tDormir=mr('dormir'), tBonj=mr('Bonjour'), tPetit=mr('petit'), tLoir2=mr('loir',2);
  const finTitre=tChut-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tBonj-.3;

  /* ---------- outils (suffixe LO) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join(''); };
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=46; dessin(); c.restore(); };
  const lum=(T,t,d=1.05)=>lumGF(T,t-.05,t+d,.2,.3);
  const hasardLO=k=>{ const x=Math.sin(k*127.1+311.7)*43758.5453; return x-Math.floor(x); };

  /* ---------- l'arbre d'un paysage (le même que le paysage 51) : la base en (x, y), s ---------- */
  const H={neige:1,fleurs:0,jeunes:0,feuil:0,roux:0,tombe:0}, ETAT={printemps:{neige:0,fleurs:1,jeunes:1,feuil:0,roux:0,tombe:0},ete:{neige:0,fleurs:0,jeunes:0,feuil:1,roux:0,tombe:0},automne:{neige:0,fleurs:0,jeunes:0,feuil:.9,roux:1,tombe:1},hiver:H};
  const BR=[[-34,-300,-260,-520,36],[34,-330,268,-540,34],[-12,-370,-120,-720,30],[12,-370,126,-740,30],
    [-170,-445,-345,-560,18],[-205,-480,-215,-650,16],[175,-460,350,-585,18],[212,-500,232,-670,16],[-75,-560,-40,-800,15],[78,-580,40,-815,15],[-70,-262,-210,-340,18],[66,-282,196,-360,18]];
  const FEU=[[-255,-520,128],[-125,-650,150],[0,-735,150],[128,-650,150],[262,-530,128],[-305,-415,100],[305,-425,100],[-150,-468,132],[0,-545,160],[150,-468,132],[-62,-815,108],[82,-812,108],[0,-405,110]];
  const VERTS=['#2f9e44','#40c057','#37b24d'], ROUX=['#f76707','#fd7e14','#f59f00'], VB='#1b6e2d', RB='#a84300';
  const FLEURS=Array.from({length:44},(_,k)=>{ const [x,y,r]=FEU[k%FEU.length], a=hasardLO(k)*2*PI, d=Math.sqrt(hasardLO(k+50))*r*.82; return [x+Math.cos(a)*d,y+Math.sin(a)*d]; });
  const JEUNES=FEU.map(([x,y,r],k)=>[x+(hasardLO(k+9)-.5)*r*.5,y+(hasardLO(k+19)-.5)*r*.4,r*.42]);
  function fleurLO(c,x,y,r){ for(let k=0;k<5;k++){ const a=k*2*PI/5-PI/2; forme(c,'#fcc2d7','#d6336c',2.5,ell(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.52)); } forme(c,'#fff3bf','#f08c00',2,ell(x,y,r*.36)); }
  function feuilleLO(c,x,y,r,a,k='#fd7e14',b='#a84300'){ c.save(); c.translate(x,y); c.rotate(a); forme(c,k,b,2.5,d=>{ d.moveTo(-r,0); d.quadraticCurveTo(0,-r*.75,r,0); d.quadraticCurveTo(0,r*.75,-r,0); d.closePath(); }); c.strokeStyle=b; c.lineWidth=2; c.beginPath(); c.moveTo(-r*.8,0); c.lineTo(r*.8,0); c.stroke(); c.restore(); }
  function arbreLO(c,x,y,s,E,T){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
    forme(c,'rgba(40,40,30,.18)',null,0,ell(0,8,300,34));
    forme(c,'#8a5a2b','#4d2c12',7,d=>{ d.moveTo(-120,8); d.quadraticCurveTo(-72,-20,-64,-120); d.quadraticCurveTo(-56,-260,-44,-400); d.lineTo(44,-400); d.quadraticCurveTo(56,-260,64,-120); d.quadraticCurveTo(72,-20,120,8); d.quadraticCurveTo(0,-6,-120,8); d.closePath(); });
    for(const [x0,y0,x1,y1,w] of BR){ for(const [k,ww] of [['#4d2c12',w+10],['#8a5a2b',w]]){ c.strokeStyle=k; c.lineWidth=ww; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-50,x1,y1); c.stroke(); } }
    if(E.jeunes>.01){ for(const [fx,fy,fr] of JEUNES) forme(c,'#2f9e44',null,0,ell(fx,fy,fr+5)); JEUNES.forEach(([fx,fy,fr],k)=>forme(c,k%2?'#8ce99a':'#69db7c',null,0,ell(fx,fy,fr))); }
    if(E.feuil>.01){ const B=mix(VB,RB,E.roux); for(const [fx,fy,fr] of FEU) forme(c,B,null,0,ell(fx,fy,fr+7)); FEU.forEach(([fx,fy,fr],k)=>forme(c,mix(VERTS[k%3],ROUX[k%3],E.roux),null,0,ell(fx,fy,fr)));
      c.fillStyle='rgba(255,255,255,.16)'; for(const [fx,fy,fr] of FEU){ c.beginPath(); c.arc(fx-fr*.3,fy-fr*.32,fr*.38,0,7); c.fill(); }
      if(E.roux>.5) FEU.forEach(([fx,fy,fr],k)=>{ for(let i=0;i<3;i++){ const a=hasardLO(k*7+i)*6.28, d=fr*.55; feuilleLO(c,fx+Math.cos(a)*d,fy+Math.sin(a)*d,16,a,i%2?'#ffd43b':'#e8590c',RB); } }); }
    if(E.fleurs>.01) FLEURS.forEach(([fx,fy])=>fleurLO(c,fx,fy,17));
    if(E.tombe>.01){ for(let k=0;k<26;k++){ const u=hasardLO(k+300)*2-1; feuilleLO(c,u*250,-2+hasardLO(k+330)*14,17,hasardLO(k+360)*6,k%3?'#fd7e14':'#ffd43b',RB); }
      for(let k=0;k<12;k++){ const ph=(T*.32+hasardLO(k+200))%1, x0=(hasardLO(k+220)*2-1)*330, yy=-560+560*ph, xx=x0+40*Math.sin(T*2+k)+ph*40; c.save(); c.globalAlpha*=Math.min(1,(1-ph)*6,ph*8); feuilleLO(c,xx,yy,20,T*2.2+k,k%2?'#fd7e14':'#e8590c',RB); c.restore(); } }
    c.restore(); }
  /* un paysage dans son cadre : (x, y, w, h) ; sai ; l = la lueur ; pieds = les poteaux plantés jusqu'à yb */
  const CIEL={printemps:['#74c0fc','#d0ebff'],ete:['#228be6','#a5d8ff'],automne:['#8fb8de','#ffe3c2'],hiver:['#a9bdd1','#e3ebf3']}, SOLC={printemps:['#8ce99a','#69db7c'],ete:['#69db7c','#40c057'],automne:['#e0b46e','#c98d3f'],hiver:['#f8f9fa','#dde7f1']};
  function paysageLO(c,x,y,w,h,sai,T,{l=0,pieds=null,cadre=9}={}){ c.save(); c.lineJoin='round';
    if(pieds) for(const u of [.22,.78]) forme(c,'#8a5530','#4d2c12',5,boite(x+w*u-12,y+h-10,24,pieds-(y+h)+10,5));
    if(l>.01) halo(c,l,()=>forme(c,'#ffd43b',null,0,boite(x-16,y-16,w+32,h+32,30)));
    forme(c,'#8a5530','#4d2c12',5,boite(x-cadre,y-cadre,w+2*cadre,h+2*cadre,20));
    c.save(); c.beginPath(); c.roundRect(x,y,w,h,12); c.clip(); const yh=y+h*.8;
    let g=c.createLinearGradient(0,y,0,yh); g.addColorStop(0,CIEL[sai][0]); g.addColorStop(1,CIEL[sai][1]); c.fillStyle=g; c.fillRect(x,y,w,h);
    if(sai==='ete'){ const sx=x+w*.82, sy=y+h*.17, R=w*.1; c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=30; forme(c,'#ffd43b','#f08c00',4,ell(sx,sy,R)); c.restore(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*PI/5; c.beginPath(); c.moveTo(sx+Math.cos(a)*R*1.3,sy+Math.sin(a)*R*1.3); c.lineTo(sx+Math.cos(a)*R*1.75,sy+Math.sin(a)*R*1.75); c.stroke(); } }
    g=c.createLinearGradient(0,yh,0,y+h); g.addColorStop(0,SOLC[sai][0]); g.addColorStop(1,SOLC[sai][1]); c.fillStyle=g; c.fillRect(x,yh,w,h*.2+2);
    if(sai==='printemps') for(let k=0;k<6;k++) fleurLO(c,x+w*(.08+k*.17),yh+h*.1+(k%2)*h*.05,w*.024);
    const s=Math.min(w*.94/820,h*.8/920); arbreLO(c,x+w/2-(sai==='ete'?w*.08:0),yh+h*.1,s,ETAT[sai],T);
    c.restore(); if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); forme(c,null,'#ffd43b',8,boite(x-cadre/2,y-cadre/2,w+cadre,h+cadre,16)); c.restore(); } c.restore(); }

  /* ---------- LE LOIR : (x, y) le bas de son corps, s ; u = 0 roulé en boule (la queue sur le nez) → 1 assis, les bras levés ; b = le bâillement (0 → 1) ---------- */
  const GRIS='#a39282', GRISB='#5a4a3c', CLAIR='#e9ddd0';
  function loirLO(c,x,y,s,T,{u=0,b=0,bras=0,vague=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const re=1+.035*Math.sin(T*2.2)*(1-u);   /* il respire */
    /* la queue touffue : roulée sur le nez (u = 0), puis dressée derrière lui (u = 1) */
    const q0=[[100,-24],[150,-170],[-30,-160],[-142,-36]], q1=[[60,-20],[170,-40],[180,-210],[110,-280]], Q=q0.map((p,i)=>[mel(p[0],q1[i][0],u),mel(p[1],q1[i][1],u)]);
    const queue=()=>{ for(const [k,w] of [[GRISB,56],[GRIS,46],['#bcae9f',20]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(...Q[0]); c.bezierCurveTo(...Q[1],...Q[2],...Q[3]); c.stroke(); }
      c.fillStyle=GRISB; for(let i=0;i<9;i++){ const t=i/8, mt=1-t, px=mt*mt*mt*Q[0][0]+3*mt*mt*t*Q[1][0]+3*mt*t*t*Q[2][0]+t*t*t*Q[3][0], py=mt*mt*mt*Q[0][1]+3*mt*mt*t*Q[1][1]+3*mt*t*t*Q[2][1]+t*t*t*Q[3][1]; c.beginPath(); c.arc(px+(i%2?17:-17),py,4,0,7); c.fill(); } };
    if(u>.5) queue();
    /* le corps */
    const bx=mel(0,0,u), by=mel(-80,-110,u)*re, rx=mel(112,72,u), ry=mel(82,104,u)*re;
    forme(c,GRIS,GRISB,5,ell(bx,by,rx,ry)); forme(c,CLAIR,null,0,ell(bx+mel(-30,0,u),by+mel(26,16,u),rx*.6,ry*.62));
    /* les pattes de derrière */ for(const g of [-1,1]) forme(c,'#f1c9a8',GRISB,3,ell(bx+g*mel(40,40,u),-12,26,13));
    /* les bras : cachés dans la boule, puis levés pour s'étirer */
    if(u>.3){ for(const g of [-1,1]){ const a=g>0?Math.max(bras,vague):bras, w=g>0&&vague>.01&&bras<.5?Math.sin(T*9)*22*vague:0, sx=g*52, sy=by-ry*.45, hx=g*mel(34,96,a)+w, hy=mel(by-ry*.02,by-ry-130,a); for(const [k,w] of [[GRISB,30],[GRIS,22]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(hx,hy); c.stroke(); } forme(c,'#f1c9a8',GRISB,3,ell(hx,hy,14,12)); } }
    /* la tête : contre le ventre (u = 0), puis en haut */
    const hx=mel(-78,0,u), hy=mel(-58,by-ry-36,u), hr=58;
    for(const g of [-1,1]){ forme(c,GRIS,GRISB,4,ell(hx+g*40,hy-44,22,24)); forme(c,'#f3b6c4',null,0,ell(hx+g*40,hy-44,12,13)); }
    forme(c,GRIS,GRISB,5,ell(hx,hy,hr,hr*.9)); forme(c,CLAIR,null,0,ell(hx,hy+20,hr*.62,hr*.42));
    /* les yeux : fermés (deux arcs), puis grands ouverts, noirs */
    for(const g of [-1,1]){ const ex=hx+g*22, ey=hy-8;
      if(u<.6||b>.25){ c.strokeStyle='#2b1d12'; c.lineWidth=5; c.beginPath(); c.arc(ex,ey-4,11,.25,PI-.25); c.stroke(); }
      else { forme(c,'#111',null,0,ell(ex,ey,12,14)); forme(c,'#fff',null,0,ell(ex+4,ey-5,4)); } }
    forme(c,'#e06c8b','#7a2e3e',2.5,ell(hx,hy+12,9,7)); c.strokeStyle='#5a4a3c'; c.lineWidth=2.5; for(const g of [-1,1]) for(const d of [-6,4]){ c.beginPath(); c.moveTo(hx+g*14,hy+16+d*.4); c.lineTo(hx+g*48,hy+12+d); c.stroke(); }
    /* la bouche : un petit sourire, ou grande ouverte quand il bâille */
    if(b>.05){ forme(c,'#7a1f2e','#3d0d16',3,ell(hx,hy+36,14+8*b,6+18*b)); forme(c,'#e56a68',null,0,ell(hx,hy+40+8*b,9*b+4,5*b+2)); }
    else { c.strokeStyle='#3d0d16'; c.lineWidth=3; c.beginPath(); c.arc(hx,hy+24,10,.3,PI-.3); c.stroke(); }
    if(u<=.5) queue();
    c.restore(); }
  /* les petites bulles du ronflement, qui montent de son nez */
  function ronfleLO(c,x,y,T,a=1){ if(a<=.01) return; c.save(); for(let i=0;i<3;i++){ const ph=((T*.55)+i/3)%1; c.globalAlpha=a*Math.min(1,(1-ph)*3,ph*6); forme(c,'rgba(255,255,255,.85)','#74c0fc',3,ell(x+ph*40+12*Math.sin(T*3+i),y-ph*150,10+ph*16)); } c.restore(); }

  /* ---------- la forêt : l'hiver (neige) ou le printemps (fleurs) ; n = la neige (0 → 1) ---------- */
  function sapinLO(c,x,yb,h,neige){ const w=h*.5; forme(c,'#6b4423','#3d2410',4,boite(x-h*.045,yb-h*.12,h*.09,h*.13,4));
    for(let k=0;k<3;k++){ const t=yb-h*.1-k*h*.26, bb=h*.4, half=w/2*(1-k*.22); forme(c,'#2b6e4a','#164a30',4,d=>{ d.moveTo(x-half,t); d.lineTo(x,t-bb); d.lineTo(x+half,t); d.closePath(); });
      if(neige>.01){ c.save(); c.globalAlpha*=neige; forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(x,t-bb-2); d.lineTo(x+half*.36,t-bb*.58); d.quadraticCurveTo(x,t-bb*.48,x-half*.36,t-bb*.58); d.closePath(); }); c.restore(); } } }
  function foretLO(c,sai){ const hiv=sai==='hiver'; let g=c.createLinearGradient(0,0,0,SOLG); g.addColorStop(0,hiv?'#a9bdd1':'#74c0fc'); g.addColorStop(1,hiv?'#e3ebf3':'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,SOLG+10);
    if(!hiv){ c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=40; forme(c,'#ffe066','#f59f00',4,ell(150,170,62)); c.restore(); }
    c.fillStyle=hiv?'#f1f3f5':'#ffffff'; for(const [x,y,s] of [[300,120,.8],[930,230,.65]]){ for(const [dx,dy,rr] of [[-60,10,40],[-14,-12,54],[44,0,44],[86,14,30]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,rr*s,0,7); c.fill(); } }
    forme(c,hiv?'#e9eef5':'#b2f2bb',hiv?'#b8c6d6':'#69db7c',4,d=>{ d.moveTo(-10,SOLG); d.quadraticCurveTo(250,1120,560,1220); d.quadraticCurveTo(820,1130,1090,1210); d.lineTo(1090,SOLG+20); d.lineTo(-10,SOLG+20); d.closePath(); });
    for(const [x,h] of [[70,240],[200,190],[1000,250]]) sapinLO(c,x,SOLG+20,h,hiv?1:0);
    g=c.createLinearGradient(0,SOLG,0,1920); g.addColorStop(0,hiv?'#f8f9fa':'#8ce99a'); g.addColorStop(1,hiv?'#dde7f1':'#69db7c'); c.fillStyle=g; c.fillRect(0,SOLG+10,1080,520);
    if(!hiv) for(let k=0;k<22;k++) fleurLO(c,(k*157+40)%1060+10,SOLG+70+(k*83)%440,15);
    else { c.strokeStyle='rgba(120,160,200,.35)'; c.lineWidth=5; for(const y of [1520,1650,1790]){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(540,y-30,1080,y+10); c.stroke(); } } }
  const FORET={hiver:decorGF(c=>foretLO(c,'hiver'),true),printemps:decorGF(c=>foretLO(c,'printemps'),true)};
  function neigeTombe(c,T,a=1,{x0=0,w=1080,y0=0,h=1920}={}){ if(a<=.01) return; c.save(); c.globalAlpha*=a; c.fillStyle='rgba(255,255,255,.95)'; c.strokeStyle='rgba(120,150,190,.5)'; c.lineWidth=1.5;
    const n=Math.round(60*w*h/(1080*1920))+6; for(let k=0;k<n;k++){ const x=x0+(hasardLO(k)*w+Math.sin(T*.8+k)*22+T*10)%w, y=y0+(hasardLO(k+90)*h+T*(48+k%5*12))%h; c.beginPath(); c.arc(x,y,4+k%3*2,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- le grand arbre et son creux : x0, x1 le tronc, yb sa base ; (cx, cy, rx, ry) le creux ; n = la neige ; p = le printemps (fleurs, feuilles) ---------- */
  function grandArbre(c,{x0,x1,yb,cx,cy,rx,ry},n,p,{arriere=true}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const xm=(x0+x1)/2;
    /* les branches, en haut */ for(const [a,b,e,f,w] of [[x0+20,180,x0-260,40,46],[x1-20,240,x1+230,90,44],[x0+30,420,x0-200,330,30],[x1-30,470,x1+170,400,28]]){ for(const [k,ww] of [['#4d2c12',w+10],['#8a5a2b',w]]){ c.strokeStyle=k; c.lineWidth=ww; c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+e)/2,(b+f)/2-40,e,f); c.stroke(); }
      if(n>.01){ c.save(); c.globalAlpha*=n; c.fillStyle='#fff'; for(let k=1;k<=5;k++){ const u=k/6, mx=(a+e)/2, my=(b+f)/2-40, px=(1-u)*(1-u)*a+2*u*(1-u)*mx+u*u*e, py=(1-u)*(1-u)*b+2*u*(1-u)*my+u*u*f; c.beginPath(); c.ellipse(px,py-w*.5,w*.8,w*.4,0,0,7); c.fill(); } c.restore(); }
      if(p>.01){ c.save(); c.globalAlpha*=p; for(let k=1;k<=5;k++){ const u=k/6, mx=(a+e)/2, my=(b+f)/2-40, px=(1-u)*(1-u)*a+2*u*(1-u)*mx+u*u*e, py=(1-u)*(1-u)*b+2*u*(1-u)*my+u*u*f; forme(c,k%2?'#8ce99a':'#69db7c','#2f9e44',3,ell(px+8,py-w*.7,w*.7,w*.45,.5)); fleurLO(c,px-10,py-w*.6,15*Math.min(1,p*1.3)); } c.restore(); } }
    /* le tronc, coupé en haut par le cadre */ forme(c,'#8a5a2b','#4d2c12',7,d=>{ d.moveTo(x0,-20); d.lineTo(x0,yb-120); d.quadraticCurveTo(x0-10,yb-20,x0-90,yb+10); d.lineTo(x1+90,yb+10); d.quadraticCurveTo(x1+10,yb-20,x1,yb-120); d.lineTo(x1,-20); d.closePath(); });
    c.strokeStyle='rgba(77,44,18,.42)'; c.lineWidth=6; for(const [dx,a,b] of [[.22,40,cy-ry-40],[.8,80,cy-ry-60],[.3,cy+ry+50,yb-60],[.72,cy+ry+30,yb-90]]){ const xx=x0+(x1-x0)*dx; c.beginPath(); c.moveTo(xx,a); c.quadraticCurveTo(xx+12,(a+b)/2,xx-4,b); c.stroke(); }
    if(n>.01){ c.save(); c.globalAlpha*=n; forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(x0-110,yb+14); d.quadraticCurveTo(x0,yb-36,xm,yb-20); d.quadraticCurveTo(x1,yb-36,x1+110,yb+14); d.closePath(); }); c.restore(); }
    if(p>.01){ c.save(); c.globalAlpha*=p; for(let k=0;k<7;k++) fleurLO(c,x0-80+k*(x1-x0+160)/6,yb+8-(k%2)*16,20*Math.min(1,p*1.3)); c.restore(); }
    /* le creux : sombre au fond */ if(arriere){ forme(c,'#4d2c12','#2b1708',6,ell(cx,cy,rx+18,ry+18)); forme(c,'#2b1708',null,0,ell(cx,cy,rx,ry)); forme(c,'#3d2410',null,0,ell(cx,cy+ry*.35,rx*.86,ry*.5)); }
    c.restore(); }
  /* la lèvre du creux, DEVANT le loir */
  function levreLO(c,{cx,cy,rx,ry},n){ forme(c,'#8a5a2b','#4d2c12',6,d=>{ d.moveTo(cx-rx-20,cy+ry*.45); d.quadraticCurveTo(cx,cy+ry*1.12,cx+rx+20,cy+ry*.45); d.lineTo(cx+rx+22,cy+ry+20); d.quadraticCurveTo(cx,cy+ry+42,cx-rx-22,cy+ry+20); d.closePath(); });
    if(n>.01){ c.save(); c.globalAlpha*=n; forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(cx-rx-20,cy+ry*.45); d.quadraticCurveTo(cx,cy+ry*1.12,cx+rx+20,cy+ry*.45); d.quadraticCurveTo(cx,cy+ry*.92,cx-rx-20,cy+ry*.45); d.closePath(); }); c.restore(); } }

  /* ---------- l'accroche et la fin (plein écran) ---------- */
  const GA={x0:540,x1:920,yb:SOLG+30,cx:730,cy:960,rx:178,ry:138};
  function scenePlein(c,T,{hiver=true,u=0,b=0,bras=0,vague=0}={}){ (hiver?FORET.hiver:FORET.printemps)(c); grandArbre(c,GA,hiver?1:0,hiver?0:1);
    loirLO(c,GA.cx+8,GA.cy+GA.ry*.6,1.18,T,{u,b,bras,vague}); levreLO(c,GA,hiver?1:0);
    if(hiver){ ronfleLO(c,GA.cx-150,GA.cy-50,T); neigeTombe(c,T); } }

  /* ---------- la question : en haut l'arbre et le loir ; dessous, trois paysages ---------- */
  const GQA={x0:410,x1:710,yb:520,cx:560,cy:290,rx:124,ry:98};
  const FONDQ=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,540); g.addColorStop(0,'#a9bdd1'); g.addColorStop(1,'#e3ebf3'); c.fillStyle=g; c.fillRect(0,0,1080,540);
    for(const [x,h] of [[90,230],[230,180],[930,240],[1030,170]]) sapinLO(c,x,540,h,1);
    g=c.createLinearGradient(0,520,0,1920); g.addColorStop(0,'#f8f9fa'); g.addColorStop(1,'#dde7f1'); c.fillStyle=g; c.fillRect(0,520,1080,1400); forme(c,null,'#b8c6d6',4,d=>{ d.moveTo(0,522); d.lineTo(1080,522); }); },true);
  const FONDQP=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,540); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(0,0,1080,540);
    for(const [x,h] of [[90,230],[230,180],[930,240],[1030,170]]) sapinLO(c,x,540,h,0);
    g=c.createLinearGradient(0,520,0,1920); g.addColorStop(0,'#8ce99a'); g.addColorStop(1,'#69db7c'); c.fillStyle=g; c.fillRect(0,520,1080,1400); forme(c,null,'#40c057',4,d=>{ d.moveTo(0,522); d.lineTo(1080,522); }); },true);
  const SQ=['printemps','automne','ete'];
  const ptPast=([x,y])=>({type:'disque',x,y:y-63.7,t:0}), PS=PQ.map(([x,y,w])=>ptPast([x+w/2,y-58])), OP={dirs:[PI/2,PI/2,PI/2],r:40,ep:14};
  function sceneQ(c,T,enR){ const n=enR?1-passe(T,tFond-.15,tFond+1.6):1, p=enR?passe(T,tFleurR-.2,tFleurR+.5):0;
    FONDQ(c); if(1-n>.01){ c.save(); c.globalAlpha=1-n; FONDQP(c); c.restore(); }
    grandArbre(c,GQA,n,p); loirLO(c,GQA.cx+6,GQA.cy+GQA.ry*.6,.87,T,{}); levreLO(c,GQA,n); ronfleLO(c,GQA.cx-112,GQA.cy-40,T,.9);
    if(p>.01){ c.save(); c.globalAlpha=p; for(let k=0;k<9;k++) fleurLO(c,40+k*125,560+(k%2)*24,20*Math.min(1,p*1.2)); c.restore(); }
    neigeTombe(c,T,n,{y0:0,h:560});
    const L=enR?[Math.max(lumGF(T,K.Qs[0][3]-.05,1e9,.25),lum(T,tPrinR,1.4)),Math.max(lum(T,tAutR,1.4),lum(T,tDormir,.9)),lum(T,tEteR,1.4)]:noms.map(t=>lum(T,t));
    PQ.forEach((pp,i)=>paysageLO(c,...pp,SQ[i],T,{l:L[i],pieds:GQ+8}));
    K.pastilles(c,T,0,PS,OP); }

  /* ---------- le bonnet et le manteau de Ti Margo (3D), pour l'hiver ---------- */
  const grp=pa=>{ const g=new THREE.Group(); pa.add(g); g.visible=false; return g; };
  const ROUGE=toon(0xe03131);
  const manteau=grp(tronc); piece(manteau,new THREE.SphereGeometry(1,32,24,0,PI*2,0,Math.acos((.09-.54)/.7)).scale(.4,.7,.31),ROUGE,[0,.54,0]);
  piece(manteau,new THREE.TorusGeometry(.33,.045,8,30).rotateX(PI/2).scale(1.12,1,.84),toon(0xf8f9fa),[0,.1,0],CONTOUR_FIN); for(const y of [.32,.55,.78]) piece(manteau,new THREE.SphereGeometry(.04,12,8),toon(0xffd43b),[0,y,.31],CONTOUR_FIN);
  const bonnet=grp(tete); { const bb=new THREE.Group(); bb.position.set(0,.25,-.25); bb.rotation.x=-.5; bonnet.add(bb);
    piece(bb,new THREE.SphereGeometry(1,32,16,0,PI*2,0,PI/2).scale(.58,.5,.52),toon(0x1c7ed6)); piece(bb,new THREE.TorusGeometry(.56,.07,10,36).rotateX(PI/2).scale(1,1,.92),toon(0xffffff),[0,.02,0],CONTOUR_FIN);
    piece(bb,new THREE.SphereGeometry(.13,16,12),toon(0xffffff),[0,.52,0],CONTOUR_FIN); }
  const bretelles=tronc.children.filter(o=>o.material===C.sac), manches=[brasG,brasD].map(t=>({t,m:racine.children.find(x=>x.geometry===t.geo)}));
  const ventre=tronc.children.filter(o=>o.material===C.jaune), plis=tronc.children.filter(o=>o.geometry&&o.geometry.type==='TorusGeometry'&&o.material.color&&o.material.color.getHex()===0xb9a93a);
  function habille(hiv){ ventre.forEach(o=>o.visible=!hiv); plis.forEach(o=>o.visible=!hiv); manteau.visible=bonnet.visible=hiv; sac.visible=!hiv; bretelles.forEach(o=>o.visible=!hiv);
    for(const {t,m:mm} of manches){ if(mm) mm.material=hiv?ROUGE:C.vert; t.taches.forEach(o=>o.m.visible=!hiv); } }

  /* ---------- le film ---------- */
  const GRAND={x:262,sol:1790,ech:190,ry:.22}, PETIT={x:190,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=q&&T<finR?PETIT:{...GRAND,x:T<q?mel(-200,GRAND.x,passe(T,0,1.1)):GRAND.x,ry:T<q?mel(.95,GRAND.ry,passe(T,.9,1.3)):GRAND.ry};
  const tEt=tBonj+.05, tB0=tPetit-.25, tB1=tLoir2+.9;
  function dessiner(T){ const c=K.fond;
    if(T<q) scenePlein(c,T,{hiver:true});
    else if(T<finR) sceneQ(c,T,T>=r);
    else scenePlein(c,T,{hiver:false,u:passe(T,tEt,tEt+.9),b:Math.sin(PI*entreE(T,tB0,tB1)),bras:passe(T,tEt+.1,tEt+.8)*(1-passe(T,tB1+.1,tB1+.7)),vague:passe(T,f-.1,f+.3)}); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  /* chut : le doigt devant la bouche */
  const chut=P=>{ P.gesteD='index'; P.md.set(.12,2.62,1.02); P.cd.set(.62,1.85,.45); P.tetX=.06; P.regY=.1; };
  function geste(P,T,g){
    if(T<1.1){ pasMarche(P,T); return true; }
    if(T<q){ if(T>=tChut-.25&&T<tArbre0-.2) { chut(P); return true; } if(T>=tArbre0-.2&&T<tDort0+.6){ g.montre(); return true; } if(T>=tDort0+.6) { chut(P); return true; } return false; }
    if(T>=finR&&T<f){ if(T<tBonj+1.6){ g.salut(T-tBonj+.2,1.8); return true; } g.ouvre(); return true; }
    return false; }

  /* la carte : les mêmes paysages */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const CH=SQ.map((s,i)=>puce('loA'+i,d=>paysageLO(d,50,6,230,174,s,0,{cadre:6})));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CH.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR,choix:CH.map((s,i)=>[s,noms[i]])});
  /* la miniature : le loir qui dort dans son creux, sous la neige, et « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-180,-660); foretLO(c,'hiver');
      grandArbre(c,GA,1,0); loirLO(c,GA.cx+8,GA.cy+GA.ry*.6,1.18,0,{}); levreLO(c,GA,1); c.restore(); neigeTombe(c,3,1,{w:1000,h:560}); demandeCT(c,860,170,70,1); }
  miniShortGS(outils,q-.3,`Quelle saison${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,geste});
  return { clips,FIN,titre:'Le long sommeil du loir',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ habille(T<finR&&!window.MINI); joue(P,T,cam); if(window.MINI) scene.taille=.485; } };
};
