/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 21 : « Les tuiles de la tuilière » (micro multiplication_table), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-tables-paysage.json.
   Maëlle range ses tuiles : 7 rangées de 8, 7 × 8 = 56 = 5 × 8 + 2 × 8 ; la table à l'envers : 9 × ? = 63.
   Q1 : 6 × 9 ? A 56, B 54, C 63 → B. Q2 : ? × 8 = 48 ? A 7, B 8, C 6 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU21P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU21P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU21P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU21P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU21P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU21P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU21P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU21P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU21P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle='#ff7a00'; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle='#e9ff70'; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Une TUILE d'argile à plat : (x, y) = le centre ; coul = 0 (argile rouge), 1 (plus claire, pour les rangées ajoutées) */
function tuileMU21P(c,x,y,w,h,coul=0,z=1){ if(z<=0) return; w*=Math.min(1.1,z); h*=Math.min(1.1,z); c.fillStyle=coul?'#ffb066':'#d4572a'; c.strokeStyle=coul?'#a85a12':'#7a2a0f'; c.lineWidth=3.5; c.beginPath(); c.moveTo(x-w/2,y-h/2); c.lineTo(x+w/2,y-h/2); c.lineTo(x+w/2,y+h*.2); c.quadraticCurveTo(x+w/2,y+h/2,x,y+h/2); c.quadraticCurveTo(x-w/2,y+h/2,x-w/2,y+h*.2); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w*.26,y-h*.3); c.lineTo(x-w*.26,y+h*.14); c.stroke(); }
/* La CLAIE de séchage : rangs × cols tuiles ; (x0, y0) = le coin haut gauche, pw × ph = une case ; vue(j) = l'échelle de la rangée j ; clair(j) = rangée d'une autre couleur */
function claieMU21P(c,x0,y0,cols,rangs,pw,ph,{vue=()=>1,clair=()=>0,vueCol=()=>1}={}){ const W=cols*pw, H=rangs*ph; c.fillStyle='#e3c08d'; c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.beginPath(); c.roundRect(x0-12,y0-10,W+24,H+20,10); c.fill(); c.stroke();
  for(let j=0;j<rangs;j++){ c.fillStyle='#c99a5b'; c.fillRect(x0-8,y0+j*ph+ph*.78,W+16,ph*.12); for(let i=0;i<cols;i++) tuileMU21P(c,x0+(i+.5)*pw,y0+(j+.48)*ph,pw*.8,ph*.8,clair(j),vue(j)*vueCol(i)); } }
/* Le FOUR à tuiles en briques : (x, yBas) = le milieu du bas */
function fourMU21P(c,x,yBas,w,h,T){ c.fillStyle='#b5532f'; c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h*.55); c.quadraticCurveTo(x-w/2,yBas-h,x,yBas-h); c.quadraticCurveTo(x+w/2,yBas-h,x+w/2,yBas-h*.55); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.save(); c.clip(); c.strokeStyle='rgba(255,220,190,.35)'; c.lineWidth=3; c.beginPath(); for(let j=0;j*26<h;j++){ c.moveTo(x-w/2,yBas-j*26); c.lineTo(x+w/2,yBas-j*26); for(let i=-1;i<w/54;i++){ const X=x-w/2+i*54+(j%2)*27; c.moveTo(X,yBas-j*26); c.lineTo(X,yBas-j*26-26); } } c.stroke(); c.restore(); c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-h*.55); c.quadraticCurveTo(x-w/2,yBas-h,x,yBas-h); c.quadraticCurveTo(x+w/2,yBas-h,x+w/2,yBas-h*.55); c.lineTo(x+w/2,yBas); c.closePath(); c.stroke();
  const g=c.createRadialGradient(x,yBas-h*.1,10,x,yBas-h*.2,w*.4), b=.5+.5*Math.sin(T*3); g.addColorStop(0,'#ffe066'); g.addColorStop(.5+.1*b,'#ff922b'); g.addColorStop(1,'#5c1f0e'); c.fillStyle=g; c.beginPath(); c.moveTo(x-w*.34,yBas); c.lineTo(x-w*.34,yBas-h*.38); c.quadraticCurveTo(x-w*.34,yBas-h*.74,x,yBas-h*.74); c.quadraticCurveTo(x+w*.34,yBas-h*.74,x+w*.34,yBas-h*.38); c.lineTo(x+w*.34,yBas); c.closePath(); c.fill(); c.strokeStyle='#5c1f0e'; c.stroke(); }
