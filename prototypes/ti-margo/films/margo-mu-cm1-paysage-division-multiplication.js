/* ============================================================
   Série Ti Margo, multiplication et division CM1 (lot 5 de la fin du CM1) — PAYSAGE 46 : « Les élèves du moniteur de surf » (micro division_lien_multiplication), 21/12/2026.
   Voix (« go » du 21/12) : manim/voix/margo-mu-cm1-division-multiplication-paysage.json.
   Yanis, moniteur de surf. 56 ÷ 8 : 8 × ? = 56 → 7 ; famille 7, 8, 56 ; 72 ÷ 9 = 8 car 9 × 8 = 72.
   Q1 : 63 ÷ 9 = 7 ; A 6, B 54, C 7 → C. Q2 : vérifier 48 ÷ 6 = 8 ; A 6 × 8, B 48 × 6, C 48 − 6 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Mu46P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoMu46P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisMu46P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BUSTE de personne, de face : (x, y) le centre du visage, r = le rayon ; pour compter des clients, des élèves… */
function busteMu46P(c,x,y,r,{haut='#4dabf7',peau='#c68642',cheveux='#3b2314',z=1,alpha=1}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.06,z)*r/20; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k); c.lineWidth=1.6; c.strokeStyle='#212529';
  c.fillStyle=haut; c.beginPath(); c.moveTo(-24,41); c.quadraticCurveTo(-24,19,0,19); c.quadraticCurveTo(24,19,24,41); c.closePath(); c.fill(); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(0,0,19,0,7); c.fill(); c.stroke();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-3,19.5,Math.PI,0); c.quadraticCurveTo(8,-11,0,-10); c.quadraticCurveTo(-10,-11,-19.5,-3); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(-6.5,2,2.2,0,7); c.arc(6.5,2,2.2,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=2; c.beginPath(); c.arc(0,6,6,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
const HAUTSMu46P=['#4dabf7','#f06595','#69db7c','#ffa94d','#9775fa','#ff8787','#3bc9db'], PEAUXMu46P=['#c68642','#8d5524','#f1c27d','#e0ac69','#5c3a1e'], CHEVMu46P=['#3b2314','#1a1008','#b5651d','#212529','#d9a441'];
/* la même personne garde ses couleurs : mineMu46P(i) */
const mineMu46P=i=>({haut:HAUTSMu46P[(i*3)%7],peau:PEAUXMu46P[(i*2)%5],cheveux:CHEVMu46P[(i*4+1)%5]});
/* Une PLANCHE de surf : (x, y) le centre, h = sa longueur ; an = l'angle (0 = debout) */
function plancheMu46P(c,x,y,h,coul='#ffd43b',an=0,z=1){ if(z<=0) return; const k=Math.min(1.06,z), w=h*.27; c.save(); c.translate(x,y); c.rotate(an); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=Math.max(1.8,h*.016); c.beginPath(); c.moveTo(0,-h/2); c.quadraticCurveTo(w*.62,-h*.24,w*.5,h*.12); c.quadraticCurveTo(w*.44,h*.42,w*.18,h/2); c.lineTo(-w*.18,h/2); c.quadraticCurveTo(-w*.44,h*.42,-w*.5,h*.12); c.quadraticCurveTo(-w*.62,-h*.24,0,-h/2); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(1.6,h*.022); c.beginPath(); c.moveTo(0,-h*.42); c.lineTo(0,h*.45); c.stroke(); c.restore(); }
/* Yanis, le moniteur : combinaison noire à bandes turquoise */
function yanisMu46P(c,x,yBas,s,o={}){ persoMu46P(c,x,yBas,s,{haut:'#212529',bas:'#212529',peau:'#8d5524',cheveux:'#1a1008',bottes:'#8d5524',...o}); c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#3bc9db'; c.fillRect(-62,-330,124,18); c.fillRect(-48,-120,44,12); c.fillRect(4,-120,44,12); c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-400); c.lineTo(0,-338); c.stroke(); c.restore(); }
/* Un ENFANT allongé sur sa planche, qui rame ; (x, y) le centre de la planche, s ; b = le balancement du bras */
function rameMu46P(c,x,y,s,i,b){ const m=mineMu46P(i); c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.fillStyle=m.haut; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(-170,-4); c.quadraticCurveTo(-120,-20,0,-18); c.quadraticCurveTo(130,-18,186,-30); c.quadraticCurveTo(140,10,0,10); c.quadraticCurveTo(-130,10,-170,-4); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=26; c.beginPath(); c.moveTo(-130,-32); c.lineTo(-30,-36); c.stroke(); c.lineWidth=40; c.beginPath(); c.moveTo(-30,-40); c.lineTo(46,-54); c.stroke(); c.fillStyle=m.peau; c.beginPath(); c.ellipse(-146,-31,16,10,0,0,7); c.fill();
  c.lineWidth=17; c.beginPath(); c.moveTo(48,-52); c.lineTo(78+b*16,-14); c.stroke(); c.strokeStyle=m.peau; c.lineWidth=14; c.beginPath(); c.moveTo(78+b*16,-14); c.lineTo(66+b*40,22-Math.abs(b)*8); c.stroke();
  c.beginPath(); c.arc(82,-84,30,0,7); c.fill(); c.fillStyle=m.cheveux; c.beginPath(); c.arc(80,-88,31,Math.PI*.8,Math.PI*1.9); c.closePath(); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(96,-84,4,0,7); c.fill(); c.strokeStyle='#5c2d12'; c.lineWidth=3.5; c.beginPath(); c.arc(94,-74,8,.1,1.6); c.stroke(); c.restore(); }
/* Une COMBINAISON de surf : (x, y) le centre, h */
function combiMu46P(c,x,y,h,i,z=1){ if(z<=0) return; const k=Math.min(1.06,z)*h/100; c.save(); c.translate(x,y); c.scale(k,k); c.fillStyle='#495057'; c.strokeStyle='#ced4da'; c.lineWidth=2.6; c.lineJoin='round'; c.beginPath(); c.moveTo(-9,-50); c.lineTo(9,-50); c.lineTo(22,-44); c.lineTo(37,-8); c.lineTo(27,-3); c.lineTo(17,-22); c.lineTo(17,10); c.lineTo(19,50); c.lineTo(5,50); c.lineTo(0,16); c.lineTo(-5,50); c.lineTo(-19,50); c.lineTo(-17,10); c.lineTo(-17,-22); c.lineTo(-27,-3); c.lineTo(-37,-8); c.lineTo(-22,-44); c.closePath(); c.fill(); c.stroke(); c.fillStyle=['#3bc9db','#ffa94d'][i%2]; c.fillRect(-16.5,-24,33,9); c.restore(); }
/* La PLAGE et ses petites vagues */
function plageMu46P(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-140,-60,1340,860); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(1010,96,52,0,7); c.fill(); c.fillStyle='#3ba7d9'; c.fillRect(-140,270,1340,300); for(let l=0;l<3;l++){ const y=312+l*52; c.fillStyle=['#66c2e8','#8ad4ef','#c5ecf8'][l]; c.beginPath(); c.moveTo(-140,600); for(let x=-140;x<=1200;x+=20) c.lineTo(x,y+Math.sin(x*.018+l*2+T*(.7+l*.2))*9); c.lineTo(1200,600); c.closePath(); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-140,470); for(let x=-140;x<=1200;x+=20) c.lineTo(x,452+Math.sin(x*.012+T*.6)*8); c.lineTo(1200,480); c.closePath(); c.fill(); c.fillStyle='#f2d9a0'; c.beginPath(); c.moveTo(-140,800); for(let x=-140;x<=1200;x+=20) c.lineTo(x,468+Math.sin(x*.012+T*.6)*8); c.lineTo(1200,800); c.closePath(); c.fill(); }
/* Le CAHIER d'un élève : (x, y) le centre */
function cahierMu46P(c,x,y,w,h){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,14); c.fill(); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let yy=y-h/2+30;yy<y+h/2-8;yy+=30){ c.beginPath(); c.moveTo(x-w/2+5,yy); c.lineTo(x+w/2-5,yy); c.stroke(); } c.strokeStyle='#ff8787'; c.beginPath(); c.moveTo(x-w/2+44,y-h/2+4); c.lineTo(x-w/2+44,y+h/2-4); c.stroke(); c.restore(); }
function cocheMu46P(c,x,y,r,z=1,coul='#40c057'){ if(z<=0) return; r*=Math.min(1.1,z); c.save(); c.strokeStyle=coul; c.lineWidth=r*.36; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-r*.75,y+r*.05); c.lineTo(x-r*.2,y+r*.62); c.lineTo(x+r*.85,y-r*.7); c.stroke(); c.restore(); }
const PLMu46P=['#ffd43b','#74c0fc','#ff8787','#8ce99a','#ffa94d','#b197fc'];

