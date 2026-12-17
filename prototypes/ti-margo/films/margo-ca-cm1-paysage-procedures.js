/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 37 : « Les exercices du kinésithérapeute » (micro calcul_procedures), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-procedures-paysage.json.
   Quentin, kinésithérapeute. 36 + 19 = 36 + 20 − 1 = 55 ; 18 × 5 = moitié de 180 = 90 ; 14 × 6 = 60 + 24 = 84 (rectangle à l'échelle).
   Q1 : 47 + 18 = 65 ; A 67, B 65, C 69 → B. Q2 : 13 × 7 = 91 ; A 91, B 70, C 73 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca37P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa37P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa37P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Quentin, le kinésithérapeute : polo blanc, pantalon bleu */
function quentinCa37P(c,x,yBas,s,o={}){ persoCa37P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#1971c2',bottes:'#e9ecef',peau:'#e0ac69',cheveux:'#5c3213',coupe:'court',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#1971c2'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); c.moveTo(-26,-404); c.lineTo(0,-372); c.lineTo(26,-404); c.moveTo(0,-372); c.lineTo(0,-340); c.stroke(); c.restore(); }
/* La TABLE et son matelas : (x, yBas) le milieu, w, h */
function tableCa37P(c,x,yBas,w,h){ c.save(); c.strokeStyle='#868e96'; c.lineWidth=14; c.lineCap='round'; for(const k of [-.42,.42]){ c.beginPath(); c.moveTo(x+k*w,yBas-h+30); c.lineTo(x+k*w,yBas-6); c.stroke(); } c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a86'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,42,16); c.fill(); c.stroke(); c.restore(); }
/* Un GARÇON allongé, la tête à gauche, un genou plié (p : 0 = tendu, 1 = plié) : (x, y) le dos sur le matelas, s. Renvoie le genou */
function garconCa37P(c,x,y,s,p){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const P='#8d5524'; const L=86, A=(x0,y0,x1,y1)=>{ c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); };
  c.strokeStyle=P; c.lineWidth=24; A(60,-20,232,-16); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(240,-24,15,24,0,0,7); c.fill();
  c.fillStyle='#f5a50a'; c.beginPath(); c.roundRect(-78,-52,130,48,20); c.fill(); c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(34,-50,60,46,16); c.fill();
  const g=.12+p*.85, kx=66+Math.cos(g)*L, ky=-26-Math.sin(g)*L, dx=Math.sqrt(Math.max(0,L*L-(ky+22)*(ky+22))), fx=kx+dx, fy=-22; c.strokeStyle='#2b8a3e'; c.lineWidth=32; A(66,-28,66+(kx-66)*.5,-28+(ky+28)*.5); c.strokeStyle=P; c.lineWidth=25; A(66+(kx-66)*.5,-28+(ky+28)*.5,kx,ky); A(kx,ky,fx,fy); c.fillStyle='#e03131'; c.beginPath(); c.ellipse(fx+10,fy+2,24,14,0,0,7); c.fill();
  c.strokeStyle=P; c.lineWidth=18; A(-56,-34,-10,-16); c.fillStyle=P; c.beginPath(); c.arc(-112,-34,34,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-118,-36,35,Math.PI*.62,Math.PI*1.5); c.fill(); c.beginPath(); c.arc(-100,-44,4,0,7); c.fill(); c.strokeStyle='#3b1d08'; c.lineWidth=4; c.beginPath(); c.arc(-92,-34,9,-.3*Math.PI,.5*Math.PI); c.stroke(); c.restore(); return [x+kx*s,y+ky*s]; }
/* Le BALLON de gymnastique et les ÉLASTIQUES pendus */
function ballonCa37P(c,x,y,r,coul){ c.save(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x-r*.36,y-r*.42,r*.2,r*.12,-.7,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.3)'; for(const k of [.35,.75]){ c.beginPath(); c.ellipse(x,y,r*k,r*.97,0,0,7); c.stroke(); } c.restore(); }
function elastiquesCa37P(c,x,y,h){ c.save(); c.strokeStyle='#8a5a34'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(x-90,y); c.lineTo(x+90,y); c.stroke(); ['#e03131','#f5a50a','#2b8a3e','#7048e8'].forEach((k,i)=>{ c.strokeStyle=k; c.lineWidth=9; c.beginPath(); c.ellipse(x-66+i*44,y+h/2,13,h/2,0,0,7); c.stroke(); }); c.restore(); }
/* Une SÉRIE : une plaque avec son nombre ; (x, y) le centre */
function serieCa37P(c,x,y,w,h,n,coul,z=1,alpha=1){ if(z<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,h*.3); c.fill(); c.stroke(); ecrire(c,String(n),0,2,h*.72,'#fff'); c.restore(); }
/* Un RECTANGLE de points, n colonnes × m lignes, coupé après la colonne k : (x0, y0) le coin, u = le pas, jour = l'écart de la coupe */
function coupeCa37P(c,x0,y0,n,m,u,k,jour,coupe){ c.save(); const C=['#1c7ed6','#e67700']; for(const [a,b,i] of [[0,k,0],[k,n,1]]){ const x=x0+a*u+(i?jour:0), w=(b-a)*u; c.fillStyle=coupe?C[i]:C[0]; c.fillRect(x,y0,w,m*u); if(coupe||!i){ } c.fillStyle='rgba(255,255,255,.55)'; for(let p=a;p<b;p++) for(let q=0;q<m;q++){ c.beginPath(); c.arc(x+(p-a+.5)*u,y0+(q+.5)*u,u*.15,0,7); c.fill(); } } c.restore(); }
/* Des TRACES DE PAS ne sont pas dessinées : on croirait qu'il faut les compter. Le TAPIS et ses deux barres : */
function tapisCa37P(c,x0,x1,y){ c.save(); c.fillStyle='#7048e8'; c.strokeStyle='#3b2a8c'; c.lineWidth=5; c.beginPath(); c.moveTo(x0+26,y-34); c.lineTo(x1-26,y-34); c.lineTo(x1,y); c.lineTo(x0,y); c.closePath(); c.fill(); c.stroke(); c.restore(); }

FILMS['procedures']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.285, '01-presque-rond':13.08, '02-fois-5':11.435, '03-decomposer':13.695, '04-question':17.0, '04b-reponse':14.65, '05-question':15.625, '05b-reponse':15.42, '06-appris':13.89, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['procedures'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Quentin')-.08, tKi=m0('kinésithérapeute'), tAi=m0('aide'), tBo=m0('bouger'), tCo=m0('compte'), tRa=m0('raccourcis');
  const t36=m1('Trente-six'), t19=m1('dix-neuf'), t19b=m1('Dix-neuf',2), tPr=m1('presque'), t36b=m1('Trente-six',2), tPl=m1('plus'), t20=m1('vingt',2), t56=m1('cinquante-six'), tUn=m1('Un'), tEn=m1("l'enlève"), t55=m1('cinquante-cinq');
  const t5=m2('Cinq'), t18=m2('dix-huit'), t5b=m2('Cinq',2), tMo=m2('moitié'), t18b=m2('Dix-huit',2), tF=m2('fois'), t10=m2('dix',2), t180=m2('cent'), tMo2=m2('moitié',2), t90=m2('quatre-vingt-dix');
  const t6=m3('Six'), t14=m3('quatorze'), tCoupe=m3('coupe'), tD=m3('dix'), t4=m3('quatre'), tDF=m3('Dix',2), t60=m3('soixante'), tQF=m3('Quatre',2), t24=m3('vingt-quatre'), t84=m3('Quatre-vingt-quatre');
  const t47Q=mq1('Quarante-sept'), t18Q=mq1('dix-huit'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), tDh=mr1('Dix-huit'), tV=mr1('vingt'), tMs=mr1('moins'), t2=mr1('deux'), t47=mr1('Quarante-sept'), tPs=mr1('plus'), tV2=mr1('vingt',2), t67=mr1('soixante-sept'), tTr=mr1('trop'), t65=mr1('soixante-cinq'), tOu=mr1('oublie'), tEnl=mr1('enlever'), tAj=mr1('ajoute');
  const t7Q=mq2('Sept'), t13Q=mq2('treize'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), tX=mr2('Dix'), tFa=mr2('fois'), t70=mr2('soixante-dix'), t3=mr2('Trois'), tFb=mr2('fois',2), t21=mr2('vingt'), t91=mr2('Quatre-vingt-onze'), tOu2=mr2('oublie'), t3o=mr2('trois',2), tAj2=mr2('ajoute'), tLi=mr2('lieu');
  const tA1=mA('Plus'), tA1b=mA('moins'), tA2=mA('Fois'), tA3=mA('grand'), rep1=tDh-.12, rep2=tX-.12, plie=T=>.5-.5*Math.cos(T*1.5);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'je regarde, puis je choisis',520,66,62,ORANGE); apprisCa37P(c,T,1,-20,215,[`+ 19${NBSP}: + 20, puis − 1`],tA1,{taille:84,coul:'#74c0fc'});
      apprisCa37P(c,T,2,-20,390,[`× 5${NBSP}: × 10, puis la moitié`],tA2,{taille:84});
      apprisCa37P(c,T,3,-20,565,[`14 × 6${NBSP}: je coupe 14`],tA3,{taille:84,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 13 × 7 = 70 + 21 */
      ecrire(c,'10',122,40,56,'#74c0fc'); ecrire(c,'3',352,40,56,'#ffc078'); ecrire(c,'7',-62,178,56,B); coupeCa37P(c,-28,76,13,7,30,10,24,true);
      ligneTA(c,T,205,332,[['10',tX],['×',tFa,J],['7',tFa+.2],['=',t70-.05],['70',t70]],76,{maxW:540}); ligneTA(c,T,205,412,[['3',t3],['×',tFb,J],['7',tFb+.2],['=',t21-.05],['21',t21]],76,{maxW:540}); ligneTA(c,T,205,494,[['70',t91-.5],['+',t91-.4,J],['21',t91-.3],['=',t91-.05],['91',t91,OK]],82,{maxW:540});
      piegeTA(c,T,'B',-54,580,['seulement 10 × 7'],R2('B'),tOu2,t3o,{taille:50}); piegeTA(c,T,'C',-54,664,['70 + 3 = 73'],R2('C'),tAj2,tLi,{taille:50}); }
    else if(T>=q2){ /* 7 séries de 13 étirements */
      ligneTA(c,T,205,64,[['13',t13Q],['×',t13Q+.1,J],['7',t13Q+.2],['=',tComb2],['?',tComb2+.1,J]],108,{maxW:540});
      placesTA(7,4,205,232,570,210,{jour:.18}).forEach((p,i)=>{ const t=t7Q+i*.1; if(T>=t) serieCa37P(c,p.x,p.y,p.w,p.h*.94,T>=t13Q?13:'','#1c7ed6',zoom(T,t,.25)); });
      const e=24*plie(T); quentinCa37P(c,90,1010,1.06,{brasG:[[-104,-380],[-112-e,-470]],brasD:[[104,-380],[112+e,-470]]}); c.save(); c.strokeStyle='#e03131'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(90-1.06*(112+e),1010-1.06*470); c.quadraticCurveTo(90,1010-1.06*(548-e*.6),90+1.06*(112+e),1010-1.06*470); c.stroke(); c.restore();
      et(c,T,t13Q+.5,'7 séries',376,560,52,BLEU); et(c,T,t13Q+.9,'de 13',376,656,52,BLEU); }
    else if(T>=rep1){ /* 47 + 20 − 2 */
      et(c,T,tV-.05,'18 = 20 − 2',205,60,62,ORANGE); ligneTA(c,T,205,190,[['47',t47],['+',tPs,J],['20',tV2],['=',t67-.05],['67',t67]],104,{maxW:550}); ligneTA(c,T,205,320,[['67',tTr-.4],['−',tTr-.3,J],['2',tTr],['=',t65-.05],['65',t65,OK]],104,{maxW:550});
      et(c,T,t65+.5,'65 pas',205,440,58,VERT);
      piegeTA(c,T,'A',-54,555,['2 de trop'],R1('A'),tOu,tEnl,{taille:58}); piegeTA(c,T,'C',-54,655,['+ 2 au lieu de − 2'],R1('C'),tAj,tAj+.8,{taille:52}); }
    else if(T>=q1){ /* 47 pas sur le tapis, puis 18 */
      ligneTA(c,T,205,64,[['47',t47Q],['+',t18Q-.1,J],['18',t18Q],['=',tComb],['?',tComb+.1,J]],108,{maxW:540});
      tapisCa37P(c,-84,480,470); const u=Math.sin(T*2.6)*14; c.save(); c.strokeStyle='#adb5bd'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-60,300); c.lineTo(470,300); c.stroke(); c.restore();
      persoCa37P(c,205,456,.6,{haut:'#f5a50a',bas:'#2b8a3e',bottes:'#e03131',peau:'#8d5524',cheveux:'#212529',brasG:[[-92,-310],[-104,-262]],brasD:[[92,-310],[104,-262]]}); c.save(); c.strokeStyle='#ced4da'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-60,330); c.lineTo(470,330); for(const k of [-40,450]){ c.moveTo(k,330); c.lineTo(k,452); } c.stroke(); c.restore();
      quentinCa37P(c,0,1085,1.02,{brasD:[[96,-330],[116,-388]]}); et(c,T,t47Q+.2,'47 pas',316,552,48,BLEU); et(c,T,t18Q+.2,'puis 18 pas',316,648,48,VERT); }
    else if(T>=l3){ /* 14 × 6 = 10 × 6 + 4 × 6 */
      const cp=T>=tCoupe, j=cp?34*Math.min(1,(T-tCoupe)/.4):0, u=50, x0=520-7*u-j/2, y0=170; ligneTA(c,T,520,54,[['14',t14],['×',t14+.15,J],['6',t14+.3]],96);
      if(T>=t6){ coupeCa37P(c,x0,y0,14,6,u,10,j,cp); ecrire(c,'6',x0-46,y0+3*u,66,B); if(!cp) ecrire(c,'14',520,y0-38,60,'#74c0fc'); if(T>=tD) ecrire(c,'10',x0+5*u,y0-38,60*Math.min(1.1,zoom(T,tD,.3)),'#74c0fc'); if(T>=t4) ecrire(c,'4',x0+12*u+j,y0-38,60*Math.min(1.1,zoom(T,t4,.3)),'#ffc078'); }
      ligneTA(c,T,x0+5*u-70,540,[['10',tDF],['×',tDF+.25,J],['6',tDF+.45],['=',t60-.05],['60',t60]],78); ligneTA(c,T,x0+12*u+j+76,540,[['4',tQF],['×',tQF+.25,J],['6',tQF+.45],['=',t24-.05],['24',t24]],78); ligneTA(c,T,520,655,[['60',t84-.45],['+',t84-.35,J],['24',t84-.25],['=',t84-.05],['84',t84,OK]],110); }
    else if(T>=l2){ /* 18 × 5 : la moitié de 18 × 10 */
      for(let i=0;i<10;i++){ const d=i>=5, t=d?t18b+(i-5)*.1:t5+i*.1; if(T>=t) serieCa37P(c,30+(d?215:0),150+(i%5)*112,186,88,T>=t18?18:'',d?'#e67700':'#1c7ed6',zoom(T,t,.25),d&&T>=tMo2?.22:1); } et(c,T,t5+.3,'5 séries',30,50,40,BLEU); if(T>=t18b) et(c,T,t18b+.3,'5 de plus',245,50,40,ORANGE); if(T>=tMo2) barreTA(c,160,640,330,110,(T-tMo2)/.5,10);
      ligneTA(c,T,745,75,[['18',t18],['×',t18+.2,J],['5',t18+.35]],118); et(c,T,tMo-.1,'5 = la moitié de 10',745,200,58,ORANGE); ligneTA(c,T,745,340,[['18',t18b],['×',tF,J],['10',t10],['=',t180-.05],['180',t180]],108,{maxW:720});
      if(T>=tMo2-.1){ c.save(); c.strokeStyle=c.fillStyle=J; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(640,420); c.lineTo(640,505); c.stroke(); c.beginPath(); c.moveTo(640,540); c.lineTo(614,498); c.lineTo(666,498); c.closePath(); c.fill(); c.restore(); ecrire(c,'la moitié',830,475,68,J); }
      ligneTA(c,T,745,625,[['18',t90-.35],['×',t90-.25,J],['5',t90-.15],['=',t90-.05],['90',t90,OK]],118,{maxW:720}); }
    else if(T>=l1){ /* 36 + 19 : + 20, puis − 1 */
      tableCa37P(c,110,640,390,200); garconCa37P(c,82,440,.86,plie(T)); et(c,T,t36+.5,'36 flexions',110,190,48,BLEU); et(c,T,t19,'puis 19',110,284,48,VERT);
      ligneTA(c,T,755,90,[['36',t36],['+',t19-.15,J],['19',t19]],128); et(c,T,tPr,`19, c'est presque 20`,755,225,58,ORANGE); ligneTA(c,T,755,380,[['36',t36b],['+',tPl,J],['20',t20],['=',t56-.05],['56',t56]],112,{maxW:720}); if(T<t55) et(c,T,tUn,'1 de trop',755,640,58,ROSE); else et(c,T,t55+.4,'55 flexions',755,640,58,VERT); ligneTA(c,T,755,520,[['56',tEn-.35],['−',tEn-.1,J],['1',tEn],['=',t55-.05],['55',t55,OK]],112,{maxW:720}); }
    else { /* l'accroche : la salle */
      c.fillStyle='#fff4e0'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffe3bf'; c.fillRect(-140,330,1340,270); c.fillStyle='#c9a27a'; c.fillRect(-140,596,1340,270); elastiquesCa37P(c,960,180,190); ballonCa37P(c,1010,590,104,'#f06595'); c.fillStyle='#7048e8'; c.beginPath(); c.ellipse(420,690,390,26,0,0,7); c.fill();
      const K=garconCa37P({save(){},restore(){},translate(){},scale(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},fill(){},ellipse(){},roundRect(){},arc(){}},420,478,1.3,plie(T)); const xq=585, yq=700, s=1.18; quentinCa37P(c,xq,yq,s,{brasG:[[-70,-290],[(K[0]+14-xq)/s,(K[1]-4-yq)/s]],brasD:[[78,-290],[(K[0]+66-xq)/s,(K[1]+44-yq)/s]]});
      tableCa37P(c,420,690,620,212); garconCa37P(c,420,478,1.3,plie(T)); c.fillStyle='#e0ac69'; c.strokeStyle='#8a5a2b'; c.lineWidth=3; c.beginPath(); c.ellipse(K[0]+6,K[1]-16,27,15,.3,0,7); c.fill(); c.stroke();
      et(c,T,finTitre+.08,'Quentin',55,62,58,BLEU); et(c,T,tKi,'kinésithérapeute',240,160,48,VERT); if(T<tCo) et(c,T,tBo,'bouger de nouveau',210,258,44,ORANGE); else et(c,T,tCo,T>=tRa?'des raccourcis !':'compter les mouvements',210,258,T>=tRa?50:40,ROSE,T>=tRa?1:0); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de pas',tComb),ph(`en tout${NBSP}?`,mq1('en'),mq1('tout'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['67','soixante-sept'],['65','soixante-cinq'],['69','soixante-neuf']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`65${NBSP}pas`,t65)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien',tComb2),ph(`d'étirements${NBSP}?`,mq2("d'étirements"))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['91','quatre-vingt-onze'],['70','soixante-dix'],['73','soixante-treize']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`91${NBSP}étirements`,t91)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t20+1,'Calculer<br>malin');
  return { clips,FIN,titre:"Les exercices du kinésithérapeute",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
