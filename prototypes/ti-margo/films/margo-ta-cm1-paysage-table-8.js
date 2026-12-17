/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 23 : « Les parapluies du réparateur » (micro table_8), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-8-paysage.json.
   Loïc, réparateur : 1 parapluie = 8 baleines. 4 × 8 = 32 ; 7 × 8 = 56 par trois doubles ; 9 × 8 = 80 − 8 = 72.
   Q1 : 6 parapluies ; A 24, B 48, C 14 → B. Q2 : 40 baleines neuves ; A 10, B 32, C 5 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta23P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa23P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa23P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un PARAPLUIE ouvert vu de dessus, ses 8 baleines : (x, y) le centre, r ; on = nombre de baleines éclairées ; rot */
function parapluieTa23P(c,x,y,r,coul,{z=1,on=0,rot=.12,alpha=1}={}){ if(z<=0||alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(rot); const k=Math.min(1.06,z)*r/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; const P=i=>[Math.sin(i*Math.PI/4)*93,-Math.cos(i*Math.PI/4)*93];
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(...P(0)); for(let i=1;i<=8;i++){ const a=(i-.5)*Math.PI/4; c.quadraticCurveTo(Math.sin(a)*76,-Math.cos(a)*76,...P(i)); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.2)'; for(let i=0;i<8;i+=2){ c.beginPath(); c.moveTo(0,0); c.lineTo(...P(i)); const a=(i+.5)*Math.PI/4; c.quadraticCurveTo(Math.sin(a)*76,-Math.cos(a)*76,...P(i+1)); c.closePath(); c.fill(); }
  for(let i=0;i<8;i++){ const [a,b]=P(i), al=i<on; c.strokeStyle=al?'#ffd43b':'#f8f9fa'; c.lineWidth=al?8:5; c.beginPath(); c.moveTo(0,0); c.lineTo(a,b); c.stroke(); c.fillStyle=al?'#ffd43b':'#f8f9fa'; c.strokeStyle='#212529'; c.lineWidth=1.6; c.beginPath(); c.arc(a,b,6.5,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,8,0,7); c.fill(); c.restore(); }
/* Un parapluie FERMÉ, debout, la pointe en bas : (x, yBas), h */
function fermeTa23P(c,x,yBas,h,coul,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z)*h/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-12); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-70); c.lineTo(0,-92); c.quadraticCurveTo(0,-100,8,-100); c.quadraticCurveTo(15,-100,15,-91); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-10); c.lineTo(-13,-72); c.lineTo(-5,-76); c.lineTo(0,-72); c.lineTo(5,-76); c.lineTo(13,-72); c.closePath(); c.fill(); c.stroke(); c.lineWidth=1.4; c.beginPath(); c.moveTo(0,-12); c.lineTo(-4,-73); c.moveTo(0,-12); c.lineTo(5,-73); c.stroke(); c.restore(); }
/* Une PINCE : (x, y) l'articulation, l la longueur, rot */
function pinceTa23P(c,x,y,l,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); const k=l/100; c.scale(k,k); c.lineCap='round'; c.lineJoin='round'; for(const sg of [-1,1]){ c.strokeStyle='#e03131'; c.lineWidth=11; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(sg*20,20,sg*13,62); c.stroke(); c.fillStyle='#adb5bd'; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.moveTo(0,4); c.lineTo(sg*12,-8); c.lineTo(sg*2,-38); c.lineTo(0,-38); c.closePath(); c.fill(); c.stroke(); } c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.restore(); }
/* Une BOBINE de fil et son aiguille : (x, y), w */
function bobineTa23P(c,x,y,w,coul){ c.save(); c.fillStyle='#d9a066'; c.strokeStyle='#4a2508'; c.lineWidth=w*.04; for(const dy of [-.5,.36]){ c.beginPath(); c.roundRect(x-w/2,y+dy*w,w,w*.14,w*.05); c.fill(); c.stroke(); } c.fillStyle=coul; c.beginPath(); c.rect(x-w*.36,y-w*.36,w*.72,w*.72); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.5)'; for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(x-w*.34,y-w*.36+i*w*.145); c.lineTo(x+w*.34,y-w*.36+i*w*.145); c.stroke(); } c.restore(); }
/* Loïc, le réparateur : chemise rayée, tablier de toile */
function loicTa23P(c,x,yBas,s,o={}){ persoTa23P(c,x,yBas,s,{haut:'#4c6ef5',bas:'#343a40',tablier:'#d9a066',peau:'#f1c27d',cheveux:'#a8480f',...o}); }
/* La boutique : mur, étagère de parapluies fermés, établi */
function boutiqueTa23P(c,C){ c.fillStyle='#fff4e6'; c.fillRect(-140,-60,1340,860); c.fillStyle='#8a5a2b'; c.fillRect(-85,330,280,16); C.slice(1,5).forEach((q,i)=>fermeTa23P(c,-52+i*70,328,170,q)); c.fillStyle='#d9a066'; c.fillRect(-140,560,1340,300); c.fillStyle='#b5763a'; c.fillRect(-140,552,1340,16); }

