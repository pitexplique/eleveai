/* ============================================================
   Série Ti Margo, repérage et algorithmique CM1 (lot 11 de la fin du CM1) — PAYSAGE 102 : « Les tunnels de l'égoutier » (micro reperage_coordonnees), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-ra-cm1-lire-coordonnees-paysage.json.
   Boris, égoutier (casque à lampe, gilet orange, cuissardes), lit les coordonnées sur son plan ; un rat lui fait signe depuis un tuyau. Axes gradués de 0 à 6 et de 0 à 5.
   L'échelle en (3 ; 1) : j'avance de 3, je monte de 1. (3 ; 1) et (1 ; 3) : deux endroits. Q1 : la pompe en (4 ; 2) ; A (4 ; 2), B (2 ; 4) inversé, C (5 ; 3) compté à partir de 1 → A.
   Q2 : en (2 ; 5) ? A le ventilateur (5 ; 2), B la grille (2 ; 2), C la vanne (2 ; 5) → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ra102P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoRa102P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisRa102P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeRa102P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxRa102P=u=>u*u*(3-2*u);
const NBRa102P=' ', cpRa102P=(i,j)=>`(${i}${NBRa102P};${NBRa102P}${j})`;

/* LE PLAN de Boris : quadrillage bleu pâle, axes gradués depuis 0 (quadrillageRSA) ; renvoie R.xy(i, j) */
function planRa102P(c,G,o={}){ const t=Math.round(G.s*.42), z=Math.min(1.08,o.z??1); if(z>0){ const cx=G.x+G.cols*G.s/2, cy=G.y+G.rows*G.s/2; c.save(); c.translate(cx,cy); c.scale(z,z); c.translate(-cx,-cy);
    c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(G.x-G.s*.3-t*1.7+8,G.y-G.s*.3+8,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.fillStyle='#e7f5ff'; c.fillRect(G.x-G.s*.3-t*1.7,G.y-G.s*.3,G.cols*G.s+G.s*.6+t*1.7,G.rows*G.s+G.s*.6+t*1.7); c.restore(); }
  return quadrillageRSA(c,G,{fond:'#e7f5ff',trait:'#74a9cf',lw:3,texteDepart:'',...o}); }

/* UN REPÈRE du plan, posé SUR un croisement : (x, y) = le nœud ; un disque blanc et son dessin ; le point rouge au centre ; lueur, rouge (cercle rouge), z */
function repereRa102P(c,type,x,y,r,{lueur=0,z=1,rouge=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k); c.lineCap='round'; c.lineJoin='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(0,0,r*1.45,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); const u=r/30;
  c.save(); c.scale(u,u);
  if(type==='echelle'){ c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-9,-22); c.lineTo(-9,22); c.moveTo(9,-22); c.lineTo(9,22); for(const y of [-14,-4,6,16]){ c.moveTo(-9,y); c.lineTo(9,y); } c.stroke(); }
  else if(type==='pompe'){ c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4f8a'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-16,-6,24,22,4); c.fill(); c.stroke(); c.beginPath(); c.arc(-4,-10,9,Math.PI,0); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.fillRect(8,0,14,7); c.fillRect(-24,4,8,7); c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.moveTo(-4,-19); c.lineTo(-4,-25); c.lineTo(12,-25); c.stroke(); }
  else if(type==='vanne'){ c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.arc(0,0,18,0,7); c.stroke(); c.lineWidth=4; for(let a=0;a<4;a++){ c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a*Math.PI/2+.4)*18,Math.sin(a*Math.PI/2+.4)*18); c.stroke(); } }
  else if(type==='ventilateur'){ c.fillStyle='#495057'; for(let a=0;a<3;a++){ c.save(); c.rotate(a*2.094); c.beginPath(); c.ellipse(0,-11,7,12,0,0,7); c.fill(); c.restore(); } c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.arc(0,0,22,0,7); c.stroke(); }
  else if(type==='grille'){ c.strokeStyle='#343a40'; c.lineWidth=3; c.beginPath(); c.roundRect(-18,-18,36,36,4); c.stroke(); for(const a of [-9,0,9]){ c.beginPath(); c.moveTo(a,-18); c.lineTo(a,18); c.stroke(); } }
  c.restore();
  if(rouge>0){ c.strokeStyle=`rgba(250,82,82,${Math.min(1,rouge)})`; c.lineWidth=5; c.beginPath(); c.arc(0,0,r+7,0,7); c.stroke(); }
  c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(0,0,5,0,7); c.fill(); c.stroke(); c.restore(); }
