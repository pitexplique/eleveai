/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 13 : « Les réservoirs de la pompière » (micro fraction_decimale_comparer), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-comparer-fractions-paysage.json.
   Clara compare ses réservoirs : 7/10 = 70/100 > 65/100 ; elle encadre : 347/100 = 3,47, entre 3 et 4.
   Q1 : 4/10, 38/100, 405/1000 de km, le plus long ? A rouge, B jaune, C bleu → C. Q2 : 256/10 de m ? A 256 et 257, B 25 et 26, C 2 560 et 2 561 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND13P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND13P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND13P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND13P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND13P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND13P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND13P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND13P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND13P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND13P(c,txt,0,0,taille,'','',false); texteVND13P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND13P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-42,-110,38,14); c.fillRect(4,-110,38,14); }
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,combi?225:205,28); c.fill(); c.stroke();
  if(combi){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-165); c.stroke(); }
  if(bandes){ c.fillStyle='#ffe066'; c.fillRect(-61,-290,122,16); c.fillRect(-61,-225,122,16); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='casquette'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='pompier'){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-466,60,12,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-470,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,-524,16,50,6); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-486,10,0,7); c.fill(); }
  if(coiffe==='velo'){ c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-462); c.quadraticCurveTo(-48,-520,0,-522); c.quadraticCurveTo(50,-520,52,-462); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; for(const d of [-24,0,24]){ c.beginPath(); c.moveTo(d*.8,-512); c.lineTo(d*1.3,-472); c.stroke(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  if(masque){ c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-26,-436,52,32,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-26,-428); c.lineTo(-42,-438); c.moveTo(26,-428); c.lineTo(42,-438); c.stroke(); }
  else { c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); } c.restore(); }
/* Un RÉSERVOIR transparent, gradué en dixièmes : (x, yBas) = le milieu du fond ; niv = le niveau d'eau, de 0 à 1 */
function reservoirND13P(c,x,yBas,w,h,niv,T,{lueur=0,grad=1}={}){ if(lueur){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-16,yBas-h-16,w+32,h+32,24); c.fill(); } c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.fill(); c.save(); c.clip(); const y=yBas-h*niv; c.fillStyle='#4dabf7'; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,y); for(let k=0;k<=12;k++) c.lineTo(x-w/2+k*w/12,y+Math.sin(T*2+k)*2); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.restore();
  if(grad){ c.strokeStyle='#1864ab'; for(let k=1;k<10;k++){ c.lineWidth=k===5?6:4; c.beginPath(); c.moveTo(x-w/2,yBas-h*k/10); c.lineTo(x-w/2+(k===5?w*.3:w*.2),yBas-h*k/10); c.stroke(); } } c.strokeStyle='#495057'; c.lineWidth=7; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,16); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-w*.18,yBas-h-18,w*.36,20,6); c.fill(); c.stroke(); }
