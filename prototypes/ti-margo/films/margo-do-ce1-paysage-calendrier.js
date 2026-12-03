/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 07 : « Les ruches de l'apicultrice » (micro ce1_duree_calendrier), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-calendrier-paysage.json.
   Léna, l'apicultrice (combinaison blanche, chapeau à voile), note ses visites sur le calendrier de sa cabane.
   1 semaine = 7 jours (les sept cases paraissent au mot) ; mai = 31 jours ; 1 année = 12 mois (les douze pages).
   Questions : mardi 9 mai + une semaine → B mardi 16 (9 + 7 = 16, les sept cases s'éclairent) ;
   vendredi → après-demain → C dimanche. Questions à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

/* Le champ : le ciel, des collines, l'herbe et des fleurs */
function champDo7PE(c,T,{fleurs=true}={}){ const g=c.createLinearGradient(0,-40,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff');
  c.fillStyle=g; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#b2f2bb'; c.beginPath(); c.ellipse(200,470,700,170,0,Math.PI,2*Math.PI); c.fill(); c.beginPath(); c.ellipse(1000,480,600,150,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#8ce99a'; c.fillRect(-170,450,1396,310);
  if(fleurs) for(let k=0;k<46;k++){ const x=-150+(k*131)%1370, y=480+(k*67)%260, co=['#ffd43b','#f783ac','#ffffff','#b197fc'][k%4];
    c.strokeStyle='#2f9e44'; c.lineWidth=3; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+18); c.stroke();
    c.fillStyle=co; for(let p=0;p<5;p++){ const a=p*1.2566+k; c.beginPath(); c.arc(x+Math.cos(a)*7,y+Math.sin(a)*7,6,0,7); c.fill(); }
    c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); } }
/* Une ruche en bois : deux caisses jaunes, un toit plat, l'entrée ; (x, yBas) = le milieu du bas */
function rucheDo7PE(c,x,yBas,w){ const h=w*1.05;
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x+8,yBas,w*.6,14,0,0,7); c.fill();
  c.fillStyle='#868e96'; c.fillRect(x-w*.45,yBas-w*.16,w*.12,w*.16); c.fillRect(x+w*.33,yBas-w*.16,w*.12,w*.16);
  for(const [k,co] of [[0,'#fcc419'],[1,'#ffd43b']]){ const y=yBas-w*.16-(k+1)*h*.38;
    c.fillStyle=co; c.strokeStyle='#a67c2e'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y,w,h*.38,6); c.fill(); c.stroke();
    c.fillStyle='rgba(166,124,46,.5)'; c.fillRect(x-w*.16,y+h*.12,w*.32,8); }
  c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w*.58,yBas-w*.16-h*.76-w*.14,w*1.16,w*.14,6); c.fill(); c.stroke();
  c.fillStyle='#5c3d1e'; c.beginPath(); c.roundRect(x-w*.2,yBas-w*.16-w*.1,w*.4,w*.07,4); c.fill(); }