/* Une PILE de n tuiles vues par la tranche, (x, yBas) */
function pileMU21P(c,x,yBas,w,h,n=8){ for(let k=0;k<n;k++){ c.fillStyle=k%2?'#e06a3a':'#d4572a'; c.strokeStyle='#7a2a0f'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-(k+1)*h,w,h,h*.35); c.fill(); c.stroke(); } }

FILMS['tables']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.48, '01-rangees':7.22, '02-astuce':14.26, '03-envers':7.25, '04-question':16.07, '04b-reponse':11.01, '05-question':16.665, '05b-reponse':11.2, '06-appris':13.535, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['tables'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XG=205;
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const [m0,m1,m2,m3,n1,p1,n2,p2,mA]=clips.map(x=>M(x[0])), P1=(L,k)=>lettre('04b-reponse',L,k), P2=(L,k)=>lettre('05b-reponse',L,k);
  const finTitre=m0('Maëlle')-.08;
  const maelle=(c,x,y,s,mains)=>persoMU21P(c,x,y,s,{peau:'#e8b98a',haut:'#2b8a8a',bas:'#495057',tablier:'#8a5a2b',chauss:'#343a40',gants:'#f0c36a',cheveux:'#a0522d',coupe:'queue',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU21P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU21P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const t5=mA('cinq'), tE=mA("l'envers");
      li([[mA('Sept'),'7 × 8'],[mA('cinquante-six'),' = '],[mA('cinquante-six'),'56',VERT]],528,160,104);
      li([[t5-.9,'7 × 8 = '],[t5,'5 × 8',ORANGE],[mA('plus'),' + '],[mA('deux'),'2 × 8',BLEU]],528,365,92,{maxW:1180});
      et(tE,"à l'envers :",90,575,60,ROSE); li([[mA('neuf'),'9 × '],[mA('sept',2),'7',VERT],[mA('soixante-trois'),' = 63']],740,575,104,{lueur:T>=mA('soixante-trois')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 48 tuiles au four, en piles de 8 ; réponse : 6 piles */
      ardoise(c);
      if(T<r2){ fourMU21P(c,40,520,300,350,T); if(T>=n2('piles')) pileMU21P(c,365,520,160,27); et(n2('quarante-huit'),'48 tuiles',60,105,62,BLEU); et(n2('piles'),'en piles de 8',358,235,42,ORANGE,{maxW:256}); if(T>=n2('Combien')) li([[n2('Combien'),'? × 8 = 48',ROSE]],XG,630,84,{maxW:570,lueur:1}); }
      else { const t=p2('Six'), tp=p2('piles'), tA=p2('Sept'), tB=p2('huit',3); for(let k=0;k<6;k++) if(T>=t+k*.18) pileMU21P(c,-50+k*102,235,86,22);
        if(T>=tp) for(let k=0;k<6;k++) ecrire(c,String(k+1),-50+k*102,272,46,CRAIE.jaune);
        li([[t,'6',VERT],[p2('fois'),' × 8'],[p2('quarante-huit'),' = 48']],XG,385,104,{maxW:570,lueur:T>=tp&&T<tA?1:0}); li([[tA,'✗ A : 7 × 8'],[p2('cinquante-six'),' = 56']],XG,540,60,{coul:ROUGE,maxW:570}); li([[tB,'✗ B : 8 × 8'],[p2('soixante-quatre'),' = 64']],XG,650,60,{coul:ROUGE,maxW:570}); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 6 rangées de 9 tuiles ; réponse : 54 */
      ardoise(c);
      if(T<r1){ claieMU21P(c,-80,150,9,6,63,62,{vue:j=>zoom(T,q1+.2+j*.12,.3)}); li([[n1('six'),'6 rangées'],[n1('neuf'),' de 9 tuiles']],XG,70,56,{coul:BLEU,maxW:580}); if(T>=n1('Combien')) li([[n1('Combien'),'6 × 9 = ?',ROSE]],XG,630,92,{lueur:1}); }
      else { const t5=p1('Cinq'), tp=p1('plus'), tA=P1('A'), tC=P1('C'); claieMU21P(c,-65,24,9,6,60,37,{clair:j=>j===5&&T>=tp?1:0});
        li([[t5,'5 × 9'],[p1('quarante-cinq'),' = 45']],XG,322,74); li([[tp,'45 + 9'],[p1('cinquante-quatre'),' = '],[p1('cinquante-quatre'),'54',VERT]],XG,442,74,{lueur:T>=p1('cinquante-quatre')&&T<tA?1:0});
        et(tA,'✗ A : 7 × 8',XG,568,60,ROUGE); et(tC,'✗ C : 7 × 9',XG,668,60,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : la table à l'envers, 9 × ? = 63 */
      ardoise(c); const t=m3('neuf'), tr=m3('Neuf',2); claieMU21P(c,-70,36,7,9,74,72,{vue:j=>zoom(T,l3+.1+j*.06,.3),vueCol:i=>i===0?1:(T>=tr?zoom(T,tr+i*.08,.4):0)});
      et(m3("l'envers"),"à l'envers",840,110,66,ROSE); li([[t,'9 × '],[m3('combien'),'?',ROSE],[m3('soixante-trois'),' = 63']],840,320,104,{maxW:620}); li([[tr,'9 × '],[m3('sept'),'7',VERT],[m3('sept')+.3,' = 63']],840,520,104,{maxW:620,lueur:T>=m3('sept')?1:0});
      tab.maj(); return; }

    if(T>=l1){ /* 01-02 : 7 rangées de 8 ; je découpe 5 rangées et 2 rangées */
      ardoise(c); const deux=T>=l2, t5=m2('cinq'), t2=m2('deux'), tH=m2('huit',3); claieMU21P(c,-80,38,8,7,78,92,{vue:j=>deux?1:zoom(T,l1+.05+j*.14,.35),clair:j=>deux&&T>=t2&&j>=5?1:0});
      if(!deux){ et(m1('rangées'),['7 rangées','de 8 tuiles'],870,190,70,BLEU); li([[m1('Sept',2),'7 × 8'],[m1('cinquante-six'),' = '],[m1('cinquante-six'),'56',VERT]],865,470,104,{maxW:540,lueur:T>=m1('cinquante-six')?1:0}); }
      else { et(l2+.1,'7 × 8',865,66,70,BLEU); li([[t5,'5 × 8'],[m2('quarante'),' = 40']],865,202,78,{coul:ORANGE}); li([[t2,'2 × 8'],[m2('seize'),' = 16']],865,342,78,{coul:'#a85a12'}); li([[m2('Quarante',2),'40 + 16'],[m2('cinquante-six'),' = '],[m2('cinquante-six'),'56',VERT]],865,482,78,{maxW:540,lueur:T>=m2('cinquante-six')&&T<tH?1:0}); li([[tH,'8 × 7'],[m2('pareil'),' = '],[m2('sept',2),'7 × 8']],865,630,78,{coul:ROSE,maxW:540}); }
      tab.maj(); return; }

    /* l'accroche : la tuilerie, Maëlle, le four et la claie */
    c.fillStyle='#f3dfc1'; c.fillRect(-120,0,1300,560); c.fillStyle='#d9bd94'; for(let x=-120;x<1180;x+=110) c.fillRect(x,0,10,560); c.fillStyle='#8a5a2b'; c.fillRect(-120,0,1300,26); c.fillStyle='#b98a5c'; c.fillRect(-120,560,1300,160);
    fourMU21P(c,80,640,330,400,T); const tM=m0('moule'), tF=m0('fait')-.3, tC=m0('claie')-.2;
    claieMU21P(c,675,330,6,4,76,80,{}); c.fillStyle='#7a4a1d'; c.fillRect(690,660,18,50); c.fillRect(1094,660,18,50);
    maelle(c,450,706,1.06,[[-84,-250],[120,-268]]); tuileMU21P(c,588,418,70,66);
    et(m0('Maëlle'),'Maëlle',90,80,62,BLEU); et(m0('tuilière'),'tuilière',420,80,58,VERT); if(T<tF) et(tM,"des tuiles en argile",885,200,50,ORANGE); else if(T<tC) et(tF,'sécher et cuire au four',845,200,46,ORANGE); else et(tC,'des tuiles en lignes',885,200,50,ORANGE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','B',[ph('Combien',n1('Combien')),ph(`de tuiles${NBSP}?`,n1('de',2),n1('tuiles',2))],['56','54','63'],[ph('5 × 9 = 45',p1('Cinq'),p1('fois'),p1('neuf'),p1('quarante-cinq')),ph('45 + 9 = 54',p1('plus'),p1('plus'),p1('neuf',2),p1('cinquante-quatre'))]),
    question('05-question','05b-reponse','C',[ph('Combien de fois 8',n2('Combien'),n2('de',2),n2('fois'),n2('huit',2)),ph(`font 48${NBSP}?`,n2('font'),n2('quarante-huit',2))],['7','8','6'],[ph('6 × 8 = 48',p2('Six'),p2('fois'),p2('huit'),p2('quarante-huit')),ph('6 piles',p2('six',2),p2('piles'))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'7 × 8&nbsp;?<br>L’astuce si<br>tu oublies');
  return { clips,FIN,titre:"Les tuiles de la tuilière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
