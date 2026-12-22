/* ============================================================
   Série Ti Margo, problèmes et durées CM1 (lot 7 de la fin du CM1) — PAYSAGE 68 : « Le village de la maquettiste » (micro duree_positionner_aiguilles), 22/12/2026.
   Voix (« Go voix lots 7-11 » du 22/12) : manim/voix/margo-pd-cm1-placer-aiguilles-paysage.json.
   Capucine, maquettiste (loupe sur le front, tablier), un village miniature, une souris blanche. Leçons : 3 h 00 pile ; 7 h 25 : la grande sur le 5 (25 ÷ 5 = 5), la petite glisse entre le 7 et le 8.
   Q1 : 4 h 50, horloge sans grande aiguille → A sur le 10 (B le 4 : l'heure ; C le 5 : 25 min). Q2 : 9 h 30, horloge sans petite aiguille → B au milieu entre le 9 et le 10 (A 9 h pile ; C la grande).
   Horloges : horlogeDO {h, m} ou {nh, nm} pour l'aiguille qui glisse ; petite BLEUE, grande ROUGE. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Pd68P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoPd68P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisPd68P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* L'HORLOGE dont les CHIFFRES restent lisibles : horlogeDO, puis chaque chiffre redessiné PAR-DESSUS les aiguilles, sur un petit disque du fond
   (un petit disque du fond sous le chiffre que montre la grande aiguille : elle passe SOUS ce chiffre), avec les nombres qui brillent (nb), puis le bouchon central. Mêmes réglages que horlogeDO. */
