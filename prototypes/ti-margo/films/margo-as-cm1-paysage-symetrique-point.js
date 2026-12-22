/* ============================================================
   Série Ti Margo, angles et symétrie CM1 (lot 9 de la fin du CM1) — PAYSAGE 90 : « Les drones de l'éclairagiste du ciel » (micro symetrie_construire), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-as-cm1-symetrique-point-paysage.json.
   Yanis, éclairagiste du ciel, casque sur les oreilles, devant sa console ; ses drones dessinent une moitié de dragon. Le drone A à 2 carreaux : tout droit vers l'axe (angle droit codé), 1, 2, on traverse, 1, 2 : A'. Puis chaque drone de l'aile trouve son jumeau.
   Q1 : B à 4 carreaux ; A 4 de l'autre côté, B 4 du même côté, C 8 de l'autre côté → A. Q2 : D à 5 carreaux et son symétrique, entre les deux ? A 5, B 10, C 0 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe As90P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoAs90P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisAs90P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
const rampeAs90P=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
const douxAs90P=u=>u*u*(3-2*u);

/* UN DRONE LUMINEUX vu de dessus : (x, y) le centre (le point), r ; quatre hélices, une lumière ; fantome = pâle, en pointillés */
function droneAs90P(c,x,y,r,{coul='#ffd43b',z=1,fantome=false}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.15,z); c.scale(k,k);
  if(fantome){ c.globalAlpha=.5; c.setLineDash([5,4]); } else { c.fillStyle='rgba(255,236,153,.22)'; c.beginPath(); c.arc(0,0,r*2.6,0,7); c.fill(); }
  c.strokeStyle='#ced4da'; c.lineWidth=Math.max(2,r*.22); c.beginPath(); c.moveTo(-r,-r); c.lineTo(r,r); c.moveTo(r,-r); c.lineTo(-r,r); c.stroke();
  c.lineWidth=2; for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.fillStyle='rgba(206,212,218,.35)'; c.beginPath(); c.arc(a*r,b*r,r*.55,0,7); c.fill(); c.stroke(); }
  c.fillStyle=coul; c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(0,0,r*.62,0,7); c.fill(); c.stroke(); c.restore(); }
/* LE NOM d'un point, à côté (en haut à gauche ou à droite), jamais dessus */
function nomAs90P(c,s,x,y,{dx=-34,dy=-34,taille=40,coul='#ffffff'}={}){ ecrire(c,s,x+dx,y+dy,taille,coul); }

/* Yanis, éclairagiste du ciel : sweat bleu, casque audio avec micro, une tablette de commande à la main gauche */
function yanisAs90P(c,x,yBas,s,T=0){ const brasD=[[100,-300],[150,-250+Math.sin(T*2)*6]];
  persoAs90P(c,x,yBas,s,{haut:'#4c6ef5',bas:'#343a40',peau:'#c68642',cheveux:'#1a1008',coupe:'court',bottes:'#f8f9fa',brasD,brasG:[[-90,-290],[-40,-236]]});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.arc(0,-470,48,Math.PI*1.05,Math.PI*1.95); c.stroke(); /* le casque */
  c.fillStyle='#e03131'; for(const sg of [-1,1]){ c.beginPath(); c.roundRect(sg*46-10,-486,20,36,8); c.fill(); }
  c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(50,-462); c.quadraticCurveTo(46,-430,16,-428); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(14,-428,6,0,7); c.fill(); /* le micro */
  c.restore(); }
/* LA CONSOLE de pilotage : la table, l'écran où se voient les drones */
function consoleAs90P(c,x,y){ c.fillStyle='#495057'; c.fillRect(x-110,y,220,18); c.fillStyle='#343a40'; c.fillRect(x-96,y+18,14,120); c.fillRect(x+82,y+18,14,120);
  c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-90,y-120,180,112,10); c.fill(); c.stroke(); c.fillStyle='#495057'; c.fillRect(x-10,y-10,20,10);
  c.fillStyle='#0b1a33'; c.fillRect(x-80,y-110,160,92); c.strokeStyle='#69db7c'; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x,y-108); c.lineTo(x,y-20); c.stroke(); c.setLineDash([]);
  c.fillStyle='#ffd43b'; for(const [a,b] of [[-14,-90],[-40,-80],[-64,-70],[-48,-50],[-24,-56],[-10,-36]]){ c.beginPath(); c.arc(x+a,y+b,4,0,7); c.fill(); } }

