/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 33 : « Le tissu de la retoucheuse »
   (micro division_decimale_posee), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-apres-virgule-paysage.json.
   Nadia : 7 m de tissu pour 4 rideaux, 7 ÷ 4 = 1 reste 3 ; 30 dixièmes ÷ 4 = 7 reste 2 ; 20 centièmes ÷ 4 = 5 reste 0 : 1,75 m.
   Q1 : 9 ÷ 2 : A 4,1, B 4, C 4,5 → C. Q2 : 13 ÷ 5 : A 2,3, B 2,6, C 2 → B. Virgule du quotient et restes en rouge.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV33P) ; la potence est celle du 32.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV33P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV33P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV33P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La POTENCE de la division posée (même dessin dans les épisodes 32, 33 et 34) : dividende à gauche, diviseur en haut à droite, quotient dessous.
   x = le trait vertical, y = le milieu de la ligne du dividende, t0 = la hauteur des chiffres ; extra = colonnes gardées après le dividende (dixièmes, centièmes) ;
   div, par = [instant, 'texte'] ; quot = [[instant, 'chiffre ou virgule', couleur?], …] ;
   restes = [{i: colonne, t, txt, d:{t, txt, src?}}] : le reste en petit et en rouge, puis le chiffre descendu à côté (src = il descend du dividende) ;
   prises = [{a, b, t0, t1, r?}] : les chiffres que l'on divise s'éclairent (r = la ligne de reste, sinon le dividende) ; rougeV = la virgule du dividende rougit. */
function potenceDV33P(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
  const col=t0*.66, vir=t0*.34, esp=t0*.24, X=[], car=[...div[1]], tr=t0*.8, pas=t0*.98, yR=k=>y+pas*(k+1);
  const large=car.reduce((a,ch)=>a+(ch===','?vir:/\d/.test(ch)?col:esp),0); let xx=x-t0*.28-extra*col-large; const pos=[];
  car.forEach(ch=>{ const w=ch===','?vir:/\d/.test(ch)?col:esp; pos.push(xx+w/2); if(/\d/.test(ch)) X.push(xx+w/2); xx+=w; });
  for(let k=0;k<extra;k++) X.push(xx+col*(k+.5));
  for(const p of prises) if(T>=p.t0&&T<p.t1){ const yy=p.r==null?y:yR(p.r); c.fillStyle='rgba(255,212,59,.32)'; c.beginPath(); c.roundRect(X[p.a]-col*.52,yy-t0*.5,X[p.b]-X[p.a]+col*1.04,t0*1.0,t0*.16); c.fill(); }
  if(T>=div[0]) car.forEach((ch,i)=>{ if(ch===','&&T>=rougeV) ecrire(c,ch,pos[i],y,t0*1.15*Math.min(1.3,zoom(T,rougeV,.5)),CRAIE.faux); else ecrire(c,ch,pos[i],y,t0,CRAIE.blanc); });
  if(T<par[0]) return X;
  const wQ=Math.max(largeQ,quot.reduce((a,q)=>a+(q[1]===','?vir:col),0),par[1].length*col)+t0*.5;
  c.save(); c.strokeStyle=CRAIE.jaune; c.lineWidth=Math.max(5,t0*.065); c.lineCap='round'; c.beginPath(); c.moveTo(x,y-t0*.58); c.lineTo(x,Math.max(y+t0*1.75,rangs?yR(rangs-1)+t0*.45:0)); c.moveTo(x,y+t0*.62); c.lineTo(x+wQ,y+t0*.62); c.stroke(); c.restore();
  [...par[1]].forEach((ch,i)=>ecrire(c,ch,x+t0*.3+col*(i+.5),y,t0*Math.min(1.1,zoom(T,par[0],.4)),CRAIE.r0));
  let q=x+t0*.3; for(const [t,ch,coul] of quot){ const w=ch===','?vir:col; if(T>=t) ecrire(c,ch,q+w/2,y+t0*1.22,(ch===','?1.15:1)*t0*Math.min(1.3,zoom(T,t,.5)),coul||CRAIE.ok); q+=w; }
  restes.forEach((r,k)=>{ if(T>=r.t) ecrire(c,r.txt,X[r.i],yR(k),tr*Math.min(1.25,zoom(T,r.t,.5)),CRAIE.faux);
    if(r.d&&T>=r.d.t){ const u=entreE(T,r.d.t,r.d.t+.55), e=u*u*(3-2*u), y0=r.d.src?y:yR(k); ecrire(c,r.d.txt,X[r.i+1],y0+(yR(k)-y0)*e,r.d.src?t0+(tr-t0)*e:tr*Math.min(1.25,zoom(T,r.d.t,.5)),CRAIE.blanc); } });
  return X; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV33P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une BANDE de tissu de n mètres, (x, y) = le coin haut gauche ; un trait par mètre ; coupes = où l'on coupe (fractions de 0 à 1), jour = l'écart entre les morceaux */
function bandeDV33P(c,x,y,w,h,n,coul='#f783ac',{coupes=[],jour=0,txt=0}={}){ const b=[0,...coupes,1]; for(let k=0;k<b.length-1;k++){ const x0=x+b[k]*w+k*jour, L=(b[k+1]-b[k])*w; c.fillStyle=coul; c.strokeStyle='#862e4c'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,L,h,6); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; for(let i=0;i<Math.floor(L/34);i++) for(let j=0;j<Math.max(1,Math.floor(h/34));j++){ c.beginPath(); c.arc(x0+20+i*34,y+18+j*34,4.5,0,7); c.fill(); } }
  if(!jour){ c.strokeStyle='#f8f9fa'; c.lineWidth=4; for(let i=0;i<=n;i++){ const xx=x+w*i/n; c.beginPath(); c.moveTo(xx,y+h+8); c.lineTo(xx,y+h+30); c.stroke(); } c.beginPath(); c.moveTo(x,y+h+19); c.lineTo(x+w,y+h+19); c.stroke(); } }
