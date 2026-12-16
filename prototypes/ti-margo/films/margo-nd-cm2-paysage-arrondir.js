/* ============================================================
   Série Ti Margo, nombres décimaux CM2 (lot 2 de la fin du CM2) — PAYSAGE 19 : « L'écluse de l'éclusier », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-nd-cm2-arrondir-paysage.json.
   L'eau à 4,68 m : au mètre, après le milieu 4,5 → 5 ; au dixième, 8 centièmes → 4,7.
   Q1 : 12,43 m au mètre ? A 12,4, B 13, C 12 → C. Q2 : 3,05 t au dixième ? A 3,1, B 3, C 3,5 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe ND19P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteVND19P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul construite morceau par morceau sans bouger ; parts = [[t, 'texte' ou ['haut','bas'] (fraction empilée), couleur?], …] ;
   dans un carton clair, ou à la craie (craie = true) ; réduite pour tenir dans maxW */
function ligneND19P(c,T,parts,x,y,taille,{craie=false,coul=craie?'#f8f9fa':'#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const cv=craie?'#ff6b6b':'#e03131', fr=p=>Array.isArray(p[1]), F=parts.some(fr), larg=t=>parts.map(p=>fr(p)?Math.max(p[1][0].length,p[1][1].length)*t*.484+t*.42:texteVND19P(c,p[1],0,0,t,'',cv,false));
  let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*(F?2.1:1.45);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  if(!craie){ c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke(); }
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]){ if(fr(p)) fractionE(c,p[1][0],p[1][1],xx+ws[i]/2,y-taille*.02,taille*.78,{coul:p[2]||coul}); else texteVND19P(c,p[1],xx,y+taille*.04,taille,p[2]||coul,cv); } xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etND19P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteVND19P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteVND19P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoND19P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,combi=0,bandes=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,masque=0,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une DROITE graduée en dixièmes, à la craie : de (x0, y) « a » à (x1, y) « b » ; n pas ; mil = [t, '4,5'] : le MILIEU marqué en orange ;
   pts = [[t, part de 0 à 1, 'texte', couleur], …] : un repère au-dessus du trait ; saut = [t, part de départ, part d'arrivée] : l'arc vers le bout le plus proche */
function droiteND19P(c,T,x0,x1,y,a,b,{n=10,mil=null,pts=[],saut=null,taille=58,tb=0}={}){ const X=u=>x0+(x1-x0)*u; c.save(); c.strokeStyle='#f8f9fa'; c.lineCap='round'; c.lineWidth=7; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  for(let i=0;i<=n;i++){ const g=i===0||i===n, h=g?26:13; c.lineWidth=g?7:4; c.beginPath(); c.moveTo(X(i/n),y-h); c.lineTo(X(i/n),y+h); c.stroke(); }
  if(T>=tb){ texteVND19P(c,a,x0-texteVND19P(c,a,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); texteVND19P(c,b,x1-texteVND19P(c,b,0,0,taille,'','',false)/2,y+72,taille,'#74c0fc','#ff6b6b'); }
  if(mil&&T>=mil[0]){ c.strokeStyle='#ffa94d'; c.lineWidth=9; c.beginPath(); c.moveTo(X(.5),y-30); c.lineTo(X(.5),y+30); c.stroke(); const t=taille*.86*Math.min(1.1,zoom(T,mil[0],.4)); texteVND19P(c,mil[1],X(.5)-texteVND19P(c,mil[1],0,0,t,'','',false)/2,y+72,t,'#ffa94d','#ff6b6b'); }
  if(saut&&T>=saut[0]){ const u=Math.min(1,(T-saut[0])/.9), xa=X(saut[1]), xb=X(saut[2]); c.strokeStyle='#8ce99a'; c.lineWidth=12; c.beginPath(); c.moveTo(xa,y); c.lineTo(xa+(xb-xa)*u,y); c.stroke(); c.fillStyle='#8ce99a'; c.beginPath(); c.arc(xa+(xb-xa)*u,y,13,0,7); c.fill(); }
  for(const [t,u,s,coul] of pts) if(T>=t){ const z=Math.min(1.12,zoom(T,t,.4)), q=taille*z, w=texteVND19P(c,s,0,0,q,'','',false)+q*.6; c.fillStyle=coul; c.beginPath(); c.moveTo(X(u),y-8); c.lineTo(X(u)-17,y-44); c.lineTo(X(u)+17,y-44); c.closePath(); c.fill();
    c.fillStyle='#fff9db'; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.roundRect(X(u)-w/2,y-46-q*1.36,w,q*1.36,14); c.fill(); c.stroke(); texteVND19P(c,s,X(u)-w/2+q*.3,y-46-q*.65,q,coul); }
  c.restore(); return X; }
/* La RÈGLE graduée du mur de l'écluse, en mètres : de y4 (« 4 ») à y5 (« 5 ») ; niv = la part de l'eau entre les deux */
function regleMurND19P(c,T,x,y4,y5,w,{bas=720,niv=.68,droite=1180}={}){ c.fillStyle='#8d99a6'; c.fillRect(-120,0,droite+120,bas); c.strokeStyle='#6c7883'; c.lineWidth=4; for(let j=0;j<8;j++){ const y=j*92; c.beginPath(); c.moveTo(-120,y); c.lineTo(droite,y); c.stroke(); for(let X=-120+(j%2)*90;X<droite;X+=180){ c.beginPath(); c.moveTo(X,y); c.lineTo(X,y+92); c.stroke(); } }
  const h=y4-y5, ye=y4-h*niv+5*Math.sin(T*1.8); c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillRect(x,y5-60,w,bas-y5+60); c.strokeRect(x,y5-60,w,bas-y5+70); for(let i=-9;i<=11;i++){ const y=y4-h*i/10; if(y<y5-50||y>bas) continue; c.fillStyle='#212529'; c.fillRect(x,y-(i%10?3:5),i%10?w*.24:w*.42,i%10?6:10); } ecrire(c,'4',x+w*.7,y4,84,'#c92a2a'); ecrire(c,'5',x+w*.7,y5,84,'#c92a2a');
  c.fillStyle='rgba(51,154,240,.62)'; c.beginPath(); c.moveTo(-120,bas); c.lineTo(-120,ye); for(let X=-120;X<=droite;X+=30) c.lineTo(X,ye+5*Math.sin(X*.045+T*2)); c.lineTo(droite,bas); c.closePath(); c.fill(); return ye; }
/* Une PÉNICHE, de profil : (x, yEau) = le milieu, sur l'eau ; L = sa longueur */
function penicheND19P(c,x,y,L,coul='#2b8a3e'){ c.save(); c.translate(x,y); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; c.fillStyle='#fff9db'; c.beginPath(); c.roundRect(-L*.4,-L*.19,L*.2,L*.12,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.fillRect(-L*.37,-L*.165,L*.055,L*.05); c.fillRect(-L*.29,-L*.165,L*.055,L*.05); c.fillStyle='#c8956c'; c.beginPath(); c.roundRect(-L*.15,-L*.115,L*.45,L*.06,6); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.moveTo(-L/2,-L*.075); c.lineTo(L/2,-L*.085); c.quadraticCurveTo(L*.47,L*.02,L*.4,L*.035); c.lineTo(-L*.44,L*.035); c.quadraticCurveTo(-L*.49,L*.01,-L/2,-L*.075); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-L*.47,-L*.045); c.lineTo(L*.47,-L*.053); c.stroke(); c.restore(); }
/* Une grande PORTE d'écluse en bois : (x, y) = le coin haut gauche */
function porteND19P(c,x,y,w,h){ c.fillStyle='#8a5a2b'; c.strokeStyle='#3d2610'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill(); c.stroke(); c.lineWidth=3; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x+w*k/5,y+4); c.lineTo(x+w*k/5,y+h-4); c.stroke(); } c.fillStyle='#343a40'; for(const u of [.12,.5,.84]) c.fillRect(x-6,y+h*u,w+12,18); c.strokeStyle='#343a40'; c.lineWidth=14; c.beginPath(); c.moveTo(x+10,y+h*.82); c.lineTo(x+w-10,y+h*.18); c.stroke(); }