/* LA NUIT D'ÉTÉ : ciel, étoiles, lune, collines */
function nuitAs90P(c,T){ c.fillStyle='#0b1a33'; c.fillRect(-140,-60,1340,860); c.fillStyle='rgba(255,255,255,.8)';
  for(let i=0;i<46;i++){ const x=-90+(i*197)%1220, y=20+(i*83)%520, r=1.5+(i%3)*.8; c.globalAlpha=.5+.5*Math.abs(Math.sin(T*.8+i)); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } c.globalAlpha=1;
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(1060,90,38,0,7); c.fill(); c.fillStyle='#0b1a33'; c.beginPath(); c.arc(1076,80,34,0,7); c.fill();
  c.fillStyle='#14301f'; c.beginPath(); c.moveTo(-140,640); c.quadraticCurveTo(200,560,520,620); c.quadraticCurveTo(820,670,1200,590); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); }

/* LE PLAN DE NUIT : quadrillage bleu nuit */
function cielAs90P(c,G){ quadrillageRSA(c,G,{fond:'#132544',trait:'#34507e',lw:2,nombres:false,depart:0}); }

/* LES SAUTS DE CARREAU : n bonds de s px depuis (x, y), vers dir = 1 ou −1 ; u = bonds faits (réel) ; numéros 1, 2, 3 ; bas : sous la ligne */
function sautsAs90P(c,x,y,s,n,u,{dir=1,bas=false,coul='#ff922b',taille=34}={}){ const sg=bas?1:-1, ry=s*.42;
  for(let k=0;k<n;k++){ const v=Math.max(0,Math.min(1,u-k)); if(v<=0) break; const cx=x+dir*(k+.5)*s;
    const a0=dir>0?Math.PI:0, a1=a0+(dir>0?1:-1)*(bas?-1:1)*Math.PI*v; c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.ellipse(cx,y,s/2,ry,0,a0,a1,(dir>0)===bas); c.stroke();
    if(v>=.6){ c.save(); c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(cx,y+sg*(ry+taille*.62),taille*.62,0,7); c.fill(); c.restore(); ecrire(c,String(k+1),cx,y+sg*(ry+taille*.62)+2,taille,coul==='#ff922b'?'#d9480f':'#1864ab'); } } }