/* LE CHEMIN depuis 0 (cheminRSA sans ses étiquettes) ; « → 3 » AU-DESSUS de la flèche horizontale (pas sur les graduations), « ↑ 1 » à droite de la verticale */
function cheminRa102P(c,R,i,j,u,taille=40){ cheminRSA(c,R,i,j,{u,etiquettes:false}); const [a,b]=R.xy(0,0), [m,n]=R.xy(i,0), [p,q]=R.xy(i,j);
  if(i&&u>=1) texteRSA(c,`→${NBRa102P}${i}`,(a+m)/2,b-taille*.75,taille,'#d9480f'); if(j&&u>=2) texteRSA(c,`↑${NBRa102P}${j}`,m+16,(n+q)/2,taille,'#1864ab','left'); }
/* UN POINT FAUX : un rond en tirets rouges sur le nœud */
function fauxRa102P(c,x,y,r,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle='#fa5252'; c.lineWidth=5; c.setLineDash([9,6]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.restore(); }

/* BORIS, égoutier : gilet orange à bandes, casque jaune et sa lampe, cuissardes vertes ; le plan à la main gauche */
function borisRa102P(c,x,yBas,s,T=0,{plan=true}={}){ persoRa102P(c,x,yBas,s,{haut:'#495057',bas:'#2f9e44',peau:'#8d5524',cheveux:'#1a1008',coupe:'court',bottes:'#2b8a3e',brasG:[[-96,-300],[-84,-240]],brasD:[[92,-296],[64,-240]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#ff922b'; c.beginPath(); c.roundRect(-58,-400,116,190,28); c.fill(); c.fillStyle='#f1f3f5'; c.fillRect(-58,-300,116,14); c.fillRect(-58,-250,116,14);
  c.fillStyle='#2b8a3e'; c.fillRect(-48,-170,44,140); c.fillRect(4,-170,44,140);
  c.fillStyle='#fab005'; c.strokeStyle='#a87800'; c.lineWidth=4; c.beginPath(); c.arc(0,-482,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-482,58,9,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff9db'; c.strokeStyle='#495057'; c.beginPath(); c.arc(0,-506,12,0,7); c.fill(); c.stroke();
  c.fillStyle=`rgba(255,249,219,${.25+.05*Math.sin(T*3)})`; c.beginPath(); c.moveTo(-8,-506); c.lineTo(8,-506); c.lineTo(160,-620); c.lineTo(-30,-640); c.closePath(); c.fill();
  if(plan){ c.fillStyle='#e7f5ff'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.roundRect(-200,-300,130,100,6); c.fill(); c.stroke(); c.strokeStyle='#74a9cf'; c.lineWidth=2;
    for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(-200+k*26,-300); c.lineTo(-200+k*26,-200); c.stroke(); } for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(-200,-300+k*25); c.lineTo(-70,-300+k*25); c.stroke(); } c.fillStyle='#e03131'; c.beginPath(); c.arc(-122,-250,6,0,7); c.fill(); }
  c.restore(); }

/* LE RAT qui fait signe, dans le tuyau : (x, y) le centre du tuyau, s */
function ratRa102P(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.ellipse(0,0,70,70,0,0,7); c.fill(); c.stroke(); c.fillStyle='#1a1d20'; c.beginPath(); c.ellipse(0,0,54,54,0,0,7); c.fill();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(0,18,30,26,0,0,7); c.fill(); c.stroke();
  for(const sg of [-1,1]){ c.fillStyle='#adb5bd'; c.beginPath(); c.arc(sg*24,-8,15,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(sg*24,-8,8,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*11,12,4.5,0,7); c.fill(); } c.fillStyle='#f783ac'; c.beginPath(); c.arc(0,30,6,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=1.5; for(const sg of [-1,1]) for(const d of [-4,3]){ c.beginPath(); c.moveTo(sg*6,30+d*.3); c.lineTo(sg*34,26+d*2); c.stroke(); }
  const a=Math.sin(T*5)*.35; c.save(); c.translate(36,30); c.rotate(-.9+a); c.strokeStyle='#adb5bd'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-34); c.stroke(); c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(0,-38,7,0,7); c.fill(); c.restore();
  c.restore(); }

/* LA GALERIE sous la ville : voûte de briques, lampes, canal d'eau sale ; plein:true = l'accroche, sinon un mur sombre derrière le plan */
function galerieRa102P(c,T,{plein=false}={}){ c.fillStyle='#2b2f33'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#363b40'; c.lineWidth=3;
  for(let y=-40;y<760;y+=44){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); for(let x=-140+((y/44)%2?0:50);x<1200;x+=100){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+44); c.stroke(); } }
  if(!plein) return;
  c.fillStyle='#5c4033'; c.beginPath(); c.moveTo(-140,-60); c.lineTo(1200,-60); c.lineTo(1200,700); c.lineTo(1080,700); c.quadraticCurveTo(1070,40,520,30); c.quadraticCurveTo(-30,40,-40,700); c.lineTo(-140,700); c.closePath(); c.fill();
  c.strokeStyle='#3d2b22'; c.lineWidth=4; for(let k=0;k<14;k++){ const a=Math.PI*(1+k/13); c.beginPath(); c.moveTo(520+Math.cos(a)*560,700+Math.sin(a)*670*.99); c.lineTo(520+Math.cos(a)*600,700+Math.sin(a)*710); c.stroke(); }
  for(const [x,y] of [[130,170],[910,170]]){ c.fillStyle=`rgba(255,236,153,${.18+.04*Math.sin(T*2+x)})`; c.beginPath(); c.arc(x,y,90,0,7); c.fill(); c.fillStyle='#ffe066'; c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }
  c.fillStyle='#495057'; c.fillRect(-140,600,1340,40); c.fillStyle='#4b6b3a'; c.fillRect(-140,640,1340,160); c.strokeStyle='rgba(255,255,255,.18)'; c.lineWidth=3;
  for(let k=0;k<7;k++){ const x=((k*190+T*60)%1400)-140; c.beginPath(); c.moveTo(x,680+(k%3)*30); c.lineTo(x+70,680+(k%3)*30); c.stroke(); } }

FILMS['lire-coordonnees']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':14.12, '01-axes':10.37, '02-lire':10.345, '03-ordre':9.82, '04-question':15.8, '04b-reponse':11.895, '05-question':16.11, '05b-reponse':14.53, '06-appris':11.36, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['lire-coordonnees'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Boris')-.08, tEg=m0('égoutier'), tTu=m0('tunnels'), tPa=m0('panneaux'), tCd=m0('coordonnées');
  const tZe1=m1('zéro'), tCn=m1('coin'), tDr=m1('droite'), tMo1=m1('monte'), tPt=m1('points'), tCr=m1('croisements');
  const tEc=m2("l'échelle"), tZe2=m2('zéro'), tTr2=m2('trois'), tUn2=m2('un'), tTr22=m2('trois',2), tUn22=m2('un',2);
  const tOr=m3("L'ordre"), tTr3=m3('Trois'), tUn3=m3('un'), tUn32=m3('un',2), tTr32=m3('trois',2), tEn3=m3('endroit'), tAv3=m3("J'avance");
  const tPo=mq1('pompe');
  const tQrR=mr1('quatre'), tDeR=mr1('deux'), tQ42=mr1('quatre',2), tD42=mr1('deux',2), LB1=lettreT('04b-reponse','B'), tInv=mr1('inverse'), tNbs=mr1('nombres'), LC1=lettreT('04b-reponse','C'), tCpt=mr1('compter'), tZeR=mr1('zéro');
  const tBo2=mq2('Boris'), tCi5=mq2('cinq');
  const tDeS=mr2('deux'), tCiS=mr2('cinq'), tVa=mr2('vanne'), tVe=mr2('ventilateur'), tDeS2=mr2('deux',2), tInvS=mr2('inversé'), tGr=mr2('grille'), tDeS4=mr2('deux',4), tHa=mr2('haut');
  const tA1=mA('Je'), tA2=mA("J'avance"), tA3=mA('Je',2);
  const GL={x:150,y:118,s:84,cols:6,rows:5}, GQ={x:24,y:142,s:76,cols:6,rows:5}, rL=34, rQ=30;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      galerieRa102P(c,T); apprisRa102P(c,T,1,-30,200,['je pars de 0'],tA1,{taille:62,coul:'#8ce99a'});
      apprisRa102P(c,T,2,-30,350,['j’avance : le premier nombre'],tA2,{taille:62,coul:'#ffa94d'});
      apprisRa102P(c,T,3,-30,500,['je monte : le deuxième nombre'],tA3,{taille:62,coul:'#74c0fc'}); }
    else if(T>=r2){ /* j'avance de 2, je monte de 5 : la vanne */
      galerieRa102P(c,T); const R=planRa102P(c,GQ); cheminRa102P(c,R,2,5,T<tCiS?rampeRa102P(T,tDeS-.2,.5):1+rampeRa102P(T,tCiS-.2,.5),36);
      for(const [o,i,j] of [['vanne',2,5],['ventilateur',5,2],['grille',2,2]]){ const [x,y]=R.xy(i,j); repereRa102P(c,o,x,y,rQ,{lueur:o==='vanne'?rampeRa102P(T,tVa,.4):0,rouge:o==='ventilateur'?rampeRa102P(T,tVe,.3):o==='grille'?rampeRa102P(T,tGr,.3):0}); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(x-o.length*7-8,y+rQ+6,o.length*14+16,30,8); c.fill(); texteRSA(c,o,x,y+rQ+22,24,'#343a40'); }
      if(T<tCiS) et(c,T,tDeS,`j’avance de 2`,220,62,54,ORANGE); else if(T<tVa) et(c,T,tCiS,'je monte de 5',220,62,54,BLEU); else et(c,T,tVa,`la vanne${NBSP}!`,220,62,58,OK);
      piegeTA(c,T,'A',-54,640,[cpRa102P(5,2)],tVe,tDeS2,tInvS,{taille:44,r:24}); piegeTA(c,T,'B',-54,700,[cpRa102P(2,2)],tGr,tDeS4,tHa,{taille:44,r:24}); }
    else if(T>=q2){ /* qu'y a-t-il en (2 ; 5) ? */
      galerieRa102P(c,T); const R=planRa102P(c,GQ); for(const [o,i,j] of [['vanne',2,5],['ventilateur',5,2],['grille',2,2]]){ const [x,y]=R.xy(i,j); repereRa102P(c,o,x,y,rQ); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(x-o.length*7-8,y+rQ+6,o.length*14+16,30,8); c.fill(); texteRSA(c,o,x,y+rQ+22,24,'#343a40'); }
      if(T<tCi5) et(c,T,tBo2,'Boris doit réparer…',220,62,54,BLEU); else et(c,T,tCi5,`en ${cpRa102P(2,5)}${NBSP}: ?`,220,62,56,ORANGE); }
    else if(T>=r1){ /* j'avance de 4, je monte de 2 */
      galerieRa102P(c,T); const R=planRa102P(c,GQ); cheminRa102P(c,R,4,2,T<tDeR?rampeRa102P(T,tQrR-.2,.5):1+rampeRa102P(T,tDeR-.2,.5),36);
      const [x,y]=R.xy(4,2); repereRa102P(c,'pompe',x,y,rQ,{lueur:rampeRa102P(T,tQ42,.4)});
      if(T>=LB1){ const [a,b]=R.xy(2,4); fauxRa102P(c,a,b,rQ,rampeRa102P(T,LB1,.3)); marqueFA(c,a,b,false,{s:30,u:rampeRa102P(T,tInv,.4)}); }
      if(T>=LC1){ const [a,b]=R.xy(5,3); fauxRa102P(c,a,b,rQ,rampeRa102P(T,LC1,.3)); marqueFA(c,a,b,false,{s:30,u:rampeRa102P(T,tCpt,.4)}); }
      if(T<tDeR) et(c,T,tQrR,`j’avance de 4`,220,62,54,ORANGE); else if(T<tQ42) et(c,T,tDeR,'je monte de 2',220,62,54,BLEU); else et(c,T,tQ42,`${cpRa102P(4,2)}${NBSP}!`,220,62,58,OK);
      piegeTA(c,T,'B',-54,640,['l’ordre inversé'],LB1,tInv,tNbs,{taille:44,r:24}); piegeTA(c,T,'C',-54,700,['compté à partir de 1'],LC1,tCpt,tZeR,{taille:44,r:24}); }
    else if(T>=q1){ /* la pompe : ses coordonnées ? */
      galerieRa102P(c,T); const R=planRa102P(c,GQ); if(T>=tPo){ const [x,y]=R.xy(4,2); repereRa102P(c,'pompe',x,y,rQ,{z:zoom(T,tPo,.35)}); }
      if(T>=tPo) et(c,T,tPo,`la pompe${NBSP}: ?`,220,62,56,ORANGE); }
    else if(T>=l3){ /* (3 ; 1) et (1 ; 3) : pas le même endroit */
      galerieRa102P(c,T); borisRa102P(c,960,690,.72,T); const R=planRa102P(c,GL);
      if(T>=tUn3){ const [x,y]=R.xy(3,1); cheminRSA(c,R,3,1,{u:2,taille:34,etiquettes:false}); c.fillStyle='#e8590c'; c.beginPath(); c.arc(x,y,12*Math.min(1.2,zoom(T,tUn3,.3)),0,7); c.fill(); coupleRSA(c,3,1,x+84,y-44,{taille:40,coul:'#d9480f',z:zoom(T,tUn3,.35)}); }
      if(T>=tTr32){ const [x,y]=R.xy(1,3); c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(x,y,12*Math.min(1.2,zoom(T,tTr32,.3)),0,7); c.fill(); coupleRSA(c,1,3,x+84,y-44,{taille:40,coul:'#1864ab',z:zoom(T,tTr32,.35)}); }
      if(T<tEn3) et(c,T,tOr,'l’ordre est très important',405,62,56,ORANGE); else if(T<tAv3) et(c,T,tEn3,'deux endroits différents',405,62,56,ROSE); else et(c,T,tAv3,'j’avance d’abord, je monte ensuite',470,62,52,OK); }
    else if(T>=l2){ /* l'échelle : j'avance de 3, je monte de 1 */
      galerieRa102P(c,T); borisRa102P(c,960,690,.72,T); const R=planRa102P(c,GL,{depart:1+.0*rampeRa102P(T,tZe2,.3)}); const [x,y]=R.xy(3,1);
      if(T>=tZe2){ const [a,b]=R.xy(0,0); haloRSA(c,a,b,GL.s*.42,1-rampeRa102P(T,tZe2+.8,.6)); }
      cheminRa102P(c,R,3,1,T<tUn2?rampeRa102P(T,tTr2-.2,.5):1+rampeRa102P(T,tUn2-.2,.5),40);
      repereRa102P(c,'echelle',x,y,rL,{z:zoom(T,tEc,.35),lueur:rampeRa102P(T,tUn22,.4)});
      if(T>=tTr22) coupleRSA(c,3,1,x+130,y-88,{taille:44,z:zoom(T,tTr22,.35),lueur:rampeRa102P(T,tUn22,.4)});
      if(T<tZe2) et(c,T,tEc,`où est l’échelle${NBSP}?`,405,62,56,ORANGE); else if(T<tTr2) et(c,T,tZe2,'je pars de 0',405,62,56,VERT); else if(T<tUn2) et(c,T,tTr2,'j’avance de 3',405,62,56,ORANGE); else et(c,T,tUn2,'je monte de 1',405,62,56,BLEU); }
    else if(T>=l1){ /* tout part de 0 ; un axe va à droite, l'autre monte ; les points sur les croisements */
      galerieRa102P(c,T); borisRa102P(c,960,690,.72,T); const R=planRa102P(c,GL,{z:zoom(T,l1,.4),depart:1}); const [a,b]=R.xy(0,0);
      if(T>=tZe1) haloRSA(c,a,b,GL.s*.5,.6+.4*Math.sin(T*6));
      if(T>=tDr){ const [m,n]=R.xy(6,0); flecheRD(c,a,b+4,m+30,n+4,{coul:'#e8590c',lw:9,u:rampeRa102P(T,tDr-.3,.7)}); }
      if(T>=tMo1){ const [m,n]=R.xy(0,5); flecheRD(c,a-4,b,m-4,n-30,{coul:'#1c7ed6',lw:9,u:rampeRa102P(T,tMo1-.3,.7)}); }
      if(T>=tPt) [[1,4],[3,2],[5,3],[2,1],[4,5]].forEach(([i,j],k)=>{ const [x,y]=R.xy(i,j), t=tPt+k*.25; if(T>=t){ c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(x,y,11*Math.min(1.2,zoom(T,t,.3)),0,7); c.fill(); c.stroke(); } });
      if(T<tDr) et(c,T,tZe1,'tout part de 0',405,62,58,VERT); else if(T<tMo1) et(c,T,tDr,'un axe va vers la droite',405,62,56,ORANGE); else if(T<tPt) et(c,T,tMo1,'l’autre monte',405,62,58,BLEU); else et(c,T,tCr,'sur les croisements',405,62,56,ROSE); }
    else { /* l'accroche : la galerie, Boris et son plan, le rat dans le tuyau */
      galerieRa102P(c,T,{plein:true}); ratRa102P(c,860,380,1,T); borisRa102P(c,230,640,.8,T);
      et(c,T,finTitre+.08,'Boris',230,62,58,BLEU);
      if(T<tTu) et(c,T,tEg,'égoutier',730,62,58,VERT); else if(T<tPa) et(c,T,tTu,'des kilomètres de tunnels',730,62,54,VERT); else if(T<tCd) et(c,T,tPa,`pas de panneaux${NBSP}!`,730,62,56,ORANGE); else et(c,T,tCd,'il lit les coordonnées',730,62,54,OK); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Regarde la pompe.',mq1('Regarde'),mq1('la'),tPo),ph(`Ses coordonnées${NBSP}?`,mq1('ses'),mq1('coordonnées'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['(4 ; 2)','deux'],['(2 ; 4)','quatre',2],['(5 ; 3)','trois']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`(4${NBSP};${NBSP}2)`,tD42)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Qu’y a-t-il',mq2('se'),mq2('trouve')),ph(`en (2${NBSP};${NBSP}5)${NBSP}?`,mq2('en'),tCi5)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['Le\u00a0ventilateur','ventilateur'],['La grille','grille'],['La vanne','vanne']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('La vanne',mr2('la'),tVa)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+9.5,'Lire<br>des coordonnées');
  return { clips,FIN,titre:"Les tunnels de l'égoutier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