FILMS['division-multiplication']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.965, '01-chercher':14.99, '02-famille':12.56, '03-verifier':12.46, '04-question':16.295, '04b-reponse':13.6, '05-question':18.88, '05b-reponse':11.195, '06-appris':12.42, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['division-multiplication'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Yanis')-.08, tMo=m0('moniteur'), tRa=m0('ramer'), tLe=m0('lever'), tRs=m0('respecter');
  const t56=m1('Cinquante-six'), tG=m1('groupes'), t8=m1('huit'), t56b=m1('Cinquante-six',2), tDi=m1('divisé'), t8b=m1('huit',2), t8c=m1('huit',4), tF=m1('fois'), tCo=m1('combien'), t56c=m1('cinquante-six',3), t8d=m1('Huit',5), tFb=m1('fois',2), t7=m1('sept'), t7g=m1('Sept',2);
  const tCes=m2('ces'), a7=m2('sept'), aF=m2('fois'), a8=m2('huit'), b8=m2('huit',2), bF=m2('fois',2), b7=m2('sept',2), c56=m2('cinquante-six'), cD=m2('divisé'), c8=m2('huit',3), d56=m2('cinquante-six',2), dD=m2('divisé',2), d7=m2('sept',3), tFa=m2('famille');
  const t72=m3('Soixante-douze'), t9=m3('neuf'), t8v=m3('huit'), tVe=m3('vérifier'), tMu=m3('multiplie'), t9b=m3('Neuf',2), tFv=m3('fois'), t8w=m3('huit',2), t72b=m3('soixante-douze',2), tJu=m3('juste');
  const t63Q=mq1('soixante-trois'), t9Q=mq1('neuf'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), e9=mr1('Neuf'), eF=mr1('fois'), e7=mr1('sept'), e63=mr1('soixante-trois'), e7r=mr1('sept',2), tLg=mr1('ligne'), e9b=mr1('neuf',2), e54=mr1('cinquante-quatre'), tEn=mr1('enlève'), tSe=mr1('seule');
  const tEl=mq2('élève'), f48=mq2('quarante-huit'), fD=mq2('divisé'), f6=mq2('six'), f8=mq2('huit'), tQu=mq2('Quel'), tVf=mq2('vérifie');
  const R2=w=>lettreT('05b-reponse',w), g6=mr2('Six'), gF=mr2('fois'), g8=mr2('huit'), g48=mr2('quarante-huit'), tJ2=mr2('juste'), tMu2=mr2('multiplie'), tNb=mr2('nombre'), tEn2=mr2("n'enlève"), g6c=mr2('six',2);
  const tA1=mA('Pour'), tA1b=mA('huit'), tA2=mA('Trois'), tA3=mA('Et'), rep1=e9-.12, rep2=g6-.12;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'× et ÷ vont ensemble',520,62,62,ORANGE); apprisMu46P(c,T,1,-30,195,T>=tA1b?[`56 ÷ 8${NBSP}: je cherche`,'8 × ? = 56']:[`56 ÷ 8${NBSP}: je cherche`],tA1,{taille:70,coul:'#74c0fc'});
      apprisMu46P(c,T,2,-30,415,[`une famille de 4 calculs${NBSP}:`,'7 × 8, 8 × 7, 56 ÷ 8, 56 ÷ 7'],tA2,{taille:66}); apprisMu46P(c,T,3,-30,630,['je vérifie en multipliant'],tA3,{taille:70,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 6 × 8 = 48 : la division est juste */
      cahierMu46P(c,205,104,560,162); ecrire(c,'48 ÷ 6 = 8',T>=tJ2?186:216,106,T>=tJ2?80:88,'#1c3f7a'); cocheMu46P(c,436,104,32,T>=tJ2?zoom(T,tJ2,.35):0,'#2b8a3e');
      ligneTA(c,T,205,275,[['6',g6],['×',gF,J],['8',g8],['=',g48-.05],['48',g48,OK]],112,{maxW:550}); et(c,T,tJ2,'la division est juste',205,405,50,VERT);
      piegeTA(c,T,'B',-54,540,['48 × 6 = 288'],R2('B'),tMu2,tNb+.4,{taille:58}); piegeTA(c,T,'C',-54,650,['48 − 6 = 42'],R2('C'),tEn2,g6c+.4,{taille:58}); }
    else if(T>=q2){ /* le cahier d'un élève */
      if(T>=tEl-.2){ cahierMu46P(c,205,126,570,206); ligneTA(c,T,228,130,[['48',f48,'#1c3f7a'],['÷',fD,'#e67700'],['6',f6,'#1c3f7a'],['=',f8-.1,'#1c3f7a'],['8',f8,'#1c3f7a']],98,{maxW:455}); }
      et(c,T,tQu,'quel calcul',235,300,54,ORANGE); et(c,T,tVf,`le vérifie${NBSP}?`,235,398,54,ORANGE);
      yanisMu46P(c,20,1000,.98,{haut:'#5c6770',brasD:[[84,-330],[56,-268]]}); if(T>=tEl-.2) busteMu46P(c,330,560,62,{haut:'#ff8787',peau:'#f1c27d',cheveux:'#b5651d',z:zoom(T,tEl-.2,.3)}); }
    else if(T>=rep1){ /* 9 × 7 = 63 : sept rangées de neuf */
      for(let l=0;l<7;l++){ const x=l<4?57:357, y=38+(l%4)*62+(l<4?0:31), t=e9+.1+l*.14; if(T<t) continue; c.strokeStyle='#c98a4b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-140,y+28); c.lineTo(x+140,y+28); c.stroke(); for(let i=0;i<9;i++) plancheMu46P(c,x+(i-4)*31,y,52,PLMu46P[l%6],0,zoom(T,t+i*.02,.2)); }
      ligneTA(c,T,205,325,[['9',e9],['×',eF,J],['7',e7],['=',e63-.05],['63',e63]],100,{maxW:550}); ligneTA(c,T,205,438,[['63',e7r-.35],['÷',e7r-.3,J],['9',e7r-.2],['=',e7r-.05],['7',e7r,OK]],100,{maxW:550});
      piegeTA(c,T,'A',-54,560,['9 × 6 = 54'],R1('A'),e9b,e54+.6,{taille:58}); piegeTA(c,T,'B',-54,662,['63 − 9 = 54'],R1('B'),tEn,tSe+.4,{taille:58}); }
    else if(T>=q1){ /* 63 planches, par rangées de 9 */
      ligneTA(c,T,205,64,[['9',t9Q],['×',t9Q+.1,J],['?',tComb,J],['=',tComb+.1],['63',t63Q]],108,{maxW:540});
      placesTA(63,21,205,250,590,264).forEach((p,i)=>{ const t=t63Q+i*.02; if(T>=t) plancheMu46P(c,p.x,p.y,80,PLMu46P[(i*5)%6],0,zoom(T,t,.25)); });
      yanisMu46P(c,20,1000,.98,{haut:'#5c6770',brasD:[[84,-330],[56,-268]]}); et(c,T,t63Q+.6,'63 planches',330,430,50,ROSE);
      if(T>=t9Q){ c.strokeStyle='#c98a4b'; c.lineWidth=8; c.beginPath(); c.moveTo(172,600); c.lineTo(488,600); c.stroke(); for(let i=0;i<9;i++) plancheMu46P(c,330+(i-4)*34,545,100,'#ffd43b',0,zoom(T,t9Q+i*.05,.2)); } et(c,T,t9Q+.5,'rangées de 9',318,662,46,BLEU); }
    else if(T>=l3){ /* 72 combinaisons, 8 rangées de 9 : je vérifie */
      for(let l=0;l<8;l++){ const y=48+l*88, t=T>=t9?0:t72+l*.09; if(T>=t9+l*.07){ c.strokeStyle='#c98a4b'; c.lineWidth=6; c.beginPath(); c.moveTo(-89,y-38); c.lineTo(493,y-38); c.stroke(); } for(let i=0;i<9;i++){ const ti=t72+l*.09+i*.02; if(T>=ti) combiMu46P(c,-62+i*66,y+4,74,l,zoom(T,ti,.2)); } }
      et(c,T,t72+.6,'72 combinaisons',820,60,52,BLEU); ligneTA(c,T,820,190,[['72',t72],['÷',t9-.2,J],['9',t9],['=',t8v-.1],['8',t8v],['?',t8v+.3,J]],100,{maxW:610});
      et(c,T,tVe,T>=tMu?'pour vérifier, je multiplie':'pour vérifier',820,330,T>=tMu?42:54,ORANGE); ligneTA(c,T,820,470,[['9',t9b],['×',tFv,J],['8',t8w],['=',t72b-.05],['72',t72b,OK]],120,{maxW:570}); if(T>=tJu){ et(c,T,tJu,`c'est juste${NBSP}!`,780,630,60,VERT); cocheMu46P(c,1050,630,40,zoom(T,tJu,.35)); } }
    else if(T>=l2){ /* 7, 8 et 56 : quatre calculs */
      [['7',a=>0,'#ffa94d',20,212],['8',a=>0,'#74c0fc',210,212],['56',a=>0,'#8ce99a',400,212]].forEach(([s,,coul,x],i)=>{ const t=tCes+i*.28; if(T<t) return; plancheMu46P(c,x,330,540,coul,0,zoom(T,t,.35)); c.fillStyle=coul; c.fillRect(x-22,250,44,124); ecrire(c,s,x,310,s.length>1?96:120,'#212529'); });
      ligneTA(c,T,810,100,[['7',a7,'#ffa94d'],['×',aF,J],['8',a8,'#74c0fc'],['=',a8+.3],['56',a8+.35,OK]],112,{maxW:620}); ligneTA(c,T,810,235,[['8',b8,'#74c0fc'],['×',bF,J],['7',b7,'#ffa94d'],['=',b7+.3],['56',b7+.35,OK]],112,{maxW:620});
      ligneTA(c,T,810,370,[['56',c56,OK],['÷',cD,J],['8',c8,'#74c0fc'],['=',c8+.3],['7',c8+.35,'#ffa94d']],112,{maxW:620}); ligneTA(c,T,810,505,[['56',d56,OK],['÷',dD,J],['7',d7,'#ffa94d'],['=',d7+.3],['8',d7+.35,'#74c0fc']],112,{maxW:620}); et(c,T,tFa,`une famille${NBSP}!`,810,645,62,VERT,1); }
    else if(T>=l1){ /* 56 élèves, en groupes de 8 */
      const u=douxMU((T-tG)/.8); for(let l=0;l<7;l++){ const y=40+l*99, tr=t8d+.2+l*.26; if(T>=t8+.1){ c.globalAlpha=Math.min(1,(T-t8-.1)/.3); c.strokeStyle=T>=tr?'#ffd43b':'rgba(255,255,255,.35)'; c.lineWidth=T>=tr?5:3; c.beginPath(); c.roundRect(-84,y-33,580,92,16); c.stroke(); c.globalAlpha=1; }
        for(let i=0;i<8;i++){ const n=l*8+i, t=t56+n*.012, jx=Math.sin(n*7.3)*15*(1-u), jy=(l===0?Math.abs(Math.sin(n*4.1)):l===6?-Math.abs(Math.sin(n*4.1)):Math.sin(n*4.1))*13*(1-u); if(T>=t) busteMu46P(c,-44+i*71.4+jx,y+jy,27,{...mineMu46P(n),z:zoom(T,t,.25)}); } }
      et(c,T,t56+.5,'56 élèves',640,56,46,BLEU); et(c,T,t8,'groupes de 8',972,56,44,ORANGE); ligneTA(c,T,820,190,[['56',t56b],['÷',tDi,J],['8',t8b],['=',t8b+.35],T>=t7g?['7',t7g,OK]:['?',t8b+.45,J]],112,{maxW:610});
      ligneTA(c,T,820,335,[['8',t8c],['×',tF,J],['?',tCo,J],['=',t56c-.05],['56',t56c]],112,{maxW:610}); ligneTA(c,T,820,480,[['8',t8d],['×',tFb,J],['7',t7,OK],['=',t7+.35],['56',t7+.4]],112,{maxW:610}); et(c,T,t7g+.1,`7 groupes${NBSP}!`,820,635,60,VERT); }
    else { /* l'accroche : la plage */
      plageMu46P(c,T); const b=Math.sin(T*2.6); rameMu46P(c,820,560,.92,1,b); rameMu46P(c,985,690,.72,4,-b); rameMu46P(c,720,690,.72,5,Math.sin(T*2.6+1)); plancheMu46P(c,300,498,410,'#ffd43b',.06); const g=Math.sin(T*1.8)*7; yanisMu46P(c,440,722,1.1,{brasG:[[-102,-300],[-90,-230]],brasD:[[104,-340],[150,-286+g]]});
      et(c,T,finTitre+.08,'Yanis',30,62,58,BLEU); et(c,T,tMo,'moniteur de surf',145,160,48,VERT); if(T>=tRa) et(c,T,T>=tRs?tRs:T>=tLe?tLe:tRa,T>=tRs?'respecter la mer':T>=tLe?'se lever':'ramer',T>=tRs?112:52,T>=tRs?244:256,T>=tRs?37:50,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien',tComb),ph(`de rangées${NBSP}?`,mq1('de',2),mq1('rangées',2))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['6','six'],['54','cinquante-quatre'],['7','sept']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`7${NBSP}rangées`,e7r)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Quel calcul',tQu,mq2('calcul')),ph(`le vérifie${NBSP}?`,mq2('le'),tVf)],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['6 × 8','six',2],['48 × 6','quarante-huit',2],['48 − 6','quarante-huit',3]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('6 × 8 = 48',g6,g6,g6,g48)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tFa+.5,'Diviser avec<br>les tables');
  return { clips,FIN,titre:"Les élèves du moniteur de surf",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
