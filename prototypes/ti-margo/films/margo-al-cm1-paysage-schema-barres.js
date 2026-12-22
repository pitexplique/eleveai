/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 54 : « Le refuge des chiens et des chats » (micro algebre_schema_barres), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-schema-barres-paysage.json.
   Élodie, soigneuse au refuge. Le tout : 27 + 18 = 45 ; une partie : 62 − 35 = 27 ; comparer : 24 − 19 = 5.
   Q1 : 80 kg, 46 pour les chiens ; A 44, B 126, C 34 → C. Q2 : 38 chats, 15 chiens de plus ; A 53, B 15, C 23 → A.
   Schémas à l'échelle : le tout en haut, les parties en bas. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al54P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl54P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisAl54P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une BARRE en parties, à l'échelle : x0 le bord gauche, y le haut, h ; u = pixels par unité ; parts = [[valeur, texte, couleur, t, pointillés]] ; renvoie les bords x */
function barreAl54P(c,T,x0,y,h,u,parts,taille=50){ let x=x0; const X=[x0]; for(const [v,txt,coul,t,tir] of parts){ const w=v*u; if(T>=t){ const k=Math.min(1,(T-t)/.35); c.save(); if(tir){ c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([16,10]); c.beginPath(); c.roundRect(x+3,y+3,w*k-6,h-6,8); c.stroke(); } else { c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w*k,h,8); c.fill(); c.stroke(); } c.restore(); if(k>=1&&txt) ecrire(c,txt,x+w/2,y+h/2+2,taille,tir?coul:'#212529'); } x+=w; X.push(x); } return X; }
/* Une ACCOLADE de x0 à x1 ; y = le bord du côté de la barre ; dir = -1 (au-dessus) ou 1 (en dessous) */
function accolAl54P(c,T,x0,x1,y,t,dir=-1,coul='#ffd43b'){ if(T<t) return; const m=(x0+x1)/2, d=dir*18; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x0,y); c.quadraticCurveTo(x0,y+d,x0+18,y+d); c.lineTo(m-16,y+d); c.quadraticCurveTo(m,y+d,m,y+2*d); c.quadraticCurveTo(m,y+d,m+16,y+d); c.lineTo(x1-18,y+d); c.quadraticCurveTo(x1,y+d,x1,y); c.stroke(); c.restore(); }
/* Un CHIEN assis, de face : (x, yBas), s (hauteur 200 × s) ; coul = le pelage */
function chienAssisAl54P(c,x,yBas,s,coul='#c08a4a',z=1){ if(z<=0) return; const k=Math.min(1.08,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; const F='#7a5230';
  c.strokeStyle=coul; c.lineWidth=14; c.beginPath(); c.moveTo(40,-20); c.quadraticCurveTo(80,-30,78,-70); c.stroke();
  c.fillStyle=coul; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.ellipse(0,-58,46,58,0,0,7); c.fill(); c.stroke(); c.fillStyle='#f3d9b1'; c.beginPath(); c.ellipse(0,-50,24,40,0,0,7); c.fill();
  for(const a of [-22,22]){ c.fillStyle=coul; c.beginPath(); c.ellipse(a,-8,16,10,0,0,7); c.fill(); c.stroke(); }
  c.fillStyle=coul; c.beginPath(); c.arc(0,-138,40,0,7); c.fill(); c.stroke(); c.fillStyle=F; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*40,-130,13,30,sg*.25,0,7); c.fill(); }
  c.fillStyle='#f3d9b1'; c.beginPath(); c.ellipse(0,-120,22,16,0,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(0,-128,7,0,7); c.fill(); for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*15,-150,5.5,0,7); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,-121); c.lineTo(0,-114); c.moveTo(-8,-110); c.quadraticCurveTo(0,-104,8,-110); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.moveTo(-30,-100); c.quadraticCurveTo(0,-90,30,-100); c.stroke(); c.restore(); }
/* Un CHAT assis, de face : (x, yBas), s (hauteur 170 × s) */
function chatAl54P(c,x,yBas,s,coul='#ff922b',z=1){ if(z<=0) return; const k=Math.min(1.08,z)*s; c.save(); c.translate(x,yBas); c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; const F='#b35c00';
  c.strokeStyle=coul; c.lineWidth=11; c.beginPath(); c.moveTo(30,-12); c.quadraticCurveTo(76,-10,64,-60); c.stroke();
  c.fillStyle=coul; c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.ellipse(0,-48,36,48,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.ellipse(0,-40,18,32,0,0,7); c.fill();
  c.fillStyle=coul; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*10,-138); c.lineTo(sg*30,-166); c.lineTo(sg*34,-124); c.closePath(); c.fill(); c.stroke(); }
  c.beginPath(); c.arc(0,-116,34,0,7); c.fill(); c.stroke(); c.fillStyle='#8ce99a'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*13,-122,6,8,0,0,7); c.fill(); } c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.ellipse(sg*13,-122,2,6,0,0,7); c.fill(); }
  c.fillStyle='#f783ac'; c.beginPath(); c.moveTo(-5,-108); c.lineTo(5,-108); c.lineTo(0,-102); c.closePath(); c.fill(); c.strokeStyle='#495057'; c.lineWidth=1.6; for(const sg of [-1,1]) for(const d of [-4,4]){ c.beginPath(); c.moveTo(sg*10,-104); c.lineTo(sg*40,-104+d*1.5); c.stroke(); } c.restore(); }
