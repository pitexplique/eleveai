/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — PAYSAGE 22 : « Les perles de la bijoutière » (micro multiplication_mental), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-de-tete-paysage.json.
   Céline calcule de tête : 24 × 13 = 240 + 72 = 312 ; × 9 = × 10 puis − le nombre ; 25 × 16 = 4 × 100.
   Q1 : 18 × 9 ? A 171, B 180, C 162 → C. Q2 : 32 × 11 ? A 352, B 320, C 322 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe MU22P).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU22P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU22P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU22P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU22P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU22P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU22P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU22P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoMU22P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
/* Une PERLE ronde, (x, y) = le centre */
function perleMU22P(c,x,y,r,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=Math.max(1.2,r*.16); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(x-r*.3,y-r*.35,r*.26,0,7); c.fill(); }
/* Le large BRACELET à plat : rangs × n perles ; (x, y) = le centre ; p, pv = l'écart entre deux perles ; coul(j) = la couleur du rang j ; vu(j) = 0 ou 1 ; barre = l'instant u (0 → 1) où le dernier rang est barré */
function braceletMU22P(c,x,y,n,rangs,p,pv,{coul=()=>'#4dabf7',vu=()=>1,barre=0}={}){ const W=n*p, H=rangs*pv, x0=x-W/2, y0=y-H/2; c.fillStyle='#f8f0dc'; c.strokeStyle='#d4a017'; c.lineWidth=6; c.beginPath(); c.roundRect(x0-9,y0-9,W+18,H+18,12); c.fill(); c.stroke();
  for(let j=0;j<rangs;j++) if(vu(j)) for(let i=0;i<n;i++) perleMU22P(c,x0+(i+.5)*p,y0+(j+.5)*pv,Math.min(p,pv)*.44,coul(j));
  if(barre>0){ c.strokeStyle='#e03131'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x0-4,y0+(rangs-.5)*pv); c.lineTo(x0-4+(W+8)*Math.min(1,barre),y0+(rangs-.5)*pv); c.stroke(); } }
/* Un COLLIER en boucle, n perles rouges : (x, y) = le centre, r = la demi-largeur */
function collierMU22P(c,x,y,r,n=9,coul='#e03131'){ c.strokeStyle='#e9b93c'; c.lineWidth=Math.max(3,r*.07); c.beginPath(); c.ellipse(x,y,r,r*1.08,0,0,7); c.stroke(); for(let k=0;k<n;k++){ const a=Math.PI*(-.14+k*1.28/(n-1)); perleMU22P(c,x+Math.cos(a)*r,y+Math.sin(a)*r*1.08,r*.2,coul); } }
/* Un SACHET de 25 perles, (x, y) = le centre */
function sachetMU22P(c,x,y,w,lit=0){ c.fillStyle=lit?'#fff3bf':'#e7f5ff'; c.strokeStyle=lit?'#f08c00':'#74c0fc'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-w*.5,w,w*1.06,w*.14); c.fill(); c.stroke(); c.fillStyle='#be4bdb'; c.fillRect(x-w*.42,y-w*.45,w*.84,w*.13); for(let k=0;k<6;k++) perleMU22P(c,x+(k-2.5)*w*.14,y+w*.41-(k%2)*w*.05,w*.07,['#e03131','#1c7ed6','#fcc419'][k%3]); ecrire(c,'25',x,y+w*.03,w*.46,'#1864ab'); }

