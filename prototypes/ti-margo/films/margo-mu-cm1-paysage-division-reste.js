/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 48 : « Les tables de l'organisatrice de mariages » (micro division_reste), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-reste-paysage.json.
   Clémence, organisatrice de mariages. 50 = 6 × 8 + 2 → 7 tables ; 75 = 9 × 8 + 3 → 9 sachets complets.
   Q1 : 43 = 5 × 8 + 3 → 6 navettes ; A 5, B 6, C 3 → B. Q2 : 53 = 8 × 6 + 5 → 8 bouquets ; A 9, B 5, C 8 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu48P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu48P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu48P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu48P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu48P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu48P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu48P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu48P(i) */
const mineMu48P=i=>({haut:HAUTSMu48P[(i*3)%7],peau:PEAUXMu48P[(i*2)%5],cheveux:CHEVMu48P[(i*4+1)%5]});
/* Clémence, l'organisatrice : veste rose, foulard clair, cheveux longs ; carnet = [x, y] de la main qui le tient */
function clemenceMu48P(c,x,yBas,s,{carnet=null,...o}={}){ persoMu48P(c,x,yBas,s,{haut:'#e64980',bas:'#343a40',foulard:'#fff0f6',peau:'#f1c27d',cheveux:'#7a3b12',coupe:'long',...o}); if(!carnet) return; c.save(); c.translate(x+carnet[0]*s,yBas+carnet[1]*s); c.rotate(-.12); c.scale(s,s); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,-104,80,104,7); c.fill(); c.stroke(); c.strokeStyle='#e64980'; c.lineWidth=6; for(const k of [-80,-58,-36]){ c.beginPath(); c.moveTo(-26,k); c.lineTo(26,k); c.stroke(); } c.restore(); }
/* Une TABLE RONDE vue de dessus : (x, y), r = le rayon du plateau ; les convives se peignent autour, aux places de siegeMu48P */
function rondeMu48P(c,x,y,r,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); c.fillStyle='#ffc9de'; for(let i=0;i<5;i++){ const a=i*1.257; c.beginPath(); c.arc(Math.cos(a)*r*.2,Math.sin(a)*r*.2,r*.16,0,7); c.fill(); } c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,0,r*.13,0,7); c.fill(); c.restore(); }
const siegeMu48P=(x,y,R,i)=>{ const a=-Math.PI/2+i*Math.PI/4; return [x+Math.cos(a)*R,y-6+Math.sin(a)*R]; };
/* Une DRAGÉE : (x, y), r */
function drageeMu48P(c,x,y,r,i,z=1){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.rotate(-.5); c.fillStyle=['#fff','#ffc9de','#d0ebff'][i%3]; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.ellipse(0,0,r,r*.66,0,0,7); c.fill(); c.stroke(); c.restore(); }
/* Un SACHET de tulle, noué d'un ruban : (x, y) le centre, w ; places des 8 dragées : placeMu48P */
function sachetMu48P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.05,z)*w/170; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='rgba(255,222,235,.32)'; c.strokeStyle='#ffdeeb'; c.lineWidth=4; c.beginPath(); c.moveTo(-26,-46); c.quadraticCurveTo(-94,-20,-78,44); c.quadraticCurveTo(-74,70,-50,70); c.lineTo(50,70); c.quadraticCurveTo(74,70,78,44); c.quadraticCurveTo(94,-20,26,-46); c.lineTo(44,-74); c.lineTo(16,-64); c.lineTo(0,-76); c.lineTo(-16,-64); c.lineTo(-44,-74); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#f06595'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-26,-46); c.lineTo(26,-46); c.stroke(); c.restore(); }
const placeMu48P=(x,y,i)=>[x+((i%4)-1.5)*36,y+4+Math.floor(i/4)*36];
/* Une NAVETTE de 8 places, vue de côté : (x, yBas), w ; n = le nombre de voyageurs aux fenêtres (−1 : fenêtres vides) */
function navetteMu48P(c,x,yBas,w,n=0,d=0,z=1,coul='#1c7ed6'){ if(z<=0) return; const h=w*.27, k=Math.min(1.05,z), p=w*.108; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#e7f5ff'; c.lineWidth=3; c.beginPath(); c.moveTo(-w/2,-h*.14); c.lineTo(-w/2,-h*.9); c.quadraticCurveTo(-w/2,-h,-w*.46,-h); c.lineTo(w*.42,-h); c.quadraticCurveTo(w*.48,-h*.95,w/2,-h*.45); c.lineTo(w/2,-h*.14); c.closePath(); c.fill(); c.stroke();
  for(let i=0;i<8;i++){ const xx=-w*.43+i*p; c.save(); c.beginPath(); c.roundRect(xx-p*.44,-h*.88,p*.88,h*.5,4); c.fillStyle='#d0ebff'; c.fill(); c.clip(); if(i<n) busteMu48P(c,xx,-h*.62,p*.36,mineMu48P(d+i)); c.restore(); } c.fillStyle='#212529'; c.strokeStyle='#ced4da'; for(const s of [-.3,.3]){ c.beginPath(); c.arc(s*w,-h*.13,h*.15,0,7); c.fill(); c.stroke(); } c.restore(); }
