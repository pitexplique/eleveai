/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 57 : « Le goûter du panda » (notion « Les motifs », micro gs_motif_meme_regle), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-motifs.md (§ 57). Voix : manim/voix/margo-gs-motif-meme-regle-short.json.
   Tout le film en PLEIN ÉCRAN : une forêt de bambous, une clairière d'herbe vue d'un peu au-dessus. Ti Margo SEUL avec un panda géant.
   Le panda, assis en haut à droite, a rangé son goûter EN LIGNE, posé sur l'herbe : bambou, bambou, pomme (deux fois).
   Trois grandes feuilles couchées dans l'herbe, chacune avec une ligne de fleurs (violettes) et de cailloux (gris) posés dessus :
     A feuille jaune fleur, caillou, caillou (deux fois) ; B feuille rouge fleur, fleur, caillou (deux fois) ; C feuille bleue fleur, caillou (deux fois) → B.
   Réponse : les colonnes s'allument ensemble ; puis le panda croque une pomme de sa ligne (tenue dans sa patte), la repose,
   se met à quatre pattes, marche jusqu'à la feuille rouge et renifle une fleur.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['motif-meme-regle']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':9.03,'01-question':22.48,'01b-reponse':21.51,'02-fin':3.14};
  /* ---------- les places (lues par les décors : déclarées avant le kit) ---------- */
  const HOR=330, LX=[115,227,339,469,581,693], LY=410, YF=[545,712,879], PX=885, PS=1.1;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tPan0=m0('panda'), tRange=m0('range'), tLigne0=m0('ligne'), B0=[m0('Bambou'),m0('bambou',2),m0('pomme')];
  const mq=m('01-question'), W=[mq('bambou'),mq('bambou',2),mq('pomme'),mq('bambou',3),mq('bambou',4),mq('pomme',2)], tMoi=mq('Moi'), tFleurs=mq('fleurs'), tCaill=mq('cailloux'), tQuelle=mq('Quelle'), noms=[mq('jaune'),mq('rouge'),mq('bleue')];
  const mr=m('01b-reponse'), BR=[mr('bambou'),mr('bambou',2),mr('pomme')], FR=[mr('fleur'),mr('fleur',2),mr('caillou')], tPareils=mr('pareils'), tAutre=mr('autre'), tRegle=mr('règle'),
    tJaune=mr('jaune'), tUneF=mr('fleur',3), tDeuxC=mr('cailloux'), tBleue=mr('bleue'), tSeuleF=mr('fleur',4), tNon=mr('Non');
  const finTitre=tPan0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, zl=(T,t,d=.35)=>T<t?0:zoom(T,t,d);
  const secoue=(T,t)=>T>t&&T<t+.9?15*Math.sin((T-t)*24)*(1-(T-t)/.9):0;
  const finR=tNon-.2;
  /* la fin : le panda prend la dernière pomme, la croque, la repose ; puis il marche jusqu'à la feuille rouge et renifle une fleur */
  const tPr=tSeuleF+.35, tBouche=tPr+.35, tCroc=tPr+.68, tRepose=tPr+.95, tPose=tPr+1.3, tRentre=tPr+1.5, tDebout=tRentre+.05, tMarche=tDebout+.25, tArrive=tMarche+1.2, tNez=tArrive+.3;

  /* ---------- le goûter : bambou (vert, debout), pomme (rouge) ; la ligne de Ti Margo : fleur (violette), caillou (gris) ; (x, yb) = le point posé ---------- */
  const halo=(c,l,trace,ep=18)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=ep; c.lineJoin='round'; trace(); c.stroke(); c.stroke(); c.restore(); };
  const pale=(c,l,trace,ep=16)=>{ if(l<=.02) return; c.save(); c.globalAlpha*=Math.min(1,l)*.9; c.shadowColor='#4c6ef5'; c.shadowBlur=30; c.strokeStyle='rgba(116,143,252,.85)'; c.lineWidth=ep; c.lineJoin='round'; trace(); c.stroke(); c.restore(); };
  const ombreSol=(c,x,yb,rx)=>{ c.fillStyle='rgba(40,50,15,.3)'; c.beginPath(); c.ellipse(x+4,yb,rx,rx*.22,0,0,7); c.fill(); };
  function bambouPA(c,x,yb,s=1,{l=0}={}){ c.save(); c.translate(x,yb); c.scale(s,s); const w=38, h=122; halo(c,l,()=>{ c.beginPath(); c.roundRect(-w/2,-h,w,h,10); });
    ombreSol(c,0,0,30); c.fillStyle='#74b816'; c.strokeStyle='#2b5a0d'; c.lineWidth=4.5; c.beginPath(); c.roundRect(-w/2,-h,w,h,9); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.fillRect(-w/2+6,-h+8,7,h-16); c.strokeStyle='#2b5a0d'; c.lineWidth=5; for(const v of [-h/3,-h*2/3]){ c.beginPath(); c.moveTo(-w/2,v); c.quadraticCurveTo(0,v+6,w/2,v); c.stroke(); }
    c.fillStyle='#94d82d'; c.strokeStyle='#2b5a0d'; c.lineWidth=3.5; c.beginPath(); c.moveTo(w/2-2,-h*2/3-4); c.quadraticCurveTo(w/2+34,-h*2/3-34,w/2+46,-h*2/3-14); c.quadraticCurveTo(w/2+24,-h*2/3+4,w/2-2,-h*2/3-4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d8f5a2'; c.beginPath(); c.ellipse(0,-h,w/2-1,6,0,0,7); c.fill(); c.stroke(); c.restore(); }
  function pommePA(c,x,yb,s=1,{l=0,croque=0,ombre=true}={}){ c.save(); c.translate(x,yb); c.scale(s,s); const r=42, y=-r; const corps=()=>{ c.beginPath(); c.moveTo(0,y-r*.78); c.bezierCurveTo(r*.7,y-r*1.15,r*1.2,y-r*.3,r*.92,y+r*.45); c.bezierCurveTo(r*.7,y+r*1.02,r*.2,y+r*.98,0,y+r*.86); c.bezierCurveTo(-r*.2,y+r*.98,-r*.7,y+r*1.02,-r*.92,y+r*.45); c.bezierCurveTo(-r*1.2,y-r*.3,-r*.7,y-r*1.15,0,y-r*.78); c.closePath(); };
    halo(c,l,corps); if(ombre) ombreSol(c,0,0,34); c.fillStyle='#f03e3e'; c.strokeStyle='#8f1111'; c.lineWidth=4.5; corps(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-r*.42,y-r*.25,r*.16,r*.28,.4,0,7); c.fill();
    if(croque>0){ c.save(); corps(); c.clip(); c.fillStyle='#fff3bf'; c.strokeStyle='#e8c46a'; c.lineWidth=3; for(const [u,v] of [[r*.95,y-r*.1],[r*.85,y+r*.32]]){ c.beginPath(); c.arc(u,v,r*.32*croque,0,7); c.fill(); c.stroke(); } c.restore(); }
    c.strokeStyle='#5c3317'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,y-r*.72); c.quadraticCurveTo(2,y-r*1.05,8,y-r*1.2); c.stroke();
    c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.moveTo(6,y-r*1.06); c.quadraticCurveTo(26,y-r*1.42,44,y-r*1.12); c.quadraticCurveTo(24,y-r*.92,6,y-r*1.06); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  function fleurPA(c,x,yb,s=1,{l=0}={}){ c.save(); c.translate(x,yb); c.scale(s,s); const y=-34;
    halo(c,l,()=>{ c.beginPath(); c.arc(0,y,42,0,7); }); ombreSol(c,0,0,28);
    c.strokeStyle='#2b8a3e'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(4,y+30); c.quadraticCurveTo(10,y+20,4,y+6); c.stroke();
    c.fillStyle='#9775fa'; c.strokeStyle='#4a2aa8'; c.lineWidth=3.5; for(let k=0;k<6;k++){ const a=k*PI/3-PI/2; c.beginPath(); c.ellipse(Math.cos(a)*20,y+Math.sin(a)*20,18,12,a,0,7); c.fill(); c.stroke(); }
    c.fillStyle='#ffd43b'; c.strokeStyle='#a86f00'; c.lineWidth=3; c.beginPath(); c.arc(0,y,12,0,7); c.fill(); c.stroke(); c.restore(); }
  function caillouPA(c,x,yb,s=1,{l=0}={}){ c.save(); c.translate(x,yb); c.scale(s,s); const corps=()=>{ c.beginPath(); c.moveTo(-34,-6); c.quadraticCurveTo(-36,-40,-4,-42); c.quadraticCurveTo(32,-44,36,-14); c.quadraticCurveTo(38,4,0,3); c.quadraticCurveTo(-32,4,-34,-6); c.closePath(); };
    halo(c,l,corps); ombreSol(c,0,2,34); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=4.5; corps(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-12,-30,12,6,-.3,0,7); c.fill(); c.fillStyle='rgba(73,80,87,.35)'; for(const [u,v] of [[10,-14],[20,-26],[-18,-14]]){ c.beginPath(); c.arc(u,v,3,0,7); c.fill(); } c.restore(); }
  const OBJ={bambou:bambouPA,pomme:pommePA,fleur:fleurPA,caillou:caillouPA};
  const GOUTER=['bambou','bambou','pomme','bambou','bambou','pomme'];

  /* ---------- les trois grandes feuilles, couchées dans l'herbe (la pointe à droite, la queue à gauche) ---------- */
  const FEUILLES=[['#ffd43b','#a86f00','#e8b000'],['#ff6b6b','#c92a2a','#e03131'],['#4dabf7','#1864ab','#1c7ed6']];
  const LIGNES=[['fleur','caillou','caillou','fleur','caillou','caillou'],['fleur','fleur','caillou','fleur','fleur','caillou'],['fleur','caillou','fleur','caillou']];
  const colsF=n=>n===6?LX:[LX[0],LX[1],LX[3],LX[4]];
  function feuilleTrace(c,x0,x1,y,h){ c.beginPath(); c.moveTo(x0,y); c.bezierCurveTo(x0+60,y-h*.62,x1-200,y-h*.58,x1,y); c.bezierCurveTo(x1-200,y+h*.58,x0+60,y+h*.62,x0,y); c.closePath(); }
  function feuillePA(c,i,x0,x1,y,h,{l=0,pal=0,dx=0,lo=()=>0,alpha=1,z=1,s=1,xs=null}={}){ if(alpha<=.01||z<=0) return; const [f,b,n]=FEUILLES[i]; c.save(); c.globalAlpha*=alpha; c.translate(dx+(x0+x1)/2,y); c.scale(z,z); c.translate(-(x0+x1)/2,-y);
    halo(c,l,()=>feuilleTrace(c,x0-6,x1+8,y,h+14),16); pale(c,pal,()=>feuilleTrace(c,x0-5,x1+7,y,h+12),14);
    c.fillStyle='rgba(40,50,15,.25)'; feuilleTrace(c,x0+6,x1+8,y+9,h); c.fill();
    c.strokeStyle=b; c.lineWidth=12*s; c.lineCap='round'; c.beginPath(); c.moveTo(x0+4,y); c.quadraticCurveTo(x0-24*s,y+10*s,x0-40*s,y+30*s); c.stroke();
    c.fillStyle=f; c.strokeStyle=b; c.lineWidth=5*s; feuilleTrace(c,x0,x1,y,h); c.fill(); c.stroke();
    c.strokeStyle=n; c.lineWidth=4*s; c.beginPath(); c.moveTo(x0+10,y); c.lineTo(x1-20,y); for(let k=1;k<7;k++){ const u=x0+(x1-x0)*k/7.4; c.moveTo(u,y); c.lineTo(u+40*s,y-h*.34); c.moveTo(u,y); c.lineTo(u+40*s,y+h*.34); } c.stroke();
    const xx=xs||colsF(LIGNES[i].length); LIGNES[i].forEach((k,j)=>OBJ[k](c,xx[j],y+22*s,s,{l:lo(j)})); c.restore(); }
  const FX0=60, FX1=805, FH=128;

  /* ---------- le panda géant ---------- */
  const NOIR='#22252b', BLANC='#f8f9fa', GRISP='#ced4da';
  /* assis, de face : (x, yb) = le bas ; pg = la patte gauche (à gauche de l'écran) va au point [x, y] (ou null), bouche = 0 → 1 (il mâche) */
  function pandaAssis(c,T,x,yb,s,{pg=null,bouche=0,l=0,tete=0}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const X=u=>x+u*s, Y=v=>yb+v*s;
    if(l>.02){ c.save(); c.globalAlpha=Math.min(1,l)*.8; const g=c.createRadialGradient(X(0),Y(-170),30,X(0),Y(-170),260*s); g.addColorStop(0,'rgba(255,212,59,.9)'); g.addColorStop(1,'rgba(255,212,59,0)'); c.fillStyle=g; c.fillRect(X(-280),Y(-450),560*s,560*s); c.restore(); }
    ombreSol(c,x,yb,120*s);
    /* le corps blanc, la bande noire des épaules */ c.fillStyle=BLANC; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(X(0),Y(-118),105*s,118*s,0,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.ellipse(X(0),Y(-118),105*s,118*s,0,0,7); c.clip(); c.fillStyle=NOIR; c.beginPath(); c.ellipse(X(0),Y(-232),130*s,64*s,0,0,7); c.fill(); c.restore();
    /* les pattes arrière, assises, plantes vers nous */ for(const g of [-1,1]){ c.fillStyle=NOIR; c.beginPath(); c.ellipse(X(g*62),Y(-30),40*s,34*s,g*.2,0,7); c.fill(); c.fillStyle='#495057'; c.beginPath(); c.ellipse(X(g*66),Y(-30),20*s,16*s,0,0,7); c.fill(); for(const d of [-14,0,14]){ c.beginPath(); c.arc(X(g*66+d),Y(-54),5.5*s,0,7); c.fill(); } }
    /* la patte droite (à droite de l'écran), posée sur le ventre */ const patte=(sx,sy,hx,hy)=>{ c.strokeStyle=NOIR; c.lineWidth=46*s; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo((sx+hx)/2+(hx<sx?-10:10)*s,(sy+hy)/2,hx,hy); c.stroke(); c.fillStyle=NOIR; c.beginPath(); c.arc(hx,hy,27*s,0,7); c.fill(); };
    patte(X(78),Y(-176),X(48),Y(-96));
    /* la tête */ const ht=v=>Y(v)+3*Math.sin(T*1.7), tx=u=>X(u)+tete*20*s;
    for(const g of [-1,1]){ c.fillStyle=NOIR; c.beginPath(); c.arc(tx(g*58),ht(-318),27*s,0,7); c.fill(); }
    c.fillStyle=BLANC; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(tx(0),ht(-262),80*s,70*s,0,0,7); c.fill(); c.stroke();
    for(const g of [-1,1]){ c.fillStyle=NOIR; c.beginPath(); c.ellipse(tx(g*30),ht(-270),20*s,27*s,g*-.55,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(tx(g*30),ht(-274),8.5*s,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(tx(g*30-2),ht(-273),5*s,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(tx(g*30),ht(-276),1.8*s,0,7); c.fill(); }
    c.fillStyle=NOIR; c.beginPath(); c.ellipse(tx(0),ht(-238),13*s,9*s,0,0,7); c.fill();
    const o=bouche*(4+7*Math.abs(Math.sin(T*10))); c.strokeStyle=NOIR; c.lineWidth=4; if(o>.5){ c.fillStyle='#7a1f1f'; c.beginPath(); c.ellipse(tx(0),ht(-218),11*s,o*s,0,0,7); c.fill(); } else { c.beginPath(); c.moveTo(tx(0),ht(-230)); c.lineTo(tx(0),ht(-222)); c.moveTo(tx(-12),ht(-218)); c.quadraticCurveTo(tx(0),ht(-212),tx(0),ht(-222)); c.quadraticCurveTo(tx(0),ht(-212),tx(12),ht(-218)); c.stroke(); }
    c.fillStyle='rgba(255,140,160,.45)'; for(const g of [-1,1]){ c.beginPath(); c.arc(tx(g*52),ht(-236),9*s,0,7); c.fill(); }
    /* la patte gauche (à gauche de l'écran) : sur le ventre, ou elle va chercher quelque chose */
    patte(X(-78),Y(-176),...(pg||[X(-48),Y(-96)]));
    c.restore(); }
  /* à quatre pattes, de profil, la tête à gauche : (x, yb) = le sol sous le ventre ; ph = la marche ; nez = 0 → 1 (la tête descend renifler) */
  function pandaQuatre(c,T,x,yb,s,{ph=0,nez=0,ombre=true}={}){ c.save(); c.lineJoin='round'; c.lineCap='round'; const X=u=>x+u*s, Y=v=>yb+v*s;
    if(ombre) ombreSol(c,x,yb,150*s);
    const jambe=(u,a,loin)=>{ c.save(); c.translate(X(u),Y(-86)); c.rotate(a); c.fillStyle=loin?'#3b3f46':NOIR; c.beginPath(); c.roundRect(-20*s,0,40*s,90*s,16*s); c.fill(); c.restore(); };
    const p=Math.sin(ph), q=Math.cos(ph);
    jambe(-74,.32*p,true); jambe(70,-.32*p,true);
    c.fillStyle='#fff'; c.beginPath(); c.arc(X(124),Y(-132),18*s,0,7); c.fill(); c.strokeStyle='#495057'; c.lineWidth=4; c.stroke();
    c.fillStyle=BLANC; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(X(10),Y(-118),125*s,66*s,0,0,7); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.ellipse(X(10),Y(-118),125*s,66*s,0,0,7); c.clip(); c.fillStyle=NOIR; c.beginPath(); c.ellipse(X(-62),Y(-112),46*s,80*s,.15,0,7); c.fill(); c.restore();
    jambe(-50,-.32*p,false); jambe(92,.32*p,false);
    /* la tête : elle descend vers la fleur pour la renifler (le nez la touche par-dessus) ; le cou blanc la tient au corps */ const hx=X(mel(-128,-150,nez)), hy=Y(mel(-150,-15,nez))+2*q*(1-nez), a=mel(0,-.5,nez)+.05*Math.sin(T*9)*nez;
    c.strokeStyle='#495057'; c.lineWidth=72*s; c.beginPath(); c.moveTo(X(-60),Y(-128)); c.lineTo(hx+20*s,hy-6*s); c.stroke(); c.strokeStyle=BLANC; c.lineWidth=62*s; c.stroke();
    c.save(); c.beginPath(); c.ellipse(X(10),Y(-118),125*s,66*s,0,0,7); c.clip(); c.fillStyle=NOIR; c.beginPath(); c.ellipse(X(-62),Y(-112),46*s,80*s,.15,0,7); c.fill(); c.restore();
    c.save(); c.translate(hx,hy); c.rotate(a); c.fillStyle=NOIR; c.beginPath(); c.arc(30*s,-52*s,24*s,0,7); c.fill();
    c.fillStyle=BLANC; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,64*s,56*s,0,0,7); c.fill(); c.stroke();
    c.fillStyle=BLANC; c.beginPath(); c.ellipse(-50*s,10*s,30*s,24*s,0,0,7); c.fill(); c.stroke(); c.fillStyle=BLANC; c.beginPath(); c.ellipse(-30*s,4*s,34*s,26*s,0,0,7); c.fill();
    c.fillStyle=NOIR; c.beginPath(); c.ellipse(-10*s,-10*s,17*s,24*s,.5,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-12*s,-14*s,7.5*s,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(-15*s,-13*s,4.5*s,0,7); c.fill();
    c.fillStyle=NOIR; c.beginPath(); c.ellipse(-78*s,4*s,11*s,8*s,0,0,7); c.fill(); c.fillStyle='rgba(255,140,160,.45)'; c.beginPath(); c.arc(-22*s,20*s,9*s,0,7); c.fill();
    c.restore(); c.restore(); }

  /* ---------- la forêt de bambous, la clairière ---------- */
  const FORET=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,HOR); g.addColorStop(0,'#c8e6ff'); g.addColorStop(1,'#eef8df'); c.fillStyle=g; c.fillRect(0,0,1080,HOR+40);
    for(const [x,w,k] of [[30,34,'#8fbf5a'],[150,26,'#a9d18e'],[260,40,'#7fb04a'],[390,28,'#a9d18e'],[520,36,'#8fbf5a'],[650,26,'#a9d18e'],[760,42,'#7fb04a'],[880,30,'#a9d18e'],[1000,38,'#8fbf5a']]){ c.fillStyle=k; c.fillRect(x-w/2,0,w,HOR+30); c.strokeStyle='rgba(40,80,20,.45)'; c.lineWidth=4; for(let y=40+(x%60);y<HOR+20;y+=86){ c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.stroke(); }
      c.fillStyle='rgba(90,150,50,.75)'; for(const [u,v,a] of [[22,60,.5],[-24,140,-.5],[26,220,.6]]){ c.save(); c.translate(x+u,v+(x%50)); c.rotate(a); c.beginPath(); c.ellipse(0,0,30,9,0,0,7); c.fill(); c.restore(); } }
    g=c.createLinearGradient(0,HOR,0,1920); g.addColorStop(0,'#b5d67a'); g.addColorStop(.3,'#9cc75e'); g.addColorStop(1,'#7aa63f'); c.fillStyle=g; c.fillRect(0,HOR,1080,1920-HOR);
    c.fillStyle='rgba(255,255,255,.18)'; c.fillRect(0,HOR,1080,10);
    c.strokeStyle='rgba(60,100,25,.45)'; c.lineWidth=4; c.lineCap='round'; for(let k=0;k<90;k++){ const x=(k*157)%1080, y=HOR+40+(k*263)%(1920-HOR-60); for(const d of [-8,0,8]){ c.beginPath(); c.moveTo(x+d,y); c.lineTo(x+d*1.8,y-16-(k%3)*4); c.stroke(); } } },true);

  /* ---------- la scène ---------- */
  function ligneGouter(c,T,{lo=()=>0,z=()=>1,ou=null,croque=0,sansDerniere=false}={}){ GOUTER.forEach((k,i)=>{ if(i===5&&sansDerniere) return; if(z(i)<=0) return; const [x,y]=ou?ou(i):[LX[i],LY]; c.save(); c.translate(x,y); OBJ[k](c,0,0,1,{l:lo(i),croque:i===5?croque:0}); c.restore(); }); }
  /* l'accroche : le panda POSE son goûter, un objet à la fois, du plus à gauche au plus à droite (rien ne se croise).
     Sa patte gauche le sort de derrière son ventre (l'objet est derrière lui, la patte devant : il le tient), le pose sur l'herbe à côté de son pied,
     le pousse : l'objet glisse sur l'herbe jusqu'à sa place ; la patte revient sur le ventre chercher le suivant */
  const PAS=.6, PORTE=.25, GLISSE=.45, tPose0=tRange-1.35, XLACHE=715, TENIR={bambou:70,pomme:42}, REPOS=[PX-48*PS,LY-96*PS];
  const lacher=i=>[XLACHE,LY-TENIR[GOUTER[i]]];
  function patteRange(T){ const a5=tPose0+5*PAS; if(T<tPose0||T>=a5+PORTE+.4) return null; const i=Math.min(5,Math.floor((T-tPose0)/PAS)), a=tPose0+i*PAS, [lx,ly]=lacher(i);
    if(T<a+PORTE){ const u=passe(T,a,a+PORTE); return [mel(REPOS[0],lx,u),mel(REPOS[1],ly,u)]; }
    if(T<a+PORTE+.15){ const u=passe(T,a+PORTE,a+PORTE+.15); return [lx-28*u,ly]; }
    const u=passe(T,a+PORTE+.15,a+PORTE+.35); return [mel(lx-28,REPOS[0],u),mel(ly,REPOS[1],u)]; }
  function ouPose(T,i){ const a=tPose0+i*PAS; if(T<a+PORTE){ const [hx,hy]=patteRange(T)||REPOS; return [hx,hy+TENIR[GOUTER[i]]]; }
    return [mel(XLACHE,LX[i],passe(T,a+PORTE,a+PORTE+GLISSE)),LY]; }
  function cadreG(c,g,l,y=LY-66,h=150){ if(l<=.02) return; const a=LX[g*3]-58, b=LX[g*3+2]+58; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9500'; c.shadowBlur=26; for(const [k,w] of [['#e8590c',14],['#ffe34d',7]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.roundRect(a,y-h/2,b-a,h,30); c.stroke(); c.shadowBlur=0; } c.restore(); }
  const disques=YF.map(y=>({type:'disque',x:FX1+4,y,t:4})), DIRS={dirs:[0,0,0],ep:6};
  /* la patte du panda pendant la fin : vers la pomme, à la bouche, puis la repose */
  const PPOM=[LX[5],LY-42], BOUCHE=[PX-12,LY-238*PS];
  function pattePomme(T){ if(T<tPr||T>=tRentre+.25) return null; const repos=[PX-48*PS,LY-96*PS];
    if(T<tBouche) return [mel(repos[0],PPOM[0],passe(T,tPr,tBouche)),mel(repos[1],PPOM[1],passe(T,tPr,tBouche))];
    if(T<tRepose) return [mel(PPOM[0],BOUCHE[0],passe(T,tBouche,tBouche+.28)),mel(PPOM[1],BOUCHE[1],passe(T,tBouche,tBouche+.28))];
    if(T<tPose) return [mel(BOUCHE[0],PPOM[0],passe(T,tRepose,tPose)),mel(BOUCHE[1],PPOM[1],passe(T,tRepose,tPose))];
    return [mel(PPOM[0],repos[0],passe(T,tPose,tRentre+.2)),mel(PPOM[1],repos[1],passe(T,tPose,tRentre+.2))]; }
  function panda(c,T,ombre=true){ if(T<tDebout){ const pg=pattePomme(T), tient=T>=tBouche&&T<tPose; pandaAssis(c,T,PX,LY,PS,{pg:pg||(T<q?patteRange(T):null),bouche:T>=tCroc&&T<tCroc+.9?1:0,l:lumGF(T,tPan0-.1,tPan0+1.3),tete:T>=tPr&&T<tPose?-.6:0});
      if(tient){ const [hx,hy]=pg; pommePA(c,hx,hy+42,1,{croque:T>=tCroc?passe(T,tCroc,tCroc+.12):0,ombre:false}); } return; }
    const u=passe(T,tMarche,tArrive), x=mel(PX,800,u), yb=mel(LY+20,636,u); pandaQuatre(c,T,x,yb,1.02,{ph:T>=tMarche&&T<tArrive?(T-tMarche)*9:0,nez:passe(T,tArrive,tNez),ombre}); }
  function dessiner(T){ const c=K.fond; FORET(c);
    if(T<q){ ligneGouter(c,T,{z:i=>T>=tPose0+i*PAS?1:0,ou:i=>ouPose(T,i),lo:i=>i<3?lumGF(T,B0[i],B0[i]+1):0}); cadreG(c,0,lumGF(T,B0[2]+.25,1e9,.4)*.85); panda(c,T); return; }
    const enR=T>=r, croque=T>=tCroc?1:0, tient=T>=tBouche&&T<tPose;
    if(!enR){ for(const g of [0,1]) cadreG(c,g,lumGF(T,W[g*3+2]+.25,tMoi-.2,.4)*.85);
      ligneGouter(c,T,{lo:i=>lumGF(T,W[i],W[i]+.9)});
      for(let i=0;i<3;i++) feuillePA(c,i,FX0,FX1,YF[i],FH,{z:zl(T,tMoi-.1+i*.15),l:lumGF(T,noms[i],noms[i]+1.1)*.7,lo:j=>LIGNES[i][j]==='fleur'?lumGF(T,tFleurs,tFleurs+1.1):lumGF(T,tCaill,tCaill+1.1)});
      panda(c,T); K.pastilles(c,T,0,disques,DIRS); return; }
    /* la réponse */ const lr=lumGF(T,tRegle-.1,finR,.4)*.85, col=i=>{ const j=i%3; return Math.max(j<2?lumGF(T,tPareils-.1,tPareils+1.1):lumGF(T,tAutre-.1,tAutre+1.1)); };
    const sort=1-passe(T,finR,finR+.5);
    for(const g of [0,1]){ cadreG(c,g,lr); cadreG(c,g,lr,YF[1],FH+36); }
    ligneGouter(c,T,{lo:i=>Math.max(i<3?lumGF(T,BR[i],BR[i]+.9):0,col(i)),croque,sansDerniere:tient});
    if(sort>0) feuillePA(c,0,FX0,FX1,YF[0],FH,{alpha:sort,dx:secoue(T,tDeuxC+.3),pal:lumGF(T,tJaune-.1,tDeuxC+1.2),lo:j=>LIGNES[0][j]==='fleur'?lumGF(T,tUneF,tUneF+1):lumGF(T,tDeuxC,tDeuxC+1.1)});
    if(T>=tDebout) panda(c,T);
    feuillePA(c,1,FX0,FX1,YF[1],FH,{lo:j=>Math.max(j<3?lumGF(T,FR[j],FR[j]+.9):0,col(j),j===4?lumGF(T,tNez,1e9,.3):0)});
    if(sort>0) feuillePA(c,2,FX0,FX1,YF[2],FH,{alpha:sort,dx:secoue(T,tSeuleF+.3),pal:lumGF(T,tBleue-.1,tSeuleF+1.2),lo:j=>LIGNES[2][j]==='fleur'?lumGF(T,tSeuleF,tSeuleF+1):0});
    if(T<tDebout) panda(c,T);
    if(T>=tArrive){ /* la tête du panda passe devant la feuille : on la redessine par-dessus */ c.save(); c.beginPath(); c.rect(560,540,190,140); c.clip(); panda(c,T,false); c.restore(); }
    if(T<finR) K.pastilles(c,T,0,disques,DIRS); }

  /* ---------- la carte : les mêmes dessins, peints une fois ---------- */
  const CW=400, CHh=186, css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=CW*R; u.height=CHh*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d);
    css.textContent+=`.${id}{display:block;width:${CW}px;height:${CHh}px;background:url(${u.toDataURL('image/png')}) center/${CW}px ${CHh}px no-repeat;}`; return `<i class="${id}"></i>`; };
  const feuilleCh=i=>d=>{ const xs=colsF(LIGNES[i].length).map(x=>50+(x-LX[0])*.55); feuillePA(d,i,26,392,96,132,{s:.6,xs}); };
  const CHX=[0,1,2].map(i=>puce('mrF'+i,feuilleCh(i)));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=CHX.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:1,finR,choix:CHX.map((s,i)=>[s,noms[i]])});

  /* ---------- Ti Margo ---------- */
  const GRAND={x:420,sol:1660,ech:225,ry:.32}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const plein=T=>T>=f||T<q?GRAND:{...PETIT,x:mel(PETIT.x,205,passe(T,tNon-.45,tNon-.05))};
  /* la miniature : le goûter du panda sur l'herbe, et une feuille vide avec « ? » ; rien ne donne la réponse */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip();
    let g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#b5d67a'); g.addColorStop(1,'#8cbf4e'); c.fillStyle=g; c.fillRect(0,0,1000,560);
    GOUTER.forEach((k,i)=>OBJ[k](c,90+i*135+(i>2?50:0),230,1.35));
    c.fillStyle='rgba(255,255,255,.75)'; c.strokeStyle='#5c6670'; c.lineWidth=7; c.setLineDash([18,12]); feuilleTrace(c,120,880,410,130); c.fill(); c.stroke(); c.setLineDash([]);
    c.fillStyle='#c2255c'; c.font='900 110px Segoe UI'; c.textAlign='center'; c.fillText('?',490,448); }
  miniShortGS(outils,q-.3,`La même règle${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  return { clips,FIN,titre:'Le goûter du panda',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,f],question:laQuestion,
    jouer:jouerGF(K,dessiner,{acc,qs:[[q,r,f]],f,plein,
      geste:(P,T,g)=>{ if(window.MINI) return false; if(T<q){ if(T>=tPan0-.3&&T<tLigne0+.6){ g.montre(); return true; } return false; }
        if(T>=tNon-.1&&T<f){ g.oups(); return true; } return false; }}) };
};