FILMS['table-8']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.735, '01-compter':8.425, '02-doubles':12.245, '03-voisin':8.87, '04-question':16.07, '04b-reponse':10.68, '05-question':17.475, '05b-reponse':14.66, '06-appris':6.895, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-8'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const C=['#e03131','#1c7ed6','#2f9e44','#ae3ec9','#f76707','#0c8599','#e64980','#5f3dc4','#c2255c','#087f5b'];
  const finTitre=m0('Loïc')-.08, tRep=m0('réparateur'), tRed=m0('redresse'), tRec=m0('recoud'), tCes=m0('Ces'), tBal=m0('baleines'), tPa0=m0('parapluie'), t80=m0('huit');
  const tQu=m1('Quatre'), tc=[m1('huit'),m1('seize'),m1('vingt-quatre'),m1('trente-deux')], tQ2=m1('Quatre',2), tFo1=m1('fois'), tH1=m1('huit',2), t32=m1('trente-deux',2);
  const tS2=m2('Sept'), tFo2=m2('fois'), tH2=m2('huit'), tF2b=m2('Fois',2), tTrois=m2('trois'), tS2b=m2('sept',2), t14=m2('quatorze'), t28=m2('vingt-huit'), t56=m2('cinquante-six');
  const tN3=m3('Neuf'), tFo3=m3('fois'), tH3=m3('huit'), tDix=m3('dix'), tFo3b=m3('fois',2), tH3b=m3('huit',2), t80b=m3('quatre-vingts'), tEnl3=m3("j'enlève"), tH3c=m3('huit',3), t72=m3('soixante-douze');
  const tSiQ=mq1('six'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tTr=mr1('Trois'), t12=mr1('douze'), t24=mr1('vingt-quatre'), t48=mr1('quarante-huit'), tArr=mr1("s'arrête"), tDbA=mr1('double'), tAdd=mr1('additionne'), tHuR=mr1('huit');
  const t40Q=mq2('quarante'), tPar=mq2('huit'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tInv=mr2("l'envers"), t20=mr2('vingt'), t10=mr2('dix'), t5=mr2('cinq'), tCi=mr2('Cinq',2), tFoR=mr2('fois'), tHR=mr2('huit'), t40=mr2('quarante'), tArr2=mr2("s'arrête"), tMo2=mr2('moitié'), tEnl=mr2('enlève'), tTab=mr2('table');
  const tA1=mA('Fois'), tAt=mA('trois'), tA2=mA('Et'), tAm=mA('trois',2), rep1=tTr-.12, rep2=tInv-.2;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa23P(c,T,1,-20,165,[`fois 8${NBSP}:`,'3 doubles de suite'],tA1,{taille:88,coul:'#74c0fc'});
      apprisTa23P(c,T,2,-20,440,[`à l'envers${NBSP}:`,'3 moitiés de suite'],tA2,{taille:88});
      parapluieTa23P(c,1000,180,118,C[0],{z:zoom(T,tA1,.3)}); }
    else if(T>=rep2){ /* trois moitiés de 40 */
      chaineTA(c,T,200,178,[['40',tInv],['20',t20],['10',t10],['5',t5]],{taille:100,mot:'moitié',maxW:560});
      ligneTA(c,T,200,300,[['5',tCi,OK],['×',tFoR,J],['8',tHR],['=',t40],['40',t40]],98,{maxW:540});
      for(let i=0;i<5;i++){ const t=tCi+i*.16; if(T>=t) parapluieTa23P(c,-34+i*117,425,50,C[i],{z:zoom(T,t,.25)}); }
      piegeTA(c,T,'A',-50,550,['il manque une moitié'],R2('A'),tArr2,tMo2,{taille:50});
      piegeTA(c,T,'B',-50,658,[`40 − 8 = 32`],R2('B'),tEnl,tTab,{taille:54}); }
    else if(T>=q2){ /* le paquet vide */
      et(c,T,t40Q,'40 baleines neuves',205,52,54,ORANGE);
      loicTa23P(c,10,704,.88,{brasD:[[96,-300],[132,-348]]}); pinceTa23P(c,132,372,88,.35);
      if(T>=t40Q){ c.save(); c.translate(340,300); c.rotate(-.05); c.fillStyle='#e7f5ff'; c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.roundRect(-118,-150,236,290,14); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-118,-150,236,62,[14,14,0,0]); c.fill(); ecrire(c,'BALEINES',0,-117,40,'#fff'); c.setLineDash([14,12]); c.strokeStyle='#a5d8ff'; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(-76+i*38,-60); c.lineTo(-76+i*38,52); c.stroke(); } c.setLineDash([]); ecrire(c,'vide',0,98,52,'#1c7ed6'); c.restore(); }
      et(c,T,tPar,'8 par parapluie',296,580,44,BLEU); }
    else if(T>=rep1){ /* trois doubles de 6 */
      chaineTA(c,T,200,178,[['6',tTr],['12',t12],['24',t24],['48',t48]],{taille:104,maxW:560});
      for(let i=0;i<6;i++) parapluieTa23P(c,38+(i%3)*165,308+Math.floor(i/3)*145,66,C[i],{on:T>=t48?8:T>=t24?4:T>=t12?2:1});
      piegeTA(c,T,'A',-50,580,['il manque un double'],R1('A'),tArr,tDbA,{taille:50});
      piegeTA(c,T,'C',-50,668,[`6 + 8 = 14`],R1('C'),tAdd,tHuR,{taille:54}); }
    else if(T>=q1){ /* 6 parapluies */
      ligneTA(c,T,200,60,[['6',tSiQ],['×',tSiQ+.4,J],['8',tSiQ+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      for(let i=0;i<6;i++){ const t=tSiQ+i*.1; if(T>=t) parapluieTa23P(c,6+(i%3)*195,222+Math.floor(i/3)*200,92,C[i],{z:zoom(T,t,.25)}); }
      pinceTa23P(c,110,610,130,1.35); bobineTa23P(c,300,612,105,'#e03131'); }
    else if(T>=l3){ /* 10 parapluies, un se ferme */
      ligneTA(c,T,520,70,[['9',tN3],['×',tFo3,J],['8',tH3],['=',tH3+.3],[T>=t72?'72':'?',T>=t72?t72:tH3+.3,T>=t72?OK:RG]],116);
      for(let i=0;i<10;i++){ const t=tDix+i*.05; if(T<t) continue; const x=100+(i%5)*210, y=234+Math.floor(i/5)*195; if(i===9&&T>=tEnl3+.3) fermeTa23P(c,x,y+85,170,'#868e96',zoom(T,tEnl3+.3,.3)); else parapluieTa23P(c,x,y,88,C[i],{z:zoom(T,t,.25)}); }
      ligneTA(c,T,170,620,[['10',tDix],['×',tFo3b,J],['8',tH3b],['=',t80b],['80',t80b]],96,{maxW:460}); ligneTA(c,T,850,620,[['80',tEnl3],['−',tEnl3+.2,J],['8',tH3c,J],['=',t72],['72',t72,OK]],96,{maxW:460}); }
    else if(T>=l2){ /* 7 × 8 : trois doubles */
      ligneTA(c,T,520,68,[['7',tS2],['×',tFo2,J],['8',tH2],['=',tH2+.3],[T>=t56?'56':'?',T>=t56?t56:tH2+.3,T>=t56?OK:RG]],124);
      ligneTA(c,T,520,182,[['fois 8',tF2b,J],['=',tTrois-.2],['3 doubles de suite',tTrois]],84);
      chaineTA(c,T,520,478,[['7',tS2b],['14',t14],['28',t28],['56',t56]],{taille:142,maxW:1080});
      for(let i=0;i<7;i++){ const t=tS2+i*.06; if(T>=t) parapluieTa23P(c,40+i*160,634,64,C[i],{z:zoom(T,t,.25),on:T>=t56?8:T>=t28?4:T>=t14?2:T>=tS2b?1:0}); } }
    else if(T>=l1){ /* 4 parapluies : compter de huit en huit */
      const n=tc.filter(t=>T>=t).length, X=i=>76+i*296;
      for(let i=0;i<4;i++){ const t=tQu+i*.12; if(T>=t) parapluieTa23P(c,X(i),225,138,C[i],{z:zoom(T,t,.25),on:i===n-1&&T<tQ2?8:0}); if(T>=tc[i]) ecrire(c,String(8*i+8),X(i),440,112*Math.min(1.08,zoom(T,tc[i],.35)),i===3?OK:B); }
      ligneTA(c,T,520,610,[['4',tQ2],['×',tFo1,J],['8',tH1],['=',t32],['32',t32,OK]],134); }
    else { /* l'accroche : la boutique */
      boutiqueTa23P(c,C); loicTa23P(c,350,810,1.14,{brasG:[[-104,-290],[-64,-228]],brasD:[[108,-300],[184+Math.sin(T*6)*5,-318]]});
      c.fillStyle='#d9a066'; c.fillRect(-140,640,1340,200); c.fillStyle='#b5763a'; c.fillRect(-140,632,1340,14);
      const on=T>=tCes?Math.min(8,1+Math.floor((T-tCes)/.13)):0; parapluieTa23P(c,800,350,228,C[0],{on:T>=tPa0?8:on});
      if(T<tRec) pinceTa23P(c,572+Math.sin(T*6)*6,428,104,1.1); else bobineTa23P(c,130,588,84,'#e03131'); c.fillStyle='#f1c27d'; c.beginPath(); c.arc(562+Math.sin(T*6)*6,447,17,0,7); c.fill(); if(T>=tRec&&T<tCes){ c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.setLineDash([12,9]); c.beginPath(); c.moveTo(566,445); c.quadraticCurveTo(605,470,650,430); c.stroke(); c.setLineDash([]); }
      et(c,T,finTitre+.08,'Loïc',20,60,62,BLEU); et(c,T,tRep,'réparateur de parapluies',540,60,60,VERT);
      if(T<tRec) et(c,T,tRed,'il redresse les tiges',800,672,56,ORANGE); else if(T<tBal) et(c,T,tRec,'il recoud la toile',800,672,56,ORANGE); else et(c,T,tBal,T>=t80?'1 parapluie = 8 baleines':'les baleines',720,672,58,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien',tComb),ph(`de baleines${NBSP}?`,mq1('de',2),mq1('baleines',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['24','vingt-quatre'],['48','quarante-huit'],['14','quatorze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`48${NBSP}baleines`,t48)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:[ph('Combien de parapluies',tComb2,mq2('de'),mq2('parapluies')),ph(`a-t-il réparés${NBSP}?`,mq2('a-t-il'),mq2('réparés'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['10','dix'],['32','trente-deux'],['5','cinq']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph(`5${NBSP}parapluies`,t5)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t56+.8,'La table<br>de 8');
  return { clips,FIN,titre:"Les parapluies du réparateur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
