/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 33 : « Les tubes de la laborantine » (micro calcul_decimal_addition), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-ajouter-decimaux-paysage.json.
   Inaya, laborantine. 4,7 + 3,5 = 8,2 ; 2,5 + 1,25 = 3,75.
   Q1 : 6,8 + 2,6 ; A 8,4, B 8,14, C 9,4 → C. Q2 : 3,4 + 1,25 ; A 4,29, B 4,65, C 1,59 → B.
   Les tubes sont à l'échelle (gradués de 0 à 10 mL). Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca33P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa33P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa33P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un TUBE GRADUÉ de 0 à max mL : (x, yBas) le milieu du bas, w, h (du zéro au trait max) ; v = le volume, coul = le liquide ; nums = écrire 2, 4, 6, 8, 10 */
function tubeCa33P(c,x,yBas,w,h,v,coul,{max=10,nums=false,bord='#e7f5ff',trait='#fff'}={}){ c.save(); const yZ=yBas-w*.16, yV=yZ-h*v/max, yH=yZ-h-w*.34; c.lineCap='round'; c.lineJoin='round';
  if(v>0){ c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2+4,yV,w-8,yZ-yV,[0,0,w*.12,w*.12]); c.fill(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x,yV,w/2-4,w*.09,0,0,7); c.fill(); }
  c.fillStyle='rgba(255,255,255,.1)'; c.strokeStyle=bord; c.lineWidth=Math.max(4,w*.06); c.beginPath(); c.moveTo(x-w/2-w*.12,yH); c.lineTo(x-w/2,yH+w*.14); c.lineTo(x-w/2,yZ); c.lineTo(x+w/2,yZ); c.lineTo(x+w/2,yH+w*.14); c.lineTo(x+w/2+w*.06,yH); c.stroke();
  c.fillStyle='#a5d8ff'; c.beginPath(); c.roundRect(x-w*.8,yZ,w*1.6,w*.16,5); c.fill(); for(let i=1;i<=max;i++){ const y=yZ-h*i/max, g=i%5===0; c.strokeStyle=trait; c.lineWidth=g?5:3; c.beginPath(); c.moveTo(x+w/2-3,y); c.lineTo(x+w/2-w*(g?.46:.28),y); c.stroke(); if(nums&&i%2===0) ecrire(c,String(i),x+w/2+14,y,h*.1,'#1864ab','left'); } c.restore(); }
/* Inaya, la laborantine : blouse blanche, lunettes, gants bleus */
function inayaCa33P(c,x,yBas,s,o={}){ const G=o.brasG||[[-92,-290],[-58,-236]], D=o.brasD||[[92,-290],[62,-240]]; persoCa33P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#f8f9fa',bottes:'#495057',peau:'#a9714b',cheveux:'#2b1404',coupe:'chignon',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-64,-240,128,120,12); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-124); c.moveTo(-20,-402); c.lineTo(0,-356); c.lineTo(20,-402); c.stroke(); c.fillStyle='#adb5bd'; for(let i=0;i<4;i++){ c.beginPath(); c.arc(10,-330+i*52,5,0,7); c.fill(); }
  for(const [co,ma] of [G,D]){ c.strokeStyle='#4dabf7'; c.lineWidth=25; c.beginPath(); c.moveTo(co[0]+(ma[0]-co[0])*.5,co[1]+(ma[1]-co[1])*.5); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.arc(ma[0],ma[1],18,0,7); c.fill(); }
  c.strokeStyle='#1864ab'; c.fillStyle='rgba(165,216,255,.4)'; c.lineWidth=5; for(const k of [-16,16]){ c.beginPath(); c.arc(k,-464,13,0,7); c.fill(); c.stroke(); } c.beginPath(); c.moveTo(-4,-464); c.lineTo(4,-464); c.moveTo(-29,-466); c.lineTo(-40,-470); c.moveTo(29,-466); c.lineTo(40,-470); c.stroke(); c.restore(); }