/* Une ROSE : (x, y) le centre de la fleur, r ; tige = sa longueur */
function roseMu48P(c,x,y,r,tige=0,z=1,dx=0){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.lineCap='round'; if(tige){ c.strokeStyle='#51a351'; c.lineWidth=Math.max(3,r*.24); c.beginPath(); c.moveTo(x,y+r*.7); c.lineTo(x+dx,y+tige); c.stroke(); c.fillStyle='#51a351'; c.beginPath(); c.ellipse(x+r*.5+dx*.5,y+tige*.62,r*.5,r*.24,-.6,0,7); c.fill(); } c.fillStyle='#e03131'; c.strokeStyle='#7a1020'; c.lineWidth=Math.max(1.8,r*.12); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(x,y,r*.56,.4,4.6); c.stroke(); c.beginPath(); c.arc(x+r*.06,y,r*.2,2,7.4); c.stroke(); c.restore(); }
/* Un BOUQUET de 6 roses dans son papier : (x, y) le centre des fleurs, r */
function bouquetMu48P(c,x,y,r,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#fff3bf'; c.strokeStyle='#e0b84c'; c.lineWidth=3; c.beginPath(); c.moveTo(-r*3.1,r*.6); c.lineTo(r*3.1,r*.6); c.lineTo(r*.8,r*5); c.lineTo(-r*.8,r*5); c.closePath(); c.fill(); c.stroke(); for(const [a,b] of [[-2.1,-1],[0,-1.3],[2.1,-1],[-2.1,1.1],[0,.85],[2.1,1.1]]) roseMu48P(c,a*r,b*r,r); c.strokeStyle='#e64980'; c.lineWidth=r*.4; c.beginPath(); c.moveTo(-r*1.3,r*4); c.lineTo(r*1.3,r*4); c.stroke(); c.restore(); }
/* Une TABLE vue de côté, nappe blanche, fleurs et cartons de noms : (x, yBas), w */
function noceMu48P(c,x,yBas,w){ c.save(); c.translate(x,yBas); c.fillStyle='#fff'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.42,-w*.42); c.lineTo(-w*.48,0); for(let i=0;i<6;i++) c.quadraticCurveTo(-w*.48+(i+.5)*w*.16,-w*.05,-w*.48+(i+1)*w*.16,0); c.lineTo(w*.42,-w*.42); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-w*.42,w*.5,w*.085,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.fillRect(-w*.035,-w*.6,w*.07,w*.16); for(const [a,b] of [[-.07,-.63],[.07,-.63],[0,-.68]]){ c.fillStyle='#ffc9de'; c.strokeStyle='#e64980'; c.beginPath(); c.arc(a*w,b*w,w*.055,0,7); c.fill(); c.stroke(); } c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=3; for(const k of [-.32,.32]){ c.beginPath(); c.rect(k*w-w*.07,-w*.49,w*.14,w*.075); c.fill(); c.stroke(); c.beginPath(); c.moveTo(k*w-w*.04,-w*.452); c.lineTo(k*w+w*.04,-w*.452); c.stroke(); } c.restore(); }
/* La SALLE décorée */
function salleMu48P(c){ c.fillStyle='#fdf0f5'; c.fillRect(-140,-60,1340,860); c.fillStyle='#e3c4a0'; c.fillRect(-140,520,1340,300); c.strokeStyle='#c9a57c'; c.lineWidth=4; for(let i=0;i<10;i++){ c.beginPath(); c.moveTo(-140+i*150,520); c.lineTo(-240+i*170,800); c.stroke(); } for(const x of [640,900]){ c.fillStyle='#bfe3f7'; c.strokeStyle='#fff'; c.lineWidth=12; c.beginPath(); c.roundRect(x,140,170,250,[85,85,6,6]); c.fill(); c.stroke(); }
  c.strokeStyle='#69b34c'; c.lineWidth=7; for(let g=0;g<3;g++){ const x0=300+g*300; c.beginPath(); c.moveTo(x0,14); c.quadraticCurveTo(x0+150,140,x0+300,14); c.stroke(); for(let i=0;i<=8;i++){ const u=i/8, X=x0+u*300, Y=14+4*u*(1-u)*63; c.fillStyle=i%2?'#fff':'#ffc9de'; c.strokeStyle='#e8a0bd'; c.lineWidth=2.5; c.beginPath(); c.arc(X,Y,14,0,7); c.fill(); c.stroke(); c.strokeStyle='#69b34c'; c.lineWidth=7; } } }
