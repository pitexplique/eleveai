/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 34 : « Les poissons du matelot »
   (micro division_decimale_dividende), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-diviser-decimal-paysage.json.
   Yanis partage 12,6 kg de poissons en 3 caisses : 12 ÷ 3 = 4, virgule au quotient, 6 dixièmes ÷ 3 = 2 dixièmes : 4,2 kg ; 4,2 × 3 = 12,6.
   Q1 : 8,4 ÷ 4 : A 2,1, B 21, C 2,4 → A. Q2 : 7,5 ÷ 3 : A 25, B 0,25, C 2,5 → C. La virgule passe au quotient, en rouge.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV34P) ; la potence est celle du 32.
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV34P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV34P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV34P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La POTENCE de la division posée (même dessin dans les épisodes 32, 33 et 34) : dividende à gauche, diviseur en haut à droite, quotient dessous.
   x = le trait vertical, y = le milieu de la ligne du dividende, t0 = la hauteur des chiffres ; extra = colonnes gardées après le dividende (dixièmes, centièmes) ;
   div, par = [instant, 'texte'] ; quot = [[instant, 'chiffre ou virgule', couleur?], …] ;
   restes = [{i: colonne, t, txt, d:{t, txt, src?}}] : le reste en petit et en rouge, puis le chiffre descendu à côté (src = il descend du dividende) ;
   prises = [{a, b, t0, t1, r?}] : les chiffres que l'on divise s'éclairent (r = la ligne de reste, sinon le dividende) ; rougeV = la virgule du dividende rougit. */
function potenceDV34P(c,T,x,y,t0,{div,par,quot=[],restes=[],prises=[],extra=0,rangs=0,rougeV=1e9,largeQ=0}){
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
function persoDV34P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Un POISSON de profil (tête à droite si d = 1), (x, y) = le centre, L = la longueur */
function poissonDV34P(c,x,y,L,coul='#74a9d8',d=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(d*L/100,L/100); c.strokeStyle='rgba(20,40,70,.65)'; c.lineWidth=3; c.lineJoin='round'; c.fillStyle=coul; c.beginPath(); c.moveTo(-28,0); c.lineTo(-52,-19); c.lineTo(-45,0); c.lineTo(-52,19); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(6,0,42,18,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(6,8,32,7,0,0,7); c.fill(); c.strokeStyle='rgba(20,40,70,.5)'; c.beginPath(); c.arc(22,0,14,.65*Math.PI,1.35*Math.PI); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(33,-4,5,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(34,-4,2.8,0,7); c.fill(); c.restore(); }
/* Une CREVETTE rose */
function crevetteDV34P(c,x,y,s,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s); c.strokeStyle='#c2410c'; c.lineWidth=3; c.fillStyle='#ffa987'; c.beginPath(); c.arc(0,0,22,-.9*Math.PI,.45*Math.PI); c.arc(0,2,10,.5*Math.PI,-.9*Math.PI,true); c.closePath(); c.fill(); c.stroke(); for(const b of [-.6,-.25,.1]){ c.beginPath(); c.moveTo(Math.cos(b*Math.PI)*10,Math.sin(b*Math.PI)*10); c.lineTo(Math.cos(b*Math.PI)*21,Math.sin(b*Math.PI)*21); c.stroke(); } c.beginPath(); c.moveTo(-20,-8); c.quadraticCurveTo(-38,-18,-34,-34); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-11,2.6,0,7); c.fill(); c.restore(); }
/* Une CAISSE bleue de pêche, (x, yBas) ; plein = des poissons dépassent ; txt = écrit devant */
function caisseDV34P(c,x,yBas,w,h,{plein=0,txt=null,taille=50,lueur=0,coulP='#74a9d8'}={}){ if(lueur){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-12,yBas-h-12,w+24,h+24,14); c.fill(); }
  if(plein) for(let k=0;k<4;k++) poissonDV34P(c,x+(k-1.5)*w*.2,yBas-h-4-(k%2)*10,w*.44,coulP,k%2?1:-1,(k-1.5)*.12);
  c.fillStyle='#339af0'; c.strokeStyle='#1864ab'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.45,yBas); c.lineTo(x-w*.45,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(x-w/2-6,yBas-h-6,w+12,15); c.strokeRect(x-w/2-6,yBas-h-6,w+12,15);
  if(txt) ecrire(c,txt,x,yBas-h*.42,taille,'#fff'); else { c.fillStyle='#1864ab'; for(const d of [-.24,0,.24]){ c.beginPath(); c.roundRect(x+d*w-w*.08,yBas-h*.55,w*.16,h*.2,6); c.fill(); } } }