/* Une abeille qui vole : corps jaune rayé, deux ailes qui battent */
function abeilleDo7PE(c,x,y,s,T,k=0){ c.save(); c.translate(x,y); c.scale(s,s);
  const b=Math.sin(T*40+k)*.5+.5; c.fillStyle='rgba(255,255,255,.85)'; c.strokeStyle='#adb5bd'; c.lineWidth=1.5;
  c.beginPath(); c.ellipse(-4,-10-4*b,8,12,-.5,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(6,-10-4*b,8,12,.5,0,7); c.fill(); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(0,0,15,10,0,0,7); c.fill();
  c.fillStyle='#212529'; c.fillRect(-4,-9,4,18); c.fillRect(5,-8,4,16); c.beginPath(); c.arc(-15,0,6,0,7); c.fill(); c.restore(); }
function abeillesDo7PE(c,T,zone=[300,1100,80,420],n=9){ const [x0,x1,y0,y1]=zone;
  for(let k=0;k<n;k++){ const u=(T*.06+k*.137)%1, x=x0+(x1-x0)*(.5+.45*Math.sin(u*2*Math.PI*1+k*2.1)), y=y0+(y1-y0)*(.5+.4*Math.sin(u*2*Math.PI*2+k));
    abeilleDo7PE(c,x,y,1.1,T,k); } }
/* Léna, l'apicultrice : combinaison blanche, gants jaunes, chapeau rond avec un voile ; elle tient un cadre de miel ; (x, yBas) = les pieds */
function apicultriceDo7PE(c,x,yBas,s=1,{T=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const PEAU='#e0a370';
  c.fillStyle='#f1f3f5'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-30,-140,26,130,8); c.roundRect(4,-140,26,130,8); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-38,-24,36,24,6); c.roundRect(2,-24,36,24,6); c.fill();
  const hd=[96,-200+6*Math.sin(T*2)];
  c.strokeStyle='#f1f3f5'; c.lineWidth=19; c.lineCap='round'; c.lineJoin='round';
  c.beginPath(); c.moveTo(-38,-232); c.lineTo(-74,-180); c.lineTo(-46,-140); c.stroke();
  c.beginPath(); c.moveTo(38,-232); c.lineTo(hd[0],hd[1]); c.stroke(); c.lineCap='butt';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.roundRect(-46,-256,92,140,18); c.fill(); c.stroke();
  c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-250); c.lineTo(0,-120); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(-46,-140,13,0,7); c.arc(hd[0],hd[1],13,0,7); c.fill();
  /* le cadre de miel dans la main */
  c.save(); c.translate(hd[0]+30,hd[1]-10); c.fillStyle='#c08552'; c.fillRect(-36,-46,72,92); c.fillStyle='#f59f00'; c.fillRect(-28,-38,56,76);
  c.strokeStyle='rgba(255,236,153,.8)'; c.lineWidth=2; for(let i=0;i<4;i++) for(let j=0;j<5;j++){ c.beginPath(); c.arc(-21+i*14+(j%2)*7,-30+j*15,6,0,7); c.stroke(); } c.restore();
  /* la tête, le chapeau et son voile */
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-290,34,0,7); c.fill();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-292,4,5,0,0,7); c.fill(); }
  c.strokeStyle='#7f3b1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-280,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.fillStyle='rgba(73,80,87,.28)'; c.strokeStyle='rgba(73,80,87,.55)'; c.lineWidth=2; c.beginPath(); c.moveTo(-52,-322); c.lineTo(-46,-250); c.quadraticCurveTo(0,-238,46,-250); c.lineTo(52,-322); c.closePath(); c.fill(); c.stroke();
  for(let i=-4;i<=4;i++){ c.beginPath(); c.moveTo(i*11,-322); c.lineTo(i*10,-246); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-322,70,14,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-334,36,26,0,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.restore(); }
/* La cabane en planches, avec le calendrier accroché (page de mai) */
function cabaneDo7PE(c,x,y,w,h,{zc=1}={}){ c.fillStyle='#a0703c'; c.fillRect(x,y,w,h);
  c.strokeStyle='#7a4f24'; c.lineWidth=3; for(let k=1;k<w/46;k++){ c.beginPath(); c.moveTo(x+k*46,y); c.lineTo(x+k*46,y+h); c.stroke(); }
  c.fillStyle='#862e9c'; c.beginPath(); c.moveTo(x-30,y+6); c.lineTo(x+w/2,y-110); c.lineTo(x+w+30,y+6); c.closePath(); c.fill();
  if(zc>0) calendrierDO(c,x+w/2-100,y+50,200,{titre:'mai',n:31,z:zc}); }