/* Le CAMION de pompiers, de profil : (x, yBas), s ; l'échelle pliée sur le toit si ech */
function camionND13P(c,x,yBas,s,ech=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.strokeStyle='#7d1a1a'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.roundRect(-260,-210,360,170,12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(106,-40); c.lineTo(106,-230); c.lineTo(200,-230); c.lineTo(252,-140); c.lineTo(252,-40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#bfe3ff'; c.beginPath(); c.moveTo(124,-140); c.lineTo(124,-212); c.lineTo(190,-212); c.lineTo(230,-140); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-256,-86,352,16); c.fillRect(110,-86,138,16); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(138,-256,40,24,8); c.fill(); c.stroke();
  for(const X of [-180,-60,180]){ c.fillStyle='#212529'; c.beginPath(); c.arc(X,-34,36,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(X,-34,16,0,7); c.fill(); } if(ech){ c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.moveTo(-250,-252); c.lineTo(96,-252); c.moveTo(-250,-226); c.lineTo(96,-226); for(let k=0;k<11;k++){ c.moveTo(-236+k*32,-252); c.lineTo(-236+k*32,-226); } c.stroke(); } c.restore(); }
/* Un TUYAU enroulé, vu de face, avec sa lance */
function rouleauND13P(c,x,y,r,coul){ c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=r*.3+6; for(const k of [1,.62,.25]){ c.strokeStyle='#212529'; c.lineWidth=r*.3+5; c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); c.strokeStyle=coul; c.lineWidth=r*.3; c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); } c.strokeStyle='#212529'; c.lineWidth=r*.3+5; c.beginPath(); c.moveTo(x,y+r); c.lineTo(x+r*1.35,y+r); c.stroke(); c.strokeStyle=coul; c.lineWidth=r*.3; c.beginPath(); c.moveTo(x,y+r); c.lineTo(x+r*1.3,y+r); c.stroke(); c.fillStyle='#fcc419'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(x+r*1.25,y+r*.82,r*.5,r*.36,5); c.fill(); c.stroke(); }
/* Un TUYAU déroulé, de x0 sur la longueur L */
function tuyauND13P(c,x0,y,L,coul){ c.lineCap='butt'; c.strokeStyle='#f8f9fa'; c.lineWidth=20; c.beginPath(); c.moveTo(x0-3,y); c.lineTo(x0+L+3,y); c.stroke(); c.strokeStyle=coul; c.lineWidth=14; c.beginPath(); c.moveTo(x0,y); c.lineTo(x0+L,y); c.stroke(); }
/* La DROITE de l'entier a à l'entier a + 1, en 10 parts ; v = le nombre repéré, à l'instant tv */
function droiteND13P(c,T,x0,x1,y,a,v,tv,txt,taille=64){ c.strokeStyle='#f8f9fa'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); c.moveTo(x0-34,y); c.lineTo(x1+34,y); c.stroke(); for(let k=0;k<=10;k++){ const x=x0+(x1-x0)*k/10; c.lineWidth=k%10?4:8; c.beginPath(); c.moveTo(x,y-(k%10?13:26)); c.lineTo(x,y+(k%10?13:26)); c.stroke(); } ecrire(c,String(a),x0,y+66,taille,'#74c0fc'); ecrire(c,String(a+1),x1,y+66,taille,'#74c0fc');
  if(T>=tv){ const x=x0+(x1-x0)*(v-a), z=Math.min(1.1,zoom(T,tv,.5)); c.fillStyle='#ff922b'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,y,15*z,0,7); c.fill(); c.stroke(); const l=texteVND13P(c,txt,0,0,taille*z,'','',false); texteVND13P(c,txt,x-l/2,y-58,taille*z,'#ffc078','#ff6b6b'); } }

