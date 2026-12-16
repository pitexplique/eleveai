/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 18 : « L'huile de l'oléicultrice », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-ranger-decimaux-paysage.json.
   Trois bouteilles : 0,75 L, 0,5 L, 0,725 L → 0,750, 0,500, 0,725 → 0,5 < 0,725 < 0,75.
   Q1 : 2,4 L, 2,38 L, 2,405 L, le plus ? A 2,38, B 2,405, C 2,4 → B. Q2 : 1,1, 1,9, 1,09 t, décroissant → C 1,9 ; 1,1 ; 1,09.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND18P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND18P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND18P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND18P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND18P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND18P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND18P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND18P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function craieLND18P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; const w=texteVND18P(c,txt,0,0,taille,'','',false); texteVND18P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND18P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Des nombres décimaux l'un SOUS l'autre, virgule sous virgule : xv = l'abscisse de la virgule, y = la première ligne ; lignes = [[t, 'unités', 'décimales', 'zéros ajoutés', tz, couleur?], …]
   (les zéros ajoutés, en couleur douce, paraissent à tz) ; lu = [[t0, t1, rang], …] : la colonne éclairée (−1 = unités, 0 = dixièmes, 1 = centièmes, 2 = millièmes) */
function aligneND18P(c,T,xv,y,taille,lignes,{lu=[],pas=taille*1.2,y2=y}={}){ const w=taille*.6, v=taille*.34, X=r=>r<0?xv-v/2+(r+.5)*w:xv+v/2+(r+.5)*w; const n=lignes.length;
  for(const [t0,t1,r] of lu) if(T>=t0&&T<t1){ c.fillStyle='rgba(255,212,59,.34)'; c.beginPath(); c.roundRect(X(r)-w*.52,y-pas*.5,w*1.04,pas*n,12); c.fill(); }
  lignes.forEach(([t,u,d,z,tz,coul='#f8f9fa'],i)=>{ if(T<t) return; const yy=y+i*pas; [...u].forEach((ch,k)=>ecrire(c,ch,X(k-u.length),yy,taille,coul)); ecrire(c,',',xv,yy+taille*.03,taille*1.22,'#ff6b6b'); [...d].forEach((ch,k)=>ecrire(c,ch,X(k),yy,taille,coul));
    if(z&&T>=tz) [...z].forEach((ch,k)=>ecrire(c,ch,X(d.length+k),yy,taille*Math.min(1.15,zoom(T,tz,.4)),'#96b8a6')); }); }
/* Un OLIVIER au tronc tordu, chargé d'olives : (x, yBas), s */
function olivierND18P(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#7a5c3e'; c.lineCap='round'; c.lineWidth=40; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-32,-60,4,-130); c.stroke(); c.lineWidth=20; c.beginPath(); c.moveTo(0,-110); c.lineTo(-70,-190); c.moveTo(4,-120); c.lineTo(66,-200); c.stroke();
  for(const [X,Y,R] of [[-90,-210,62],[-20,-262,78],[70,-228,70],[0,-196,64],[112,-186,42],[-132,-172,40]]){ c.fillStyle='#7f9b6a'; c.beginPath(); c.arc(X,Y,R,0,7); c.fill(); } for(let k=0;k<44;k++){ const X=-150+(k*61)%285, Y=-312+(k*47)%165; if((X/150)**2+((Y+225)/95)**2>.9) continue; c.fillStyle=k%3?'#a9c191':'#43512f'; c.save(); c.translate(X,Y); c.rotate(k); c.beginPath(); c.ellipse(0,0,k%3?15:9,k%3?5:7,0,0,7); c.fill(); c.restore(); } c.restore(); }
