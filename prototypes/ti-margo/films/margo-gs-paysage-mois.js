/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 51 : « Les quatre saisons du garde forestier » (notion « Le temps », micro gs_temps_mois), 23/12/2026.
   Script validé : manim/SCRIPTS-ti-margo-gs-grandeurs-temps.md (§ 51). Voix : manim/voix/margo-gs-mois-paysage.json.
   Tout le film en PLEIN ÉCRAN. Une forêt (hémisphère nord, rien de réunionnais), un très grand chêne ; Florian, garde forestier :
   chapeau à large bord, chemise kaki, jumelles sur la poitrine. Aucun mot, aucun chiffre, aucune heure, aucun thermomètre.
   LE MÊME ARBRE dans les quatre saisons : hiver nu et la neige sur les branches ; printemps fleurs roses et petites feuilles ;
   été tout vert au soleil ; automne feuilles orange qui tombent.
   02 : une grande roue de douze cases de couleur (bleus de l'hiver, verts et rose du printemps, jaunes de l'été, orange et brun de l'automne)
   tourne autour de l'arbre ; chaque case s'allume EXACTEMENT au nom de son mois et vient sous la flèche ; « janvier » rallumé à la fin.
   Q1 : trois panneaux, le même arbre : A fleurs, B neige, C orange → C (les feuilles tombent, Ti Margo saute dans le tas).
   Q2 : la cabane du garde, Ti Margo en pyjama devant la porte ouverte (la neige dehors), la petite roue sur janvier ;
   aux patères : A chapeau de soleil, B gros manteau, C sandales → B (il enfile le manteau sur son corps, puis sort dans la neige).
   Ceinture jaune. Compte à rebours 10 s.
   ============================================================ */
FILMS['mois']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':15.72,'01-saisons':18.365,'02-mois':16.175,'03-question':17.47,'03b-reponse':13.91,'04-question':21.245,'04b-reponse':15.155,'05-appris':10.155,'06-fin':3.14};
  /* constantes lues par les décors : AVANT le kit */
  const SOL=1004, HOR=780;                                   /* les pieds des personnages ; le bas des collines */
  const PQ=[45,450,855].map(x=>[x,190,360,600]), GQ=905;      /* Q1 : les trois panneaux (x, y, w, h) ; le sol */
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-saisons':1.4,'02-mois':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.8,'05-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;
  const m0=m('00-accroche'), tFlo0=m0('Florian'), tProt=m0('protège'), tAnim=m0('animaux'), tArbre0=m0('arbre'), tCoeur=m0('cœur'), tReg0=m0('regarde'), tChang0=m0('changer');
  const m1=m('01-saisons'), tHiv1=m1('hiver'), tFroid1=m1('froid'), tPrin1=m1('printemps'), tFleur1=m1('fleurs'), tFeu1=m1('feuilles',2), tEte1=m1('été'), tChaud1=m1('chaud'), tAut1=m1('automne'), tOr1=m1('orange'), tTomb1=m1('tombent'), tHiv2=m1("l'hiver");
  const m2=m('02-mois'), tAnnee=m2('année'), tDouze=m2('douze'), MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'].map(w=>m2(w,1)), tDec2=m2('décembre',2), tJan2=m2('janvier',2);
  const mq=m('03-question'), tAutQ=mq("l'automne"), cq1=[mq('fleurs'),mq('neige'),mq('orange')];
  const mr=m('03b-reponse'), tC1=mr('C'), tAutR=mr('automne'), tOrR=mr('orange'), tTombR=mr('tombent'), tSaute=mr('saute'), tFleurR=mr('fleurs'), tPrinR=mr('printemps'), tNeigeR=mr('neige'), tHivR=mr("l'hiver");
  const mq2=m('04-question'), tJanQ=mq2('janvier',1), tJanQ2=mq2('janvier',2), tHivQ=mq2("l'hiver"), tSortir=mq2('sortir'), cq2=[mq2('chapeau'),mq2('manteau'),mq2('sandales')];
  const ms=m('04b-reponse'), tFroidS=ms('froid'), tMets=ms('mets'), tMant=ms('manteau'), tChapS=ms('chapeau'), tSandS=ms('sandales'), tEteS=ms("l'été"), tChaudS=ms('chaud'), tEnS=ms('En',2), tBrr=ms('Brrr'), tPieds=ms('pieds');
  const mA=m('05-appris'), tQuatre=mA('quatre'), SA=[mA("l'hiver"),mA('printemps'),mA("l'été"),mA("l'automne")], tChangeA=mA('change');
  const finTitre=tFlo0-.25, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u, finR1=K.fin('03b-reponse')+.8, finR2=tEnS-.3;

  /* ---------- outils (suffixe SM) ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  const mix=(a,b,t)=>{ const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), A=p(a), B=p(b); return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*Math.max(0,Math.min(1,t))).toString(16).padStart(2,'0')).join(''); };
  const halo=(c,l,dessin)=>{ if(l<=.01) return; c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=46; dessin(); c.restore(); };
  const lum=(T,t,d=.9)=>lumGF(T,t-.05,t+d,.2,.3);
  const hasardSM=k=>{ const x=Math.sin(k*127.1+311.7)*43758.5453; return x-Math.floor(x); };

  /* ---------- L'ARBRE : la base du tronc en (x, y), s l'échelle (s = 1 : 820 px de large, 920 de haut).
     E = { neige, fleurs (roses), jeunes (petites feuilles vert clair), feuil (le grand feuillage), roux (0 vert → 1 orange), tombe (feuilles qui tombent) } ---------- */
  const H={neige:1,fleurs:0,jeunes:0,feuil:0,roux:1,tombe:0}, P_={neige:0,fleurs:1,jeunes:1,feuil:0,roux:0,tombe:0}, E_={neige:0,fleurs:0,jeunes:0,feuil:1,roux:0,tombe:0}, A_={neige:0,fleurs:0,jeunes:0,feuil:.9,roux:1,tombe:1};
  const ETAT={hiver:H,printemps:P_,ete:E_,automne:A_}, SAISONS=['hiver','printemps','ete','automne'];
  const mixE=(a,b,u)=>Object.fromEntries(Object.keys(a).map(k=>[k,a[k]+(b[k]-a[k])*u]));
  const BR=[[-34,-300,-260,-520,36],[34,-330,268,-540,34],[-12,-370,-120,-720,30],[12,-370,126,-740,30],
    [-170,-445,-345,-560,18],[-205,-480,-215,-650,16],[175,-460,350,-585,18],[212,-500,232,-670,16],[-75,-560,-40,-800,15],[78,-580,40,-815,15],[-70,-262,-210,-340,18],[66,-282,196,-360,18]];
  const FEU=[[-255,-520,128],[-125,-650,150],[0,-735,150],[128,-650,150],[262,-530,128],[-305,-415,100],[305,-425,100],[-150,-468,132],[0,-545,160],[150,-468,132],[-62,-815,108],[82,-812,108],[0,-405,110]];
  const VERTS=['#2f9e44','#40c057','#37b24d'], ROUX=['#f76707','#fd7e14','#f59f00'], VB='#1b6e2d', RB='#a84300';
  const FLEURS=Array.from({length:44},(_,k)=>{ const [x,y,r]=FEU[k%FEU.length], a=hasardSM(k)*2*PI, d=Math.sqrt(hasardSM(k+50))*r*.82; return [x+Math.cos(a)*d,y+Math.sin(a)*d]; });
  const JEUNES=FEU.map(([x,y,r],k)=>[x+(hasardSM(k+9)-.5)*r*.5,y+(hasardSM(k+19)-.5)*r*.4,r*.42]);
  function fleurSM(c,x,y,r){ for(let k=0;k<5;k++){ const a=k*2*PI/5-PI/2; forme(c,'#fcc2d7','#d6336c',2.5,ell(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.52)); } forme(c,'#fff3bf','#f08c00',2,ell(x,y,r*.36)); }
  function feuilleSM(c,x,y,r,a,k='#fd7e14',b='#a84300'){ c.save(); c.translate(x,y); c.rotate(a); forme(c,k,b,2.5,d=>{ d.moveTo(-r,0); d.quadraticCurveTo(0,-r*.75,r,0); d.quadraticCurveTo(0,r*.75,-r,0); d.closePath(); }); c.strokeStyle=b; c.lineWidth=2; c.beginPath(); c.moveTo(-r*.8,0); c.lineTo(r*.8,0); c.stroke(); c.restore(); }
  function arbreSM(c,x,y,s,E,T,{l=0,sol=true}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
    if(l>.01) halo(c,l,()=>{ forme(c,'rgba(255,212,59,.5)',null,0,ell(0,-470,470,520)); });
    if(sol){ forme(c,'rgba(40,40,30,.18)',null,0,ell(0,8,300,34)); }
    /* les racines, le tronc */
    forme(c,'#8a5a2b','#4d2c12',7,d=>{ d.moveTo(-120,8); d.quadraticCurveTo(-72,-20,-64,-120); d.quadraticCurveTo(-56,-260,-44,-400); d.lineTo(44,-400); d.quadraticCurveTo(56,-260,64,-120); d.quadraticCurveTo(72,-20,120,8); d.quadraticCurveTo(0,-6,-120,8); d.closePath(); });
    c.strokeStyle='rgba(77,44,18,.45)'; c.lineWidth=5; for(const [a,b,e] of [[-26,-60,-300],[18,-90,-250],[-4,-180,-360]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo(a+10,(b+e)/2,a-4,e); c.stroke(); }
    forme(c,'#4d2c12',null,0,ell(-12,-200,16,24)); forme(c,'#2b1708',null,0,ell(-12,-198,9,15));
    /* les branches */
    for(const [x0,y0,x1,y1,w] of BR){ for(const [k,ww] of [['#4d2c12',w+10],['#8a5a2b',w]]){ c.strokeStyle=k; c.lineWidth=ww; c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-50,x1,y1); c.stroke(); } }
    /* la neige posée sur les branches */
    if(E.neige>.01){ c.save(); c.globalAlpha*=E.neige; c.fillStyle='#ffffff'; c.strokeStyle='#a5c8e4'; c.lineWidth=2;
      for(const [x0,y0,x1,y1,w] of BR){ const mx=(x0+x1)/2, my=(y0+y1)/2-50, pts=[];
        for(let k=0;k<=12;k++){ const u=.1+.88*k/12, bx=(1-u)*(1-u)*x0+2*u*(1-u)*mx+u*u*x1, by=(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*y1, tx=2*(1-u)*(mx-x0)+2*u*(x1-mx), ty=2*(1-u)*(my-y0)+2*u*(y1-my), L=Math.hypot(tx,ty)||1;
          let nx=ty/L, ny=-tx/L; if(ny>0){ nx=-nx; ny=-ny; } const hz=Math.abs(tx/L); pts.push([bx+nx*w*.34,by+ny*w*.34,w*(.28+.38*hz)]); }
        for(const [k,e] of [['#a5c8e4',5],['#ffffff',0]]){ c.strokeStyle=k; for(let i=0;i<pts.length-1;i++){ c.lineWidth=pts[i][2]+e; c.beginPath(); c.moveTo(pts[i][0],pts[i][1]); c.lineTo(pts[i+1][0],pts[i+1][1]); c.stroke(); } }
        const [ex,ey]=pts[pts.length-1]; forme(c,'#ffffff','#a5c8e4',2.5,ell(ex,ey-w*.15,w*.42,w*.3)); }
      if(sol){ forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(-200,10); d.quadraticCurveTo(-120,-30,-60,-14); d.quadraticCurveTo(0,-30,60,-14); d.quadraticCurveTo(120,-30,200,10); d.closePath(); }); }
      c.restore(); }
    /* les petites feuilles du printemps */
    if(E.jeunes>.01){ c.save(); c.globalAlpha*=E.jeunes; for(const [fx,fy,fr] of JEUNES){ forme(c,'#2f9e44',null,0,ell(fx,fy,fr+5)); } JEUNES.forEach(([fx,fy,fr],k)=>forme(c,k%2?'#8ce99a':'#69db7c',null,0,ell(fx,fy,fr))); c.restore(); }
    /* le grand feuillage : vert, ou orange */
    if(E.feuil>.01){ c.save(); c.globalAlpha*=Math.min(1,E.feuil); const B=mix(VB,RB,E.roux);
      for(const [fx,fy,fr] of FEU) forme(c,B,null,0,ell(fx,fy,fr+7));
      FEU.forEach(([fx,fy,fr],k)=>forme(c,mix(VERTS[k%3],ROUX[k%3],E.roux),null,0,ell(fx,fy,fr)));
      c.fillStyle='rgba(255,255,255,.16)'; for(const [fx,fy,fr] of FEU){ c.beginPath(); c.arc(fx-fr*.3,fy-fr*.32,fr*.38,0,7); c.fill(); }
      if(E.roux>.3){ c.globalAlpha*=Math.min(1,(E.roux-.3)*1.6); FEU.forEach(([fx,fy,fr],k)=>{ for(let i=0;i<3;i++){ const a=hasardSM(k*7+i)*6.28, d=fr*.55; feuilleSM(c,fx+Math.cos(a)*d,fy+Math.sin(a)*d,16,a,i%2?'#ffd43b':'#e8590c',RB); } }); }
      c.restore(); }
    /* les fleurs roses */
    if(E.fleurs>.01){ c.save(); c.globalAlpha*=Math.min(1,E.fleurs); const z=Math.min(1,E.fleurs*1.3); FLEURS.forEach(([fx,fy])=>fleurSM(c,fx,fy,17*z)); c.restore(); }
    /* les feuilles qui tombent, et le tas par terre */
    if(E.tombe>.01){ c.save(); c.globalAlpha*=Math.min(1,E.tombe);
      if(sol) for(let k=0;k<26;k++){ const u=hasardSM(k+300)*2-1; feuilleSM(c,u*250,-2+hasardSM(k+330)*14,17,hasardSM(k+360)*6,k%3?'#fd7e14':'#ffd43b',RB); }
      for(let k=0;k<12;k++){ const ph=(T*.32+hasardSM(k+200))%1, x0=(hasardSM(k+220)*2-1)*330, yy=-560+560*ph+(sol?0:-30), xx=x0+40*Math.sin(T*2+k)+ph*40; c.save(); c.globalAlpha*=Math.min(1,(1-ph)*6,ph*8); feuilleSM(c,xx,yy,20,T*2.2+k,k%2?'#fd7e14':'#e8590c',RB); c.restore(); }
      c.restore(); }
    c.restore(); }

  /* ---------- la forêt de chaque saison (plein écran) ---------- */
  const CIEL={hiver:['#a9bdd1','#e3ebf3'],printemps:['#74c0fc','#d0ebff'],ete:['#228be6','#a5d8ff'],automne:['#8fb8de','#ffe3c2']};
  const SOLC={hiver:['#f8f9fa','#dde7f1'],printemps:['#8ce99a','#69db7c'],ete:['#69db7c','#40c057'],automne:['#e0b46e','#c98d3f']};
  function sapinSM(c,x,yb,h,neige){ const w=h*.5; forme(c,'#6b4423','#3d2410',4,boite(x-h*.045,yb-h*.12,h*.09,h*.13,4));
    for(let k=0;k<3;k++){ const t=yb-h*.1-k*h*.26, b=h*.4, half=w/2*(1-k*.22); forme(c,'#2b6e4a','#164a30',4,d=>{ d.moveTo(x-half,t); d.lineTo(x,t-b); d.lineTo(x+half,t); d.closePath(); });
      if(neige) forme(c,'#ffffff','#a5c8e4',3,d=>{ d.moveTo(x,t-b-2); d.lineTo(x+half*.36,t-b*.58); d.quadraticCurveTo(x,t-b*.48,x-half*.36,t-b*.58); d.closePath(); }); } }
  function petitArbreSM(c,x,yb,h,sai){ c.lineCap='round'; c.strokeStyle='#5c3a1e'; c.lineWidth=h*.08; c.beginPath(); c.moveTo(x,yb); c.lineTo(x,yb-h*.6); c.stroke();
    if(sai==='hiver'){ c.lineWidth=h*.035; for(const [a,l] of [[-.7,.35],[.7,.35],[-.25,.42],[.3,.4]]){ c.beginPath(); c.moveTo(x,yb-h*.5); c.lineTo(x+Math.sin(a)*h*l,yb-h*.5-Math.cos(a)*h*l); c.stroke(); } return; }
    const k={printemps:['#8ce99a','#2f9e44'],ete:['#37b24d','#1b6e2d'],automne:['#fd7e14','#a84300']}[sai]; forme(c,k[0],k[1],4,ell(x,yb-h*.72,h*.32,h*.3));
    if(sai==='printemps') for(let i=0;i<5;i++) forme(c,'#fcc2d7','#d6336c',1.5,ell(x+Math.cos(i*1.3)*h*.18,yb-h*.72+Math.sin(i*1.3)*h*.15,h*.035)); }
  function foretSM(c,sai){ let g=c.createLinearGradient(0,0,0,HOR); g.addColorStop(0,CIEL[sai][0]); g.addColorStop(1,CIEL[sai][1]); c.fillStyle=g; c.fillRect(0,0,1920,HOR+10);
    if(sai==='ete'){ c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=60; forme(c,'#ffd43b','#f08c00',5,ell(1720,150,72)); c.restore(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.lineCap='round'; for(let k=0;k<10;k++){ const a=k*PI/5; c.beginPath(); c.moveTo(1720+Math.cos(a)*94,150+Math.sin(a)*94); c.lineTo(1720+Math.cos(a)*124,150+Math.sin(a)*124); c.stroke(); } }
    if(sai==='printemps'){ forme(c,'#ffe066','#f59f00',4,ell(1720,140,50)); }
    for(const [x,y,s] of sai==='ete'?[[1250,120,.8]]:[[1250,120,.9],[420,90,.7]]){ c.fillStyle=sai==='hiver'?'#f1f3f5':'#ffffff'; for(const [dx,dy,r] of [[-60,10,40],[-14,-12,54],[44,0,44],[86,14,30]]){ c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,7); c.fill(); } }
    const coll={hiver:['#e9eef5','#b8c6d6'],printemps:['#b2f2bb','#69db7c'],ete:['#8ce99a','#40c057'],automne:['#f0c27a','#c98d3f']}[sai];
    forme(c,coll[0],coll[1],4,d=>{ d.moveTo(-10,HOR); d.quadraticCurveTo(300,520,700,640); d.quadraticCurveTo(1100,520,1500,610); d.quadraticCurveTo(1760,560,1930,640); d.lineTo(1930,HOR+20); d.lineTo(-10,HOR+20); d.closePath(); });
    for(const [x,h] of [[90,190],[1380,170],[1840,200],[260,150]]) sapinSM(c,x,HOR+30,h,sai==='hiver');
    for(const [x,h] of [[180,160],[1490,150],[1700,170],[360,130],[1260,130]]) petitArbreSM(c,x,HOR+30,h,sai);
    g=c.createLinearGradient(0,HOR,0,1080); g.addColorStop(0,SOLC[sai][0]); g.addColorStop(1,SOLC[sai][1]); c.fillStyle=g; c.fillRect(0,HOR+20,1920,320);
    forme(c,null,'rgba(0,0,0,.08)',4,d=>{ d.moveTo(0,HOR+22); d.lineTo(1920,HOR+22); });
    if(sai==='printemps'||sai==='ete') for(let k=0;k<26;k++){ const x=(k*157+40)%1900, y=HOR+70+(k*61)%220; if(sai==='printemps') fleurSM(c,x,y,11); else { c.strokeStyle='#2b8a3e'; c.lineWidth=4; for(const d of [-7,0,7]){ c.beginPath(); c.moveTo(x+d*.4,y); c.lineTo(x+d,y-18); c.stroke(); } } }
    if(sai==='automne') for(let k=0;k<40;k++){ const x=(k*137+20)%1900, y=HOR+50+(k*53)%250; feuilleSM(c,x,y,15,k*1.7,k%3?'#fd7e14':'#ffd43b',RB); }
    if(sai==='hiver'){ c.strokeStyle='rgba(120,160,200,.35)'; c.lineWidth=5; for(const y of [900,980,1050]){ c.beginPath(); c.moveTo(0,y); c.quadraticCurveTo(960,y-30,1920,y+10); c.stroke(); } } }
  const FORET=Object.fromEntries(SAISONS.map(s=>[s,decorGF(c=>foretSM(c,s),true)]));
  /* deux saisons fondues : a → b, u */
  function foret2(c,a,b,u){ FORET[a](c); if(b&&b!==a&&u>.01){ c.save(); c.globalAlpha=u; FORET[b](c); c.restore(); } }
  function neigeTombe(c,T,a=1,{x0=0,w=1920,y0=0,h=1080}={}){ if(a<=.01) return; c.save(); c.globalAlpha*=a; c.fillStyle='rgba(255,255,255,.95)'; c.strokeStyle='rgba(120,150,190,.5)'; c.lineWidth=1.5;
    const n=Math.round(60*w*h/(1920*1080))+6; for(let k=0;k<n;k++){ const x=x0+(hasardSM(k)*w+Math.sin(T*.8+k)*22+T*10)%w, y=y0+(hasardSM(k+90)*h+T*(48+k%5*12))%h; c.beginPath(); c.arc(x,y,4+k%3*2,0,7); c.fill(); c.stroke(); } c.restore(); }

  /* ---------- Florian, garde forestier : pieds en (x, y), s l'échelle ; mains = [[x, y], [x, y]] en pixels (sa droite à gauche de l'écran) ;
     jum (0 → 1) : les jumelles montent de la poitrine aux yeux ; rit ---------- */
  const PEAU='#e8b48a', BPE='#9c5b34', KAKI='#7d8a45', KAKIB='#3f4720', PANT='#5c4a2e', PANTB='#2e2416';
  function jumellesSM(c,x,y,k=1){ c.save(); c.translate(x,y); c.scale(k,k); for(const g of [-1,1]){ forme(c,'#343a40','#111418',4,boite(g*24-17,-24,34,52,10)); forme(c,'#495057','#111418',3,boite(g*24-19,22,38,14,5)); forme(c,'#74c0fc','#111418',3,ell(g*24,36,11,5)); } forme(c,'#343a40','#111418',3,boite(-9,-12,18,22,4)); c.restore(); }
  function florianSM(c,x,y,s,T,{mains=null,jum=0,rit=.3,salue=0}={}){ const loc=([px,py])=>[(px-x)/s,(py-y)/s], b=1.5*Math.sin(T*2.1);
    c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; forme(c,'rgba(30,30,20,.26)',null,0,ell(0,4,112,15));
    /* le pantalon, les grosses chaussures */ for(const g of [-1,1]){ forme(c,PANT,PANTB,5,d=>{ d.moveTo(g*6,-262); d.lineTo(g*62,-262); d.lineTo(g*56,-36); d.lineTo(g*12,-36); d.closePath(); }); forme(c,'#5c3317','#2b1708',4,d=>{ d.moveTo(g*8,-50); d.lineTo(g*60,-50); d.quadraticCurveTo(g*82,-36,g*82,-4); d.lineTo(g*8,-4); d.closePath(); }); forme(c,null,'#2b1708',3,d=>{ d.moveTo(g*14,-34); d.lineTo(g*60,-34); }); }
    /* la chemise kaki : poches, écusson vert (sans mot) */
    forme(c,KAKI,KAKIB,5,d=>{ d.moveTo(-76,-440); d.quadraticCurveTo(-82,-456,-58,-458); d.lineTo(58,-458); d.quadraticCurveTo(82,-456,76,-440); d.lineTo(72,-250); d.lineTo(-72,-250); d.closePath(); });
    forme(c,'#4f5a2a',KAKIB,4,boite(-74,-262,148,22,4)); forme(c,'#d4a72c','#7a5a00',3,boite(-14,-264,28,26,5));
    forme(c,null,KAKIB,4,d=>{ d.moveTo(0,-452); d.lineTo(0,-262); }); for(const v of [-420,-370,-320]) forme(c,'#e9ecef','#495057',2,ell(5,v,5));
    for(const g of [-1,1]){ forme(c,'#8f9c52',KAKIB,3,boite(g>0?14:-56,-410,42,40,5)); forme(c,null,KAKIB,3,d=>{ d.moveTo(g>0?14:-56,-398); d.lineTo(g>0?56:-14,-398); }); }
    forme(c,'#2b8a3e','#1b4d2a',3,d=>{ d.moveTo(-56,-438); d.lineTo(-30,-438); d.lineTo(-30,-418); d.quadraticCurveTo(-43,-404,-56,-418); d.closePath(); }); forme(c,'#8ce99a',null,0,d=>{ d.moveTo(-43,-434); d.lineTo(-36,-420); d.lineTo(-50,-420); d.closePath(); });
    forme(c,'#9aa65d',KAKIB,3,d=>{ d.moveTo(-30,-458); d.lineTo(0,-430); d.lineTo(30,-458); d.lineTo(14,-466); d.lineTo(0,-450); d.lineTo(-14,-466); d.closePath(); });
    /* les jumelles et leur courroie */
    const jy=mel(-358,-512,jum), H=mains?mains.map(loc):[[-88,-252],[90,-254+b]];
    c.strokeStyle='#5c3317'; c.lineWidth=6; c.beginPath(); c.moveTo(-26,-462); c.lineTo(-40,jy+(jum>.5?-6:-20)); c.moveTo(26,-462); c.lineTo(40,jy+(jum>.5?-6:-20)); c.stroke();
    const S=[[-64,-436],[64,-436]];
    S.forEach(([sx,sy],i)=>{ const [hx,hy]=H[i], g=i?1:-1, cx=(sx+hx)/2+g*26, cy=Math.max(sy,hy)+46; c.lineCap='round';
      for(const [k,w] of [[KAKIB,42],[KAKI,34]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(cx,cy,hx,hy); c.stroke(); } c.lineCap='butt'; });
    /* la tête : barbe courte, chapeau de garde forestier à large bord */
    c.save(); c.translate(0,b*.6); forme(c,PEAU,BPE,4,boite(-20,-482,40,34,8));
    for(const g of [-1,1]) forme(c,PEAU,BPE,4,ell(g*62,-512,11,15)); forme(c,PEAU,BPE,5,ell(0,-516,60,66));
    forme(c,'#6b4423','#3b2314',3,d=>{ d.moveTo(-58,-500); d.quadraticCurveTo(-56,-446,0,-448); d.quadraticCurveTo(56,-446,58,-500); d.quadraticCurveTo(40,-470,24,-478); d.quadraticCurveTo(0,-490,-24,-478); d.quadraticCurveTo(-40,-470,-58,-500); d.closePath(); });
    if(jum<.5) for(const g of [-1,1]){ forme(c,'#fff',BPE,2.5,ell(g*23,-520,12,13)); forme(c,'#4a6b2c',null,0,ell(g*23+1,-518,7)); forme(c,'#111',null,0,ell(g*23+1,-518,3.6)); forme(c,'#fff',null,0,ell(g*23+4,-521,2.4)); c.strokeStyle='#3b2314'; c.lineWidth=5; c.beginPath(); c.moveTo(g*12,-540); c.lineTo(g*36,-542); c.stroke(); }
    forme(c,'#d08a5c',null,0,ell(0,-500,8,6)); const ro=5+8*rit; forme(c,'#ffffff','#5c3317',3.5,d=>{ d.ellipse(0,-478,18,ro,0,.1,PI-.1); d.closePath(); });
    forme(c,'#8a5a2b','#4d2c12',4,ell(0,-566,124,20)); forme(c,'#a0703c','#4d2c12',4,d=>{ d.moveTo(-56,-566); d.quadraticCurveTo(-60,-628,-26,-640); d.lineTo(-8,-626); d.lineTo(8,-626); d.lineTo(26,-640); d.quadraticCurveTo(60,-628,56,-566); d.closePath(); });
    forme(c,'#4d2c12',null,0,boite(-57,-590,114,16,4)); c.restore();
    jumellesSM(c,0,jy,1);
    H.forEach(([hx,hy])=>{ forme(c,PEAU,BPE,5,ell(hx,hy,21,19)); forme(c,PEAU,BPE,4,boite(hx-19,hy-25,13,28,7)); }); c.restore(); }
  /* les mains de Florian : jumelles aux yeux (jum = 1) ou au repos ; une main levée (salue) ; une main tendue vers (px, py) */
  function mainsFlo(x,y,s,T,{jum=0,salue=0,tend=null,tu=0}={}){ const rep=[[x-88*s,y-252*s],[x+90*s,y-254*s]], yeux=[[x-46*s,y-500*s],[x+46*s,y-500*s]];
    let H=rep.map((p,i)=>[mel(p[0],yeux[i][0],jum),mel(p[1],yeux[i][1],jum)]);
    if(tend&&tu>.01) H[0]=[mel(H[0][0],tend[0],tu),mel(H[0][1],tend[1],tu)];
    if(salue>.01){ const w=Math.sin(T*9)*20; H[1]=[mel(H[1][0],x+150*s+w*.4,salue),mel(H[1][1],y-620*s,salue)]; } return H; }

  /* ---------- l'écureuil roux, assis sur une branche : (x, y) ses pattes, s ---------- */
  function ecureuilSM(c,x,y,s,T){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const R='#d9622b', RB2='#7a2e0e';
    forme(c,R,RB2,4,d=>{ d.moveTo(10,-10); d.bezierCurveTo(70,-10,80,-90,50,-120); d.bezierCurveTo(30,-140,60,-160,80,-140); d.bezierCurveTo(110,-90,90,10,20,0); d.closePath(); });
    forme(c,R,RB2,4,ell(-6,-40,30,40)); forme(c,'#ffe8cc',null,0,ell(-16,-34,14,26)); forme(c,R,RB2,4,ell(-14,-92,26,23));
    for(const g of [-1,1]) forme(c,R,RB2,3,d=>{ d.moveTo(-14+g*10,-108); d.lineTo(-14+g*16,-130); d.lineTo(-14+g*20,-106); d.closePath(); });
    forme(c,'#111',null,0,ell(-26,-96,4.5)); forme(c,'#fff',null,0,ell(-24.5,-97.5,1.6)); forme(c,'#3b1a08',null,0,ell(-40,-88,4,3));
    forme(c,'#a0522d',RB2,3,ell(-30,-56,9,7)); forme(c,'#8a5a2b','#4d2c12',3,ell(-36,-60,7,8)); forme(c,R,RB2,3,ell(-4,-4,16,7)); c.restore(); }

  /* ---------- 00 : la forêt d'été, le grand arbre, Florian ---------- */
  const AX0=620, AY0=990, AS0=.92, FL0={x:1190,y:SOL,s:1.02};
  function accroche(c,T){ FORET.ete(c);
    arbreSM(c,AX0,AY0,AS0,E_,T,{l:lumGF(T,tArbre0-.1,tCoeur+.9,.3,.5)});
    const za=zoom(T,tAnim-.15,.4); if(za>0){ c.save(); c.translate(AX0+250,AY0+6); c.scale(Math.min(1.15,za),Math.min(1.15,za)); forme(c,'rgba(30,30,20,.22)',null,0,ell(0,0,50,8)); ecureuilSM(c,0,0,1.0,T); c.restore(); }
    const jum=passe(T,tReg0-.35,tReg0+.25), tu=passe(T,tProt-.3,tProt+.3)*(1-passe(T,tAnim+.6,tAnim+1.1));
    florianSM(c,FL0.x,FL0.y,FL0.s,T,{mains:mainsFlo(FL0.x,FL0.y,FL0.s,T,{jum,tend:[FL0.x-230,FL0.y-420],tu}),jum,rit:lumGF(T,tFlo0-.2,tProt,.3,.4)*.6+.2}); }

  /* ---------- 01 : les quatre saisons du même arbre ---------- */
  const AX1=820, AY1=985, AS1=.95, FL1={x:250,y:SOL,s:1.0};
  const CLES1=[[-1,H],[tPrin1-.15,{neige:0}],[tFleur1-.15,{fleurs:1}],[tFeu1-.15,{jeunes:1}],[tEte1-.15,{fleurs:0,jeunes:0,feuil:1}],[tOr1-.45,{roux:1}],[tTomb1-.15,{tombe:1,feuil:.75}],[tHiv2-.15,H]];
  const etats1=(()=>{ let e={...H}; return CLES1.map(([t,p])=>{ e={...e,...p}; return [t,e]; }); })();
  function etatA(T,cles,d=.6){ let cur=cles[0][1]; for(let i=1;i<cles.length;i++){ const [t,p]=cles[i]; if(T<t) break; cur=mixE(cur,p,passe(T,t,t+d)); } return cur; }
  const FOND1=[[-1,'hiver'],[tPrin1-.15,'printemps'],[tEte1-.15,'ete'],[tAut1-.15,'automne'],[tHiv2-.15,'hiver']];
  function fondA(T,cles,d=.6){ let a=cles[0][1], b=null, u=0; for(let i=1;i<cles.length;i++){ const [t,s]=cles[i]; if(T<t) break; const v=passe(T,t,t+d); if(v<1){ b=s; u=v; } else { a=s; b=null; u=0; } } return [a,b,u]; }
  function saisons01(c,T){ const [a,b,u]=fondA(T,FOND1); foret2(c,a,b,u); const E=etatA(T,etats1);
    arbreSM(c,AX1,AY1,AS1,E,T); neigeTombe(c,T,(a==='hiver'?1-u:0)+(b==='hiver'?u:0));
    florianSM(c,FL1.x,FL1.y,FL1.s,T,{mains:mainsFlo(FL1.x,FL1.y,FL1.s,T,{}),rit:.4}); }

  /* ---------- 02 : la roue des douze mois, autour de l'arbre ---------- */
  const COULM=['#339af0','#74c0fc','#b2f2bb','#f783ac','#69db7c','#ffe066','#fcc419','#f59f00','#ff922b','#e8590c','#a9744f','#1971c2'];
  const BORDM=['#0b4a8f','#1864ab','#2b8a3e','#a61e5a','#1b6e2d','#a86f00','#a86f00','#8a5a00','#a84300','#7a2e0e','#5c3317','#0b3570'];
  const saisonDuMois=k=>[0,1,11].includes(k)?'hiver':k<5?'printemps':k<8?'ete':'automne';
  /* rot = la rotation de la roue (0 : janvier en haut) ; coul[k], L[k] = la couleur (0 gris → 1) et la lumière de chaque case ; z = son arrivée */
  function roueSM(c,cx,cy,R,r,rot,{coul=[],L=[],z=[],fl=1}={}){ c.save(); c.lineJoin='round'; const ga=.012;
    for(let k=0;k<12;k++){ const zz=z[k]??1; if(zz<=.01) continue; const a0=-PI/2+(k-.5)*PI/6+rot+ga, a1=a0+PI/6-2*ga, am=(a0+a1)/2, q=coul[k]??1, l=Math.min(1,L[k]||0);
      const mx=cx+Math.cos(am)*(R+r)/2, my=cy+Math.sin(am)*(R+r)/2; c.save(); c.translate(mx,my); c.scale(zz,zz); c.translate(-mx,-my);
      const sect=d=>{ d.arc(cx,cy,R,a0,a1); d.arc(cx,cy,r,a1,a0,true); d.closePath(); };
      if(l>.01){ c.save(); c.globalAlpha*=l; c.shadowColor='#ffb700'; c.shadowBlur=44; forme(c,null,'#ffd43b',22,sect); c.restore(); }
      forme(c,mix('#dee2e6',COULM[k],q),mix('#868e96',BORDM[k],q),5,sect);
      if(l>.01){ c.save(); c.globalAlpha*=l; forme(c,null,'#ffe34d',9,sect); c.restore(); }
      c.restore(); }
    /* la flèche fixe, en haut */ if(fl>.01){ c.save(); c.globalAlpha*=fl; forme(c,'#e8590c','#a63c06',4,d=>{ d.moveTo(cx-30,cy-R-58); d.lineTo(cx+30,cy-R-58); d.lineTo(cx,cy-R-8); d.closePath(); }); c.restore(); }
    c.restore(); }
  const RC=[900,548], RR=[438,300];
  function rotMois(T){ let k=0, v=0; for(let i=1;i<12;i++){ if(T>=MOIS[i]-.12){ k=i; v=passe(T,MOIS[i]-.12,MOIS[i]+.2); } } let rot=-(k-1+v)*PI/6; if(k===0) rot=0;
    if(T>=tJan2-.15) rot=-(11+passe(T,tJan2-.15,tJan2+.3))*PI/6; return rot; }
  function moisCourant(T){ let k=0; for(let i=0;i<12;i++) if(T>=MOIS[i]-.12) k=i; return k; }
  const FL2={x:225,y:SOL,s:.98};
  function mois02(c,T){ const k=moisCourant(T), sai=T<MOIS[0]-.12?'hiver':T>=tJan2-.15?'hiver':saisonDuMois(k);
    /* le fond : la forêt de la saison du mois */
    const cles=[[-1,'hiver'],[MOIS[2]-.12,'printemps'],[MOIS[5]-.12,'ete'],[MOIS[8]-.12,'automne'],[MOIS[11]-.12,'hiver']], [a,b,u]=fondA(T,cles,.5); foret2(c,a,b,u);
    c.save(); c.globalAlpha=.55; forme(c,'#fff9ef',null,0,ell(RC[0],RC[1],RR[0]+30,RR[0]+30)); c.restore();
    const E=etatA(T,[[-1,H],[MOIS[2]-.12,P_],[MOIS[5]-.12,E_],[MOIS[8]-.12,A_],[MOIS[11]-.12,H]],.5);
    arbreSM(c,RC[0],RC[1]+235,.5,E,T); neigeTombe(c,T,((a==='hiver'?1-u:0)+(b==='hiver'?u:0))*.7,{x0:RC[0]-300,w:600,y0:RC[1]-300,h:600});
    const z=MOIS.map((t,i)=>passe(T,tDouze-.2+i*.07,tDouze+.15+i*.07)), coul=MOIS.map(t=>passe(T,t-.1,t+.2));
    const L=MOIS.map((t,i)=>Math.max(lum(T,t,.6),i===0?lumGF(T,tJan2-.05,1e9,.25):0,i===11?lum(T,tDec2,.9):0));
    roueSM(c,RC[0],RC[1],RR[0],RR[1],rotMois(T),{coul,L,z,fl:passe(T,tDouze,tDouze+.4)});
    florianSM(c,FL2.x,FL2.y,FL2.s,T,{mains:mainsFlo(FL2.x,FL2.y,FL2.s,T,{}),rit:.5}); }

  /* ---------- Q1 : trois panneaux, le même arbre (A fleurs, B neige, C orange) ---------- */
  /* un panneau : (x, y, w, h) ; sai = la saison ; l = la lueur ; pieds = les deux poteaux plantés dans le sol (jusqu'à yb) */
  function panneauSM(c,x,y,w,h,sai,T,{l=0,pieds=null,cadre=10}={}){ c.save(); c.lineJoin='round';
    if(pieds) for(const u of [.22,.78]) forme(c,'#8a5530','#4d2c12',5,boite(x+w*u-12,y+h-10,24,pieds-(y+h)+10,5));
    if(l>.01) halo(c,l,()=>forme(c,'#ffd43b',null,0,boite(x-16,y-16,w+32,h+32,30)));
    forme(c,'#8a5530','#4d2c12',5,boite(x-cadre,y-cadre,w+2*cadre,h+2*cadre,20));
    c.save(); c.beginPath(); c.roundRect(x,y,w,h,12); c.clip();
    const yh=y+h*.8; let g=c.createLinearGradient(0,y,0,yh); g.addColorStop(0,CIEL[sai][0]); g.addColorStop(1,CIEL[sai][1]); c.fillStyle=g; c.fillRect(x,y,w,h);
    if(sai==='ete'){ c.save(); c.shadowColor='#ffd43b'; c.shadowBlur=30; forme(c,'#ffd43b','#f08c00',4,ell(x+w*.84,y+h*.11,w*.075)); c.restore(); }
    g=c.createLinearGradient(0,yh,0,y+h); g.addColorStop(0,SOLC[sai][0]); g.addColorStop(1,SOLC[sai][1]); c.fillStyle=g; c.fillRect(x,yh,w,h*.2+2);
    if(sai==='printemps') for(let k=0;k<6;k++) fleurSM(c,x+w*(.08+k*.17),yh+h*.1+(k%2)*h*.05,w*.022);
    const s=Math.min(w*.94/820,h*.8/920), E=ETAT[sai]; arbreSM(c,x+w/2,yh+h*.1,s,E,T);
    if(sai==='hiver') neigeTombe(c,T,1,{x0:x,w,y0:y,h});
    c.restore(); if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); forme(c,null,'#ffd43b',8,boite(x-cadre/2,y-cadre/2,w+cadre,h+cadre,16)); c.restore(); } c.restore(); }
  const Q1S=['printemps','hiver','automne'];
  const FONDQ=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,GQ); g.addColorStop(0,'#e7f5ff'); g.addColorStop(1,'#f8f9fa'); c.fillStyle=g; c.fillRect(0,0,1920,GQ+4);
    g=c.createLinearGradient(0,GQ,0,1080); g.addColorStop(0,'#b08458'); g.addColorStop(1,'#8f6640'); c.fillStyle=g; c.fillRect(0,GQ,1920,180); forme(c,null,'#6b4423',4,d=>{ d.moveTo(0,GQ); d.lineTo(1920,GQ); });
    for(let k=0;k<22;k++){ const x=(k*173+30)%1900, y=GQ+30+(k*47)%140; forme(c,'#a8a29a','#6c645c',2,ell(x,y,9+k%3*3,6+k%2*2)); } },true);
  const ptPast=([x,y])=>({type:'disque',x,y:y-55.7,t:0}), PP1=PQ.map(([x,y,w])=>ptPast([x+w/2,y-58])), OP1={dirs:[PI/2,PI/2,PI/2]};
  function question1(c,T){ FONDQ(c); const tl=K.Qs[0][2];
    PQ.forEach((p,i)=>panneauSM(c,...p,Q1S[i],T,{l:lum(T,cq1[i],1.05),pieds:GQ+40}));
    K.pastilles(c,T,0,PP1,OP1); }
  /* R1 : les feuilles tombent du panneau C sur le sol ; le tas grossit ; Ti Margo saute dedans */
  const TAS=[1050,GQ+105], tS0=tSaute-.12, tLand=tS0+.55;
  function tasSM(c,T,g){ if(g<=.01) return; const [x,y]=TAS; for(let k=0;k<40;k++){ const u=hasardSM(k+500)*2-1, v=hasardSM(k+540); if(v>g) continue; feuilleSM(c,x+u*170*(.5+.5*g),y-v*46*g+Math.abs(u)*20,20,hasardSM(k+580)*6,k%3?'#fd7e14':k%2?'#ffd43b':'#e8590c',RB); } }
  function reponse1(c,T){ FONDQ(c); const lC=lumGF(T,tAutR-.1,1e9,.3);
    const L=[lumGF(T,tFleurR-.1,tHivR-.4,.3),lumGF(T,tNeigeR-.1,finR1,.3),Math.max(lumGF(T,tC1-.05,1e9,.25),lC)];
    PQ.forEach((p,i)=>panneauSM(c,...p,Q1S[i],T,{l:L[i],pieds:GQ+40}));
    /* les feuilles quittent le panneau C et tombent sur le sol */
    const [x,y,w,h]=PQ[2], ch=passe(T,tTombR-.4,tTombR+.2);
    if(ch>.01) for(let k=0;k<14;k++){ const ph=((T-tTombR)*.45+hasardSM(k+700))%1, xx=x+w*(.12+.76*hasardSM(k+720))+30*Math.sin(T*2+k), yy=y+h*.5+(TAS[1]-y-h*.5)*ph; c.save(); c.globalAlpha=ch*Math.min(1,(1-ph)*5); feuilleSM(c,xx,yy,22,T*2+k,k%2?'#fd7e14':'#e8590c',RB); c.restore(); }
    tasSM(c,T,passe(T,tTombR-.2,tTombR+1.8));
    /* l'envolée de feuilles quand Ti Margo atterrit */
    const ue=entreE(T,tLand-.05,tLand+1.1); if(ue>0&&ue<1){ c.save(); c.globalAlpha=1-ue; for(let k=0;k<16;k++){ const a=-PI*.95+k*PI*.9/15, v=160+(k%4)*45; feuilleSM(c,TAS[0]+Math.cos(a)*v*ue,TAS[1]-20+Math.sin(a)*v*ue+300*ue*ue,20,k+T*6,k%2?'#fd7e14':'#ffd43b',RB); } c.restore(); }
    K.pastilles(c,T,0,PP1,OP1); }

  /* ---------- Q2 : la cabane du garde ; Ti Margo en pyjama devant la porte ouverte ; la petite roue sur janvier ; trois patères ---------- */
  const PORTE=[110,330,290,640], ROUE2=[590,200,120,62], PAT=[560,850,1115], RAIL2=470, KO=1.1;
  function chapeauSM(c,x,y,k=1){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round';
    forme(c,'#f3d36b','#a5791d',5,ell(0,0,116,28)); forme(c,'#f3d36b','#a5791d',5,d=>{ d.moveTo(-62,-4); d.quadraticCurveTo(-64,-86,0,-88); d.quadraticCurveTo(64,-86,62,-4); d.closePath(); });
    c.strokeStyle='rgba(165,121,29,.45)'; c.lineWidth=3; for(const v of [-60,-40]){ c.beginPath(); c.moveTo(-58,v+14); c.quadraticCurveTo(0,v,58,v+14); c.stroke(); }
    forme(c,'#e03131','#8f1111',3,d=>{ d.moveTo(-62,-34); d.quadraticCurveTo(0,-44,62,-34); d.lineTo(62,-16); d.quadraticCurveTo(0,-26,-62,-16); d.closePath(); }); forme(c,'#e03131','#8f1111',3,d=>{ d.moveTo(50,-26); d.lineTo(84,-6); d.lineTo(70,4); d.closePath(); }); c.restore(); }
  /* le gros manteau rouge : le haut (la boucle) en (x, y) */
  function manteauSM(c,x,y,k=1){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; const R='#e03131', RB3='#8f1111';
    forme(c,null,RB3,5,d=>{ d.moveTo(-10,16); d.quadraticCurveTo(0,-6,10,16); });
    for(const g of [-1,1]) forme(c,R,RB3,5,d=>{ d.moveTo(g*60,30); d.quadraticCurveTo(g*108,50,g*112,150); d.lineTo(g*118,290); d.lineTo(g*80,296); d.lineTo(g*72,150); d.closePath(); });
    forme(c,R,RB3,5,d=>{ d.moveTo(-64,28); d.quadraticCurveTo(0,8,64,28); d.lineTo(84,330); d.quadraticCurveTo(0,346,-84,330); d.closePath(); });
    forme(c,'#f8f9fa','#adb5bd',4,d=>{ d.moveTo(-64,28); d.quadraticCurveTo(-30,-10,0,30); d.quadraticCurveTo(30,-10,64,28); d.quadraticCurveTo(30,46,0,40); d.quadraticCurveTo(-30,46,-64,28); d.closePath(); });
    forme(c,null,RB3,4,d=>{ d.moveTo(0,40); d.lineTo(0,336); }); for(const v of [90,160,230]) forme(c,'#ffd43b','#a86f00',3,ell(-14,v,9));
    for(const g of [-1,1]){ forme(c,'#c92a2a',RB3,3,boite(g>0?14:-62,200,48,44,6)); forme(c,'#f8f9fa','#adb5bd',3,boite(g*98-20,282,40,18,6)); } c.restore(); }
  /* les sandales, pendues par leurs brides : le haut en (x, y) */
  function sandalesSM(c,x,y,k=1){ c.save(); c.translate(x,y); c.scale(k,k); c.lineJoin='round'; c.lineCap='round';
    for(const g of [-1,1]){ c.save(); c.translate(g*52,0); c.rotate(-g*.08);
      c.strokeStyle='#1c7ed6'; c.lineWidth=10; c.beginPath(); c.moveTo(-g*44,0); c.quadraticCurveTo(-30*g,40,-28*g,84); c.stroke();
      forme(c,'#ffa94d','#a84300',5,d=>{ d.moveTo(-34,90); d.quadraticCurveTo(-40,170,-26,236); d.quadraticCurveTo(0,262,26,236); d.quadraticCurveTo(40,170,34,90); d.quadraticCurveTo(0,64,-34,90); d.closePath(); });
      forme(c,'#ffd8a8',null,0,d=>{ d.moveTo(-22,100); d.quadraticCurveTo(-26,170,-16,222); d.quadraticCurveTo(0,238,16,222); d.quadraticCurveTo(26,170,22,100); d.quadraticCurveTo(0,82,-22,100); d.closePath(); });
      for(const v of [118,190]){ c.strokeStyle='#1864ab'; c.lineWidth=16; c.beginPath(); c.moveTo(-38,v); c.quadraticCurveTo(0,v-12,38,v); c.stroke(); c.strokeStyle='#4dabf7'; c.lineWidth=10; c.stroke(); } c.restore(); }
    c.restore(); }
  /* les objets aux patères : i = 0 chapeau, 1 manteau, 2 sandales ; le haut de chacun sous sa patère */
  const OBJ=[(c,x,y,k)=>chapeauSM(c,x,y+118*k,k),(c,x,y,k)=>manteauSM(c,x,y-4,k),(c,x,y,k)=>sandalesSM(c,x,y+6,k)];
  const LUE2=[[560,640,160,100],[850,680,155,215],[1115,640,135,165]];
  function cabaneSM(c){ /* le mur de rondins */ let g=c.createLinearGradient(0,0,0,960); g.addColorStop(0,'#c98d5c'); g.addColorStop(1,'#a86b3f'); c.fillStyle=g; c.fillRect(0,0,1920,960);
    for(let y=0;y<960;y+=72){ forme(c,'rgba(255,255,255,.08)',null,0,boite(-10,y+6,1940,24,12)); forme(c,null,'rgba(77,44,18,.45)',5,d=>{ d.moveTo(0,y); d.lineTo(1920,y); }); }
    /* le plancher */ g=c.createLinearGradient(0,960,0,1080); g.addColorStop(0,'#8a5530'); g.addColorStop(1,'#6b3f1f'); c.fillStyle=g; c.fillRect(0,960,1920,120); forme(c,null,'#4d2c12',5,d=>{ d.moveTo(0,960); d.lineTo(1920,960); });
    c.strokeStyle='rgba(40,20,5,.35)'; c.lineWidth=3; for(let x=0;x<1920;x+=140){ c.beginPath(); c.moveTo(x,962); c.lineTo(x-60,1080); c.stroke(); }
    /* la porte ouverte : dehors, la neige ; le battant contre le mur */
    const [x,y,w,h]=PORTE; forme(c,'#5c3317','#2b1708',6,boite(x-24,y-24,w+48,h+28,6));
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'#a9bdd1'); g.addColorStop(.62,'#e3ebf3'); g.addColorStop(.62,'#f8f9fa'); g.addColorStop(1,'#dde7f1'); c.fillStyle=g; c.fillRect(x,y,w,h);
    sapinSM(c,x+60,y+h*.66,190,true); sapinSM(c,x+w-70,y+h*.64,240,true); c.strokeStyle='#5c3a1e'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.5,y+h*.64); c.lineTo(x+w*.5,y+h*.38); c.moveTo(x+w*.5,y+h*.48); c.lineTo(x+w*.36,y+h*.36); c.moveTo(x+w*.5,y+h*.44); c.lineTo(x+w*.66,y+h*.33); c.stroke();
    c.fillStyle='#ffffff'; for(const [a,b] of [[.36,.355],[.66,.325],[.5,.375]]){ c.beginPath(); c.ellipse(x+w*a,y+h*b,14,6,0,0,7); c.fill(); }
    c.restore(); forme(c,null,'#2b1708',6,boite(x,y,w,h,2));
    forme(c,'#8a5530','#4d2c12',5,d=>{ d.moveTo(x,y); d.lineTo(x-80,y+40); d.lineTo(x-80,y+h+10); d.lineTo(x,y+h); d.closePath(); }); forme(c,'#ffd43b','#a86f00',3,ell(x-62,y+h*.52,8));
    forme(c,'#f8f9fa','#a5c8e4',3,d=>{ d.moveTo(x,y+h); d.quadraticCurveTo(x+w*.5,y+h-40,x+w,y+h); d.closePath(); });
    /* le rail des patères */ forme(c,'#6b3f1f','#3d2410',5,boite(440,RAIL2-18,820,30,6)); for(const px of PAT){ forme(c,'#4d2c12','#2b1708',3,boite(px-8,RAIL2-6,16,30,5)); forme(c,'#8a5530','#2b1708',3,ell(px,RAIL2+24,12,9)); } }
  const CAB=decorGF(cabaneSM,true);
  function flocDehors(c,T,a=1){ const [x,y,w,h]=PORTE; neigeTombe(c,T,a,{x0:x,w,y0:y,h:h-30}); }
  const PP2=PAT.map(x=>ptPast([x,410])), OP2={dirs:[PI/2,PI/2,PI/2]};
  function roue2(c,T,enR){ const [x,y,R,r]=ROUE2; forme(c,'#fff9ef','#8a5530',6,ell(x,y,R+16,R+16)); arbreSM(c,x,y+r*.95,.12,H,T,{sol:false});
    const L=Array(12).fill(0); L[0]=enR?0:Math.max(lumGF(T,tJanQ-.05,tJanQ+1.2,.25),lumGF(T,tJanQ2-.05,tHivQ+1.2,.25));
    roueSM(c,x,y,R,r,0,{L}); }
  function question2(c,T){ CAB(c); flocDehors(c,T); roue2(c,T,false);
    const L=[0,1,2].map(i=>lum(T,cq2[i],1.05)); PAT.forEach((px,i)=>{ if(L[i]>.01) halo(c,L[i],()=>forme(c,'rgba(255,212,59,.7)',null,0,ell(...LUE2[i]))); OBJ[i](c,px,RAIL2+24,KO); });
    K.pastilles(c,T,1,PP2,OP2); }
  /* R2 : Ti Margo marche jusqu'au manteau, le prend (il quitte la patère), l'enfile ; puis il revient à la porte */
  const XP=255, XM=670, tW0=tFroidS-1.3, tW1=tFroidS-.2, tG=tMets-.25, tC=tMant-.1, tEnf0=tC, tEnf1=tC+.5, tB0=tEnf1+.35, tB1=tChapS-.15;
  /* la main droite de Ti Margo (pixels) : elle va saisir le manteau sur le côté (G0), puis le ramène contre son corps (G1) ; le manteau suit la main */
  const PRISE=[-60*KO,220*KO], G0=[PAT[1]+PRISE[0],RAIL2+20+PRISE[1]], G1=[XM-20,760], REPOS=[XM+105,800];
  function mainR2(T){ if(T<tG){ const u=passe(T,tW1,tG); return [mel(REPOS[0],G0[0],u),mel(REPOS[1],G0[1],u)]; } const u=passe(T,tG,tC); return [mel(G0[0],G1[0],u),mel(G0[1],G1[1],u)]; }
  function reponse2(c,T){ CAB(c); flocDehors(c,T); roue2(c,T,true);
    const L=[lumGF(T,tChapS-.1,finR2,.3),0,lumGF(T,tSandS-.1,finR2,.3)], va=1-passe(T,tC-.05,tC+.3);
    PAT.forEach((px,i)=>{ if(L[i]>.01) halo(c,L[i],()=>forme(c,'rgba(255,212,59,.7)',null,0,ell(...LUE2[i]))); if(i!==1) OBJ[i](c,px,RAIL2+24,KO); });
    /* le manteau : à sa patère, puis dans la main de Ti Margo, qui l'enfile */
    if(va>.01){ const [hx,hy]=T<tG?G0:mainR2(T); const k=T<tG?KO:mel(KO,.8,passe(T,tG,tC)); c.save(); c.globalAlpha=va; manteauSM(c,hx-PRISE[0]*k/KO,hy-PRISE[1]*k/KO,k); c.restore(); }
    K.pastilles(c,T,1,PP2,OP2); }
  /* après R2 : dehors, dans la neige ; Florian regarde avec ses jumelles */
  const AXD=1000, FLD={x:1560,y:SOL,s:1.0};
  function dehors(c,T){ FORET.hiver(c); arbreSM(c,AXD,985,.95,H,T); neigeTombe(c,T);
    florianSM(c,FLD.x,FLD.y,FLD.s,T,{mains:mainsFlo(FLD.x,FLD.y,FLD.s,T,{jum:passe(T,finR2+1.2,finR2+1.8)*(1-passe(T,tBrr-.2,tBrr+.3))}),jum:passe(T,finR2+1.2,finR2+1.8)*(1-passe(T,tBrr-.2,tBrr+.3)),rit:lumGF(T,tBrr,tPieds+1,.3,.4)*.6+.2}); }

  /* ---------- 05 : ce que tu as appris : quatre panneaux, l'arbre de chaque saison ---------- */
  const PB=[610,165,1280,720], AW=292, AH=600, AXA=[0,1,2,3].map(i=>PB[0]+18+i*(AW+22)), AYA=PB[1]+60;
  const D05=decorGF(c=>{ foretSM(c,'printemps'); c.save(); c.globalAlpha=.5; c.fillStyle='#fff9ef'; c.fillRect(0,0,1920,1080); c.restore(); forme(c,'#8a5530','#4d2c12',8,boite(...PB,26)); },true);
  function appris(c,T){ D05(c);
    SAISONS.forEach((s,i)=>{ const l=Math.max(lumGF(T,SA[i]-.08,1e9,.25),lum(T,tChangeA+i*.28,.35)); const on=passe(T,SA[i]-.15,SA[i]+.2);
      panneauSM(c,AXA[i],AYA,AW,AH,s,T,{l,cadre:8}); if(on<1){ c.save(); c.globalAlpha=.55*(1-on); forme(c,'#fff9ef',null,0,boite(AXA[i],AYA,AW,AH,12)); c.restore(); } }); }

  /* ---------- 06 : la fin, dans la forêt d'hiver ---------- */
  const FLF={x:1180,y:SOL,s:1.02};
  function finSM(c,T){ FORET.hiver(c); arbreSM(c,600,985,.92,H,T); neigeTombe(c,T);
    const sa=passe(T,f+.1,f+.5); florianSM(c,FLF.x,FLF.y,FLF.s,T,{mains:mainsFlo(FLF.x,FLF.y,FLF.s,T,{salue:sa}),rit:.8}); }

  /* ---------- les habits 3D de Ti Margo : le pyjama (bleu clair, rayé blanc), le gros manteau rouge qui s'enfile ---------- */
  const grp=p=>{ const g=new THREE.Group(); p.add(g); g.visible=false; return g; };
  const PYJ=toon(0x91c8f6), PYJB=toon(0xffffff), ROUGE=toon(0xe03131);
  const pyjama=grp(tronc); piece(pyjama,new THREE.SphereGeometry(1,32,24).scale(.385,.69,.295),PYJ,[0,.54,0],CONTOUR_FIN);
  for(const y of [.3,.52,.74,.94]){ const k=Math.sqrt(Math.max(0,1-((y-.54)/.69)**2)), b=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.05,40,1,true),PYJB); b.scale.set(.392*k,1,.302*k); b.position.set(0,y,0); pyjama.add(b); }
  for(const y of [.4,.62,.84]) piece(pyjama,new THREE.SphereGeometry(.035,12,8),toon(0xffffff),[0,y,.302],CONTOUR_FIN);
  /* le manteau : il pend de l'épaule (pivot en haut) et descend quand on l'enfile */
  const manteau=grp(tronc); manteau.position.set(0,1.22,0); { const m0=new THREE.Group(); m0.position.set(0,-1.22,0); manteau.add(m0);
    piece(m0,new THREE.SphereGeometry(1,32,24,0,PI*2,0,Math.acos((.06-.54)/.71)).scale(.415,.71,.325),ROUGE,[0,.54,0]);
    piece(m0,new THREE.TorusGeometry(.35,.045,8,30).rotateX(PI/2).scale(1.13,1,.88),toon(0xf8f9fa),[0,.08,0],CONTOUR_FIN);
    piece(m0,new THREE.TorusGeometry(.24,.06,8,30).rotateX(PI/2).scale(1.1,1,.95),toon(0xf8f9fa),[0,1.17,.02],CONTOUR_FIN);
    for(const y of [.3,.55,.8]) piece(m0,new THREE.SphereGeometry(.042,12,8),toon(0xffd43b),[0,y,.33],CONTOUR_FIN); }
  const jambesP=[jambeG,jambeD].map(jb=>{ const t=new Tube(racine,u=>.2-.055*u,PYJ,{seg:16,trait:CONTOUR_FIN}), mm=racine.children.find(x=>x.geometry===t.geo); mm.visible=false;
    const av=jb.maj; jb.maj=function(pts){ av.call(this,pts); if(mm.visible){ const n=this.frames.length-1; t.maj([0,.25,.5,.75,.92].map(u=>this.frames[Math.round(u*n)].p.clone())); } }; return mm; });
  const bretelles=tronc.children.filter(o=>o.material===C.sac), manches=[brasG,brasD].map(t=>({t,m:racine.children.find(x=>x.geometry===t.geo)}));
  const ventre=tronc.children.filter(o=>o.material===C.jaune), plis=tronc.children.filter(o=>o.geometry&&o.geometry.type==='TorusGeometry'&&o.material.color&&o.material.color.getHex()===0xb9a93a);
  /* pyj = en pyjama ; man = 0 → 1 le manteau enfilé */
  function habille(pyj,man){ ventre.forEach(o=>o.visible=!pyj); plis.forEach(o=>o.visible=!pyj); pyjama.visible=pyj; jambesP.forEach(o=>o.visible=pyj); sac.visible=!pyj; bretelles.forEach(o=>o.visible=!pyj);
    manteau.visible=man>.01; manteau.scale.set(1,Math.max(.02,man),1); const mat=man>.55?ROUGE:pyj?PYJ:C.vert;
    for(const {t,m:mm} of manches){ if(mm) mm.material=mat; t.taches.forEach(o=>o.m.visible=!pyj&&man<=.55); } }
  const porteManteau=T=>passe(T,tEnf0,tEnf1);

  /* ---------- Ti Margo : sa place ---------- */
  const TM={acc:{x:1620,sol:SOL,ech:184,ry:-.12},s1:{x:1610,sol:SOL,ech:180,ry:-.12},s2:{x:1650,sol:SOL,ech:180,ry:-.12},porte:{x:XP,sol:990,ech:140,ry:.1},
    appris:{x:285,sol:1000,ech:152,ry:.12},fin:{x:1620,sol:SOL,ech:184,ry:-.12},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.fin; if(T>=ap) return TM.appris;
    if(T>=finR2){ const u=passe(T,finR2,finR2+1.6); return {x:mel(-140,560,u),sol:SOL,ech:176,ry:u<1?.9:mel(.9,-.12,passe(T,finR2+1.6,finR2+2.0))}; }
    if(T>=r2){ const a=passe(T,tW0,tW1), b=passe(T,tB0,tB1); const x=mel(mel(XP,XM,a),XP,b), mv=(T>tW0&&T<tW1+.1)?.9:(T>tB0&&T<tB1+.1)?-.9:.1; return {x,sol:990,ech:140,ry:mv}; }
    if(T>=q2) return TM.porte;
    if(T>=r1){ if(T<tS0) return TM.cache; const u=passe(T,tS0,tLand); return {x:TAS[0]+6,sol:mel(1480,TAS[1]-10,u),ech:100,ry:-.1}; }
    if(T>=q1) return TM.cache; if(T>=s2) return TM.s2; if(T>=s1) return TM.s1;
    return {...TM.acc,x:mel(1800,1620,passe(T,0,1.15)),ry:mel(-.9,-.12,passe(T,.85,1.2))}; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) finSM(c,T); else if(T>=ap) appris(c,T); else if(T>=finR2) dehors(c,T); else if(T>=r2) reponse2(c,T); else if(T>=q2) question2(c,T); else if(T>=r1) reponse1(c,T); else if(T>=q1) question1(c,T); else if(T>=s2) mois02(c,T); else if(T>=s1) saisons01(c,T); else accroche(c,T); }
  const pasMarche=(P,T)=>{ const j=P.jaw; marcher(T,P); P.jaw=j; };
  function geste(P,T,g){
    if(T<1.05){ pasMarche(P,T); return true; }
    if(T>=s1&&T<s2&&T>=tFroid1-.2&&T<tFroid1+1.1){ g.oups(); P.tetZ=Math.sin(T*30)*.05; return true; }
    if(T>=r1&&T<q2&&T>=tS0){ if(T<tLand){ P.sautY=0; g.oups(); return true; } const v=entreE(T,tLand,tLand+.5); P.sautY=.35*Math.sin(PI*v); g.fier(); return true; }
    if(T>=r2&&T<finR2){ if((T>tW0&&T<tW1)||(T>tB0&&T<tB1)){ pasMarche(P,T); return true; }
      if(T>=tW1&&T<tEnf1){ const p=plein(T); mainVersGF(P,...mainR2(T),p,'poing'); return true; }
      if(T>=tBrr-.2&&T<finR2) { g.oups(); return true; } return false; }
    if(T>=finR2&&T<ap){ if(T<finR2+1.6){ pasMarche(P,T); return true; } if(T>=tBrr-.2&&T<tPieds+.9){ g.oups(); P.tetZ=Math.sin(T*30)*.06; return true; } g.fier(); return true; }
    if(T>=ap&&T<f){ g.pouce(); return true; } return false; }

  /* ---------- la carte : les mêmes dessins ---------- */
  const css=document.createElement('style');
  const puce=(id,dessin)=>{ const R=2, u=document.createElement('canvas'); u.width=330*R; u.height=222*R; const d=u.getContext('2d'); d.scale(R,R); dessin(d); css.textContent+=`.${id}{display:block;width:330px;height:222px;background:url(${u.toDataURL('image/png')}) center/330px 222px no-repeat;}`; return `<i class="${id}"></i>`; };
  const C1=Q1S.map((s,i)=>puce('smA'+i,d=>panneauSM(d,92,12,146,198,s,0,{cadre:6})));
  const C2=[0,1,2].map(i=>puce('smB'+i,d=>{ if(i===0) chapeauSM(d,165,150,1.05); if(i===1) manteauSM(d,165,12,.58); if(i===2) sandalesSM(d,165,8,.78); }));
  document.head.append(css);
  const chauffe=document.createElement('div'); chauffe.style.cssText='position:fixed;left:-900px;top:0;'; chauffe.innerHTML=[...C1,...C2].join(''); document.body.append(chauffe);
  const questions=[question({qc:'03-question',rc:'03b-reponse',bonne:2,finR:finR1,choix:C1.map((s,i)=>[s,cq1[i]])}),question({qc:'04-question',rc:'04b-reponse',bonne:1,finR:finR2,choix:C2.map((s,i)=>[s,cq2[i]])})];
  /* la miniature : les quatre arbres, sans mot */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.scale(.53,.53); foretSM(c,'printemps'); c.restore();
    c.save(); c.globalAlpha=.45; c.fillStyle='#fff9ef'; c.fillRect(0,0,1000,560); c.restore(); SAISONS.forEach((s,i)=>panneauSM(c,16+i*246,100,230,360,s,0,{cadre:8})); }
  miniPaysageGS(outils,s1+.5,`Les saisons<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  const joue=jouerGF(K,dessiner,{acc:1.1,qs:[[q1,r1,q2],[q2,r2,finR2]],f,plein,geste});
  return { clips,FIN,titre:'Les quatre saisons du garde forestier',ceinture:1,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,q1,r1,q2,r2,finR2,ap,f],question:questions[0],questions,
    jouer:(P,T,cam)=>{ habille(T>=q2&&!window.MINI,T>=r2&&!window.MINI?porteManteau(T):0); joue(P,T,cam); } };
};