/* Une page de mois (petite) : en-tête rouge avec le nom, une grille grise ; (x, y) = le centre ; a = rotation */
function pageMoisDo7PE(c,x,y,w,h,nom,{a=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.rotate(a); c.scale(k,k);
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(-w/2+6,-h/2+8,w,h,10); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h*.27,[10,10,0,0]); c.fill();
  c.fillStyle='#fff'; c.font=`800 ${Math.round(Math.min(h*.17,w*.18))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,0,-h/2+h*.14);
  c.strokeStyle='#dee2e6'; c.lineWidth=2; for(let i=1;i<7;i++){ c.beginPath(); c.moveTo(-w/2+i*w/7,-h/2+h*.33); c.lineTo(-w/2+i*w/7,h/2-8); c.stroke(); }
  for(let j=0;j<5;j++){ c.beginPath(); c.moveTo(-w/2+6,-h/2+h*.33+j*h*.14); c.lineTo(w/2-6,-h/2+h*.33+j*h*.14); c.stroke(); }
  c.restore(); }
/* Une feuille d'éphéméride : un jour en grand ; (x, y) = le centre */
function feuilleJourDo7PE(c,x,y,w,h,nom,{z=1,lueur=0,coul='#1c7ed6'}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-18,-h/2-18,w+36,h+36,24); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(-w/2+8,-h/2+10,w,h,14); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,14); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2,-h/2,w,h*.22,[14,14,0,0]); c.fill();
  for(let i=0;i<4;i++){ c.fillStyle='#495057'; c.beginPath(); c.roundRect(-w/2+w*(.2+.2*i)-5,-h/2-12,10,24,5); c.fill(); }
  c.font=`800 ${Math.round(Math.min(h*.3,w*.17))}px "Segoe UI"`; c.fillStyle='#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,0,h*.1);
  c.restore(); }
/* La semaine EN COLONNE (noms en grand) : 7 lignes, centres y0 + i*pas ; case de x1 à x2 ; vis(i) → zoom ; lueurs {i} */
function semaineColDo7PE(c,x1,x2,y0,pas,{vis=()=>1,lueurs={}}={}){
  const N=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'], h=pas*.84;
  N.forEach((nm,i)=>{ const v=vis(i); if(v<=0) return; const y=y0+i*pas, cx=(x1+x2)/2, l=Math.min(1,lueurs[i]||0), we=i>=5;
    c.save(); c.translate(cx,y); const s=Math.min(1.08,v); c.scale(s,s);
    c.fillStyle=l>0?`rgba(255,212,59,${.35+.6*l})`:(we?'#e7f5ff':'#fff'); c.strokeStyle='#868e96'; c.lineWidth=4;
    c.beginPath(); c.roundRect(x1-cx,-h/2,x2-x1,h,14); c.fill(); c.stroke();
    ecrire(c,nm,0,2,Math.round(h*.64),'#212529'); c.restore(); }); }
/* La page de mai en GRANDES cases : en-tête rouge (titre), les jours (lun … dim), puis les rangées de hauteur rh ;
   lueurs {jour}, entoure {jour: 0→1} ; debut = colonne du 1er (0 = lundi) */
function grilleDo7PE(c,x,y,w,rh,{titre='',debut=0,n=31,lueurs={},entoure={}}={}){
  const cw=w/7, hT=62, hN=42, rangs=Math.ceil((debut+n)/7), H=hT+hN+rangs*rh;
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x+8,y+10,w,H,14); c.fill();
  c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,H,14); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x,y,w,hT,[14,14,0,0]); c.fill();
  for(let i=0;i<4;i++){ c.fillStyle='#495057'; c.beginPath(); c.roundRect(x+w*(.2+.2*i)-6,y-16,12,30,6); c.fill(); }
  if(titre) ecrire(c,titre,x+w/2,y+hT*.55,44,'#fff');
  ['lun','mar','mer','jeu','ven','sam','dim'].forEach((nm,i)=>ecrire(c,nm,x+i*cw+cw/2,y+hT+hN*.52,26,'#495057'));
  c.strokeStyle='#e9ecef'; c.lineWidth=2; for(let r=0;r<=rangs;r++){ c.beginPath(); c.moveTo(x+6,y+hT+hN+r*rh); c.lineTo(x+w-6,y+hT+hN+r*rh); c.stroke(); }
  for(let j=1;j<=n;j++){ const p=debut+j-1, px=x+(p%7)*cw+cw/2, py=y+hT+hN+Math.floor(p/7)*rh+rh/2, l=Math.min(1,lueurs[j]||0);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.85*l})`; c.beginPath(); c.roundRect(px-cw*.46,py-rh*.44,cw*.92,rh*.88,10); c.fill(); }
    ecrire(c,String(j),px,py+2,Math.round(Math.min(cw*.56,rh*.46)),l>.5?'#c92a2a':'#212529');
    const e=Math.min(1,entoure[j]||0); if(e>0){ c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.ellipse(px,py,cw*.47,rh*.45,0,-Math.PI/2,-Math.PI/2+2*Math.PI*e); c.stroke(); } } }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo7PE(c,parts,x,y,taille,T,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }
/* Une flèche simple de (x1, y1) à (x2, y2), tracée jusqu'à u */
function flecheDo7PE(c,x1,y1,x2,y2,u=1,coul='#e67700'){ if(u<=0) return; const x=x1+(x2-x1)*Math.min(1,u), y=y1+(y2-y1)*Math.min(1,u), a=Math.atan2(y2-y1,x2-x1);
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(x+Math.cos(a)*16,y+Math.sin(a)*16); c.lineTo(x+Math.cos(a+2.4)*22,y+Math.sin(a+2.4)*22); c.lineTo(x+Math.cos(a-2.4)*22,y+Math.sin(a-2.4)*22); c.closePath(); c.fill(); }

