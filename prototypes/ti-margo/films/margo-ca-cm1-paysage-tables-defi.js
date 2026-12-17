/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 28 : « Les fusées de l'artificier » (micro tables_defi), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-tables-defi-paysage.json.
   Tristan, artificier. 6 × 8 + 3 × 9 = 75 ; 30 fusées, rampes de 7 : 4 × 7 = 28, reste 2 ; devinette : 24.
   Q1 : 7 boîtes de 6 et 4 boîtes de 9 ; A 42, B 78, C 26 → B. Q2 : 50 fusées, rampes de 8 ; A 10, B 42, C 2 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca28P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa28P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa28P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une FUSÉE debout : (x, yBas) le bout de la baguette, h la hauteur totale */
function fuseeCa28P(c,x,yBas,h,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.08,z)*h/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#d9a066'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-40); c.lineTo(0,0); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.roundRect(-13,-76,26,48,4); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.75)'; c.fillRect(-11.5,-60,23,9); c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-17,-74); c.lineTo(0,-100); c.lineTo(17,-74); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une BOÎTE de n fusées, sur deux rangées : (x, y) le centre, w, h */
function boiteCa28P(c,x,y,w,h,n,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.05,z); c.scale(k,k); c.fillStyle='#d9a066'; c.strokeStyle='#5c3213'; c.lineWidth=Math.max(2.5,w*.025); c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.05); c.fill(); c.stroke(); c.fillStyle='#f8e6cb'; c.beginPath(); c.roundRect(-w*.45,-h*.44,w*.9,h*.88,w*.03); c.fill();
  const a=Math.ceil(n/2), p=w*.86/a; for(let i=0;i<n;i++){ const l=i<a?0:1, m=l?n-a:a, j=l?i-a:i; fuseeCa28P(c,(j-(m-1)/2)*p,l?h*.41:-h*.01,h*.4,coul); } c.restore(); }
/* Une RAMPE de n places : (x, yBas) le milieu du bas, w ; pl = nombre de fusées posées, hF leur hauteur */
function rampeCa28P(c,x,yBas,w,n,pl,hF,coul='#e03131',z=1){ if(z<=0) return; const p=w*.96/n, hR=hF*.34; c.save(); for(let i=0;i<pl;i++) fuseeCa28P(c,x+(i-(n-1)/2)*p,yBas-hR*.35,hF,coul,z); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=3;
  for(let i=0;i<n;i++){ c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x+(i-(n-1)/2)*p-p*.32,yBas-hR*.95,p*.64,hR*.7,3); c.fill(); c.stroke(); if(i>=pl){ c.fillStyle='#212529'; c.beginPath(); c.ellipse(x+(i-(n-1)/2)*p,yBas-hR*.95,p*.32,hR*.14,0,0,7); c.fill(); } }
  c.fillStyle='#8a5a2b'; c.strokeStyle='#3d2008'; c.beginPath(); c.roundRect(x-w/2,yBas-hR*.4,w,hR*.4,4); c.fill(); c.stroke(); c.restore(); }
