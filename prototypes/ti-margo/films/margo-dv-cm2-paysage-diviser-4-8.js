/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 38 : « Le beurre de la crémière », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-diviser-4-8-paysage.json.
   ÷ 4 = la moitié de la moitié (92 → 46 → 23) ; ÷ 8 = trois fois la moitié (240 → 120 → 60 → 30).
   Q1 : 136 pots, 4 étagères : A 68, B 34, C 132 → B. Q2 : 400 g, 8 parts : A 100, B 200, C 50 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV38P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV38P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV38P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV38P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV38P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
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
  if(gilet){ c.fillStyle=gilet; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,190,24); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-61,-290,122,18); c.fillRect(-61,-245,122,18); c.fillRect(-42,-384,14,94); c.fillRect(28,-384,14,94); c.beginPath(); c.moveTo(0,-382); c.lineTo(0,-197); c.stroke(); }
  if(rayures){ c.fillStyle=rayures; for(let k=-2;k<3;k++) c.fillRect(k*19-4,-304,8,186); }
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
  if(coiffe==='casquette'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* La CHAÎNE des moitiés : items = [[t, '92'], …], une flèche « ÷ 2 » entre deux nombres ; (x, y) = le milieu, pas = l'écart */
function chaineDV38P(c,T,items,x,y,taille,pas,{fin=VERTCDV38P}={}){ const n=items.length; items.forEach(([t,s],i)=>{ if(T<t) return; const a=x+(i-(n-1)/2)*pas; if(i){ const u=entreE(T,t-.45,t), x0=a-pas+pas*.16, x1=a-pas*.16, yy=y-taille*.92; c.strokeStyle='#faa2c1'; c.lineWidth=Math.max(5,taille*.08); c.lineCap='round'; c.beginPath(); c.moveTo(x0,yy); c.quadraticCurveTo((x0+x1)/2,yy-taille*.62,x1,yy); c.stroke(); c.fillStyle='#faa2c1'; c.beginPath(); c.moveTo(x1+taille*.1,yy+taille*.17); c.lineTo(x1-taille*.24,yy+taille*.02); c.lineTo(x1+taille*.1,yy-taille*.24); c.closePath(); c.fill(); ecrire(c,'÷ 2',(x0+x1)/2,yy-taille*.68,taille*.56,'#faa2c1'); }
  etiqDV38P(c,T,t,s,a,y,taille,i===n-1?fin:'#212529',{lueur:i===n-1?1:0}); }); }
const VERTCDV38P='#2b8a3e';
/* Un ŒUF ; un PLATEAU de n œufs (6 par rangée), (x, y) = le centre, w */
function oeufDV38P(c,x,y,r,k=0){ c.fillStyle=k%3?'#f3cfa0':'#fbe6cb'; c.strokeStyle='#a87443'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.moveTo(x,y-r*1.25); c.bezierCurveTo(x+r*.8,y-r*1.1,x+r*1.15,y+r*.9,x,y+r); c.bezierCurveTo(x-r*1.15,y+r*.9,x-r*.8,y-r*1.1,x,y-r*1.25); c.fill(); c.stroke(); }
function plateauDV38P(c,x,y,w,n,{lueur=0}={}){ const h=w*.72; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*lueur})`; c.beginPath(); c.roundRect(x-w/2-9,y-h/2-9,w+18,h+18,20); c.fill(); } c.fillStyle='#8d99ae'; c.strokeStyle='#4a5568'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); for(let k=0;k<24;k++){ const a=x+((k%6)-2.5)*w*.155, b=y+(Math.floor(k/6)-1.5)*h*.23; c.fillStyle='#6b7890'; c.beginPath(); c.arc(a,b,w*.06,0,7); c.fill(); if(k<n) oeufDV38P(c,a,b,w*.06,k); } }
/* La PLAQUE de beurre coupée en parts égales : parts = 1, 2, 4 ou 8 */
function plaqueDV38P(c,x,y,w,h,parts,{lueur=0,txt=''}={}){ const j=parts>1?w*.012:0; for(let k=0;k<parts;k++){ const a=x-w/2+k*w/parts+j/2, l=w/parts-j; if(lueur>0&&k===0){ c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.roundRect(a-8,y-h/2-8,l+16,h+16,12); c.fill(); } c.fillStyle='#ffe066'; c.strokeStyle='#b8860b'; c.lineWidth=4; c.beginPath(); c.roundRect(a,y-h/2,l,h,8); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(a+6,y-h/2+7,l-12,h*.12); if(txt) ecrire(c,txt,a+l/2,y+h*.08,Math.min(h*.5,l*.4),'#5c4400'); } }
/* Une MOTTE de beurre sur sa planche, (x, yBas), w */
function motteDV38P(c,x,yBas,w){ const h=w*.62; c.fillStyle='#a9713f'; c.strokeStyle='#6f4518'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.62,yBas-w*.09,w*1.24,w*.09,6); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.strokeStyle='#b8860b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas-w*.09); c.lineTo(x-w*.46,yBas-h*.6); c.quadraticCurveTo(x-w*.3,yBas-h-w*.05,x,yBas-h-w*.05); c.quadraticCurveTo(x+w*.3,yBas-h-w*.05,x+w*.46,yBas-h*.6); c.lineTo(x+w/2,yBas-w*.09); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=w*.03; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.36,yBas-h*.66); c.quadraticCurveTo(x-w*.2,yBas-h*.96,x,yBas-h*.96); c.stroke(); }
/* Un POT de crème, (x, yBas), w */
function potDV38P(c,x,yBas,w){ const h=w*1.05; c.fillStyle='#fff'; c.strokeStyle='#4a5568'; c.lineWidth=Math.max(1.6,w*.06); c.beginPath(); c.moveTo(x-w*.42,yBas-h*.8); c.lineTo(x+w*.42,yBas-h*.8); c.lineTo(x+w*.34,yBas); c.lineTo(x-w*.34,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.fillRect(x-w*.36,yBas-h*.5,w*.72,h*.24); c.beginPath(); c.roundRect(x-w*.48,yBas-h,w*.96,h*.22,3); c.fill(); c.stroke(); }
/* Une ÉTAGÈRE de 4 planches ; n pots sur chacune (17 par rang), '?' sinon ; y = le haut, pas */
function etagereDV38P(c,x,y,w,pas,n){ c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3317'; c.lineWidth=3; for(const a of [x-w/2-8,x+w/2-8]){ c.beginPath(); c.rect(a,y,16,pas*4+10); c.fill(); c.stroke(); } for(let j=0;j<4;j++){ const b=y+(j+1)*pas; for(let k=0;k<n;k++) potDV38P(c,x+((k%17)-8)*w*.0555,b-(k<17?pas*.4:0),Math.min(pas*.4,w*.052)); if(!n) ecrire(c,'?',x,b-pas*.44,pas*.66,'#ffd43b'); c.fillStyle='#b98243'; c.beginPath(); c.rect(x-w/2-8,b,w+16,10); c.fill(); c.stroke(); } }

FILMS['diviser-4-8']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.055,'01-div4':12.99,'02-div8':11.95,'03-pourquoi':9.14,'04-question':18.87,'04b-reponse':10.7,'05-question':16.745,'05b-reponse':10.43,'06-appris':12.4,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-div4':1.2,'02-div8':1.2,'03-pourquoi':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['diviser-4-8'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}#carte .q{font-size:42px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-div4'), m2=M('02-div8'), m3=M('03-pourquoi'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Agathe')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV38P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV38P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      fo([[mA('quatre'),'÷ 4 : '],[mA('moitié'),'la moitié '],[mA('moitié',2),'de la moitié',BLEU]],528,110,74); fo([[mA('huit'),'÷ 8 : '],[mA('trois'),'trois fois '],[mA('moitié',3),'la moitié',ORANGE]],528,265,74);
      chaineDV38P(c,T,[[mA('deux'),'240'],[mA('cent',2),'120'],[mA('soixante'),'60'],[mA('trente'),'30']],528,580,96,270);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ if(T>=n2('motte')) motteDV38P(c,205,395,330); et(n2('quatre'),T>=n2('grammes')?`400 g de beurre`:'400',205,70,56,BLEU); if(T>=n2('huit')) plaqueDV38P(c,205,485,560,64,8); et(n2('huit'),'8 parts égales',205,570,46,ORANGE); if(T>=n2('Combien')) fo([[n2('Combien'),'400 ÷ 8 = ?']],205,666,54,{coul:ROSE,lueur:1}); }
      else { const a=p2('Deux'), b=p2('cent'), d=p2('cinquante'), t3=p2('trois'); chaineDV38P(c,T,[[r2,'400'],[a,'200'],[b,'100'],[d,'50']],205,175,52,150); plaqueDV38P(c,205,320,560,110,T>=d?8:T>=b?4:T>=a?2:1,{txt:T>=d?'50':T>=b?'100':T>=a?'200':'400'}); if(T<p2('cinquante',2)) et(t3,'trois moitiés',205,460,54,ROSE); else et(p2('cinquante',2),'50 g par part',205,460,58,VERT,{lueur:T<p2("s'arrête")?1:0});
        et(p2("s'arrête")-.2,'✗ A : deux moitiés, ÷ 4',205,572,46,ROUGE,{maxW:580}); et(p2('seule')-.5,'✗ B : une moitié, ÷ 2',205,662,46,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t=n1('cent'); if(T>=t) for(let i=0;i<136;i++) potDV38P(c,-58+(i%17)*33,132+Math.floor(i/17)*31,25); et(t,T>=n1('pots')?'136 pots de crème':'136',205,55,48,BLEU,{maxW:580}); if(T>=n1('étagères')-.3) etagereDV38P(c,205,372,480,55,0); if(T>=n1('Combien')) fo([[n1('Combien'),'136 ÷ 4 = ?']],205,664,54,{coul:ROSE,lueur:1}); }
      else { const a=p1('soixante-huit'), b=p1('trente-quatre'); chaineDV38P(c,T,[[p1('La'),'136'],[a,'68'],[b,'34']],205,185,66,200); etagereDV38P(c,205,262,480,57,T>=b?34:0);
        et(p1("qu'une")-.2,'✗ A : une seule moitié',205,568,46,ROUGE,{maxW:580}); et(p1('soustrait')-.2,'✗ C : 136 − 4',205,660,46,ROUGE); }
    } else if(T>=l3){
      const t4=m3('Quatre'), t8=m3('huit'), tm=m3('Chaque'), N=[2,4,8]; fo([[t4,'4'],[m3("c'est"),' = '],[m3('deux'),'2'],[m3('fois'),' × '],[m3('deux',2),'2']],180,100,84); fo([[t8,'8',ORANGE],[m3("c'est",2),' = '],[m3('deux',3),'2'],[m3('fois',2),' × '],[m3('deux',4),'2'],[m3('fois',3),' × '],[m3('deux',5),'2']],760,100,84);
      if(T<t4) et(m3('Pourquoi'),`pourquoi${NBSP}?`,528,200,90,ROSE); const tt=[t4,t8,tm+.8]; plaqueDV38P(c,528,270,1100,96,T>=t4?2:1); if(T>=t8) plaqueDV38P(c,528,390,1100,96,4); if(T>=tm+.4) plaqueDV38P(c,528,510,1100,96,8); et(tm,'chaque moitié se coupe encore en 2',528,642,52,ROSE,{lueur:1});
    } else if(T>=l2){
      const a=m2('cent',2), b=m2('soixante'), d=m2('trente'), e=m2('Trente',2), tp=m2('plaque'); fo([[m2('huit'),'diviser par 8 : '],[m2('trois'),'trois fois '],[m2('moitié'),'la moitié',ROSE]],528,70,66);
      if(T>=tp) plaqueDV38P(c,528,225,1060,140,T>=d?8:T>=b?4:T>=a?2:1,{txt:T>=d?'30':T>=b?'60':T>=a?'120':T>=m2('deux')?'240 g':''}); if(T<a) et(m2('huit',2),'8 parts égales',528,470,64,ORANGE);
      if(T>=a-.5) chaineDV38P(c,T,[[a-.5,'240'],[a,'120'],[b,'60'],[d,'30']],528,480,92,270); fo([[e,'240 ÷ 8'],[e,' = 30 g',VERT]],528,640,74,{lueur:1});
    } else if(T>=l1){
      const a=m1('quarante-six'), b=m1('vingt-trois'), e=m1('Vingt-trois',2), t9=m1('quatre-vingt-douze'); if(T>=t9) for(let k=0;k<4;k++){ if(T>=m1('plateaux')-.3) plateauDV38P(c,100+k*285,222,262,23,{lueur:(T>=a&&T<b&&k<2)||(T>=b&&k===0)?1:0}); else for(let i=0;i<23;i++) oeufDV38P(c,100+k*285+((i%6)-2.5)*46,222+(Math.floor(i/6)-1.5)*46,16,i); }
      if(T<m1('Diviser')) et(t9,T>=m1('quatre')?'92 œufs sur 4 plateaux':'92 œufs',528,58,64,BLEU); else fo([[m1('quatre',2)-.3,'÷ 4 : '],[m1('moitié'),'la moitié '],[m1('moitié',2),'de la moitié',ROSE]],528,58,64);
      if(T>=a-.5) chaineDV38P(c,T,[[a-.5,'92'],[a,'46'],[b,'23']],528,508,82,300); fo([[e,'92 ÷ 4'],[e+.2,' = 23 œufs',VERT]],528,655,70,{lueur:1});
    } else { /* l'accroche */
      c.fillStyle='#eef6f2'; c.fillRect(-120,0,1300,720); c.fillStyle='#d3e6dd'; for(let y=0;y<520;y+=56) for(let x=-120+((y/56)%2)*56;x<1180;x+=112) c.fillRect(x,y,56,56);
      c.fillStyle='#8a5a2b'; for(const y of [270,400]) c.fillRect(600,y,580,14); const from=(x,y,r,k)=>{ c.fillStyle=k; c.strokeStyle='#7a4f1f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-r,y-r*.7,r*2,r*.7,6); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,y-r*.7,r,r*.26,0,0,7); c.fill(); c.stroke(); }; from(690,270,62,'#f4c95d'); from(845,270,52,'#fff3d6'); from(990,270,62,'#e8a33d'); from(1110,270,40,'#fff3d6'); for(let k=0;k<7;k++) potDV38P(c,650+k*76,400,56);
      const b=.5+.5*Math.sin(T*1.8), Y=430+b*26; persoDV38P(c,330,752,1.12,{peau:'#f1c27d',haut:'#fff',bas:'#343a40',tablier:'#4dabf7',rayures:'#fff',coupe:'long',cheveux:'#c2703d',mains:[[-128,(Y-752)/1.12],[128,(Y-752)/1.12]]});
      c.fillStyle='#c98f4b'; c.strokeStyle='#6f4518'; c.lineWidth=5; c.beginPath(); c.roundRect(-140,560,1340,30,6); c.fill(); c.stroke(); c.fillStyle='#a9713f'; c.fillRect(-120,590,1300,130); c.strokeStyle='#8a5a2b'; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(-80+k*150,592); c.lineTo(-80+k*150,720); c.stroke(); }
      motteDV38P(c,330,560,225); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(330-143,Y); c.lineTo(330+143,Y); c.stroke(); for(const s of [-1,1]){ c.strokeStyle='#7a4f1f'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(330+s*146,Y-18); c.lineTo(330+s*146,Y+18); c.stroke(); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(330+s*143,Y,19,0,7); c.fill(); }
      for(let k=0;k<9;k++) oeufDV38P(c,700+(k%5)*40+(k>4?20:0),k>4?500:532,20,k); c.fillStyle='#b98243'; c.strokeStyle='#6f4518'; c.lineWidth=4; c.beginPath(); c.roundRect(668,528,226,32,8); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.strokeStyle='#74a9d8'; for(let k=0;k<2;k++){ const x=985+k*95; c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-30,558); c.lineTo(x-30,480); c.lineTo(x-13,450); c.lineTo(x-13,428); c.lineTo(x+13,428); c.lineTo(x+13,450); c.lineTo(x+30,480); c.lineTo(x+30,558); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(x-15,420,30,14); }
      et(m0('Agathe'),'Agathe',55,72,60,BLEU); et(m0('crémière'),'crémière',620,72,56,VERT); et(m0('lait'),'lait',1030,655,50,GRIS); et(m0('crème'),'crème',1065,335,46,GRIS); et(m0('œufs'),'œufs',780,655,50,ORANGE); et(m0('beurre'),'beurre',330,655,54,'#b8860b',{lueur:1});
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('136 pots, 4 étagères.',[n1('cent'),n1('pots'),n1('quatre'),n1('étagères')]),qa('Combien'),qa(`par étagère${NBSP}?`)],['68','34','132'],[phraseE('136 ÷ 4 = 34',[p1('La'),p1('La'),p1('moitié',3),p1('trente-quatre'),p1('trente-quatre')])]),
    question('05-question','05b-reponse','C',[phraseE('400 g en 8 parts.',[n2('quatre'),n2('grammes'),n2('en'),n2('huit'),n2('parts')]),qb('Combien de grammes'),qb(`par part${NBSP}?`)],['100','200','50'],[phraseE('400 ÷ 8 = 50 g',[p2('Deux'),p2('Deux'),p2('cinquante'),p2('cinquante'),p2('cinquante'),p2('grammes')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-div8')-.3,'240 ÷ 8&nbsp;?<br>Trois fois<br>la moitié&nbsp;!');
  return { clips,FIN,titre:"Le beurre de la crémière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