/* Une BOUTEILLE d'huile dorée : (x, yBas), h = la hauteur, n = la part remplie, txt sous la bouteille */
function bouteilleND18P(c,x,yBas,h,n,txt,taille=64,coul='#f8f9fa'){ const w=h*.36; c.save(); c.beginPath(); c.roundRect(x-w/2,yBas-h*.68,w,h*.68,w*.2); c.rect(x-w*.17,yBas-h*.93,w*.34,h*.3); c.fillStyle='#e6f4ea'; c.fill(); c.save(); c.clip(); c.fillStyle='#f2b705'; c.fillRect(x-w,yBas-h*.66*n,w*2,h); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x-w*.36,yBas-h*.62,w*.13,h*.56); c.restore(); c.strokeStyle='#5c7f67'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h*.68,w,h*.68,w*.2); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.15,yBas-h,w*.3,h*.13,5); c.fill(); c.restore(); if(txt){ const l=texteVND18P(c,txt,0,0,taille,'','',false); texteVND18P(c,txt,x-l/2,yBas+taille*.82,taille,coul,'#ff6b6b'); } }
/* Un BIDON de métal marqué : (x, yBas), w */
function bidonND18P(c,x,yBas,w,txt,lueur=0){ const h=w*1.22; if(lueur){ c.fillStyle='rgba(255,212,59,.5)'; c.beginPath(); c.roundRect(x-w/2-12,yBas-h-12,w+24,h+24,18); c.fill(); } c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w*.16,yBas-h*1.12,w*.32,h*.14,5); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,14); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(x-w/2+5,yBas-h*.72,w-10,h*.4); if(txt){ let t=w*.34; const l=texteVND18P(c,txt,0,0,t,'','',false); const k=Math.min(1,w*.88/l); texteVND18P(c,txt,x-l*k/2,yBas-h*.52,t*k,'#212529'); } }
/* Une CAISSE pleine d'olives marquée : (x, yBas), w */
function olivesND18P(c,x,yBas,w,txt){ const h=w*.62; for(let k=0;k<14;k++){ c.fillStyle=k%3?'#6a7f3a':'#3b2f4a'; c.beginPath(); c.ellipse(x-w*.42+(k%7)*w*.14,yBas-h-(k<7?2:w*.07),w*.085,w*.066,k,0,7); c.fill(); } c.fillStyle='#e0b070'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke(); if(txt){ const t=w*.31, l=texteVND18P(c,txt,0,0,t,'','',false), k=Math.min(1,w*.9/l); texteVND18P(c,txt,x-l*k/2,yBas-h/2,t*k,'#212529'); } }

