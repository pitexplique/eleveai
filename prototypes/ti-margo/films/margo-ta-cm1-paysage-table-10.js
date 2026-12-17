/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 25 : « Les pansements de la secouriste » (micro table_10), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-10-paysage.json.
   Ludivine, secouriste : 1 boîte = 10 pansements. 4 × 10 = 4 dizaines = 40 ; 7 × 10 : le 7 passe des unités aux dizaines ; 60 = 6 dizaines.
   Q1 : 9 boîtes ; A 90, B 19, C 80 → A. Q2 : 80 bandes, 10 par carton ; A 70, B 8, C 9 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta25P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa25P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa25P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un PANSEMENT debout : (x, y) le centre, w, h ; rot */
function pansementTa25P(c,x,y,w,h,rot=0,coul='#f3c08a'){ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle=coul; c.strokeStyle='#9c6234'; c.lineWidth=Math.max(1.2,w*.07); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w/2); c.fill(); c.stroke(); c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(-w*.36,-h*.2,w*.72,h*.4,w*.1); c.fill(); c.stroke();
  c.fillStyle='#9c6234'; for(const sg of [-1,1]) for(const k of [-.18,.18]){ c.beginPath(); c.arc(k*w,sg*h*.33,Math.max(.8,w*.06),0,7); c.fill(); } c.restore(); }