FILMS['multiplier-de-tete']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.94, '01-decouper':14.465, '02-fois9':11.935, '03-fois25':11.48, '04-question':18.55, '04b-reponse':11.485, '05-question':17.4, '05b-reponse':10.83, '06-appris':14.435, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,Object.fromEntries(Object.keys(DUR).map(k=>[k,/question/.test(k)?8.4:/reponse|appris/.test(k)?1.6:1.2])));
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-de-tete'];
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
  const finTitre=m0('Céline')-.08, BL='#4dabf7', RO='#ff6b9d';
  const celine=(c,x,y,s,mains)=>persoMU22P(c,x,y,s,{peau:'#8d5a35',haut:'#7048e8',bas:'#343a40',tablier:'#f1f3f5',cheveux:'#1c1410',coupe:'chignon',coiffe:'loupe',mains});

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU22P(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU22P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c); const t9=mA('neuf'), t11=mA('onze');
      li([[mA('vingt-quatre'),'24 × 13'],[mA('vingt-quatre',2),' = '],[mA('vingt-quatre',2),'24 × 10',BLEU],[mA('plus'),' + '],[mA('vingt-quatre',3),'24 × 3',ROSE]],528,170,94,{maxW:1180});
      li([[t9,'× 9 : '],[mA('dix',2),'× 10'],[mA("j'enlève"),', puis '],[mA("j'enlève"),'− le nombre',ROUGE]],528,385,84,{maxW:1180}); li([[t11,'× 11 : '],[mA('dix',3),'× 10'],[mA("l'ajoute"),', puis '],[mA("l'ajoute"),'+ le nombre',VERT]],528,585,84,{maxW:1180});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 11 rangs de 32 perles ; réponse : 352 */
      ardoise(c);
      if(T<r2){ braceletMU22P(c,XG,335,32,11,17.8,25,{coul:()=>'#51cf66',vu:j=>T>=q2+.3+j*.12}); li([[n2('onze'),'11 rangs'],[n2('trente-deux'),' de 32 perles']],XG,95,56,{coul:BLEU,maxW:580}); if(T>=n2('Combien')) li([[n2('Combien'),'32 × 11 = ?',ROSE]],XG,600,88,{lueur:1,maxW:570}); }
      else { const t=p2('Trente-deux'), tp=p2('plus'), tB=P2('B'), tC=P2('C'); braceletMU22P(c,XG,108,32,11,17.4,16,{coul:j=>j===10&&T>=tp?RO:'#51cf66'});
        li([[t,'32 × 10'],[p2('trois'),' = 320']],XG,278,76); li([[tp,'320 + 32'],[p2('trois',2),' = '],[p2('trois',2),'352',VERT]],XG,396,76,{maxW:570,lueur:T>=p2('trois',2)&&T<tB?1:0});
        et(tB,'✗ B : rien ajouté',XG,512,52,ROUGE); et(tC,['✗ C : + 2','au lieu de + 32'],XG,630,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 18 colliers de 9 perles rouges ; réponse : 162 */
      ardoise(c);
      if(T<r1){ const t=n1('dix-huit'), n9=n1('neuf'); for(let k=0;k<18;k++) if(T>=t+k*.05) collierMU22P(c,-46+(k%6)*100,205+Math.floor(k/6)*114,39); et(t,'18 colliers',XG,70,58,BLEU); et(n9,'9 perles rouges sur chacun',XG,545,44,ROUGE,{maxW:556}); if(T>=n1('Combien')) li([[n1('Combien'),'18 × 9 = ?',ROSE]],XG,650,80,{lueur:1}); }
      else { const t=p1('Dix-huit'), tm=p1('moins'), tB=P1('B'), tA=P1('A'); for(let k=0;k<18;k++) collierMU22P(c,-70+(k%9)*69,52+Math.floor(k/9)*78,27);
        li([[t,'18 × 10'],[p1('cent'),' = 180']],XG,262,80); li([[tm,'180 − 18'],[p1('cent',2),' = '],[p1('cent',2),'162',VERT]],XG,390,80,{maxW:570,lueur:T>=p1('cent',2)&&T<tB?1:0});
        et(tB,'✗ B : rien enlevé',XG,508,52,ROUGE); et(tA,['✗ A : − 9','au lieu de − 18'],XG,628,50,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : × 25, par paquets de 4 */
      ardoise(c); const t4=m3('Quatre'), tc=m3('cent'), t16=m3('Seize'), tq=m3('quatre',1), tf=m3('seize',2); const g=T>=t16?4:1;
      for(let j=0;j<g;j++){ const x=T<t16?528:50+j*318; if(T>=t4) for(let k=0;k<4;k++) if(T>=t4+(j?0:k*.12)) sachetMU22P(c,x+(k%2?68:-68),118+(k>1?138:0),120,T>=tf?1:0); if(T>=(j?m3('cent',2)+j*.12:tc)||(!j&&T>=tc)) etiqMU22P(c,T,j?m3('cent',2)+j*.12:tc,'100',x,352,62,ORANGE); }
      if(T<t16){ et(l3+.1,'× 25',80,200,96,ROSE); li([[t4,'4 × 25'],[tc,' = '],[tc,'100',VERT]],528,540,128,{lueur:T>=tc?1:0}); }
      else { li([[t4,'4 × 25 = 100']],180,490,72); li([[t16,'16'],[m3('quatre',2),' = 4 × 4']],850,490,80,{coul:BLEU}); li([[tf-.6,'25 × 16'],[m3('quatre',4),' = 4 × 100'],[m3('quatre',5),' = '],[m3('quatre',5),'400',VERT]],528,630,92,{lueur:T>=m3('quatre',5)?1:0}); }
      tab.maj(); return; }

    if(T>=l2){ /* 02 : × 9, c'est × 10 moins une fois le nombre */
      ardoise(c); const t35=m2('Trente-cinq'), tc=m2('trois'), tm=m2('moins'), tf=m2('trois',2);
      if(T<t35){ et(l2+.1,'× 9',528,130,130,ROSE); li([[m2('dix'),'× 10'],[m2("j'enlève"),', puis '],[m2("j'enlève"),'− 1 fois le nombre',ROUGE]],528,400,92,{maxW:1180}); }
      else { braceletMU22P(c,528,175,35,10,32,28,{coul:j=>j===9&&T>=tm?RO:BL,vu:j=>T>=t35-.2+j*.06,barre:T>=tm?entreE(T,tm,tm+.6):0}); et(t35,'35 × 9',75,440,74,ROSE); li([[tc-.5,'35 × 10'],[tc,' = 350']],700,440,92); li([[tm,'350 − 35'],[tf,' = '],[tf,'315',VERT]],528,610,112,{lueur:T>=tf?1:0}); }
      tab.maj(); return; }

    if(T>=l1){ /* 01 : je découpe 13 en 10 et 3 */
      ardoise(c); const tJ=m1('Je'), t10=m1('dix'), t3=m1('trois'), tE=m1('tout'); braceletMU22P(c,212,405,24,13,23.6,42,{coul:j=>T>=t10&&j<10?BL:T>=t3&&j>=10?RO:'#ffd8a8',vu:j=>T>=l1+.2+j*.09});
      li([[m1('treize'),'13 rangs'],[m1('vingt-quatre'),' de 24 perles']],212,66,50,{coul:NOIR,maxW:600}); et(tJ,'24 × 13',865,90,96,ROSE);
      li([[t10-.7,'24 × 10'],[m1('deux'),' = 240']],865,260,92,{coul:BLEU,maxW:590}); li([[t3-.7,'24 × 3'],[m1('soixante-douze'),' = 72']],865,410,92,{coul:ROSE,maxW:590}); li([[tE-.1,'240 + 72'],[m1('trois',2),' = '],[m1('trois',2),'312',VERT]],865,585,92,{maxW:590,lueur:T>=m1('trois',2)?1:0});
      tab.maj(); return; }

    /* l'accroche : l'atelier de bijoux, Céline enfile des perles */
    c.fillStyle='#fbe9d7'; c.fillRect(-120,0,1300,540); c.fillStyle='#f3d7bd'; for(let x=-120;x<1180;x+=86) c.fillRect(x,0,6,540); c.fillStyle='#b98a5c'; c.fillRect(-120,540,1300,180);
    for(const [x,cl] of [[760,'#e03131'],[925,'#1c7ed6'],[1090,'#2f9e44']]){ c.fillStyle='#3b3550'; c.strokeStyle='#1f1b2e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-64,560); c.quadraticCurveTo(x-70,400,x-26,370); c.lineTo(x-22,318); c.quadraticCurveTo(x,300,x+22,318); c.lineTo(x+26,370); c.quadraticCurveTo(x+70,400,x+64,560); c.closePath(); c.fill(); c.stroke(); for(let k=0;k<11;k++){ const a=Math.PI*(.04+k*.092); perleMU22P(c,x+Math.cos(a)*43,388+Math.sin(a)*92,k===5?15:10,cl); } }
    celine(c,330,700,1.05,[[-120,-262],[130,-262]]); c.fillStyle='#a66f3d'; c.strokeStyle='#6b4423'; c.lineWidth=5; c.beginPath(); c.roundRect(-90,560,1250,44,8); c.fill(); c.stroke(); c.fillRect(-60,604,34,116); c.fillRect(1090,604,34,116);
    { const n=Math.min(15,4+Math.floor(Math.max(0,T-m0('fabrique'))*1.6)); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(204,425); c.quadraticCurveTo(330,545,467,425); c.stroke(); for(let k=0;k<n;k++){ const u=.06+k*.062; perleMU22P(c,(1-u)*(1-u)*204+2*u*(1-u)*330+u*u*467,(1-u)*(1-u)*425+2*u*(1-u)*545+u*u*425,12,['#e03131','#fcc419','#1c7ed6','#2f9e44'][k%4]); } }
    for(const [x,cl] of [[-30,'#e03131'],[60,'#1c7ed6'],[560,'#fcc419'],[640,'#2f9e44']]){ for(let k=0;k<7;k++) perleMU22P(c,x-26+k%4*17+(k>3?8:0),548-(k>3?13:0),9,cl); }
    const tT=m0('tête')-.5; et(m0('Céline'),'Céline',60,75,62,BLEU); et(m0('bijoutière'),'bijoutière',390,75,58,VERT); et(m0('colliers'),'des colliers',820,75,54,ORANGE); et(m0('bracelets'),'des bracelets',820,180,54,ORANGE); et(tT,['tout','de tête !'],75,224,58,ROSE);
    tab.maj();
  }

  const questions=[
    question('04-question','04b-reponse','C',[ph('Combien de',n1('Combien'),n1('de',1)),ph(`perles rouges${NBSP}?`,n1('perles',2),n1('rouges',2))],['171','180','162'],[ph('18 × 10 = 180',p1('Dix-huit'),p1('fois'),p1('dix'),p1('cent')),ph('180 − 18 = 162',p1('moins'),p1('moins'),p1('dix-huit',2),p1('cent',2))]),
    question('05-question','05b-reponse','A',[ph('Combien',n2('Combien')),ph(`de perles${NBSP}?`,n2('perles',2))],['352','320','322'],[ph('32 × 10 = 320',p2('Trente-deux'),p2('fois'),p2('dix'),p2('trois')),ph('320 + 32 = 352',p2('plus'),p2('plus'),p2('trente-deux',2),p2('trois',2))])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,l2-.3,'De tête&nbsp;!<br>24 × 13&nbsp;?<br>35 × 9&nbsp;?');
  return { clips,FIN,titre:"Les perles de la bijoutière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
