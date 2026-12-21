/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 44 : « Les vols du pilote d'hélicoptère » (micro multiplication_defi), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-multiplication-defi-paysage.json.
   Hugo, pilote d'hélicoptère. 3 × 48 + 2 × 65 = 144 + 130 = 274 ; 198 × 4 = 792, un peu moins que 200 × 4 = 800.
   Q1 : 500 − 8 × 45 = 140 ; A 360, B 447, C 140 → C. Q2 : 135 × 26 = 810 + 2 700 = 3 510 ; A 1 080, B 3 510, C 2 700 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu44P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu44P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu44P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un HÉLICOPTÈRE rouge et blanc, de côté, le nez à droite : (x, y) le milieu de la cabine, w = la longueur totale ; vole = le rotor tourne */
function helicoMu44P(c,T,x,y,w,{vole=true,a=0,z=1}={}){ if(z<=0) return; c.save(); c.translate(x,y); c.rotate(a); const k=w/420*Math.min(1.06,z); c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#343a40'; c.lineWidth=6;
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-60,-34); c.lineTo(-236,-46); c.lineTo(-266,-104); c.lineTo(-232,-104); c.lineTo(-206,-60); c.lineTo(-60,-62); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=6; const q=vole?T*17:.7; for(const g of [0,Math.PI/2]){ c.beginPath(); c.moveTo(-246+Math.cos(q+g)*34,-80+Math.sin(q+g)*34); c.lineTo(-246-Math.cos(q+g)*34,-80-Math.sin(q+g)*34); c.stroke(); }
  c.strokeStyle='#adb5bd'; c.lineWidth=9; c.beginPath(); c.moveTo(-88,82); c.lineTo(100,82); c.quadraticCurveTo(126,80,130,62); c.moveTo(-44,40); c.lineTo(-54,82); c.moveTo(56,40); c.lineTo(66,82); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=6;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-92,-40); c.quadraticCurveTo(-70,-84,10,-84); c.quadraticCurveTo(110,-80,138,4); c.quadraticCurveTo(138,46,80,48); c.lineTo(-50,48); c.quadraticCurveTo(-96,30,-92,-40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-91,0); c.lineTo(136,0); c.quadraticCurveTo(140,46,80,48); c.lineTo(-50,48); c.quadraticCurveTo(-84,38,-91,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.moveTo(52,-72); c.quadraticCurveTo(108,-58,128,-8); c.lineTo(52,-8); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-34,-62,66,52,9); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-52,12,16,28); c.fillRect(-58,18,28,16);
  c.fillStyle='#495057'; c.fillRect(-8,-112,18,30); const L=vole?150+Math.abs(Math.cos(T*23))*50:196; c.fillStyle=vole?'rgba(206,212,218,.55)':'#ced4da'; c.beginPath(); c.ellipse(1,-116,L,vole?9:6,0,0,7); c.fill(); c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(1-L*.96,-116); c.lineTo(1+L*.96,-116); c.stroke(); c.restore(); }