/* Tristan, l'artificier : casque blanc, gilet jaune à bandes */
function tristanCa28P(c,x,yBas,s,o={}){ persoCa28P(c,x,yBas,s,{haut:'#1c4a80',bas:'#343a40',peau:'#e0ac69',cheveux:'#5c3213',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.fillStyle='#ffd43b'; c.strokeStyle='#a67c00'; c.lineWidth=4; for(const sg of [-1,1]){ c.beginPath(); c.moveTo(sg*10,-402); c.lineTo(sg*52,-396); c.lineTo(sg*62,-198); c.lineTo(sg*8,-198); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#f8f9fa'; for(const sg of [-1,1]) for(const y of [-300,-252]) c.fillRect(sg>0?12:-56,y,44,15);
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.beginPath(); c.arc(0,-480,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-60,-488,120,15,7); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-530,18,40,6); c.fill(); c.stroke(); c.restore(); }
/* Le PRÉ au coucher du soleil */
function preCa28P(c){ [['#4c3a78',-60,150],['#8f4a86',90,130],['#e0705c',220,120],['#ffb066',340,120]].forEach(([k,y,h])=>{ c.fillStyle=k; c.fillRect(-140,y,1340,h); }); c.fillStyle='#ffe066'; c.beginPath(); c.arc(330,452,74,0,7); c.fill();
  c.fillStyle='#3d5a3a'; c.beginPath(); c.moveTo(-140,440); c.quadraticCurveTo(120,390,420,446); c.quadraticCurveTo(760,396,1200,438); c.lineTo(1200,560); c.lineTo(-140,560); c.closePath(); c.fill(); c.fillStyle='#4f8a3c'; c.fillRect(-140,500,1340,400); }
/* Une GERBE de feu d'artifice, au loin : u de 0 à 1 */
function gerbeCa28P(c,x,y,r,coul,u){ if(u<=0) return; const e=1-Math.pow(1-Math.min(1,u),2); c.save(); c.lineCap='round'; for(let i=0;i<16;i++){ const a=i*Math.PI/8, R=r*e*(i%2?.72:1); c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(x+Math.cos(a)*R*.35,y+Math.sin(a)*R*.35); c.lineTo(x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86); c.stroke(); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x+Math.cos(a)*R,y+Math.sin(a)*R,5,0,7); c.fill(); } c.restore(); }
const ROCa28P='#e03131', BLCa28P='#339af0', DOCa28P='#f5b50a', VECa28P='#37b24d';

FILMS['tables-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.41, '01-deux-tables':13.94, '02-reste':13.395, '03-devinette':15.96, '04-question':18.04, '04b-reponse':14.58, '05-question':18.92, '05b-reponse':15.27, '06-appris':12.505, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['tables-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Tristan')-.08, tArt=m0('artificier'), tRe=m0('règle'), tFeu=m0('feu'), tNe=m0('ne');
  const t6=m1('Six'), t8=m1('huit'), t48=m1('quarante-huit'), t3=m1('Trois'), t9=m1('neuf'), t27=m1('vingt-sept'), t48b=m1('quarante-huit',2), tPl=m1('plus'), t27b=m1('vingt-sept',2), t75=m1('soixante-quinze');
  const t30=m2('trente'), tRa=m2('rampes'), t7=m2('sept'), t30b=m2('Trente',2), tJu=m2('Juste'), t4=m2('quatre'), tFo=m2('fois'), t7b=m2('sept',3), t28=m2('vingt-huit'), t4r=m2('quatre',2), tRes=m2('reste'), t2=m2('deux');
  const tEn=m3('entre'), tT4=m3('quatre'), tT6=m3('six'), t4b=m3('Table',3), c20=m3('vingt',2), c24=m3('vingt-quatre'), c28=m3('vingt-huit'), t6b=m3('Table',4), d24=m3('vingt-quatre',2), d30=m3('trente',2), tC=m3("C'est"), e24=m3('vingt-quatre',3);
  const t7Q=mq1('Sept'), t6Q=mq1('six'), t4Q=mq1('quatre'), t9Q=mq1('neuf'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tS=mr1('Sept'), tS6=mr1('six'), t42=mr1('quarante-deux'), tQ=mr1('Quatre'), tQ9=mr1('neuf'), t36=mr1('trente-six'), tEn1=mr1('En'), t78=mr1('soixante-dix-huit'), tOu=mr1('oublie'), tVe=mr1('vertes'), tAd=mr1('additionne'), tTo=mr1('tous');
  const t50Q=mq2('cinquante'), tRaQ=mq2('rampes'), t8Q=mq2('huit'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tSi=mr2('Six'), tH=mr2('huit'), t48R=mr2('quarante-huit'), tSr=mr2('six',2), tReR=mr2('reste'), t2R=mr2('deux'), tCi=mr2('cinq'), tDi=mr2('dix'), tEnc=mr2('encore'), tNeR=mr2('ne'), tSeu=mr2('seule');
  const tA1=mA('Deux'), tA1b=mA('puis'), tA2=mA('reste'), tA2b=mA('juste'), tA3=mA('devinette'), tA3b=mA("j'écris"), rep1=tS-.12, rep2=tSi-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa28P(c,T,1,-20,78,['deux tables,',T>=tA1b?'puis une addition':''],tA1,{taille:74,coul:'#74c0fc'});
      apprisCa28P(c,T,2,-20,310,[`le reste${NBSP}: je cherche`,T>=tA2b?'juste avant':''],tA2,{taille:74});
      apprisCa28P(c,T,3,-20,542,[`devinette${NBSP}: j'écris`,T>=tA3b?'les deux tables':''],tA3,{taille:74,coul:'#ffd43b'});
      boiteCa28P(c,990,130,220,170,8,ROCa28P); for(let i=0;i<3;i++) fuseeCa28P(c,910+i*80,700,200,[ROCa28P,BLCa28P,DOCa28P][i]); }
    else if(T>=rep2){ /* 6 rampes de 8, reste 2 */
      ligneTA(c,T,200,66,[['6',tSi,OK],['×',tSi+.2,J],['8',tH],['=',t48R],['48',t48R]],98,{maxW:540});
      ligneTA(c,T,200,172,[['50',tReR-.2],['−',tReR-.1,J],['48',tReR],['=',t2R],['2',t2R,OK]],98,{maxW:540});
      for(let i=0;i<6;i++){ const t=T>=tSr?0:tSi+i*.18; if(T>=t) rampeCa28P(c,36+(i%2)*258,318+Math.floor(i/2)*98,244,8,8,80,[ROCa28P,BLCa28P][i%2]); }
      if(T>=t2R) for(let i=0;i<2;i++) fuseeCa28P(c,443+i*38,510,112,DOCa28P,zoom(T,t2R+i*.1,.3));
      piegeTA(c,T,'A',-50,580,[`5 rampes${NBSP}: 50 − 40 = 10`],R2('A'),tCi,tEnc,{taille:50,maxW:490});
      piegeTA(c,T,'B',-50,672,[`1 rampe${NBSP}: 50 − 8 = 42`],R2('B'),tNeR,tSeu,{taille:50,maxW:490}); }
    else if(T>=q2){ /* 50 fusées, une rampe vide de 8 */
      et(c,T,t50Q,'50 fusées',200,52,62,ORANGE); if(T>=t50Q) for(let i=0;i<50;i++){ const l=Math.floor(i/13), n=l<3?13:11, j=i%13; fuseeCa28P(c,200+(j-(n-1)/2)*44,186+l*88,82,[ROCa28P,BLCa28P,DOCa28P,VECa28P][(j+l)%4],zoom(T,t50Q+i*.012,.2)); }
      tristanCa28P(c,-30,1010,.98,{brasD:[[96,-330],[118,-380]]}); if(T>=tRaQ) rampeCa28P(c,298,600,400,8,0,150,ROCa28P,zoom(T,tRaQ,.3)); et(c,T,t8Q,'8 places',298,502,46,BLEU); if(T>=tComb2) ligneTA(c,T,298,668,[['reste',tComb2],['=',tComb2+.1],['?',tComb2+.2,RG]],80,{maxW:380}); }
    else if(T>=rep1){ /* 42 + 36 = 78 */
      ligneTA(c,T,200,66,[['7',tS],['×',tS+.3,J],['6',tS6],['=',t42],['42',t42,J]],98,{maxW:540});
      ligneTA(c,T,200,170,[['4',tQ],['×',tQ+.3,J],['9',tQ9],['=',t36],['36',t36,'#8ce99a']],98,{maxW:540});
      ligneTA(c,T,200,280,[['42',tEn1,J],['+',tEn1+.1,J],['36',tEn1+.2,'#8ce99a'],['=',t78],['78',t78,OK]],108,{maxW:560});
      for(let i=0;i<7;i++) boiteCa28P(c,200+(i-3)*83,390,76,72,6,DOCa28P); for(let i=0;i<4;i++) boiteCa28P(c,200+(i-1.5)*83,478,76,72,9,VECa28P);
      piegeTA(c,T,'A',-50,580,[`42${NBSP}: sans les vertes`],R1('A'),tOu,tVe+.4,{taille:54,maxW:490});
      piegeTA(c,T,'C',-50,672,['7 + 6 + 4 + 9 = 26'],R1('C'),tAd,tTo+.4,{taille:54,maxW:490}); }
    else if(T>=q1){ /* 7 boîtes de 6, 4 boîtes de 9 */
      for(let i=0;i<7;i++){ const t=t7Q+i*.08, l=i<4?0:1; if(T>=t) boiteCa28P(c,200+(l?(i-5):(i-1.5))*147,70+l*124,137,114,6,DOCa28P,zoom(T,t,.25)); }
      ligneTA(c,T,200,312,[['7',t7Q],['×',t6Q-.2,J],['6',t6Q]],92);
      for(let i=0;i<4;i++){ const t=t4Q+i*.08; if(T>=t) boiteCa28P(c,200+(i-1.5)*147,425,137,114,9,VECa28P,zoom(T,t,.25)); }
      ligneTA(c,T,250,542,[['4',t4Q],['×',t9Q-.2,J],['9',t9Q]],92); tristanCa28P(c,-30,1060,.98,{brasD:[[92,-300],[84,-262]]}); et(c,T,tComb,`en tout${NBSP}: ?`,305,658,60,ORANGE); }
    else if(T>=l3){ /* la devinette : 24 dans les deux tables */
      et(c,T,tEn,'entre 20 et 30',520,70,78,ORANGE); if(T<t4b){ et(c,T,tT4,'dans la table de 4',520,270,84,BLEU); et(c,T,tT6,'et dans la table de 6',520,450,84,VERT); fuseeCa28P(c,-10,640,330,ROCa28P); fuseeCa28P(c,1050,640,330,BLCa28P); }
      else { const X={20:450,24:640,28:830,30:1020}, on=T>=tC; if(on){ c.fillStyle='rgba(255,212,59,.3)'; c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(X[24]-85,170,170,310,30); c.fill(); c.stroke(); }
        ecrire(c,`table de 4${NBSP}:`,125,235,78,'#74c0fc'); for(const [v,t] of [[20,c20],[24,c24],[28,c28]]) if(T>=t) ecrire(c,String(v),X[v],235,112*Math.min(1.08,zoom(T,t,.35)),on&&v===24?OK:B);
        if(T>=t6b) ecrire(c,`table de 6${NBSP}:`,125,415,78,'#8ce99a'); for(const [v,t] of [[24,d24],[30,d30]]) if(T>=t) ecrire(c,String(v),X[v],415,112*Math.min(1.08,zoom(T,t,.35)),on&&v===24?OK:B);
        if(T>=e24){ ecrire(c,"C'est 24"+NBSP+'!',520,610,130*Math.min(1.06,zoom(T,e24,.35)),OK); fuseeCa28P(c,60,705,200,ROCa28P); fuseeCa28P(c,980,705,200,BLCa28P); } } }
    else if(T>=l2){ /* 30 fusées, rampes de 7 */
      if(T<t4r){ et(c,T,t30,'30 fusées',85,62,64,ORANGE); for(let i=0;i<30;i++){ const t=t30+i*.02; if(T>=t) fuseeCa28P(c,520+(i%15-7)*78,240+Math.floor(i/15)*136,122,ROCa28P,zoom(T,t,.2)); }
        if(T>=tRa) rampeCa28P(c,600,520,600,7,0,170,ROCa28P,zoom(T,tRa,.3)); et(c,T,t7,'7 places',100,487,64,BLEU); if(T>=t30b&&T<tJu) ecrire(c,"30 n'est pas dans la table de 7",520,630,74,RG); }
      else { for(let i=0;i<4;i++) rampeCa28P(c,145+(i%2)*500,215+Math.floor(i/2)*205,470,7,7,168,ROCa28P,zoom(T,t4r+i*.12,.3)); if(T>=tRes) for(let i=0;i<2;i++) fuseeCa28P(c,980+i*80,420,168,DOCa28P,zoom(T,tRes+i*.1,.3)); et(c,T,tRes,'reste',1020,180,62,ORANGE); }
      if(T>=tJu){ et(c,T,tJu,'juste avant',98,T<t4r?628:515,58,VERT); ligneTA(c,T,650,T<t4r?628:515,[['4',t4],['×',tFo,J],['7',t7b],['=',t28],['28',t28,OK]],112); ligneTA(c,T,650,645,[['30',tRes-.2],['−',tRes-.1,J],['28',tRes],['=',t2],['2',t2,OK]],112); } }
    else if(T>=l1){ /* 6 boîtes de 8, 3 boîtes de 9 */
      for(let i=0;i<6;i++){ const t=t6+i*.1; if(T>=t) boiteCa28P(c,520+(i-2.5)*203,95,190,160,8,ROCa28P,zoom(T,t,.25)); }
      ligneTA(c,T,520,248,[['6',t6],['×',t8-.2,J],['8',t8],['=',t48],['48',t48,OK]],116);
      for(let i=0;i<3;i++){ const t=t3+i*.1; if(T>=t) boiteCa28P(c,12+i*203,420,190,160,9,BLCa28P,zoom(T,t,.25)); }
      ligneTA(c,T,835,420,[['3',t3],['×',t9-.2,J],['9',t9],['=',t27],['27',t27,OK]],116,{maxW:580});
      ligneTA(c,T,520,620,[['48',t48b],['+',tPl,J],['27',t27b],['=',t75],['75',t75,OK]],140); }
    else { /* l'accroche : le pré au coucher du soleil */
      preCa28P(c); gerbeCa28P(c,625,185,105,'#ffd43b',(T-tFeu)/.8); gerbeCa28P(c,880,225,120,'#ff8787',(T-tFeu-.5)/.8); gerbeCa28P(c,725,290,66,'#74c0fc',(T-tFeu-.9)/.8);
      c.fillStyle='#8a5a2b'; c.fillRect(350,665,200,14); for(let i=0;i<3;i++){ c.save(); c.translate(390+i*60,670); c.rotate((i-1)*.08); if(T<tFeu) fuseeCa28P(c,0,-70,125,[ROCa28P,BLCa28P,DOCa28P][i]); c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-21,-110,42,112,6); c.fill(); c.stroke(); c.restore(); }
      tristanCa28P(c,205,705,1.02,{brasD:T>=tRe&&T<tFeu?[[112,-300],[160,-190]]:[[104,-290],[130,-210]]}); boiteCa28P(c,740,600,220,180,8,ROCa28P); boiteCa28P(c,975,600,220,180,8,BLCa28P);
      et(c,T,finTitre+.08,'Tristan',50,62,62,BLEU); et(c,T,tArt,'artificier',360,62,62,VERT); et(c,T,tNe,'ne touche jamais une fusée !',T>=tNe?748:0,432,48,'#c92a2a',1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de fusées',tComb,mq1('de',3),mq1('fusées',3)),ph(`en tout${NBSP}?`,mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['42','quarante-deux'],['78','soixante-dix-huit'],['26','vingt-six']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`78${NBSP}fusées`,t78)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de fusées',tComb2,mq2('de',3),mq2('fusées',2)),ph(`restent${NBSP}?`,mq2('restent'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['10','dix'],['42','quarante-deux'],['2','deux']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`reste${NBSP}: 2${NBSP}fusées`,tReR,t2R)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t75+.8,'Le défi<br>des tables');
  return { clips,FIN,titre:"Les fusées de l'artificier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
