/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 36 : « Les couches de la puéricultrice » (micro calcul_estimer), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-estimer-paysage.json.
   Marjorie, puéricultrice. 512 + 287 ≈ 500 + 300 = 800 ; 3 × 198 ≈ 3 × 200 = 600 ; 5 940 impossible, 594 possible.
   Q1 : 5 × 196 ≈ 1 000 ; A 200, B 100, C 1 000 → C. Q2 : 612 − 289 ≈ 300 ; A 300, B 900, C 30 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca36P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa36P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa36P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Un BÉBÉ emmailloté : (x, y) le centre, s ; couché, la tête à gauche */
function bebeCa36P(c,x,y,s,coul='#74c0fc',rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.fillStyle=coul; c.beginPath(); c.ellipse(26,4,62,30,0,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-20); c.quadraticCurveTo(26,6,10,30); c.moveTo(34,-24); c.quadraticCurveTo(58,4,40,32); c.stroke();
  c.fillStyle='#f1c27d'; c.strokeStyle='#8a5a2b'; c.lineWidth=2.5; c.beginPath(); c.arc(-40,-4,25,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-40,-8,26,Math.PI*1.02,Math.PI*1.98); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#5c2d12'; c.lineWidth=3; c.lineCap='round'; for(const k of [-50,-31]){ c.beginPath(); c.arc(k,-1,4.5,.1*Math.PI,.9*Math.PI); c.stroke(); } c.beginPath(); c.arc(-40,8,5,.1*Math.PI,.9*Math.PI); c.stroke(); c.restore(); }
/* Marjorie, la puéricultrice : blouse rose à motifs ; bebe = elle le berce */
function marjorieCa36P(c,x,yBas,s,{bebe=false,rot=0,...o}={}){ persoCa36P(c,x,yBas,s,{haut:'#f783ac',bas:'#f1f3f5',bottes:'#fff',peau:'#8d5524',cheveux:'#2b1404',coupe:'chignon',...(bebe?{brasG:[[-88,-300],[-40,-268]],brasD:[[88,-300],[46,-262]]}:{}),...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); const E=(a,b,r)=>{ c.beginPath(); for(let i=0;i<10;i++){ const g=-Math.PI/2+i*Math.PI/5, q=i%2?r*.45:r; c.lineTo(a+Math.cos(g)*q,b+Math.sin(g)*q); } c.closePath(); c.fill(); };
  for(const [a,b,k] of [[-36,-372,0],[30,-366,1],[-4,-340,1],[-40,-316,1],[36,-318,0],[2,-290,0],[-34,-254,0],[32,-256,1],[0,-222,1],[-38,-208,1],[38,-206,0]]){ c.fillStyle=k?'#fff3bf':'#d0ebff'; E(a,b,10); } if(bebe) bebeCa36P(c,0,-284,1.02,'#74c0fc',rot); c.restore(); }
/* Un LIT de maternité, transparent : (x, yBas), w */
function litCa36P(c,x,yBas,w,coul){ c.save(); c.translate(x,yBas); const h=w*.95; c.lineCap='round'; c.strokeStyle='#adb5bd'; c.lineWidth=w*.045; c.beginPath(); c.moveTo(-w*.36,-h*.5); c.lineTo(-w*.36,-w*.1); c.moveTo(w*.36,-h*.5); c.lineTo(w*.36,-w*.1); c.moveTo(-w*.36,-h*.2); c.lineTo(w*.36,-h*.2); c.stroke(); c.fillStyle='#495057'; for(const k of [-1,1]){ c.beginPath(); c.arc(k*w*.36,-w*.05,w*.05,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-w*.44,-h*.6,w*.88,h*.12,8); c.fill(); bebeCa36P(c,-w*.04,-h*.7,w*.0048,coul); c.fillStyle='rgba(208,235,255,.45)'; c.strokeStyle='#74c0fc'; c.lineWidth=5; c.beginPath(); c.moveTo(-w*.5,-h); c.lineTo(w*.5,-h); c.lineTo(w*.45,-h*.48); c.lineTo(-w*.45,-h*.48); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* Une COUCHE (l'icône) : (x, y) le centre, w */
function coucheCa36P(c,x,y,w){ c.save(); c.translate(x,y); c.scale(w/100,w/100); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-48,-32); c.lineTo(48,-32); c.lineTo(46,-6); c.quadraticCurveTo(22,2,18,32); c.lineTo(-18,32); c.quadraticCurveTo(-22,2,-46,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(-44,-28,16,12,3); c.roundRect(28,-28,16,12,3); c.fill(); c.restore(); }
/* Un PAQUET de couches : (x, yBas) le bas au milieu, w, h ; txt sur le paquet, ou l'icône */
function paquetCa36P(c,x,yBas,w,h,coul,{txt=null,taille=50,z=1,alpha=1}={}){ if(z<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,Math.min(w,h)*.14); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-w/2+6,-h+h*.1,w-12,h*.09); if(txt) ecrire(c,txt,0,-h*.42,taille,'#fff'); else coucheCa36P(c,0,-h*.42,Math.min(w,h)*.62); c.restore(); }
/* Un CARTON : (x, yBas), w, h ; son nombre écrit dessus */
function cartonCa36P(c,x,yBas,w,h,txt,taille,z=1,coulT='#212529'){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k); c.fillStyle='#d9a066'; c.strokeStyle='#6b3f17'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.roundRect(-w/2,-h,w,h,7); c.fill(); c.stroke(); c.fillStyle='#c68b4f'; c.fillRect(-w/2+3,-h+3,w-6,h*.15); c.fillStyle='#f1dbb5'; c.fillRect(-w*.08,-h+3,w*.16,h*.23); coucheCa36P(c,0,-h*.26,h*.36); ecrire(c,txt,0,-h*.6,taille,coulT); c.restore(); }
/* L'ÉTAGÈRE des paquets : (x0, y0) le coin, w, trois planches tous les pas */
function etagereCa36P(c,x0,y0,w,pas,n,pw){ c.save(); const C=['#1c7ed6','#2b8a3e','#e67700','#c2255c']; for(let i=0;i<n;i++){ const y=y0+(i+1)*pas, m=Math.floor(w/(pw+10)); for(let j=0;j<m;j++) paquetCa36P(c,x0+(j+.5)*w/m,y-5,pw,pas*.74,C[(i+j)%4]); c.fillStyle='#a9744f'; c.strokeStyle='#5c3213'; c.lineWidth=3; c.beginPath(); c.roundRect(x0-8,y-4,w+16,14,4); c.fill(); c.stroke(); } c.fillStyle='#8a5a34'; c.fillRect(x0-16,y0+10,12,n*pas+14); c.fillRect(x0+w+4,y0+10,12,n*pas+14); c.restore(); }
/* La CALCULATRICE : (x, y) le coin, w ; l'écran attend son texte (écrit par-dessus) */
function calculetteCa36P(c,x,y,w){ c.save(); c.translate(x,y); c.fillStyle='#343a40'; c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.roundRect(0,0,w,w*1.48,28); c.fill(); c.stroke(); c.fillStyle='#e9f5db'; c.strokeStyle='#212529'; c.beginPath(); c.roundRect(w*.07,w*.08,w*.86,w*.4,12); c.fill(); c.stroke(); const L=['7','8','9','÷','4','5','6','×','1','2','3','−','0',',','=','+']; L.forEach((s,i)=>{ const a=w*(.175+(i%4)*.217), b=w*(.63+Math.floor(i/4)*.215); c.fillStyle=i%4===3?'#e67700':s==='='?'#2b8a3e':'#6c757d'; c.beginPath(); c.roundRect(a-w*.09,b-w*.085,w*.18,w*.17,10); c.fill(); ecrire(c,s,a,b+2,w*.12,'#fff'); }); c.restore(); }

FILMS['estimer']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.29, '01-arrondir':13.705, '02-multiplier':8.815, '03-controler':16.645, '04-question':16.52, '04b-reponse':13.285, '05-question':18.63, '05b-reponse':12.16, '06-appris':9.815, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['estimer'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Marjorie')-.08, tPu=m0('puéricultrice'), tMa=m0('maternité'), tPe=m0('pèse'), tLa=m0('lave'), tCh=m0('change'), tCo=m0('couches');
  const t512=m1('Cinq'), tMai=m1('mai'), t287=m1('deux'), tJuin=m1('juin'), tPeu=m1('peu'), tCen=m1('centaines'), t500=m1('cinq',2), t300=m1('trois'), tEnv=m1('Environ'), t800=m1('huit');
  const t3c=m2('Trois'), t198=m2('quatre-vingt-dix-huit'), tPre=m2('presque'), t200=m2('deux'), t3=m2('Trois',2), tF=m2('fois'), t200b=m2('deux',2), tEn2=m2('environ'), t600=m2('six');
  const t5940=m3('cinq'), tImp=m3('Impossible'), tE3=m3('environ'), tZe=m3('zéro'), tRec=m3('recommence'), t594=m3('cinq',2), tPos=m3('possible');
  const t5Q=mq1('cinq'), t196Q=mq1('quatre-vingt-seize'), tComb=mq1('Combien'), tPeuQ=mq1('peu');
  const R1=w=>lettreT('04b-reponse',w), t196=mr1('Cent'), t2=mr1('deux'), tC5=mr1('Cinq'), tFo=mr1('fois'), t2b=mr1('deux',2), tMil=mr1('mille'), tEnv1=mr1('environ'), tSeul=mr1('seul'), tOub=mr1('oublie'), tZ1=mr1('zéro');
  const t612Q=mq2('six'), tUt=mq2('utilisé'), t289Q=mq2('deux'), tComb2=mq2('Combien'), tPeu2=mq2('peu');
  const R2=w=>lettreT('05b-reponse',w), t6=mr2('Six'), tMo=mr2('moins'), t3r=mr2('trois'), tRes=mr2('reste'), t3s=mr2('trois',2), tAj=mr2('ajoute'), t9=mr2('neuf'), tPlus=mr2('plus'), tOub2=mr2('oublie'), tZ2=mr2('zéro');
  const tA1=mA('remplace'), tA1b=mA('rond'), tA2=mA('calcule'), tA3=mA('contrôler'), rep1=t196-.12, rep2=t6-.12;
  const COUL=['#1c7ed6','#2b8a3e','#e67700','#c2255c'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,`≈ veut dire «${NBSP}à peu près${NBSP}»`,520,66,60,ORANGE); apprisCa36P(c,T,1,-20,215,['je prends des nombres ronds'],tA1,{taille:74,coul:'#74c0fc'});
      apprisCa36P(c,T,2,-20,390,['je calcule de tête'],tA2,{taille:74});
      apprisCa36P(c,T,3,-20,565,['je contrôle la calculatrice'],tA3,{taille:74,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* 600 − 300 = 300 */
      ligneTA(c,T,205,62,[['612',rep2],['≈',rep2+.1,J],['600',t6,OK]],84,{maxW:540}); ligneTA(c,T,205,160,[['289',tMo],['≈',tMo+.1,J],['300',t3r,OK]],84,{maxW:540});
      for(let i=0;i<6;i++) paquetCa36P(c,-40+i*98,338,84,108,COUL[i%4],{txt:'100',taille:40,z:zoom(T,t6+i*.08,.25),alpha:i>=3&&T>=t3r?.25:1}); if(T>=t3r) barreTA(c,204,330,498,240,(T-t3r)/.5,9);
      ligneTA(c,T,205,410,[['600',t6],['−',tMo,J],['300',t3r],['=',t3s-.1],['300',t3s,OK]],92,{maxW:560}); et(c,T,tRes,'il en reste environ 300',205,510,46,VERT);
      piegeTA(c,T,'B',-54,590,['600 + 300 = 900'],R2('B'),tAj,tPlus,{taille:52}); piegeTA(c,T,'C',-54,668,['un zéro oublié'],R2('C'),tOub2,tZ2,{taille:52}); }
    else if(T>=q2){ /* le stock de Marjorie */
      etagereCa36P(c,-72,20,540,132,2,78); et(c,T,t612Q,'612 couches',205,372,60,BLEU);
      marjorieCa36P(c,-2,1042,1.02,{brasD:[[96,-330],[116,-388]]}); et(c,T,tUt-.1,'289 utilisées',318,480,46,ROSE); et(c,T,tPeu2-.1,'reste environ ?',314,600,46,ORANGE); }
    else if(T>=rep1){ /* 5 × 200 = 1 000 */
      ligneTA(c,T,205,62,[['196',t196],['≈',t2-.15,J],['200',t2,OK]],96,{maxW:540});
      for(let i=0;i<5;i++) cartonCa36P(c,-28+i*116,290,104,148,T>=tC5+i*.1?'200':'196',44,1,T>=tC5+i*.1?'#1b5e20':'#212529');
      ligneTA(c,T,205,372,[['5',tC5],['×',tFo,J],['200',t2b],['=',tMil],[`1${NBSP}000`,tMil,OK]],92,{maxW:560}); et(c,T,tEnv1,`environ 1${NBSP}000 couches`,205,478,48,VERT);
      piegeTA(c,T,'A',-54,575,['un seul carton'],R1('A'),tSeul,tSeul+.5,{taille:54}); piegeTA(c,T,'B',-54,665,['un zéro oublié'],R1('B'),tOub,tZ1,{taille:54}); }
    else if(T>=q1){ /* 5 cartons de 196 */
      placesTA(5,3,205,232,570,340,{jour:.14}).forEach((p,i)=>{ const t=t5Q+i*.1; if(T>=t) cartonCa36P(c,p.x,p.y+p.h/2,p.w,p.h,T>=t196Q?'196':'',58,zoom(T,t,.25)); });
      marjorieCa36P(c,-2,1042,1.02,{brasD:[[96,-330],[116,-388]]}); et(c,T,t196Q+.4,'5 cartons de 196',312,480,44,BLEU); et(c,T,tPeuQ-.1,'environ ?',325,600,62,ORANGE); }
    else if(T>=l3){ /* contrôler la calculatrice */
      calculetteCa36P(c,-40,62,410); ligneTA(c,T,165,124,[['3',l3],['×',l3,J],['198',l3]],46); /* dans l'écran, en petit */
      c.fillStyle='#e9f5db'; c.fillRect(0,104,330,48); ecrire(c,'3 × 198 =',165,128,44,'#495057');
      if(T>=t5940&&T<tRec){ const r=T>=tZe-.4; c.font='800 92px "Segoe UI"'; const s=`5${NBSP}94`, a=c.measureText(s).width, b=c.measureText('0').width, x0=165-(a+b)/2; ecrire(c,s,x0+a/2,205,92,'#212529'); ecrire(c,'0',x0+a+b/2,205,92*(r?Math.min(1.12,zoom(T,tZe-.4,.4)):1),r?'#e03131':'#212529'); if(T<tZe-.4) barreTA(c,x0-12,238,x0+a+b+12,172,(T-tImp)/.4,10); }
      if(T>=t594) ecrire(c,'594',165,205,92*Math.min(1.06,zoom(T,t594,.35)),'#2b8a3e');
      marjorieCa36P(c,1032,712,.95,{brasG:[[-96,-330],[-116,-388]]});
      if(T<tRec) et(c,T,tImp,`impossible${NBSP}!`,640,120,66,'#e03131'); et(c,T,tE3-.1,'environ 600',640,270,66,ORANGE); if(T<tRec) et(c,T,tZe-.3,'un zéro de trop',640,420,50,ROSE);
      if(T>=t594) ligneTA(c,T,640,420,[['594',t594],['≈',t594+.5,J],['600',t594+.6,OK]],80,{maxW:460}); if(T>=tPos){ c.save(); c.strokeStyle=OK; c.lineWidth=14; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(480,566); c.lineTo(506,594); c.lineTo(556,530); c.stroke(); c.restore(); ecrire(c,'possible',732,562,76,OK); } }
    else if(T>=l2){ /* 3 cartons de 198 */
      for(let i=0;i<3;i++) cartonCa36P(c,215+i*305,250,250,210,T>=t198?(T>=t3+i*.12?'200':'198'):'',92,zoom(T,t3c+i*.15,.25),T>=t3+i*.12?'#1b5e20':'#212529');
      ligneTA(c,T,520,352,[['198',tPre-.1],['≈',tPre,J],['200',t200,OK]],112); ligneTA(c,T,520,498,[['3',t3],['×',tF,J],['200',t200b],['=',t600-.05],['600',t600,OK]],124); et(c,T,tEn2,'environ 600 couches',520,640,66,VERT); }
    else if(T>=l1){ /* 512 + 287 */
      for(const [x,t,s,n,co] of [[235,tMai,'mai',5,'#1c7ed6'],[805,tJuin,'juin',3,'#2b8a3e']]) if(T>=t-.5){ for(let i=0;i<n;i++) paquetCa36P(c,x+(i-(n-1)/2)*74,188,66,94,co,{z:zoom(T,t-.5+i*.06,.2)}); et(c,T,t,s,x,38,42,co); }
      ligneTA(c,T,235,252,[['512',t512]],124); ligneTA(c,T,805,252,[['287',t287]],124); ligneTA(c,T,520,252,[['+',t287-.1,J]],124);
      ligneTA(c,T,235,390,[['512',tCen],['≈',tCen+.1,J],['500',t500,OK]],96); ligneTA(c,T,805,390,[['287',tCen+.2],['≈',tCen+.3,J],['300',t300,OK]],96);
      ligneTA(c,T,520,530,[['500',t300+.7],['+',t300+.75,J],['300',t300+.8],['=',t800-.1],['800',t800,OK]],124);
      if(T<tEnv) et(c,T,tPeu-.1,`≈ veut dire «${NBSP}à peu près${NBSP}»`,520,655,56,ORANGE); else et(c,T,tEnv,'environ 800 couches',520,655,62,VERT); }
    else { /* l'accroche : la maternité */
      c.fillStyle='#e3fafc'; c.fillRect(-140,-60,1340,860); c.fillStyle='#c5f6fa'; c.fillRect(-140,300,1340,310); c.fillStyle='#e9d8c3'; c.fillRect(-140,604,1340,260); c.strokeStyle='#fff'; c.lineWidth=10; c.beginPath(); c.moveTo(-140,604); c.lineTo(1200,604); c.stroke();
      etagereCa36P(c,790,110,300,150,3,84); litCa36P(c,390,690,205,'#ffe066'); litCa36P(c,640,690,205,'#b2f2bb'); marjorieCa36P(c,90,735,1.08,{bebe:true,rot:.05*Math.sin(T*1.6)});
      et(c,T,finTitre+.08,'Marjorie',80,62,58,BLEU); et(c,T,tPu,'puéricultrice',455,62,58,VERT); if(T<tPe) et(c,T,tMa,'à la maternité',515,180,50,ORANGE); else if(T<tCo) et(c,T,tPe,T>=tCh?'peser, laver, changer':T>=tLa?'peser, laver':'peser',500,180,50,ORANGE); et(c,T,tCo,'beaucoup de couches',470,180,46,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:lettreT('04b-reponse','C')-r1,
      phrase:[ph('Combien de couches,',tComb,mq1('de',2),mq1('couches',2)),ph(`à peu près${NBSP}?`,tPeuQ-.1,tPeuQ,mq1('près'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['200','deux'],['100','cent',2],[`1${NBSP}000`,'mille']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','C'),'C !']],reponse:[ph(`environ 1${NBSP}000 couches`,tEnv1)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Combien en reste-t-il,',tComb2,mq2('en',2),mq2('reste-t-il')),ph(`à peu près${NBSP}?`,tPeu2-.1,tPeu2,mq2('près'))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['300','trois'],['900','neuf'],['30','trente']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph('environ 300 couches',tRes)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tE3+1,'Estimer<br>le résultat');
  return { clips,FIN,titre:"Les couches de la puéricultrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