/* Élodie, soigneuse au refuge : tenue verte et tablier */
function elodieAl54P(c,x,yBas,s,o={}){ persoAl54P(c,x,yBas,s,{haut:'#2f9e44',bas:'#495057',tablier:'#b2f2bb',peau:'#e0ac69',cheveux:'#5c3a1e',coupe:'chignon',bottes:'#343a40',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#e03131'; c.beginPath(); c.arc(-18,-320,14,0,7); c.fill(); c.fillStyle='#fff'; c.fillRect(-21,-330,6,20); c.fillRect(-28,-323,20,6); c.restore(); }
/* Un SAC de croquettes : (x, yBas), w */
function sacAl54P(c,x,yBas,w){ const h=w*1.25; c.save(); c.fillStyle='#e8590c'; c.strokeStyle='#862e00'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2+6,yBas-h); c.lineTo(x+w/2-6,yBas-h); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd8a8'; c.beginPath(); c.ellipse(x,yBas-h*.5,w*.3,h*.2,0,0,7); c.fill(); c.fillStyle='#8a5a2b'; for(const [a,b] of [[-.1,-.52],[.08,-.46],[0,-.56],[.12,-.56],[-.08,-.44]]){ c.beginPath(); c.arc(x+a*w,yBas+b*h,w*.035,0,7); c.fill(); } c.restore(); }
/* Le REFUGE : la maison, l'enclos, l'herbe */
function refugeAl54P(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; for(const [a,b] of [[600,250],[1060,200]]){ c.beginPath(); c.ellipse(a,b,70,22,0,0,7); c.ellipse(a+46,b-14,44,22,0,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-140,520,1340,280); c.fillStyle='#ffe8cc'; c.fillRect(560,300,460,240); c.strokeStyle='#d9480f'; c.lineWidth=4; c.strokeRect(560,300,460,240); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(530,306); c.lineTo(790,170); c.lineTo(1050,306); c.closePath(); c.fill();
  c.fillStyle='#a0682d'; c.fillRect(740,410,100,130); c.fillStyle='#74c0fc'; for(const a of [600,900]){ c.fillRect(a,360,80,70); } c.strokeStyle='#fff'; c.lineWidth=4; for(const a of [600,900]){ c.strokeRect(a,360,80,70); c.beginPath(); c.moveTo(a+40,360); c.lineTo(a+40,430); c.stroke(); }
  c.fillStyle='#fff'; c.strokeStyle='#d9480f'; c.lineWidth=3; c.beginPath(); c.arc(790,250,28,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(781,246,9,Math.PI,0); c.arc(799,246,9,Math.PI,0); c.lineTo(790,266); c.closePath(); c.fill();
  c.strokeStyle='#a0682d'; c.lineWidth=7; c.beginPath(); c.moveTo(-140,600); c.lineTo(500,600); c.moveTo(-140,640); c.lineTo(500,640); c.stroke(); for(let a=-120;a<=500;a+=70){ c.beginPath(); c.moveTo(a,580); c.lineTo(a,660); c.stroke(); } }

FILMS['schema-barres']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.37, '01-le-tout':14.35, '02-une-partie':12.925, '03-comparer':15.28, '04-question':20.07, '04b-reponse':15.085, '05-question':18.955, '05b-reponse':12.35, '06-appris':12.225, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['schema-barres'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Élodie')-.08, tRe=m0('refuge'), tCh=m0('chiens'), tSo=m0('soigne'), tNo=m0('nouvelle');
  const a27=m1('Vingt-sept'), a18=m1('dix-huit'), aBa=m1('barre'), aPa=m1('parties'), aPo=m1('point'), aTo=m1('tout'), a27b=m1('Vingt-sept',2), aP=m1('plus'), a18b=m1('dix-huit',2), a45=m1('quarante-cinq');
  const b62=m2('soixante-deux'), b35=m2('trente-cinq'), bTo=m2('tout'), bPa=m2('partie'), b62b=m2('Soixante-deux',2), bM=m2('moins'), b35b=m2('trente-cinq',2), b27=m2('vingt-sept');
  const dCo=m3('comparer'), dBa=m3('barres'), dOs=m3('Oscar'), d24=m3('vingt-quatre'), dPl=m3('Plume'), d19=m3('dix-neuf'), dMo=m3('moins'), d24b=m3('Vingt-quatre',2), dM2=m3('moins',2), d19b=m3('dix-neuf',2), d5=m3('cinq');
  const q80=mq1('quatre-vingts'), q46=mq1('quarante-six'), qChi=mq1('chiens'), qCha=mq1('chats'), qCo=mq1('Combien');
  const rCo=mr1('connais'), r80=mr1('quatre-vingts'), rM=mr1('moins'), r46=mr1('quarante-six'), r34=mr1('trente-quatre'), rA=mr1('A'), rOu=mr1('oublie'), rCa=mr1('cassée'), rB=mr1('B'), rAj=mr1('ajoute'), rTo=mr1('tout',2);
  const s38=mq2('trente-huit'), s15=mq2('quinze'), sCo=mq2('Combien');
  const uBa=mr2('barre'), u38=mr2('trente-huit'), uP=mr2('plus',2), u15=mr2('quinze'), u53=mr2('cinquante-trois'), uB=mr2('B'), uDo=mr2('donne'), uDe=mr2('dépasse'), uC=mr2('C'), uFa=mr2('fait'), uMo=mr2('moins');
  const tA1=mA('tout'), tA2=mA('partie'), tA3=mA('comparer'), rep1=rCo-.4, rep2=uBa-.4;
  const BL='#74c0fc', OR='#ffa94d', VE='#8ce99a', GR='#ced4da';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,mA('Je'),'le schéma en barres',520,62,60,ORANGE);
      apprisAl54P(c,T,1,-30,200,['je cherche le tout :','j’ajoute les parties'],tA1,{taille:60,coul:'#74c0fc'});
      apprisAl54P(c,T,2,-30,390,['je cherche une partie :','le tout moins l’autre partie'],tA2,{taille:60});
      apprisAl54P(c,T,3,-30,580,[`pour comparer${NBSP}: deux barres`],tA3,{taille:60,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 38 + 15 = 53 */
      ligneTA(c,T,205,80,[['38',u38],['+',uP,J],['15',u15],['=',u53-.05],['53',u53,OK]],100,{maxW:560});
      const X=barreAl54P(c,T,-60,170,80,9,[[38,'38 chats',OR,q2]]); const Y=barreAl54P(c,T,-60,280,80,9,[[38,'38',BL,q2],[15,'15','#4dabf7',q2]]);
      accolAl54P(c,T,Y[0],Y[2],366,q2,1); et(c,T,u53,`53${NBSP}chiens`,(Y[0]+Y[2])/2,430,54,VERT,1);
      piegeTA(c,T,'B',-54,535,[`15${NBSP}: ce qui dépasse`],uB,uDo,uDe+.3,{taille:50}); piegeTA(c,T,'C',-54,645,[`23${NBSP}: 15 de moins`],uC,uFa,uMo+.3,{taille:50}); }
    else if(T>=q2){ /* 38 chats, 15 chiens de plus */
      et(c,T,s38,`38${NBSP}chats adoptés`,205,80,54,ORANGE);
      barreAl54P(c,T,-60,170,80,9,[[38,'38 chats',OR,s38]]); const Y=barreAl54P(c,T,-60,280,80,9,[[38,'chiens',BL,s15],[15,'+ 15','#4dabf7',s15]]);
      if(T>=s15){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.setLineDash([8,8]); c.beginPath(); c.moveTo(Y[1],258); c.lineTo(Y[1],276); c.stroke(); c.restore(); }
      accolAl54P(c,T,Y[0],Y[2],366,sCo,1); et(c,T,sCo,`?${NBSP}chiens`,(Y[0]+Y[2])/2,430,54,ROSE);
      chatAl54P(c,40,705,.85); chienAssisAl54P(c,200,705,.85); elodieAl54P(c,420,705,.42); }
    else if(T>=rep1){ /* 80 − 46 = 34 */
      ligneTA(c,T,205,80,[['80',r80],['−',rM,J],['46',r46],['=',r34-.05],['34',r34,OK]],100,{maxW:560});
      barreAl54P(c,T,-60,170,80,6.6,[[80,'80 kg',VE,q1]]); barreAl54P(c,T,-60,280,80,6.6,[[46,'46 kg',BL,q1],[34,T>=r34?'34 kg':'?',OR,q1]]);
      piegeTA(c,T,'A',-54,450,['44 : la dizaine','cassée oubliée'],rA,rOu,rCa+.3,{taille:50}); piegeTA(c,T,'B',-54,605,['126 : plus grand',`que le tout${NBSP}!`],rB,rAj,rTo+.3,{taille:50}); }
    else if(T>=q1){ /* 80 kg de croquettes */
      if(T>=qCo) ligneTA(c,T,205,80,[['46',qCo],['+',qCo+.15,J],['?',qCo+.25,J],['=',qCo+.35],['80',qCo+.45]],100,{maxW:540});
      barreAl54P(c,T,-60,170,80,6.6,[[80,'80 kg',VE,q80]]); const Y=barreAl54P(c,T,-60,280,80,6.6,[[46,'46 kg',BL,q46],[34,'?',OR,qCha]]);
      et(c,T,qChi,'chiens',(Y[0]+Y[1])/2,410,50,BLEU); et(c,T,qCha,'chats',(Y[1]+Y[2])/2,410,50,ORANGE);
      if(T>=mq1('croquettes')){ sacAl54P(c,30,705,150); } elodieAl54P(c,420,705,.45); }
    else if(T>=l3){ /* comparer : deux barres */
      et(c,T,dCo,`pour comparer${NBSP}: deux barres`,520,62,56,ORANGE);
      if(T>=dOs){ chienAssisAl54P(c,40,330,.78); et(c,T,dOs,'Oscar',40,380,48,BLEU); }
      barreAl54P(c,T,170,220,100,30,[[24,'24 kg',BL,d24]]);
      if(T>=dPl){ chatAl54P(c,40,560,.74); et(c,T,dPl,'Plume',40,605,48,ORANGE); }
      barreAl54P(c,T,170,440,100,30,[[5,T>=d5?'5 kg':'?',OR,dPl],[19,`19${NBSP}kg de moins`,'#ff8787',d19,1]]);
      if(T>=dBa&&T<d24){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([12,10]); c.strokeRect(170,220,720,100); c.strokeRect(170,440,720,100); c.restore(); }
      ligneTA(c,T,560,640,[['24',d24b],['−',dM2,J],['19',d19b],['=',d5-.05],['5',d5,OK]],100); }
    else if(T>=l2){ /* une partie : 62 − 35 = 27 */
      if(T<bPa) et(c,T,bTo,'je connais le tout',520,62,56,VERT); else et(c,T,bPa,'je cherche une partie',520,62,56,ORANGE);
      const X=barreAl54P(c,T,117,180,100,13,[[62,'62 animaux',VE,b62]]); const Y=barreAl54P(c,T,117,300,100,13,[[35,'35 chiens',BL,b35],[27,T>=b27?'27 chats':'? chats',OR,bPa]]);
      ligneTA(c,T,520,520,[['62',b62b],['−',bM,J],['35',b35b],['=',b27-.05],['27',b27,OK]],110);
      if(T>=b35){ chienAssisAl54P(c,1060,700,.7); } }
    else if(T>=l1){ /* le tout : 27 + 18 = 45 */
      et(c,T,aTo,'je cherche le tout',520,62,56,VERT);
      barreAl54P(c,T,115,180,100,18,[[45,T>=a45?'45 animaux':'?',T>=a45?VE:GR,aPo]]);
      barreAl54P(c,T,115,300,100,18,[[27,'27 chiens',BL,a27],[18,'18 chats',OR,a18]]);
      if(T>=aBa&&T<aPo){ c.save(); c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([12,10]); c.strokeRect(115,180,810,100); c.restore(); }
      ligneTA(c,T,520,520,[['27',a27b],['+',aP,J],['18',a18b],['=',a45-.05],['45',a45,OK]],110);
      if(T>=a27) chienAssisAl54P(c,-20,700,.7); if(T>=a18) chatAl54P(c,1060,700,.7); }
    else { /* l'accroche : le refuge */
      refugeAl54P(c,T); chienAssisAl54P(c,240,700,1.05); chatAl54P(c,420,700,.95); elodieAl54P(c,90,705,.75,{brasD:[[110,-300],[140,-340]]});
      et(c,T,finTitre+.08,'Élodie',90,62,58,BLEU); et(c,T,tRe,'soigneuse au refuge',400,160,52,VERT);
      if(T<tSo) et(c,T,tCh,'chiens et chats abandonnés',780,62,48,ORANGE); else if(T<tNo) et(c,T,tSo,'elle les soigne',800,62,52,ROSE); else et(c,T,tNo,'une nouvelle famille',800,62,52,ROSE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',qCo),ph(`pour les chats${NBSP}?`,mq1('pour',3),mq1('chats',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`44${NBSP}kg`,'quarante-quatre'],[`126${NBSP}kg`,'cent'],[`34${NBSP}kg`,'trente-quatre']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`34${NBSP}kg`,r34)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien de chiens',sCo,mq2('chiens',2)),ph(`adoptés${NBSP}?`,mq2('adoptés',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['53','cinquante-trois'],['15','quinze',2],['23','vingt-trois']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`53${NBSP}chiens`,u53)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,d5+.5,'Le schéma<br>en barres');
  return { clips,FIN,titre:"Le refuge des chiens et des chats",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