function horlogePd68P(c,x,y,r,o={}){ horlogeDO(c,x,y,r,o); const z=o.z??1, nombres=o.nombres||'tous'; if(z<=0||nombres==='aucun') return; const k=Math.min(1.12,z), nb=o.nb||{}, fond=o.fond||'#fffdf5';
  c.save(); c.translate(x,y); c.scale(k,k); const nums=nombres==='quarts'?[12,3,6,9]:[12,1,2,3,4,5,6,7,8,9,10,11], tf=Math.round(r*(nombres==='quarts'?.26:.2));
  const vm=(o.vis&&o.vis.m!=null)?o.vis.m:1, gm=vm<=0?null:(o.h!=null?(((o.h*60+(o.m||0))%60)/5):(o.nm??null));
  c.font=`800 ${tf}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(const n of nums){ const t=(n%12)/12*2*Math.PI, px=Math.sin(t)*r*.72, py=-Math.cos(t)*r*.72, l=Math.min(1,nb[n]||0);
    if(gm!==null&&Math.abs(((gm-n)%12+18)%12-6)<.6){ c.fillStyle=fond; c.beginPath(); c.arc(px,py,r*(nombres==='quarts'?.17:.13),0,7); c.fill(); }
    if(l>.05){ c.fillStyle=`rgba(255,212,59,${.95*l})`; c.beginPath(); c.arc(px,py,r*.15,0,7); c.fill(); }
    c.fillStyle=l>.5?'#c92a2a':'#212529'; c.fillText(String(n),px,py+r*.01); }
  c.fillStyle='#343a40'; c.beginPath(); c.arc(0,0,r*.07,0,7); c.fill(); c.restore(); }
/* CAPUCINE, la maquettiste : chemise turquoise, tablier crème, cheveux roux longs, LOUPE relevée sur le front ; o.brasG / o.brasD ; tient = 'm' (la grande aiguille rouge) ou 'h' (la petite bleue) dans la main droite levée */
function capucinePd68P(c,x,yBas,s,{tient=null,...o}={}){ const bD=tient?[[100,-330],[116,-420]]:o.brasD;
  persoPd68P(c,x,yBas,s,{haut:'#12b886',bas:'#495057',tablier:'#fff4e6',peau:'#f1c27d',cheveux:'#d9480f',coupe:'long',bottes:'#5c3a1e',...o,brasD:bD});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='#343a40'; c.lineWidth=7; c.beginPath(); c.arc(0,-470,44,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.fillStyle='rgba(208,235,255,.9)'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-512,20,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.arc(-6,-518,6,0,7); c.fill();
  if(tient){ c.lineCap='round'; const L=tient==='m'?150:100; c.strokeStyle=tient==='m'?'#e03131':'#1c7ed6'; c.lineWidth=tient==='m'?14:22; c.beginPath(); c.moveTo(116,-406); c.lineTo(116,-406-L); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.arc(116,-406,10,0,7); c.fill(); }
  c.restore(); }
/* Une PETITE MAISON du village : (x, yBas), w, h, couleurs du mur et du toit */
function maisonPd68P(c,x,yBas,w,h,mur,toit){ c.save(); c.fillStyle=mur; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=2.5; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke();
  c.fillStyle=toit; c.beginPath(); c.moveTo(x-w/2-8,yBas-h); c.lineTo(x,yBas-h-w*.55); c.lineTo(x+w/2+8,yBas-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; c.fillRect(x-w*.32,yBas-h*.72,w*.22,h*.24); c.fillRect(x+w*.1,yBas-h*.72,w*.22,h*.24); c.fillStyle='#6b3f1d'; c.fillRect(x-w*.1,yBas-h*.38,w*.2,h*.38); c.restore(); }
/* Le CLOCHER de la maquette : (x, yBas), w ; une horloge SANS aiguilles (Capucine doit les placer). Hauteur ≈ 3,6 w. */
function clocherPd68P(c,x,yBas,w){ c.save(); c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.rect(x-w/2,yBas-w*2.6,w,w*2.6); c.fill(); c.stroke();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(x-w/2-6,yBas-w*2.6); c.lineTo(x,yBas-w*3.6); c.lineTo(x+w/2+6,yBas-w*2.6); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#f59f00'; c.lineWidth=3; c.beginPath(); c.moveTo(x,yBas-w*3.6); c.lineTo(x,yBas-w*3.9); c.moveTo(x-8,yBas-w*3.78); c.lineTo(x+8,yBas-w*3.78); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.arc(x,yBas-w*1.1,w*.2,Math.PI,0); c.rect(x-w*.2,yBas-w*1.1,w*.4,w*.5); c.fill(); c.restore();
  horlogePd68P(c,x,yBas-w*2.05,w*.34,{coque:'#495057',vis:{h:0,m:0},traits:false,nombres:'quarts'}); }
/* Un PONT de maquette (arche) et un BATEAU de maquette, posés sur l'étagère */
function pontPd68P(c,x,yBas,w){ c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas); c.lineTo(x-w/2,yBas-w*.42); c.lineTo(x+w/2,yBas-w*.42); c.lineTo(x+w/2,yBas); c.lineTo(x+w*.3,yBas); c.arc(x,yBas,w*.3,0,Math.PI,true); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(x-w/2,yBas-w*.48,w,w*.08); c.restore(); }
function bateauPd68P(c,x,yBas,w){ c.save(); c.fillStyle='#e8590c'; c.strokeStyle='#7c2d12'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-w*.28); c.lineTo(x+w/2,yBas-w*.28); c.lineTo(x+w*.36,yBas); c.lineTo(x-w*.36,yBas); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.moveTo(x,yBas-w*.28); c.lineTo(x,yBas-w*1.05); c.stroke(); c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.moveTo(x+4,yBas-w*1.0); c.lineTo(x+w*.42,yBas-w*.36); c.lineTo(x+4,yBas-w*.36); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une SOURIS BLANCHE qui trottine : (x, yBas), s, sens ; pas = l'instant (les pattes bougent) */
function sourisPd68P(c,x,yBas,s,sens,pas){ c.save(); c.translate(x,yBas); c.scale(sens*s,s); c.lineCap='round';
  c.strokeStyle='#faa2c1'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-10); c.quadraticCurveTo(-52,-30,-66,-8); c.stroke();
  c.strokeStyle='#adb5bd'; c.lineWidth=3; for(const [k,p] of [[-12,0],[12,Math.PI]]){ const d=5*Math.sin(pas*18+p); c.beginPath(); c.moveTo(k,-6); c.lineTo(k+d,0); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.ellipse(0,-14,28,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(28,-18,14,11,-.2,0,7); c.fill(); c.stroke();
  c.fillStyle='#ffc9c9'; c.beginPath(); c.arc(22,-30,8,0,7); c.fill(); c.stroke(); c.fillStyle='#e64980'; c.beginPath(); c.arc(42,-19,3,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-22,2.4,0,7); c.fill(); c.restore(); }
/* L'ATELIER : murs, étagère (pont, bateau), grande table et son plateau (le dessus de y 440 à 560) ; souris = son x dans la rue */
function atelierPd68P(c,T,xs){ c.fillStyle='#f3e5c8'; c.fillRect(-140,-60,1340,860); c.fillStyle='#e8d5ae'; for(let x=-140;x<1200;x+=90) c.fillRect(x,-60,6,860);
  c.fillStyle='#a5d8ff'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.rect(560,40,180,150); c.fill(); c.stroke(); c.beginPath(); c.moveTo(650,40); c.lineTo(650,190); c.moveTo(560,115); c.lineTo(740,115); c.stroke();
  c.fillStyle='#8a5a2b'; c.fillRect(-120,190,560,16); pontPd68P(c,40,190,150); bateauPd68P(c,300,190,110);
  c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.beginPath(); c.moveTo(-140,440); c.lineTo(1200,440); c.lineTo(1200,600); c.lineTo(-140,600); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#6b3f1d'; c.fillRect(-140,560,1340,40); for(const x of [-60,1080]) c.fillRect(x,600,40,200);
  c.fillStyle='#8ce99a'; c.fillRect(-120,446,860,108); c.fillStyle='#adb5bd'; c.fillRect(-120,476,860,30); c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.setLineDash([14,12]); c.beginPath(); c.moveTo(-120,491); c.lineTo(740,491); c.stroke(); c.setLineDash([]);
  for(const [x,w,h,m,t] of [[-70,60,58,'#ffd8a8','#c92a2a'],[10,54,72,'#d0bfff','#1864ab'],[90,64,50,'#ffec99','#c92a2a'],[170,56,66,'#b2f2bb','#5c3a1e'],[460,60,60,'#ffc9c9','#1864ab'],[540,54,74,'#a5d8ff','#c92a2a'],[640,62,56,'#ffd8a8','#2b8a3e']]) maisonPd68P(c,x,470,w,h,m,t);
  for(const [x,w,h,m,t] of [[-40,46,24,'#ffec99','#5c3a1e'],[60,48,24,'#d0bfff','#c92a2a'],[340,46,24,'#b2f2bb','#1864ab'],[520,48,22,'#ffc9c9','#c92a2a']]) maisonPd68P(c,x,556,w,h,m,t);
  sourisPd68P(c,xs,502,1.15,1,T); }
/* L'HORLOGE du clocher, en grand : un mur de pierre carré derrière horlogeDO (x, y, r) */
function grandePd68P(c,x,y,r,o={},fa=1.3){ c.save(); c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; const a=r*fa; c.beginPath(); c.rect(x-a,y-a,2*a,2*a); c.fill(); c.stroke();
  c.strokeStyle='rgba(134,142,150,.6)'; c.lineWidth=3; for(let k=1;k<6;k++){ const yy=y-a+k*a/3; c.beginPath(); c.moveTo(x-a,yy); c.lineTo(x+a,yy); c.stroke(); } c.restore();
  horlogePd68P(c,x,y,r,{coque:'#495057',...o}); }

FILMS['placer-aiguilles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.845, '01-pile':7.48, '02-grande':14.26, '03-petite':9.76, '04-question':16.385, '04b-reponse':14.3, '05-question':17.645, '05b-reponse':16.585, '06-appris':10.22, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['placer-aiguilles'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); }; /* l'étiquette reste dans le cadre, même pendant son rebond ; rebond réduit si elle est longue */
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  { const s2=document.createElement('style'); s2.textContent='#carte .choix{font-size:50px!important;line-height:1.08;}'; document.head.append(s2); }
  const lu=(T,t,d=.35)=>T<t?0:Math.min(1,(T-t)/d), HB='#74c0fc', MR='#ff8787';
  const finTitre=m0('Capucine')-.08, tMq=m0('maquettiste'), tVi=m0('villages'), tPo=m0('ponts'), tBa=m0('bateaux'), tHo=m0("l'horloge");
  /* 01 : 3 h 00 pile */
  const a3=m1('Trois'), aH=m1('heures'), aPi=m1('pile'), aGr=m1('grande'), a12=m1('douze'), aPe=m1('petite'), a3b=m1('trois',2);
  /* 02 : 7 h 25, la grande */
  const b7=m2('sept'), bH=m2('heures'), b25=m2('vingt-cinq'), bGr=m2('grande'), bMi=m2('minutes'), b5=m2('cinq'), b25b=m2('vingt-cinq',2), bDi=m2('divisé'), b5b=m2('cinq',2), b5c=m2('cinq',3), bPl=m2('place');
  /* 03 : 7 h 25, la petite glisse */
  const cPe=m3('petite'), c7=m3('sept'), cAv=m3('avance'), cEn=m3('entre'), c8=m3('huit');
  /* Q1 : 4 h 50 */
  const d4=mq1('quatre'), dH=mq1('heures'), d50=mq1('cinquante'), dOu=mq1('Où');
  /* R1 */
  const R1=w=>lettreT('04b-reponse',w), rep1=mr1('Cinquante')-.12, e50=mr1('Cinquante'), eDi=mr1('divisé'), e5=mr1('cinq'), e10=mr1('dix'), eVa=mr1('va'), e10b=mr1('dix',2), eB=R1('B'), eCo=mr1('confond'), eAi=mr1('aiguille'), eC=R1('C'), eIn=mr1('indique'), eMi=mr1('minutes');
  /* Q2 : 9 h 30 */
  const f9=mq2('neuf'), fH=mq2('heures'), f30=mq2('trente'), fOu=mq2('Où');
  /* R2 */
  const R2=w=>lettreT('05b-reponse',w), rep2=mr2('Trente')-.12, g30=mr2('Trente'), gMo=mr2('moitié'), gPe=mr2('petite'), gMo2=mr2('moitié',2), gEn=mr2('entre'), g9=mr2('neuf'), g10=mr2('dix'), gA=R2('A'), gOu=mr2('oublie'), gPi=mr2('pile'), gC=R2('C'), gPl=mr2('place'), gAi=mr2('aiguille');
  const tA1=mA('grande'), tA2=mA('petite'), tA3=mA('demie');
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'placer les aiguilles',470,52,58,ORANGE);
      apprisPd68P(c,T,1,-30,140,[`la grande${NBSP}:`,`minutes ÷ 5`],tA1,{taille:62,coul:MR});
      apprisPd68P(c,T,2,-30,340,['la petite avance','entre deux nombres'],tA2,{taille:62,coul:HB});
      apprisPd68P(c,T,3,-30,540,[`à la demie${NBSP}:`,'juste au milieu'],tA3,{taille:62,coul:'#ffd43b'});
      if(T<tA3) horlogePd68P(c,995,390,125,{h:7,m:25,lueur:{m:T<tA2?lu(T,tA1):0,h:lu(T,tA2)}}); /* 7 h 25 */
      else horlogePd68P(c,995,390,125,{h:9,m:30,lueur:{h:lu(T,tA3)},nb:{9:lu(T,tA3),10:lu(T,tA3)}}); /* 9 h 30 : la petite juste au milieu entre le 9 et le 10 */ }
    else if(T>=rep2){ /* 9 h 30 : la petite à mi-chemin entre le 9 et le 10 */
      const nh=9+.5*lu(T,gMo2,1);
      grandePd68P(c,72,172,138,{nh,nm:6,vis:{h:lu(T,gPe,.5)},nb:{9:lu(T,g9),10:lu(T,g10)},secteur:T>=gMo?{de:0,a:30,u:lu(T,gMo,.8),coul:'rgba(255,212,59,.45)'}:null},1.12);
      ligneTA(c,T,386,110,[['9',f9-1e3],['h',f9-1e3],['30',f9-1e3]],92,{maxW:240});
      ligneTA(c,T,185,375,[[`30${NBSP}min${NBSP}:`,g30,MR]],72,{maxW:400});
      if(T>=gMo) ecrire(c,'la moitié de l’heure',215,448,56*Math.min(1.08,zoom(T,gMo,.35)),J);
      et(c,T,gEn,'entre le 9 et le 10',215,522,50,VERT);
      piegeTA(c,T,'A',-54,602,[`9${NBSP}h${NBSP}00 pile`],gA,gOu,gPi+.3,{taille:52}); piegeTA(c,T,'C',-54,682,['la grande aiguille'],gC,gPl,gAi+.3,{taille:50}); }
    else if(T>=q2){ /* 9 h 30 : horloge SANS petite aiguille (la grande sur le 6) */
      capucinePd68P(c,22,700,.6,{tient:'h'});
      ligneTA(c,T,300,72,[['9',f9],['h',fH],['30',f30]],96);
      grandePd68P(c,300,350,150,{h:9,m:30,vis:{h:0}}); /* 9 h 30 sans petite aiguille : la grande pile sur le 6 */ }
    else if(T>=rep1){ /* 4 h 50 : la grande va sur le 10 */
      grandePd68P(c,72,172,138,{h:4,m:50,vis:{m:lu(T,e10b,.6)},nb:{10:lu(T,e10)},lueur:{m:lu(T,e10b)}},1.12); /* 4 h 50 : la petite presque sur le 5, la grande pile sur le 10 */
      ligneTA(c,T,386,110,[['4',e50-1e3],['h',e50-1e3],['50',e50-1e3]],92,{maxW:240});
      ligneTA(c,T,215,420,[['50',e50,MR],['÷',eDi,J],['5',e5],['=',e10-.05],['10',e10,MR]],100,{maxW:560});
      piegeTA(c,T,'B',-54,560,['le 4, c’est l’heure'],eB,eCo,eAi+.3,{taille:50,maxW:500}); piegeTA(c,T,'C',-54,660,[`25${NBSP}min`],eC,eIn,eMi+.3,{taille:56}); }
    else if(T>=q1){ /* 4 h 50 : horloge SANS grande aiguille */
      capucinePd68P(c,22,700,.6,{tient:'m'});
      ligneTA(c,T,300,72,[['4',d4],['h',dH],['50',d50]],96);
      grandePd68P(c,300,350,150,{h:4,m:50,vis:{m:0}}); /* 4 h 50 sans grande aiguille : la petite presque sur le 5 */ }
    else if(T>=l3){ /* 7 h 25 : la petite glisse du 7 vers le 8 */
      const nh=7+(25/60)*lu(T,cAv,1.2);
      grandePd68P(c,300,370,215,{nh,nm:5,vis:{h:lu(T,cPe,.5)},lueur:{h:lu(T,cPe)},nb:{7:T<cAv+1.2?lu(T,c7):lu(T,cEn),8:lu(T,c8)}}); /* fin : 7 h 25, la petite à 25/60 entre le 7 et le 8 */
      ligneTA(c,T,880,110,[['7',l3-1e3,HB],['h',l3-1e3],['25',l3-1e3,MR]],116,{maxW:470});
      if(T>=cAv) ecrire(c,'elle avance',880,300,60*Math.min(1.08,zoom(T,cAv,.35)),'#ffa94d');
      if(T<q1-.2) et(c,T,cEn,'entre le 7 et le 8',880,450,56,BLEU); }
    else if(T>=l2){ /* 7 h 25 : la grande sur le 5 */
      grandePd68P(c,300,370,215,{h:7,m:25,vis:{h:0,m:lu(T,bPl,.6)},lueur:{m:lu(T,bPl)},nb:{5:lu(T,b5c)}});
      ligneTA(c,T,880,110,[['7',b7,HB],['h',bH],['25',b25,MR]],116,{maxW:470});
      if(T>=bMi){ ecrire(c,'grande aiguille',880,240,52,MR); ecrire(c,'= les minutes',880,305,52,MR); }
      et(c,T,b5,`1 nombre = 5${NBSP}min`,880,410,50,ORANGE);
      ligneTA(c,T,880,540,[['25',b25b,MR],['÷',bDi,J],['5',b5b],['=',b5c-.05],['5',b5c,OK]],108,{maxW:470}); }
    else if(T>=l1){ /* 3 h 00 pile */
      grandePd68P(c,300,370,215,{h:3,m:0,lueur:{m:T<aPe?lu(T,aGr):0,h:lu(T,aPe)},nb:{12:T<aPe?lu(T,a12):0,3:lu(T,a3b)}});
      ligneTA(c,T,880,130,[['3',a3,HB],['h',aH],['00',aPi,MR]],124,{maxW:470});
      if(T>=a12) ecrire(c,`grande${NBSP}: sur le 12`,880,330,54*Math.min(1.08,zoom(T,a12,.35)),MR);
      if(T>=a3b) ecrire(c,`petite${NBSP}: sur le 3`,880,450,54*Math.min(1.08,zoom(T,a3b,.35)),HB); }
    else { /* l'accroche : l'atelier */
      const xs=-60+Math.max(0,T-1)*62; atelierPd68P(c,T,xs);
      capucinePd68P(c,850,700,1,{brasG:[[-112,-330],[-176,-372]]});
      c.save(); c.fillStyle='#c08a4a'; c.strokeStyle='#6b3f1d'; c.lineWidth=4; c.fillRect(740,440,460,160); c.strokeRect(740,440,460,160); c.fillStyle='#6b3f1d'; c.fillRect(740,560,460,40); c.fillRect(1080,600,40,200); c.restore();
      clocherPd68P(c,690,470,62);
      et(c,T,finTitre+.08,'Capucine',905,78,58,BLEU); et(c,T,tMq,'maquettiste',975,520,52,VERT);
      et(c,T,tVi,'des villages',230,340,52,ORANGE); et(c,T,tPo,'des ponts',40,250,50,ROSE); et(c,T,tBa,'des bateaux',392,250,50,BLEU);
      et(c,T,tHo,'l’horloge du clocher',600,660,52,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Où va la grande',dOu,mq1('place-t-elle'),mq1('la'),mq1('grande')),ph(`aiguille${NBSP}?`,mq1('aiguille'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['Sur le 10','dix'],['Sur le 4','quatre',2],['Sur le 5','cinq']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('Sur le 10',e10b)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Où va la petite',fOu,mq2('place-t-elle'),mq2('la'),mq2('petite')),ph(`aiguille${NBSP}?`,mq2('aiguille'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[[`Juste sur le${NBSP}9`,'juste'],[`Au milieu, entre${NBSP}le${NBSP}9 et${NBSP}le${NBSP}10`,'milieu'],[`Sur le${NBSP}6`,'six']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph('Entre le 9 et le 10',gEn)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,l2+13,'Placer<br>les aiguilles');
  return { clips,FIN,titre:"Le village de la maquettiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