/* Hugo : combinaison verte, casque de vol blanc, visière relevée, micro */
function hugoMu44P(c,x,yBas,s,o={}){ persoMu44P(c,x,yBas,s,{haut:'#2f6f4f',bas:'#2f6f4f',peau:'#e0ac69',cheveux:'#3b2314',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-196); c.stroke(); c.fillStyle='#e03131'; c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(30,-352,14,0,7); c.fill(); c.stroke(); c.fillStyle='#1f4d36'; c.beginPath(); c.roundRect(-48,-330,34,34,5); c.fill(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-60,-206); c.lineTo(60,-206); c.stroke();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.moveTo(-49,-446); c.quadraticCurveTo(-64,-534,0,-536); c.quadraticCurveTo(64,-534,49,-446); c.lineTo(34,-450); c.lineTo(35,-486); c.lineTo(-35,-486); c.lineTo(-34,-450); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-508,80,20,9); c.fill(); c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(-42,-446); c.quadraticCurveTo(-38,-428,-14,-434); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-434,7,0,7); c.fill(); c.restore(); }
/* Une CAISSE de matériel et son poids : (x, y) le centre, w, h */
function caisseMu44P(c,x,y,w,h,txt='',z=1){ if(z<=0) return; const k=Math.min(1.06,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#c98b4b'; c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,6); c.fill(); c.stroke(); c.fillStyle='#e0b070'; c.fillRect(-w/2+4,-h/2+4,w-8,h*.13); c.fillRect(-w/2+4,h/2-4-h*.13,w-8,h*.13); if(txt!=='') ecrire(c,String(txt),0,3,h*.42,'#212529'); c.restore(); }
/* Un FÛT de carburant : (x, yBas), w */
function futMu44P(c,x,yBas,w,txt,z=1){ if(z<=0) return; const k=Math.min(1.06,z), h=w*1.32; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#1c7ed6'; c.strokeStyle='#0b3d6e'; c.lineWidth=5; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(-w/2,-w*.1); c.quadraticCurveTo(0,w*.12,w/2,-w*.1); c.lineTo(w/2,-h); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(0,-h,w/2,w*.13,0,0,7); c.fill(); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.ellipse(w*.2,-h,w*.08,w*.035,0,0,7); c.fill(); for(const q of [.26,.8]){ c.beginPath(); c.moveTo(-w/2,-h*q); c.quadraticCurveTo(0,-h*q+w*.17,w/2,-h*q); c.stroke(); } if(txt!==''){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.42,-h*.7,w*.84,h*.36,7); c.fill(); ecrire(c,txt,0,-h*.52+2,w*.3,'#212529'); } c.restore(); }
/* L'AIRE d'envol au pied des montagnes */
function aireMu44P(c){ c.fillStyle='#a5d8ff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#7d8597'; for(const [x,y,w] of [[-20,150,330],[360,70,420],[760,120,360],[1100,60,380]]){ c.beginPath(); c.moveTo(x-w/2,500); c.lineTo(x,y); c.lineTo(x+w/2,500); c.closePath(); c.fill(); } c.fillStyle='#fff'; for(const [x,y,w] of [[-20,150,330],[360,70,420],[760,120,360],[1100,60,380]]){ const h=500-y, f=.27; c.beginPath(); c.moveTo(x,y); c.lineTo(x-w/2*f,y+h*f); c.lineTo(x-w*.05,y+h*f*.72); c.lineTo(x+w*.03,y+h*f*1.05); c.lineTo(x+w/2*f,y+h*f); c.closePath(); c.fill(); }
  c.fillStyle='#69b34c'; c.fillRect(-140,480,1340,330); c.fillStyle='#868e96'; c.beginPath(); c.ellipse(760,640,330,86,0,0,7); c.fill(); c.strokeStyle='#ffd43b'; c.lineWidth=10; c.beginPath(); c.ellipse(760,640,298,72,0,0,7); c.stroke(); }

FILMS['multiplication-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.545, '01-deux-etapes':16.795, '02-prevoir':12.42, '03-verifier':6.81, '04-question':21.615, '04b-reponse':16.74, '05-question':19.83, '05b-reponse':17.175, '06-appris':13.225, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplication-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Hugo')-.08, tPi=m0('pilote'), tSe=m0('secouristes'), tMa=m0('matériel'), tMt=m0('montagne');
  const n3=m1('trois'), n48=m1('quarante-huit'), n2=m1('deux'), n65=m1('soixante-cinq'), a3=m1('Trois',2), aF=m1('fois'), a48=m1('quarante-huit',2), a144=m1('cent'), b2=m1('Deux',2), bF=m1('fois',2), b65=m1('soixante-cinq',2), b130=m1('cent',2), tTo=m1('En'), t274=m1('deux',3);
  const p4=m2('Quatre'), p198=m2('cent'), tAr=m2("j'arrondis"), t200=m2('deux'), tF=m2('fois'), f4=m2('quatre',2), t800=m2('huit'), tPe=m2('peu'), tMo=m2('moins');
  const tPo=m3('pose'), t792=m3('sept'), cPe=m3('peu'), c800=m3('huit'), cOk=m3('possible');
  const t500=mq1('cinq'), t8=mq1('huit'), t45=mq1('quarante-cinq'), tComb=mq1('Combien'), tEnc=mq1('encore');
  const R1=w=>lettreT('04b-reponse',w), r8=mr1('Huit'), rF=mr1('fois'), r45=mr1('quarante-cinq'), r360=mr1('trois'), s500=mr1('Cinq'), sM=mr1('moins'), s360=mr1('trois',2), t140=mr1('cent',3), tAr1=mr1("s'arrête"), tCa=mr1('caisses'), tEn=mr1('enlève'), tSm=mr1('sans');
  const t135=mq2('cent'), t26=mq2('vingt-six'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), u135=mr2('Cent'), u6=mr2('six'), t810=mr2('huit'), v135=mr2('Cent',3), v20=mr2('vingt'), t2700=mr2('deux'), tTt=mr2('En'), t3510=mr2('trois'), tMu=mr2('multiplie'), tLi=mr2('lieu'), tOu=mr2('oublie'), tLg=mr2('ligne');
  const tA1=mA('deux'), tA2=mA("J'arrondis"), tA3=mA('vingt-six'), tA3b=mA('ligne',2), rep1=r8-.12, rep2=u135-.12;
  const suite=(s,t,d=.13)=>{ const o={}; [...s].reverse().forEach((_,i)=>{ o['udcm'[i]]=t+i*d; }); return o; };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un défi de multiplication',520,62,56,ORANGE); apprisMu44P(c,T,1,-30,185,[`2 étapes${NBSP}: ×, puis −`],tA1,{taille:72,coul:'#74c0fc'});
      apprisMu44P(c,T,2,-30,320,["j'arrondis pour prévoir :",'198 ≈ 200'],tA2,{taille:62}); apprisMu44P(c,T,3,-30,535,[`× 26${NBSP}: une ligne pour × 6,`,...(T>=tA3b?['une ligne pour × 20']:[])],tA3,{taille:62,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 135 × 26 = 810 + 2 700 */
      poseeCA(c,T,286,92,['135','26'],{taille:84,signe:'×',retenues:[{r:'d',t:t810,v:3,fin:v135-.2},{r:'c',t:t810+.13,v:2,fin:v135-.2},{r:'d',t:t2700,v:1},{r:'c',t:t2700+.13,v:0,fin:0}],partiels:[{n:'810',t:suite('810',t810)},{n:'2700',t:suite('2700',t2700),zero:true}],tSomme:tTt,res:'3510',tRes:suite('3510',t3510)});
      if(T>=u135) ecrire(c,T>=u6?'135 × 6':'135',426,298,42,'#74c0fc'); if(T>=v135) ecrire(c,T>=v20?'135 × 20':'135',426,395,42,'#ff8787');
      piegeTA(c,T,'A',-54,596,['× 2 au lieu de × 20'],R2('A'),tMu,tLi+.4,{taille:50}); piegeTA(c,T,'C',-54,674,['ligne du 6 oubliée'],R2('C'),tOu,tLg+.5,{taille:50}); }
    else if(T>=q2){ /* 135 km par jour pendant 26 jours */
      if(T>=t135) poseeCA(c,T,340,66,['135','26'],{taille:104,signe:'×',tNb:[t135,t26]}); if(T>=tComb2) ecrire(c,'?',262,318,110,J);
      helicoMu44P(c,T,36,350+Math.sin(T*1.8)*6,172); et(c,T,t135+.6,'135 km par jour',290,440,46,BLEU); et(c,T,t26+.2,'26 jours',345,548,52,ORANGE); hugoMu44P(c,28,1036,1,{brasG:[[-98,-350],[-92,-408]],brasD:[[102,-350],[62,-462]]}); }
    else if(T>=rep1){ /* 8 × 45 = 360 ; 500 − 360 = 140 */
      const K=548/500, x0=-70; for(let i=0;i<8;i++){ const t=r8+i*.07; if(T>=t) caisseMu44P(c,x0+(i+.5)*45*K,72,45*K-3,66,T>=r45?'45':'',1); } if(T>=s500){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.beginPath(); c.roundRect(x0-6,30,560,84,8); c.stroke(); ecrire(c,'500 kg',205,146,46,J); } if(T>=t140){ c.fillStyle='rgba(140,233,154,.25)'; c.fillRect(x0+360*K+2,40,140*K-6,64); ecrire(c,'140',x0+430*K,74,56*Math.min(1.06,zoom(T,t140,.35)),OK); }
      ligneTA(c,T,205,240,[['8',r8],['×',rF,J],['45',r45],['=',r360-.05],['360',r360]],108,{maxW:550}); ligneTA(c,T,205,365,[['500',s500],['−',sM,J],['360',s360],['=',t140-.05],['140',t140,OK]],108,{maxW:552});
      piegeTA(c,T,'A',-54,490,['une étape oubliée'],R1('A'),tAr1,tCa+.3,{taille:54}); piegeTA(c,T,'B',-54,625,['500 − 45 − 8',...(T>=tSm?['sans multiplier']:[])],R1('B'),tEn,tSm+.6,{taille:54}); }
    else if(T>=q1){ /* 500 kg au plus, 8 caisses de 45 kg */
      helicoMu44P(c,T,225,100+Math.sin(T*1.8)*5,290); et(c,T,t500,'500 kg au plus',205,211,50,BLEU);
      for(let i=0;i<8;i++){ const t=t8+i*.08; if(T>=t) caisseMu44P(c,-8+(i%4)*142,306+Math.floor(i/4)*98,124,82,T>=t45?'45 kg':'',zoom(T,t,.25)); } et(c,T,t45+.7,'8 caisses',350,508,50,ORANGE); et(c,T,tEnc,`encore ?${NBSP}kg`,345,620,56,ROSE); hugoMu44P(c,28,1036,1,{brasG:[[-98,-350],[-92,-408]],brasD:[[102,-350],[62,-462]]}); }
    else if(T>=l3){ /* 198 × 4 = 792 */
      poseeCA(c,T,330,180,['198','4'],{taille:136,signe:'×',tNb:[l3-1,l3-1],retenues:[{r:'d',t:t792,v:3},{r:'c',t:t792+.15,v:3}],res:'792',tRes:suite('792',t792,.15)}); et(c,T,t792+.9,'792 L',250,652,60,VERT);
      if(T<cPe) et(c,T,l3+.1,'prévu : moins de 800',800,120,48,ORANGE); ligneTA(c,T,800,240,[['792',cPe],['<',cPe+.2,J],['800',c800]],140,{maxW:600}); et(c,T,cPe+.4,'un peu moins',800,390,56,ORANGE); et(c,T,cOk,`c'est possible${NBSP}!`,800,520,64,VERT,1); }
    else if(T>=l2){ /* 4 pleins de 198 L : je prévois */
      for(let i=0;i<4;i++){ const t=p4+i*.12; if(T>=t) futMu44P(c,16+(i%2)*200,290+Math.floor(i/2)*268,166,T>=p198?'198 L':'',zoom(T,t,.25)); } et(c,T,p4+.6,'4 pleins',116,650,58,BLEU);
      et(c,T,tAr,"j'arrondis",770,72,58,ORANGE); ligneTA(c,T,770,195,[['198',tAr+.3],['≈',tAr+.5,J],['200',t200]],130,{maxW:660}); ligneTA(c,T,770,350,[['200',t200+.35],['×',tF,J],['4',f4],['=',t800-.05],['800',t800]],122,{maxW:670}); et(c,T,tMo,'un peu moins de 800 L',770,520,56,VERT); }
    else if(T>=l1){ /* 3 vols de 48 km, puis 2 vols de 65 km */
      const v=(i,t,txt,col)=>{ if(T<t) return; const y=74+i*136+(i>2?24:0); helicoMu44P(c,T+i,76,y+18,226,{z:zoom(T,t,.3)}); if(txt) et(c,T,t+.3,txt,350,y+6,50,col); };
      for(let i=0;i<3;i++) v(i,n3+i*.14,T>=n48?'48 km':'',BLEU); for(let i=3;i<5;i++) v(i,n2+(i-3)*.14,T>=n65?'65 km':'',ORANGE); if(T>=n2){ c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(-80,434); c.lineTo(440,434); c.stroke(); }
      ligneTA(c,T,805,120,[['3',a3],['×',aF,J],['48',a48],['=',a144-.05],['144',a144,'#74c0fc']],112,{maxW:620}); ligneTA(c,T,805,290,[['2',b2],['×',bF,J],['65',b65],['=',b130-.05],['130',b130,'#ffc078']],112,{maxW:620}); ligneTA(c,T,800,480,[['144',tTo,'#74c0fc'],['+',tTo+.1,J],['130',tTo+.2,'#ffc078'],['=',t274-.05],['274',t274,OK]],112,{maxW:630}); et(c,T,t274+1,'274 km en tout',805,630,60,VERT); }
    else { /* l'accroche : l'aire d'envol */
      aireMu44P(c); helicoMu44P(c,T,850,520,520,{vole:T>=tMt}); caisseMu44P(c,1010,656,130,96); caisseMu44P(c,884,664,110,80); hugoMu44P(c,480,775,1.18);
      et(c,T,finTitre+.08,'Hugo',20,62,58,BLEU); et(c,T,tPi,"pilote d'hélicoptère",155,160,46,VERT); if(T<tMa) et(c,T,tSe,'des secouristes',98,254,42,ORANGE); else if(T<tMt) et(c,T,tMa,'du matériel',78,254,44,ROSE); else et(c,T,tMt,'jusqu\'en montagne',130,254,42,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien de kilos',tComb,mq1('de',2),mq1('kilos',3)),ph(`encore${NBSP}?`,tEnc)],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['360','trois'],['447','quatre'],['140','cent',3]]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`140${NBSP}kilos`,t140)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`de kilomètres${NBSP}?`,mq2('de'),mq2('kilomètres',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`1${NBSP}080`,'mille'],[`3${NBSP}510`,'trois'],[`2${NBSP}700`,'deux']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`3${NBSP}510${NBSP}km`,t3510)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t274+1.6,'Le défi<br>en 2 étapes');
  return { clips,FIN,titre:"Les vols du pilote d'hélicoptère",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
