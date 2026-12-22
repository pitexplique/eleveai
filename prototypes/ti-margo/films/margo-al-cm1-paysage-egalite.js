/* ============================================================
   Série Ti Margo, algèbre CM1 (lot 6 de la fin du CM1) — PAYSAGE 51 : « La perche de la funambule » (micro algebre_egalite), 22/12/2026.
   Voix (« Go voix lot 6 » du 22/12) : manim/voix/margo-al-cm1-egalite-paysage.json.
   Inès, funambule. 5 + 3 = 6 + 2 (8 colombes de chaque côté de la perche) ; 6 × 4 = 30 − 6 (24 de chaque côté).
   Q1 : « 15 + 9 = 24 − 4 = 20 » est-il bien écrit ? → B (il faut deux égalités). Q2 : 8 × 5 = 50 − 10 → C (A : 40 + 5 = 45 ; B : 8 + 5 = 13).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Al51P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAl51P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAl51P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteAl51P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSAl51P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXAl51P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVAl51P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineAl51P(i) */
const mineAl51P=i=>({haut:HAUTSAl51P[(i*3)%7],peau:PEAUXAl51P[(i*2)%5],cheveux:CHEVAl51P[(i*4+1)%5]});
/* Inès, la funambule : justaucorps et collants bleus à paillettes, chaussons blancs, chignon ; ses mains tiennent la perche à la hauteur yBas − 330 × s, à ± 70 × s */
function inesAl51P(c,x,yBas,s,o={}){ persoAl51P(c,x,yBas,s,{haut:'#1c7ed6',bas:'#1864ab',bottes:'#f8f9fa',peau:'#f1c27d',cheveux:'#3b2314',coupe:'chignon',brasG:[[-88,-292],[-70,-330]],brasD:[[88,-292],[70,-330]],...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; for(const [a,b] of [[-30,-360],[0,-372],[30,-360],[-16,-318],[16,-318]]){ c.beginPath(); c.arc(a,b,7,0,7); c.fill(); c.stroke(); } c.restore(); }
/* La PERCHE : de x0 à x1, à la hauteur y */
function percheAl51P(c,x0,x1,y,ep=12){ c.save(); c.lineCap='round'; c.strokeStyle='#6b3f1d'; c.lineWidth=ep+4; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.strokeStyle='#c08a4a'; c.lineWidth=ep; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.strokeStyle='#e9c46a'; c.lineWidth=ep*.3; c.beginPath(); c.moveTo(x0+ep,y-ep*.2); c.lineTo(x1-ep,y-ep*.2); c.stroke(); c.restore(); }
/* Le FIL tendu, de x0 à x1, à la hauteur y */
function filAl51P(c,x0,x1,y){ c.save(); c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.restore(); }
const BLAl51P='#f8f9fa', GRAl51P='#adb5bd';
/* Une COLOMBE posée, de profil : (x, yBas) les pattes, r (largeur ≈ 3,15 r, hauteur ≈ 1,95 r) ; sens = 1 (tête à droite) ou -1 */
function colombeAl51P(c,x,yBas,r,coul=BLAl51P,{sens=1,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*r/20; c.scale(sens*k,k); c.lineJoin='round';
  c.strokeStyle='#e8590c'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-4,-8); c.lineTo(-6,0); c.moveTo(4,-8); c.lineTo(6,0); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=2.2; c.fillStyle=coul; c.beginPath(); c.moveTo(-14,-18); c.lineTo(-32,-27); c.lineTo(-30,-11); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,-16,20,12,-.12,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(16,-30,9,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(24,-33); c.lineTo(31,-29); c.lineTo(24,-26); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(18,-32,1.9,0,7); c.fill();
  c.fillStyle=coul===BLAl51P?'#dee2e6':'#868e96'; c.beginPath(); c.ellipse(-4,-17,12,7,-.2,0,7); c.fill(); c.stroke(); c.restore(); }
/* Une COLOMBE en vol : (x, y) le centre, r, a = le battement */
function colombeVolAl51P(c,x,y,r,a,sens=1){ c.save(); c.translate(x,y); c.scale(sens*r/20,r/20); c.lineJoin='round'; c.lineWidth=2.2; c.strokeStyle='#495057'; c.fillStyle=BLAl51P; const h=Math.sin(a);
  c.beginPath(); c.moveTo(-16,-2); c.lineTo(-33,-9); c.lineTo(-31,6); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,0,20,9,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(19,-5,8,0,7); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(26,-7); c.lineTo(32,-4); c.lineTo(26,-1); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(21,-7,1.8,0,7); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.moveTo(-12,-3); c.lineTo(12,-3); c.quadraticCurveTo(6,-30*h,-8+h*6,-4-46*h); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Le CHAPITEAU : toile rayée, projecteurs, mâts, fil, piste */
function chapiteauAl51P(c,T){ c.fillStyle='#5c1a1a'; c.fillRect(-140,-60,1340,860);
  for(let i=-7;i<=7;i++){ c.fillStyle=i%2?'#b02525':'#f1e3c8'; c.beginPath(); c.moveTo(520,-70); c.lineTo(520+i*190-95,600); c.lineTo(520+i*190+95,600); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,244,180,.2)'; c.beginPath(); c.moveTo(-120,-60); c.lineTo(-40,-60); c.lineTo(640,360); c.lineTo(420,360); c.closePath(); c.fill(); c.beginPath(); c.moveTo(1080,-60); c.lineTo(1160,-60); c.lineTo(620,360); c.lineTo(400,360); c.closePath(); c.fill();
  c.fillStyle='#3d2b1f'; c.fillRect(-140,580,1340,240); c.fillStyle='#e9c46a'; c.strokeStyle='#c92a2a'; c.lineWidth=18; c.beginPath(); c.ellipse(520,700,600,96,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; for(const x of [-52,1068]){ c.beginPath(); c.rect(x,300,24,440); c.fill(); c.stroke(); c.beginPath(); c.rect(x-14,292,52,16); c.fill(); c.stroke(); }
  filAl51P(c,-40,1080,330); }
/* Le CARNET d'Inès, ouvert : (x, y) le coin, w, h */
function carnetAl51P(c,x,y,w,h){ c.save(); c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let yy=y+78;yy<y+h-20;yy+=64){ c.beginPath(); c.moveTo(x+14,yy); c.lineTo(x+w-14,yy); c.stroke(); }
  c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x+52,y+12); c.lineTo(x+52,y+h-12); c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=5; for(let xx=x+40;xx<x+w-20;xx+=46){ c.beginPath(); c.arc(xx,y,11,Math.PI*.9,Math.PI*2.1); c.stroke(); } c.restore(); }
/* Une COCHE verte qui se trace : (x, y) le centre, s la taille */
function cocheAl51P(c,T,t,x,y,s){ if(T<t) return; const u=Math.min(1,(T-t)/.35); c.save(); c.strokeStyle='#8ce99a'; c.lineWidth=s*.16; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.5,y); c.lineTo(x-s*.15,y+s*.38);
  if(u>.4) c.lineTo(x-s*.15+(s*.7)*(u-.4)/.6,y+s*.38-(s*.85)*(u-.4)/.6); c.stroke(); c.restore(); }
/* Inès en petit sur son fil (questions) : (x, yBas), s ; la perche de ± d */
function inesFilAl51P(c,x,yBas,s,d,x0,x1){ filAl51P(c,x0,x1,yBas); percheAl51P(c,x-d,x+d,yBas-330*s,Math.max(7,22*s)); inesAl51P(c,x,yBas,s); }
/* Les 8 colombes d'un côté de la perche : x0 = la première, pas, nb blanches, sens, instants des blanches et des grises ; grisesDabord = les grises près d'Inès */
function rangeeAl51P(c,T,x0,pas,y,r,nB,sens,tB,tG,grisesDabord){ for(let i=0;i<8;i++){ const g=grisesDabord?i<8-nB:i>=nB, j=grisesDabord?(g?i:i-(8-nB)):(g?i-nB:i), t=(g?tG:tB)+j*.07; if(T>=t) colombeAl51P(c,x0+i*pas,y,r,g?GRAl51P:BLAl51P,{sens,z:zoom(T,t,.25)}); } }

FILMS['egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.01, '01-perche':11.19, '02-signe':9.55, '03-verifier':12.42, '04-question':25.185, '04b-reponse':17.69, '05-question':21.015, '05b-reponse':17.05, '06-appris':11.67, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['egalite'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:46px!important;line-height:1.08;min-height:92px;}'; document.head.append(s2); }
  const CR='#343a40';
  const finTitre=m0('Inès')-.08, tFu=m0('funambule'), tFil=m0('fil'), tPe=m0('perche'), tCo=m0('colombes'), tPo=m0('poser');
  const t5=m1('cinq'), tEt1=m1('et'), t3=m1('trois'), t6=m1('six'), tEt2=m1('et',2), t2=m1('deux'), tH=m1('Huit'), tRe=m1('reste');
  const s5=m2('cinq'), sP1=m2('plus'), s3=m2('trois'), sEg=m2('égale'), s6=m2('six'), sP2=m2('plus',2), s2=m2('deux'), tEgal=m2('égal'), tPer=m2('perche'), tAu=m2('autant');
  const v6=m3('Six'), vF=m3('fois'), v4=m3('quatre'), vEg=m3('égale'), v30=m3('trente'), vM=m3('moins'), v6b=m3('six',2), vVr=m3('vrai'), vCa=m3('calcule'), v24=m3('Vingt-quatre'), v24b=m3('vingt-quatre',2), vEga=m3("l'égalité");
  const a15=mq1('quinze'), a9=mq1('neuf'), a4=mq1('quatre'), aEc=mq1('écrit'), b15=mq1('quinze',2), bP=mq1('plus'), b9=mq1('neuf',2), bE=mq1('égale'), b24=mq1('vingt-quatre'), bM=mq1('moins'), b4=mq1('quatre',2), bE2=mq1('égale',2), b20=mq1('vingt'), aEst=mq1('Est-ce'), aBi=mq1('bien'), aEc2=mq1('écrit',2);
  const R1=w=>lettreT('04b-reponse',w), c15=mr1('Quinze'), cP=mr1('plus'), c9=mr1('neuf'), c24=mr1('vingt-quatre'), c24b=mr1('Vingt-quatre',2), cM=mr1('moins'), c4=mr1('quatre'), c20=mr1('vingt'), cPa=mr1('pareil'), cDe=mr1('deux'), cA=R1('A'), cRe=mr1('regarde'), cRes=mr1('résultat'), cC=mr1('C'), cTr=mr1('trompe'), cJu=mr1('juste');
  const d8=mq2('Huit'), d5=mq2('cinq'), dQu=mq2('Quelle'), dEg=mq2('égalité');
  const R2=w=>lettreT('05b-reponse',w), e8=mr2('Huit'), eF=mr2('fois'), e5=mr2('cinq'), e40=mr2('quarante'), e50=mr2('Cinquante'), eM=mr2('moins'), e10=mr2('dix'), e40b=mr2('quarante',2), eAu=mr2('aussi'), eA=R2('A'), eCo=mr2('continue'), e45=mr2('quarante-cinq'), eB=R2('B'), eRe=mr2('remplace'), e13=mr2('treize');
  const tA1=mA('Le'), tA2=mA('calcule'), tA3=mA('Même'), rep1=c15-.12, rep2=e8-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le signe =',520,62,62,ORANGE); apprisAl51P(c,T,1,-30,200,[`= veut dire${NBSP}:`,'autant des deux côtés'],tA1,{taille:66,coul:'#74c0fc'});
      apprisAl51P(c,T,2,-30,410,['je calcule chaque côté'],tA2,{taille:66});
      apprisAl51P(c,T,3,-30,550,[`même nombre${NBSP}:`,`l’égalité est vraie${NBSP}!`],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 8 × 5 = 40 = 50 − 10 */
      ligneTA(c,T,215,90,[['8',e8],['×',eF,J],['5',e5],['=',e40-.05],['40',e40]],100,{maxW:560}); ligneTA(c,T,215,215,[['50',e50],['−',eM,J],['10',e10],['=',e40b-.05],['40',e40b,OK]],100,{maxW:560});
      ligneTA(c,T,215,340,[['8 × 5',eAu,OK],['=',eAu,OK],['50 − 10',eAu,OK]],84,{maxW:580});
      piegeTA(c,T,'A',-54,490,['40 + 5 = 45'],eA,eCo,e45+.4,{taille:58}); piegeTA(c,T,'B',-54,620,['8 + 5 = 13'],eB,eRe,e13+.3,{taille:58}); }
    else if(T>=q2){ /* 8 rangées de 5 spectateurs regardent Inès */
      inesFilAl51P(c,220,175,.3,85,-95,505);
      for(let r=0;r<8;r++) for(let k=0;k<5;k++){ const i=r*5+k, t=d8+r*.12+k*.03; if(T>=t) busteAl51P(c,-60+k*68,230+r*50,13,{...mineAl51P(i),z:zoom(T,t,.25)}); }
      et(c,T,d8+.3,'8 rangées',395,300,48,BLEU); et(c,T,d5,'de 5',395,400,48,ORANGE);
      ligneTA(c,T,210,668,[['8',d8],['×',d5-.15,J],['5',d5],['=',dQu],['?',dQu+.1,J]],92); }
    else if(T>=rep1){ /* deux égalités */
      ligneTA(c,T,215,90,[['15',c15],['+',cP,J],['9',c9],['=',c24-.05],['24',c24]],100,{maxW:560}); ligneTA(c,T,215,215,[['24',c24b],['−',cM,J],['4',c4],['=',c20-.05],['20',c20,OK]],100,{maxW:560});
      if(T<cDe) et(c,T,cPa,`pas pareil${NBSP}!`,215,335,54,ROSE); else et(c,T,cDe,'il faut 2 égalités',215,335,54,VERT,1);
      piegeTA(c,T,'A',-54,480,['bon résultat,','mais égalité fausse'],cA,cRe,cRes+.4,{taille:50}); piegeTA(c,T,'C',-54,640,['20 est juste'],cC,cTr,cJu+.3,{taille:54}); }
    else if(T>=q1){ /* le carnet d'Inès */
      inesFilAl51P(c,30,290,.44,110,-95,505);
      et(c,T,a15,'avance de 15',345,60,48,BLEU); et(c,T,a9,'puis de 9',345,148,48,BLEU); et(c,T,a4,'recule de 4',345,236,48,ORANGE);
      carnetAl51P(c,-80,330,580,375);
      if(T>=b15){ const X=ligneTA(c,T,215,470,[['15',b15,CR],['+',bP,CR],['9',b9,CR],['=',bE,CR],['24',b24,CR],['−',bM,CR],['4',b4,CR]],80,{maxW:540}); ligneTA(c,T,X[3][0],600,[['=',bE2,CR],['20',b20,CR]],80,{align:'left'}); } }
    else if(T>=l3){ /* 6 × 4 = 30 − 6 : je calcule chaque côté */
      const X=ligneTA(c,T,520,130,[['6',v6],['×',vF,J],['4',v4],['=',vEg],['30',v30],['−',vM,J],['6',v6b]],124), gC=(X[0][0]+X[2][1])/2, dC=(X[4][0]+X[6][1])/2;
      if(T>=vCa){ c.save(); c.strokeStyle='#74c0fc'; c.lineWidth=6; c.lineCap='round'; for(const [a,b] of [[X[0][0],X[2][1]],[X[4][0],X[6][1]]]){ c.beginPath(); c.moveTo(a,200); c.lineTo(a,218); c.lineTo(b,218); c.lineTo(b,200); c.moveTo((a+b)/2,218); c.lineTo((a+b)/2,250); c.stroke(); } c.restore(); }
      if(T>=v24) ecrire(c,'24',gC,330,110*Math.min(1.08,zoom(T,v24,.35)),OK); if(T>=v24b) ecrire(c,'24',dC,330,110*Math.min(1.08,zoom(T,v24b,.35)),OK); if(T>=vEga) ecrire(c,'=',(X[3][0]+X[3][1])/2,330,110,OK);
      if(T<vCa) et(c,T,vVr,`est-ce vrai${NBSP}?`,520,520,58,ORANGE); else if(T<vEga) et(c,T,vCa,'je calcule chaque côté',520,520,56,BLEU); else { et(c,T,vEga,'l’égalité est vraie',470,520,60,VERT,1); cocheAl51P(c,T,vEga+.3,860,516,70); } }
    else if(T>=l2){ /* 5 + 3 = 6 + 2 : le signe égal, comme la perche */
      const eg=T>=tEgal, X=ligneTA(c,T,520,150,[['5',s5],['+',sP1,J],['3',s3],['=',eg?1e9:sEg],['6',s6],['+',sP2,J],['2',s2]],124);
      if(eg) ecrire(c,'=',(X[3][0]+X[3][1])/2,150,124*(1+.38*Math.min(1,(T-tEgal)/.35)),'#ffd43b');
      if(T>=tPer){ const z=Math.min(1,zoom(T,tPer,.4)); c.save(); c.translate(520,700); c.scale(z,z); c.translate(-520,-700); filAl51P(c,-95,1135,700); percheAl51P(c,100,940,535,10); inesAl51P(c,520,700,.5);
        rangeeAl51P(c,T,115,42,529,12,5,1,0,0,false); rangeeAl51P(c,T,925,-42,529,12,6,-1,0,0,false); c.restore(); }
      et(c,T,tAu,'autant des deux côtés',520,320,58,ORANGE); }
    else if(T>=l1){ /* la perche : 5 + 3 colombes à gauche, 6 + 2 à droite */
      const yP=690-.78*330; filAl51P(c,-95,1135,690); percheAl51P(c,-82,1122,yP,12); inesAl51P(c,520,690,.78);
      rangeeAl51P(c,T,-50,62,yP-6,16.5,5,1,t5,t3,false); rangeeAl51P(c,T,1090,-62,yP-6,16.5,6,-1,t6,t2,false);
      ligneTA(c,T,167,300,[['5',t5],['+',tEt1,J],['3',t3,'#ced4da']],100); ligneTA(c,T,873,300,[['6',t6],['+',tEt2,J],['2',t2,'#ced4da']],100);
      if(T>=tH){ ligneTA(c,T,167,560,[['8',tH,OK]],130); ligneTA(c,T,873,560,[['8',tH+.15,OK]],130); }
      et(c,T,tRe,`la perche reste droite${NBSP}!`,520,70,56,VERT); }
    else { /* l'accroche : le chapiteau */
      chapiteauAl51P(c,T); percheAl51P(c,290,750,330-.55*330,9); inesAl51P(c,520,330,.55);
      for(const [cx,cy,d] of [[120,120,0],[920,120,2]]) for(let k=0;k<2;k++){ const a=T*1.1+k*Math.PI+d; colombeVolAl51P(c,cx+Math.cos(a)*80,cy+Math.sin(a)*40,22,T*9+k*2,-Math.sin(a)>=0?1:-1); }
      if(T>=tPo){ colombeAl51P(c,316,330-.55*330-5,18,BLAl51P,{sens:1,z:zoom(T,tPo,.3)}); colombeAl51P(c,724,330-.55*330-5,18,GRAl51P,{sens:-1,z:zoom(T,tPo+.2,.3)}); }
      et(c,T,finTitre+.08,'Inès',200,440,58,BLEU); et(c,T,tFu,'funambule',200,540,52,VERT); et(c,T,tFil,'le fil',850,440,52,ORANGE); et(c,T,tPe,'la perche',850,540,52,ROSE); et(c,T,tCo,'ses colombes',520,450,52,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph(`Est-ce bien écrit${NBSP}?`,aEst,aBi,aEc2)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Oui, le résultat est 20','oui'],['Non, 15 + 9 ne vaut pas 24 − 4','non'],['Non, 20 est faux','non',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`2${NBSP}égalités`,cDe)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Quelle égalité',dQu,dEg),ph(`est vraie${NBSP}?`,mq2('est'),mq2('vraie'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['8 × 5 = 40 + 5','huit',2],['8 × 5 = 8 + 5','huit',3],['8 × 5 = 50 − 10','huit',5]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('50 − 10 = 40',e50,eM,e10,e40b,e40b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tPer+1.2,'Comprendre<br>une égalité');
  return { clips,FIN,titre:"La perche de la funambule",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