/* Une BOÎTE ouverte de 10 pansements (2 rangées de 5) : (x, y) le centre, w, h */
function boiteTa25P(c,x,y,w,h,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.05,z); c.scale(k,k); const e=Math.max(3,w*.022);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.85*lueur})`; c.beginPath(); c.roundRect(-w/2-11,-h/2-11,w+22,h+22,20); c.fill(); }
  c.fillStyle='#1098ad'; c.strokeStyle='#0b4f5c'; c.lineWidth=e; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.06); c.fill(); c.stroke(); c.fillStyle='#e3fafc'; c.beginPath(); c.roundRect(-w/2+e*2.2,-h/2+e*2.2,w-e*4.4,h-e*4.4,w*.035); c.fill(); c.stroke();
  const p=(w-e*7)/5, ph=(h-e*6)/2; for(let i=0;i<10;i++) pansementTa25P(c,(i%5-2)*p,(Math.floor(i/5)-.5)*ph,Math.min(p*.7,ph*.5),ph*.86); c.restore(); }
/* Une BANDE roulée, vue de bout : (x, y), r */
function bandeTa25P(c,x,y,r){ c.save(); c.fillStyle='#fff9ef'; c.strokeStyle='#8d7b68'; c.lineWidth=Math.max(1.4,r*.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.lineWidth=Math.max(1.1,r*.09); c.beginPath(); c.arc(x,y,r*.6,.4,6.1); c.stroke(); c.beginPath(); c.arc(x,y,r*.25,0,7); c.stroke(); c.restore(); }
/* Un CARTON ouvert, vu de dessus : (x, y) le centre, w, h ; n bandes, 5 par rangée */
function cartonTa25P(c,x,y,w,h,{n=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.05,z); c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#6b3f17'; c.lineWidth=Math.max(2.5,w*.018); const f=h*.15;
  c.fillStyle='#d9a066'; c.beginPath(); c.moveTo(-w/2,-h/2+f); c.lineTo(-w/2+f,-h/2); c.lineTo(w/2-f,-h/2); c.lineTo(w/2,-h/2+f); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-w/2,h/2-f); c.lineTo(-w/2+f,h/2); c.lineTo(w/2-f,h/2); c.lineTo(w/2,h/2-f); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(-w/2,-h/2+f,w,h-2*f); c.strokeRect(-w/2,-h/2+f,w,h-2*f); const p=w*.95/5; for(let i=0;i<n;i++) bandeTa25P(c,(i%5-2)*p,(Math.floor(i/5)-.5)*p*1.06,p*.45); c.restore(); }
/* Ludivine, la secouriste : gilet orange à bandes claires, queue de cheval */
function ludivineTa25P(c,x,yBas,s,o={}){ persoTa25P(c,x,yBas,s,{haut:'#f76707',bas:'#1b3a5c',peau:'#8d5524',cheveux:'#2b1404',coupe:'chignon',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#f1f3f5'; c.fillRect(-62,-296,124,15); c.fillRect(-62,-256,124,15); c.fillRect(-40,-402,13,106); c.fillRect(27,-402,13,106); c.restore(); }
/* Le SAC de secours, ouvert, derrière les boîtes */
function sacTa25P(c,x,y,w,h){ c.save(); c.strokeStyle='#8f1d1d'; c.lineWidth=13; c.beginPath(); c.roundRect(x-72,y-h/2-22,144,60,24); c.stroke(); c.fillStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,36); c.fill(); c.stroke(); c.fillStyle='#a51d1d'; c.beginPath(); c.roundRect(x-w/2+12,y-h/2+12,w-24,h-24,26); c.fill(); c.restore(); }
/* Le bord du terrain : ciel, herbe, ligne blanche, tente */
function stadeTa25P(c){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#8ce99a'; c.fillRect(-140,420,1340,60); c.fillStyle='#69b34c'; c.fillRect(-140,470,1340,400); c.fillStyle='#f8f9fa'; c.fillRect(-140,486,1340,10);
  c.lineJoin='round'; c.strokeStyle='#adb5bd'; c.lineWidth=12; c.beginPath(); c.moveTo(620,250); c.lineTo(620,590); c.moveTo(1080,250); c.lineTo(1080,590); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(632,262,436,310); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(580,262); c.lineTo(850,128); c.lineTo(1120,262); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(580,262); for(let i=0;i<9;i++){ c.quadraticCurveTo(610+i*60,306,640+i*60,262); } c.closePath(); c.fill(); c.stroke(); }
/* Un JOUEUR assis sur un banc, un pansement au genou si posé */
function joueurAssisTa25P(c,x,yBas,pose){ c.save(); c.translate(x,yBas); c.lineCap='round'; c.lineJoin='round'; c.fillStyle='#b5763a'; c.strokeStyle='#4a2508'; c.lineWidth=5; c.beginPath(); c.roundRect(-120,-128,250,24,8); c.fill(); c.stroke(); c.lineWidth=14; c.beginPath(); c.moveTo(-98,-100); c.lineTo(-98,0); c.moveTo(108,-100); c.lineTo(108,0); c.stroke();
  c.save(); c.translate(0,72); c.beginPath(); c.rect(-220,-600,440,402); c.clip(); persoTa25P(c,0,0,1,{haut:'#4263eb',bas:'#fff',peau:'#e0ac69',cheveux:'#5c3213',brasG:[[-88,-290],[-70,-228]],brasD:[[88,-290],[70,-228]]}); c.restore();
  for(const sg of [-1,1]){ c.strokeStyle='#f8f9fa'; c.lineWidth=46; c.beginPath(); c.moveTo(sg*22,-138); c.lineTo(sg*44,-132); c.stroke(); c.strokeStyle='#e0ac69'; c.lineWidth=32; c.beginPath(); c.moveTo(sg*50,-130); c.lineTo(sg*62,-112); c.lineTo(sg*62,-70); c.stroke(); c.strokeStyle='#4263eb'; c.lineWidth=32; c.beginPath(); c.moveTo(sg*62,-66); c.lineTo(sg*62,-34); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(sg*62-27,-28,54,28,10); c.fill(); }
  if(pose) pansementTa25P(c,-62,-104,24,58,1.2,'#ffe066'); else { c.strokeStyle='#e03131'; c.lineWidth=5; c.beginPath(); c.moveTo(-72,-112); c.lineTo(-54,-100); c.moveTo(-72,-100); c.lineTo(-56,-90); c.stroke(); } c.restore(); }
/* Ludivine à genoux : (x, yBas) le sol ; la main droite va vers le genou du joueur */
function ludivineGenouxTa25P(c,x,yBas,o){ c.save(); c.translate(x,yBas); c.save(); c.translate(0,124); c.beginPath(); c.rect(-260,-640,560,440); c.clip(); ludivineTa25P(c,0,0,1,o); c.restore(); c.strokeStyle='#1b3a5c'; c.lineCap='round'; c.lineWidth=46; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*22,-66); c.lineTo(sg*44,-26); c.stroke(); } c.fillStyle='#212529'; c.beginPath(); c.roundRect(-112,-26,50,26,10); c.fill(); c.restore(); }
/* Le tableau DIZAINES / UNITÉS : (x, y) le centre des cases, w une case, h */
function tabDUTa25P(c,x,y,w,h){ c.save(); c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x-w,y-h/2,2*w,h); c.strokeStyle='#fff'; c.lineWidth=6; c.strokeRect(x-w,y-h/2-84,2*w,h+84); c.beginPath(); c.moveTo(x-w,y-h/2); c.lineTo(x+w,y-h/2); c.moveTo(x,y-h/2-84); c.lineTo(x,y+h/2); c.stroke(); ecrire(c,'dizaines',x-w/2,y-h/2-42,58,CRAIE.r1); ecrire(c,'unités',x+w/2,y-h/2-42,58,CRAIE.r0); c.restore(); }

FILMS['table-10']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.415, '01-compter':9.11, '02-rang':11.33, '03-envers':8.49, '04-question':16.465, '04b-reponse':10.005, '05-question':16.155, '05b-reponse':12.315, '06-appris':8.015, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-10'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Ludivine')-.08, tSec=m0('secouriste'), tMat=m0('pendant'), tSoi=m0('soigne'), tDans=m0('Dans'), t100=m0('dix');
  const tQ=m1('Quatre'), tc=[m1('dix'),m1('vingt'),m1('trente'),m1('quarante')], tQ2=m1('Quatre',2), tFo1=m1('fois'), tD1=m1('dix',2), tQd=m1('quatre',3), tDz1=m1('dizaines'), t40=m1('quarante',2);
  const t7=m2('Sept'), tFo2=m2('fois'), tD2=m2('dix'), t7u=m2('Sept',2), tUni=m2('unités'), tDev=m2('deviennent'), t7d=m2('sept',3), tDz2=m2('dizaines'), tPas=m2('passe'), tZ=m2('zéro'), t70=m2('soixante-dix');
  const t60=m3('Soixante'), t6d=m3('six'), tDz3=m3('dizaines'), t60b=m3('Soixante',2), t6b=m3('six',2), tBo3=m3('boîtes');
  const t9Q=mq1('neuf'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tN=mr1('Neuf'), tF=mr1('fois'), tD=mr1('dix'), tN2=mr1('neuf',2), tDz=mr1('dizaines'), t90=mr1('quatre-vingt-dix'), tAdd=mr1('additionne'), tD3=mr1('dix',2), tOub=mr1('oublie'), tBoi=mr1('boîte');
  const t80Q=mq2('quatre-vingts'), t10Q=mq2('dix'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), t80=mr2('Quatre-vingts'), tH=mr2('huit'), tDzR=mr2('dizaines'), tH2=mr2('huit',2), tEnl=mr2('enlève'), tLieu=mr2('lieu'), tEt=mr2('Et'), tNe=mr2('neuf'), t90b=mr2('quatre-vingt-dix');
  const tA1=mA('Fois'), tAd=mA('deviennent'), tA2=mA('Et'), tA80=mA('quatre-vingts'), tA8=mA('huit'), tA8b=mA('huit',2), rep1=tN-.12, rep2=t80-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa25P(c,T,1,-20,130,[`fois 10${NBSP}: les unités`,'deviennent des dizaines'],tA1,{taille:82,coul:'#74c0fc'});
      apprisTa25P(c,T,2,-20,385,['80 = 8 dizaines'],tA8-.2,{taille:92});
      ligneTA(c,T,46,565,[['80',tA8b-.2],['=',tA8b-.1],['8',tA8b,OK],['×',tA8b+.35,J],['10',tA8b+.6]],112,{align:'left'}); boiteTa25P(c,935,545,330,235); }
    else if(T>=rep2){ /* 8 cartons de 10 bandes */
      ligneTA(c,T,200,55,[['80',t80],['=',tH-.1],['8',tH,OK],['dizaines',tDzR,CRAIE.r1]],92,{maxW:560});
      ligneTA(c,T,200,160,[['8',tH2,OK],['×',tH2+.1,J],['10',tH2+.2],['=',tH2+.3],['80',tH2+.3]],100,{maxW:540});
      for(let i=0;i<8;i++){ const t=tH+i*.1; if(T>=t) cartonTa25P(c,200+(i%4-1.5)*146,288+Math.floor(i/4)*134,128,114,{n:10,z:zoom(T,t,.25)}); }
      piegeTA(c,T,'A',-50,545,[`80 − 10 = 70`],R2('A'),tEnl,tLieu,{taille:56});
      piegeTA(c,T,'C',-50,648,[`9 × 10 = 90${NBSP}:`,'un carton de trop'],tEt,tNe,t90b,{taille:46}); }
    else if(T>=q2){ /* le tas de 80 bandes : 18, 17, 16, 15, 14 */
      et(c,T,t80Q,'80 bandes',200,48,60,ORANGE);
      if(T>=t80Q) [18,17,16,15,14].forEach((n,l)=>{ for(let i=0;i<n;i++) if(T>=t80Q+l*.1+i*.02) bandeTa25P(c,200+(i-(n-1)/2)*32,262-l*28,15.4); }); c.fillStyle='#b5763a'; c.fillRect(-92,278,584,12);
      ludivineTa25P(c,14,925,.95,{brasD:[[96,-304],[106,-392]]}); cartonTa25P(c,330,470,300,190); et(c,T,t10Q,'10 par carton',322,624,44,BLEU); if(T>=t10Q) bandeTa25P(c,116,545,24); }
    else if(T>=rep1){ /* 9 dizaines = 90 */
      ligneTA(c,T,200,55,[['9',tN],['×',tF,J],['10',tD],['=',t90],['90',t90,OK]],100,{maxW:540});
      ligneTA(c,T,200,160,[['9',tN2,CRAIE.r1],['dizaines',tDz,CRAIE.r1],['=',t90],['90',t90,OK]],92,{maxW:560});
      for(let i=0;i<9;i++) boiteTa25P(c,200+(i%3-1)*190,264+Math.floor(i/3)*108,172,96);
      piegeTA(c,T,'B',-50,580,[`9 + 10 = 19`],R1('B'),tAdd,tD3,{taille:56});
      piegeTA(c,T,'C',-50,670,[`8 × 10 = 80`],R1('C'),tOub,tBoi,{taille:56}); }
    else if(T>=q1){ /* 9 boîtes dans le sac */
      ligneTA(c,T,200,58,[['9',t9Q],['×',t9Q+.4,J],['10',t9Q+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      sacTa25P(c,200,425,584,566); for(let i=0;i<9;i++){ const t=t9Q+i*.08; if(T>=t) boiteTa25P(c,200+(i%3-1)*184,252+Math.floor(i/3)*173,164,146,{z:zoom(T,t,.25)}); } }
    else if(T>=l3){ /* 60 = 6 dizaines */
      ligneTA(c,T,520,75,[['60',t60],['=',t6d-.1],['6',t6d,CRAIE.r1],['dizaines',tDz3,CRAIE.r1]],118);
      ligneTA(c,T,520,215,[['60 pansements',t60b],['=',t6b-.1],['6',t6b,OK],['boîtes',tBo3]],104);
      for(let i=0;i<6;i++){ const t=t6b+i*.12; if(T>=t) boiteTa25P(c,520+(i%3-1)*330,345+Math.floor(i/3)*160,240,138,{z:zoom(T,t,.25)}); }
      ligneTA(c,T,520,656,[['6',tBo3+.3,OK],['×',tBo3+.35,J],['10',tBo3+.4],['=',tBo3+.5],['60',tBo3+.5]],92); }
    else if(T>=l2){ /* le 7 passe au rang des dizaines */
      ligneTA(c,T,520,70,[['7',t7],['×',tFo2,J],['10',tD2],['=',tD2+.3],[T>=t70?'70':'?',T>=t70?t70:tD2+.3,T>=t70?OK:RG]],122);
      const w=300,h=250,x=520,y=375, u=Math.max(0,Math.min(1,(T-tPas)/.9)), e=u*u*(3-2*u); if(T>=t7u-.3) tabDUTa25P(c,x,y,w,h);
      if(T>=t7u) ecrire(c,'7',x+w/2-e*w,y+6-Math.sin(e*Math.PI)*60,200*Math.min(1.06,zoom(T,t7u,.3)),e>.5?CRAIE.r1:CRAIE.r0); if(T>=tZ) ecrire(c,'0',x+w/2,y+6,200*Math.min(1.06,zoom(T,tZ,.35)),CRAIE.r0);
      ligneTA(c,T,520,605,[['7',t7u,CRAIE.r0],['unités',tUni,CRAIE.r0],['→',tDev,J],['7',t7d,CRAIE.r1],['dizaines',tDz2,CRAIE.r1]],92); }
    else if(T>=l1){ /* 4 boîtes : compter de dix en dix */
      const n=tc.filter(t=>T>=t).length;
      for(let i=0;i<4;i++){ const x=520+(i-1.5)*304, t=tQ+i*.12; if(T>=t) boiteTa25P(c,x,135,272,196,{z:zoom(T,t,.25),lueur:i===n-1&&T<tQ2?1:0}); if(T>=tc[i]) ecrire(c,String(10*i+10),x,312,112*Math.min(1.08,zoom(T,tc[i],.35)),i===3?OK:B); }
      ligneTA(c,T,520,478,[['4',tQ2],['×',tFo1,J],['10',tD1],['=',t40],['40',t40,OK]],134);
      ligneTA(c,T,520,630,[['4',tQd,CRAIE.r1],['dizaines',tDz1,CRAIE.r1],['=',t40],['40',t40,OK]],110); }
    else { /* l'accroche : le bord du terrain */
      stadeTa25P(c); const pose=T>=tSoi+.5;
      c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(640,545,420,22,8); c.fill(); c.stroke(); c.lineWidth=10; c.beginPath(); c.moveTo(670,567); c.lineTo(650,712); c.moveTo(1030,567); c.lineTo(1050,712); c.stroke();
      boiteTa25P(c,742,468,192,146,{lueur:T>=tDans?1:0}); boiteTa25P(c,960,468,192,146,{lueur:T>=tDans?1:0});
      joueurAssisTa25P(c,390,690,pose); ludivineGenouxTa25P(c,166,704,{brasD:[[104,-300],[T>=tSoi?142:118,T>=tSoi?-246:-262]]});
      et(c,T,finTitre+.08,'Ludivine',60,58,62,BLEU); et(c,T,tSec,'secouriste',420,58,62,VERT); if(T<tDans) et(c,T,T>=tSoi?tSoi:tMat,T>=tSoi?'elle soigne':'matchs et concerts',850,640,56,ORANGE); et(c,T,tDans,T>=t100?'1 boîte = 10 pansements':'des boîtes',826,650,45,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`de pansements${NBSP}?`,mq1('de'),mq1('pansements'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['90','quatre-vingt-dix'],['19','dix-neuf'],['80','quatre-vingts']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`90${NBSP}pansements`,t90)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien de cartons',tComb2,mq2('de'),mq2('cartons')),ph(`remplit-elle${NBSP}?`,mq2('remplit-elle'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['70','soixante-dix'],['8','huit'],['9','neuf']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`8${NBSP}cartons`,tH2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t40+.8,'La table<br>de 10');
  return { clips,FIN,titre:"Les pansements de la secouriste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