const TXMu48P=i=>[4+(i%3)*199,112+Math.floor(i/3)*222];
const volMu48P=(T,t,d,a,b)=>{ const u=douxMU((T-t)/d); return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]; };

FILMS['division-reste']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.955, '01-reste':13.335, '02-un-de-plus':6.615, '03-complets':16.29, '04-question':16.915, '04b-reponse':17.33, '05-question':17.295, '05b-reponse':15.5, '06-appris':12.41, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-reste'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Clémence')-.08, tOr=m0('mariages'), tFl=m0('fleurs'), tMs=m0('musique'), tRp=m0('repas'), tPl=m0('place');
  const t50=m1('Cinquante'), tTa=m1('tables'), t8=m1('huit'), t6=m1('Six'), tF=m1('fois'), t8b=m1('huit',2), t48=m1('quarante-huit'), t6p=m1('six',2), tRs=m1('reste'), t2=m1('deux'), t50b=m1('Cinquante',2), tDi=m1('divisé'), t8c=m1('huit',3), t6c=m1('six',3), tRb=m1('reste',2), t2b=m1('deux',2);
  const u2=m2('deux'), uDe=m2('debout'), uIl=m2('Il'), uUn=m2('une'), uTa=m2('table'), u7=m2('sept');
  const v75=m3('Soixante-quinze'), vSa=m3('sachets'), v8=m3('huit'), v9=m3('Neuf'), vF=m3('fois'), v8b=m3('huit',2), v72=m3('soixante-douze'), v9b=m3('neuf',2), v3=m3('trois'), vPa=m3('Pas'), vCl=m3('Clémence'), vCr=m3('croque');
  const q43=mq1('quarante-trois'), qN=mq1('navettes'), q8=mq1('huit');
  const R1=w=>lettreT('04b-reponse',w), e5=mr1('Cinq'), eF=mr1('fois'), e8=mr1('huit'), e40=mr1('quarante'), e3=mr1('trois'), eU=mr1('une'), ePl=mr1('plus'), e6=mr1('six'), eLa=mr1('laisse'), eTr=mr1('trottoir'), eDo=mr1('donne'), eRe=mr1('reste');
  const q53=mq2('cinquante-trois'), qB=mq2('bouquets'), q6=mq2('six');
  const R2=w=>lettreT('05b-reponse',w), f8=mr2('Huit'), fF=mr2('fois'), f6=mr2('six'), f48=mr2('quarante-huit'), f8b=mr2('huit',2), f5=mr2('cinq'), fCo=mr2('compte'), fCp=mr2('complet'), fDo=mr2('donne'), fRe=mr2('reste',2);
  const tA1=mA('Le'), tA2=mA('Si'), tA2b=mA("j'en"), tA3=mA('Et'), tA3b=mA('reste',2), rep1=e5-.12, rep2=f8-.12;
  /* les convives : d'abord en foule (en bas), puis chacun à sa place ; T0 = null : tous déjà assis */
  const foule=i=>[-70+(i%13)*46+(i>=39?46:0),486+Math.floor(i/13)*58];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,`que faire du reste${NBSP}?`,520,58,58,ORANGE); apprisMu48P(c,T,1,-30,178,[`le reste${NBSP}: ce qui ne remplit`,'pas un groupe'],tA1,{taille:66,coul:'#74c0fc'});
      apprisMu48P(c,T,2,-30,376,T>=tA2b?[`une place pour tous${NBSP}:`,'un groupe de plus']:[`une place pour tous${NBSP}:`],tA2,{taille:66}); apprisMu48P(c,T,3,-30,574,T>=tA3b?[`des paquets complets${NBSP}:`,'le reste ne compte pas']:[`des paquets complets${NBSP}:`],tA3,{taille:66,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 53 = 8 × 6 + 5 : huit bouquets complets */
      for(let b=0;b<8;b++) bouquetMu48P(c,-40+(b%4)*113,48+Math.floor(b/4)*121,14.5,T>=f8+b*.15?zoom(T,f8+b*.15,.25):0); if(T>=f5-.4) for(let i=0;i<5;i++) roseMu48P(c,404+(i%3)*37+(i>2?18:0),44+Math.floor(i/3)*112,16,66,zoom(T,f5-.4+i*.08,.25));
      ligneTA(c,T,205,305,[['8',f8],['×',fF,J],['6',f6],['=',f48-.05],['48',f48]],92,{maxW:550}); ligneTA(c,T,205,405,[['53',f5-.5],['−',f5-.4,J],['48',f5-.3],['=',f5-.05],['5',f5,'#ffc078']],92,{maxW:550}); et(c,T,f5+.5,'8 bouquets, reste 5',205,498,48,VERT);
      piegeTA(c,T,'A',-54,592,[`9e${NBSP}: pas complet`],R2('A'),fCo,fCp+.3,{taille:56}); piegeTA(c,T,'B',-54,671,[`le reste${NBSP}: 5`],R2('B'),fDo,fRe+.3,{taille:58}); }
    else if(T>=q2){ /* 53 roses, des bouquets de 6 */
      ligneTA(c,T,205,60,[['53',q53],['÷',q6-.15,J],['6',q6]],108,{maxW:540}); placesTA(53,14,205,252,592,262).forEach((p,i)=>{ const t=q53+i*.02; if(T>=t) roseMu48P(c,p.x,p.y-18,17,46,zoom(T,t,.25)); });
      clemenceMu48P(c,18,1000,.98,{carnet:[78,-262],brasD:[[94,-300],[78,-262]]}); et(c,T,q53+.6,'53 roses',330,434,48,ROSE); bouquetMu48P(c,330,528,17,T>=q6-.3?zoom(T,q6-.3,.3):0); et(c,T,q6+.4,'bouquets de 6',318,664,42,BLEU); }
    else if(T>=rep1){ /* 43 = 5 × 8 + 3 : une navette de plus */
      for(let b=0;b<6;b++){ const t=b<5?e5+b*.16:eU; if(T>=t) navetteMu48P(c,54+(b%2)*302,82+Math.floor(b/2)*84,258,b<5?8:3,b*8,zoom(T,t,.25),b<5?'#1c7ed6':'#e67700'); }
      if(T>=e3&&T<eU) for(let i=0;i<3;i++) busteMu48P(c,300+i*56,206,20,{...mineMu48P(40+i),z:zoom(T,e3+i*.1,.25)});
      ligneTA(c,T,205,310,[['5',e5],['×',eF,J],['8',e8],['=',e40-.05],['40',e40]],84,{maxW:550}); ligneTA(c,T,205,402,[['43',e3-.5],['−',e3-.4,J],['40',e3-.3],['=',e3-.05],['3',e3,'#ffc078']],84,{maxW:550}); ligneTA(c,T,205,494,[['5',eU-.4],['+',eU-.2,J],['1',eU],['=',e6-.05],['6',e6,OK]],88,{maxW:550});
      piegeTA(c,T,'A',-54,592,['3 invités oubliés'],R1('A'),eLa,eTr+.4,{taille:58}); piegeTA(c,T,'C',-54,671,[`le reste${NBSP}: 3`],R1('C'),eDo,eRe+.4,{taille:58}); }
    else if(T>=q1){ /* 43 invités, des navettes de 8 places */
      ligneTA(c,T,205,60,[['43',q43],['÷',q43+.4,J],['8',q43+.5]],108,{maxW:540}); placesTA(43,11,205,257,590,274).forEach((p,i)=>{ const t=q43+i*.02; if(T>=t) busteMu48P(c,p.x,p.y-10,20,{...mineMu48P(i),z:zoom(T,t,.25)}); });
      clemenceMu48P(c,18,1000,.98,{carnet:[78,-262],brasD:[[94,-300],[78,-262]]}); et(c,T,q43+.6,'43 invités',330,440,48,ROSE); if(T>=qN) navetteMu48P(c,338,602,300,0,0,zoom(T,qN,.3)); et(c,T,q8,'8 places',330,662,48,BLEU); }
    else if(T>=l3){ /* 75 dragées, des sachets de 8 */
      const S=g=>[4+(g%3)*199,90+Math.floor(g/3)*164], tg=g=>v9+g*.24; for(let g=0;g<9;g++) if(T>=tg(g)) sachetMu48P(c,...S(g),176,zoom(T,tg(g),.25));
      for(let i=0;i<75;i++){ const g=Math.floor(i/8), a=[-70+(i%15)*39,526+Math.floor(i/15)*40]; let x,y,z=T>=v75+i*.012?zoom(T,v75+i*.012,.2):0; if(g<9) [x,y]=volMu48P(T,tg(g)+.1,.45,a,placeMu48P(...S(g),i%8)); else { const k=i-72, b=[40+k*74,620]; [x,y]=volMu48P(T,v3-.5,.5,a,b); const tm=vCr-.1+k*.3; if(T>=tm) [x,y]=volMu48P(T,tm,.35,b,[401,588]); if(T>=tm+.38) z=0; if(T>=v3-.5) z*=1.5; } drageeMu48P(c,x,y,17,i,z); }
      if(T>=vCl) clemenceMu48P(c,400,900,.7,{carnet:null}); if(T>=vCl) for(let k=0;k<3;k++){ const tm=vCr-.1+k*.3; if(T>=tm&&T<tm+.38) drageeMu48P(c,...volMu48P(T,tm,.35,[40+k*74,620],[401,588]),24,72+k); }
      et(c,T,v75+.4,'75 dragées',668,56,44,ROSE); et(c,T,v8,'sachets de 8',972,56,42,ORANGE); ligneTA(c,T,820,180,[['9',v9],['×',vF,J],['8',v8b],['=',v72-.05],['72',v72]],116,{maxW:600}); ligneTA(c,T,828,315,[['75',v3-.5],['−',v3-.4,J],['72',v3-.3],['=',v3-.05],['3',v3,'#ffc078']],112,{maxW:570});
      et(c,T,v9b+.1,'9 sachets complets',820,440,54,VERT); et(c,T,v3+.3,`reste${NBSP}: 3 dragées`,820,546,54,ORANGE); et(c,T,vPa,'pas de sachet de plus',820,652,50,ROSE); }
    else if(T>=l1){ /* 50 invités, des tables de 8 */
      const suite=T>=l2, tg=g=>suite?-9:t6+g*.36, uA=suite?douxMU((T-uTa+.3)/.7):0, assis=suite&&T>=uTa+.45; for(let g=0;g<6;g++) if(T>=tg(g)) rondeMu48P(c,...TXMu48P(g),41,suite?1:zoom(T,tg(g),.25)); if(uA>0) rondeMu48P(c,203,1000-uA*438,41);
      for(let i=0;i<50;i++){ const g=Math.floor(i/8), a=foule(i), z=suite?1:T>=t50+i*.015?zoom(T,t50+i*.015,.2):0; if(g<6){ const [x,y]=suite?siegeMu48P(...TXMu48P(g),72,i%8):volMu48P(T,tg(g)+.1,.45,a,siegeMu48P(...TXMu48P(g),72,i%8)); busteMu48P(c,x,y,17,{...mineMu48P(i),z}); }
        else { const k=i-48; if(!suite){ const [x,y]=volMu48P(T,t2-.4,.5,a,[110+k*190,560]); busteMu48P(c,x,y,T>=t2-.4?17+13*douxMU((T-t2+.4)/.5):17,{...mineMu48P(i),z}); } else if(assis) busteMu48P(c,...siegeMu48P(203,562,72,k?2:6),15.5,{...mineMu48P(i)}); else { const m=mineMu48P(i), x=80+k*250; persoMu48P(c,x,716,.42,{haut:m.haut,peau:m.peau,cheveux:m.cheveux,brasG:[[-86,-280],[-104,-216]],brasD:[[86,-280],[104,-216]]}); if(T>=u2) ecrire(c,'?',x+(k?72:-72),540,70*Math.min(1.06,zoom(T,u2,.3)),J); } } }
      if(!suite){ et(c,T,t50+.4,'50 invités',664,56,46,BLEU); et(c,T,t8,'tables de 8',962,56,46,ORANGE); ligneTA(c,T,820,185,[['6',t6],['×',tF,J],['8',t8b],['=',t48-.05],['48',t48]],116,{maxW:600}); et(c,T,t6p+.1,'6 tables pleines',820,300,52,VERT);
        ligneTA(c,T,828,420,[['50',t2-.55],['−',t2-.45,J],['48',t2-.35],['=',t2-.05],['2',t2,'#ffc078']],112,{maxW:570}); et(c,T,t2+.3,'reste 2 invités',820,535,52,ORANGE); ligneTA(c,T,820,652,[['50',t50b],['÷',tDi,J],['8',t8c],[':',t8c+.2],['6,',t6c,OK],['reste',tRb],['2',t2b,'#ffc078']],80,{maxW:610}); }
      else { et(c,T,l2+.1,'6 tables pleines',820,90,56,VERT); et(c,T,uDe,`2 invités debout${NBSP}?`,820,210,56,ROSE); if(T>=uUn) et(c,T,uUn,'une table de plus',820,340,56,ORANGE); ligneTA(c,T,820,490,[['6',uIl],['+',uUn,J],['1',uUn+.05],['=',u7-.05],['7',u7,OK]],130,{maxW:600}); et(c,T,u7+.3,'7 tables',820,640,66,VERT,1); } }
    else { /* l'accroche : la salle décorée */
      salleMu48P(c); noceMu48P(c,700,600,190); noceMu48P(c,1010,610,210); clemenceMu48P(c,500,722,1.16,{carnet:[84,-250],brasD:[[96,-300],[84,-250]]}); noceMu48P(c,200,715,300); noceMu48P(c,850,716,270);
      et(c,T,finTitre+.08,'Clémence',76,62,56,BLEU); et(c,T,tOr-.3,'les mariages',98,160,48,VERT); if(T>=tFl&&T<tPl) et(c,T,T>=tRp?tRp:T>=tMs?tMs:tFl,T>=tRp?'le repas':T>=tMs?'la musique':'les fleurs',70,256,48,ORANGE); if(T>=tPl) et(c,T,tPl,'une place pour tous',165,256,46,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de navettes',mq1('Combien'),mq1('de',2),mq1('navettes',2)),ph(`faut-il${NBSP}?`,mq1('faut-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['5','cinq'],['6','six'],['3','trois']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`6${NBSP}navettes`,e6)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de bouquets',mq2('Combien'),mq2('de',2),mq2('bouquets',2)),ph(`complets${NBSP}?`,mq2('complets'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['9','neuf'],['5','cinq'],['8','huit']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`8${NBSP}bouquets`,f8b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t2+.8,'Que faire<br>du reste ?');
  return { clips,FIN,titre:"Les tables du mariage",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
