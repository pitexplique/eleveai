/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 44 : « L'armoire du brocanteur » (notion « Grandeurs », micro gs_longueur_temoin), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 44). Voix : manim/voix/margo-gs-longueur-temoin-paysage.json.
   Tout le film en PLEIN ÉCRAN. La boutique (00, fin de 01, fin de 04b, 06) : Samuel, brocanteur, gilet et casquette, à côté d'une très grosse armoire.
   De près (01 → 04b) : la longueur témoin est une BANDE DE PAPIER posée par terre, au pied de ce qu'on compare ; « même départ » = son bout gauche
   exactement au même bord (le bord de l'armoire, le coin du mur, le bout gauche de la table). Aucune mesure, aucun chiffre.
   01 : la bande rouge se déroule au pied de l'armoire, la main verte de Ti Margo coupe juste au bout (le ciseau est DANS la main) : bouts alignés.
   02 : entre deux meubles, la bande dépasse nettement. Q1 : trois murs (coin à gauche, porte au bout) ; A jaune (il reste de la place),
   B bleu (dépasse un peu), C vert (dépasse beaucoup) → A ; l'armoire glisse contre le mur jaune. Q2 : bande violette coupée sur un banc ;
   trois tables : A orange (plus courte), B rose (juste pareil), C grise (plus longue) → B ; le banc se range devant la table rose, dans la boutique.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire, aucun chiffre.
   ============================================================ */
FILMS['longueur-temoin']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.83,'01-bande':14.29,'02-essai':10.035,'03-question':19.38,'03b-reponse':15.32,'04-question':20.42,'04b-reponse':16.205,'05-appris':9.19,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const X0=250, LB=760, LV=700, EB=34, YF1=800, GAP=530, LW=[900,660,420], LT=[520,700,930], FY=[40,390,740], FX=120, FW=1140, FH=300;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-bande':1.4,'02-essai':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tSam0=m0('Samuel'), tRep0=m0('répare'), tArm0=m0('armoire'), tOh0=m0('Oh'), tLourd0=m0('lourde'), tComp0=m0('comparer');
  const m1=m('01-bande'), tBande1=m1('bande'), tPose1=m1('pose'), tBout1=m1('bout'), tAutre1=m1("l'autre"), tCoupe1=m1('coupe'), tJuste1=m1('juste'), tEt1=m1('Et',2), tLeg1=m1('légère'), tEmp1=m1("l'emporte");
  const m2=m('02-essai'), tIci2=m2('ici'), tEntre2=m2('entre'), tDep2=m2('dépasse'), tPlace2=m2('place'), tCourte2=m2('courte'), tArm2=m2("l'armoire"), tPas2=m2('pas');
  const mq=m('03-question'), tMurs=mq('murs'), tBandeQ=mq('bande'), tBoutQ=mq('bout'), cq1=['jaune','bleu','vert'].map(w=>mq(w));
  const mr=m('03b-reponse'), tJauR=mr('jaune'), tRentR=mr('rentre'), tPlaceR=mr('place'), tArmR=mr("l'armoire"), tBleuR=mr('bleu'), tVertR=mr('vert'), tDepR=mr('dépasse'), tCourtR=mr('courts');
  const mq2=m('04-question'), tBande4=mq2('bande'), tBanc4=mq2('banc'), tSam4=mq2('Samuel'), tLaq=mq2('Laquelle'), tBouts4=mq2('bouts'), cq2=['orange','rose','grise'].map(w=>mq2(w));
  const ms=m('04b-reponse'), tRoseS=ms('rose'), tArrS=ms("s'arrête"), tOrS=ms("l'orange"), tCourteS=ms('courte'), tDepS=ms('dépasse'), tGriseS=ms('grise'), tLongueS=ms('longue'), tTout=ms('Tout');
  const mA=m('05-appris'), tQuandA=mA('Quand'), tPrendsA=mA('prends'), tCestA=mA("c'est"), tDeplA=mA('déplace');
  const finTitre=tSam0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=tTout-.3, tLarge=tEt1-.35;

  /* ---------- outils (suffixe TB) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ov=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const kf=(T,L)=>{ if(T<=L[0][0]) return L[0].slice(1); for(let i=1;i<L.length;i++) if(T<L[i][0]){ const u=douxE(entreE(T,L[i-1][0],L[i][0])); return L[i].slice(1).map((v,j)=>L[i-1][j+1]+(v-L[i-1][j+1])*u); } return L[L.length-1].slice(1); };
  const loin=(x,y,a)=>[x+Math.cos(a)*1500,y+Math.sin(a)*1500,a];

  /* une bande de papier posée à plat : de x0 sur L, son haut en y, épaisseur h ; une ombre dessous */
  function bandeTB(c,x0,y,L,coul,{h=EB,lueur=0,alpha=1}={}){ if(L<=0||alpha<=0) return; const [f,b]=COUL_GF[coul]; c.save(); c.globalAlpha*=alpha; c.lineJoin='miter';
    c.fillStyle='rgba(70,45,20,.22)'; c.fillRect(x0+3,y+h-2,L-3,Math.max(3,h*.22));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(6,h*.3); c.strokeRect(x0-h*.18,y-h*.18,L+h*.36,h*1.36); c.restore(); }
    const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,mix(f,'#ffffff',.45)); g.addColorStop(.35,f); g.addColorStop(1,mix(f,b,.35)); c.fillStyle=g; c.fillRect(x0,y,L,h);
    c.strokeStyle=b; c.lineWidth=Math.max(2,h*.09); c.strokeRect(x0,y,L,h); c.restore(); }
  /* le bout d'une bande qui dépasse d'une table : il penche un peu (le papier n'est plus porté) ; de x0 sur L, il descend de chute */
  function penche(c,x0,y,L,coul,{h=22,chute=26}={}){ const [f,b]=COUL_GF[coul]; c.save(); c.lineJoin='miter'; const ch=()=>{ c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0+L*.5,y,x0+L,y+chute); c.lineTo(x0+L-2,y+chute+h); c.quadraticCurveTo(x0+L*.5,y+h,x0,y+h); c.closePath(); };
    const g=c.createLinearGradient(0,y,0,y+chute+h); g.addColorStop(0,mix(f,'#ffffff',.45)); g.addColorStop(.35,f); g.addColorStop(1,mix(f,b,.35)); c.fillStyle=g; ch(); c.fill(); c.strokeStyle=b; c.lineWidth=Math.max(2,h*.09); c.stroke(); c.restore(); }
  /* le trait d'or d'un bout : vertical, de ya à yb, en x */
  function boutTB(c,x,ya,yb,l,ep=9){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=22; c.strokeStyle='#ffd43b'; c.lineWidth=ep; c.lineCap='round'; c.beginPath(); c.moveTo(x,ya); c.lineTo(x,yb); c.stroke(); c.restore(); }
  /* le repère en tirets */
  function repereTB(c,x,ya,yb,l,ep=6){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.strokeStyle='#343a40'; c.lineWidth=ep; c.setLineDash([ep*2.6,ep*2]); c.beginPath(); c.moveTo(x,ya); c.lineTo(x,yb); c.stroke(); c.restore(); }
  /* ce qui dépasse : il brille */
  function depasseTB(c,xa,xb,y,h,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.fillStyle='rgba(255,230,90,.5)'; c.fillRect(xa,y-h*.2,xb-xa,h*1.4);
    c.shadowColor='#ff9d00'; c.shadowBlur=24; c.strokeStyle='#ffd43b'; c.lineWidth=Math.max(6,h*.22); c.beginPath(); c.roundRect(xa,y-h*.3,xb-xa+h*.15,h*1.6,8); c.stroke(); c.restore(); }
  /* la place qui reste : un rectangle d'or en tirets */
  function placeTB(c,xa,xb,ya,yb,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.fillStyle='rgba(255,236,120,.55)'; c.fillRect(xa,ya,xb-xa,yb-ya);
    c.shadowColor='#ff9d00'; c.shadowBlur=18; c.strokeStyle='#f59f00'; c.lineWidth=7; c.setLineDash([16,10]); c.strokeRect(xa+4,ya+4,xb-xa-8,yb-ya-8); c.restore(); }
  /* le trou entre deux meubles : une flèche d'or à deux têtes */
  function largeurTB(c,xa,xb,y,l){ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ff9d00'; c.shadowBlur=18; c.strokeStyle='#f08c00'; c.fillStyle='#f08c00'; c.lineWidth=10; c.lineCap='round';
    c.beginPath(); c.moveTo(xa+34,y); c.lineTo(xb-34,y); c.stroke(); for(const [x,g] of [[xa+8,1],[xb-8,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+g*40,y-24); c.lineTo(x+g*40,y+24); c.closePath(); c.fill(); } c.restore(); }
  /* un rouleau de papier vu de côté */
  function rouleauTB(c,x,y,r,coul){ const [f,b]=COUL_GF[coul]; forme(c,'rgba(70,45,20,.22)',null,0,ov(x+4,y+r-2,r*.9,r*.22)); forme(c,f,b,4,ov(x,y,r)); c.strokeStyle=mix(b,f,.3); c.lineWidth=3; c.beginPath(); for(let k=0;k<=40;k++){ const a=k*.42, q=r*.85*(1-k/44); k?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+q,y); } c.stroke(); forme(c,'#f8f0e0',b,3,ov(x,y,r*.22)); }
  /* les ciseaux : pivot (x, y), lames vers le haut ; ouv = l'ouverture (0 = fermés) */
  function ciseauxTB(c,x,y,ouv,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round';
    for(const g of [-1,1]){ c.save(); c.rotate(g*ouv); forme(c,'#e9ecef','#495057',4,d=>{ d.moveTo(-g*2,8); d.lineTo(g*14,-18); d.lineTo(g*4,-126); d.lineTo(-g*6,-20); d.closePath(); }); c.restore(); }
    for(const g of [-1,1]){ c.save(); c.rotate(-g*ouv*.8); forme(c,'#ff922b','#a84300',5,d=>{ d.moveTo(-g*4,4); d.lineTo(-g*16,40); d.lineTo(-g*12,58); }); forme(c,null,'#a84300',16,ov(-g*24,78,22,26)); forme(c,null,'#ff922b',10,ov(-g*24,78,22,26)); c.restore(); }
    forme(c,'#adb5bd','#343a40',3,ov(0,0,7)); c.restore(); }
  /* la main verte de Ti Margo, le poing en (x, y), le bras qui sort de l'écran par le bas */
  function poingTB(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#2c6b1f'; c.lineWidth=5;
    c.fillStyle='#8cc81e'; c.beginPath(); c.roundRect(-30,20,60,1200,12); c.fill(); c.stroke(); c.fillStyle='#4aa02c'; for(let k=0;k<12;k++){ c.beginPath(); c.ellipse(k%2?14:-12,70+k*74,8,11,.4,0,7); c.fill(); }
    c.fillStyle='#8cc81e'; c.beginPath(); c.roundRect(-46,-34,92,70,26); c.fill(); c.stroke(); for(const dx of [-30,-10,10,30]){ c.beginPath(); c.roundRect(dx-11,-46,22,34,11); c.fill(); c.stroke(); }
    c.beginPath(); c.roundRect(-56,-20,26,46,13); c.fill(); c.stroke(); c.restore(); }
  function mainCiseauxTB(c,x,y,ouv){ ciseauxTB(c,x,y,ouv); poingTB(c,x,y+80,.95); }
  /* le doigt vert : L = [[t, x, y, a], …] */
  function doigtTB(c,T,L){ if(T<L[0][0]||T>L[L.length-1][0]) return; const [x,y,a]=kf(T,L); doigtGF(c,x,y,1,a,{qui:'margo'}); }

  /* ---------- l'armoire : (x0, yb) = son bord gauche, au sol ; w = sa largeur, h = sa hauteur (h grand : on n'en voit que le bas) ---------- */
  const BOIS='#b5763c', BOISB='#5c3110';
  function armoireTB(c,x0,yb,w,h,{lueur=0,alpha=1,tremble=0}={}){ const k=w/760; c.save(); c.globalAlpha*=alpha; c.translate(x0+tremble,yb); c.scale(k,k); const H=h/k, W=760; c.lineJoin='round';
    forme(c,'rgba(60,34,12,.28)',null,0,ov(W/2,4,W*.56,22));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=40; c.strokeStyle='#ffd43b'; c.lineWidth=18; c.strokeRect(-12,-H-12,W+24,H+12); c.restore(); }
    /* les pieds (au ras des bords), la plinthe, le tiroir, les deux portes, la corniche */
    for(const x of [0,W-70]) forme(c,'#8a5426',BOISB,5,d=>{ d.moveTo(x,-34); d.lineTo(x+70,-34); d.lineTo(x+62,-4); d.quadraticCurveTo(x+35,4,x+8,-4); d.closePath(); });
    let g=c.createLinearGradient(0,0,W,0); g.addColorStop(0,'#a8692f'); g.addColorStop(.45,'#c58548'); g.addColorStop(1,'#9c5f2a');
    forme(c,g,BOISB,6,d=>d.rect(0,-H,W,H-34)); forme(c,'#9c5f2a',BOISB,5,d=>d.rect(0,-80,W,46));
    forme(c,'#c08045',BOISB,5,boite(26,-236,W-52,140,10)); c.strokeStyle='rgba(92,49,16,.45)'; c.lineWidth=4; c.strokeRect(46,-218,W-92,104);
    for(const x of [W*.27,W*.73]){ forme(c,'#f2c14e','#7a4a12',4,ov(x,-166,20)); forme(c,'#ffe08a',null,0,ov(x-5,-171,6)); }
    const yP=-H+(H>900?0:70); forme(c,null,BOISB,5,d=>{ d.moveTo(W/2,-250); d.lineTo(W/2,yP); });
    for(const [xa,xb] of [[30,W/2-14],[W/2+14,W-30]]){ forme(c,'#bd7c40',BOISB,4,boite(xa,yP+24,xb-xa,-250-yP-40,14)); forme(c,null,'rgba(92,49,16,.4)',4,boite(xa+26,yP+50,xb-xa-52,-250-yP-92,10)); }
    for(const g2 of [-1,1]){ forme(c,'#f2c14e','#7a4a12',4,boite(W/2+g2*30-8,-420,16,52,8)); }
    forme(c,'#3b2212',null,0,d=>{ d.arc(W/2+52,-330,8,0,2*PI); }); forme(c,'#3b2212',null,0,d=>{ d.moveTo(W/2+48,-330); d.lineTo(W/2+56,-330); d.lineTo(W/2+58,-310); d.lineTo(W/2+46,-310); d.closePath(); });
    if(H<=900){ forme(c,'#9c5f2a',BOISB,6,d=>{ d.moveTo(-24,-H); d.lineTo(W+24,-H); d.lineTo(W+24,-H+30); d.lineTo(W,-H+44); d.lineTo(0,-H+44); d.lineTo(-24,-H+30); d.closePath(); }); forme(c,'#c58548',BOISB,5,d=>d.rect(-34,-H-26,W+68,30)); }
    c.restore(); }

  /* ---------- la table et le banc (de face) ---------- */
  function tableTB(c,x0,yt,L,yb,coul,{lueur=0,alpha=1}={}){ const [f,b]=COUL_GF[coul]; c.save(); c.globalAlpha*=alpha; c.lineJoin='round';
    forme(c,'rgba(60,34,12,.22)',null,0,ov(x0+L/2,yb+4,L*.52,14));
    if(lueur>.01){ c.save(); c.globalAlpha*=Math.min(1,lueur); c.shadowColor='#ffb700'; c.shadowBlur=36; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.strokeRect(x0-10,yt-10,L+20,yb-yt+10); c.restore(); }
    for(const x of [x0+22,x0+L-52]) forme(c,mix(f,b,.25),b,5,d=>d.rect(x,yt+40,30,yb-yt-40));
    forme(c,mix(f,b,.18),b,5,d=>d.rect(x0+10,yt+24,L-20,28)); const g=c.createLinearGradient(0,yt,0,yt+26); g.addColorStop(0,mix(f,'#ffffff',.4)); g.addColorStop(1,f); forme(c,g,b,5,d=>d.rect(x0,yt,L,26)); c.restore(); }
  function bancTB(c,x0,yt,L,yb,{alpha=1}={}){ c.save(); c.globalAlpha*=alpha; c.lineJoin='round'; forme(c,'rgba(60,34,12,.22)',null,0,ov(x0+L/2,yb+4,L*.52,12));
    for(const x of [x0+40,x0+L-80]) forme(c,'#8a5426',BOISB,5,d=>{ d.moveTo(x,yt+24); d.lineTo(x+40,yt+24); d.lineTo(x+48,yb); d.lineTo(x-8,yb); d.closePath(); });
    forme(c,'#9c5f2a',BOISB,5,d=>d.rect(x0+40,(yt+yb)/2+10,L-80,18)); const g=c.createLinearGradient(0,yt,0,yt+26); g.addColorStop(0,'#d6a066'); g.addColorStop(1,'#a8692f'); forme(c,g,BOISB,5,d=>d.rect(x0,yt,L,26)); c.restore(); }

  /* ---------- les fonds : un mur crème, un parquet ---------- */
  function murTB(c,x,y,w,h){ let g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#f6e7c8'); g.addColorStop(1,'#ecd6ab'); c.fillStyle=g; c.fillRect(x,y,w,h); c.fillStyle='rgba(205,160,95,.18)'; for(let u=x+20;u<x+w;u+=90) c.fillRect(u,y,36,h); }
  function parquetTB(c,x,y,w,h){ let g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#b47c45'); g.addColorStop(1,'#cf9b62'); c.fillStyle=g; c.fillRect(x,y,w,h); c.strokeStyle='rgba(90,50,20,.32)'; c.lineWidth=3;
    for(let v=y+34;v<y+h;v+=46){ c.beginPath(); c.moveTo(x,v); c.lineTo(x+w,v); c.stroke(); } c.fillStyle='#7a4a22'; c.fillRect(x,y-8,w,10); }

  /* ---------- la boutique : un tableau, des étagères, des vases, une lampe, une chaise ---------- */
  function vaseTB(c,x,y,s,coul){ const [f,b]=COUL_GF[coul]; forme(c,f,b,4,d=>{ d.moveTo(x-12*s,y-90*s); d.lineTo(x+12*s,y-90*s); d.quadraticCurveTo(x+8*s,y-70*s,x+30*s,y-46*s); d.quadraticCurveTo(x+44*s,y-14*s,x+22*s,y); d.lineTo(x-22*s,y); d.quadraticCurveTo(x-44*s,y-14*s,x-30*s,y-46*s); d.quadraticCurveTo(x-8*s,y-70*s,x-12*s,y-90*s); d.closePath(); }); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-18*s,y-50*s); c.quadraticCurveTo(x-26*s,y-26*s,x-14*s,y-10*s); c.stroke(); }
  function lampeTB(c,x,y){ forme(c,'#c9a227','#6b5410',4,boite(x-36,y-14,72,14,4)); forme(c,'#c9a227','#6b5410',4,boite(x-6,y-120,12,108,4)); forme(c,'#9be15d','#2b6b1a',5,d=>{ d.moveTo(x-30,y-190); d.lineTo(x+30,y-190); d.lineTo(x+64,y-112); d.lineTo(x-64,y-112); d.closePath(); }); }
  function chaiseTB(c,x,y){ forme(c,'#8a5426',BOISB,5,boite(x-70,y-330,18,330,4)); forme(c,'#8a5426',BOISB,5,boite(x+52,y-330,18,330,4)); for(const v of [-300,-250,-200]) forme(c,'#a8692f',BOISB,4,boite(x-60,y+v,120,16,4)); forme(c,'#c92a2a','#7a1111',5,boite(x-80,y-160,160,30,8)); forme(c,'#8a5426',BOISB,5,boite(x-70,y-130,16,130,4)); forme(c,'#8a5426',BOISB,5,boite(x+54,y-130,16,130,4)); }
  function boutiqueTB(c,{fin=false}={}){ murTB(c,0,0,1920,890); parquetTB(c,0,890,1920,190);
    c.fillStyle='#d9b27c'; c.fillRect(0,560,1920,14); c.strokeStyle='rgba(120,80,30,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,574); c.lineTo(1920,574); c.stroke();
    /* l'étagère de droite, ses vases, la lampe */
    for(const y of [380,640]){ forme(c,'#a8692f',BOISB,5,boite(1420,y,460,22,4)); for(const x of [1460,1840]) forme(c,'#8a5426',BOISB,4,d=>{ d.moveTo(x-10,y+22); d.lineTo(x+10,y+22); d.lineTo(x,y+62); d.closePath(); }); }
    vaseTB(c,1500,380,1.1,'bleu'); vaseTB(c,1610,380,.8,'orange'); lampeTB(c,1760,380); vaseTB(c,1490,640,.9,'violet'); vaseTB(c,1620,640,1.2,'vert'); vaseTB(c,1760,640,.85,'rose');
    if(!fin){ /* le tableau à gauche, au mur */ forme(c,'#c9a227','#6b5410',8,boite(40,150,190,150,6)); let g=c.createLinearGradient(0,166,0,286); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#d3f9d8'); forme(c,g,null,0,boite(56,166,158,118,3)); forme(c,'#69db7c',null,0,d=>{ d.moveTo(56,284); d.quadraticCurveTo(120,220,214,262); d.lineTo(214,284); d.closePath(); }); forme(c,'#ffd43b',null,0,ov(180,196,16)); }
    else { /* le coin du mur jaune, à gauche ; la porte au bout */ const xa=80, xb=80+556;
      c.fillStyle='#e8c690'; c.fillRect(0,0,xa,890); c.fillStyle='#ffe066'; c.fillRect(xa,0,xb-xa,890); c.strokeStyle='#a86f00'; c.lineWidth=5; c.beginPath(); c.moveTo(xa,0); c.lineTo(xa,890); c.stroke();
      forme(c,'#8a5426',BOISB,5,d=>d.rect(xb,90,26,800)); forme(c,'#4a3020',BOISB,5,d=>d.rect(xb+26,90,170,800)); forme(c,'#8a5426',BOISB,5,d=>d.rect(xb+196,90,26,800)); forme(c,'#8a5426',BOISB,5,d=>d.rect(xb,70,222,24)); } }
  const BOUT0=decorGF(c=>boutiqueTB(c),true), BOUT1=decorGF(c=>boutiqueTB(c,{fin:true}),true);

  /* ---------- Samuel, brocanteur : pieds en (x, y) ; mains = [[x, y], [x, y]] (pixels) ; entre() = ce qui passe entre lui et ses mains ---------- */
  const PEAU='#e2ae84', BPE='#8a5a3a', GIL='#8c2f39', GILB='#4a1219', CHEM='#a5d8ff', CHB='#1c5d99', PANT='#6b5644', PANTB='#2e241a', GRIS='#ced4da';
  function samuelTB(c,x,y,s,T,{mains=null,entre=null,effort=0,rit=0}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2.2);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(60,34,12,.25)',null,0,ov(0,4,110,15));
    for(const g of [-1,1]){ forme(c,PANT,PANTB,5,d=>{ d.moveTo(g*6,-262); d.lineTo(g*62,-262); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); c.strokeStyle='rgba(30,20,10,.25)'; c.lineWidth=3; for(const u of [.3,.55,.8]){ c.beginPath(); c.moveTo(g*(6+56*u),-258); c.lineTo(g*(12+42*u),-34); c.stroke(); }
      forme(c,'#4a2c14','#1f120a',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*78,-30,g*78,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    /* la chemise à carreaux, le gilet bordeaux (boutons dorés), le foulard */
    forme(c,CHEM,CHB,5,d=>{ d.moveTo(-64,-434); d.lineTo(64,-434); d.lineTo(70,-250); d.lineTo(-70,-250); d.closePath(); });
    c.save(); c.beginPath(); c.rect(-64,-434,128,184); c.clip(); c.strokeStyle='rgba(28,93,153,.35)'; c.lineWidth=5; for(let u=-60;u<70;u+=26){ c.beginPath(); c.moveTo(u,-434); c.lineTo(u,-250); c.stroke(); c.beginPath(); c.moveTo(-70,-430+(u+60)*1.4); c.lineTo(70,-430+(u+60)*1.4); c.stroke(); } c.restore();
    for(const g of [-1,1]) forme(c,GIL,GILB,5,d=>{ d.moveTo(g*68,-436); d.lineTo(g*18,-436); d.lineTo(g*3,-340); d.lineTo(g*3,-236); d.lineTo(g*74,-236); d.closePath(); });
    for(const v of [-320,-290,-260]) forme(c,'#f2c14e','#7a4a12',2.5,ov(10,v,6)); forme(c,'#5c0f18',null,0,boite(-58,-300,38,26,6));
    forme(c,'#ffd43b','#a86f00',4,d=>{ d.moveTo(-24,-440); d.lineTo(24,-440); d.lineTo(6,-404); d.lineTo(-6,-404); d.closePath(); });
    /* les bras : épaule → main, une manche à carreaux cernée */
    const S=[[-62,-424],[62,-424]], H=mains?mains.map(loc):[[-96,-262],[96,-262+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*28, cy=Math.max(sy,hy)+40; c.lineCap='round'; for(const [k,w] of [[BPE,32],[PEAU,23]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); }
      const u=.62, mx=(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx, my=(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy, qx=(1-u)*sx+u*cx, qy=(1-u)*sy+u*cy;
      for(const [k,w] of [[CHB,42],[CHEM,34]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(qx,qy,mx,my); c.stroke(); } c.lineCap='butt'; });
    /* la tête : casquette, cheveux gris, lunettes rondes, grosse moustache grise */
    c.save(); c.translate(0,b*.6); for(const g of [-1,1]) forme(c,PEAU,BPE,4,ov(g*62,-508,11,15)); forme(c,PEAU,BPE,5,ov(0,-512,62,64));
    for(const g of [-1,1]) forme(c,GRIS,'#868e96',3,ov(g*54,-532,14,22));
    forme(c,'#7a5c3e','#3b2818',5,d=>{ d.moveTo(-66,-540); d.quadraticCurveTo(-64,-612,0,-614); d.quadraticCurveTo(66,-612,70,-546); d.closePath(); }); forme(c,'#5c4430','#3b2818',5,boite(-74,-552,152,20,8)); forme(c,'#9c7a56','#3b2818',3,ov(0,-612,10,6));
    for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ov(g*23,-512,12,13)); forme(c,'#212529',null,0,ov(g*23+1,-510,7)); forme(c,'#fff',null,0,ov(g*23+3.5,-513,2.4)); forme(c,null,'#495057',4,ov(g*23,-512,21));
      c.strokeStyle='#868e96'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(g*10,-538); c.quadraticCurveTo(g*24,-548,g*38,-538); c.stroke(); forme(c,'rgba(255,120,110,.35)',null,0,ov(g*42,-484,11,8)); }
    forme(c,null,'#495057',4,d=>{ d.moveTo(-2,-514); d.lineTo(2,-514); });
    forme(c,'#c98a5e',BPE,3,ov(0,-494,11,9));
    if(rit>.5) forme(c,'#7a2020',BPE,3,d=>{ d.arc(0,-468,16,.1,PI-.1); d.closePath(); }); else forme(c,null,BPE,4,d=>{ d.arc(0,-474,12,.4,PI-.4); });
    forme(c,GRIS,'#868e96',3,d=>{ d.moveTo(0,-486); d.quadraticCurveTo(-26,-492,-40,-472); d.quadraticCurveTo(-20,-478,0,-478); d.quadraticCurveTo(20,-478,40,-472); d.quadraticCurveTo(26,-492,0,-486); d.closePath(); });
    if(effort>.01){ c.globalAlpha*=effort; for(const [u,v,r] of [[-70,-590,9],[76,-560,8],[-82,-540,7]]) forme(c,'#74c0fc','#1864ab',3,d=>{ d.moveTo(u,v-r*1.8); d.quadraticCurveTo(u+r,v,u,v+r); d.quadraticCurveTo(u-r,v,u,v-r*1.8); d.closePath(); }); c.globalAlpha=1; }
    c.restore();
    if(entre){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); entre(); c.restore(); }
    H.forEach(([hx,hy],i)=>{ const g=i?1:-1; forme(c,PEAU,BPE,5,ov(hx,hy,22,20)); forme(c,PEAU,BPE,4,boite(hx-g*24-7,hy-16,14,30,7)); }); c.restore(); }

  /* ---------- 00 : la boutique, l'armoire, Samuel qui pousse ---------- */
  const AX=560, AW=540, AH=760, AYB=900, SAM=[340,1000,1.0];
  function accroche(c,T){ BOUT0(c); const e=lumGF(T,tOh0-.2,tComp0-.4,.3), tr=e>.2?2.2*Math.sin(T*40)*e:0;
    armoireTB(c,AX,AYB,AW,AH,{lueur:lumGF(T,tArm0-.1,tArm0+1.1),tremble:0});
    const pousse=passe(T,tOh0-.4,tOh0+.1)*(1-passe(T,tComp0-.6,tComp0-.1));
    const H=[[SAM[0]-96,SAM[1]-262],[mel(SAM[0]+96,AX+4,pousse),mel(SAM[1]-262,AYB-330,pousse)+tr]];
    samuelTB(c,SAM[0],SAM[1],SAM[2],T,{mains:H,effort:e,rit:T>=tRep0-.1&&T<tRep0+.5?1:0}); }

  /* ---------- 01 de près : le bas de l'armoire ; la bande se déroule, la main verte coupe ---------- */
  const YS=YF1+12, XR=X0+LB, XF=1290, a1=tPose1-.15, b1=tAutre1+.2, aC=tCoupe1-.75, bC=tCoupe1-.2, cC=tCoupe1+.25, dC=tCoupe1+1.1;
  const PRES=decorGF(c=>{ murTB(c,0,0,1920,YF1); parquetTB(c,0,YF1,1920,1080-YF1); armoireTB(c,X0,YF1,LB,1500); },true);
  function scene1(c,T){ PRES(c); const ro=passe(T,a1,b1), xr=mel(X0+30,XF,ro), apparu=zoom(T,tBande1-.1,.35), part=passe(T,cC,dC)*800;
    const lb=lumGF(T,tBout1-.1,tCoupe1-.6), la=lumGF(T,tAutre1-.1,tCoupe1-.6), lj=lumGF(T,tJuste1-.15,tLarge-.1);
    if(T<a1){ if(apparu>0){ c.save(); c.translate(X0+30,YS+EB-30); c.scale(apparu,apparu); rouleauTB(c,0,0,30,'rouge'); c.restore(); } }
    else { const xc=T<tCoupe1?xr:XR; bandeTB(c,X0,YS,Math.max(0,Math.min(xr,XR)-X0),'rouge',{lueur:lj}); if(xr>XR&&T<dC) bandeTB(c,XR+(T<tCoupe1?0:part),YS,xr-XR,'rouge'); if(T<dC) rouleauTB(c,xr+(T<tCoupe1?0:part),YS+EB-30,30,'rouge'); }
    boutTB(c,X0,YF1-420,YS+EB+30,Math.max(lb,lj)); boutTB(c,XR,YF1-420,YS+EB+30,Math.max(la,lj));
    /* la main et les ciseaux, au bout de l'armoire */
    if(T>=aC&&T<tCoupe1+1.2){ const y=mel(1240,YS+EB+40,passe(T,aC,bC))+mel(0,500,passe(T,tCoupe1+.45,tCoupe1+1.15)), o=T<tCoupe1-.12?.34:T<tCoupe1+.25?.02:.02+.3*passe(T,tCoupe1+.25,tCoupe1+.5); mainCiseauxTB(c,XR,y,o); } }
  /* 01 en grand : Ti Margo tient la bande roulée ; elle est légère, elle flotte */
  const TMB={x:1520,sol:1010,ech:180,ry:-.12}, PRISE=[1330,560];
  function scene1b(c,T){ BOUT0(c); armoireTB(c,AX,AYB,AW,AH); samuelTB(c,...SAM,T,{rit:1});
    const [hx,hy]=PRISE, n=40, Lq=330, ve=1+.6*lumGF(T,tLeg1-.2,tEmp1+.8,.4); c.save(); c.lineJoin='round'; const P=[]; for(let i=0;i<=n;i++){ const v=i/n, y=hy+28+v*Lq; P.push([hx-4+22*ve*v*Math.sin(v*5-T*4.5),y]); }
    c.fillStyle='rgba(70,45,20,.18)'; c.beginPath(); c.ellipse(hx,1000,60,10,0,0,7); c.fill();
    c.strokeStyle='#8f1111'; c.lineWidth=40; c.lineCap='butt'; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.stroke(); c.strokeStyle='#f03e3e'; c.lineWidth=32; c.stroke(); c.restore();
    rouleauTB(c,hx,hy+10,34,'rouge'); }

  /* ---------- 02 de près : entre deux meubles, la bande dépasse ---------- */
  const XM=X0+GAP;
  function commodeTB(c,x0,x1,yt){ forme(c,'#9c5f2a',BOISB,6,d=>d.rect(x0,yt,x1-x0,YF1-yt-30)); for(let k=0;k<3;k++){ const y=yt+24+k*((YF1-yt-80)/3); forme(c,'#b5763c',BOISB,4,boite(x0+20,y,x1-x0-40,(YF1-yt-80)/3-14,8)); forme(c,'#f2c14e','#7a4a12',3,ov((x0+x1)/2+(x1-x0)*.18,y+(YF1-yt-80)/6-7,13)); }
    for(const x of [x0+4,x1-44]) forme(c,'#8a5426',BOISB,4,boite(x,YF1-32,40,32,6)); forme(c,'#b5763c',BOISB,5,d=>d.rect(x0-10,yt-24,x1-x0+20,26)); }
  function buffetTB(c,x0,x1,yt){ forme(c,'#7a4a22',BOISB,6,d=>d.rect(x0,yt,x1-x0,YF1-yt-30)); forme(c,'#8a5426',BOISB,5,d=>d.rect(x0,YF1-74,x1-x0,44)); for(let k=0;k<3;k++){ const w=(x1-x0-60)/3, x=x0+20+k*(w+10); forme(c,'#9c5f2a',BOISB,4,boite(x,yt+24,w,YF1-yt-128,10)); forme(c,'#f2c14e','#7a4a12',3,ov(x+w/2,yt+(YF1-yt)/2-30,12)); }
    for(const x of [x0+4,x1-44]) forme(c,'#6b3e12',BOISB,4,boite(x,YF1-32,40,32,6)); forme(c,'#9c5f2a',BOISB,5,d=>d.rect(x0-10,yt-24,x1-x0+20,26)); vaseTB(c,x0+120,yt-24,1.3,'bleu'); vaseTB(c,x0+330,yt-24,1,'jaune'); }
  const ESSAI=decorGF(c=>{ murTB(c,0,0,1920,YF1); parquetTB(c,0,YF1,1920,1080-YF1); commodeTB(c,-30,X0,400); buffetTB(c,XM,1760,330); },true);
  const a2=tIci2-.35, b2=tIci2+.75, XD=X0+460;
  const DG2=[[a2-.45,...loin(XD+LB+4,YS+EB/2,.08)],[a2,XD+LB+4,YS+EB/2,.08],[b2,X0+LB+4,YS+EB/2,.08],[b2+.5,...loin(X0+LB+4,YS+EB/2,.08)]];
  function scene2(c,T){ ESSAI(c); const x=mel(XD,X0,passe(T,a2,b2)), lm=lumGF(T,tEntre2-.1,tDep2-.6), ld=lumGF(T,tDep2-.1,1e9,.3), lp=lumGF(T,tPlace2-.1,1e9,.3), la=lumGF(T,tArm2-.2,1e9,.4);
    if(lm>.01){ c.save(); c.globalAlpha=lm; c.shadowColor='#ffb700'; c.shadowBlur=30; c.strokeStyle='#ffd43b'; c.lineWidth=12; c.strokeRect(-40,376,X0+40,YF1-376); c.strokeRect(XM,306,1760-XM,YF1-306); c.restore(); }
    largeurTB(c,X0,XM,600,lp);
    if(la>.01){ /* l'armoire, en pointillés, à la place : elle cogne le meuble */ c.save(); c.globalAlpha*=la; c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(X0,0,LB,YF1); c.strokeStyle='#5c3110'; c.lineWidth=8; c.setLineDash([22,14]); c.strokeRect(X0+4,-20,LB-8,YF1+16); c.setLineDash([]);
      c.fillStyle='rgba(240,62,62,.35)'; c.fillRect(XM,0,X0+LB-XM,YF1); c.restore();
      const lx=lumGF(T,tPas2-.25,1e9,.3); if(lx>.01){ c.save(); c.globalAlpha*=lx; c.strokeStyle='#e03131'; c.lineWidth=22; c.lineCap='round'; const cx=(XM+X0+LB)/2, cy=430, r=70*(.8+.2*lx); c.beginPath(); c.moveTo(cx-r,cy-r); c.lineTo(cx+r,cy+r); c.moveTo(cx+r,cy-r); c.lineTo(cx-r,cy+r); c.stroke(); c.restore(); } }
    bandeTB(c,x,YS,LB,'rouge'); repereTB(c,XM,330,YS+EB+40,ld); depasseTB(c,XM,X0+LB,YS,EB,ld); boutTB(c,X0,400,YS+EB+30,lumGF(T,b2,tEntre2+1.2)); doigtTB(c,T,DG2); }

  /* ---------- les trois cadres de près (Q1 et Q2) : coordonnées locales, x depuis le coin (0 = X0), y depuis le sol (0) ---------- */
  const YL=[...FY].map(y=>y+210), CLIP=i=>[FX,FY[i],FW,FH];
  function cadreTB(c,i,dessin,l=0){ const [x,y,w,h]=CLIP(i); c.save(); c.beginPath(); c.roundRect(x,y,w,h,22); c.clip(); dessin(); c.restore();
    c.strokeStyle='#5c3110'; c.lineWidth=7; c.beginPath(); c.roundRect(x,y,w,h,22); c.stroke(); if(l>.01){ c.save(); c.globalAlpha=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=34; c.strokeStyle='#ffd43b'; c.lineWidth=16; c.beginPath(); c.roundRect(x-6,y-6,w+12,h+12,26); c.stroke(); c.restore(); } }
  /* un mur de couleur : le coin à gauche (x = 0), la porte au bout (x = L) ; le parquet ; la bande rouge posée au pied */
  function murQ1(c,L,coul,{ep=EB,haut=330,bas=110,bande=true}={}){ const [f,b]=COUL_GF[coul];
    c.fillStyle=mix(f,'#ffffff',.15); c.fillRect(0,-haut,L,haut); c.fillStyle=mix(f,b,.35); c.fillRect(-200,-haut,200,haut); c.strokeStyle=b; c.lineWidth=5; c.beginPath(); c.moveTo(0,-haut); c.lineTo(0,0); c.stroke();
    c.fillStyle='#8a5426'; c.fillRect(L,-haut,24,haut); c.fillStyle='#4a3020'; c.fillRect(L+24,-haut,170,haut); c.fillStyle='#8a5426'; c.fillRect(L+194,-haut,24,haut); c.strokeStyle=BOISB; c.lineWidth=4; c.strokeRect(L,-haut,24,haut); c.strokeRect(L+194,-haut,24,haut);
    murTB(c,L+218,-haut,1400,haut); parquetTB(c,-200,0,2600,bas); c.fillStyle=mix(f,b,.5); c.fillRect(0,-16,L,16); if(bande) bandeTB(c,0,12,LB,'rouge',{h:ep}); }
  const Q1C=['jaune','bleu','vert'];
  const PQ=i=>({type:'disque',x:62,y:FY[i]+FH/2+56,t:0}), PS=[0,1,2].map(PQ), OP={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  const FOND1=decorGF(c=>{ murTB(c,0,0,1920,1080); c.fillStyle='rgba(120,80,30,.08)'; c.fillRect(0,0,1920,1080); },true);
  function question1(c,T){ FOND1(c); Q1C.forEach((k,i)=>cadreTB(c,i,()=>{ c.save(); c.translate(X0,YL[i]); murQ1(c,LW[i],k); c.restore(); },lumGF(T,cq1[i],cq1[i]+1.05)));
    const lb=lumGF(T,tBoutQ-.1,tBoutQ+1.2); for(let i=0;i<3;i++) boutTB(c,X0+LB,YL[i]+4,YL[i]+12+EB+10,lb); K.pastilles(c,T,0,PS,OP); }
  function reponse1(c,T){ FOND1(c); const la=lumGF(T,tJauR-.1,tBleuR-.4), lr=lumGF(T,tRentR-.1,tPlaceR-.3), lp=lumGF(T,tPlaceR-.15,1e9,.3), u=passe(T,tArmR-.25,tArmR+.75), al=passe(T,tArmR-.25,tArmR+.05);
    const lbl=lumGF(T,tBleuR-.1,tDepR-.4), lv=lumGF(T,tVertR-.1,tDepR-.4), ld=lumGF(T,tDepR-.1,1e9,.3);
    Q1C.forEach((k,i)=>cadreTB(c,i,()=>{ c.save(); c.translate(X0,YL[i]); murQ1(c,LW[i],k,{bande:false});
      if(i===0){ placeTB(c,LB,LW[0],-200,-2,lp); if(al>0) armoireTB(c,mel(LW[0]-LB,0,u),0,LB,1500,{alpha:al}); }
      bandeTB(c,0,12,LB,'rouge',{lueur:i===0?lr:0}); if(i>0){ repereTB(c,LW[i],-200,80,ld); depasseTB(c,LW[i],LB,12,EB,ld); } c.restore(); },[la,lbl,lv][i]));
    K.pastilles(c,T,0,PS,OP); }

  /* ---------- Q2 : la bande violette sur un banc, puis trois tables ---------- */
  const Q2C=['orange','rose','gris'], XB=330, YBS=600, YBB=800;
  const BANC=decorGF(c=>{ murTB(c,0,0,1920,YBB); parquetTB(c,0,YBB,1920,280); },true);
  function tablesQ2(c,T,{lum=[0,0,0],rep=0,dep=[0,0]}={}){ Q2C.forEach((k,i)=>cadreTB(c,i,()=>{ c.save(); c.translate(X0,YL[i]+40); murTB(c,-200,-400,2400,400); parquetTB(c,-200,0,2400,100);
      tableTB(c,0,-170,LT[i],0,k); bandeTB(c,0,-170-22,Math.min(LV,LT[i]),'violet',{h:22}); if(LT[i]<LV) penche(c,LT[i]-1,-192,LV-LT[i]+1,'violet');
      if(i===0) depasseTB(c,LT[0],LV,-192,40,dep[0]); if(i===2) depasseTB(c,LV,LT[2],-170,26,dep[1]);
      if(i===1){ boutTB(c,0,-240,-120,rep); boutTB(c,LV,-240,-120,rep); } c.restore(); },lum[i])); }
  function banc4(c,T,al){ c.save(); c.globalAlpha*=al; BANC(c); bancTB(c,XB,YBS,LV,YBB); const u=passe(T,tBande4-.25,tBande4+.6), lb=lumGF(T,tBanc4-.15,tSam4-.3);
    bandeTB(c,XB,YBS-26,LV*u,'violet',{h:26}); boutTB(c,XB,YBS-90,YBS+60,lb); boutTB(c,XB+LV,YBS-90,YBS+60,lb); c.restore(); }
  const PS2=[0,1,2].map(i=>({type:'disque',x:62,y:FY[i]+FH/2+56,t:0}));
  function question2(c,T){ const v=passe(T,tLaq-.45,tLaq+.15); if(v<1) banc4(c,T,1);
    if(v>0){ c.save(); c.globalAlpha*=v; FOND1(c); tablesQ2(c,T,{lum:cq2.map(t=>lumGF(T,t,t+1.05))}); c.restore(); } K.pastilles(c,T,1,PS2,OP); }
  function reponse2(c,T){ FOND1(c); const lr=lumGF(T,tRoseS-.1,tOrS-.4), lrep=lumGF(T,tArrS-.1,tOrS-.4), lo=lumGF(T,tOrS-.1,tGriseS-.4), ld=lumGF(T,tDepS-.1,1e9,.3), lg=lumGF(T,tGriseS-.1,1e9,.3), ll=lumGF(T,tLongueS-.1,1e9,.3);
    tablesQ2(c,T,{lum:[lo,lr,lg],rep:lrep,dep:[ld,ll]}); K.pastilles(c,T,1,PS2,OP); }

  /* ---------- la fin de 04b et 06 : la boutique rangée ; le banc vient devant la table rose ---------- */
  const TR=[980,690,400,920], SAM2=[1180,900,.92];
  function rangee(c,T,fin=false){ BOUT1(c); armoireTB(c,80,AYB,470,700);
    samuelTB(c,...SAM2,T,{rit:1,mains:[[SAM2[0]-150,TR[1]+8],[SAM2[0]+150,TR[1]+8]],entre:()=>{ tableTB(c,TR[0],TR[1],TR[2],TR[3],'rose'); bandeTB(c,TR[0],TR[1]-18,TR[2],'violet',{h:18}); }});
    const u=fin?1:passe(T,tTout-.25,tTout+1.05); bancTB(c,mel(-480,TR[0],u),850,TR[2],990); }

  /* ---------- 05 : trois petites images ---------- */
  const PB=[520,150,1360,760], CEL=[0,1,2].map(i=>[PB[0]+20+i*445,PB[1]+20,430,720]);
  const D05=decorGF(c=>{ boutiqueTB(c); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); CEL.forEach(([x,y,w,h])=>{ c.save(); c.beginPath(); c.roundRect(x,y,w,h,18); c.clip(); murTB(c,x,y,w,h); parquetTB(c,x,y+h-150,w,150); c.restore(); c.strokeStyle='#4d2c12'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,18); c.stroke(); }); },true);
  function appris(c,T){ D05(c); const L=[lumGF(T,tQuandA-.1,tPrendsA-.3),lumGF(T,tPrendsA-.2,tCestA-.3),lumGF(T,tCestA-.1)];
    CEL.forEach(([x,y,wc,h],i)=>{ const l=L[i], yb=y+h-150; c.save(); c.beginPath(); c.roundRect(x,y,wc,h,18); c.clip();
      if(i===0){ armoireTB(c,x+65,yb,300,430); bandeTB(c,x+65,yb+16,300,'rouge',{h:24}); boutTB(c,x+65,yb-80,yb+58,lumGF(T,tQuandA+.3),7); boutTB(c,x+365,yb-80,yb+58,lumGF(T,tQuandA+.3),7); }
      if(i===1){ /* la bande se roule : on l'emporte (sans main) */ const v=passe(T,tPrendsA-.1,tPrendsA+1.1), L0=300, Lr=L0*(1-.75*v), r=22+18*v; forme(c,'rgba(120,80,40,.25)',null,0,boite(x,yb+40,wc,h,0)); bandeTB(c,x+65,yb+16,Lr,'rouge',{h:24}); rouleauTB(c,x+65+Lr,yb+40-r,r,'rouge'); }
      if(i===2){ c.save(); c.translate(x+60,yb); c.scale(.36,.36); murQ1(c,900,'jaune',{ep:52,haut:1700,bas:420}); c.restore(); }
      c.restore(); if(l>.02){ c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=16*l; c.beginPath(); c.roundRect(x,y,wc,h,18); c.stroke(); c.restore(); } }); }

  /* ---------- Ti Margo ---------- */
  const TM={appris:{x:252,sol:1000,ech:178,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TMB; if(T>=ap) return TM.appris; if(T>=finR2) return TMB; if(T>=s1&&!(T>=tLarge&&T<s2)) return TM.cache;
    return T>=tLarge?TMB:{...TMB,x:mel(1740,TMB.x,passe(T,0,1.15)),ry:mel(-.9,TMB.ry,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) rangee(c,T,true); else if(T>=ap) appris(c,T); else if(T>=finR2) rangee(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) scene2(c,T); else if(T>=tLarge) scene1b(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  /* la main gauche de l'écran va au pixel (px, py) (mainVersGF en miroir) */
  function mainEcranG(P,px,py,{sol,ech}){ const D=HAUTEUR/(ech*2*Math.tan(20*PI/180)), Y=(sol-HAUTEUR/2)/ech, tl=.9, mz=.5, co=Math.cos(scene.ry), si=Math.sin(scene.ry); let mx=-1, k=1; for(let i=0;i<3;i++){ k=(D-tl*(mz*co-mx*si))/D; mx=(((px-LARGEUR/2)/ech*k-scene.x)/tl-mz*si)/co; } P.mg.set(mx,(Y+(HAUTEUR/2-py)/ech*k)/tl,mz); P.cg.set(-.45+mx*.45,1.62,.2); }
  function geste(P,T,g){ if(window.MINI) return false; if(T<1.05){ pasMarche(P,T); return true; } if(T>=ap&&T<f){ g.pouce(); return true; }
    if(T>=tLarge&&T<s2){ g.ouvre(); mainEcranG(P,PRISE[0],PRISE[1],TMB); return true; } return false; }

  /* ---------- la carte : les mêmes dessins, en petit ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); d.save(); d.beginPath(); d.roundRect(2,2,326,218,14); d.clip(); dessin(d); d.restore(); d.strokeStyle='#5c3110'; d.lineWidth=3; d.beginPath(); d.roundRect(2,2,326,218,14); d.stroke();
    css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const kq=.29;
  const C1=Q1C.map((k,i)=>puce('tbA'+i,d=>{ d.translate(26,150); d.scale(kq,kq); murQ1(d,LW[i],k,{ep:64,haut:600,bas:300}); }));
  const C2=Q2C.map((k,i)=>puce('tbB'+i,d=>{ d.translate(22,176); d.scale(kq,kq); murTB(d,-200,-700,2400,700); parquetTB(d,-200,0,2400,300); tableTB(d,0,-320,LT[i],0,k); bandeTB(d,0,-320-48,Math.min(LV,LT[i]),'violet',{h:48}); if(LT[i]<LV) penche(d,LT[i]-1,-368,LV-LT[i]+1,'violet',{h:48,chute:40}); }));
  document.head.append(css); const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : la grosse armoire, la bande rouge à son pied, une question */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); murTB(c,0,0,1000,470); parquetTB(c,0,470,1000,90);
    armoireTB(c,150,470,400,440); bandeTB(c,150,484,400,'rouge',{h:30}); rouleauTB(c,640,516,30,'rouge'); demandeCT(c,830,200,96,1); }
  miniPaysageGS(outils,s1+.5,`Aussi long${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:"L'armoire du brocanteur",ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,tLarge,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
