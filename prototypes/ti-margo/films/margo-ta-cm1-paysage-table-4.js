/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 19 : « Les roues de la laveuse de voitures » (micro table_4), 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-4-paysage.json.
   Morgane, laveuse de voitures : 4 roues par voiture. 5 × 4 = 20 ; fois 4 = le double du double (7 → 14 → 28) ; 9 × 4 = 40 − 4 = 36.
   Q1 : 6 voitures ; A 24, B 10, C 12 → A. Q2 : 32 roues lavées ; A 16, B 28, C 8 → C (la moitié de la moitié).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta19P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa19P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa19P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une VOITURE de profil, ses 4 roues visibles (les 2 du fond décalées, plus sombres) : (x, yBas) le milieu du bas, w ; lueur = ses roues éclairées ; mousse */
function voitureTa19P(c,x,yBas,w,coul,{z=1,lueur=0,mousse=false}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*w/100; c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=1.4;
  const roue=(rx,ry,r,fond)=>{ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${lueur})`; c.beginPath(); c.arc(rx,ry,r+3.2,0,7); c.fill(); } c.fillStyle=fond?'#0b0d0f':'#343a40'; c.beginPath(); c.arc(rx,ry,r,0,7); c.fill(); c.strokeStyle=fond?'#adb5bd':'#dee2e6'; c.lineWidth=1; c.stroke(); c.fillStyle=fond?'#868e96':'#f1f3f5'; c.beginPath(); c.arc(rx,ry,r*.52,0,7); c.fill(); c.fillStyle=fond?'#343a40':'#868e96'; c.beginPath(); c.arc(rx,ry,r*.16,0,7); c.fill(); };
  roue(-11.5,-13,8.2,true); roue(42,-13,8.2,true);
  c.fillStyle=coul; c.strokeStyle='#212529'; c.beginPath(); c.moveTo(-48,-15); c.lineTo(-48,-27); c.quadraticCurveTo(-47,-33,-38,-34); c.lineTo(-27,-48); c.quadraticCurveTo(-25,-50,-21,-50); c.lineTo(10,-50); c.quadraticCurveTo(14,-50,16,-48); c.lineTo(29,-34); c.quadraticCurveTo(47,-32,48,-26); c.lineTo(49,-15); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.lineWidth=1.1; c.beginPath(); c.moveTo(-31,-34.5); c.lineTo(-23,-46); c.lineTo(-7,-46); c.lineTo(-7,-34.5); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-3,-34.5); c.lineTo(-3,-46); c.lineTo(10,-46); c.lineTo(21,-34.5); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff3bf'; c.beginPath(); c.ellipse(45,-26,3,3.4,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(-48,-29,3.5,5); c.fillStyle='#212529'; c.fillRect(-12,-29,7,1.8);
  if(mousse){ c.strokeStyle='#74c0fc'; c.lineWidth=.8; c.fillStyle='#fff'; for(const [mx,my,r] of [[-40,-34,4.5],[-34,-38,5],[-17,-51,5],[-9,-53,6],[0,-52,5],[8,-50,4],[28,-35,5],[36,-32,5.5],[-20,-25,4],[12,-24,4.5],[18,-27,3.4]]){ c.beginPath(); c.arc(mx,my,r,0,7); c.fill(); c.stroke(); } }
  c.lineWidth=1.4; c.strokeStyle='#212529'; roue(-28,-9.5,9.5,false); roue(25.5,-9.5,9.5,false); c.restore(); }
/* Un SEAU plein de mousse */
function seauTa19P(c,x,yBas,w){ c.fillStyle='#f08c00'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-w); c.lineTo(x-w*.36,yBas); c.lineTo(x+w*.36,yBas); c.lineTo(x+w/2,yBas-w); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#74c0fc'; c.lineWidth=2.5; for(const [u,v,r] of [[-.32,-1.02,.18],[-.05,-1.12,.23],[.28,-1.04,.19],[.1,-.98,.16]]){ c.beginPath(); c.arc(x+u*w,yBas+v*w,r*w,0,7); c.fill(); c.stroke(); } }
/* L'ÉPONGE pleine de mousse */
function epongeTa19P(c,x,y,s,T=0){ c.fillStyle='#ffd43b'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.roundRect(x-34*s,y-20*s,68*s,40*s,10*s); c.fill(); c.stroke(); c.fillStyle='#fff'; c.strokeStyle='#74c0fc'; c.lineWidth=2.5; for(let i=0;i<7;i++){ const a=i*.9+T*.8; c.beginPath(); c.arc(x+Math.cos(a)*40*s,y+14*s+Math.sin(a)*22*s,(9+i%3*4)*s,0,7); c.fill(); c.stroke(); } }
/* Morgane : combinaison bleue, bottes jaunes */
function morganeTa19P(c,x,yBas,s,o={}){ persoTa19P(c,x,yBas,s,{haut:'#1971c2',bas:'#1971c2',bottes:'#f5a50a',peau:'#f1c27d',cheveux:'#a8480f',coupe:'chignon',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#d0ebff'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-400); c.lineTo(0,-215); c.stroke(); c.fillStyle='#f5a50a'; c.beginPath(); c.roundRect(-58,-74,54,50,8); c.roundRect(4,-74,54,50,8); c.fill(); c.restore(); }
/* La station de lavage : carreaux clairs, rouleau, sol mouillé */
function stationTa19P(c){ c.fillStyle='#e3fafc'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#c5ebf0'; c.lineWidth=3; for(let x=-100;x<1200;x+=75){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,560); c.stroke(); } for(let y=-20;y<560;y+=75){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); }
  c.fillStyle='#adb5bd'; c.fillRect(-140,560,1340,260); c.fillStyle='rgba(165,216,255,.6)'; c.beginPath(); c.ellipse(700,668,420,40,0,0,7); c.fill();
  c.fillStyle='#1864ab'; c.fillRect(-60,60,22,500); c.fillStyle='#4dabf7'; for(let i=0;i<9;i++){ c.beginPath(); c.roundRect(-96,110+i*48,94,38,18); c.fill(); } }

FILMS['table-4']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.905, '01-compter':10.255, '02-double':11.44, '03-voisin':9.235, '04-question':14.21, '04b-reponse':12.09, '05-question':15.285, '05b-reponse':14.585, '06-appris':7.315, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-4'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const COUL=['#e03131','#f5c211','#2b8a3e','#ae3ec9','#0c8599','#e8590c','#e64980','#5f3dc4','#74b816','#4c6ef5'];
  const finTitre=m0('Morgane')-.08, tLav=m0('laveuse'), tFro=m0('frotte'), tRo=m0('roues'), t40=m0('quatre');
  const tCinq=m1('Cinq'), tc=[m1('quatre',3),m1('huit'),m1('douze'),m1('seize'),m1('vingt')], tC2=m1('Cinq',2), tFo1=m1('fois'), tQu1=m1('quatre',4), tV2=m1('vingt',2);
  const tSept=m2('Sept'), tFo2=m2('fois'), tQu2=m2('quatre'), tRe=m2('double'), tD3=m2('double',3), t14=m2('quatorze'), t28=m2('vingt-huit');
  const t9=m3('neuf'), tFo3=m3('fois'), tQu3=m3('quatre'), tDix=m3('Dix'), t40v=m3('quarante'), tEnl=m3("J'enlève"), tQu3b=m3('quatre',2), t36=m3('trente-six');
  const tSixQ=mq1('Six'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tLe=mr1('Le'), tDb=mr1('double'), t12=mr1('douze'), t24=mr1('vingt-quatre'), tAdd=mr1('additionne'), tQuR=mr1('quatre'), tArr=mr1("s'arrête"), tDb3=mr1('double',3);
  const tCe=mq2('Ce'), t32Q=mq2('trente-deux'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tEnv=mr2("l'envers"), tMoi=mr2('moitié'), t16=mr2('seize'), t8=mr2('huit'), tH2=mr2('Huit',2), tFoR=mr2('fois'), tQuR2=mr2('quatre'), t32=mr2('trente-deux'), tArr2=mr2("s'arrête"), tMoi3=mr2('moitié',3), tEn2=mr2('enlève'), tQuR3=mr2('quatre',2);
  const tA1=mA('Fois'), tA2=mA('Et'), rep1=tLe-.12, rep2=tEnv-.35;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa19P(c,T,1,-20,170,[`fois 4${NBSP}:`,'le double du double'],tA1,{taille:80,coul:'#74c0fc'});
      apprisTa19P(c,T,2,-20,450,[`à l'envers${NBSP}:`,'la moitié de la moitié'],tA2,{taille:80});
      voitureTa19P(c,945,198,270,COUL[0],{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* 32 roues : la moitié de la moitié */
      chaineTA(c,T,205,165,[['32',tEnv],['16',t16],['8',t8]],{taille:104,mot:'moitié',maxW:550});
      ligneTA(c,T,205,285,[['8',tH2,OK],['×',tFoR,J],['4',tQuR2],['=',t32],['32',t32]],92,{maxW:540});
      placesTA(8,4,205,416,610,170).forEach(p=>{ const t=tH2+p.i*.12; if(T>=t) voitureTa19P(c,p.x,p.y+32,124,COUL[p.i],{z:zoom(T,t,.3)}); });
      piegeTA(c,T,'A',-50,565,[`16${NBSP}: une seule moitié`],R2('A'),tArr2,tMoi3,{taille:48});
      piegeTA(c,T,'B',-50,662,[`32 − 4 = 28`],R2('B'),tEn2,tQuR3+.4,{taille:54}); }
    else if(T>=q2){ /* le compteur du soir : 32 roues lavées */
      c.fillStyle='#212529'; c.strokeStyle='#adb5bd'; c.lineWidth=7; c.beginPath(); c.roundRect(-45,25,500,175,22); c.fill(); c.stroke();
      if(T>=t32Q){ ecrire(c,'32',60,114,128*Math.min(1.06,zoom(T,t32Q,.3)),'#8ce99a'); ecrire(c,'roues',300,76,56,'#8ce99a'); ecrire(c,'lavées',300,142,56,'#8ce99a'); }
      morganeTa19P(c,60,612,.68,{brasD:[[96,-300],[150,-262]]}); seauTa19P(c,350,602,150); epongeTa19P(c,167,434,.75);
      ligneTA(c,T,205,672,[['?',tComb2,RG],['×',tComb2,J],['4',tComb2],['=',tComb2],['32',tComb2]],84); }
    else if(T>=rep1){ /* 6 → 12 → 24 */
      chaineTA(c,T,205,165,[['6',tLe],['12',t12],['24',t24]],{taille:110,maxW:540});
      placesTA(6,3,205,350,610,250).forEach(p=>voitureTa19P(c,p.x,p.y+46,168,COUL[p.i],{lueur:T>=t24&&T<R1('B')?.9:0}));
      piegeTA(c,T,'B',-50,540,[`6 + 4 = 10`],R1('B'),tAdd,tQuR,{taille:54});
      piegeTA(c,T,'C',-50,650,[`12${NBSP}: un seul double`],R1('C'),tArr,tDb3,{taille:50}); }
    else if(T>=q1){ /* 6 voitures pleines de mousse */
      ligneTA(c,T,205,62,[['6',tSixQ],['×',tSixQ+.4,J],['4',tSixQ+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      placesTA(6,2,205,420,610,570).forEach(p=>{ const t=tSixQ+p.i*.1; if(T>=t) voitureTa19P(c,p.x,p.y+70,262,COUL[p.i],{z:zoom(T,t,.25),mousse:true}); }); }
    else if(T>=l3){ /* 9 × 4 : 10 × 4 moins une voiture */
      ligneTA(c,T,528,65,[['9',t9],['×',tFo3,J],['4',tQu3],['=',tQu3+.3],[T>=t36?'36':'?',T>=t36?t36:tQu3+.3,T>=t36?OK:RG]],108);
      const u=entreE(T,tEnl,tEnl+1.2); placesTA(10,5,520,285,1200,320).forEach(p=>{ const t=tDix+p.i*.05, d=p.i===9; if(T<t||(d&&u>=1)) return; c.save(); if(d){ c.globalAlpha=1-u; c.translate(u*130,0); } voitureTa19P(c,p.x,p.y+60,212,COUL[p.i],{z:zoom(T,t,.25),lueur:d&&T>=tEnl-.2?.9:0}); c.restore(); });
      ligneTA(c,T,528,515,[['10 × 4',tDix],['=',t40v],['40',t40v]],100);
      ligneTA(c,T,528,640,[['40',tEnl],['−',tEnl+.3,J],['4',tQu3b],['=',t36],['36',t36,OK]],108); }
    else if(T>=l2){ /* 7 × 4 : le double du double */
      ligneTA(c,T,400,110,[['7',tSept],['×',tFo2,J],['4',tQu2],['=',tQu2+.3],[T>=t28?'28':'?',T>=t28?t28:tQu2+.3,T>=t28?OK:RG]],136); voitureTa19P(c,960,185,290,COUL[0],{z:zoom(T,tQu2,.25),lueur:T<tRe?.9:0});
      chaineTA(c,T,528,460,[['7',tD3],['14',t14],['28',t28]],{taille:170,maxW:1000});
      if(T>=tRe) ecrire(c,`fois 4${NBSP}: le double du double`,528,640,72*Math.min(1.04,zoom(T,tRe,.3)),J); }
    else if(T>=l1){ /* 5 voitures : compter de quatre en quatre */
      const n=tc.filter(t=>T>=t).length, X=i=>40+i*240;
      for(let i=0;i<5;i++){ const t=tCinq+i*.1; if(T>=t) voitureTa19P(c,X(i),270,222,COUL[i],{z:zoom(T,t,.25),lueur:i===n-1&&T<tC2?.95:0}); if(T>=tc[i]) ecrire(c,String(4*i+4),X(i),380,112*Math.min(1.08,zoom(T,tc[i],.35)),i===4?OK:B); }
      ligneTA(c,T,528,575,[['5',tC2],['×',tFo1,J],['4',tQu1],['=',tV2],['20',tV2,OK]],140); }
    else { /* l'accroche : la station de lavage */
      stationTa19P(c); voitureTa19P(c,640,690,740,COUL[0],{lueur:T>=tRo?.9:0}); const f=T*6; /* l'éponge tourne sur la roue avant */
      seauTa19P(c,60,700,120); morganeTa19P(c,250,745,1.0,{brasD:[[104,-250],[168+Math.cos(f)*12,-146+Math.sin(f)*9]]}); epongeTa19P(c,432+Math.cos(f)*12,612+Math.sin(f)*9,.95,T);
      et(c,T,finTitre+.08,'Morgane',275,65,62,BLEU); et(c,T,tLav,'laveuse de voitures',800,65,60,VERT); if(T<tRo) et(c,T,tFro,'elle frotte, elle rince',800,190,54,ORANGE); et(c,T,t40,'4 roues',800,190,76,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien de roues',tComb,mq1('de'),mq1('roues')),ph(`à frotter${NBSP}?`,mq1('frotter')-.2,mq1('frotter'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['24','vingt-quatre'],['10','dix'],['12','douze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`24${NBSP}roues`,t24)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien',tComb2),ph(`de voitures${NBSP}?`,mq2('de'),mq2('voitures'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['16','seize'],['28','vingt-huit'],['8','huit']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`8${NBSP}voitures`,t8)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t28+.8,'La table<br>de 4');
  return { clips,FIN,titre:"Les roues de la laveuse de voitures",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