FILMS['ranger-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.365,'01-trois':12.065,'02-zeros':7.97,'03-ranger':7.93,'04-question':21.755,'04b-reponse':16.635,'05-question':25.33,'05b-reponse':13.71,'06-appris':17.325,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['ranger-decimaux'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;line-height:1.08;min-height:92px;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', NOIR='#212529';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Amandine')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND18P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND18P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); craieLND18P(c,T,mA('même'),'1. même nombre de chiffres :',-60,105,62,'#74c0fc'); li([[mA('zéro'),'0,5'],[mA("c'est"),' = '],[mA('zéro',2),'0,500',VERT]],528,230,92,{lueur:T>=mA('cents')&&T<mA('Puis')?1:0}); craieLND18P(c,T,mA('compare'),'2. je compare rang par rang',-60,375,62,'#63e6be');
      et(mA('Croissant'),'croissant : du plus petit au plus grand',528,495,56,ORANGE,{maxW:1200}); et(mA('décroissant'),'décroissant : du plus grand au plus petit',528,620,56,'#9c36b5',{maxW:1200}); tab.maj(); return; }

    if(T>=q2){ ardoise(c); /* Q2 : 1,1 ; 1,9 ; 1,09 t, du plus grand au plus petit */
      if(T<r2){ [['1,1',15],['1,9',205],['1,09',395]].forEach(([s,x])=>olivesND18P(c,x,330,174,s)); ecrire(c,'(en tonnes)',205,385,44,'#ced4da'); et(n2('grande'),['du plus grand','au plus petit'],205,545,66,ROSE,{lueur:1,maxW:560}); }
      else { const d=p2('dixièmes'), u=p2('Un'), a=P2('A'); aligneND18P(c,T,60,95,112,[[r2,'1','9'],[r2,'1','1'],[r2,'1','09']],{pas:108,lu:[[d,u,0]]}); li([[p2('neuf'),'9'],[p2('un')," > "],[p2('un'),'1'],[p2('zéro'),' > '],[p2('zéro'),'0']],362,200,64,{maxW:270}); li([[u,'1,9'],[p2('un',3),' > ',VERT],[p2('un',3),'1,1'],[p2('un',5),' > ',VERT],[p2('un',5),'1,09']],205,440,76,{maxW:570,lueur:T<a&&T>=p2('un',5)?1:0}); et(a,"✗ A : dans l'autre sens",205,560,52,ROUGE,{maxW:570}); et(P2('B'),'✗ B : le zéro',205,660,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ ardoise(c); /* Q1 : 2,4 L ; 2,38 L ; 2,405 L */
      if(T<r1){ bidonND18P(c,20,395,168,T>=n1('deux')?'2,4':null); bidonND18P(c,205,395,168,T>=n1('deux',2)?'2,38':null); bidonND18P(c,390,395,168,T>=n1('deux',3)?'2,405':null); ecrire(c,'(en litres)',205,445,44,'#ced4da'); et(n1('plus'),['lequel',`contient le plus${NBSP}?`],205,575,66,ROSE,{lueur:1,maxW:560}); }
      else { const a=p1('deux'), b=p1('deux',2), d=p1('deux',3), g=p1('grand'), e=P1('A'), f2=P1('C'), xs=[[r1,'2','4','00',a],[r1,'2','38','0',b],[r1,'2','405']]; if(T>=g){ c.fillStyle='rgba(105,219,124,.35)'; c.beginPath(); c.roundRect(-20,266,400,116,14); c.fill(); } aligneND18P(c,T,130,90,120,xs,{pas:117}); et(g,'le plus grand : 2,405',205,450,60,VERT,{maxW:570,lueur:T<e?1:0}); et(e,'✗ A : le plus petit',205,560,52,ROUGE,{maxW:570}); et(f2,'✗ C : juste en dessous',205,660,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ ardoise(c); const a=m3('zéro'), b=m3('zéro',2), d=m3('zéro',3); const G=(t,x0,x1)=>{ const u=entreE(T,t,t+.9), e=u*u*(3-2*u); return x0+(x1-x0)*e; };
      const ar=Math.sin(Math.PI*entreE(T,l3+.3,l3+1.2)); bouteilleND18P(c,G(l3+.3,160,896),420+275*ar,300*(1-.25*ar),.75,T>=d?`0,75${NBSP}L`:null,72); bouteilleND18P(c,G(l3+.3,528,160),420-75*ar,300*(1-.25*ar),.5,T>=a?`0,5${NBSP}L`:null,72); bouteilleND18P(c,G(l3+.3,896,528),420-75*ar,300*(1-.25*ar),.725,T>=b?`0,725${NBSP}L`:null,72); et(m3('croissant'),'ordre croissant',528,62,60,ORANGE); li([[a,'0,5'],[b,' < ',VERT],[b,'0,725'],[d,' < ',VERT],[d,'0,75']],528,610,104,{lueur:T>=d+1?1:0}); tab.maj(); return; }

    if(T>=l2){ ardoise(c); bouteilleND18P(c,-30,205,190,.75); bouteilleND18P(c,-30,425,190,.5); bouteilleND18P(c,-30,645,190,.725); aligneND18P(c,T,290,120,150,[[l2,'0','75','0',m2('sept')],[l2,'0','5','00',m2('cinq')],[l2,'0','725']],{pas:215,lu:[[m2('trois'),m2('sept'),0],[m2('trois'),m2('sept'),1],[m2('trois'),m2('sept'),2]]});
      et(m2('sept'),'750 millièmes',895,120,64,ORANGE,{maxW:440}); et(m2('cinq'),'500 millièmes',895,335,64,ORANGE,{maxW:440}); et(m2('sept',2),'725 millièmes',895,550,64,ORANGE,{maxW:440}); tab.maj(); return; }

    if(T>=l1){ ardoise(c); const t=[m1('zéro'),m1('zéro',2),m1('zéro',3)]; bouteilleND18P(c,160,452,370,T>=t[0]?.75:0,T>=t[0]?`0,75${NBSP}L`:null,92); bouteilleND18P(c,528,452,370,T>=t[1]?.5:0,T>=t[1]?`0,5${NBSP}L`:null,92); bouteilleND18P(c,896,452,370,T>=t[2]?.725:0,T>=t[2]?`0,725${NBSP}L`:null,92); et(m1('plus'),'de la plus petite à la plus grande',528,640,58,ROSE,{lueur:1}); tab.maj(); return; }

    /* l'accroche : l'oliveraie, le filet, les bouteilles et le pressoir */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,430); c.fillStyle='#c9cf95'; c.beginPath(); c.moveTo(-120,390); c.quadraticCurveTo(300,320,620,385); c.quadraticCurveTo(900,330,1180,390); c.lineTo(1180,720); c.lineTo(-120,720); c.closePath(); c.fill(); olivierND18P(c,650,440,.62); olivierND18P(c,90,615,1.5);
    c.fillStyle='rgba(47,125,92,.75)'; c.beginPath(); c.ellipse(140,648,245,50,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=2; for(let k=-5;k<6;k++){ c.beginPath(); c.moveTo(140+k*40-24,610); c.lineTo(140+k*40+24,688); c.moveTo(140+k*40+24,610); c.lineTo(140+k*40-24,688); c.stroke(); }
    for(let k=0;k<13;k++){ c.fillStyle=k%3?'#43512f':'#6a7f3a'; c.beginPath(); c.ellipse(-20+(k*53)%300,625+(k*19)%46,11,8,k,0,7); c.fill(); } for(let k=0;k<3;k++){ const u=(T*.7+k*.33)%1; c.fillStyle='#43512f'; c.beginPath(); c.ellipse(150+k*52,380+u*u*240,10,8,k,0,7); c.fill(); }
    const d=7*Math.sin(T*5); c.strokeStyle='#8a5a2b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(428,590); c.lineTo(282,270+d); c.stroke(); persoND18P(c,450,712,.98,{peau:'#a56a3a',haut:'#f76707',bas:'#495057',coiffe:'paille',coupe:'long',cheveux:'#2b1a10',gants:'#fff3bf',chauss:'#5c4a2e',bottes:1,mains:[[-74,-286+d*.5],[-30,-200+d*.3]]});
    c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2f14'; c.lineWidth=5; for(const X of [690,850]){ c.beginPath(); c.roundRect(X,420,22,270,4); c.fill(); c.stroke(); } c.beginPath(); c.roundRect(674,400,214,30,5); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(772,430,18,90); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(722,514,118,24,5); c.fill(); c.stroke(); c.fillStyle='#c8956c'; c.beginPath(); c.roundRect(722,546,118,112,8); c.fill(); c.stroke(); for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(722+k*24,548); c.lineTo(722+k*24,656); c.stroke(); } c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(674,662,214,28,5); c.fill(); c.stroke();
    for(let k=0;k<3;k++) bouteilleND18P(c,938+k*82,690,190,.85); et(m0('Amandine'),'Amandine',480,62,62,ROSE); et(m0('oléicultrice'),'oléicultrice',915,62,60,VERT); et(m0('olives'),'les olives',45,52,50,'#5c6b2a'); et(m0("l'huile"),"l'huile",1010,425,58,ORANGE); tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('2,4 ; 2,38 ; 2,405 :',n1('deux'),n1('deux'),n1('deux',2),n1('deux',2),n1('deux',3),n1('deux',3)),ph('lequel contient',n1('Lequel'),n1('contient')),ph(`le plus${NBSP}?`,n1('le'),n1('plus'))],['2,38','2,405','2,4'],[ph('Le plus grand :',p1('Le'),p1('plus'),p1('grand'),p1('grand')),ph('2,405',p1('deux',4))]),
    question('05-question','05b-reponse','C',[ph('Du plus grand',n2('plus'),n2('plus'),n2('grande')),ph(`au plus petit${NBSP}?`,n2('plus',2),n2('plus',2),n2('petite'))],['1,09 ; 1,1 ; 1,9','1,9 ; 1,09 ; 1,1','1,9 ; 1,1 ; 1,09'],[ph('Aux dixièmes :',p2('dixièmes')),ph('9, puis 1, puis 0',p2('neuf'),p2('un'),p2('un'),p2('zéro'),p2('zéro'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'0,75 ; 0,5 ; 0,725&nbsp;:<br>dans quel<br>ordre&nbsp;?');
  return { clips,FIN,titre:"L'huile de l'oléicultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