/* Un SEAU, (x, yBas) */
function seauDV34P(c,x,yBas,w,plein=0){ const h=w*.95; c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.arc(x,yBas-h,w*.46,Math.PI,0); c.stroke(); if(plein) for(let k=0;k<3;k++) crevetteDV34P(c,x+(k-1)*w*.24,yBas-h-8,w/130,k); c.fillStyle='#ffd43b'; c.strokeStyle='#b8860b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x-w*.36,yBas); c.lineTo(x+w*.36,yBas); c.lineTo(x+w/2,yBas-h); c.closePath(); c.fill(); c.stroke(); }

FILMS['diviser-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.02, '01-poser':6.03, '02-calcul':13.37, '03-verifier':4.96, '04-question':18.29, '04b-reponse':14.95, '05-question':19.2, '05b-reponse':19.14, '06-appris':14.67, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-poser':1.2,'02-calcul':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-decimal'];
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
  const m0=M('00-accroche'), m1=M('01-poser'), m2=M('02-calcul'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Yanis')-.08;
  const tas=(c,x,y,n,L,coul,w)=>{ for(let k=0;k<n;k++){ const a=Math.sin(k*12.99)*43758.5, b=Math.sin(k*78.2)*12345.6, u=a-Math.floor(a), v=b-Math.floor(b), j=Math.floor(k/6), i=k%6; poissonDV34P(c,x+(i-2.5)*w/6+(u-.5)*14,y+j*L*.42+(v-.5)*8,L,coul,k%2?1:-1,(u-.5)*.3); } };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV34P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneDV34P(c,T,mA('divise'),'1. je divise comme d\'habitude',-40,135,60,CRAIE.jaune);
      ligneDV34P(c,T,mA('virgule'),'2. à la virgule du dividende',-40,270,60,CRAIE.jaune);
      ligneDV34P(c,T,mA('virgule',2),'→ virgule au quotient',40,370,60,CRAIE.faux);
      formuleDV34P(c,T,[[mA('Douze'),'12'],[mA('virgule',3),',',ROUGE],[mA('six'),'6'],[mA('divisé',2),' ÷ '],[mA('trois'),'3'],[mA('quatre'),' = 4'],[mA('virgule',4),',',ROUGE],[mA('deux'),'2']],528,560,96,{lueur:T>=mA('deux')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 7,5 kg de crevettes dans 3 seaux ; réponse : 2,5 kg */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=n2('sept')) for(let k=0;k<30;k++) crevetteDV34P(c,-30+(k%10)*54+(Math.floor(k/10)%2)*18,170+Math.floor(k/10)*58,.95,(k*1.7)%1.4-.7);
        if(T>=n2('trois')) for(let j=0;j<3;j++) seauDV34P(c,25+j*190,545,140);
        et(n2('cinq'),'7,5 kg de crevettes',215,72,54,BLEU,{maxW:575}); if(T<n2('Combien')) et(n2('trois'),'3 seaux',215,630,54,ORANGE); else formuleDV34P(c,T,[[n2('Combien'),'7,5 ÷ 3 = ?']],215,630,62,{coul:ROSE,lueur:1}); }
      else { const t7=p2('Sept'), tV=p2('Virgule'), tL=p2('Le'), t15=p2('quinze',2), tf=p2('Deux',2);
        potenceDV34P(c,T,225,195,112,{div:[r2,'7,5'],par:[r2,'3'],rangs:1,largeQ:200,rougeV:tV,quot:[[p2('deux'),'2'],[tV,',',CRAIE.faux],[p2('cinq',2),'5']],restes:[{i:0,t:p2('un'),txt:'1',d:{t:p2('cinq')-.2,txt:'5',src:1}}],
          prises:[{a:0,b:0,t0:t7,t1:tV},{a:0,b:1,t0:p2('quinze'),t1:tf,r:0}]});
        if(T<tV) formuleDV34P(c,T,[[t7,'7 ÷ 3'],[p2('deux'),' = 2, '],[p2('un'),'reste 1',ROUGE]],215,65,56,{maxW:580});
        else if(T<tL) et(tV,'la virgule au quotient',215,65,52,ROUGE,{maxW:580});
        else if(T<t15) formuleDV34P(c,T,[[p2('un',2),'1 unité'],[p2('cinq')-.2,' + 5 dixièmes'],[p2('quinze'),' = 15 dixièmes']],215,65,54,{maxW:585});
        else if(T<tf) formuleDV34P(c,T,[[t15,'15 dixièmes ÷ 3'],[p2('cinq',2),' = 5']],215,65,54,{maxW:580});
        else et(tf,'2,5 kg par seau',215,65,58,VERT,{lueur:1});
        et(p2('oublie'),'✗ A : virgule oubliée',215,530,50,ROUGE,{maxW:575}); et(p2('place'),'✗ B : virgule trop tôt',215,640,50,ROUGE,{maxW:575}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 8,4 kg de sardines dans 4 caisses ; réponse : 2,1 kg */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=n1('Huit')) tas(c,215,180,24,92,'#adb5bd',520);
        if(T>=n1('quatre',2)) for(let j=0;j<4;j++) caisseDV34P(c,-5+j*147,545,124,92);
        et(n1('quatre'),'8,4 kg de sardines',215,72,54,BLEU,{maxW:575}); if(T<n1('Combien')) et(n1('quatre',2),'4 caisses',215,635,54,ORANGE); else formuleDV34P(c,T,[[n1('Combien'),'8,4 ÷ 4 = ?']],215,635,62,{coul:ROSE,lueur:1}); }
      else { const t8=p1('Huit'), tV=p1('virgule'), t4=p1('quatre',2), tf=p1('Deux',2);
        potenceDV34P(c,T,225,250,104,{div:[r1,'8,4'],par:[r1,'4'],largeQ:200,rougeV:tV,quot:[[p1('deux'),'2'],[tV,',',CRAIE.faux],[p1('un'),'1']],prises:[{a:0,b:0,t0:t8,t1:tV},{a:1,b:1,t0:t4,t1:tf}]});
        if(T<tV) formuleDV34P(c,T,[[t8,'8 ÷ 4'],[p1('deux'),' = 2']],215,65,58,{maxW:580}); else if(T<t4) et(tV,'virgule',215,65,58,ROUGE);
        else if(T<tf) etiqDV34P(c,T,t4,T>=p1('un')?['4 dixièmes ÷ 4','= 1 dixième']:'4 dixièmes ÷ 4',215,82,52,'#212529'); else et(tf,'2,1 kg par caisse',215,65,58,VERT,{lueur:1,maxW:575});
        et(p1('oublie'),'✗ B : virgule oubliée',215,520,50,ROUGE,{maxW:575}); et(p1('divise',3)-.3,'✗ C : dixièmes pas divisés',215,630,50,ROUGE,{maxW:575}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : la vérification, 3 caisses de 4,2 kg */
      ardoise(c);
      formuleDV34P(c,T,[[m3('quatre'),'4'],[m3('virgule'),','],[m3('deux'),'2'],[m3('fois'),' × '],[m3('trois'),'3'],[m3('douze'),' = 12'],[m3('virgule',2),','],[m3('six'),'6']],460,130,100,{lueur:T>=m3('six')?1:0}); et(m3('six')+.2,'✔',960,130,80,VERT);
      for(let j=0;j<3;j++) caisseDV34P(c,140+j*390,630,310,200,{plein:1,txt:T>=m3('deux')?`4,2${NBSP}kg`:null,taille:80,lueur:T>=m3('trois')+j*.15});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : la potence, la virgule passe au quotient */
      ardoise(c); const t12=m2('Douze'), tV=m2('virgule'), t6=m2('Six'), tf=m2('Quatre',2);
      potenceDV34P(c,T,255,200,128,{div:[l2-.1,'12,6'],par:[l2-.1,'3'],largeQ:210,rougeV:tV,quot:[[m2('quatre'),'4'],[m2('place'),',',CRAIE.faux],[m2('deux'),'2']],prises:[{a:0,b:1,t0:t12,t1:tV},{a:2,b:2,t0:t6,t1:tf}]});
      formuleDV34P(c,T,[[t12,'12 unités'],[m2('divisé'),' ÷ '],[m2('trois'),'3'],[m2('quatre'),' = 4',VERT]],860,110,56,{maxW:570});
      et(m2('place'),['la virgule','au quotient'],860,236,52,ROUGE);
      formuleDV34P(c,T,[[t6,'6 dixièmes'],[m2('divisé',2),' ÷ '],[m2('trois',2),'3']],860,362,56,{maxW:570}); formuleDV34P(c,T,[[m2('deux'),'= 2 dixièmes',VERT]],860,452,56,{maxW:570});
      et(tf,'4,2 kg par caisse',528,590,84,VERT,{lueur:1});
      tab.maj(); return; }

    if(T>=l1){ /* 01 : 12,6 kg de poissons, 3 caisses ; la division se pose */
      ardoise(c); const tP=m1('autant');
      if(T>=m1('douze')) tas(c,185,250,24,104,'#74a9d8',500); if(T>=m1('trois')) for(let j=0;j<3;j++) caisseDV34P(c,25+j*240,650,200,120);
      et(m1('six'),'12,6 kg de poissons',220,110,52,BLEU); et(m1('trois'),'3 caisses',860,590,62,ORANGE);
      potenceDV34P(c,T,900,200,128,{div:[tP-.6,'12,6'],par:[tP-.2,'3'],largeQ:170});
      tab.maj(); return; }

    /* l'accroche : le pont du bateau de pêche ; Yanis remonte le filet */
    c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,330); c.fillStyle='#1c7ed6'; c.fillRect(-120,300,1300,180); c.strokeStyle='#74c0fc'; c.lineWidth=5; for(let k=0;k<9;k++){ const x=((k*170+T*20)%1400)-160, y=330+(k%3)*34; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-12,x+60,y); c.stroke(); }
    c.fillStyle='#b98b55'; c.strokeStyle='#7a5230'; c.lineWidth=4; c.fillRect(-120,470,1300,250); for(let y=510;y<720;y+=44){ c.beginPath(); c.moveTo(-120,y); c.lineTo(1180,y); c.stroke(); } c.strokeStyle='#f8f9fa'; c.lineWidth=10; c.beginPath(); c.moveTo(-120,400); c.lineTo(1180,400); for(let x=-60;x<1180;x+=200){ c.moveTo(x,400); c.lineTo(x,470); } c.stroke();
    const l=12*Math.sin(T*2); c.strokeStyle='#495057'; c.lineWidth=12; c.beginPath(); c.moveTo(60,470); c.lineTo(60,60); c.lineTo(190,60); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(184,60); c.lineTo(184,250+l); c.stroke();
    for(const [a,b,k] of [[150,355,0],[205,350,1],[178,395,0],[222,400,1],[150,425,1]]) poissonDV34P(c,a,b+l,74,k?'#adb5bd':'#74a9d8',k?1:-1,.3*(k?1:-1)); c.strokeStyle='#2b8a3e'; c.lineWidth=3.5; for(let k=-4;k<=4;k++){ c.beginPath(); c.moveTo(184,250+l); c.quadraticCurveTo(184+k*26,330+l,184+k*13,462+l); c.stroke(); } for(let k=0;k<5;k++){ c.beginPath(); c.ellipse(184,295+k*36+l,26+Math.sin((k+1)*.62)*62,9,0,0,Math.PI); c.stroke(); }
    persoDV34P(c,430,706,1.03,{peau:'#b07a4a',haut:'#fcc419',bas:'#e0a800',bottes:1,chauss:'#1b5e2a',coiffe:'bonnet',cheveux:'#1c1410',cire:1,mains:[[-150,-330+l*.8],[-128,-280+l*.8]]});
    for(const [x,y] of [[790,690],[1010,690],[900,588]]) caisseDV34P(c,x,y,196,92,{plein:y<600}); 
    et(m0('Yanis'),'Yanis',430,80,62,BLEU); et(m0('matelot'),'matelot',720,80,56,VERT); et(m0('filets'),'il remonte les filets',860,190,48,ORANGE); et(m0('trie'),'il trie les poissons',860,285,48,'#495057'); et(m0('caisses'),'des caisses',900,435,50,ROSE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('autant'); qb.jusque('autant');
  const questions=[
    question('04-question','04b-reponse','A',[qa('Autant dans chacune.'),qa(`Combien par caisse${NBSP}?`)],['2,1','21','2,4'],[phraseE('8,4 ÷ 4 = 2,1',[p1('Huit'),p1('divisé'),p1('quatre'),p1('Deux',2),p1('Deux',2)]),phraseE('2,1 kg par caisse',[p1('Deux',2),p1('kilos'),p1('kilos'),p1('kilos')])]),
    question('05-question','05b-reponse','C',[qb('Autant dans chacun.'),qb(`Combien par seau${NBSP}?`)],['25','0,25','2,5'],[phraseE('7,5 ÷ 3 = 2,5',[p2('Sept'),p2('divisé'),p2('trois'),p2('Deux',2),p2('Deux',2)]),phraseE('2,5 kg par seau',[p2('Deux',2),p2('kilos'),p2('kilos'),p2('kilos')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-poser')-.3,'12,6 ÷ 3&nbsp;:<br>où va la<br>virgule&nbsp;?');
  return { clips,FIN,titre:'Les poissons du matelot',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
