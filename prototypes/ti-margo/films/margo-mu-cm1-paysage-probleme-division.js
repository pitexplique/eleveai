/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 49 : « Les menus de la diététicienne » (micro division_probleme), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-probleme-division-paysage.json.
   Manon, diététicienne. 28 ÷ 7 = 4 ; 7 × 4 = 28 ; une phrase pour répondre.
   Q1 : 90 ÷ 6 = 15 ; A 84, B 540, C 15 → C. Q2 : 72 ÷ 6 = 12 ; A 12, B 432, C 13 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu49P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu49P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu49P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un FRUIT : (x, y) le centre, r ; i choisit pomme rouge, orange, pomme verte, prune */
function fruitMu49P(c,x,y,r,i,z=1){ if(z<=0) return; r*=Math.min(1.08,z); c.save(); c.translate(x,y); c.fillStyle=['#e03131','#ff922b','#82c91e','#9c36b5'][i%4]; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=Math.max(1.8,r*.09); c.beginPath(); c.arc(0,r*.08,r*.9,0,7); c.fill(); c.stroke(); c.strokeStyle='#5c3a1e'; c.lineWidth=r*.16; c.lineCap='round'; c.beginPath(); c.moveTo(0,-r*.7); c.lineTo(r*.12,-r*1.08); c.stroke(); c.fillStyle='#40a02b'; c.beginPath(); c.ellipse(r*.42,-r*.95,r*.32,r*.15,-.4,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(-r*.36,-r*.24,r*.18,0,7); c.fill(); c.restore(); }
/* Une ASSIETTE équilibrée : légumes, féculents, fruits ; (x, y), r */
function assietteMu49P(c,x,y,r){ c.save(); c.translate(x,y); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke(); for(const [a,b,k] of [[Math.PI*.5,Math.PI*1.5,'#8fd17c'],[-Math.PI*.5,0,'#ffe08a'],[0,Math.PI*.5,'#ffb3a7']]){ c.fillStyle=k; c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*.82,a,b); c.closePath(); c.fill(); } c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-r*.82); c.lineTo(0,r*.82); c.moveTo(0,0); c.lineTo(r*.82,0); c.stroke();
  for(const [a,b] of [[-.5,-.32],[-.3,.02],[-.52,.3]]){ c.fillStyle='#2b8a3e'; for(const [d,e] of [[-.09,0],[.09,0],[0,-.1]]){ c.beginPath(); c.arc((a+d)*r,(b+e)*r,r*.1,0,7); c.fill(); } c.fillStyle='#b2f2bb'; c.fillRect((a-.035)*r,(b+.05)*r,r*.07,r*.14); } c.fillStyle='#c99a2e'; for(const [a,b] of [[.2,-.5],[.38,-.42],[.24,-.24],[.46,-.2],[.56,-.36],[.12,-.36]]){ c.beginPath(); c.ellipse(a*r,b*r,r*.075,r*.035,a*4,0,7); c.fill(); } fruitMu49P(c,r*.24,r*.24,r*.15,0); fruitMu49P(c,r*.46,r*.42,r*.15,1); fruitMu49P(c,r*.56,r*.16,r*.13,3); c.restore(); }
