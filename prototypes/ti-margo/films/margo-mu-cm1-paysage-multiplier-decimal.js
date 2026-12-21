/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 43 : « Les pistes de la monitrice de ski » (micro multiplication_decimale_posee), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplier-decimal-paysage.json.
   Agathe, monitrice de ski. 2,4 × 3 : 24 × 3 = 72, puis 7,2 km (un chiffre après la virgule) ; 2 × 3 = 6, c'est possible.
   Q1 : 1,35 × 4 = 5,4 ; A 54, B 5,4, C 540 → B. Q2 : 2,75 × 6 = 16,50 ; A 16,50 €, B 165 €, C 12,20 € → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu43P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu43P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu43P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu43P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu43P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu43P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu43P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu43P(i) */
const mineMu43P=i=>({haut:HAUTSMu43P[(i*3)%7],peau:PEAUXMu43P[(i*2)%5],cheveux:CHEVMu43P[(i*4+1)%5]});
/* Le CASQUE de ski et les lunettes, sur la tête d'une personne de persoMu43P (repère de la personne) */
function casqueSkiMu43P(c,coul){ c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-48,-462); c.quadraticCurveTo(-54,-526,0,-528); c.quadraticCurveTo(54,-526,48,-462); c.lineTo(36,-484); c.lineTo(-36,-484); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffa94d'; c.beginPath(); c.roundRect(-36,-506,72,25,11); c.fill(); c.stroke(); }
/* Agathe : combinaison rouge, casque blanc, bâtons ; skis = true pour la voir en entier sur ses skis */
function agatheMu43P(c,x,yBas,s,{skis=false,...o}={}){ if(skis){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#1c7ed6'; c.lineWidth=17; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*18,-28); c.lineTo(g*62,34); c.stroke(); } c.restore(); }
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; if(skis) for(const g of [-1,1]){ c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(g*104,-330); c.lineTo(g*142,-24); c.stroke(); c.lineWidth=6; c.beginPath(); c.ellipse(g*139,-46,20,7,0,0,7); c.stroke(); } c.restore();
  persoMu43P(c,x,yBas,s,{haut:'#e03131',bas:'#e03131',peau:'#f1c27d',cheveux:'#b5651d',coupe:'long',bottes:'#343a40',brasG:[[-104,-266],[-106,-318]],brasD:[[104,-266],[106,-318]],...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#fff'; c.lineWidth=9; c.beginPath(); c.moveTo(-60,-300); c.lineTo(60,-300); c.stroke(); c.lineWidth=5; c.beginPath(); c.moveTo(0,-396); c.lineTo(0,-200); c.stroke(); casqueSkiMu43P(c,'#f8f9fa'); c.restore(); }
/* Un ENFANT en chasse-neige, de face : (x, yBas), s */
function eleveSkiMu43P(c,x,yBas,s,coul,casque,i){ const m=mineMu43P(i); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#5f3dc4'; c.lineWidth=20; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*8,16); c.lineTo(g*92,-54); c.stroke(); } c.restore(); persoMu43P(c,x,yBas,s,{haut:coul,bas:'#495057',peau:m.peau,cheveux:m.cheveux,bottes:'#212529',brasG:[[-104,-310],[-128,-252]],brasD:[[104,-310],[128,-252]]}); c.save(); c.translate(x,yBas); c.scale(s,s); casqueSkiMu43P(c,casque); c.restore(); }
function sapinMu43P(c,x,yBas,h){ c.fillStyle='#7a5230'; c.fillRect(x-h*.05,yBas-h*.16,h*.1,h*.16); for(let i=0;i<3;i++){ c.fillStyle='#2b8a3e'; const y=yBas-h*(.14+i*.26), w=h*(.34-i*.08); c.beginPath(); c.moveTo(x-w,y); c.lineTo(x,y-h*.4); c.lineTo(x+w,y); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*.36,y-h*.255); c.lineTo(x,y-h*.4); c.lineTo(x+w*.36,y-h*.255); c.closePath(); c.fill(); } }
/* Une PISTE vue de loin, dans un cadre (x0, y0, w, h) : la montagne, la piste bleue ; u = où en est la petite skieuse (0 en haut, 1 en bas) */
function pisteSkiMu43P(c,x0,y0,w,h,u,coul='#1c7ed6'){ c.save(); c.beginPath(); c.roundRect(x0,y0,w,h,18); c.clip(); c.fillStyle='#a5d8ff'; c.fillRect(x0,y0,w,h); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x0+w*.88,y0+h*.16,h*.09,0,7); c.fill(); const P=(a,b)=>[x0+w*a,y0+h*b];
  c.fillStyle='#dbe4ff'; c.beginPath(); c.moveTo(...P(-.1,1)); c.lineTo(...P(.12,.42)); c.lineTo(...P(.36,.9)); c.lineTo(...P(.8,.36)); c.lineTo(...P(1.1,.9)); c.lineTo(...P(1.1,1)); c.closePath(); c.fill(); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(...P(-.1,1.05)); c.lineTo(...P(.46,.1)); c.lineTo(...P(1.12,1.05)); c.closePath(); c.fill(); c.stroke();
  const f=t=>[x0+w*(.47+t*.06+Math.sin(t*Math.PI*2.5)*.17*(.25+t)),y0+h*(.2+t*.7)]; c.strokeStyle=coul; c.lineWidth=h*.035; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); for(let i=0;i<=40;i++){ const p=f(i/40); i?c.lineTo(...p):c.moveTo(...p); } c.stroke(); for(const [a,b,k] of [[.2,.94,.2],[.12,.98,.16],[.82,.95,.2],[.91,.99,.17]]) sapinMu43P(c,...P(a,b),h*k*1.3);
  if(u!=null){ const [a,b]=f(Math.max(0,Math.min(1,u))), r=h*.04; c.strokeStyle='#212529'; c.lineWidth=r*.45; c.beginPath(); c.moveTo(a-r*1.6,b+r*.5); c.lineTo(a+r*1.6,b+r*1.1); c.stroke(); c.strokeStyle='#e03131'; c.lineWidth=r*1.1; c.beginPath(); c.moveTo(a,b+r*.3); c.lineTo(a,b-r*1.4); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(a,b-r*2.5,r*.85,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Une TASSE de chocolat chaud : (x, yBas), w */
function chocoMu43P(c,T,x,yBas,w,z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*.86; c.save(); c.translate(x,yBas); c.scale(k,k); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=w*.06; c.lineCap='round'; for(const d of [-.18,.14]){ c.beginPath(); for(let i=0;i<=8;i++){ const yy=-h-w*.16-i*w*.05, xx=d*w+Math.sin(T*1.8+i*.7+d*9)*w*.045; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } c.strokeStyle='#c2255c'; c.lineWidth=w*.11; c.beginPath(); c.arc(w*.46,-h*.52,w*.19,-1.4,1.4); c.stroke(); c.fillStyle='#f06595'; c.strokeStyle='#a61e4d'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,[4,4,w*.2,w*.2]); c.fill(); c.stroke(); c.fillStyle='#6b3f1d'; c.beginPath(); c.ellipse(0,-h,w*.5,w*.12,0,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.ellipse(-w*.12,-h-w*.02,w*.17,w*.075,0,0,7); c.ellipse(w*.14,-h+w*.01,w*.14,w*.06,0,0,7); c.fill(); c.restore(); }
/* Un DÉCIMAL dont les chiffres après la virgule sont soulignés : (cx, y) le centre ; tU = l'instant du trait orange */
function decimMu43P(c,T,cx,y,ent,dec,taille,t,tU,coul=CRAIE.blanc){ if(T<t) return; c.font=`800 ${taille}px "Segoe UI"`; const m=s=>c.measureText(s).width, a=m(ent), v=m(','), b=m(dec), x0=cx-(a+v+b)/2, k=Math.min(1.05,zoom(T,t,.35)); ecrire(c,ent,x0+a/2,y,taille*k,coul); ecrire(c,',',x0+a+v/2,y,taille*k,ROUGE_MU); ecrire(c,dec,x0+a+v+b/2,y,taille*k,coul);
  if(T>=tU){ const u=Math.min(1,(T-tU)/.4); c.strokeStyle=CRAIE.ret; c.lineWidth=taille*.075; c.lineCap='round'; c.beginPath(); c.moveTo(x0+a+v+6,y+taille*.56); c.lineTo(x0+a+v+6+(b-12)*u,y+taille*.56); c.stroke(); } }
/* La MONTAGNE enneigée */
function neigeMu43P(c){ c.fillStyle='#74c0fc'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffe066'; c.beginPath(); c.arc(520,96,56,0,7); c.fill(); c.fillStyle='#dbe4ff'; c.beginPath(); c.moveTo(-140,480); c.lineTo(60,250); c.lineTo(300,440); c.lineTo(640,170); c.lineTo(900,400); c.lineTo(1040,270); c.lineTo(1200,420); c.lineTo(1200,560); c.lineTo(-140,560); c.closePath(); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(-140,560); c.quadraticCurveTo(300,520,620,420); c.quadraticCurveTo(900,340,1200,330); c.lineTo(1200,800); c.lineTo(-140,800); c.closePath(); c.fill(); c.strokeStyle='#d0ebff'; c.lineWidth=9; c.lineCap='round'; for(const d of [0,46]){ c.beginPath(); c.moveTo(1180,372+d); c.quadraticCurveTo(820,430+d,700,560+d); c.quadraticCurveTo(620,650+d,420,730+d); c.stroke(); } for(const [x,y,h] of [[-50,590,190],[70,610,150],[560,432,110]]) sapinMu43P(c,x,y,h); }

FILMS['multiplier-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.945, '01-sans-virgule':10.66, '02-remettre':7.81, '03-possible':14.115, '04-question':19.275, '04b-reponse':20.88, '05-question':21.8, '05b-reponse':15.37, '06-appris':10.405, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplier-decimal'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Agathe')-.08, tMo=m0('monitrice'), tEn=m0('enfants'), tGl=m0('glisser'), tTo=m0('tourner'), tFr=m0('freiner'), tPi=m0('pistes');
  const t24=m1('deux'), t3=m1('trois'), tMu=m1('multiplie'), tSa=m1('sans'), p24=m1('vingt-quatre'), p3=m1('trois',2), p72=m1('soixante-douze');
  const n24=m2('Deux'), u1=m2('un'), tRe=m2('résultat'), tAu=m2('aussi'), n72=m2('sept'), nk=m2('kilomètres');
  const e24=m3('Deux'), eP=m3('un'), e2=m3('deux',2), f2=m3('Deux',3), ff=m3('fois'), f3=m3('trois'), f6=m3('six'), g72=m3('sept'), gP=m3('un',2), h72=m3('Soixante-douze'), hT=m3('trop');
  const t135=mq1("d'un"), t4Q=mq1('quatre'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), a135=mr1('Cent'), aF=mr1('fois'), a4=mr1('quatre'), a540=mr1('cinq'), aD=mr1('Deux'), a5=mr1('cinq',2), a54=mr1('cinq',3), aRe=mr1('remet'), aUn=mr1("qu'un"), cOu=mr1('oublie'), cIm=mr1('impossible'), c540=mr1('cinq',4);
  const tCh=mq2('chocolat'), t6Q=mq2('six'), t275=mq2('deux'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), b275=mr2('Deux'), bF=mr2('fois'), b6=mr2('six'), b1650=mr2('mille'), bD=mr2('Deux',2), b16=mr2('seize'), bRe=mr2('remet'), bUn=mr2("qu'un"), dOu=mr2('oublie'), dRe=mr2('retenues');
  const tA1=mA('multiplie'), tA2=mA('remets'), tA3=mA("j'arrondis"), rep1=a135-.12, rep2=b275-.12;
  const COUL=['#fcc419','#4dabf7','#69db7c','#ffa94d','#9775fa','#ff8787'];
  const tous=(s,t)=>{ const o={}; [...s].reverse().forEach((_,i)=>{ o['udcm'[i]]=t; }); return o; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un décimal × un entier',520,62,58,ORANGE); apprisMu43P(c,T,1,-30,195,['je multiplie sans la virgule'],tA1,{taille:68,coul:'#74c0fc'});
      apprisMu43P(c,T,2,-30,335,['je remets autant de chiffres','après la virgule'],tA2,{taille:68}); apprisMu43P(c,T,3,-30,580,[`j'arrondis${NBSP}: 2,4 ≈ 2`],tA3,{taille:68,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 275 × 6 = 1 650, puis 16,50 */
      if(T<R2('B')-.12){ poseeCA(c,T,330,112,['275','6'],{taille:96,signe:'×',retenues:[{r:'d',t:b1650,v:3},{r:'c',t:b1650,v:4}],res:'1650',tRes:tous('1650',b1650)});
        et(c,T,bD,'2 chiffres après la virgule',205,470,40,ORANGE); if(T>=bD) decimMu43P(c,T,36,600,'2','75',92,bD+.2,bD+.7); if(T>=b16){ ecrire(c,'→',180,600,70,J); decimMu43P(c,T,366,600,'16','50',104,b16,b16+.5,OK); } }
      else { ligneTA(c,T,205,66,[['275',rep2],['×',rep2,J],['6',rep2],['=',rep2],[`1${NBSP}650`,rep2]],84,{maxW:550}); ligneTA(c,T,205,182,[['2,75',rep2],['×',rep2,J],['6',rep2],['=',rep2],['16,50',rep2,OK]],92,{maxW:550}); et(c,T,rep2,'2 chiffres après la virgule',205,282,40,ORANGE);
        piegeTA(c,T,'B',-54,430,['1 seul chiffre','après la virgule'],R2('B'),bRe,bUn+.5,{taille:54}); piegeTA(c,T,'C',-54,600,['retenues oubliées'],R2('C'),dOu,dRe+.3,{taille:54}); } }
    else if(T>=q2){ /* 6 chocolats à 2,75 € */
      et(c,T,tCh,'chocolat chaud',205,52,50,ROSE); if(T<t6Q) chocoMu43P(c,T,205,476,230,zoom(T,q2,.3)); for(let i=0;i<6;i++){ const t=t6Q+i*.09, x=26+(i%3)*182, y=Math.floor(i/3); if(T>=t){ chocoMu43P(c,T,x+38,240+y*166,74,zoom(T,t,.25)); busteMu43P(c,x-52,190+y*166,28,{...mineMu43P(i),z:zoom(T,t,.25)}); } }
      et(c,T,t6Q+.8,'6 enfants',355,470,50,BLEU); et(c,T,t275,`2,75${NBSP}€`,355,570,64,VERT); et(c,T,t275+.6,'un chocolat',355,668,46,VERT); agatheMu43P(c,28,1044,1,{brasG:[[-98,-350],[-92,-408]],brasD:[[98,-350],[92,-408]]}); }
    else if(T>=rep1){ /* 135 × 4 = 540, puis 5,40 */
      if(T<R1('A')-.12){ poseeCA(c,T,330,112,['135','4'],{taille:96,signe:'×',retenues:[{r:'d',t:a540,v:2},{r:'c',t:a540,v:1}],res:'540',tRes:tous('540',a540)});
        et(c,T,aD,'2 chiffres après la virgule',205,470,40,ORANGE); if(T<a54-.1){ if(T>=aD) decimMu43P(c,T,46,600,'1','35',100,aD+.2,aD+.7); if(T>=a5){ ecrire(c,'→',206,600,74,J); decimMu43P(c,T,366,600,'5','40',112,a5,a5+.5,OK); } } else ligneTA(c,T,205,600,[['5,40',a54-1],['=',a54-.1,J],['5,4 km',a54,OK]],108,{maxW:550}); }
      else { ligneTA(c,T,205,66,[['135',rep1],['×',rep1,J],['4',rep1],['=',rep1],['540',rep1]],92,{maxW:550}); ligneTA(c,T,205,182,[['1,35',rep1],['×',rep1,J],['4',rep1],['=',rep1],['5,40',rep1,OK]],92,{maxW:550}); et(c,T,rep1,'2 chiffres après la virgule',205,282,40,ORANGE);
        piegeTA(c,T,'A',-54,430,['1 seul chiffre','après la virgule'],R1('A'),aRe,aUn+.5,{taille:54}); piegeTA(c,T,'C',-54,600,['virgule oubliée',...(T>=c540?[T>=cIm?`540 km${NBSP}: impossible${NBSP}!`:'540 km']:[])],R1('C'),cOu,cOu+.8,{taille:50}); } }
    else if(T>=q1){ /* une petite piste de 1,35 km, 4 descentes */
      ligneTA(c,T,205,62,[['1,35',t135],['×',t4Q-.15,J],['4',t4Q],['=',tComb],['?',tComb+.1,J]],108,{maxW:550}); pisteSkiMu43P(c,-80,128,570,300,((T-q1)*.22)%1.15,'#2b8a3e'); et(c,T,t135+.5,'1,35 km',352,498,56,BLEU); et(c,T,t4Q+.3,'4 descentes',345,604,50,ORANGE); agatheMu43P(c,28,1044,1,{brasG:[[-98,-350],[-92,-408]],brasD:[[98,-350],[92,-408]]}); }
    else if(T>=l3){ /* 7,2 : est-ce possible ? */
      if(T<e24-.1){ ligneTA(c,T,520,250,[['2,4',l3-1],['×',l3-1,J],['3',l3-1],['=',l3-1],['7,2 km',l3-1]],140); et(c,T,l3+.3,`est-ce possible${NBSP}?`,520,450,72,ORANGE,1); }
      else { ligneTA(c,T,520,80,[['2,4',e24],['≈',eP,J],['2',e2]],128); ligneTA(c,T,520,220,[['2',f2],['×',ff,J],['3',f3],['=',f6-.05],['6',f6]],128); ligneTA(c,T,520,385,[['7,2 km',g72,OK]],150); et(c,T,gP,`un peu plus que 6${NBSP}: possible${NBSP}!`,520,510,52,VERT);
        const X=ligneTA(c,T,520,640,[['72 km',h72,'#ff8787'],[`: beaucoup trop${NBSP}!`,hT-.4,'#ff8787']],84); if(T>=hT) barreTA(c,X[0][0]-10,672,X[0][1]+10,606,(T-hT)/.4,10); } }
    else if(T>=l2){ /* je remets la virgule */
      decimMu43P(c,T,170,130,'2','4',190,n24,u1); if(T>=n24+.2&&T<l3) ecrire(c,'× 3',462,136,110,J); et(c,T,u1,'1 chiffre après la virgule',215,318,44,ORANGE); if(T>=tRe){ c.strokeStyle=c.fillStyle=J; c.lineWidth=10; c.lineCap='round'; const u=Math.min(1,(T-tRe)/.5); c.beginPath(); c.moveTo(584,130); c.lineTo(584+66*u,130); c.stroke(); if(u===1){ c.beginPath(); c.moveTo(690,130); c.lineTo(652,106); c.lineTo(652,154); c.closePath(); c.fill(); } }
      if(T>=tRe&&T<n72) ecrire(c,'72',860,130,190*Math.min(1.04,zoom(T,tRe,.3)),B); decimMu43P(c,T,860,130,'7','2',190,n72,n72+.6,OK); et(c,T,tAu,'1 chiffre aussi',860,318,52,ORANGE);
      ligneTA(c,T,520,500,[['2,4',n72-.2],['×',n72-.15,J],['3',n72-.1],['=',n72],['7,2 km',n72+.3,OK]],140,{maxW:1080}); }
    else if(T>=l1){ /* 2,4 × 3 : d'abord sans la virgule */
      pisteSkiMu43P(c,-80,28,560,450,T<t3?0:((T-t3)*.34)%1.12); et(c,T,t24,`piste${NBSP}: 2,4 km`,200,542,60,BLEU); et(c,T,t3,'3 descentes',200,650,60,ORANGE); ligneTA(c,T,815,80,[['2,4',t24],['×',t3-.1,J],['3',t3]],130); et(c,T,tSa,'sans la virgule',815,195,54,ORANGE);
      if(T>=p24) poseeCA(c,T,880,368,['24','3'],{taille:112,signe:'×',tNb:[p24,p3],retenues:[{r:'d',t:p72,v:1}],res:'72',tRes:{u:p72,d:p72+.2}}); }
    else { /* l'accroche : la piste */
      neigeMu43P(c); [[1040,452,.4,'#4dabf7','#fcc419'],[925,492,.45,'#69db7c','#1c7ed6'],[795,550,.5,'#ffa94d','#5f3dc4']].forEach(([x,y,s,a,b],i)=>eleveSkiMu43P(c,x+Math.sin(T*1.4+i)*7,y,s,a,b,i)); agatheMu43P(c,452+Math.sin(T*1.4)*8,666,1,{skis:true});
      et(c,T,finTitre+.08,'Agathe',40,62,58,BLEU); et(c,T,tMo,'monitrice de ski',124,160,48,VERT); if(T<tPi){ et(c,T,tGl,'glisser',16,254,44,ORANGE); et(c,T,tTo,'tourner',226,254,44,ROSE); et(c,T,tFr,'freiner',16,346,44,VERT); } else et(c,T,tPi,'elle descend',64,254,44,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de kilomètres${NBSP}?`,mq1('de'),mq1('kilomètres'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['54','cinquante-quatre'],['5,4','cinq'],['540','cinq',2]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`5,4${NBSP}kilomètres`,a54)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien',tComb2),ph(`paie-t-elle${NBSP}?`,mq2('paie-t-elle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`16,50${NBSP}€`,'seize'],[`165${NBSP}€`,'cent'],[`12,20${NBSP}€`,'douze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`16,50${NBSP}euros`,b16)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,nk+.6,'2,4 × 3<br>et la virgule ?');
  return { clips,FIN,titre:"Les pistes de la monitrice de ski",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