FILMS['arrondir']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.49,'01-niveau':7.83,'02-milieu':11.24,'03-dixieme':11.6,'04-question':15.98,'04b-reponse':12.56,'05-question':16.89,'05b-reponse':14.03,'06-appris':15.34,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['arrondir'];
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
  const finTitre=m0('Paul')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etND19P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneND19P(c,T,parts,x,y,taille,o);
    if(T>=ap){ ardoise(c); et(mA('regarde'),'je regarde le chiffre juste après le rang voulu',528,105,58,NOIR,{maxW:1200}); et(mA('zéro'),'de 0 à 4 : je garde',205,265,66,BLEU,{maxW:590}); et(mA('cinq'),'de 5 à 9 : je monte',860,265,66,ORANGE,{maxW:590}); li([[mA('Quatre',2),'4,68'],[mA('cinq',2),' → '],[mA('cinq',2),'5 au mètre',VERT]],528,430,84); li([[mA('quatre',3),'4,68'],[mA('quatre',3),' → '],[mA('quatre',3),'4,7 au dixième',VERT]],528,595,84); tab.maj(); return; }

    if(T>=q2){ ardoise(c); /* Q2 : 3,05 t au dixième */
      if(T<r2){ porteND19P(c,60,50,290,330); if(T>=n2('trois')){ c.fillStyle='#fff9db'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(75,150,260,118,12); c.fill(); c.stroke(); const w=texteVND19P(c,`3,05${NBSP}t`,0,0,86,'','',false); texteVND19P(c,`3,05${NBSP}t`,205-w/2,212,86,'#212529'); } et(n2('dixième'),`au dixième${NBSP}?`,205,540,74,ROSE,{lueur:1,maxW:560}); }
      else { const b=P2('B'); droiteND19P(c,T,0,410,190,'3,0','3,1',{tb:p2('Entre'),pts:[[p2('Entre'),.5,'3,05','#e67700']],saut:[p2('monte'),.5,1]}); et(p2('centièmes'),'5 centièmes : je monte',205,350,58,ORANGE,{maxW:570}); li([[p2('trois',3),'3,05 → 3,1',VERT]],205,460,76,{maxW:570,lueur:T<b?1:0}); et(b,"✗ B : à l'unité",205,568,52,ROUGE,{maxW:570}); et(P2('C'),"✗ C : le 5 n'est pas aux dixièmes",205,665,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ ardoise(c); /* Q1 : la péniche, 12,43 m, au mètre */
      if(T<r1){ c.fillStyle='#339af0'; c.beginPath(); c.roundRect(-85,300,580,80,12); c.fill(); penicheND19P(c,205,312+4*Math.sin(T*2),540); if(T>=n1('douze')){ c.strokeStyle='#ffe066'; c.lineWidth=7; c.beginPath(); c.moveTo(-60,170); c.lineTo(470,170); c.moveTo(-60,145); c.lineTo(-60,195); c.moveTo(470,145); c.lineTo(470,195); c.stroke(); const w=texteVND19P(c,`12,43${NBSP}m`,0,0,96,'','',false); texteVND19P(c,`12,43${NBSP}m`,205-w/2,90,96,'#ffe066','#ff6b6b'); } et(n1('Arrondi'),`au mètre${NBSP}?`,205,540,76,ROSE,{lueur:1,maxW:560}); }
      else { const b=P1('B'); droiteND19P(c,T,0,410,190,'12','13',{mil:[p1('milieu'),'12,5'],pts:[[p1('Douze'),.43,'12,43','#e67700']],saut:[p1('près'),.43,0]}); et(p1('avant'),'avant le milieu',205,350,58,ORANGE,{maxW:570}); li([[p1('douze',3),'12,43 → 12',VERT]],205,460,76,{maxW:570,lueur:T<b?1:0}); et(b,'✗ B : trop haut',205,568,52,ROUGE,{maxW:570}); et(P1('A'),'✗ A : au dixième, pas au mètre',205,665,52,ROUGE,{maxW:570}); }
      tab.maj(); return; }

    if(T>=l3){ ardoise(c); const a=m3('quatre'); droiteND19P(c,T,60,996,250,'4,6','4,7',{tb:a,taille:88,pts:[[a,.8,'4,68','#e67700']],saut:[m3('monte'),.8,1]}); et(m3('dixième'),'au dixième',200,75,64,BLEU); et(m3('huit'),'8 centièmes : je monte',528,455,72,ORANGE,{lueur:T>=m3('monte')?1:0}); li([[m3('quatre',3),'4,68'],[m3('quatre',3),' → '],[m3('quatre',3),'4,7',VERT]],528,610,110,{lueur:1}); tab.maj(); return; }

    if(T>=l2){ ardoise(c); droiteND19P(c,T,60,996,250,'4','5',{taille:88,mil:[m2('milieu'),'4,5'],pts:[[m2('Quatre',2),.68,'4,68','#e67700']],saut:[m2('près'),.68,1]}); et(m2('après'),'après le milieu : plus près de 5',528,455,68,ORANGE); li([[m2('Arrondi'),'au mètre : '],[m2('Arrondi'),'4,68'],[m2('cinq',3),' → '],[m2('cinq',3),'5',VERT]],528,610,104,{lueur:T>=m2('cinq',3)?1:0}); tab.maj(); return; }

    if(T>=l1){ regleMurND19P(c,T,90,560,150,200); const t=m1('quatre'); penicheND19P(c,790,310,480); if(T>=t){ c.fillStyle='#e67700'; c.beginPath(); c.moveTo(300,281); c.lineTo(345,255); c.lineTo(345,307); c.closePath(); c.fill(); } et(t,`4,68${NBSP}m`,490,120,104,ORANGE); et(m1('mètre'),'au mètre :',560,500,72,BLEU); et(m1('quatre',2),`4 ou 5${NBSP}?`,900,625,92,ROSE,{lueur:1}); tab.maj(); return; }

    /* l'accroche : le canal, Paul et sa manivelle, la porte, la péniche */
    c.fillStyle='#cfe8fc'; c.fillRect(-120,0,1300,360); c.fillStyle='#8fbf6f'; c.fillRect(-120,300,1300,90); for(const [x,y,s] of [[560,325,.9],[700,318,.7],[870,322,.85],[1080,325,1]]){ c.fillStyle='#7a5c3e'; c.fillRect(x-8*s,y-70*s,16*s,70*s); c.fillStyle='#5f9a4a'; c.beginPath(); c.ellipse(x,y-120*s,36*s,80*s,0,0,7); c.fill(); }
    c.fillStyle='#4dabf7'; c.fillRect(380,390,800,330); c.strokeStyle='#a5d8ff'; c.lineWidth=5; for(let k=0;k<9;k++){ const X=520+(k*173)%600, y=470+(k*61)%220; c.beginPath(); c.moveTo(X,y); c.quadraticCurveTo(X+20,y-10+4*Math.sin(T*2+k),X+44,y); c.stroke(); } c.fillStyle='#adb5bd'; c.fillRect(-120,380,500,340); c.strokeStyle='#868e96'; c.lineWidth=4; for(let j=0;j<4;j++){ c.beginPath(); c.moveTo(-120,470+j*80); c.lineTo(380,470+j*80); c.stroke(); } c.fillStyle='#ced4da'; c.fillRect(-120,372,500,24);
    c.fillStyle='#fff'; c.strokeStyle='#212529'; c.beginPath(); c.roundRect(312,410,50,300,4); c.fill(); c.stroke(); for(let k=1;k<15;k++){ c.beginPath(); c.moveTo(312,410+k*20); c.lineTo(k%5?330:344,410+k*20); c.stroke(); } porteND19P(c,392,345,130,360); penicheND19P(c,850,560+4*Math.sin(T*1.7),500,'#c92a2a');
    const a=T*2.2, mx=190, my=250, hx=mx+Math.cos(a)*46, hy=my+Math.sin(a)*46; c.fillStyle='#495057'; c.fillRect(mx-13,my,26,130); c.strokeStyle='#212529'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(mx,my); c.lineTo(hx,hy); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(mx,my,18,0,7); c.fill();
    persoND19P(c,40,380,.72,{peau:'#f1c27d',haut:'#fab005',bas:'#364fc7',bandes:1,coiffe:'casquette',cheveux:'#868e96',chauss:'#5c4a2e',mains:[[(hx-52)/.72,(hy-380+10)/.72],[(hx-40)/.72,(hy-380)/.72]]}); et(m0('Paul'),'Paul',330,60,64,ROSE); et(m0('éclusier'),'éclusier',620,60,62,VERT); et(m0('portes'),'la porte',640,400,50,ORANGE); et(m0('bateaux'),'la péniche',890,665,52,BLEU); tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('12,43 m,',n1('douze'),n1('mètres')),ph(`arrondi au mètre${NBSP}?`,n1('Arrondi'),n1('au'),n1('mètre'))],['12,4','13','12'],[ph('12,43 est plus près',p1('Douze'),p1('est'),p1('plus'),p1('près')),ph('de 12',p1('de'),p1('douze',3))]),
    question('05-question','05b-reponse','A',[ph('3,05 t,',n2('trois'),n2('tonnes')),ph(`arrondi au dixième${NBSP}?`,n2('Arrondi'),n2('au'),n2('dixième'))],['3,1','3','3,5'],[ph('5 aux centièmes :',p2('cinq'),p2('cinq'),p2('cinq')),ph('je monte, 3,1',p2('je'),p2('monte'),p2('trois',3))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'4,68&nbsp;m au mètre&nbsp;:<br>4 ou 5&nbsp;?');
  return { clips,FIN,titre:"L'écluse de l'éclusier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
