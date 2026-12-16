/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 20 : « Les ongles de la manucure » (micro table_5), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-5-paysage.json.
   Kenza, manucure : 1 main = 5 ongles. 3 × 5 = 15 ; 8 × 5 = la moitié de 8 × 10 = 40 ; le résultat finit par 0 ou par 5.
   Q1 : 9 mains vernies ; A 90, B 14, C 45 → C. Q2 : 25 flacons, 5 par tiroir ; A 5, B 20, C 6 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta20P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa20P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa20P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un nombre dont le DERNIER chiffre change de couleur */
function dernierTa20P(c,s,x,y,taille,coulFin,coul=CRAIE.blanc){ c.font=`800 ${taille}px "Segoe UI"`; const a=s.slice(0,-1), b=s.slice(-1), wa=c.measureText(a).width, wb=c.measureText(b).width, x0=x-(wa+wb)/2;
  if(a) ecrire(c,a,x0+wa/2,y,taille,coul); ecrire(c,b,x0+wa+wb/2,y,taille,coulFin); }
/* Une MAIN vue de dessus, 5 doigts, 5 ongles vernis : (x, yBas) le poignet, h la hauteur ; sens = 1 ou -1 (pouce à gauche ou à droite) ; lueur */
function mainTa20P(c,x,yBas,h,vernis,{peau='#e0ac69',sens=1,z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*h/118; c.scale(k*sens,k); c.lineJoin='round'; c.lineCap='round';
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-52,-122,92,128,14); c.fill(); }
  const D='rgba(80,40,10,.75)', doigt=(fx,fy,a,L,l)=>{ c.save(); c.translate(fx,fy); c.rotate(a); c.fillStyle=peau; c.strokeStyle=D; c.lineWidth=1.6; c.beginPath(); c.roundRect(-l/2,-L,l,L+8,l/2); c.fill(); c.stroke(); c.fillStyle=vernis; c.strokeStyle='#212529'; c.lineWidth=1.1; c.beginPath(); c.roundRect(-l*.35,-L-2.5,l*.7,l*1.1,l*.34); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-l*.14,-L+l*.2,l*.07,l*.25,0,0,7); c.fill(); c.restore(); };
  doigt(-19,-27,-.82,31,13.5); doigt(-17.5,-52,-.16,41,12.5); doigt(-4,-55,-.03,48,12.8); doigt(10,-53,.1,43,12.5); doigt(22,-47,.26,33,11);
  c.fillStyle=peau; c.strokeStyle=D; c.lineWidth=1.6; c.beginPath(); c.moveTo(-15,0); c.lineTo(-16,-9); c.quadraticCurveTo(-28,-22,-25,-52); c.quadraticCurveTo(-4,-64,27,-46); c.quadraticCurveTo(28,-18,17,-9); c.lineTo(16,0); c.closePath(); c.stroke(); c.fill();
  c.strokeStyle='rgba(80,40,10,.3)'; c.lineWidth=1.2; for(const [a,b] of [[-13,-47],[-3,-50],[8,-48]]){ c.beginPath(); c.moveTo(a,b); c.lineTo(a+1,b+10); c.stroke(); } c.restore(); }
/* Un FLACON de vernis : (x, yBas), h */
function flaconTa20P(c,x,yBas,h,coul,z=1){ if(z<=0) return; const k=Math.min(1.08,z); h*=k; c.save(); c.strokeStyle='#212529'; c.lineWidth=Math.max(1.5,h*.028); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-h*.11,yBas-h,h*.22,h*.5,h*.05); c.fill(); c.stroke(); c.fillStyle=coul; c.beginPath(); c.roundRect(x-h*.24,yBas-h*.54,h*.48,h*.54,h*.12); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.roundRect(x-h*.17,yBas-h*.44,h*.08,h*.32,h*.04); c.fill(); c.restore(); }
/* Un TIROIR ouvert, ses flacons debout : (x, y) le centre, w, h ; n flacons */
function tiroirTa20P(c,x,y,w,h,couls,{z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.04,z); c.scale(k,k); c.fillStyle='#f3dfc1'; c.strokeStyle='#3b2314'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h*.42,w,h*.6,8); c.fill(); c.stroke();
  couls.forEach((q,i)=>flaconTa20P(c,(i-(couls.length-1)/2)*w*.17,h*.3,h*.72,q)); c.fillStyle='#d9a066'; c.beginPath(); c.roundRect(-w*.53,h*.12,w*1.06,h*.36,8); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,h*.3,h*.07,0,7); c.fill(); c.stroke(); c.restore(); }
