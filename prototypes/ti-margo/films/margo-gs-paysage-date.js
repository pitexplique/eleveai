/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 50 : « Le voyage de la capitaine » (notion « Le temps », micro gs_temps_date), 22/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 50). Voix : manim/voix/margo-gs-date-paysage.json.
   Tout le film en PLEIN ÉCRAN. Le pont d'un grand bateau en mer : Judith, capitaine (veste bleu marine, casquette blanche, longue-vue
   dans la main, l'autre main sur la barre) ; un calendrier accroché à la cabine, une page par jour. Ti Margo en casquette de marin.
   UNE PAGE = une case de couleur en haut (le jour : jeudi vert, comme les cases de l'épisode 49 ; mercredi jaune, vendredi bleu,
   samedi violet, dimanche rose, mardi orange), le grand nombre au milieu, un petit dessin de fleurs en bas (le mois : mai).
   Aucun mot, aucune heure. Chaque NOMBRE s'affiche au mot qui le dit ; chaque partie de la page s'allume au mot qui la dit.
   02 : le soleil se couche, la nuit (Judith dort), le soleil se lève ; Judith tourne la page (sa main tient le bas de la page) : 11 → 12.
   Q1 : 10, 11, 12 et une page « ? » ; A la page 13, B la 11, C la 20 → A (la nuit passe, la page « ? » tourne : 13).
   Q2 : la bande 13, 14, 15 (un port sur la 15, la 14 sans nombre) ; A trois doigts, B deux, C un → B (14 : un doigt, 15 : deux doigts).
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['date']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':17.68,'01-date':11.365,'02-page':14.31,'03-question':18.42,'03b-reponse':13.055,'04-question':19.015,'04b-reponse':22.93,'05-appris':9.29,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const HZ=560, RAIL=690, PONT=790;                       /* l'horizon, le haut du bastingage, le pont */
  const CAB_A=[820,1340,250], CAB_P=[930,1920,110];       /* la cabine : x0, x1, le toit (accroche, puis 02) */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-date':1.4,'02-page':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tJud0=m0('Judith'), tCap0=m0('capitaine'), tCond=m0('conduit'), tBat0=m0('bateau'), tRess=m0('ressemblent'), tDate0=m0('date');
  const m1=m('01-date'), tJeu1=m1('jeudi'), tDou1=m1('douze'), tMai1=m1('mai'), tJeu2=m1('jeudi',2), tDou2=m1('douze',2), tMai2=m1('mai',2);
  const m2=m('02-page'), tTour2=m2('tourne'), tHier2=m2('Hier'), tOnze2=m2('onze'), tNuit2=m2('nuit'), tDormi=m2('dormi'), tEt2=m2('Et'), tDouze2=m2('douze'), tNb2=m2('nombre'), tAv2=m2('avance');
  const mq=m('03-question'), tDouQ=mq('douze'), tMaiQ=mq('mai'), tDemQ=mq('Demain'), tDixQ=mq('dix'), tOnzeQ=mq('onze'), tDouQ2=mq('douze',2), cq1=[mq('treize'),mq('onze',2),mq('vingt')];
  const mr=m('03b-reponse'), tDixR=mr('Dix'), tOnzeR=mr('onze'), tDouR=mr('douze'), tTreR=mr('treize'), tTreR2=mr('treize',2), tMaiR=mr('mai'), tOnzeR2=mr('onze',2), tVinR=mr('vingt');
  const mq2=m('04-question'), tTreQ2=mq2('treize'), tBatQ2=mq2('bateau'), tPortQ=mq2('port'), tQuinQ=mq2('quinze'), cq2=[mq2('trois'),mq2('deux'),mq2('un',2)];
  const ms=m('04b-reponse'), tTreS=ms('treize'), tTo1=ms('tourne'), tQuat=ms('quatorze'), tUn1=ms('un'), tTo2=ms('tourne',2), tQuinS=ms('quinze'), tDeuxS=ms('deux'), tTroisS=ms('Trois'), tUn2=ms('un',2), tTerre=ms('Terre'), tPortS=ms('port');
  const mA=m('05-appris'), tJourA=mA('jour'), tNbA=mA('nombre'), tMoisA=mA('mois'), tChA=mA('jour',2), tAvA=mA('avance');
  const finTitre=tJud0-.2, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR2=tTerre-.25;

  /* ---------- outils (suffixe DA) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')})`; };
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=40; dessin(); c.restore(); };
  const ecrire=(c,n,x,y,taille,{z=1,coul='#212529'}={})=>{ if(z<=0) return; c.save(); c.translate(x,y); c.scale(Math.min(1.25,z),Math.min(1.25,z)); c.fillStyle=coul; c.font=`900 ${Math.round(taille)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,taille*.04); c.restore(); };

  /* le mois : un petit dessin. 'fleurs' (mai) : trois fleurs sur leur tige ; (x, y) le milieu, s la largeur */
  function fleurDA(c,x,y,r,coul){ c.save(); c.lineCap='round'; c.strokeStyle='#2b8a3e'; c.lineWidth=r*.32; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+r*2.1); c.stroke();
    forme(c,'#51cf66','#2b8a3e',2,d=>{ d.ellipse(x+r*.55,y+r*1.45,r*.55,r*.26,-.5,0,2*PI); });
    for(let k=0;k<5;k++){ const a=k*2*PI/5-PI/2; forme(c,coul,'rgba(0,0,0,.25)',2,ell(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5)); }
    forme(c,'#ffd43b','#e67700',2,ell(x,y,r*.4)); c.restore(); }
  function moisDA(c,x,y,s){ const r=s*.12; fleurDA(c,x-s*.34,y-r*.8,r,'#f783ac'); fleurDA(c,x,y-r*1.4,r,'#b197fc'); fleurDA(c,x+s*.34,y-r*.8,r,'#ff8787'); }
  /* le petit port de la page 15 : l'eau, le quai, le phare rouge et blanc, une maison ; (x, y) = le bas du milieu, s la largeur ; z son arrivée */
  function petitPortDA(c,x,y,s,z=1){ if(z<=.01) return; const k=Math.min(1.2,z); c.save(); c.translate(x,y); c.scale(k*s/100,k*s/100); c.lineJoin='round';
    forme(c,'#74c0fc','#1971c2',2,boite(-52,-14,104,16,5)); forme(c,'#adb5bd','#495057',2.5,boite(-50,-30,62,18,3));
    forme(c,'#ffa94d','#a84300',2.5,boite(-44,-58,30,28,2)); forme(c,'#e03131','#7a1111',2.5,d=>{ d.moveTo(-48,-58); d.lineTo(-29,-74); d.lineTo(-10,-58); d.closePath(); }); forme(c,'#fff3bf','#495057',1.5,boite(-34,-48,10,10,1));
    forme(c,'#ffffff','#495057',2.5,d=>{ d.moveTo(18,-14); d.lineTo(24,-80); d.lineTo(40,-80); d.lineTo(46,-14); d.closePath(); });
    c.save(); c.beginPath(); c.moveTo(18,-14); c.lineTo(24,-80); c.lineTo(40,-80); c.lineTo(46,-14); c.closePath(); c.clip(); c.fillStyle='#e03131'; for(const v of [-34,-62]) c.fillRect(10,v,40,12); c.restore();
    forme(c,'#ffd43b','#a86f00',2.5,boite(22,-94,20,14,3)); forme(c,'#e03131','#7a1111',2.5,d=>{ d.moveTo(19,-94); d.lineTo(32,-106); d.lineTo(45,-94); d.closePath(); }); c.restore(); }

  /* ---------- UNE PAGE de calendrier : (x, y) le coin en haut à gauche, w × h.
     n = le nombre (null : pas encore dit), zn = son arrivée (zoom) ; jour = la couleur de la case ; lJ, lN, lM = la case, le nombre, les fleurs allumés ;
     anneaux = les deux anneaux (page seule) ; port (0 → 1) = le petit port (page 15) ; rouge = un cadre rouge ; ombre ---------- */
  function pageDA(c,x,y,w,h,{n=null,zn=1,jour='vert',lJ=0,lN=0,lM=0,lueur=0,anneaux=true,port=0,ombre=true,fleurs=true}={}){ c.save(); c.lineJoin='round';
    if(lueur>.01) halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-14,y-14,w+28,h+28,28)));
    if(ombre) forme(c,'rgba(40,30,20,.2)',null,0,boite(x+8,y+10,w,h,18));
    forme(c,'#fffdf7','#868e96',4,boite(x,y,w,h,18));
    const [fo,bo]=COUL_GF[jour], cy=y+h*.045, ch=h*.2;
    if(lJ>.01){ halo(c,lJ,()=>forme(c,null,'#ffd43b',16,boite(x+w*.04,cy-6,w*.92,ch+12,16))); }
    forme(c,fo,bo,4,boite(x+w*.05,cy,w*.9,ch,12));
    if(lJ>.01){ c.save(); c.globalAlpha*=Math.min(1,lJ); forme(c,null,'#ffe34d',8,boite(x+w*.05,cy,w*.9,ch,12)); c.restore(); }
    if(anneaux) anneauxDA(c,x,y,w,h);
    if(n!==null&&zn>0){ if(lN>.01){ c.save(); c.globalAlpha*=Math.min(1,lN)*.75; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(x+w/2,y+h*.56,w*.4,h*.2,0,0,7); c.fill(); c.restore(); }
      ecrire(c,n,x+w/2,y+h*.56,h*.36,{z:zn}); }
    const mx=port?x+w*.3:x+w/2, my=y+h*.85, sm=w*(port?.4:.5);
    if(lM>.01){ c.save(); c.globalAlpha*=Math.min(1,lM)*.75; c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(mx,my,sm*.58,h*.1,0,0,7); c.fill(); c.restore(); }
    if(fleurs) moisDA(c,mx,my,sm*(1+.12*Math.min(1,lM)));
    if(port>.01) petitPortDA(c,x+w*.73,y+h*.95,w*.38,port);
    c.restore(); }
  /* les deux anneaux en haut de la page */
  function anneauxDA(c,x,y,w,h){ for(const u of [.28,.72]){ const ax=x+w*u; forme(c,'#343a40',null,0,ell(ax,y+h*.045+h*.1,w*.022,w*.022)); c.save(); c.strokeStyle='#868e96'; c.lineWidth=Math.max(5,w*.022); c.lineCap='round'; c.beginPath(); c.moveTo(ax,y+h*.045+h*.1); c.lineTo(ax,y-h*.05); c.stroke(); c.strokeStyle='#dee2e6'; c.lineWidth=Math.max(2,w*.008); c.stroke(); c.restore(); } }
  /* une page qui TOURNE vers le haut (u = 0 → 1) autour des anneaux ; o = la page ; au-delà de la moitié, on voit son dos, puis elle passe derrière */
  function tourneDA(c,x,y,w,h,u,o){ if(u<=0){ pageDA(c,x,y,w,h,o); return; } if(u>=1) return; const k=Math.cos(PI*u);
    if(k>0){ c.save(); c.translate(0,y); c.scale(1,k); c.translate(0,-y); pageDA(c,x,y,w,h,{...o,anneaux:false,lueur:0}); c.restore(); forme(c,`rgba(60,50,40,${.3*(1-k)})`,null,0,boite(x,y,w,h*k,18)); }
    else { const hh=h*(-k)*.7; c.save(); c.globalAlpha*=Math.min(1,(1-u)*3); forme(c,'#ece4d4','#868e96',4,boite(x,y-hh,w,hh,14)); c.restore(); } }
  /* le bas de la page qui tourne (là où la main la tient) */
  const basDA=(y,h,u)=>y+h*Math.cos(PI*Math.min(.5,u));
  /* le calendrier du mur : la planche, le clou et la ficelle, l'épaisseur des pages ; dessous = la page de dessous, dessus = la page qui tourne (u) */
  function calendrierDA(c,x,y,w,h,{dessous=null,dessus=null,u=0,lueur=0}={}){ c.save(); c.lineJoin='round';
    if(lueur>.01) halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-30,y-40,w+60,h+80,30)));
    c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(x+w*.2,y-22); c.lineTo(x+w/2,y-h*.16); c.lineTo(x+w*.8,y-22); c.stroke(); forme(c,'#868e96','#343a40',3,ell(x+w/2,y-h*.16,9));
    forme(c,'rgba(40,25,10,.25)',null,0,boite(x-14,y-26,w+40,h+56,16)); forme(c,'#8a5530','#4d2c12',5,boite(x-20,y-30,w+40,h+50,16));
    for(const d of [12,6]) forme(c,'#e9e2d2','#adb5bd',3,boite(x+d*.4,y+d,w-d*.8,h,16));
    if(dessous) pageDA(c,x,y,w,h,{...dessous,anneaux:false,ombre:false});
    if(dessus) tourneDA(c,x,y,w,h,u,{...dessus,ombre:false});
    anneauxDA(c,x,y,w,h); c.restore(); }

  /* ---------- le ciel, le soleil, la mer, le pont ---------- */
  /* nuit (0 → 1) assombrit le ciel ; soleil = [x, y] ou null */
  function cielDA(c,nuit=0,soleil=[430,190]){ const g=c.createLinearGradient(0,0,0,HZ); g.addColorStop(0,mix('#4dabf7','#0b1638',nuit)); g.addColorStop(1,mix('#d0ebff','#2b3a6b',nuit)); c.fillStyle=g; c.fillRect(0,0,1920,HZ+4);
    if(nuit>.4){ const a=Math.min(1,(nuit-.4)*2.2); c.save(); c.globalAlpha=a; c.fillStyle='#fff9db'; for(let k=0;k<26;k++){ const x=(k*173+40)%1900, y=30+(k*97)%(HZ-120); c.beginPath(); c.arc(x,y,2.5+(k%3)*1.5,0,7); c.fill(); }
      forme(c,'#fff3bf','#f2c94c',4,d=>{ d.arc(700,140,52,0,2*PI); }); forme(c,mix('#4dabf7','#0b1638',nuit),null,0,ell(726,124,46)); c.restore(); }
    if(soleil){ const [sx,sy]=soleil; c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=60; forme(c,'#ffd43b','#f08c00',5,ell(sx,sy,70)); c.restore();
      c.save(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*PI/5; c.beginPath(); c.moveTo(sx+Math.cos(a)*92,sy+Math.sin(a)*92); c.lineTo(sx+Math.cos(a)*124,sy+Math.sin(a)*124); c.stroke(); } c.restore(); } }
  function merDA(c){ const g=c.createLinearGradient(0,HZ,0,RAIL); g.addColorStop(0,'#1c7ed6'); g.addColorStop(1,'#4dabf7'); c.fillStyle=g; c.fillRect(0,HZ,1920,RAIL-HZ+40); }
  function vaguesDA(c,T){ c.save(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<14;k++){ const y=HZ+18+(k%4)*30, x=((k*263+T*(26+(k%3)*10))%2100)-90; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-10,x+44,y); c.stroke(); } c.restore(); }
  /* le bastingage et le pont ; cab = [x0, x1, toit] ou null */
  function pontDA(c,cab=null,{bouee=true}={}){ c.fillStyle='#8a5530'; c.fillRect(0,RAIL,1920,16); c.strokeStyle='#4d2c12'; c.lineWidth=4; c.strokeRect(-4,RAIL,1928,16);
    for(let x=30;x<1920;x+=88){ forme(c,'#a8693a','#4d2c12',3,boite(x,RAIL+16,20,PONT-RAIL-16,4)); }
    forme(c,'#7a4a24','#4d2c12',4,boite(-4,PONT-14,1928,18,0));
    let g=c.createLinearGradient(0,PONT,0,1080); g.addColorStop(0,'#c48a52'); g.addColorStop(1,'#e2b07a'); c.fillStyle=g; c.fillRect(0,PONT+4,1920,300);
    c.strokeStyle='rgba(90,50,20,.35)'; c.lineWidth=4; for(const y of [840,900,975,1060]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    if(cab){ const [x0,x1,yt]=cab, yb=PONT+60; g=c.createLinearGradient(x0,0,x1,0); g.addColorStop(0,'#b5774a'); g.addColorStop(1,'#9a6038'); forme(c,g,'#4d2c12',6,boite(x0,yt,x1-x0,yb-yt,8));
      c.strokeStyle='rgba(70,35,10,.35)'; c.lineWidth=4; for(let y=yt+60;y<yb;y+=60){ c.beginPath(); c.moveTo(x0+4,y); c.lineTo(x1-4,y); c.stroke(); }
      forme(c,'#ffffff','#495057',5,boite(x0-22,yt-34,x1-x0+44,40,10)); c.fillStyle='#1c3f80'; c.fillRect(x0-18,yt-14,x1-x0+36,10);
      if(bouee&&x1<1900){ const bx=x0+62, by=yt+(yb-yt)*.5; forme(c,'#ffffff','#495057',4,ell(bx,by,46)); c.save(); c.beginPath(); c.arc(bx,by,46,0,7); c.clip(); c.fillStyle='#e03131'; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(bx,by); c.arc(bx,by,48,k*PI/2-.35,k*PI/2+.35); c.closePath(); c.fill(); } c.restore(); forme(c,'#b5774a','#495057',4,ell(bx,by,22)); }
      const hx=x1-90, hy=yt+150; if(x1<1900){ forme(c,'#adb5bd','#495057',8,ell(hx,hy,46)); const gh=c.createLinearGradient(0,hy-40,0,hy+40); gh.addColorStop(0,'#a5d8ff'); gh.addColorStop(1,'#1c7ed6'); forme(c,gh,null,0,ell(hx,hy,36)); } } }
  /* deux mouettes dans le ciel */
  function mouettesDA(c,T,y0=150){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; for(const [x,y,p] of [[(T*40+200)%2100-100,y0,0],[(T*40+520)%2100-100,y0+60,1.7]]){ const b=8*Math.sin(T*6+p); c.beginPath(); c.moveTo(x-34,y-b); c.quadraticCurveTo(x-16,y-16-b,x,y); c.quadraticCurveTo(x+16,y-16-b,x+34,y-b); c.stroke(); } c.restore(); }
  /* la barre (le gouvernail) : (cx, cy) le moyeu, R le rayon, a l'angle */
  function barreDA(c,cx,cy,R,a){ c.save(); c.lineCap='round'; c.lineJoin='round';
    forme(c,'#8a5530','#4d2c12',5,d=>{ d.moveTo(cx-26,cy); d.lineTo(cx-40,PONT+70); d.lineTo(cx+40,PONT+70); d.lineTo(cx+26,cy); d.closePath(); }); forme(c,'rgba(60,30,10,.25)',null,0,ell(cx,PONT+74,70,12));
    c.translate(cx,cy); c.rotate(a);
    for(let k=0;k<8;k++){ const t=k*PI/4; c.save(); c.rotate(t); c.strokeStyle='#4d2c12'; c.lineWidth=20; c.beginPath(); c.moveTo(0,0); c.lineTo(R+44,0); c.stroke(); c.strokeStyle='#c48552'; c.lineWidth=12; c.beginPath(); c.moveTo(0,0); c.lineTo(R+44,0); c.stroke(); forme(c,'#c48552','#4d2c12',4,boite(R+18,-11,32,22,11)); c.restore(); }
    c.strokeStyle='#4d2c12'; c.lineWidth=26; c.beginPath(); c.arc(0,0,R,0,2*PI); c.stroke(); c.strokeStyle='#a8693a'; c.lineWidth=17; c.stroke();
    forme(c,'#a8693a','#4d2c12',5,ell(0,0,30)); forme(c,'#f2b705','#9a6a00',3,ell(0,0,12)); c.restore(); }
  const mainBarre=(cx,cy,R,a)=>{ const t=a-PI/4; return [cx+Math.cos(t)*(R+34),cy+Math.sin(t)*(R+34)]; };

  /* ---------- Judith, capitaine : pieds en (x, y), s l'échelle ; mains = [[x, y], [x, y]] (pixels : sa main droite à gauche de l'écran, puis la gauche) ;
     vue = la longue-vue dans sa main gauche (angle) ; dort (0 → 1) ferme les yeux ; rit ---------- */
  const PEAU='#e8b48a', BPE='#9c5b34', MAR='#1d3a6e', MARB='#0d1c3a', OR='#f2b705', ORB='#9a6a00', CHEV='#3b2314';
  function longueVueDA(c,hx,hy,a){ c.save(); c.translate(hx,hy); c.rotate(a); c.lineJoin='round';
    forme(c,'#e9b949','#8a5a00',4,boite(-46,-15,96,30,8)); forme(c,'#f2c94c','#8a5a00',4,boite(48,-12,64,24,6)); forme(c,'#f7d774','#8a5a00',4,boite(110,-9,40,18,5));
    for(const x of [-46,48,110]) forme(c,'#8a5a00',null,0,boite(x-2,-16+(x>100?6:x>40?3:0),7,32-(x>100?12:x>40?6:0),2)); forme(c,'#495057','#212529',3,boite(-56,-12,12,24,4)); c.restore(); }
  function judithDA(c,x,y,s,T,{mains=null,vue=-.35,dort=0,rit=0,devant=null}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2.2);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(40,25,10,.25)',null,0,ell(0,4,110,15));
    for(const g of [-1,1]){ forme(c,MAR,MARB,5,d=>{ d.moveTo(g*6,-262); d.lineTo(g*60,-262); d.lineTo(g*54,-30); d.lineTo(g*12,-30); d.closePath(); }); forme(c,'#212529','#000000',4,d=>{ d.moveTo(g*8,-40); d.lineTo(g*58,-40); d.quadraticCurveTo(g*76,-30,g*76,-4); d.lineTo(g*8,-4); d.closePath(); }); }
    /* la veste */ forme(c,MAR,MARB,5,boite(-74,-452,148,226,30));
    forme(c,'#ffffff','#adb5bd',3,d=>{ d.moveTo(-30,-450); d.lineTo(30,-450); d.lineTo(0,-384); d.closePath(); }); forme(c,'#1c3f80',null,0,d=>{ d.moveTo(-7,-446); d.lineTo(7,-446); d.lineTo(5,-404); d.lineTo(0,-394); d.lineTo(-5,-404); d.closePath(); });
    for(const g of [-1,1]) forme(c,'#264b8a',MARB,4,d=>{ d.moveTo(g*30,-452); d.lineTo(0,-384); d.lineTo(g*12,-366); d.lineTo(g*52,-444); d.closePath(); });
    for(const v of [-360,-312,-264]) for(const g of [-1,1]) forme(c,OR,ORB,3,ell(g*24,v,8));
    for(const g of [-1,1]) forme(c,OR,ORB,3,boite(g>0?40:-76,-458,36,14,5));
    const S=[[-64,-430],[64,-430]], H=mains?mains.map(loc):[[-96,-268],[96,-272+b]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*26, cy=Math.max(sy,hy)+46; c.lineCap='round';
      const pt=u=>[(1-u)*(1-u)*sx+2*u*(1-u)*cx+u*u*hx,(1-u)*(1-u)*sy+2*u*(1-u)*cy+u*u*hy];
      for(const [k,w] of [[MARB,38],[MAR,30]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); }
      const [ax,ay]=pt(.82), [bx,by]=pt(.9); c.strokeStyle=OR; c.lineWidth=31; c.lineCap='butt'; c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); });
    /* la tête : cheveux bruns, chignon, casquette blanche de capitaine */
    c.save(); c.translate(0,b*.6); forme(c,CHEV,null,0,ell(-58,-470,26,30)); for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*62,-508,11,15)); forme(c,PEAU,BPE,5,ell(0,-512,62,64));
    forme(c,CHEV,null,0,d=>{ d.moveTo(-66,-488); d.quadraticCurveTo(-76,-566,-30,-574); d.lineTo(30,-574); d.quadraticCurveTo(76,-566,66,-488); d.quadraticCurveTo(58,-536,0,-542); d.quadraticCurveTo(-58,-536,-66,-488); d.closePath(); });
    forme(c,'#212529','#000000',3,boite(-64,-590,128,28,8));
    forme(c,'#ffffff','#868e96',4,d=>{ d.moveTo(-64,-584); d.quadraticCurveTo(-92,-616,-40,-626); d.quadraticCurveTo(0,-634,40,-626); d.quadraticCurveTo(92,-616,64,-584); d.closePath(); });
    forme(c,OR,ORB,3,boite(-50,-576,100,7,3)); forme(c,'#111418',null,0,d=>{ d.moveTo(-60,-564); d.quadraticCurveTo(0,-538,60,-564); d.quadraticCurveTo(0,-552,-60,-564); d.closePath(); });
    forme(c,OR,ORB,3,ell(0,-598,13,11)); c.strokeStyle=ORB; c.lineWidth=3; c.beginPath(); c.moveTo(0,-606); c.lineTo(0,-590); c.moveTo(-6,-594); c.quadraticCurveTo(0,-588,6,-594); c.stroke();
    for(const g of [-1,1]){ if(dort>.5){ c.strokeStyle='#4d2c12'; c.lineWidth=4.5; c.lineCap='round'; c.beginPath(); c.arc(g*23,-514,12,.2,PI-.2); c.stroke(); }
      else { forme(c,'#fff',BPE,2.5,ell(g*23,-512,13,14)); forme(c,'#6b3f1d',null,0,ell(g*23+1,-510,7.5)); forme(c,'#111',null,0,ell(g*23+1,-510,4)); forme(c,'#fff',null,0,ell(g*23+4,-513,2.6)); }
      c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.arc(g*23,-520,17,PI*1.22,PI*1.78); c.stroke(); forme(c,'rgba(255,120,110,.4)',null,0,ell(g*40,-488,11,8)); }
    forme(c,'#c97c55',null,0,ell(0,-494,8,6)); const ro=8+10*rit; forme(c,'#ffffff',BPE,4,d=>{ d.ellipse(0,-482,20,ro,0,.1,PI-.1); d.closePath(); }); c.restore();
    /* la longue-vue dans la main gauche */ if(vue!==null){ const [hx,hy]=H[1]; longueVueDA(c,hx,hy,vue); }
    if(devant){ c.save(); c.scale(1/s,1/s); c.translate(-x,-y); devant(); c.restore(); }
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,22,20)); forme(c,PEAU,BPE,4,boite(hx-20,hy-26,14,30,7)); }); c.restore(); }

  /* ---------- 00 : le pont, la barre, la cabine et son calendrier ---------- */
  const MER=decorGF(c=>merDA(c),true), PONT_A=decorGF(c=>pontDA(c,CAB_A),true), PONT_P=decorGF(c=>pontDA(c,CAB_P),true), PONT_F=decorGF(c=>pontDA(c,null),true);
  const BX=290, BY=600, BR=118, JA={x:540,y:1004,s:1.02};
  const CALA=[968,330,230,280];   /* le calendrier de la cabine (accroche) */
  const angleBarre=T=>.45*Math.sin(PI*entreE(T,tCond-.25,tBat0+.9))+.03*Math.sin(T*1.3);
  function accroche(c,T){ cielDA(c,0); mouettesDA(c,T); MER(c); vaguesDA(c,T); PONT_A(c);
    calendrierDA(c,...CALA,{dessous:{jour:'vert'},lueur:lumGF(T,tDate0-.1,tDate0+1.6,.3,.5)});
    const a=angleBarre(T); barreDA(c,BX,BY,BR,a);
    judithDA(c,JA.x,JA.y,JA.s,T,{mains:[mainBarre(BX,BY,BR,a),[JA.x+96*JA.s,JA.y-272*JA.s]],rit:lumGF(T,tCap0-.2,tCond-.3,.3,.4)}); }

  /* ---------- 01 : la date du jour, en grand : la case (jeudi), le nombre (douze), les fleurs (mai) ---------- */
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,860); g.addColorStop(0,'#c98d5c'); g.addColorStop(1,'#a86b3f'); c.fillStyle=g; c.fillRect(0,0,1920,860);
    c.strokeStyle='rgba(70,35,10,.35)'; c.lineWidth=4; for(let y=70;y<860;y+=70){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } for(let k=0;k<12;k++){ const y=70*(k+1)-35, x=(k*389)%1900; c.beginPath(); c.moveTo(x,y-35); c.lineTo(x,y+35); c.stroke(); }
    forme(c,'#adb5bd','#495057',10,ell(1700,230,74)); const gh=c.createLinearGradient(0,170,0,290); gh.addColorStop(0,'#a5d8ff'); gh.addColorStop(.55,'#d0ebff'); gh.addColorStop(.56,'#1c7ed6'); gh.addColorStop(1,'#4dabf7'); forme(c,gh,null,0,ell(1700,230,60));
    forme(c,'#7a4a24','#4d2c12',4,boite(-4,846,1928,18,0)); g=c.createLinearGradient(0,860,0,1080); g.addColorStop(0,'#c48a52'); g.addColorStop(1,'#e2b07a'); c.fillStyle=g; c.fillRect(0,864,1920,220);
    c.strokeStyle='rgba(90,50,20,.35)'; for(const y of [920,990,1060]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } },true);
  const CAL1=[220,160,520,620];
  function date01(c,T){ MUR(c); const zN=zoom(T,tDou1-.05,.4);
    calendrierDA(c,...CAL1,{dessous:{n:T>=tDou1-.05?12:null,zn:zN,jour:'vert',lJ:Math.max(lumGF(T,tJeu1-.05,tJeu1+.9),lumGF(T,tJeu2-.05,tJeu2+1.2)),lN:Math.max(lumGF(T,tDou1,tDou1+.9),lumGF(T,tDou2-.05,tDou2+1.2)),lM:Math.max(lumGF(T,tMai1-.05,tMai1+.9),lumGF(T,tMai2-.05,tMai2+1.3))}});
    judithDA(c,1060,1010,1.04,T,{rit:.3}); }

  /* ---------- 02 : le soir, la nuit, le matin ; Judith tourne la page : 11 puis 12 ---------- */
  const CAL2=[990,260,380,470];
  const tCouche=tNuit2-.15, tLeve=tEt2-.1, tF0=tDouze2-.42, tF1=tDouze2+.45;    /* le soleil se couche, se lève ; la page tourne de tF0 à tF1 */
  const nuitDe=T=>passe(T,tCouche+.2,tCouche+1.1)*(1-passe(T,tLeve,tLeve+.9));
  function soleil2(T){ if(T<tCouche) return [430,190]; if(T<tLeve){ const u=passe(T,tCouche,tCouche+1.1); return [mel(430,330,u),mel(190,HZ+110,u)]; } const u=passe(T,tLeve,tLeve+1.2); return [mel(640,560,u),mel(HZ+110,230,u)]; }
  const uPage=T=>entreE(T,tF0,tF1);
  /* la main droite de Judith : posée au bas de la page, elle la suit en tournant, puis la lâche */
  function mainPage(T){ const [x,y,w,h]=CAL2, px=x+w*.82, repos=[1430,740];
    const u=uPage(T), tient=[px,basDA(y,h,Math.min(u,.42))];
    if(T<tTour2-.4) return repos; if(T<tTour2+1.2){ const v=Math.sin(PI*entreE(T,tTour2-.4,tTour2+1.2)); return [mel(repos[0],px,v),mel(repos[1],y+h+2,v)]; }
    if(T<tF0-.55) return repos; if(T<tF0){ const v=passe(T,tF0-.55,tF0); return [mel(repos[0],px,v),mel(repos[1],y+h+2,v)]; }
    if(u<=.42) return tient; const v=passe(T,tF0+(tF1-tF0)*.42,tF1+.35), p=[px,basDA(y,h,.42)]; return [mel(p[0],repos[0],v),mel(p[1],repos[1],v)]; }
  function page02(c,T){ const n=nuitDe(T), so=soleil2(T); cielDA(c,n,so); MER(c); vaguesDA(c,T); PONT_P(c);
    const [x,y,w,h]=CAL2, u=uPage(T), z11=zoom(T,tOnze2-.05,.4), z12=zoom(T,tDouze2-.05,.4);
    const onze={n:T>=tOnze2-.05?11:null,zn:z11,jour:'jaune'}, douze={n:T>=tDouze2-.05?12:null,zn:z12,jour:'vert',lN:lumGF(T,tNb2-.1,tAv2+.9,.3,.4)};
    calendrierDA(c,x,y,w,h,{dessous:u>0?douze:onze,dessus:u>0?onze:null,u});
    judithDA(c,1560,1004,1.04,T,{mains:[mainPage(T),[1560+96*1.04,1004-272*1.04]],dort:n>.6?1:0,rit:lumGF(T,tDouze2,tAv2,.3,.4)});
    if(n>.01){ c.save(); c.globalAlpha=.5*n; c.fillStyle='#0b1638'; c.fillRect(0,0,1920,1080); c.restore(); } }

  /* ---------- Q1 : 10, 11, 12, « ? » ; dessous les trois choix ---------- */
  const MURQ=decorGF(c=>{ const g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#f8e3c4'); g.addColorStop(1,'#efcf9f'); c.fillStyle=g; c.fillRect(0,0,1920,1080);
    c.strokeStyle='rgba(160,110,60,.25)'; c.lineWidth=4; for(let y=90;y<1080;y+=90){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); } },true);
  const RQ=[[80,150,220,270],[330,150,220,270],[590,60,290,360],[930,150,220,270]];      /* 10, 11, 12, ? */
  const CQ=[80,490,900].map(x=>[x,600,300,380]);                                       /* A, B, C */
  const coinDA=([x,y])=>({type:'disque',x:x+40,y:y+40+47.3,t:0}), OP={dirs:[-PI/2,-PI/2,-PI/2],r:32,ep:6};
  const PQ1=[{n:13,jour:'bleu'},{n:11,jour:'jaune'},{n:20,jour:'bleu'}];
  function slotDA(c,x,y,w,h,T,z){ forme(c,'rgba(255,255,255,.55)','#868e96',5,d=>{ d.roundRect(x,y,w,h,18); }); c.save(); c.setLineDash([18,12]); forme(c,null,'#c2255c',5,boite(x+10,y+10,w-20,h-20,14)); c.restore(); demandeCT(c,x+w/2,y+h*.52,58,z); }
  function question1(c,T){ MURQ(c);
    /* 10 et 11 n'arrivent qu'au mot ; avant, leur place est vide */
    const d=[tDixQ,tOnzeQ];
    if(T>=d[0]-.05) pageDA(c,...RQ[0],{n:10,zn:zoom(T,d[0]-.05,.4),jour:'orange',lueur:lumGF(T,d[0]-.08,d[0]+.55,.2,.3)});
    if(T>=d[1]-.05) pageDA(c,...RQ[1],{n:11,zn:zoom(T,d[1]-.05,.4),jour:'jaune',lueur:lumGF(T,d[1]-.08,d[1]+.55,.2,.3)});
    pageDA(c,...RQ[2],{n:T>=tDouQ-.05?12:null,zn:zoom(T,tDouQ-.05,.4),jour:'vert',lueur:Math.max(lumGF(T,tDouQ-.08,tDouQ+.8),lumGF(T,tDouQ2-.08,tDouQ2+.6,.2,.3)),lM:lumGF(T,tMaiQ-.05,tMaiQ+1)});
    if(T>=tDemQ-.2) slotDA(c,...RQ[3],T,zoom(T,tDemQ-.2,.35));
    const tl=K.Qs[0][2]; PQ1.forEach((p,i)=>{ if(T>=cq1[i]-.05) pageDA(c,...CQ[i],{...p,zn:zoom(T,cq1[i]-.05,.4),lueur:lumGF(T,cq1[i],cq1[i]+1.05)}); else if(T>=tl[i]) pageDA(c,...CQ[i],{jour:p.jour}); });
    K.pastilles(c,T,0,CQ.map(coinDA),OP); }
  const tN1=tDouR+.12, tN2=tTreR-.12, tP0=tTreR-.42, tP1=tTreR+.3;
  function reponse1(c,T){ MURQ(c); const lD=[tDixR,tOnzeR,tDouR].map(t=>lumGF(T,t-.08,t+.55,.2,.3));
    pageDA(c,...RQ[0],{n:10,jour:'orange',lueur:lD[0]});
    pageDA(c,...RQ[1],{n:11,jour:'jaune',lueur:Math.max(lD[1],lumGF(T,tOnzeR2-.1,tVinR-.4))});
    pageDA(c,...RQ[2],{n:12,jour:'vert',lueur:lD[2]});
    /* la page « ? » tourne : dessous, la page 13 */
    const [x,y,w,h]=RQ[3], u=entreE(T,tP0,tP1), l13=Math.max(lumGF(T,tTreR-.05,tTreR+.8),lumGF(T,tTreR2-.1,tOnzeR2-.4));
    if(u>0) pageDA(c,x,y,w,h,{n:T>=tTreR-.05?13:null,zn:zoom(T,tTreR-.05,.4),jour:'bleu',lueur:l13,lM:lumGF(T,tMaiR-.05,tMaiR+.9)});
    if(u<1){ if(u<=0) slotDA(c,x,y,w,h,T,1); else { const k=Math.cos(PI*u); if(k>0){ c.save(); c.translate(0,y); c.scale(1,k); c.translate(0,-y); slotDA(c,x,y,w,h,T,1); c.restore(); } else { c.save(); c.globalAlpha=Math.min(1,(1-u)*3); forme(c,'#ece4d4','#868e96',4,boite(x,y-h*(-k)*.7,w,h*(-k)*.7,14)); c.restore(); } } }
    const L=[Math.max(lumGF(T,tTreR-.05,1e9,.3),0),lumGF(T,tOnzeR2-.1,tVinR-.4),lumGF(T,tVinR-.1,1e9)];
    PQ1.forEach((p,i)=>pageDA(c,...CQ[i],{...p,lueur:L[i]}));
    /* la nuit passe, juste avant « treize » */
    const n=Math.sin(PI*entreE(T,tN1,tN2+.2));
    if(n>.01){ c.save(); c.globalAlpha=.55*n; c.fillStyle='#0b1638'; c.fillRect(0,0,1280,1080); c.restore(); c.save(); c.globalAlpha=n; forme(c,'#fff3bf','#f2c94c',4,ell(1040,80,40)); forme(c,'#3a4170',null,0,ell(1060,66,34)); c.fillStyle='#fff9db'; for(const [sx,sy] of [[880,60],[960,110],[1160,50],[1200,120]]){ c.beginPath(); c.arc(sx,sy,4,0,7); c.fill(); } c.restore(); }
    K.pastilles(c,T,0,CQ.map(coinDA),OP); }

  /* ---------- Q2 : la bande 13, 14, 15 ; dessous les trois mains ---------- */
  const BQ=[80,490,900].map(x=>[x,40,300,330]), CQ2=[80,490,900].map(x=>[x,605,300,380]), NQ2=[3,2,1];
  function carteMainDA(c,[x,y,w,h],n,{z=1,lueur=0}={}){ if(lueur>.01) halo(c,lueur,()=>forme(c,'#ffd43b',null,0,boite(x-14,y-14,w+28,h+28,28)));
    forme(c,'rgba(40,30,20,.2)',null,0,boite(x+8,y+10,w,h,18)); forme(c,'#fff6e4','#8a5530',6,boite(x,y,w,h,18));
    if(z>0){ const k=Math.min(1.2,z); c.save(); c.translate(x+w/2,y+h*.55); c.scale(k,k); c.translate(-x-w/2,-y-h*.55); mainLeveeE(c,x+108,y+h-84,1.45,n,'#4dabf7'); ecrire(c,n,x+226,y+h*.53,140,{coul:'#17452a'}); c.restore(); } }
  /* une flèche orange d'une page à l'autre, au milieu */
  function flecheDA(c,x1,x2,y,u){ if(u<=.01) return; c.save(); c.globalAlpha*=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=14; c.lineCap='round';
    const v=Math.min(1,u), xe=x1+(x2-x1-26)*v; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe,y); c.stroke(); c.beginPath(); c.moveTo(xe+30,y); c.lineTo(xe-8,y-22); c.lineTo(xe-8,y+22); c.closePath(); c.fill(); c.restore(); }
  function bandeQ2(c,T,enR){ const l13=enR?lumGF(T,tTreS-.1,tTo1+.2):lumGF(T,tTreQ2-.05,tTreQ2+1),
      l14=enR?lumGF(T,tQuat-.1,tTo2+.2):0, l15=enR?lumGF(T,tQuinS-.1,tTroisS-.3):lumGF(T,tQuinQ-.05,tQuinQ+1);
    pageDA(c,...BQ[0],{n:enR||T>=tTreQ2-.05?13:null,zn:enR?1:zoom(T,tTreQ2-.05,.4),jour:'bleu',lueur:l13});
    pageDA(c,...BQ[1],{n:enR&&T>=tQuat-.05?14:null,zn:zoom(T,tQuat-.05,.4),jour:'violet',lueur:l14});
    pageDA(c,...BQ[2],{n:enR||T>=tQuinQ-.05?15:null,zn:enR?1:zoom(T,tQuinQ-.05,.4),jour:'rose',lueur:l15,port:enR?1:(T>=tPortQ-.1?zoom(T,tPortQ-.1,.4):0)}); }
  function question2(c,T){ MURQ(c); bandeQ2(c,T,false);
    const tl=K.Qs[1][2]; CQ2.forEach((r,i)=>{ if(T>=tl[i]) carteMainDA(c,r,NQ2[i],{z:T>=cq2[i]-.05?zoom(T,cq2[i]-.05,.4):0,lueur:lumGF(T,cq2[i],cq2[i]+1.05)}); });
    K.pastilles(c,T,1,CQ2.map(coinDA),OP); }
  /* un cadre rouge autour des pages i0 … i1 */
  function rougeDA(c,i0,i1,l){ if(l<=.01) return; const [x0,y,,h]=BQ[i0], [x1,,w1]=BQ[i1]; c.save(); c.globalAlpha*=Math.min(1,l); forme(c,null,'#e03131',12,boite(x0-16,y-14,BQ[i1][0]+w1-x0+32,h+28,24)); c.restore(); }
  function reponse2(c,T){ MURQ(c); bandeQ2(c,T,true);
    flecheDA(c,BQ[0][0]+300+6,BQ[1][0]-6,BQ[0][1]+165,passe(T,tTo1-.1,tTo1+.5)); flecheDA(c,BQ[1][0]+300+6,BQ[2][0]-6,BQ[0][1]+165,passe(T,tTo2-.1,tTo2+.5));
    /* les doigts : 14 un doigt, 15 deux doigts */
    for(const [i,n,t] of [[1,1,tUn1],[2,2,tDeuxS]]) if(T>=t-.05){ const z=zoom(T,t-.05,.4), cx=BQ[i][0]+110; c.save(); c.translate(cx,500); c.scale(Math.min(1.2,z),Math.min(1.2,z)); c.translate(-cx,-500); mainLeveeE(c,cx,552,1.22,n,'#4dabf7'); c.restore(); bulleNbGS(c,BQ[i][0]+226,470,n,{r:44,z}); }
    rougeDA(c,0,2,lumGF(T,tTroisS-.1,tUn2-.5)); rougeDA(c,1,1,lumGF(T,tUn2-.1,finR2-.1));
    const L=[lumGF(T,tTroisS-.1,tUn2-.5),lumGF(T,tDeuxS-.1,tTroisS-.4),lumGF(T,tUn2-.1,finR2)];
    CQ2.forEach((r,i)=>carteMainDA(c,r,NQ2[i],{lueur:L[i]}));
    K.pastilles(c,T,1,CQ2.map(coinDA),OP); }

  /* ---------- fin de 04b et 06 : « Terre ! » le port apparaît ; tout le monde fait signe ---------- */
  function portDA(c,T,z){ if(z<=.01) return; c.save(); c.globalAlpha=Math.min(1,z*1.5); const dy=(1-douxE(Math.min(1,z)))*60; c.translate(0,dy);
    c.save(); c.beginPath(); c.rect(0,0,1920,HZ+2); c.clip();
    forme(c,'#8ce99a','#2b8a3e',4,d=>{ d.moveTo(-10,HZ+2); d.quadraticCurveTo(200,HZ-120,520,HZ-90); d.quadraticCurveTo(820,HZ-70,1000,HZ+2); d.closePath(); });
    for(const [x,w,h,k,t] of [[150,90,110,'#ffd8a8','#e03131'],[260,80,90,'#a5d8ff','#1c7ed6'],[360,100,120,'#ffec99','#e8590c'],[490,84,96,'#fcc2d7','#c2255c'],[600,90,110,'#d3f9d8','#2f9e44']]){
      forme(c,k,'#495057',4,boite(x,HZ-h,w,h,4)); forme(c,t,'#495057',4,d=>{ d.moveTo(x-10,HZ-h); d.lineTo(x+w/2,HZ-h-50); d.lineTo(x+w+10,HZ-h); d.closePath(); });
      for(const u of [.28,.62]) forme(c,'#fff3bf','#495057',3,boite(x+w*u,HZ-h*.7,18,22,3)); }
    forme(c,'#ffffff','#495057',5,d=>{ d.moveTo(760,HZ); d.lineTo(782,HZ-230); d.lineTo(822,HZ-230); d.lineTo(844,HZ); d.closePath(); });
    c.save(); c.beginPath(); c.moveTo(760,HZ); c.lineTo(782,HZ-230); c.lineTo(822,HZ-230); c.lineTo(844,HZ); c.closePath(); c.clip(); c.fillStyle='#e03131'; for(const v of [HZ-70,HZ-160]) c.fillRect(740,v,120,40); c.restore();
    halo(c,.6+.4*Math.sin(T*4),()=>forme(c,'#ffd43b','#a86f00',4,boite(780,HZ-270,44,40,6))); forme(c,'#e03131','#7a1111',4,d=>{ d.moveTo(772,HZ-270); d.lineTo(802,HZ-300); d.lineTo(832,HZ-270); d.closePath(); });
    c.restore(); forme(c,'#adb5bd','#495057',4,boite(-10,HZ-6,1000,20,4)); c.restore(); }
  const JF={x:560,y:1004,s:1.02};
  function portFin(c,T){ cielDA(c,0,[1250,170]); mouettesDA(c,T,120); MER(c); portDA(c,T,passe(T,tTerre-.15,tTerre+.8)); vaguesDA(c,T); PONT_F(c);
    const w=Math.sin(T*9)*24, main=[JF.x-150*JF.s+w*.4,JF.y-650*JF.s+Math.abs(w)*.3];
    judithDA(c,JF.x,JF.y,JF.s,T,{mains:[main,[JF.x+96*JF.s,JF.y-272*JF.s]],rit:.8}); }

  /* ---------- 05 : trois petits dessins : la page, le soleil qui se lève, la page qui tourne ---------- */
  const PB=[600,150,1290,690], AW=380, AH=600, AX=[0,1,2].map(i=>PB[0]+25+i*(AW+30)), AY=PB[1]+45;
  const D05=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#f8e3c4'); g.addColorStop(1,'#efcf9f'); c.fillStyle=g; c.fillRect(0,0,1920,1080); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); },true);
  function cadre05(c,i,l,dessin){ const x=AX[i], y=AY; if(l>.01) halo(c,l,()=>forme(c,'#ffd43b',null,0,boite(x-14,y-14,AW+28,AH+28,28))); forme(c,'#fff6e4','#4d2c12',6,boite(x,y,AW,AH,20)); c.save(); c.beginPath(); c.roundRect(x,y,AW,AH,20); c.clip(); dessin(x,y); c.restore(); }
  function appris(c,T){ D05(c); const z=zoom(T,tNbA-.05,.4);
    cadre05(c,0,0,(x,y)=>pageDA(c,x+40,y+70,300,400,{n:T>=tNbA-.05?12:null,zn:z,jour:'vert',lJ:lumGF(T,tJourA-.05,1e9,.3),lN:lumGF(T,tNbA-.05,1e9,.3),lM:lumGF(T,tMoisA-.05,1e9,.3)}));
    cadre05(c,1,lumGF(T,tChA-.1,1e9,.3),(x,y)=>{ const yh=y+AH*.62, g=c.createLinearGradient(0,y,0,yh); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(x,y,AW,AH);
      const sy=yh-40-110*passe(T,tChA-.1,tChA+1.2); c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=50; forme(c,'#ffd43b','#f08c00',5,ell(x+AW/2,sy,70)); c.restore();
      c.strokeStyle='#ffd43b'; c.lineWidth=9; c.lineCap='round'; for(let k=0;k<9;k++){ const a=PI+k*PI/8; c.beginPath(); c.moveTo(x+AW/2+Math.cos(a)*90,sy+Math.sin(a)*90); c.lineTo(x+AW/2+Math.cos(a)*120,sy+Math.sin(a)*120); c.stroke(); }
      const gm=c.createLinearGradient(0,yh,0,y+AH); gm.addColorStop(0,'#1c7ed6'); gm.addColorStop(1,'#4dabf7'); c.fillStyle=gm; c.fillRect(x,yh,AW,AH);
      c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; for(const [u,v] of [[.2,.1],[.6,.2],[.35,.4],[.75,.55]]){ const wx=x+u*AW, wy=yh+v*(AH*.38); c.beginPath(); c.moveTo(wx,wy); c.quadraticCurveTo(wx+20,wy-10,wx+40,wy); c.stroke(); } });
    cadre05(c,2,lumGF(T,tAvA-.1,1e9,.3),(x,y)=>{ const px=x+40, py=y+70, w=300, h=400, z2=zoom(T,tNbA-.05,.4);
      pageDA(c,px,py,w,h,{n:T>=tNbA-.05?12:null,zn:z2,jour:'vert'});
      /* le coin de la page se soulève : elle va tourner */
      const lev=.6+.4*passe(T,tAvA-.2,tAvA+.5), cx=px+w, cy=py+h, a=120*lev;
      forme(c,'#fffdf7',null,0,d=>{ d.moveTo(cx+2,cy-a-2); d.lineTo(cx+2,cy+2); d.lineTo(cx-a-2,cy+2); d.closePath(); });
      forme(c,'#e2dccd','#868e96',4,d=>{ d.moveTo(cx,cy-a); d.lineTo(cx-a,cy); d.lineTo(cx-a*.82,cy-a*.82); d.closePath(); });
      const u=passe(T,tAvA-.1,tAvA+.6); if(u>.01){ c.save(); c.globalAlpha=Math.min(1,u*1.5); c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.arc(px+w*.78,py+h*.62,92,PI*.62,PI*.62-PI*1.05*u,true); c.stroke(); const ea=PI*.62-PI*1.05*u, ex=px+w*.78+Math.cos(ea)*92, ey=py+h*.62+Math.sin(ea)*92; c.save(); c.translate(ex,ey); c.rotate(ea-PI/2); c.beginPath(); c.moveTo(0,-28); c.lineTo(-22,8); c.lineTo(22,8); c.closePath(); c.fill(); c.restore(); c.restore(); } });
    }

  /* ---------- la casquette de marin de Ti Margo (3D) ---------- */
  { const b=new THREE.Group(); b.position.set(0,.5,-.14); b.rotation.x=-.16; tete.add(b); const blanc=toon(0xffffff), bleu=toon(0x1c3f80), noir=toon(0x212529);
    piece(b,new THREE.CylinderGeometry(.5,.47,.2,40).scale(1,1,.92),blanc,[0,.1,0],CONTOUR_FIN);
    piece(b,new THREE.CylinderGeometry(.6,.56,.07,40).scale(1,1,.92),blanc,[0,.23,0],CONTOUR_FIN);
    piece(b,new THREE.CylinderGeometry(.506,.49,.1,40,1,true).scale(1,1,.92),bleu,[0,.05,0],null);
    piece(b,new THREE.CylinderGeometry(.36,.36,.035,28,1,false,-PI/2,PI).scale(1,1,.75),noir,[0,.0,.3],CONTOUR_FIN);
    piece(b,new THREE.SphereGeometry(.075,14,10).scale(1,1,.4),toon(0xf2b705),[0,.12,.45],null); }

  /* ---------- Ti Margo ---------- */
  const TM={pont:{x:1560,sol:1004,ech:184,ry:-.12},date:{x:1600,sol:1004,ech:184,ry:-.28},appris:{x:262,sol:1000,ech:152,ry:.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=finR2&&T<ap||T>=f) return TM.pont; if(T>=ap) return TM.appris; if(T>=s2) return TM.cache; if(T>=s1) return TM.date;
    return {...TM.pont,x:mel(1800,1560,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) portFin(c,T); else if(T>=ap) appris(c,T); else if(T>=finR2) portFin(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) page02(c,T); else if(T>=s1) date01(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){ if(T<1.05){ pasMarche(P,T); return true; } if(T>=finR2&&T<ap){ g.salut((T-finR2)%2.6,2.6); return true; } if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=PQ1.map((p,i)=>puce('daA'+i,d=>pageDA(d,92,10,146,198,{...p})));
  const C2=NQ2.map((n,i)=>puce('daB'+i,d=>{ mainLeveeE(d,118,178,1.05,n,'#4dabf7'); ecrire(d,n,232,112,120,{coul:'#17452a'}); }));
  document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:0,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : la page du jour, une flèche, la page « ? » */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.53,.53); cielDA(c,0,[300,170]); merDA(c); pontDA(c,null); c.restore();
    pageDA(c,170,90,260,340,{n:12,jour:'vert'}); flecheDA(c,452,560,262,1); slotDA(c,580,90,260,340,0,1); }
  miniPaysageGS(outils,s1+.5,`Et demain${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Le voyage de la capitaine',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste}) };
};