/* Une MACHINE À COUDRE, (x, yBas) */
function machineDV33P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-100,-26,200,26,8); c.fill(); c.stroke(); c.beginPath(); c.moveTo(100,-26); c.lineTo(100,-140); c.quadraticCurveTo(100,-156,84,-156); c.lineTo(-70,-156); c.quadraticCurveTo(-92,-156,-92,-134); c.lineTo(-92,-86); c.lineTo(-56,-86); c.lineTo(-56,-106); c.lineTo(52,-106); c.lineTo(52,-26); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(-74,-86); c.lineTo(-74,-28); c.stroke(); c.fillStyle='#c2255c'; c.beginPath(); c.roundRect(-10,-184,24,28,4); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(110,-120,20,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une ROBE sur son cintre, (x, y) = le haut */
function robeDV33P(c,x,y,s,coul){ c.save(); c.translate(x,y); c.scale(s,s); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.arc(0,-8,10,Math.PI,.5*Math.PI); c.stroke(); c.beginPath(); c.moveTo(-34,20); c.lineTo(0,2); c.lineTo(34,20); c.stroke(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3.5; c.lineJoin='round'; c.beginPath(); c.moveTo(-32,20); c.lineTo(-14,18); c.quadraticCurveTo(0,40,14,18); c.lineTo(32,20); c.lineTo(22,72); c.lineTo(50,170); c.quadraticCurveTo(0,184,-50,170); c.lineTo(-22,72); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.moveTo(-21,74); c.lineTo(21,74); c.stroke(); c.restore(); }

FILMS['division-apres-virgule']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.24, '01-reste':9.08, '02-dixiemes':11.88, '03-centiemes':11.6, '04-question':17.29, '04b-reponse':17.48, '05-question':17.34, '05b-reponse':17.95, '06-appris':13.98, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-reste':1.2,'02-dixiemes':1.2,'03-centiemes':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-apres-virgule'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-reste'), m2=M('02-dixiemes'), m3=M('03-centiemes'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Nadia')-.08, COULR=['#4dabf7','#69db7c','#ffa94d','#da77f2','#ff8787'];
  /* la grande potence de la leçon : elle se construit sur trois scènes */
  const lecon=(c,T)=>potenceDV33P(c,T,195,150,118,{div:[m1('Sept',2),'7'],par:[m1('divisé')+.2,'4'],extra:2,rangs:3,largeQ:270,
    quot:[[m1('un'),'1'],[m2('virgule'),',',CRAIE.faux],[m2('sept'),'7'],[m3('cinq'),'5']],
    restes:[{i:0,t:m1('trois'),txt:'3',d:{t:m2('trente'),txt:'0'}},{i:1,t:m2('deux'),txt:'2',d:{t:m3('vingt'),txt:'0'}},{i:2,t:m3('zéro'),txt:'0'}],
    prises:[{a:0,b:0,t0:m1('Sept',2),t1:m1('reste')},{a:0,b:1,t0:m2('trente',2),t1:m2('reste'),r:0},{a:1,b:2,t0:m3('vingt',2),t1:m3('Reste'),r:1}]});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV33P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneDV33P(c,T,mA('unités'),'1. unités finies :',-40,130,58,CRAIE.jaune); ligneDV33P(c,T,mA('virgule'),'virgule au quotient',500,130,58,CRAIE.faux);
      ligneDV33P(c,T,mA('reste'),'2. le reste devient des dixièmes,',-40,275,58,CRAIE.jaune); ligneDV33P(c,T,mA('puis'),'puis des centièmes, jusqu\'à un reste 0',25,370,54,CRAIE.r0);
      formuleDV33P(c,T,[[mA('Sept'),'7'],[mA('divisé'),' ÷ '],[mA('quatre'),'4'],[mA('un',2),' = 1'],[mA('virgule',2),',',ROUGE],[mA('soixante-quinze'),'75']],528,560,96,{lueur:T>=mA('soixante-quinze')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 13 m de ruban pour 5 robes ; réponse : 2,6 m */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=n2('cinq')) for(let j=0;j<5;j++) robeDV33P(c,-18+j*116,290,1.12,COULR[j]);
        if(T>=n2('Treize')) bandeDV33P(c,-70,150,570,44,13,'#ff8787'); et(n2('Treize'),'13 m de ruban',215,72,56,BLEU);
        if(T<n2('Combien')) et(n2('cinq'),'5 robes',215,595,54,ORANGE); else formuleDV33P(c,T,[[n2('Combien'),'13 ÷ 5 = ?']],215,595,62,{coul:ROSE,lueur:1}); }
      else { const t13=p2('Treize'), tT=p2('Trois',2), t30=p2('trente',2), tf=p2('Deux',2);
        potenceDV33P(c,T,225,195,112,{div:[r2,'13'],par:[r2,'5'],extra:1,rangs:1,largeQ:200,quot:[[p2('deux'),'2'],[tT-.3,',',CRAIE.faux],[p2('six'),'6']],restes:[{i:1,t:p2('trois'),txt:'3',d:{t:p2('trente'),txt:'0'}}],
          prises:[{a:0,b:1,t0:t13,t1:tT},{a:1,b:2,t0:t30,t1:tf,r:0}]});
        if(T<tT) formuleDV33P(c,T,[[t13,'13 ÷ 5'],[p2('deux'),' = 2, '],[p2('trois'),'reste 3',ROUGE]],215,65,56,{maxW:580});
        else if(T<t30) formuleDV33P(c,T,[[tT,'3 unités'],[p2('trente'),' = 30 dixièmes']],215,65,54,{maxW:580});
        else if(T<tf) formuleDV33P(c,T,[[t30,'30 dixièmes ÷ 5'],[p2('six'),' = 6']],215,65,54,{maxW:580});
        else et(tf,'2,6 m par robe',215,65,58,VERT,{lueur:1});
        et(p2('écrit'),['✗ A : le reste écrit','après la virgule'],215,520,48,ROUGE,{maxW:575}); et(p2("s'arrête"),"✗ C : arrêté au reste",215,656,48,ROUGE,{maxW:575}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 9 m de tissu en 2 morceaux ; réponse : 4,5 m */
      ardoise(c); const rep=T>=r1;
      if(!rep){ const u=entreE(T,n1('deux'),n1('deux')+.6);
        if(T<n1('deux')) bandeDV33P(c,-70,210,570,130,9); else { bandeDV33P(c,-70,210,570-30*u,130,9,'#f783ac',{coupes:[.5],jour:30*u+.01}); ecrire(c,'✂',215,385,64,CRAIE.blanc); for(const x of [72,358]) ecrire(c,'?',x,277,84,'#862e4c'); }
        et(n1('neuf'),'9 m de tissu',215,90,58,BLEU); if(T<n1('Combien')) et(n1('deux'),'2 morceaux égaux',215,560,54,ORANGE); else formuleDV33P(c,T,[[n1('Combien'),'9 ÷ 2 = ?']],215,560,66,{coul:ROSE,lueur:1}); }
      else { const t9=p1('Neuf'), tU=p1('Une'), t10=p1('dix',2), tf=p1('Quatre',2);
        potenceDV33P(c,T,225,195,112,{div:[r1,'9'],par:[r1,'2'],extra:1,rangs:1,largeQ:200,quot:[[p1('quatre'),'4'],[tU-.3,',',CRAIE.faux],[p1('cinq'),'5']],restes:[{i:0,t:p1('un'),txt:'1',d:{t:p1('dix'),txt:'0'}}],
          prises:[{a:0,b:0,t0:t9,t1:tU},{a:0,b:1,t0:t10,t1:tf,r:0}]});
        if(T<tU) formuleDV33P(c,T,[[t9,'9 ÷ 2'],[p1('quatre'),' = 4, '],[p1('un'),'reste 1',ROUGE]],215,65,56,{maxW:580});
        else if(T<t10) formuleDV33P(c,T,[[tU,'1 unité'],[p1('dix'),' = 10 dixièmes']],215,65,54,{maxW:580});
        else if(T<tf) formuleDV33P(c,T,[[t10,'10 dixièmes ÷ 2'],[p1('cinq'),' = 5']],215,65,54,{maxW:580});
        else et(tf,'4,5 m chacun',215,65,58,VERT,{lueur:1});
        et(p1('écrit'),['✗ A : le reste écrit','après la virgule'],215,520,48,ROUGE,{maxW:575}); et(p1("s'arrête"),'✗ B : arrêté trop tôt',215,656,48,ROUGE,{maxW:575}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : les centièmes */
      ardoise(c); lecon(c,T); const tf=m3('Un');
      et(m3('Deux'),'2 dixièmes',850,100,54,'#212529'); et(m3('vingt'),'= 20 centièmes',850,188,54,'#212529');
      formuleDV33P(c,T,[[m3('vingt',2),'20 ÷ 4'],[m3('cinq'),' = 5, '],[m3('Reste'),'reste '],[m3('zéro'),'0',VERT]],850,302,62,{maxW:570});
      et(m3('fini')-.2,"c'est fini ✔",850,412,54,VERT);
      formuleDV33P(c,T,[[tf,'7 ÷ 4 = '],[tf,'1'],[m3('virgule'),',',ROUGE],[m3('soixante-quinze'),'75 m']],850,555,78,{maxW:555,lueur:T>=m3('soixante-quinze')?1:0}); et(m3('rideau')-.3,'par rideau',850,665,48,ORANGE);
      tab.maj(); return; }

    if(T>=l2){ /* 02 : la virgule, puis les dixièmes */
      ardoise(c); lecon(c,T);
      et(m2('virgule'),['la virgule','au quotient'],850,130,52,ROUGE);
      formuleDV33P(c,T,[[m2('Trois'),'3 unités'],[m2('trente'),' = 30 dixièmes']],850,290,54,{maxW:570});
      formuleDV33P(c,T,[[m2('trente',2),'30 ÷ 4'],[m2('sept'),' = 7, '],[m2('reste'),'reste '],[m2('deux'),'2',ROUGE]],850,450,66,{maxW:590});
      tab.maj(); return; }

    if(T>=l1){ /* 01 : 7 m de tissu pour 4 rideaux, reste 3 */
      ardoise(c); const tp=m1('Sept',2);
      if(T<tp-.1){ et(m1('sept'),'7 m de tissu',300,75,62,BLEU); if(T>=m1('sept')) bandeDV33P(c,-60,155,1180,120,7); if(T>=m1('quatre')){ et(m1('quatre'),'4 rideaux égaux',300,410,62,ORANGE);
          for(let j=0;j<4;j++){ const x=-60+j*305; c.setLineDash([14,10]); c.strokeStyle='#faa2c1'; c.lineWidth=5; c.strokeRect(x+10,495,245,190); c.setLineDash([]); c.strokeStyle='#e9c46a'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x,482); c.lineTo(x+265,482); c.stroke(); ecrire(c,'?',x+132,592,90,CRAIE.jaune); } } }
      else { lecon(c,T); formuleDV33P(c,T,[[tp,'7 ÷ 4'],[m1('un'),' = 1']],850,130,74); et(m1('mètre'),'1 m chacun',850,290,58,VERT); et(m1('reste'),'reste 3 m',850,440,66,ROUGE,{lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : l'atelier de couture, Nadia et sa machine */
    c.fillStyle='#fff0f6'; c.fillRect(-120,0,1300,720); c.fillStyle='#fcc2d7'; for(let x=-100;x<1180;x+=70) c.fillRect(x,0,8,470); c.fillStyle='#c98f5a'; c.fillRect(-120,470,1300,250);
    c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.moveTo(-90,150); c.lineTo(170,150); c.stroke(); robeDV33P(c,-40,170,1.15,'#4dabf7'); robeDV33P(c,90,170,1.15,'#ffa94d');
    persoDV33P(c,380,700,1.05,{peau:'#8d5524',haut:'#7048e8',tablier:'#fff3bf',bas:'#343a40',cheveux:'#1c1410',coupe:'chignon',ruban:1,mains:[[-86,-244],[110,-262]]});
    c.fillStyle='#a9713f'; c.strokeStyle='#6b4a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(440,480,740,30,6); c.fill(); c.stroke(); c.fillRect(470,510,26,200); c.fillRect(1100,510,26,200);
    machineDV33P(c,1010,480,1); c.fillStyle='#f783ac'; c.strokeStyle='#862e4c'; c.lineWidth=4; c.beginPath(); c.moveTo(540,478); c.quadraticCurveTo(640,440,740,470); c.lineTo(850,478); c.lineTo(850,486); c.lineTo(700,600); c.lineTo(560,570); c.closePath(); c.fill(); c.stroke();
    c.save(); c.translate(500,430); c.rotate(.15*Math.sin(T*5)); ecrire(c,'✂',0,0,86,'#343a40'); c.restore();
    et(m0('Nadia'),'Nadia',380,75,62,BLEU); et(m0('retoucheuse'),'retoucheuse',720,75,56,VERT); et(m0('raccourcit'),'raccourcit les pantalons',810,170,46,ORANGE); et(m0('change'),'change les fermetures',790,252,42,'#495057'); et(m0('tissu')-.4,'le tissu',635,655,50,ROSE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','C',[qa('Combien mesure'),qa(`chaque morceau${NBSP}?`)],['4,1','4','4,5'],[phraseE('9 ÷ 2 = 4,5',[p1('Neuf'),p1('divisé'),p1('deux'),p1('Quatre',2),p1('Quatre',2)]),phraseE('4,5 m chacun',[p1('Quatre',2),p1('mètres'),p1('mètres')])]),
    question('05-question','05b-reponse','B',[qb('Combien de mètres'),qb(`par robe${NBSP}?`)],['2,3','2,6','2'],[phraseE('13 ÷ 5 = 2,6',[p2('Treize'),p2('divisé'),p2('cinq'),p2('Deux',2),p2('Deux',2)]),phraseE('2,6 m par robe',[p2('Deux',2),p2('mètres'),p2('mètres'),p2('mètres')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-reste')-.3,'7 ÷ 4&nbsp;:<br>il reste 3…<br>je continue&nbsp;!');
  return { clips,FIN,titre:'Le tissu de la retoucheuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
