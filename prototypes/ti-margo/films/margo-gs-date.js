/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 50 : « Les jours de neige » (notion « Le temps », micro gs_temps_date), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 50). Voix : manim/voix/margo-gs-date-short.json.
   Tout le film en PLEIN ÉCRAN. La montagne : des sapins blancs de neige, un chamois sur son rocher. Ti Margo, SEUL, casque et petits skis,
   glisse et s'arrête devant son calendrier, accroché à un grand sapin.
   UNE PAGE = une case de couleur en haut (le jour), le grand nombre au milieu, un flocon en bas (le mois : février). Aucun mot, aucune heure.
   Question : la page 9 (le nombre au mot « neuf ») ; une flèche qui recule au mot « Recule ». Dessous, sur un panneau de bois planté
   dans la neige, trois pages : A 10, B 9, C 8 (chaque nombre au mot qui le dit) → C. À la réponse, la page tourne À L'ENVERS : 8 ;
   Ti Margo repart sur ses skis et fait un petit saut au « Youhou ! ».
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['date']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.295,'01-question':17.51,'01b-reponse':15.845,'02-fin':3.14};
  /* constantes lues par le décor : AVANT le kit */
  const NEIGE=1130;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.4});
  const {clips,FIN,m,question}=K, [acc,q,r,f]=K.t;
  const m0=m('00-accroche'), tYou0=m0('Youhou'), tMont=m0('montagne'), tSki0=m0('ski'), tDate0=m0('date'), tCal0=m0('calendrier');
  const mq=m('01-question'), tNeufQ=mq('neuf'), tFevQ=mq('février'), tHierQ=mq('Hier'), tRec=mq('Recule'), noms=[mq('dix'),mq('neuf',2),mq('huit')];
  const mr=m('01b-reponse'), tNeufR=mr('neuf'), tHuitR=mr('huit'), tHuitR2=mr('huit',2), tFevR=mr('février'), tNeufR2=mr('neuf',2), tDixR=mr('dix'), tJe=mr('je'), tYouR=mr('Youhou');
  const finTitre=tYou0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR=tJe-.2;

  /* ---------- outils (suffixe DS) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; dessin(); c.restore(); };
  const ecrire=(c,n,x,y,taille,{z=1,coul='#212529'}={})=>{ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.25,z),Math.min(1.25,z)); c.fillStyle=coul; c.font=`900 ${Math.round(taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,taille*.04); c.restore(); };

  /* le mois (février) : un flocon bleu ; (x, y) le milieu, r le rayon */
  function floconDS(c,x,y,r){ c.save(); c.translate(x,y); c.lineCap='round'; for(const [k,w] of [['#1864ab',r*.24],['#74c0fc',r*.13]]){ c.strokeStyle=k; c.lineWidth=w;
      for(let i=0;i<6;i++){ c.save(); c.rotate(i*PI/3); c.beginPath(); c.moveTo(0,0); c.lineTo(0,-r); c.moveTo(0,-r*.55); c.lineTo(-r*.3,-r*.8); c.moveTo(0,-r*.55); c.lineTo(r*.3,-r*.8); c.stroke(); c.restore(); } }
    forme(c,'#d0ebff','#1864ab',2,ell(0,0,r*.16)); c.restore(); }
  /* UNE PAGE : (x, y) le coin en haut à gauche, w × h ; n = le nombre (null : pas encore dit), zn son arrivée ; jour = la case de couleur ; lN, lM allumés */
  function pageDS(c,x,y,w,h,{n=null,zn=1,jour='orange',lN=0,lM=0,lueur=0,anneaux=true,ombre=true}={}){ c.save(); c.lineJoin='round';
    if(lueur>.01) halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-14,y-14,w+28,h+28,28)));
    if(ombre) forme(c,'rgba(30,40,60,.22)',null,0,boite(x+8,y+10,w,h,18));
    forme(c,'#fffdf7','#868e96',4,boite(x,y,w,h,18));
    const [fo,bo]=COUL_GF[jour]; forme(c,fo,bo,4,boite(x+w*.05,y+h*.045,w*.9,h*.2,12));
    if(anneaux) anneauxDS(c,x,y,w,h);
    if(n!==null&&zn>0){ if(lN>.01){ c.save(); c.globalAlpha*=Math.min(1,lN)*.75; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x+w/2,y+h*.56,w*.38,h*.2,0,0,7); c.fill(); c.restore(); } ecrire(c,n,x+w/2,y+h*.56,h*.38,{z:zn}); }
    if(lM>.01){ c.save(); c.globalAlpha*=Math.min(1,lM)*.75; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x+w/2,y+h*.86,h*.11,h*.11,0,0,7); c.fill(); c.restore(); }
    floconDS(c,x+w/2,y+h*.86,h*.085*(1+.15*Math.min(1,lM))); c.restore(); }
  function anneauxDS(c,x,y,w,h){ for(const u of [.28,.72]){ const ax=x+w*u; forme(c,'#343a40',null,0,ell(ax,y+h*.145,w*.022,w*.022)); c.save(); c.strokeStyle='#868e96'; c.lineWidth=Math.max(5,w*.022); c.lineCap='round'; c.beginPath(); c.moveTo(ax,y+h*.145); c.lineTo(ax,y-h*.05); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=Math.max(2,w*.008); c.stroke(); c.restore(); } }
  /* une page qui tourne autour des anneaux : u = 0 (à plat devant) → 1 (passée derrière) ; à l'envers, u va de 1 à 0 */
  function tourneDS(c,x,y,w,h,u,o){ if(u<=0){ pageDS(c,x,y,w,h,o); return; } if(u>=1) return; const k=Math.cos(PI*u);
    if(k>0){ c.save(); c.translate(0,y); c.scale(1,k); c.translate(0,-y); pageDS(c,x,y,w,h,{...o,anneaux:false,lueur:0,ombre:false}); c.restore(); forme(c,`rgba(60,50,40,${.3*(1-k)})`,null,0,boite(x,y,w,h*k,18)); }
    else { const hh=h*(-k)*.7; c.save(); c.globalAlpha*=Math.min(1,(1-u)*3); forme(c,'#ece4d4','#868e96',4,boite(x,y-hh,w,hh,14)); c.restore(); } }
  /* le calendrier accroché : la planche, la ficelle sur la branche (bx, by), les pages */
  function calendrierDS(c,x,y,w,h,{dessous=null,dessus=null,u=0,lueur=0,branche=null}={}){ c.save(); c.lineJoin='round';
    if(lueur>.01) halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-30,y-40,w+60,h+80,30)));
    const [bx,by]=branche||[x+w/2,y-h*.18]; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(x+w*.2,y-22); c.lineTo(bx,by); c.lineTo(x+w*.8,y-22); c.stroke();
    forme(c,'#8a5530','#4d2c12',5,boite(x-20,y-30,w+40,h+50,16)); forme(c,'#ffffff',null,0,d=>{ d.moveTo(x-20,y-12); d.quadraticCurveTo(x+w/2,y-46,x+w+20,y-12); d.quadraticCurveTo(x+w/2,y-26,x-20,y-12); d.closePath(); });
    for(const d of [12,6]) forme(c,'#e9e2d2','#adb5bd',3,boite(x+d*.4,y+d,w-d*.8,h,16));
    if(dessous) pageDS(c,x,y,w,h,{...dessous,anneaux:false,ombre:false});
    if(dessus) tourneDS(c,x,y,w,h,u,dessus);
    anneauxDS(c,x,y,w,h); c.restore(); }

  /* ---------- le décor : le ciel, les montagnes, la neige ---------- */
  function sapinDS(c,x,yb,h,{neige=1}={}){ c.save(); c.lineJoin='round'; const w=h*.52;
    forme(c,'rgba(60,80,120,.18)',null,0,ell(x,yb+6,w*.55,16)); forme(c,'#6b4423','#3d2410',4,boite(x-h*.045,yb-h*.12,h*.09,h*.13,4));
    for(let k=0;k<4;k++){ const t=yb-h*.1-k*h*.21, b=h*.34-k*.03*h, half=w/2*(1-k*.2), top=t-b;
      forme(c,'#2b6e4a','#164a30',4,d=>{ d.moveTo(x-half,t); d.lineTo(x,top); d.lineTo(x+half,t); d.closePath(); });
      if(neige){ forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(x-half-4,t+2); for(let i=0;i<=6;i++){ const xx=x-half+i*half/3; d.quadraticCurveTo(xx-half/6,t+14,xx,t+2); } d.lineTo(x+half*.55,t-b*.3); d.lineTo(x-half*.55,t-b*.3); d.closePath(); });
        forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(x,top-4); d.lineTo(x+half*.32,top+b*.36); d.quadraticCurveTo(x,top+b*.46,x-half*.32,top+b*.36); d.closePath(); }); } }
    c.restore(); }
  function decorDS(c){ let g=c.createLinearGradient(0,0,0,NEIGE); g.addColorStop(0,'#4dabf7'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1080,NEIGE+20);
    c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=50; forme(c,'#ffe066','#f08c00',4,ell(920,170,62)); c.restore();
    for(const [x,top,w] of [[300,360,620],[820,520,560],[60,640,380]]){ forme(c,'#a5b8d8','#5c7cab',5,d=>{ d.moveTo(x-w/2,NEIGE); d.lineTo(x,top); d.lineTo(x+w/2,NEIGE); d.closePath(); });
      forme(c,'#8aa0c6',null,0,d=>{ d.moveTo(x,top); d.lineTo(x+w/2,NEIGE); d.lineTo(x+w*.12,NEIGE); d.closePath(); });
      forme(c,'#ffffff','#a5c8e4',3,d=>{ const s=.3; d.moveTo(x,top-2); d.lineTo(x+w/2*s,top+(NEIGE-top)*s); d.quadraticCurveTo(x+w*.08,top+(NEIGE-top)*s*.7,x,top+(NEIGE-top)*s*.95); d.quadraticCurveTo(x-w*.08,top+(NEIGE-top)*s*.7,x-w/2*s,top+(NEIGE-top)*s); d.closePath(); }); }
    g=c.createLinearGradient(0,NEIGE-40,0,1920); g.addColorStop(0,'#f8fbff'); g.addColorStop(1,'#d6e9fb'); c.fillStyle=g; c.beginPath(); c.moveTo(0,NEIGE); c.quadraticCurveTo(540,NEIGE-80,1080,NEIGE-10); c.lineTo(1080,1920); c.lineTo(0,1920); c.closePath(); c.fill();
    for(const [x,y,h] of [[90,1150,170],[200,1135,140],[980,1120,180],[700,1110,120]]) sapinDS(c,x,y,h);
    c.strokeStyle='rgba(120,160,200,.45)'; c.lineWidth=6; c.lineCap='round'; for(const d of [-14,14]){ c.beginPath(); c.moveTo(-20,1830+d); c.quadraticCurveTo(500,1700+d,1100,1760+d); c.stroke(); }
    /* le rocher du chamois */ forme(c,'#868e96','#495057',5,d=>{ d.moveTo(20,1210); d.quadraticCurveTo(40,1120,150,1110); d.quadraticCurveTo(270,1110,290,1210); d.closePath(); }); forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(50,1150); d.quadraticCurveTo(150,1090,262,1150); d.quadraticCurveTo(150,1128,50,1150); d.closePath(); }); }
  const DECOR=decorGF(c=>decorDS(c),true);
  /* la neige qui tombe doucement */
  function floconsDS(c,T){ c.save(); c.fillStyle='rgba(255,255,255,.9)'; for(let k=0;k<34;k++){ const x=(k*157+Math.sin(T*.8+k)*20+T*8)%1100-10, y=(k*233+T*(50+k%5*12))%1960-20; c.beginPath(); c.arc(x,y,4+k%3*2,0,7); c.fill(); } c.restore(); }
  /* le chamois sur son rocher : (x, y) les sabots, s l'échelle ; saut (0 → 1) */
  function chamoisDS(c,x,y,s,T,{saut=0}={}){ const dy=-90*Math.sin(PI*Math.min(1,Math.max(0,saut))); c.save(); c.translate(x,y+dy); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
    const B='#9a6232', BB='#4d2c12';
    for(const [lx,a] of [[-54,.08],[-34,-.05],[38,.06],[58,-.06]]){ c.save(); c.translate(lx,-82); c.rotate(saut>0&&saut<1?a*3:a*.3); forme(c,lx<0?'#7a4a24':'#5c3317',BB,4,boite(-8,0,16,78,7)); forme(c,'#212529',null,0,boite(-9,70,18,12,4)); c.restore(); }
    forme(c,B,BB,5,ell(0,-118,82,46)); forme(c,'#c8945e',null,0,ell(-6,-96,56,18));
    forme(c,'#3b2314',null,0,d=>{ d.moveTo(-60,-150); d.quadraticCurveTo(0,-170,60,-150); d.quadraticCurveTo(0,-158,-60,-150); d.closePath(); });
    forme(c,'#3b2314',BB,3,ell(-82,-126,10,14,.5));
    forme(c,B,BB,5,d=>{ d.moveTo(48,-148); d.quadraticCurveTo(70,-196,88,-214); d.lineTo(112,-200); d.quadraticCurveTo(96,-160,78,-112); d.closePath(); });
    const ht=Math.sin(T*1.6)*.05; c.save(); c.translate(104,-214); c.rotate(ht);
    c.strokeStyle='#212529'; c.lineWidth=7; for(const g of [-7,7]){ c.beginPath(); c.moveTo(g-4,-22); c.quadraticCurveTo(g-6,-56,g+12,-60); c.stroke(); }
    forme(c,'#7a4a24',BB,3,ell(-22,-16,9,16,-.9)); forme(c,'#f1e3c8',BB,4,ell(4,0,30,24,.25)); forme(c,'#3b2314',null,0,d=>{ d.moveTo(-14,-18); d.quadraticCurveTo(10,-6,30,14); d.lineTo(22,18); d.quadraticCurveTo(4,2,-20,-8); d.closePath(); });
    forme(c,'#111',null,0,ell(8,-6,4.5)); forme(c,'#fff',null,0,ell(9.5,-7.5,1.6)); forme(c,'#212529',null,0,ell(30,12,4,3)); c.restore(); c.restore(); }
  /* la gerbe de neige quand Ti Margo s'arrête */
  function gerbeDS(c,T,t0,x,y){ const u=entreE(T,t0,t0+.8); if(u<=0||u>=1) return; c.save(); c.globalAlpha=1-u; c.fillStyle='#ffffff'; c.strokeStyle='#a5c8e4'; c.lineWidth=2; for(let k=0;k<12;k++){ const a=-PI*.92+k*.07, v=180+(k%4)*50; c.beginPath(); c.arc(x+Math.cos(a)*v*u,y+Math.sin(a)*v*u+260*u*u,8+(k%3)*3,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- l'accroche et la fin : le grand sapin et son calendrier ---------- */
  const GS=[820,1600,980], CALA=[700,1010,240,290];
  function montagne(c,T,{lueur=0,dessous=null,saut=0}={}){ DECOR(c); sapinDS(c,...GS); chamoisDS(c,150,1150,.85,T,{saut});
    calendrierDS(c,...CALA,{dessous:dessous||{jour:'orange'},lueur,branche:[820,940]}); }
  /* ---------- la question : la page 9 sur le sapin, la flèche qui recule ; le panneau des trois pages ---------- */
  const CQ=[360,170,330,400], PC=[60,415,770].map(x=>[x,655,250,280]), PQ=[{n:10,jour:'jaune'},{n:9,jour:'orange'},{n:8,jour:'rouge'}];
  function panneauDS(c){ for(const x of [110,970]){ forme(c,'#6b4423','#3d2410',5,boite(x-14,600,28,360,6)); } forme(c,'#a8693a','#4d2c12',6,boite(30,620,1020,330,16)); c.strokeStyle='rgba(70,35,10,.35)'; c.lineWidth=4; for(const y of [730,840]){ c.beginPath(); c.moveTo(36,y); c.lineTo(1044,y); c.stroke(); }
    forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(26,624); d.quadraticCurveTo(540,586,1054,624); d.quadraticCurveTo(540,606,26,624); d.closePath(); }); }
  function flecheRecule(c,u){ if(u<=.01) return; const [x,y,w]=CQ, cx=x+w/2, cy=y+40, R=w*.62; c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=16; c.lineCap='round';
    const a0=-PI*.12, a1=a0-(PI*.76)*Math.min(1,u); c.beginPath(); c.ellipse(cx,cy,R,R*.42,0,a0+PI*0-PI*.0,a1,true); c.stroke();
    if(u>.3){ const ex=cx+Math.cos(a1)*R, ey=cy+Math.sin(a1)*R*.42; c.save(); c.translate(ex,ey); c.rotate(a1-PI/2+.25); c.beginPath(); c.moveTo(0,32); c.lineTo(-24,-8); c.lineTo(24,-8); c.closePath(); c.fill(); c.restore(); } c.restore(); }
  /* pendant la question : rien ne s'allume sinon au mot */
  const tB0=tHuitR-.6, tB1=tHuitR+.02;    /* la page tourne à l'envers */
  function sceneQ(c,T,enR){ DECOR(c); floconsDS(c,T); sapinDS(c,540,780,760); panneauDS(c);
    const [x,y,w,h]=CQ, z9=zoom(T,tNeufQ-.05,.4), neuf={n:T>=tNeufQ-.05?9:null,zn:enR?1:z9,jour:'orange',lN:enR?lumGF(T,tNeufR-.1,tB0+.1):lumGF(T,tNeufQ-.05,tNeufQ+1),lM:enR?0:lumGF(T,tFevQ-.05,tFevQ+1)};
    if(!enR){ calendrierDS(c,x,y,w,h,{dessous:neuf,branche:[540,96]}); flecheRecule(c,passe(T,tRec-.1,tRec+.6)); }
    else { const u=1-entreE(T,tB0,tB1), huit={n:T>=tHuitR-.05?8:null,zn:zoom(T,tHuitR-.05,.4),jour:'rouge',lN:Math.max(lumGF(T,tHuitR-.05,tHuitR+.9),lumGF(T,tHuitR2-.1,tHuitR2+1.2)),lM:lumGF(T,tFevR-.05,tFevR+1.2)};
      calendrierDS(c,x,y,w,h,{dessous:neuf,dessus:huit,u:T<tB0?1:u,branche:[540,96]}); flecheRecule(c,passe(T,tB0-.3,tB0+.4)*(1-passe(T,tHuitR+.6,tHuitR+1))); }
    const tl=K.Qs[0][2], L=enR?[lumGF(T,tDixR-.1,1e9),lumGF(T,tNeufR2-.1,tDixR-.4),lumGF(T,tHuitR-.05,1e9,.3)]:noms.map(t=>lumGF(T,t,t+1.05));
    PQ.forEach((p,i)=>{ if(enR||T>=noms[i]-.05) pageDS(c,...PC[i],{...p,zn:enR?1:zoom(T,noms[i]-.05,.4),lueur:L[i]}); else if(T>=tl[i]) pageDS(c,...PC[i],{jour:p.jour}); });
    K.pastilles(c,T,0,PC.map(([px,py])=>({type:'disque',x:px+48,y:py+48+53.2,t:0})),{dirs:[-PI/2,-PI/2,-PI/2],r:40,ep:4}); }

  /* ---------- le casque et les petits skis de Ti Margo (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.47,-.16); b.rotation.x=-.2; tete.add(b); const rouge=toon(0xe03131), blanc=toon(0xffffff), verre=toon(0x74c0fc), noir=toon(0x343a40);
    piece(b,new THREE.SphereGeometry(1,32,16,0,Math.PI*2,0,Math.PI/2).scale(.6,.58,.56),rouge);
    piece(b,new THREE.TorusGeometry(.59,.05,10,36).rotateX(Math.PI/2).scale(1,1,.94),blanc,[0,.02,0],CONTOUR_FIN);
    piece(b,new THREE.BoxGeometry(.1,.06,1.06),blanc,[0,.56,0],null);
    piece(b,new THREE.SphereGeometry(1,24,12).scale(.34,.12,.1),verre,[0,.36,.46],CONTOUR_FIN).rotation.x=-.75;
    piece(b,new THREE.TorusGeometry(.5,.035,8,30,PI).rotateX(-.6).rotateY(0),noir,[0,.3,.06],null);
    const ski=toon(0xff922b), TRS=contour(.012,0xa84300);
    for(const p of [piedG,piedD]){ piece(p,new THREE.BoxGeometry(.24,.05,1.5),ski,[0,.0,.18],TRS); const pt=piece(p,new THREE.BoxGeometry(.24,.05,.26),ski,[0,.08,1.0],TRS); pt.rotation.x=-.65; piece(p,new THREE.BoxGeometry(.28,.1,.3),noir,[0,.07,.1],null); } }

  /* ---------- le film ---------- */
  const GRAND={x:380,sol:1770,ech:205,ry:.25}, PETIT={x:176,sol:1650,ech:150,ry:.14};
  const tStop=1.25, tRepart=finR+.35, tSaut=tYouR-.12;
  const plein=T=>{ if(T>=q&&T<finR) return PETIT;
    if(T<q){ const u=passe(T,0,tStop); return {...GRAND,x:mel(-260,GRAND.x,u),ry:mel(.95,GRAND.ry,passe(T,tStop-.2,tStop+.35))}; }
    const u=passe(T,tRepart,tSaut+1.1); return {...GRAND,x:mel(GRAND.x,720,u),ry:T<f-.6?mel(GRAND.ry,.95,passe(T,tRepart-.3,tRepart+.2)):mel(.95,-.12,passe(T,f-.6,f))}; };
  const sautY=T=>{ const a=Math.sin(PI*entreE(T,tYou0-.05,tYou0+.5))*.35, b=Math.sin(PI*entreE(T,tSaut,tSaut+.75))*.95; return a+b; };
  function dessiner(T){ const c=K.fond;
    if(T<q||T>=finR){ const pl=plein(T); montagne(c,T,{lueur:T<q?Math.max(lumGF(T,tDate0-.1,tCal0+1.2,.3,.5),0):0,dessous:T<q?null:{n:8,jour:'rouge'},saut:T>=finR?entreE(T,tSaut+.15,tSaut+.85):0}); floconsDS(c,T);
      gerbeDS(c,T,tStop-.25,pl.x+60,GRAND.sol-10); return; }
    sceneQ(c,T,T>=r); }

  /* la carte : les mêmes pages */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=186*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:186px;background:url(${u.toDataURL('image/png')}) center/330px 186px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C=PQ.map((p,i)=>puce('dsA'+i,d=>pageDS(d,106,7,124,170,{...p})));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=C.join(''); document.body.append(chauffe);
  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR,choix:C.map((s,i)=>[s,noms[i]])});
  /* la miniature : la page 9, la flèche qui recule, la page « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,40); c.clip(); c.save(); c.translate(-40,-700); decorDS(c); c.restore();
    forme(c,'rgba(255,255,255,.55)','#868e96',5,boite(150,110,250,310,18)); c.save(); c.setLineDash([18,12]); forme(c,null,'#c2255c',5,boite(160,120,230,290,14)); c.restore(); demandeCT(c,275,270,62,1);
    pageDS(c,600,110,250,310,{n:9,jour:'orange'});
    c.save(); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(570,270); c.lineTo(450,270); c.stroke(); c.beginPath(); c.moveTo(420,270); c.lineTo(458,246); c.lineTo(458,294); c.closePath(); c.fill(); c.restore(); }
  miniShortGS(outils,q-.3,`Et hier${NBSP}?`,`<svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg>`);
  const joue=jouerGF(K,dessiner,{acc,qs:[[q,r,finR]],f,plein,
    geste:(P,T,g)=>{ if(T<tStop){ g.ouvre(); return true; } if(T<tStop+1.5){ g.salut(T-tStop,1.5); return true; } if(T>=finR&&T<f){ g.ouvre(); return true; } return false; }});
  return { clips,FIN,titre:'Les jours de neige',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[q,r,finR,f],question:laQuestion,
    jouer:(P,T,cam)=>{ joue(P,T,cam); if(window.MINI) scene.taille=.485; else if(T<q||T>=finR) scene.y+=sautY(T); } };
};