FILMS['calendrier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.56,'01-semaine':8.24,'02-mois':6.105,'03-annee':4.085,'04-question':18.62,'04b-reponse':8.745,
    '05-question':14.775,'05b-reponse':6.7,'06-appris':8.475,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-semaine':1.2,'02-mois':1.2,'03-annee':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,se,mo,an,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const JOURS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
  const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  const m0=(w,n=1)=>mot('00-accroche',w,n), tLena0=m0('Léna'), tAbeilles0=m0('abeilles'), tCal0=m0('calendrier');
  const m1=(w,n=1)=>mot('01-semaine',w,n), tSem1=m1('semaine'), tSept1=m1('sept'), tJours1=JOURS.map(j=>m1(j));
  const m2=(w,n=1)=>mot('02-mois',w,n), tPage2=m2('page'), tMai2=m2('mai'), tTrente2=m2('trente');
  const m3=(w,n=1)=>mot('03-annee',w,n), tAnnee3=m3('année'), tDouze3=m3('douze'), tJanv3=m3('janvier'), tDec3=m3('décembre');
  const mq1=(w,n=1)=>mot('04-question',w,n), tMardiQ1=mq1('mardi'), tNeufQ1=mq1('neuf'), tMaiQ1=mq1('mai'), tSemQ1=mq1('semaine'), tQuelQ1=mq1('Quel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tSept1r=mr1('sept'), tNeuf1r=mr1('neuf'), tPlus1r=mr1('plus'), tSeptB1r=mr1('sept',2), tSeize1r=mr1('seize'), tMardi1r=mr1('mardi');
  const mq2=(w,n=1)=>mot('05-question',w,n), tAujQ2=mq2('Aujourd\'hui'), tVenQ2=mq2('vendredi'), tApdQ2=mq2('après-demain');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tDemain2r=mr2('Demain'), tSam2r=mr2('samedi'), tApd2r=mr2('Après-demain'), tDim2r=mr2('dimanche');
  const mA=(w,n=1)=>mot('06-appris',w,n), tSeptA=mA('sept'), tSemA=mA('semaine'), tAnneeA=mA('année'), tDouzeA=mA('douze'), tCalA=mA('calendrier');
  const finTitre=tLena0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      ligneDo7PE(c,[['1 semaine',tSemA],[` = 7${NBSP}jours`,tSeptA,CRAIE.jaune]],528,250,84,T);
      ligneDo7PE(c,[['1 année',tAnneeA],[` = 12${NBSP}mois`,tDouzeA,CRAIE.jaune]],528,390,84,T);
      if(T>=tCalA) calendrierDO(c,408,470,240,{titre:'mai',n:31,z:zoom(T,tCalA,.45)});
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : aujourd'hui vendredi ; après-demain ? */
      champDo7PE(c,T,{fleurs:false}); const enR=T>=r2;
      if(!enR){
        if(T>=tAujQ2) etiquetteME(c,'aujourd\'hui',210,90,60,{z:zoom(T,tAujQ2,.45),coul:BLEU});
        if(T>=tVenQ2) feuilleJourDo7PE(c,210,345,470,320,'vendredi',{z:zoom(T,tVenQ2,.45),coul:BLEU});
        if(T>=tApdQ2) etiquetteME(c,`après-demain${NBSP}?`,210,622,60,{z:zoom(T,tApdQ2,.45),coul:ORANGE}); }
      else { /* trois rangées : l'étiquette au-dessus, la feuille du jour dessous ; une flèche à droite d'une feuille à l'autre */
        const L=[['vendredi','aujourd\'hui',r2,r2,BLEU],['samedi','demain',tDemain2r,tSam2r,'#2b8a3e'],['dimanche','après-demain',tApd2r,tDim2r,ROSE]];
        L.forEach(([j,lab,t,tj,co],i)=>{ const y0=40+i*215;
          if(T>=t) etiquetteME(c,lab,190,y0,46,{z:zoom(T,t,.45),coul:co});
          if(T>=Math.min(t,tj)) feuilleJourDo7PE(c,190,y0+104,400,140,j,{z:zoom(T,Math.min(t,tj),.45),coul:co,lueur:i===2&&T>=tDim2r?1:0});
          if(i>0&&T>=t) flecheDo7PE(c,440,y0-215+104,440,y0+104,entreE(T,t-.1,t+.4)); }); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : mardi 9 mai, une semaine plus tard */
      champDo7PE(c,T,{fleurs:false}); const enR=T>=r1;
      const lu={}, ent={};
      if(T>=tNeufQ1) ent[9]=entreE(T,tNeufQ1,tNeufQ1+.7);
      if(enR){ for(let k=1;k<=7;k++){ const t=tSept1r+(k-1)*(tSeize1r-tSept1r)/7; if(T>=t) lu[9+k]=k===7?1:.7; }
        if(T>=tMardi1r) ent[16]=entreE(T,tMardi1r,tMardi1r+.7); }
      grilleDo7PE(c,-92,98,600,80,{titre:T>=tMaiQ1?'mai':'',n:31,lueurs:lu,entoure:ent});
      if(!enR){
        ligneDo7PE(c,[['mardi',tMardiQ1,BLEU],[` 9`,tNeufQ1,BLEU],[' mai',tMaiQ1,BLEU]],208,44,58,T,FONCE);
        if(T>=tSemQ1) etiquetteME(c,'+ 1 semaine',150,652,48,{z:zoom(T,tSemQ1,.45),coul:ORANGE});
        if(T>=tQuelQ1) rondNombreE(c,'?',372,652,44,{z:zoom(T,tQuelQ1,.5),coul:ORANGE}); }
      else {
        ligneDo7PE(c,[['9',tNeuf1r,BLEU],[' + ',tPlus1r],['7',tSeptB1r,ORANGE],[' = ',tSeize1r],['16',tSeize1r,ROSE]],208,44,64,T,FONCE);
        if(T>=tMardi1r) etiquetteME(c,'mardi 16',208,652,52,{z:zoom(T,tMardi1r,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=an){ /* une année = 12 mois : les douze pages en éventail */
      champDo7PE(c,T);
      ligneDo7PE(c,[['1 année',tAnnee3],[` = 12${NBSP}mois`,tDouze3,ROSE]],528,58,72,T,FONCE);
      MOIS.forEach((m,i)=>{ const t=tAnnee3+i*(tDec3+.2-tAnnee3)/11; if(T<t) return;
        const ligne=Math.floor(i/6), j=i%6, x=98+j*172, y=250+ligne*255+Math.abs(j-2.5)*12, a=(j-2.5)*.05;
        pageMoisDo7PE(c,x,y,160,205,m,{a,z:zoom(T,t,.45)}); });
      tab.maj(); return; }

    if(T>=mo){ /* un mois = une page : mai, 31 jours */
      champDo7PE(c,T);
      const ent={}; if(T>=tTrente2) ent[31]=entreE(T,tTrente2,tTrente2+.7);
      if(T>=tPage2-.2) calendrierDO(c,14,70,700,{titre:T>=tMai2?'mai':'',n:31,entoure:ent,z:zoom(T,tPage2-.2,.4)});
      if(T>=tTrente2) etiquetteME(c,`31${NBSP}jours`,885,380,66,{z:zoom(T,tTrente2,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=se){ /* une semaine = 7 jours : les sept cases paraissent au mot */
      champDo7PE(c,T);
      ligneDo7PE(c,[['1 semaine',tSem1],[` = 7${NBSP}jours`,tSept1,ROSE]],528,58,72,T,FONCE);
      const lu={}; tJours1.forEach((t,i)=>{ if(T>=t) lu[i]=Math.max(.25,1-(T-t)/1.2); });
      semaineColDo7PE(c,300,756,140,88,{vis:i=>zoom(T,tJours1[i],.45),lueurs:lu});
      tab.maj(); return; }

    /* le champ de Léna : les ruches, les abeilles, la cabane et son calendrier */
    champDo7PE(c,T);
    cabaneDo7PE(c,770,250,270,470,{zc:T>=tCal0?zoom(T,tCal0,.45):0});
    rucheDo7PE(c,420,660,140); rucheDo7PE(c,610,690,140); rucheDo7PE(c,515,535,115);
    if(T>=tAbeilles0-.3) abeillesDo7PE(c,T,[320,760,180,520],10);
    apicultriceDo7PE(c,150,710,1.75,{T});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Léna visite les ruches'),qa('le mardi neuf mai.'),qa('Elle revient'),qa('une semaine plus tard.'),qa('Quel jour ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa('et choisis !')];
  qb('Question !'); const phrase2=[qb('Aujourd\'hui,'),qb('c\'est vendredi.'),qb('Quel jour serons-nous'),qb('après-demain ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb('et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[`mercredi${NBSP}10`,tqa('A'),tqa('dix')],[`mardi${NBSP}16`,tqa('B'),tqa('seize')],[`mardi${NBSP}14`,tqa('C'),tqa('quatorze')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra('Une semaine,'),ra('c\'est sept jours :'),ra('neuf plus sept, seize.'),ra('Et c\'est encore'),ra('un mardi !')],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['samedi',tqb('A'),tqb('samedi')],['lundi',tqb('B'),tqb('lundi')],['dimanche',tqb('C'),tqb('dimanche')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb('Demain,'),rb('c\'est samedi.'),rb('Après-demain,'),rb('c\'est dimanche.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-semaine')-.3,'1&nbsp;semaine<br>=<br>7&nbsp;jours');
  return { clips,FIN,titre:'Les ruches de l\'apicultrice',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,se,mo,an,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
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