FILMS['comparer-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.05, '01-deux':8.535, '02-comparer':12.3, '03-encadrer':9.47, '04-question':19.675, '04b-reponse':13.055, '05-question':22.295, '05b-reponse':13.365, '06-appris':19.775, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-fractions'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Clara')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND13P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND13P(c,T,parts,x,y,taille,o);
    const RG='#e03131', JN='#b35c00', BU='#1c7ed6';
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      craieLND13P(c,T,mA('même'),'comparer : le même dénominateur',-60,100,60,'#ffd43b'); li([[mA('sept'),['7','10'],BLEU],[mA("c'est"),' = '],[mA('soixante-dix'),['70','100'],BLEU],[mA('plus'),' > '],[mA('soixante-cinq'),['65','100'],VERT]],528,245,88);
      craieLND13P(c,T,mA('encadrer'),'encadrer : je passe au décimal',-60,415,60,'#ffd43b'); li([[mA('trois'),['347','100'],ORANGE],[mA('trois',2),' = '],[mA('trois',2),'3,47',ORANGE],[mA('entre'),' : entre '],[mA('trois',3),'3'],[mA('quatre'),' et 4']],528,575,88,{maxW:1180});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : la grande échelle, 256/10 de m ; réponse : entre 25 et 26 */
      ardoise(c);
      if(T<r2){ camionND13P(c,215,650,.98,0); const u=entreE(T,n2('échelle')-.2,n2('échelle')+1.4), x0=70, y0=420, dx=350*u, dy=-350*u; c.strokeStyle='#dee2e6'; c.lineCap='round'; c.lineWidth=9; if(u>0){ c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+dx,y0+dy); c.moveTo(x0+30,y0+28); c.lineTo(x0+30+dx,y0+28+dy); for(let k=0;k<=13;k++){ const p=k/13; c.moveTo(x0+dx*p,y0+dy*p); c.lineTo(x0+30+dx*p,y0+28+dy*p); } c.stroke(); }
        li([[n2('deux'),['256','10'],ORANGE],[n2('mètre'),' m',ORANGE]],72,125,74,{lueur:1}); }
      else { const t0=p2('Deux'), tv=p2('vingt-cinq'), te=p2('entre'), tA=P2('A'), tC=P2('C');
        li([[t0,['256','10'],ORANGE],[p2("c'est"),' = '],[tv,'25,6',VERT]],205,88,74); droiteND13P(c,T,-20,430,280,25,25.6,tv,'25,6',58);
        li([[p2('vingt-cinq',2),'25 < ',BLEU],[te,['256','10'],ORANGE],[p2('vingt-six'),' < 26',BLEU]],205,455,64,{lueur:T>=te&&T<tA?1:0}); et(tA,'✗ A : virgule oubliée',205,580,48,ROUGE,{maxW:570}); et(tC,'✗ C : × 10, pas ÷ 10',205,665,48,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : trois tuyaux ; réponse : le bleu */
      ardoise(c); const tR=[n1('rouge'),n1('jaune'),n1('bleu')], tF=[n1('quatre'),n1('trente-huit'),n1('quatre',2)], F=[['4','10'],['38','100'],['405','1000']], CL=['#e03131','#fcc419','#339af0'], CT=[RG,JN,BU];
      if(T<r1){ for(let j=0;j<3;j++){ const y=125+j*232; if(T>=tR[j]-.15) rouleauND13P(c,-10,y-14,62,CL[j]); li([[tF[j],F[j],CT[j]],[tF[j],' km',CT[j]]],300,y,j===2?74:84); } }
      else { const t4=p1('quatre'), t3=p1('trois'), t5=p1('quatre',2), tB=p1('bleu'), tA=P1('A'), tC=P1('B'); const L=[[t4,['400','1000'],400],[t3,['380','1000'],380],[t5,null,405]];
        for(let j=0;j<3;j++){ const y=75+j*165; tuyauND13P(c,-62,y+82,1.32*(j===2?380+25*entreE(T,tB,tB+.8):L[j][2]),CL[j]); li(j<2?[[r1,F[j],CT[j]],[L[j][0],' = '],[L[j][0],L[j][1],CT[j]]]:[[L[j][0],F[j],CT[j]]],j===2?60:205,y,56,{lueur:j===2&&T>=tB?1:0}); }
        et(tB,'le plus long',330,405,54,VERT,{maxW:340}); et(tA,'✗ A : 400 millièmes',205,555,50,ROUGE,{maxW:570}); et(tC,'✗ B : le plus court',205,650,50,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : encadrer 347/100 */
      ardoise(c); const tv=m3('trois',2);
      li([[m3('trois'),['347','100'],ORANGE],[tv,' = '],[tv,'3,47',VERT]],528,135,112); droiteND13P(c,T,80,980,375,3,3.47,tv,'3,47',72);
      li([[m3('trois',3),'3 < ',BLEU],[m3('entre'),['347','100'],ORANGE],[m3('quatre'),' < 4',BLEU]],528,600,104,{lueur:T>=m3('quatre')?1:0});
      tab.maj(); return; }

    if(T>=l1){ /* 01, 02 : les deux réservoirs, puis la comparaison en centièmes */
      ardoise(c); const deux=T>=l2, x1=deux?20:130, x2=deux?270:680, h=deux?330:430, yB=deux?560:530, t1=m1('sept'), t2=m1('soixante-cinq'), tf=deux?m2('premier'):1e9;
      const n1v=deux?.7:.7*entreE(T,t1-.6,t1+.5), n2v=deux?.65:.65*entreE(T,t2-.6,t2+.6); reservoirND13P(c,x1,yB,deux?170:260,h,n1v,T,{lueur:T>=tf?1:0}); reservoirND13P(c,x2,yB,deux?170:260,h,n2v,T);
      if(!deux){ li([[t1,['7','10'],BLEU]],405,290,104); li([[t2,['65','100'],VERT]],975,290,104); et(m1('Lequel'),`lequel contient le plus d'eau${NBSP}?`,528,645,58,ROSE,{lueur:1}); }
      else { li([[l2,['7','10'],BLEU]],x1,130,64); li([[l2,['65','100'],VERT]],x2,130,64); li([[m2('sept'),['7','10'],BLEU],[m2("c'est"),' = '],[m2('soixante-dix'),['70','100'],BLEU]],780,160,104); li([[m2('Soixante-dix',2),['70','100'],BLEU],[m2('plus'),' > '],[m2('soixante-cinq'),['65','100'],VERT]],780,415,104,{lueur:T>=m2('soixante-cinq')?1:0}); et(tf,'le premier contient le plus',700,645,56,BLEU); }
      tab.maj(); return; }

    /* l'accroche : la caserne */
    c.fillStyle='#ffe8cc'; c.fillRect(-120,0,1300,560); c.strokeStyle='#e8b98a'; c.lineWidth=3; for(let j=0;j<9;j++) for(let k=0;k<11;k++) c.strokeRect(-130+k*125+(j%2)*60,j*62,125,62); c.fillStyle='#868e96'; c.fillRect(-120,540,1300,180); c.fillStyle='#495057'; c.beginPath(); c.roundRect(-60,120,640,425,12); c.fill();
    camionND13P(c,260,660,1.12); persoND13P(c,690,706,1.06,{peau:'#e0ac69',haut:'#1f3a5f',bas:'#1f3a5f',combi:1,bandes:1,bottes:1,coiffe:'pompier',coupe:'long',cheveux:'#8a4b1f',gants:'#495057',mains:[[-118,-268],[112,-300]]});
    const tr=m0('réservoirs'); if(T>=tr-.2){ reservoirND13P(c,880,690,130,230,.52,T,{grad:0}); reservoirND13P(c,1050,690,130,230,.48,T,{grad:0}); }
    et(m0('Clara'),'Clara',670,62,62,ROSE); et(m0('pompière'),'pompière',965,62,58,ROUGE); et(m0('feux'),'les feux',900,185,48,ORANGE); et(m0('secourt'),'les secours',920,280,48,VERT); et(tr,"2 réservoirs d'eau",985,385,42,BLEU,{maxW:345});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  const questions=[
    question('04-question','04b-reponse','C',[ph('Quel tuyau est',n1('Lequel')),ph(`le plus long${NBSP}?`,n1('le',4),n1('plus'),n1('long'))],['le rouge','le jaune','le bleu'],[ph('en millièmes :',p1('En'),p1('millièmes')),ph('400, 380, 405',p1('quatre'),p1('trois'),p1('quatre',2))]),
    question('05-question','05b-reponse','B',[ph('Entre quels',n2('Entre'),n2('quels')),ph(`entiers${NBSP}?`,n2('entiers'))],['256 et 257','25 et 26',`2${NBSP}560 et<br>2${NBSP}561`],[ph('25,6 : entre',p2('vingt-cinq'),p2('entre'),p2('entre')),ph('25 et 26',p2('vingt-cinq',2),p2('et'),p2('vingt-six'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-deux')-.3,'Comparer<br>7/10 et 65/100');
  return { clips,FIN,titre:"Les réservoirs de la pompière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