/* Le LABORATOIRE : mur clair, fenêtre, étagère de flacons, paillasse */
function laboCa33P(c){ c.fillStyle='#e3fafc'; c.fillRect(-140,-60,1340,860); c.fillStyle='#fff'; c.strokeStyle='#99e9f2'; c.lineWidth=8; c.beginPath(); c.roundRect(690,180,400,150,10); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(670,318,440,16);
  ['#ff8787','#ffd43b','#69db7c','#b197fc','#ffa94d'].forEach((k,i)=>{ const x=735+i*78; c.fillStyle='rgba(231,245,255,.9)'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-10,222); c.lineTo(x-10,252); c.lineTo(x-27,314); c.lineTo(x+27,314); c.lineTo(x+10,252); c.lineTo(x+10,222); c.closePath(); c.fill(); c.stroke(); c.fillStyle=k; c.beginPath(); c.moveTo(x-16,276); c.lineTo(x-25,311); c.lineTo(x+25,311); c.lineTo(x+16,276); c.closePath(); c.fill(); }); }
/* n DIXIÈMES : petites barres de w × h, à partir de (x, y) */
function dixCa33P(c,x,y,n,w,h,pas,coul,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle=coul; c.strokeStyle='#0b2e4f'; c.lineWidth=2.5; for(let i=0;i<n;i++){ c.beginPath(); c.rect(x+i*pas,y,w,h); c.fill(); c.stroke(); } c.restore(); }
/* 2,5 → 2,50 : le nombre, « = », puis le même avec son 0 rouge */
function zeroCa33P(c,T,cx,y,n,t1,t2,t0,taille,maxW=1000){ c.save(); c.font='800 100px "Segoe UI"'; const l=s=>c.measureText(s).width/100, a=l(n), e=l('='), z=l('0'), W=2*a+e+z+.6, t=Math.min(taille,maxW/W); let x=cx-W*t/2; if(T>=t1) ecrire(c,n,x+a*t/2,y,t); x+=(a+.3)*t; if(T>=t2){ ecrire(c,'=',x+e*t/2,y,t,CRAIE.jaune); x+=(e+.3)*t; ecrire(c,n,x+a*t/2,y,t); x+=a*t; if(T>=t0) ecrire(c,'0',x+z*t/2,y,t*Math.min(1.1,zoom(T,t0,.4)),'#ff6b6b'); } c.restore(); }
const BLEUCa33P='#4dabf7', ROSECa33P='#f783ac', MAUVECa33P='#9775fa';