/* Le salon : mur rose pâle, étagère de flacons, table blanche */
function salonTa20P(c,V){ c.fillStyle='#fff0f6'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fcc2d7'; for(let x=-110;x<1200;x+=90) for(let y=30;y<520;y+=90){ c.beginPath(); c.arc(x+(y/90%2?45:0),y,5,0,7); c.fill(); }
  for(const y of [215,365]){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.rect(-80,y,370,16); c.fill(); c.stroke(); for(let i=0;i<6;i++) flaconTa20P(c,-45+i*60,y,96,V[(i*2+(y>300?3:0))%V.length]); } }

FILMS['table-5']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.325, '01-compter':6.42, '02-moitie':10.36, '03-fin':12.575, '04-question':15.325, '04b-reponse':12.46, '05-question':16.14, '05b-reponse':13.725, '06-appris':7.57, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-5'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const V=['#e03131','#f06595','#ae3ec9','#4c6ef5','#15aabf','#40c057','#fab005','#f76707','#5f3dc4'], PEAUX=['#e0ac69','#8d5524','#f1c27d','#c68642'];
  const finTitre=m0('Kenza')-.08, tMan=m0('manucure'), tLime=m0('lime'), tUne=m0('Une'), t50=m0('cinq');
  const tTrois=m1('Trois'), tc=[m1('cinq'),m1('dix'),m1('quinze')], tT2=m1('Trois',2), tFo1=m1('fois'), tC1=m1('cinq',2), t15=m1('quinze',2);
  const tHuit=m2('Huit'), tFo2=m2('fois'), tC2=m2('cinq'), tC2b=m2('Cinq',2), tMo2=m2('moitié'), tDix2=m2('dix'), tH2=m2('Huit',2), tFo2b=m2('fois',2), tDix2b=m2('dix',2), t80=m2('quatre-vingts'), t40=m2('quarante');
  const tSix3=m3('six'), tFo3=m3('fois'), tC3=m3('cinq'), t30=m3('trente'), tSe3=m3('Sept'), tFo3b=m3('fois',2), tC3b=m3('cinq',2), t35=m3('trente-cinq'), tFin=m3('finit'), tZe=m3('zéro'), tOu=m3('ou'), tC3d=m3('cinq',4);
  const t9=mq1('neuf'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tN=mr1('Neuf'), t90=mr1('quatre-vingt-dix'), tMo=mr1('moitié'), t45=mr1('quarante-cinq'), tOub=mr1('oublie'), tMoB=mr1('moitié',2), tAdd=mr1('additionne'), tCiR=mr1('cinq');
  const t25Q=mq2('vingt-cinq'), tPar=mq2('cinq'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tCi=mr2('Cinq'), tFoR=mr2('fois'), tCiR2=mr2('cinq',2), t25=mr2('vingt-cinq'), tCi3=mr2('cinq',3), tEnl=mr2('enlève'), tTab=mr2('table'), tEt=mr2('Et'), tSi=mr2('six'), tTrop=mr2('trop');
  const tA1=mA('Fois'), tA2=mA('Et'), tA0=mA('zéro'), tA5=mA('cinq',2), rep1=tN-.12, rep2=tCi-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa20P(c,T,1,-20,170,[`fois 5${NBSP}:`,'la moitié de fois 10'],tA1,{taille:80,coul:'#74c0fc'});
      apprisTa20P(c,T,2,-20,450,['le résultat finit'],tA2,{taille:80});
      ligneTA(c,T,46,555,[['par',tA0-.2,OK],['0',tA0,J],['ou par',tA0+.5,OK],['5',tA5,J]],80,{align:'left'});
      mainTa20P(c,1010,330,260,V[0],{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* 5 tiroirs de 5 flacons */
      ligneTA(c,T,205,65,[['5',tCi,OK],['×',tFoR,J],['5',tCiR2],['=',t25],['25',t25]],98,{maxW:540});
      placesTA(5,2,205,305,600,375).forEach(p=>{ const t=tCi+p.i*.25; if(T>=t) tiroirTa20P(c,p.x,p.y+2,232,116,[0,1,2,3,4].map(j=>V[(p.i*5+j)%9]),{z:zoom(T,t,.25)}); });
      piegeTA(c,T,'B',-50,548,[`25 − 5 = 20`],R2('B'),tEnl,tTab,{taille:54});
      piegeTA(c,T,'C',-50,653,[`6 × 5 = 30${NBSP}:`,'un tiroir de trop'],tEt,tSi,tTrop,{taille:44}); }
    else if(T>=q2){ /* 25 flacons à ranger, un tiroir vide */
      et(c,T,t25Q,'25 flacons',205,50,60,ORANGE);
      c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.roundRect(-85,112,580,316,18); c.fill(); c.stroke();
      if(T>=t25Q) for(let i=0;i<25;i++){ const l=i<9?0:i<17?1:2, j=i<9?i:i<17?i-9:i-17, nb=l?8:9, t=t25Q+i*.03; if(T>=t) flaconTa20P(c,205+(j-(nb-1)/2)*60+(i*37%11-5),208+l*99+(i*53%9-4),84,V[(i*4+l)%9],zoom(T,t,.25)); }
      tiroirTa20P(c,205,530,400,130,[]); et(c,T,tPar,'5 par tiroir',205,660,58,BLEU); }
    else if(T>=rep1){ /* la moitié de 9 × 10 */
      ligneTA(c,T,205,65,[['9 × 10',tN],['=',t90],['90',t90]],98,{maxW:540});
      ligneTA(c,T,205,178,[['la moitié de 90',tMo,J],['=',t45],['45',t45,OK]],92,{maxW:555});
      for(let i=0;i<9;i++) mainTa20P(c,-50+(i%5)*130+(i>4?65:0),355+Math.floor(i/5)*120,112,V[i],{peau:PEAUX[i%4]});
      piegeTA(c,T,'A',-50,550,[`90${NBSP}: c'est fois 10`],R1('A'),tOub,tMoB,{taille:50});
      piegeTA(c,T,'B',-50,655,[`9 + 5 = 14`],R1('B'),tAdd,tCiR,{taille:54}); }
    else if(T>=q1){ /* 9 mains vernies */
      ligneTA(c,T,205,62,[['9',t9],['×',t9+.4,J],['5',t9+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      for(let i=0;i<9;i++){ const t=t9+i*.08; if(T>=t) mainTa20P(c,15+(i%3)*195,308+Math.floor(i/3)*198,180,V[i],{peau:PEAUX[(i*3)%4],z:zoom(T,t,.25)}); } }
    else if(T>=l3){ /* le dernier chiffre : 0 ou 5 */
      ligneTA(c,T,440,130,[['6',tSix3],['×',tFo3,J],['5',tC3],['=',t30]],140); if(T>=t30) dernierTa20P(c,'30',810,130,140*Math.min(1.06,zoom(T,t30,.3)),J);
      ligneTA(c,T,440,320,[['7',tSe3],['×',tFo3b,J],['5',tC3b],['=',t35]],140); if(T>=t35) dernierTa20P(c,'35',810,320,140*Math.min(1.06,zoom(T,t35,.3)),J);
      ligneTA(c,T,528,560,[['ça finit par',tFin],['0',tZe,J],['ou par',tOu],['5',tC3d,J]],104,{maxW:1080}); }
    else if(T>=l2){ /* 8 × 5 : la moitié de 8 × 10 */
      ligneTA(c,T,700,90,[['8',tHuit],['×',tFo2,J],['5',tC2],['=',tC2+.3],[T>=t40?'40':'?',T>=t40?t40:tC2+.3,T>=t40?OK:RG]],124);
      mainTa20P(c,-5,370,300,V[0],{sens:-1,lueur:T>=tC2b&&T<tH2?1:0}); if(T>=tDix2) mainTa20P(c,262,370,300,V[0]); 
      if(T>=tC2b) ecrire(c,'5',-5,440,96,J); if(T>=tDix2){ c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-80,505); c.lineTo(-80,525); c.lineTo(338,525); c.lineTo(338,505); c.stroke(); ecrire(c,'10',129,592,110,B); }
      if(T>=tMo2) ecrire(c,`5${NBSP}: la moitié de 10`,740,215,64,J);
      ligneTA(c,T,740,345,[['8',tH2],['×',tFo2b,J],['10',tDix2b],['=',t80],['80',t80]],108,{maxW:720});
      chaineTA(c,T,740,610,[['80',t80],['40',t40]],{taille:130,mot:'moitié',maxW:700}); }
    else if(T>=l1){ /* 3 mains : compter de cinq en cinq */
      const n=tc.filter(t=>T>=t).length, X=i=>170+i*360;
      for(let i=0;i<3;i++){ const t=tTrois+i*.12; if(T>=t) mainTa20P(c,X(i),385,350,V[i*3],{peau:PEAUX[i],z:zoom(T,t,.25),lueur:i===n-1&&T<tT2?1:0}); if(T>=tc[i]) ecrire(c,String(5*i+5),X(i)-10,455,112*Math.min(1.08,zoom(T,tc[i],.35)),i===2?OK:B); }
      ligneTA(c,T,528,620,[['3',tT2],['×',tFo1,J],['5',tC1],['=',t15],['15',t15,OK]],132); }
    else { /* l'accroche : le salon */
      salonTa20P(c,V); persoTa20P(c,470,775,1.08,{haut:'#f06595',bas:'#495057',peau:'#c68642',cheveux:'#212529',coupe:'long',brasG:[[-104,-290],[-66,-226]],brasD:[[112,-290],[158+Math.sin(T*8)*8,-246]]});
      c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=5; c.beginPath(); c.roundRect(130,560,1080,240,20); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.beginPath(); c.roundRect(690,535,330,36,18); c.fill(); c.stroke();
      mainTa20P(c,860,556,300,V[0],{peau:'#f1c27d',lueur:T>=tUne?1:0}); /* la lime sur un ongle */
      const d=Math.sin(T*8)*8; c.save(); c.translate(640+d,509); c.rotate(-.62); c.fillStyle='#ffd43b'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.roundRect(-14,-9,150,18,9); c.fill(); c.stroke(); c.restore(); c.fillStyle='#c68642'; c.beginPath(); c.arc(641+d,509,17,0,7); c.fill();
      flaconTa20P(c,230,558,130,V[2]); flaconTa20P(c,1070,558,130,V[4]);
      et(c,T,finTitre+.08,'Kenza',480,65,62,BLEU); et(c,T,tMan,'manucure',830,65,62,VERT); if(T<tUne) et(c,T,tLime,'elle lime les ongles',690,655,56,ORANGE); et(c,T,tUne,T>=t50?'1 main = 5 ongles':'1 main',690,655,66,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`d'ongles${NBSP}?`,mq1("d'ongles"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['90','quatre-vingt-dix'],['14','quatorze'],['45','quarante-cinq']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`45${NBSP}ongles`,t45)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien de tiroirs',tComb2,mq2('de'),mq2('tiroirs')),ph(`remplit-elle${NBSP}?`,mq2('remplit-elle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['5','cinq',2],['20','vingt'],['6','six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`5${NBSP}tiroirs`,tCi3)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t40+.8,'La table<br>de 5');
  return { clips,FIN,titre:"Les ongles de la manucure",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