/* UNE COTE en double flèche, de x1 à x2 à la hauteur y, et son texte au-dessus (haut) ou dessous */
function coteAs90P(c,x1,x2,y,txt,{coul='#f783ac',taille=36,haut=true,u=1}={}){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u*2); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=5; c.lineCap='round';
  c.beginPath(); c.moveTo(x1+4,y); c.lineTo(x2-4,y); c.stroke(); for(const [x,d] of [[x1,1],[x2,-1]]){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+d*16,y-10); c.lineTo(x+d*16,y+10); c.closePath(); c.fill(); }
  c.beginPath(); c.moveTo(x1,y-14); c.lineTo(x1,y+14); c.moveTo(x2,y-14); c.lineTo(x2,y+14); c.stroke();
  c.font=`900 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width+18, ty=y+(haut?-1:1)*(taille*.62+12); c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.roundRect((x1+x2)/2-w/2,ty-taille*.6,w,taille*1.2,10); c.fill(); c.restore();
  ecrire(c,txt,(x1+x2)/2,ty+2,taille,'#a61e4d'); }
/* LE TRAIT perpendiculaire à l'axe : de x1 à x2 (au fil de u), hauteur y */
function traitAs90P(c,x1,x2,y,u=1){ if(u<=0) return; c.strokeStyle='#fff3bf'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x1+(x2-x1)*Math.min(1,u),y); c.stroke(); }

/* LA MOITIÉ GAUCHE DU DRAGON de drones (accroche) : points en unités, (0, 0) sur l'axe ; le contour, puis l'œil */
const DRAGONAs90P=[[0,-4.4],[-.6,-4],[-1,-3.4],[-.9,-2.6],[-1.2,-2],[-2.5,-3.2],[-3.8,-3.8],[-5,-3.6],[-4.6,-2.6],[-5.2,-1.6],[-4.2,-1.2],[-4.4,-.2],[-3.2,-.4],[-2.2,-.6],[-1.2,-1],[-1,-.2],[-.8,.6],[-.5,1.5],[-.3,2.4],[0,3.2]];

FILMS['symetrique-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.41, '01-point':8.125, '02-perpendiculaire':12.835, '03-chacun':8.605, '04-question':19.0, '04b-reponse':12.615, '05-question':17.4, '05b-reponse':12.725, '06-appris':9.925, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const W=window.CUES['symetrique-point'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; }; /* la lettre du CHOIX, dite après une pause, pas un point A, B ou C de la figure */
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Yanis')-.08, tDro=m0('drones'), tDra=m0('dragon'), tPr=m0('prête'), tAu0=m0("l'autre");
  const tPt=m1('point'), tA=m1('A'), tDe1=m1('deux'), tOu1=m1('Où');
  const tPa=m2('pars'), tTo=m2('tout'), tAx2=m2("l'axe"), tPe=m2('perpendiculaire'), u1=m2('Un'), u2=m2('deux'), tTr=m2('traverse'), tCt=m2('continue'), v1=m2('un',2), v2=m2('deux',2), tVo=m2('Voilà'), tSy2=m2('symétrique');
  const tRc=m3('recommence'), tCh=m3('chaque'), tPro=m3('propres'), tDx=m3('deuxième'), tAl=m3("s'allume");
  const tB=mq1('B'), tQ4=mq1('quatre'), tOu=mq1('Où');
  const tMe=mr1('Même'), tAc=mr1("l'autre"), tQr=mr1('quatre'), LB1=lettreT('04b-reponse','B'), tTv=mr1('traversé'), tAxr=mr1("l'axe"), LC1=lettreT('04b-reponse','C'), tHu=mr1('huit'), tLo=mr1('loin');
  const tD=mq2('D'), tC5=mq2('cinq'), tCb=mq2('Combien'), tEn=mq2('entre'), tSyq=mq2('symétrique');
  const tCi=mr2('Cinq'), tEnc=mr2('encore'), tCi2=mr2('cinq',2), tDix=mr2('dix'), LA2=lettreT('05b-reponse','A'), tSa=mr2("s'arrête"), tAx22=mr2("l'axe",2), tZe=mr2('zéro'), tDr2=mr2('drone'), tAx23=mr2("l'axe",3);
  const tA1=mA('Je'), tA2=mA('Je',2), tA3=mA('Et');
  const GL={x:40,y:130,s:60,cols:16,rows:7}, AL=520, nL=(i,j)=>[GL.x+i*GL.s,GL.y+(GL.rows-j)*GL.s];
  const [xA,yA]=nL(6,4); /* le drone A, à 2 carreaux de l'axe */
  const AILE=[[7,5],[5,6],[3,6],[1,5],[2,3],[1,1],[4,2],[6,1]].map(([i,j])=>nL(i,j)); /* l'aile gauche, drone par drone ; chacun a son jumeau en 2 × 520 − x */
  /* question 1 : grande grille (pas 52, 11 carreaux) pendant la question, qui rapetisse au début de la réponse (pas 38, 15 carreaux) pour loger le piège C à 8 ;
     l'axe à 6 carreaux du bord, B à 4 carreaux de l'axe (2 du bord) ; f = échelle des dessins */
  const g1=T=>{ const k=douxAs90P(rampeAs90P(T,r1,.7)), s=52+(38-52)*k, x=-80, y=200+(170-200)*k, A=x+6*s; return {G:{x,y,s,cols:Math.round(571/s),rows:6},A,s,xB:A-4*s,yB:y+3*s,f:s/40}; };
  /* question 2 : pas 48, 12 carreaux ; l'axe à 6 carreaux du bord, D à 5 carreaux ; la grille remonte un peu au début de la réponse */
  const g2=T=>{ const k=douxAs90P(rampeAs90P(T,r2,.7)), s=48, x=-84, y=225+(160-225)*k, A=x+6*s; return {G:{x,y,s,cols:12,rows:5},A,s,xD:A-5*s,yD:y+3*s,f:s/40}; };
  const axe=(c,ax,G,o={})=>axeRSA(c,ax,G.y-6,ax,G.y+G.rows*G.s+6,{coul:'#69db7c',lw:G.s>50?8:6,...o});
  const dragon=(c,T,ax,y0,u,{droite=0}={})=>{ /* les drones de la moitié gauche décollent (u : 0 → 1) ; droite : l'autre moitié */
    const P=DRAGONAs90P.map(([a,b])=>[ax+a*u0,y0+b*u0]), Q=P.map(([x,y])=>[2*ax-x,y]);
    for(const [L,v] of [[P,1],[Q,droite]]){ if(v<=0) continue; c.save(); c.globalAlpha=.2*Math.min(1,u*v); c.fillStyle='#ff922b'; c.beginPath(); L.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y)); c.closePath(); c.fill(); c.globalAlpha=.35*Math.min(1,u*v); c.strokeStyle='#ffd43b'; c.lineWidth=3; c.beginPath(); L.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y)); c.stroke(); c.restore(); }
    P.forEach(([x,y],i)=>{ const w=douxAs90P(Math.max(0,Math.min(1,u*1.6-i*.03))); if(w>0) droneAs90P(c,x,y+(1-w)*(640-y),8); });
    if(droite>0) Q.forEach(([x,y])=>droneAs90P(c,x,y,8,{z:droite,coul:'#74c0fc'}));
    if(u>=1){ c.fillStyle='#e03131'; c.beginPath(); c.arc(ax-.5*u0,y0-3.6*u0,6,0,7); c.fill(); } };
  const u0=46;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'le symétrique d’un point',520,62,60,ORANGE); apprisAs90P(c,T,1,-30,200,['tout droit vers l’axe, perpendiculaire'],tA1,{taille:58,coul:'#74c0fc'});
      apprisAs90P(c,T,2,-30,350,['la même distance','de l’autre côté'],tA2,{taille:62});
      apprisAs90P(c,T,3,-30,580,['un point à la fois'],tA3,{taille:62,coul:'#ffd43b'}); }
    else if(T>=r2){ /* 5 + 5 = 10 */
      const {G:G2,A:A2,xD,yD,f}=g2(T), nt=Math.round(40*f), nd=34*f;
      cielAs90P(c,G2); axe(c,A2,G2); traitAs90P(c,xD,2*A2-xD,yD); codeFA(c,[A2,yD],[A2-30*f,yD],[A2,yD-30*f],{t:20*f});
      droneAs90P(c,xD,yD,14*f); nomAs90P(c,'D',xD,yD,{taille:nt,dx:-nd,dy:-nd}); droneAs90P(c,2*A2-xD,yD,14*f,{coul:'#74c0fc'}); nomAs90P(c,'D′',2*A2-xD,yD,{taille:nt,dx:nd,dy:-nd});
      sautsAs90P(c,xD,yD,G2.s,5,5*rampeAs90P(T,tCi,1.1),{bas:true,taille:26*f}); sautsAs90P(c,A2,yD,G2.s,5,5*rampeAs90P(T,tEnc,1),{bas:true,coul:'#4dabf7',taille:26*f});
      ligneTA(c,T,A2,70,[['5',tCi,'#ff922b'],['+',tEnc],['5',tCi2,'#4dabf7'],['=',tDix],['10',tDix,OK]],84,{maxW:500});
      if(T>=tDix){ coteAs90P(c,xD,2*A2-xD,yD-62*f,'10',{u:rampeAs90P(T,tDix,.3),taille:40}); marqueFA(c,A2,447,true,{s:44,u:rampeAs90P(T,tDix+.2,.4)}); }
      piegeTA(c,T,'A',-54,535,['seulement','jusqu’à l’axe'],LA2,tSa,tAx22,{taille:48}); piegeTA(c,T,'C',-54,658,[`0${NBSP}: un drone`,'posé sur l’axe'],tZe,tDr2,tAx23,{taille:48}); }
    else if(T>=q2){ /* D et son symétrique : combien entre les deux ? */
      const {G:G2,A:A2,xD,yD,f}=g2(T), nt=Math.round(40*f), nd=34*f;
      cielAs90P(c,G2); axe(c,A2,G2); if(T>=tD){ droneAs90P(c,xD,yD,14*f,{z:zoom(T,tD,.35)}); nomAs90P(c,'D',xD,yD,{taille:nt,dx:-nd,dy:-nd}); }
      if(T>=tC5) coteAs90P(c,xD,A2,yD+34*f,'5 carreaux',{u:rampeAs90P(T,tC5,.3),haut:false,taille:Math.round(32*f)});
      if(T>=tSyq){ droneAs90P(c,2*A2-xD,yD,14*f,{coul:'#74c0fc',z:zoom(T,tSyq,.35)}); nomAs90P(c,'D′',2*A2-xD,yD,{taille:nt,dx:nd,dy:-nd}); }
      if(T>=tEn) coteAs90P(c,xD,2*A2-xD,yD-62*f,'?',{u:rampeAs90P(T,tEn,.3),taille:46});
      if(T<tCb) et(c,T,tD,'le drone D',205,62,52,BLEU); else et(c,T,tCb,`entre les deux${NBSP}: ?`,205,62,50,ORANGE); }
    else if(T>=r1){ /* tout droit, on traverse : 4 et 4 */
      const {G:G1,A:A1,xB,yB,f}=g1(T), nt=Math.max(40,Math.round(40*f)), nd=Math.max(34,34*f);
      cielAs90P(c,G1); axe(c,A1,G1); droneAs90P(c,xB,yB,14*f); nomAs90P(c,'B',xB,yB,{taille:nt,dx:-nd,dy:-nd});
      traitAs90P(c,xB,A1+4*G1.s,yB,rampeAs90P(T,tMe,2.4)); if(T>=tMe+1) codeFA(c,[A1,yB],[A1-30*f,yB],[A1,yB-30*f],{t:20*f});
      sautsAs90P(c,xB,yB,G1.s,4,4*rampeAs90P(T,tMe,1.2),{bas:true,taille:28}); sautsAs90P(c,A1,yB,G1.s,4,4*rampeAs90P(T,tAc,1.1),{bas:true,coul:'#4dabf7',taille:28});
      if(T>=tQr){ droneAs90P(c,A1+4*G1.s,yB,14*f,{coul:'#74c0fc',z:zoom(T,tQr,.35)}); nomAs90P(c,'B′',A1+4*G1.s,yB,{taille:nt,dx:nd+2,dy:-nd}); marqueFA(c,A1+4*G1.s,445,true,{s:50,u:rampeAs90P(T,tQr+.3,.4)}); }
      if(T<tQr) et(c,T,tMe,'même distance',205,62,52,BLEU); else et(c,T,tQr,`4 carreaux${NBSP}!`,205,62,54,OK);
      if(T>=LC1){ droneAs90P(c,A1+8*G1.s,yB,14*f,{fantome:true}); marqueFA(c,A1+8*G1.s,445,false,{s:44,u:rampeAs90P(T,tHu,.4)}); }
      piegeTA(c,T,'B',-54,535,['il faut','traverser l’axe'],LB1,tTv,tAxr,{taille:48}); piegeTA(c,T,'C',-54,658,[`8${NBSP}: deux fois`,'trop loin'],LC1,tHu,tLo,{taille:48}); }
    else if(T>=q1){ /* le drone B à 4 carreaux */
      const {G:G1,A:A1,xB,yB,f}=g1(T), nt=Math.round(40*f), nd=34*f;
      cielAs90P(c,G1); axe(c,A1,G1); if(T>=tB){ droneAs90P(c,xB,yB,14*f,{z:zoom(T,tB,.35)}); nomAs90P(c,'B',xB,yB,{taille:nt,dx:-nd,dy:-nd}); }
      if(T>=tQ4) coteAs90P(c,xB,A1,yB+34*f,'4 carreaux',{u:rampeAs90P(T,tQ4,.3),haut:false,taille:Math.round(32*f)});
      if(T<tOu) et(c,T,tB,'le drone B',205,62,52,BLEU); else et(c,T,tOu,`son symétrique${NBSP}: ?`,205,62,50,ORANGE); }
    else if(T>=l3){ /* chaque drone de l'aile trouve son jumeau */
      cielAs90P(c,GL); axe(c,AL,GL); const lu=rampeAs90P(T,tDx,.8);
      if(lu>0) for(const [L,a] of [[AILE,.3],[AILE.map(([x,y])=>[2*AL-x,y]),.6*lu]]){ c.save(); c.globalAlpha=a; c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); L.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y)); c.closePath(); c.stroke(); c.restore(); }
      AILE.forEach(([x,y],i)=>{ droneAs90P(c,x,y,12); const t=tCh+i*.45; if(T>=t){ const v=rampeAs90P(T,t,.35); c.save(); c.globalAlpha=.55; c.strokeStyle='#fff3bf'; c.lineWidth=3; c.setLineDash([8,7]); c.beginPath(); c.moveTo(x,y); c.lineTo(x+(2*AL-2*x)*v,y); c.stroke(); c.restore();
        if(v>=1) droneAs90P(c,2*AL-x,y,12,{coul:lu>0?'#ffd43b':'#74c0fc',z:zoom(T,t+.35,.3)}); } });
      if(T<tDx) et(c,T,tRc,'chaque drone, son jumeau',520,62,56,BLEU); else et(c,T,tDx,'la deuxième aile s’allume',520,62,56,OK);
      if(T>=tPro&&T<tDx) et(c,T,tPro,'ses propres carreaux',520,670,50,ROSE); }
    else if(T>=l2){ /* de A, tout droit vers l'axe ; 1, 2 ; on traverse ; 1, 2 */
      cielAs90P(c,GL); axe(c,AL,GL); droneAs90P(c,xA,yA,13); nomAs90P(c,'A',xA,yA,{taille:46,dx:-38,dy:-38});
      traitAs90P(c,xA,AL,yA,rampeAs90P(T,tTo,.8)); if(T>=tTr) traitAs90P(c,AL,xA+4*GL.s,yA,rampeAs90P(T,tTr,1));
      if(T>=tPe) codeFA(c,[AL,yA],[AL-40,yA],[AL,yA-40],{t:28,u:rampeAs90P(T,tPe,.5)});
      sautsAs90P(c,xA,yA,GL.s,2,T<u2?rampeAs90P(T,u1-.25,.5):1+rampeAs90P(T,u2-.25,.5),{bas:true,taille:36});
      if(T>=v1) sautsAs90P(c,AL,yA,GL.s,2,T<v2?rampeAs90P(T,v1-.25,.5):1+rampeAs90P(T,v2-.25,.5),{bas:true,coul:'#4dabf7',taille:36});
      if(T>=tVo){ droneAs90P(c,2*AL-xA,yA,13,{coul:'#74c0fc',z:zoom(T,tVo,.35)}); nomAs90P(c,'A′',2*AL-xA,yA,{taille:46,dx:40,dy:-38}); }
      if(T<tPe) et(c,T,tPa,'tout droit vers l’axe',520,62,58,BLEU); else if(T<tVo) et(c,T,tPe,'perpendiculaire',520,62,60,ROSE); else et(c,T,tVo,'le symétrique de A',520,62,58,OK); }
    else if(T>=l1){ /* chaque drone est un point ; A à 2 carreaux de l'axe */
      cielAs90P(c,GL); axe(c,AL,GL,{u:rampeAs90P(T,l1,.6)}); if(T>=tA){ droneAs90P(c,xA,yA,13,{z:zoom(T,tA,.35)}); nomAs90P(c,'A',xA,yA,{taille:46,dx:-38,dy:-38}); }
      if(T>=tDe1) coteAs90P(c,xA,AL,yA+44,'2 carreaux',{u:rampeAs90P(T,tDe1,.3),haut:false,taille:40});
      if(T<tOu1) et(c,T,tPt,'un drone = un point',520,62,58,BLEU); else et(c,T,tOu1,`son symétrique${NBSP}: ?`,520,62,58,ORANGE); }
    else { /* l'accroche : la nuit, Yanis et ses drones */
      nuitAs90P(c,T); yanisAs90P(c,150,790,.9,T); consoleAs90P(c,330,560); dragon(c,T,800,330,rampeAs90P(T,tDro,2.2),{droite:0});
      et(c,T,finTitre+.08,'Yanis',150,62,58,BLEU); if(T<tDra) et(c,T,tDro,'drones lumineux',230,160,50,VERT); else et(c,T,tDra,'un dragon géant',800,560,52,ORANGE);
      if(T>=tPr&&T<tAu0) et(c,T,tPr,'une aile prête',300,160,50,VERT);
      if(T>=tAu0){ ecrire(c,'?',1000,300,150*Math.min(1.1,zoom(T,tAu0,.4)),'#ffd43b'); et(c,T,tAu0,'il manque l’autre aile',320,160,48,ROSE); } }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Où est son',tOu,mq1('est',2),mq1('son')),ph(`symétrique${NBSP}?`,mq1('symétrique'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['4, de l’autre côté','quatre',2],['4, du même côté','quatre',3],['8, de l’autre côté','huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('De l’autre côté,',mr1('de'),tAc,mr1('côté')),ph('à 4 carreaux',mr1('à',2),tQr,mr1('carreaux'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de carreaux entre',tCb,mq2('de',2),mq2('carreaux',2),tEn),ph(`lui et son symétrique${NBSP}?`,mq2('lui'),mq2('et'),mq2('son'),tSyq)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['5 carreaux','cinq',2],['10 carreaux','dix'],['0 carreau','zéro']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('10 carreaux',tDix,mr2('carreaux',2))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+11,'Le symétrique<br>d’un point');
  return { clips,FIN,titre:"Les drones de l'éclairagiste du ciel",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