FILMS['ajouter-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.25, '01-aligner':11.575, '02-retenue':10.23, '03-zero':18.25, '04-question':18.765, '04b-reponse':18.275, '05-question':19.73, '05b-reponse':23.655, '06-appris':11.02, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['ajouter-decimaux'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Inaya')-.08, tLab=m0('laborantine'), tMes=m0('mesure'), tTub=m0('tubes'), tMil=m0('millilitres');
  const n47=m1('Quatre'), n35=m1('trois'), tVir=m1('pose'), a7=m1('Sept',2), aP=m1('plus',2), a5=m1('cinq',2), a12=m1('douze');
  const b10=m2('Dix'), bU=m2('unité'), b2=m2('deux'), bR=m2('retiens'), bB1=m2('un'), b4=m2('Quatre'), bP=m2('plus'), b3=m2('trois'), bP2=m2('plus',2), b1=m2('un',2), b8=m2('huit'), b82=m2('Huit',2);
  const n25=m3('deux'), n125=m3('un'), d25=m3('Deux',2), dC=m3("c'est"), d50=m3('cinquante'), z0=m3('Zéro'), zP=m3('plus',2), z5=m3('cinq',3), z5r=m3('cinq',4), e5=m3('Cinq',5), eP=m3('plus',3), e2=m3('deux',4), e7=m3('sept'), f2=m3('Deux',5), fP=m3('plus',4), f1=m3('un',2), f3=m3('trois'), t375=m3('Trois',2);
  const q68=mq1('six'), q26=mq1('deux'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r8=mr1('Huit'), rP=mr1('plus'), r6=mr1('six'), r14=mr1('quatorze'), r4=mr1('quatre'), rR=mr1('retiens'), s6=mr1('Six',2), sP=mr1('plus',2), s2=mr1('deux'), sP2=mr1('plus',3), s1=mr1('un'), s9=mr1('neuf'), t94=mr1('Neuf',2), tOu=mr1('oublie'), tRe=mr1('retenue'), tEc=mr1('écrit'), tAp=mr1('après');
  const q34=mq2('trois'), q125=mq2('un'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), v34=mr2('Trois'), vC=mr2("c'est"), v40=mr2('quarante'), u0=mr2('Zéro'), uP=mr2('plus'), u5=mr2('cinq'), u5r=mr2('cinq',2), w4=mr2('Quatre',2), wP=mr2('plus',2), w2=mr2('deux'), w6=mr2('six'), x3=mr2('Trois',3), xP=mr2('plus',3), x1=mr2('un'), x4=mr2('quatre',3), t465=mr2('Quatre',4), tAj=mr2('ajoute'), tCe=mr2('centièmes'), tAl=mr2('aligne'), tVs=mr2('virgules');
  const tA1=mA('virgule'), tA2=mA('Dix'), tA2b=mA('unité'), tA3=mA("j'ajoute"), tA25=mA('deux'), tA250=mA('deux',2);
  const rep1=r8-.15, rep2=v34-.15, tA=R1('A')-.1, tAA=R2('A')-.1;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa33P(c,T,1,-20,130,['virgule sous virgule'],tA1,{taille:88,coul:'#74c0fc'});
      apprisCa33P(c,T,2,-20,320,[`10 dixièmes = 1${NBSP}unité`],tA2,{taille:88});
      apprisCa33P(c,T,3,-20,510,['un zéro si besoin'],tA3,{taille:88,coul:'#ffd43b'}); zeroCa33P(c,T,520,630,'2,5',tA25,tA250-.3,tA250+.5,96); }
    else if(T>=rep2){ /* 3,4 + 1,25 */
      const R=poseeCA(c,T,62,112,['3,4','1,25'],{taille:104,zeros:[{l:0,r:'ce',t:v40+.3}],res:'4,65',tRes:{ce:u5r,di:w6,u:x4}}); tubeCa33P(c,440,352,84,290,T>=x4?4.65:0,MAUVECa33P); ligneTA(c,T,418,412,[['4,65 mL',t465,OK]],46);
      if(T<tAA){ zeroCa33P(c,T,160,486,'3,4',v34,vC,v40+.3,68); ligneTA(c,T,62,582,[['0',u0,'#ff6b6b'],['+',uP,J],['5',u5],['=',u5r],['5',u5r]],52); ligneTA(c,T,376,582,[['4',w4],['+',wP,J],['2',w2],['=',w6],['6',w6]],52); ligneTA(c,T,210,668,[['3',x3],['+',xP,J],['1',x1],['=',x4],['4',x4]],52); }
      piegeTA(c,T,'A',-38,510,['4 + 25 = 29','dixièmes et centièmes'],R2('A'),tAj,tCe+.2,{taille:46}); piegeTA(c,T,'C',-38,640,['virgules mal alignées'],R2('C'),tAl,tVs+.5,{taille:46}); }
    else if(T>=q2){ /* deux tubes : 3,4 mL et 1,25 mL */
      tubeCa33P(c,190,540,100,400,T>=q34?3.4*Math.min(1,(T-q34)/1.2):0,BLEUCa33P); tubeCa33P(c,410,540,100,400,T>=q125?1.25*Math.min(1,(T-q125)/1.2):0,ROSECa33P); inayaCa33P(c,-14,1010,1,{brasD:[[84,-300],[96,-352]]});
      et(c,T,q34,`3,4${NBSP}mL`,185,600,44,BLEU); et(c,T,q125,`1,25${NBSP}mL`,410,600,44,ROSE); if(T>=tComb2) ligneTA(c,T,318,678,[['3,4',tComb2],['+',tComb2+.15,J],['1,25',tComb2+.3],['=',tComb2+.45],['?',tComb2+.45,J]],66,{maxW:362}); }
    else if(T>=rep1){ /* 6,8 + 2,6 */
      poseeCA(c,T,160,126,['6,8','2,6'],{taille:112,retenues:[{r:'u',t:rR,v:1}],res:'9,4',tRes:{di:r4,u:s9}}); tubeCa33P(c,440,372,84,300,T>=s9?9.4:0,MAUVECa33P); ligneTA(c,T,432,432,[['9,4 mL',t94,OK]],50);
      if(T<tA){ ligneTA(c,T,205,526,[['8',r8],['+',rP,J],['6',r6],['=',r14],['14 dixièmes',r14]],66,{maxW:560}); ligneTA(c,T,205,636,[['6',s6],['+',sP,J],['2',s2],['+',sP2,J],['1',s1,CRAIE.ret],['=',s9],['9',s9]],66,{maxW:560}); }
      piegeTA(c,T,'A',-38,520,['retenue oubliée'],R1('A'),tOu,tRe+.4,{taille:50}); piegeTA(c,T,'B',-38,636,['14 dixièmes','écrits en entier'],R1('B'),tEc,tAp+.6,{taille:50}); }
    else if(T>=q1){ /* deux tubes : 6,8 mL et 2,6 mL */
      tubeCa33P(c,190,540,100,400,T>=q68?6.8*Math.min(1,(T-q68)/1.2):0,BLEUCa33P); tubeCa33P(c,410,540,100,400,T>=q26?2.6*Math.min(1,(T-q26)/1.2):0,ROSECa33P); inayaCa33P(c,-14,1010,1,{brasD:[[84,-300],[96,-352]]});
      et(c,T,q68,`6,8${NBSP}mL`,185,600,44,BLEU); et(c,T,q26,`2,6${NBSP}mL`,410,600,44,ROSE); if(T>=tComb) ligneTA(c,T,318,678,[['6,8',tComb],['+',tComb+.15,J],['2,6',tComb+.3],['=',tComb+.45],['?',tComb+.45,J]],66,{maxW:362}); }
    else if(T>=l3){ /* 2,5 + 1,25 : le zéro ajouté */
      if(T>=n25) poseeCA(c,T,150,200,['2,5','1,25'],{taille:136,tNb:[n25,n125],zeros:[{l:0,r:'ce',t:d50+.3}],res:'3,75',tRes:{ce:z5r,di:e7,u:f3},lueurs:{ce:T>=z0&&T<e5-.1?1:0,di:T>=e5-.1&&T<f2-.1?1:0,u:T>=f2-.1&&T<t375?1:0}});
      zeroCa33P(c,T,820,100,'2,5',d25,dC,d50+.3,108); ligneTA(c,T,820,240,[['0',z0,'#ff6b6b'],['+',zP,J],['5',z5],['=',z5r],['5',z5r]],92); ligneTA(c,T,820,350,[['5',e5],['+',eP,J],['2',e2],['=',e7],['7',e7]],92); ligneTA(c,T,820,460,[['2',f2],['+',fP,J],['1',f1],['=',f3],['3',f3]],92); ligneTA(c,T,820,610,[['3,75 mL',t375,OK]],112); }
    else if(T>=l1){ /* 4,7 + 3,5 : la retenue */
      if(T>=n47) poseeCA(c,T,240,200,['4,7','3,5'],{taille:140,tNb:[n47,n35],retenues:[{r:'u',t:bR,v:1}],res:'8,2',tRes:{di:b2,u:b8},lueurs:{di:T>=a7&&T<b4-.1?1:0,u:T>=b4-.1&&T<b82?1:0}}); if(T<a7) et(c,T,tVir,'virgule sous virgule',212,610,52,ORANGE);
      if(T<a7-.1){ tubeCa33P(c,690,545,124,400,T>=n47?4.7*Math.min(1,(T-n47)/1.2):0,BLEUCa33P); tubeCa33P(c,970,545,124,400,T>=n35?3.5*Math.min(1,(T-n35)/1.2):0,ROSECa33P); et(c,T,n47,`4,7${NBSP}mL`,690,620,64,BLEU); et(c,T,n35,`3,5${NBSP}mL`,970,620,64,ROSE); }
      else { ligneTA(c,T,810,90,[['7',a7],['+',aP,J],['5',a5],['=',a12],['12 dixièmes',a12]],84,{maxW:590});
        if(T<b10){ dixCa33P(c,566,160,7,34,90,42,BLEUCa33P,zoom(T,a7,.3)); if(T>=a5) dixCa33P(c,884,160,5,34,90,42,ROSECa33P,zoom(T,a5,.3)); }
        else { const u=Math.min(1,(T-b10)/.6), g=u*u*(3-2*u); for(let i=0;i<12;i++){ const x=i<7?566+i*42:884+(i-7)*42; if(i<10) dixCa33P(c,x+(580+i*36-x)*g,160,1,34+2*g,90,0,i<7?BLEUCa33P:ROSECa33P); else dixCa33P(c,x+(1010+(i-10)*46-x)*g,160,1,34,90,0,ROSECa33P); } c.save(); c.strokeStyle=J; c.lineWidth=7; c.globalAlpha=g; c.beginPath(); c.roundRect(572,150,376,110,8); c.stroke(); c.restore();
          ligneTA(c,T,760,316,[['1 unité',bU,J]],70); ligneTA(c,T,1048,316,[['2',b2,J]],70); }
        ligneTA(c,T,810,440,[['4',b4],['+',bP,J],['3',b3],['+',bP2,J],['1',b1,CRAIE.ret],['=',b8],['8',b8]],92,{maxW:590}); ligneTA(c,T,810,600,[['8,2 mL',b82,OK]],124); } }
    else { /* l'accroche : le laboratoire */
      c.save(); c.translate(0,40); laboCa33P(c); c.restore(); inayaCa33P(c,130,760,1.15,{brasD:[[110,-340],[190,-372]],brasG:[[-100,-300],[-40,-250]]}); c.fillStyle='#dee2e6'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(240,622,960,60,8); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(260,682,920,160);
      c.save(); c.translate(378,312); c.rotate(.95); c.fillStyle='rgba(231,245,255,.9)'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-13,-66); c.lineTo(-13,-28); c.lineTo(-42,42); c.lineTo(42,42); c.lineTo(13,-28); c.lineTo(13,-66); c.closePath(); c.fill(); c.stroke(); c.fillStyle=BLEUCa33P; c.beginPath(); c.moveTo(13,-60); c.lineTo(2,-60); c.lineTo(-30,18); c.lineTo(-40,39); c.lineTo(39,39); c.lineTo(13,-26); c.closePath(); c.fill(); c.restore();
      const v=Math.min(6,2+T*.35); c.strokeStyle=BLEUCa33P; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(436,272); c.quadraticCurveTo(478,276,480,330); c.lineTo(480,600-28*v); c.stroke(); c.save(); c.fillStyle='rgba(24,100,171,.16)'; c.beginPath(); c.roundRect(436,300,88,306,8); c.fill(); c.restore(); tubeCa33P(c,480,620,92,280,v,BLEUCa33P,{nums:true,bord:'#1864ab',trait:'#1864ab'});
      tubeCa33P(c,760,620,78,170,5,'#ff8787',{bord:'#495057',trait:'#495057'}); tubeCa33P(c,930,620,78,170,7.5,'#69db7c',{bord:'#495057',trait:'#495057'});
      et(c,T,finTitre+.08,'Inaya',30,66,62,BLEU); et(c,T,tLab,'laborantine',385,66,62,VERT); et(c,T,tMes,'mesurer, mélanger, observer',785,160,42,ORANGE); et(c,T,tMil,'mL = millilitre',800,682,50,BLEU); } 
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`en tout${NBSP}?`,mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[[`8,4${NBSP}mL`,'huit',2],[`8,14${NBSP}mL`,'huit',3],[`9,4${NBSP}mL`,'neuf']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`9,4${NBSP}millilitres`,t94)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`en tout${NBSP}?`,mq2('en'),mq2('tout'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`4,29${NBSP}mL`,'vingt-neuf'],[`4,65${NBSP}mL`,'soixante-cinq'],[`1,59${NBSP}mL`,'cinquante-neuf']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`4,65${NBSP}millilitres`,t465)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,b82+.8,'4,7 + 3,5<br>= ?');
  return { clips,FIN,titre:"Les tubes de la laborantine",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