/* Manon, la diététicienne : blouse blanche à col et badge vert ; plat = [x, y] : l'assiette qu'elle montre */
function manonMu49P(c,x,yBas,s,o={}){ persoMu49P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#2f7d6b',peau:'#8d5524',cheveux:'#1a1008',coupe:'chignon',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#adb5bd'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-26,-404); c.lineTo(0,-352); c.lineTo(26,-404); c.moveTo(0,-352); c.lineTo(0,-192); c.stroke(); c.fillStyle='#20c997'; c.strokeStyle='#087f5b'; c.lineWidth=3; c.beginPath(); c.roundRect(16,-340,34,24,5); c.fill(); c.stroke(); c.restore(); }
/* Une CORBEILLE : (x, yBas), w ; les fruits se peignent AVANT (ils dépassent) */
function corbeilleMu49P(c,x,yBas,w,z=1){ if(z<=0) return; const k=Math.min(1.05,z), h=w*.42; c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#c98a4b'; c.strokeStyle='#6b431c'; c.lineWidth=4; c.lineJoin='round'; c.beginPath(); c.moveTo(-w/2,-h); c.lineTo(w/2,-h); c.lineTo(w*.36,0); c.lineTo(-w*.36,0); c.closePath(); c.fill(); c.stroke(); c.lineWidth=3; for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(i*w*.13,-h); c.lineTo(i*w*.1,0); c.stroke(); } c.beginPath(); c.moveTo(-w*.44,-h*.5); c.lineTo(w*.44,-h*.5); c.stroke(); c.beginPath(); c.roundRect(-w*.53,-h-7,w*1.06,14,7); c.fill(); c.stroke(); c.restore(); }
/* Une BASKET de marche : (x, y) le centre, w */
function basketMu49P(c,x,y,w,coul='#4dabf7'){ c.save(); c.translate(x,y); c.scale(w/100,w/100); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=4; c.fillStyle=coul; c.beginPath(); c.moveTo(-46,14); c.lineTo(-44,-28); c.lineTo(-12,-30); c.quadraticCurveTo(4,-8,30,-4); c.quadraticCurveTo(48,0,48,14); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-49,12,99,14,6); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=5; for(const k of [-6,6,18]){ c.beginPath(); c.moveTo(k-6,-20+k*.6); c.lineTo(k+4,-10+k*.2); c.stroke(); } c.restore(); }
/* Une SORTIE : une carte avec la chaussure et sa durée ; (x, y) le centre, w, h */
function sortieMu49P(c,x,y,w,h,txt,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#e6fcf5'; c.strokeStyle='#20c997'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,16); c.fill(); c.stroke(); basketMu49P(c,-w*.24,2,w*.4); if(txt) ecrire(c,txt,w*.23,3,h*.56,txt==='?'?'#e67700':'#2b8a3e'); c.restore(); }
/* Un BOL de riz : (x, y) le centre, w */
function bolMu49P(c,x,y,w,z=1){ if(z<=0) return; const k=Math.min(1.06,z)*w/60; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=2.6; c.beginPath(); c.ellipse(0,-4,22,15,0,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ff8787'; c.beginPath(); c.moveTo(-28,-4); c.lineTo(28,-4); c.quadraticCurveTo(24,22,0,22); c.quadraticCurveTo(-24,22,-28,-4); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Un SACHET de riz et ses 6 portions : (x, yBas), w, h */
function sachetMu49P(c,x,yBas,w,h,z=1){ if(z<=0) return; const k=Math.min(1.05,z); c.save(); c.translate(x,yBas); c.scale(k,k); c.fillStyle='#fff3bf'; c.strokeStyle='#e0a800'; c.lineWidth=Math.max(3,w*.03); c.lineJoin='round'; c.beginPath(); c.moveTo(-w*.44,-h); c.lineTo(w*.44,-h); c.lineTo(w*.5,-h*.86); c.lineTo(w*.48,0); c.lineTo(-w*.48,0); c.lineTo(-w*.5,-h*.86); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-w*.5,-h*.86); c.lineTo(w*.5,-h*.86); c.stroke(); ecrire(c,'riz',0,-h*.67,h*.27,'#2b8a3e'); for(let i=0;i<6;i++) bolMu49P(c,(i%3-1)*w*.3,-h*.37+Math.floor(i/3)*h*.23,w*.26); c.restore(); }
/* Le BUREAU lumineux */
function bureauMu49P(c){ c.fillStyle='#eefaf4'; c.fillRect(-140,-60,1340,860); c.fillStyle='#d9b98c'; c.fillRect(-140,560,1340,260); c.fillStyle='#fff'; c.fillRect(800,40,320,240); c.fillStyle='#a5d8ff'; c.fillRect(814,54,140,212); c.fillRect(966,54,140,212); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1050,110,28,0,7); c.fill(); }
function cocheMu49P(c,x,y,r,z=1,coul='#40c057'){ if(z<=0) return; r*=Math.min(1.1,z); c.save(); c.strokeStyle=coul; c.lineWidth=r*.36; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-r*.75,y+r*.05); c.lineTo(x-r*.2,y+r*.62); c.lineTo(x+r*.85,y-r*.7); c.stroke(); c.restore(); }
const JOURSMu49P=['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'];

FILMS['probleme-division']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.26, '01-partage':9.24, '02-mots':6.915, '03-phrase':8.32, '04-question':20.18, '04b-reponse':15.035, '05-question':18.04, '05b-reponse':16.03, '06-appris':9.565, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['probleme-division'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Manon')-.08, tDi=m0('diététicienne'), tMa=m0('manger'), tVa=m0('variés'), tMe=m0('menus');
  const t28=m1('Vingt-huit'), t7=m1('sept'), tAu=m1('autant'), t28b=m1('Vingt-huit',2), tDv=m1('divisé'), t7b=m1('sept',2), t4=m1('quatre');
  const uMo=m2('mots'), uAu=m2('autant'), uPa=m2('partage'), uDi=m2('division');
  const v7=m3('sept'), vF=m3('fois'), v4=m3('quatre'), v28=m3('vingt-huit'), vPh=m3('phrase'), vIl=m3('il');
  const q90=mq1('quatre-vingt-dix'), q6=mq1('six'), qC=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), e90=mr1('Quatre-vingt-dix'), eD=mr1('divisé'), e6=mr1('six'), e15=mr1('quinze'), e6b=mr1('six',2), eF=mr1('fois'), e15b=mr1('quinze',2), e90b=mr1('quatre-vingt-dix',2), eEn=mr1('enlève'), e6c=mr1('six',3), eMu=mr1('multiplie'), eTr=mr1('trop');
  const f6=mq2('six'), fSa=mq2('sachet'), f72=mq2('soixante-douze'), fC=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), gC=mr2('Combien'), g6=mr2('six'), g72=mr2('soixante-douze'), g6b=mr2('Six',2), gF=mr2('fois',2), g12=mr2('douze'), g72b=mr2('soixante-douze',2), g12b=mr2('douze',2), gSa=mr2('sans'), gMu=mr2('multiplie'), gAj=mr2('ajoute'), gSc=mr2('sachet');
  const tA1=mA('Un'), tA2=mA('Je',2), tA3=mA('Et'), rep1=e90-.12, rep2=gC-.12;
  /* les 7 corbeilles de la semaine, 4 fruits dans chacune ; tP = null : déjà pleines */
  const xc=j=>-10+j*176.7;
  const semaine=(c,T,tC,tP)=>{ for(let j=0;j<7;j++){ const t=tC+j*.09; if(T>=t) ecrire(c,JOURSMu49P[j],xc(j),690,46*Math.min(1.05,zoom(T,t,.3)),'#ffd43b'); }
    const F=[]; for(let i=0;i<28;i++){ const j=i%7, n=Math.floor(i/7), b=[xc(j)+(n%2?31:-31),n<2?556:504]; if(tP===null){ F.push([b[0],b[1],i,1,n]); continue; } const td=tP+i*.135, a=[-52+(i%10)*57,150+Math.floor(i/10)*66], u=douxMU((T-td)/.45), ta=t28+i*.025; if(T>=ta) F.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,i,zoom(T,ta,.25),n]); }
    F.sort((p,q)=>q[4]-p[4]); for(const [x,y,i,z] of F) fruitMu49P(c,x,y,27,i%7+Math.floor(i/7)*3,z); for(let j=0;j<7;j++){ const t=tC+j*.09; if(T>=t) corbeilleMu49P(c,xc(j),646,154,zoom(T,t,.3)); } };
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'un problème de division',520,62,60,ORANGE); apprisMu49P(c,T,1,-30,205,['partage égal, ou',`combien de groupes${NBSP}: ÷`],tA1,{taille:70,coul:'#74c0fc'});
      apprisMu49P(c,T,2,-30,435,['je vérifie en multipliant'],tA2,{taille:70}); apprisMu49P(c,T,3,-30,600,['je réponds par une phrase'],tA3,{taille:70,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 72 ÷ 6 = 12 : douze sachets */
      for(let i=0;i<12;i++) sachetMu49P(c,-43+(i%6)*99,114+Math.floor(i/6)*118,86,100,T>=gC+i*.15?zoom(T,gC+i*.15,.25):0);
      ligneTA(c,T,205,304,[['72',g72],['÷',g72-.1,J],['6',g6],['=',g12b-.05],['12',g12b,OK]],96,{maxW:550}); ligneTA(c,T,205,406,[['6',g6b],['×',gF,J],['12',g12],['=',g72b-.05],['72',g72b]],96,{maxW:550}); et(c,T,gSa,'sans reste',205,502,50,VERT);
      piegeTA(c,T,'B',-54,590,['72 × 6 = 432'],R2('B'),gMu,gMu+.7,{taille:58}); piegeTA(c,T,'C',-54,670,['un sachet en trop'],R2('C'),gAj,gSc+.4,{taille:54}); }
    else if(T>=q2){ /* 72 portions, 6 par sachet */
      ligneTA(c,T,205,60,[['72',f72],['÷',f72+.4,J],['6',f72+.5],['=',fC],['?',fC+.1,J]],108,{maxW:540}); placesTA(72,16,205,250,592,256).forEach((p,i)=>{ const t=f72+i*.015; if(T>=t) bolMu49P(c,p.x,p.y,33,zoom(T,t,.25)); });
      manonMu49P(c,18,1006,.98); et(c,T,f72+.6,'72 portions',330,424,48,ROSE); if(T>=fSa) sachetMu49P(c,325,615,132,132,zoom(T,fSa,.3)); et(c,T,f6,'6 portions',325,664,44,BLEU); }
    else if(T>=rep1){ /* 90 ÷ 6 = 15 */
      for(let i=0;i<6;i++) sortieMu49P(c,5+(i%3)*200,68+Math.floor(i/3)*118,186,104,T>=e15?'15':'',1);
      ligneTA(c,T,205,304,[['90',e90],['÷',eD,J],['6',e6],['=',e15-.05],['15',e15,OK]],96,{maxW:550}); ligneTA(c,T,205,408,[['6',e6b],['×',eF,J],['15',e15b],['=',e90b-.05],['90',e90b]],96,{maxW:550}); et(c,T,e15+.3,'15 minutes par sortie',205,506,46,VERT);
      piegeTA(c,T,'A',-54,592,['90 − 6 = 84'],R1('A'),eEn,e6c+.4,{taille:58}); piegeTA(c,T,'B',-54,671,['90 × 6 = 540'],R1('B'),eMu,eTr+.2,{taille:58}); }
    else if(T>=q1){ /* 90 minutes de marche, 6 sorties */
      ligneTA(c,T,205,64,[['90',q90],['÷',q6-.15,J],['6',q6],['=',qC],['?',qC+.1,J]],108,{maxW:540}); for(let i=0;i<6;i++){ const t=q6+i*.12; if(T>=t) sortieMu49P(c,5+(i%3)*200,192+Math.floor(i/3)*122,186,108,T>=qC?'?':'',zoom(T,t,.3)); }
      manonMu49P(c,18,1006,.98); et(c,T,q90+.6,'90 minutes',330,438,48,ROSE); et(c,T,q90+1.2,'de marche',330,530,48,ROSE); et(c,T,q6+.8,'6 sorties égales',318,640,42,BLEU); }
    else if(T>=l3){ /* je vérifie, et je réponds par une phrase */
      semaine(c,T,-9,null); ligneTA(c,T,480,90,[['7',v7],['×',vF,J],['4',v4],['=',v28-.05],['28',v28]],130,{maxW:700}); if(T>=v28+.3) cocheMu49P(c,905,90,48,zoom(T,v28+.3,.35)); if(T>=vPh&&T<vIl) et(c,T,vPh,'une phrase',520,280,66,ORANGE); et(c,T,vIl,'Il faut 4 fruits par jour.',520,280,72,VERT,1); }
    else if(T>=l2){ /* les mots du problème */
      semaine(c,T,-9,null); if(T>=l2+.05) ecrire(c,'28 fruits pour 7 jours,',520,62,68,B); if(T>=l2+.05){ ecrire(c,'autant chaque jour',520,166,84,T>=uAu?J:B); if(T>=uAu){ const u=Math.min(1,(T-uAu)/.8); c.strokeStyle='#ffa94d'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(130,224); c.lineTo(130+780*u,224); c.stroke(); } }
      et(c,T,uPa,'partage égal',195,330,62,ORANGE); et(c,T,uDi,`une division${NBSP}: ÷`,795,330,62,VERT,1); }
    else if(T>=l1){ /* 28 fruits pour 7 jours */
      semaine(c,T,t7,tAu); et(c,T,t28+.4,'28 fruits',62,56,54,ROSE); et(c,T,t7+.2,'7 jours',345,56,54,BLEU); ligneTA(c,T,820,105,[['28',t28b],['÷',tDv,J],['7',t7b],['=',t4-.05],['4',t4,OK]],120,{maxW:610}); et(c,T,t4+.3,'4 fruits par jour',820,265,58,VERT); }
    else { /* l'accroche : le bureau de Manon */
      bureauMu49P(c); persoMu49P(c,768,716,.84,{haut:'#4dabf7',bas:'#343a40',peau:'#e0ac69',cheveux:'#3b2314'}); persoMu49P(c,1052,716,.8,{brasD:[[80,-290],[56,-240]],haut:'#ffa94d',bas:'#5f3dc4',peau:'#c68642',cheveux:'#1a1008',coupe:'long'}); persoMu49P(c,913,718,.44,{haut:'#f06595',bas:'#1c7ed6',peau:'#c68642',cheveux:'#3b2314'});
      const b=Math.sin(T*1.6)*5; manonMu49P(c,420,722,1.14,{brasD:[[100,-318],[88,-338+b]]}); assietteMu49P(c,612,312+b*1.1,92); c.fillStyle='#8d5524'; c.beginPath(); c.ellipse(526,334+b*1.1,24,13,-.35,0,7); c.fill(); et(c,T,finTitre+.08,'Manon',46,62,58,BLEU); et(c,T,tDi,'diététicienne',95,160,48,VERT); if(T>=tMa) et(c,T,T>=tMe?tMe:T>=tVa?tVa-.3:tMa-.3,T>=tMe?'des menus':T>=tVa?'des repas variés':'bien manger',T>=tVa&&T<tMe?102:88,256,T>=tVa&&T<tMe?42:48,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien de minutes',qC,mq1('de',2),mq1('minutes',2)),ph(`par sortie${NBSP}?`,mq1('par',2),mq1('sortie'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['84','quatre-vingt-quatre'],['540','cinq'],['15','quinze']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`15${NBSP}minutes`,e15)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph(`Combien de sachets${NBSP}?`,fC,mq2('de',2),mq2('sachets'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['12','douze'],['432','quatre'],['13','treize']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`12${NBSP}sachets`,g12b)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,vIl+.6,'Problèmes<br>de division');
  return { clips,FIN,titre:"Les menus de la diététicienne",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
