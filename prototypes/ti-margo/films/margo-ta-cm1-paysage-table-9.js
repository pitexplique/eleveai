/* ============================================================
   Série Ti Margo, tables de multiplication CM1 (lot 3 de la fin du CM1) — PAYSAGE 24 : « Les chemises de la repasseuse » (micro table_9), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-ta-cm1-table-9-paysage.json.
   Assia, repasseuse : 1 portant = 9 chemises. 3 × 9 = 27 ; 4 × 9 = 40 − 4 = 36 ; contrôle par la somme des chiffres.
   Q1 : 7 portants ; A 70, B 61, C 63 → C. Q2 : 54 chemises ; A 6, B 45, C 7 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ta24P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoTa24P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisTa24P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une CHEMISE sur son cintre : (x, y) le haut du crochet, w, h */
function chemiseTa24P(c,x,y,w,h,coul,alpha=1){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.lineJoin='round'; c.lineCap='round'; const l=Math.max(1.2,w*.045); c.strokeStyle='#ced4da'; c.lineWidth=l*1.6; c.beginPath(); c.moveTo(0,h*.13); c.lineTo(0,0); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=l; c.beginPath(); c.moveTo(-w*.14,h*.1); c.lineTo(-w*.34,h*.15); c.lineTo(-w*.5,h*.4); c.lineTo(-w*.33,h*.48); c.lineTo(-w*.31,h*.4); c.lineTo(-w*.31,h); c.lineTo(w*.31,h); c.lineTo(w*.31,h*.4); c.lineTo(w*.33,h*.48); c.lineTo(w*.5,h*.4); c.lineTo(w*.34,h*.15); c.lineTo(w*.14,h*.1); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-w*.17,h*.08); c.lineTo(0,h*.22); c.lineTo(w*.17,h*.08); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; for(const b of [.38,.55,.72,.88]){ c.beginPath(); c.arc(0,h*b,Math.max(1,w*.035),0,7); c.fill(); } c.restore(); }
/* Un PORTANT à roulettes : (x, y) le centre, w, h ; n places, la dernière chemise s'efface avec fin (1 → 0) ; nues = cintres vides */
const TONSTa24P=['#74c0fc','#f8f9fa','#ffa8a8','#b2f2bb','#ffec99','#d0bfff','#f8f9fa','#99e9f2','#ffc078','#fcc2d7'];
function portantTa24P(c,x,y,w,h,{n=9,z=1,fin=1,lueur=0,vide=false,d=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.05,z); c.scale(k,k); const e=Math.max(3,h*.03); c.lineCap='round'; if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.3*lueur})`; c.beginPath(); c.roundRect(-w/2-8,-h/2-6,w+16,h+12,14); c.fill(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=e*1.5; c.beginPath(); c.moveTo(-w/2+e,h/2-e*2); c.lineTo(-w/2+e,-h/2+e); c.lineTo(w/2-e,-h/2+e); c.lineTo(w/2-e,h/2-e*2); c.stroke(); c.beginPath(); c.moveTo(-w/2+e,h/2-e*3.4); c.lineTo(w/2-e,h/2-e*3.4); c.stroke(); c.fillStyle='#868e96'; for(const sg of [-1,1]){ c.beginPath(); c.arc(sg*(w/2-e),h/2-e*1.3,e*1.5,0,7); c.fill(); }
  const p=(w-e*5)/n; if(!vide) for(let i=0;i<n;i++) chemiseTa24P(c,(i-(n-1)/2)*p,-h/2+e,p*.92,Math.min(h*.8,p*2.5),TONSTa24P[(i+d)%10],i===n-1?fin:1); c.restore(); }
/* Une chemise PLIÉE, vue de côté : (x, y) le centre, w, h */
function plieeTa24P(c,x,y,w,h,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=2.5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h*.92,h*.42); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(x+w*.14,y-h*.32,w*.26,h*.48,h*.2); c.fill(); c.stroke(); c.restore(); }
/* Un FER à repasser : (x, yBas) le milieu de la semelle, w ; vapeur */
function ferTa24P(c,x,yBas,w,T=-1){ c.save(); c.translate(x,yBas); const k=w/100; c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; if(T>=0){ c.strokeStyle='rgba(173,181,189,.75)'; c.lineWidth=5; for(let i=0;i<3;i++){ const u=((T*.6+i/3)%1), a=58+i*13; c.globalAlpha=1-u; c.beginPath(); c.moveTo(a,-10-u*40); c.quadraticCurveTo(a+10,-24-u*40,a,-36-u*40); c.quadraticCurveTo(a-10,-48-u*40,a,-58-u*40); c.stroke(); } c.globalAlpha=1; }
  c.strokeStyle='#343a40'; c.lineWidth=11; c.beginPath(); c.moveTo(-34,-34); c.quadraticCurveTo(-34,-64,-8,-64); c.lineTo(12,-62); c.quadraticCurveTo(26,-60,24,-34); c.stroke(); c.fillStyle='#1c7ed6'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-48,-8); c.lineTo(-46,-38); c.lineTo(18,-38); c.quadraticCurveTo(44,-30,52,-8); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-50,-9); c.lineTo(54,-9); c.lineTo(58,0); c.lineTo(-50,0); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Assia, la repasseuse : tablier blanc, cheveux longs */
function assiaTa24P(c,x,yBas,s,o={}){ persoTa24P(c,x,yBas,s,{haut:'#e64980',bas:'#495057',tablier:'#f8f9fa',peau:'#a9714b',cheveux:'#212529',coupe:'long',...o}); }
/* Le pressing : mur clair, carrelage, machine à laver */
function pressingTa24P(c){ c.fillStyle='#e3fafc'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#c5f6fa'; c.lineWidth=4; for(let x=-99;x<1200;x+=88){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,600); c.stroke(); } for(let y=24;y<600;y+=88){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } c.fillStyle='#ced4da'; c.fillRect(-140,600,1340,260); c.fillStyle='#adb5bd'; c.fillRect(-140,594,1340,10); }

FILMS['table-9']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.345, '01-compter':7.415, '02-astuce':11.765, '03-controle':14.94, '04-question':15.455, '04b-reponse':16.275, '05-question':16.5, '05b-reponse':13.925, '06-appris':10.005, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['table-9'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Assia')-.08, tRep=m0('repasseuse'), tDef=m0('défroisse'), tPli=m0('plie'), tAcc=m0('accroche'), tSur=m0('Sur'), t90=m0('neuf');
  const tTr=m1('Trois'), tc=[m1('neuf'),m1('dix-huit'),m1('vingt-sept')], tT2=m1('Trois',2), tFo1=m1('fois'), tN1=m1('neuf',2), t27=m1('vingt-sept',2);
  const tQ=m2('Quatre'), tFo2=m2('fois'), tN2=m2('neuf'), tN2b=m2('Neuf',2), tDix=m2('dix'), tMo=m2('moins'), tUn=m2('un'), tQ2=m2('Quatre',2), tFo2b=m2('fois',2), tDix2=m2('dix',2), t40=m2('quarante'), tEnl2=m2("j'enlève"), tQ3=m2('quatre',3), t36=m2('trente-six');
  const tPour=m3('Pour'), tAdd3=m3("j'additionne"), a27=m3('Vingt-sept'), a2=m3('deux'), aP=m3('plus'), a7=m3('sept'), a9=m3('neuf'), b36=m3('Trente-six'), b3=m3('trois'), bP=m3('plus',2), b6=m3('six'), b9=m3('neuf',2), tDe1=m3("D'une"), tN31=m3('neuf',3), tD3=m3('dix'), tN32=m3('neuf',4), tTouj=m3('toujours'), tN33=m3('neuf',5);
  const t7Q=mq1('sept'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tS=mr1('Sept'), tF=mr1('fois'), tD=mr1('dix'), t70=mr1('soixante-dix'), tM=mr1('moins'), tS2=mr1('sept',2), t63=mr1('soixante-trois'), tSix=mr1('Six'), tPR=mr1('plus'), tTrR=mr1('trois'), tNR=mr1('neuf'), tBon=mr1('bon'), tOub=mr1('oublie'), tPo=mr1('portant'), tEnl=mr1('enlève'), tS3=mr1('sept',3);
  const t54Q=mq2('cinquante-quatre'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), t6=mr2('Six'), tFoR=mr2('fois'), tNe=mr2('neuf'), t54=mr2('cinquante-quatre'), t6b=mr2('six',2), tEnR=mr2('enlève'), tTab=mr2('table'), tEt=mr2('Et'), tSe=mr2('sept'), tTrop=mr2('trop');
  const tA1=mA('Sept'), tA2=mA('Et'), tAa=mA("j'additionne"), tA9=mA('neuf',2), rep1=tS-.12, rep2=t6-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTa24P(c,T,1,-20,140,['7 × 9 = 7 × 10 − 7'],tA1,{taille:92,coul:'#74c0fc'});
      apprisTa24P(c,T,2,-20,350,[`je vérifie${NBSP}: la somme`,'des chiffres fait 9'],tA2,{taille:84});
      ligneTA(c,T,46,605,[['63',tA9-1],['→',tA9-.7,J],['6',tA9-.6],['+',tA9-.45,J],['3',tA9-.3],['=',tA9],['9',tA9,OK]],104,{align:'left'}); }
    else if(T>=rep2){ /* 6 portants garnis */
      ligneTA(c,T,200,60,[['6',t6,OK],['×',tFoR,J],['9',tNe],['=',t54],['54',t54]],100,{maxW:540});
      for(let i=0;i<6;i++){ const t=t6+i*.22; if(T>=t) portantTa24P(c,58+(i%2)*288,182+Math.floor(i/2)*134,272,114,{z:zoom(T,t,.25),d:i*3}); }
      piegeTA(c,T,'B',-50,563,[`54 − 9 = 45`],R2('B'),tEnR,tTab,{taille:54});
      piegeTA(c,T,'C',-50,656,[`7 × 9 = 63${NBSP}:`,'un portant de trop'],tEt,tSe,tTrop,{taille:44}); }
    else if(T>=q2){ /* 54 chemises pliées : 14, 13, 14, 13 */
      et(c,T,t54Q,'54 chemises',200,52,60,ORANGE); c.fillStyle='#b5763a'; c.strokeStyle='#4a2508'; c.lineWidth=4; c.beginPath(); c.roundRect(-84,372,568,24,8); c.fill(); c.stroke();
      if(T>=t54Q) [14,13,14,13].forEach((n,p)=>{ for(let i=0;i<n;i++) if(T>=t54Q+i*.03) plieeTa24P(c,-12+p*141,363-i*18.5,120,17.5,TONSTa24P[(i*3+p)%10]); });
      assiaTa24P(c,14,935,.95,{brasD:[[106,-312],[128,-396]]}); portantTa24P(c,325,495,300,160,{vide:true}); et(c,T,t54Q+1.2,'9 par portant',315,652,48,BLEU); }
    else if(T>=rep1){ /* 7 × 10 − 7 */
      ligneTA(c,T,200,55,[['7',tS],['×',tF,J],['10',tD],['=',t70],['70',t70]],98,{maxW:540});
      ligneTA(c,T,200,162,[['70',tM-.2],['−',tM,J],['7',tS2,J],['=',t63],['63',t63,OK]],98,{maxW:540});
      ligneTA(c,T,200,266,[['6',tSix],['+',tPR,J],['3',tTrR],['=',tNR],['9',tNR],['✔',tBon,OK]],84,{maxW:540});
      portantTa24P(c,130,422,420,150,{n:10,fin:T>=tM?Math.max(0,1-(T-tM)/.5):1}); if(T>=tM+.4) ecrire(c,'− 1',418,425,84,J);
      piegeTA(c,T,'A',-50,580,[`70${NBSP}: rien d'enlevé`],R1('A'),tOub,tPo,{taille:52});
      piegeTA(c,T,'B',-50,670,[`70 − 9 = 61`],R1('B'),tEnl,tS3,{taille:54}); }
    else if(T>=q1){ /* 7 portants garnis */
      ligneTA(c,T,200,58,[['7',t7Q],['×',t7Q+.4,J],['9',t7Q+.6],['=',tComb],['?',tComb,RG]],96,{maxW:520});
      for(let i=0;i<7;i++){ const t=t7Q+i*.09; if(T>=t) portantTa24P(c,58+(i%2)*288,184+Math.floor(i/2)*150,272,118,{z:zoom(T,t,.25),d:i*3}); } ferTa24P(c,340,694,150,T); }
    else if(T>=l3){ /* la somme des chiffres */
      if(T>=tPour) ecrire(c,`je vérifie${NBSP}: j'additionne les chiffres`,520,66,62,J);
      ligneTA(c,T,520,205,[['27',a27],['→',a2,J],['2',a2],['+',aP,J],['7',a7],['=',a9],['9',a9,OK]],124);
      ligneTA(c,T,520,365,[['36',b36],['→',b3,J],['3',b3],['+',bP,J],['6',b6],['=',b9],['9',b9,OK]],124);
      ligneTA(c,T,520,515,[['de 1 × 9',tDe1],['à 10 × 9',tD3],[':',tN32+.3]],92); ligneTA(c,T,520,640,[['toujours',tTouj,J],['9',tN33,OK],['✔',tN33+.3,OK]],112); }
    else if(T>=l2){ /* 4 portants de 10, on enlève une chemise par portant */
      const fin=T>=tEnl2?Math.max(0,1-(T-tEnl2)/.6):1; for(let i=0;i<4;i++){ const t=tQ+i*.1; if(T>=t) portantTa24P(c,200,95+i*172,570,154,{n:10,z:zoom(T,t,.25),fin:T>=tDix2-.4?fin:0,d:i*3}); }
      ligneTA(c,T,835,95,[['4',tQ],['×',tFo2,J],['9',tN2],['=',tN2+.3],[T>=t36?'36':'?',T>=t36?t36:tN2+.3,T>=t36?OK:RG]],124,{maxW:540});
      ligneTA(c,T,835,245,[['9',tN2b],['=',tDix-.2],['10',tDix],['−',tMo,J],['1',tUn,J]],100,{maxW:540});
      ligneTA(c,T,835,410,[['4',tQ2],['×',tFo2b,J],['10',tDix2],['=',t40],['40',t40]],112,{maxW:540});
      ligneTA(c,T,835,575,[['40',tQ3-.6],['−',tQ3-.4,J],['4',tQ3,J],['=',t36],['36',t36,OK]],112,{maxW:540}); }
    else if(T>=l1){ /* 3 portants : compter de neuf en neuf */
      const n=tc.filter(t=>T>=t).length;
      for(let i=0;i<3;i++){ const t=tTr+i*.12; if(T>=t) portantTa24P(c,330,92+i*168,800,152,{z:zoom(T,t,.25),lueur:i===n-1&&T<tT2?1:0,d:i*3}); if(T>=tc[i]) ecrire(c,String(9*i+9),880,92+i*168,112*Math.min(1.08,zoom(T,tc[i],.35)),i===2?OK:B); }
      ligneTA(c,T,520,628,[['3',tT2],['×',tFo1,J],['9',tN1],['=',t27],['27',t27,OK]],134); }
    else { /* l'accroche : le pressing */
      pressingTa24P(c); portantTa24P(c,825,335,590,330,{lueur:T>=tSur?1:0}); const d=Math.sin(T*2.4)*38;
      assiaTa24P(c,130,800,1.12,{brasG:[[-104,-290],[-70,-236]],brasD:[[108,-284],[126+d*.8,-246]]});
      c.strokeStyle='#868e96'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(80,610); c.lineTo(330,800); c.moveTo(330,610); c.lineTo(80,800); c.stroke(); c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(-70,578); c.lineTo(390,578); c.quadraticCurveTo(470,582,490,602); c.lineTo(-70,612); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-30,562,400,18,8); c.fill(); c.stroke();
      ferTa24P(c,262+d,562,116,T); c.fillStyle='#a9714b'; c.beginPath(); c.arc(258+d,489,17,0,7); c.fill();
      et(c,T,finTitre+.08,'Assia',130,60,62,BLEU); et(c,T,tRep,'repasseuse',480,60,62,VERT); if(T<tSur) et(c,T,T>=tAcc?tAcc:T>=tPli?tPli:tDef,T>=tAcc?'elle accroche':T>=tPli?'elle plie':'elle défroisse',835,648,60,ORANGE); et(c,T,tSur,T>=t90?'1 portant = 9 chemises':'1 portant',800,662,52,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`de chemises${NBSP}?`,mq1('de'),mq1('chemises'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['70','soixante-dix'],['61','soixante'],['63','soixante-trois']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`63${NBSP}chemises`,t63)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien de portants',tComb2,mq2('de'),mq2('portants')),ph(`va-t-elle remplir${NBSP}?`,mq2('va-t-elle'),mq2('remplir'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['6','six'],['45','quarante-cinq'],['7','sept']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`6${NBSP}portants`,t6b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t36+.8,'La table<br>de 9');
  return { clips,FIN,titre:"Les chemises de la repasseuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
