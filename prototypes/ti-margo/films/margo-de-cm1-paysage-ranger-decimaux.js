/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 10 : « Les cordes de la cordière », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-ranger-decimaux-paysage.json.
   Chloé, cordière, range ses cordes : 3,4 m, 3,08 m, 3,45 m. Virgules alignées, un zéro ajouté (3,40) : 3,08 < 3,4 < 3,45.
   Q1 : 1,5 m, 1,25 m, 1,8 m, ordre croissant → B (1,25 < 1,5 < 1,8). Q2 : 2,7 m, 2,07 m, 2,17 m, de la plus longue à la plus courte → A (2,7 > 2,17 > 2,07).
   Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De10P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe10P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe10P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe10P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe10P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe10P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe10P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe10P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe10P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe10P(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d]=l.n.split(',');
    const K=r=>vert?CRAIE.ok:coulRangND(r); ecrire(c,e,X.u,Y[i],taille*z,K('u')); ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection */
function persoDe10P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); const d=Math.sin(t*3)*8;
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,42,190,8); c.roundRect(6,-210,42,190,8); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-58,-26,54,26,10); c.roundRect(4,-26,54,26,10); c.fill();
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke();
    c.strokeStyle='rgba(0,0,0,.22)'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-262); c.lineTo(44,-262); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD?[brasD[0],[brasD[1][0]+d,brasD[1][1]]]:[[92,-290],[62+d,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.lineCap='round'; c.lineJoin='round'; c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*54,-378); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  c.fillStyle=cheveux; if(coiffe==='long'){ c.beginPath(); c.roundRect(-48,-492,96,96,30); c.fill(); } if(coiffe==='chignon'){ c.beginPath(); c.arc(0,-524,24,0,7); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  if(lunettes){ c.fillStyle='rgba(165,216,255,.45)'; c.strokeStyle='#e67700'; c.lineWidth=6; c.beginPath(); c.roundRect(-33,-480,66,30,12); c.fill(); c.stroke(); }
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-447,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Un ROULEAU de corde ou de câble posé à plat, vu de dessus : (x, y) = le centre, r */
function rouleauDe10P(c,x,y,r,{coul='#d9a55b',bord='#8a5a2b'}={}){ const e=r*.17; c.lineCap='round';
  c.strokeStyle=bord; c.lineWidth=e+6; c.beginPath(); c.moveTo(x+r*.9,y+r*.1); c.quadraticCurveTo(x+r*1.05,y+r*.75,x+r*.6,y+r*.98); c.stroke(); c.strokeStyle=coul; c.lineWidth=e-2; c.stroke();
  for(let k=0;k<4;k++){ const R=r*(.92-.2*k); c.strokeStyle=bord; c.lineWidth=e+6; c.beginPath(); c.arc(x,y,R,0,7); c.stroke(); c.strokeStyle=coul; c.lineWidth=e-2; c.beginPath(); c.arc(x,y,R,0,7); c.stroke();
    c.strokeStyle=bord; c.lineWidth=3; const n=Math.round(R/6); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; c.beginPath(); c.moveTo(x+(R-e*.35)*Math.cos(a),y+(R-e*.35)*Math.sin(a)); c.lineTo(x+(R+e*.35)*Math.cos(a+5/R),y+(R+e*.35)*Math.sin(a+5/R)); c.stroke(); } } }
/* Une CORDE (ou un câble) tendue de x0 à x1, d'épaisseur e, torsadée */
function cordonDe10P(c,x0,x1,y,e=34,{coul='#d9a55b',bord='#8a5a2b'}={}){ if(x1<=x0) return; c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y-e/2,x1-x0,e,e*.3); c.fill(); c.stroke();
  c.lineWidth=3; for(let x=x0+e*.5;x<x1-e*.5;x+=e*.55){ c.beginPath(); c.moveTo(x-e*.25,y+e*.42); c.lineTo(x+e*.25,y-e*.42); c.stroke(); } }
/* Des fils qui se tordent en une corde : de x0 (trois fils écartés) à x1 (la corde) */
function torsionDe10P(c,x0,x1,y,T){ const K=['#e9c46a','#d9a55b','#b5793a'], xm=x0+(x1-x0)*.42; for(let k=0;k<3;k++){ c.strokeStyle='#8a5a2b'; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y+(k-1)*62); c.quadraticCurveTo(x0+(xm-x0)*.6,y+(k-1)*40,xm,y); c.stroke(); c.strokeStyle=K[k]; c.lineWidth=8; c.stroke(); }
  for(let x=xm;x<x1;x+=4) for(let k=0;k<3;k++){ const a=x*.09-T*5+k*2.1; if(Math.cos(a)<-.3) continue; c.fillStyle=K[k]; c.beginPath(); c.arc(x,y+Math.sin(a)*11,7,0,7); c.fill(); } c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(xm,y-19); c.lineTo(x1,y-19); c.moveTo(xm,y+19); c.lineTo(x1,y+19); c.stroke(); }

FILMS['ranger-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.81, '01-trois':7.89, '02-aligner':17.37, '03-ranger':8.61, '04-question':28.32, '04b-reponse':14.5, '05-question':30.41, '05b-reponse':16.54, '06-appris':11.82, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-trois':1.1,'02-aligner':1.3,'03-ranger':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['ranger-decimaux'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;} #carte .choix{font-size:43px!important;white-space:nowrap;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const m1=(w,k=1)=>mot('01-trois',w,k), M1=(l,k=1)=>lettreT('01-trois',l,k);
  const m2=(w,k=1)=>mot('02-aligner',w,k), M2=(l,k=1)=>lettreT('02-aligner',l,k);
  const m3=(w,k=1)=>mot('03-ranger',w,k), M3=(l,k=1)=>lettreT('03-ranger',l,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k), MA=(l,k=1)=>lettreT('06-appris',l,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Chloé')-.08, tCo=m0('cordière'), tTo=m0('tordant'), tRg=m0('range');
  const t1a=m1('trois',2), t1b=m1('trois',3), t1c=m1('trois',4);
  const tZe=m2('quarante'), tPart=m2('Partie'), tAux=m2('Aux'), tPe=m2('petit'), tT3=m2('trois',3), tCou=m2('courte'), tPuis=m2('Puis'), tQ2=m2('quarante',2), tQ5=m2('quarante-cinq');
  const tCr=m3('croissant'), tR1=m3('trois'), tR2=m3('plus'), tR3=m3('trois',2), tR4=m3('plus',2), tR5=m3('trois',3);
  const tU1=mq('un'), tU2=mq('un',2), tU3=mq('un',3), tCrq=mq('croissant');
  const tB1=MR('B'), tAx=mr('Aux'), tDe=mr('deux'), tCi=mr('cinq'), tHu=mr('huit'), tA1=MR('A'), tVc=mr('vingt-cinq'), tDx=mr('deux',2), tHx=mr('huit',3), tC1=MR('C'), tDec=mr('décroissant');
  const tK1=mk('deux'), tK2=mk('deux',2), tK3=mk('deux',3), tBat=mk('bateau'), tLon=mk('longue'), tCok=mk('courte');
  const tA2=MS('A'), tAy=ms('Aux'), tS1=ms('sept'), tS2=ms('un'), tS3=ms('zéro'), tDe2=ms('De'), tDec2=ms('décroissant'), tB2=MS('B'), tCr2=ms('croissant'), tC2=MS('C'), tOub=ms('oublie'), tSd=ms('soixante-dix');
  const aAl=ma("j'aligne"), aAj=ma("j'ajoute"), aCr=ma('Croissant'), aDc=ma('Décroissant');
  const rep1=tAx-.12, rep2=tAy-.12;
  const rang=(c,T,t,s,x,y,k)=>texteDe10P(c,T,t,s,x,y,60,k,'left');

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteDe10P(c,T,aAl,"j'aligne les virgules",250,90,54,J); texteDe10P(c,T,aAj,"j'ajoute des 0",860,90,54,OR);
      texteDe10P(c,T,aCr,'croissant : du plus petit au plus grand',528,230,54,B); ligneDe10P(c,T,528,345,100,[{n:'3,08',t:aCr},{w:'<',t:aCr,c:J},{n:'3,40',t:aCr,zo:aCr},{w:'<',t:aCr,c:J},{n:'3,45',t:aCr}]);
      texteDe10P(c,T,aDc,'décroissant : du plus grand au plus petit',528,500,54,B); ligneDe10P(c,T,528,615,100,[{n:'3,45',t:aDc},{w:'>',t:aDc,c:J},{n:'3,40',t:aDc,zo:aDc},{w:'>',t:aDc,c:J},{n:'3,08',t:aDc}]); }
    else if(T>=rep2){ /* 2,70 ; 2,07 ; 2,17 */
      const Y=colonneDe10P(c,T,45,85,130,[{n:'2,7',t:rep2,zo:rep2,ok:tS1},{n:'2,07',t:rep2,ok:tS3},{n:'2,17',t:rep2,ok:tS2}],{lueurs:{di:lu(T,tAy,tDe2)}});
      rang(c,T,tS1,'1re',262,Y[0],OK); rang(c,T,tS3,'3e',262,Y[1],OK); rang(c,T,tS2,'2e',262,Y[2],OK); texteDe10P(c,T,tDec2,'ordre décroissant',312,458,40,J);
      piegeDe10P(c,T,'B',-50,552,['croissant : de la plus','courte à la plus longue'],tB2,tCr2-.3,tCr2+.7,{taille:44}); piegeDe10P(c,T,'C',-50,664,['oublie que 2,7 = 2,70'],tC2,tOub,tSd+.4,{taille:47}); }
    else if(T>=q2){ /* trois cordes pour un bateau */
      c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-90,150,590,46,16); c.fill(); barqueE(c,205,165,.72,{T,rameur:false,voile:'#fff3bf'});
      rouleauDe10P(c,15,310,80); rouleauDe10P(c,205,310,80); rouleauDe10P(c,395,310,80); et(c,T,tK1,`2,7${NBSP}m`,-2,445,42,BLEU); et(c,T,tK2,`2,07${NBSP}m`,205,445,42,BLEU); et(c,T,tK3,`2,17${NBSP}m`,412,445,42,BLEU);
      et(c,T,tLon,'de la plus longue',205,552,50,ROSE,1); et(c,T,tCok,'à la plus courte',205,658,50,ROSE,1); }
    else if(T>=rep1){ /* 1,50 ; 1,25 ; 1,80 */
      const Y=colonneDe10P(c,T,45,85,130,[{n:'1,5',t:rep1,zo:rep1,ok:tCi},{n:'1,25',t:rep1,ok:tDe},{n:'1,8',t:rep1,zo:rep1,ok:tHu}],{lueurs:{di:lu(T,tAx,tA1)}});
      rang(c,T,tCi,'2e',262,Y[0],OK); rang(c,T,tDe,'1re',262,Y[1],OK); rang(c,T,tHu,'3e',262,Y[2],OK);
      piegeDe10P(c,T,'A',-50,528,[`25${NBSP}centièmes`,`< 8${NBSP}dixièmes`],tA1,tDx,tHx+.8,{taille:47}); piegeDe10P(c,T,'C',-50,650,['ordre décroissant'],tC1,tDec-.3,tDec+.7,{taille:47}); }
    else if(T>=q1){ /* trois cordes */
      rouleauDe10P(c,15,170,84); rouleauDe10P(c,205,170,84); rouleauDe10P(c,395,170,84); et(c,T,tU1,`1,5${NBSP}m`,5,325,46,BLEU); et(c,T,tU2,`1,25${NBSP}m`,205,325,46,BLEU); et(c,T,tU3,`1,8${NBSP}m`,405,325,46,BLEU);
      et(c,T,tCrq,`ordre croissant${NBSP}?`,205,520,58,ROSE,1); }
    else if(T>=l3){ /* dans l'ordre */
      ligneDe10P(c,T,528,110,140,[{n:'3,08',t:tR1},{w:'<',t:tR2,c:J},{n:'3,4',t:tR3},{w:'<',t:tR4,c:J},{n:'3,45',t:tR5}]);
      [[3.08,tR1,260],[3.4,tR3,345],[3.45,tR5,430]].forEach(([v,t,y])=>{ if(T>=t) cordonDe10P(c,10,10+v*290*Math.min(1,(T-t)/.6),y,42); });
      texteDe10P(c,T,tCr,'ordre croissant :',528,550,60,J); texteDe10P(c,T,tCr,'du plus petit au plus grand',528,640,60,B); }
    else if(T>=l2){ /* virgules alignées, un zéro, puis rang par rang */
      const Y=colonneDe10P(c,T,200,125,165,[{n:'3,4',t:l2,zo:tZe},{n:'3,08',t:l2,ok:tT3},{n:'3,45',t:l2}],{lueurs:{u:lu(T,tPart,tAux),di:lu(T,tAux,tPuis),ce:lu(T,tPuis,1e9)}});
      if(T>=tPart&&T<tAux) texteDe10P(c,T,tPart,'partie entière : 3 partout',760,Y[1],50,U); texteDe10P(c,T,tPe-.5,`0${NBSP}dixième :`,690,Y[1]-34,56,DI); texteDe10P(c,T,tCou,'la plus courte',690,Y[1]+38,56,OK);
      texteDe10P(c,T,tQ2,`40${NBSP}centièmes`,690,Y[0],60,CE); texteDe10P(c,T,tQ5,`45${NBSP}centièmes`,690,Y[2],60,CE); texteDe10P(c,T,tQ5+.6,'3,40 avant 3,45',528,655,66,J); }
    else if(T>=l1){ /* les trois cordes */
      rouleauDe10P(c,120,250,150); rouleauDe10P(c,528,250,150); rouleauDe10P(c,936,250,150); et(c,T,t1a,`3,4${NBSP}m`,120,540,82,BLEU); et(c,T,t1b,`3,08${NBSP}m`,528,540,82,BLEU); et(c,T,t1c,`3,45${NBSP}m`,936,540,82,BLEU); }
    else { /* l'accroche : la corderie */
      c.fillStyle='#fff3bf'; c.fillRect(-120,-20,1300,760); c.fillStyle='#e0b878'; for(let k=0;k<7;k++) c.fillRect(-100+k*200,-20,26,600); c.fillStyle='#b5793a'; c.fillRect(-120,-20,1300,60); c.fillStyle='#c99a63'; c.fillRect(-120,575,1300,170);
      c.strokeStyle='#8a5a2b'; c.lineWidth=14; c.beginPath(); c.arc(1010,350,92,0,7); c.stroke(); c.lineWidth=9; for(let k=0;k<6;k++){ const a=k*Math.PI/3+T*1.4; c.beginPath(); c.moveTo(1010,350); c.lineTo(1010+88*Math.cos(a),350+88*Math.sin(a)); c.stroke(); } c.fillStyle='#8a5a2b'; c.fillRect(996,350,28,235); c.beginPath(); c.arc(1010,350,18,0,7); c.fill();
      persoDe10P(c,180,690,1.05,{t:T,haut:'#e8590c',tablier:'#5c7cfa',peau:'#f1c27d',cheveux:'#7a3e12',coiffe:'chignon',brasD:[[100,-320],[132,-326]],brasG:[[-92,-290],[-58,-236]]});
      torsionDe10P(c,325,1000,350,T);
      rouleauDe10P(c,470,625,74); rouleauDe10P(c,680,625,74); rouleauDe10P(c,890,625,74);
      et(c,T,finTitre,'Chloé',420,110,62,BLEU); et(c,T,tCo,'cordière',700,110,62,VERT); if(T>=tTo) et(c,T,T<tRg?tTo:tRg,T<tRg?'elle tord les fils':'de la plus courte à la plus longue',T<tRg?680:725,205,T<tRg?52:46,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[ph('Quel rangement est',mq('Quel'),mq('rangement'),mq('est')),ph("dans l'ordre",mq('dans'),mq("l'ordre")),ph(`croissant${NBSP}?`,tCrq)],pause:pause1,
      choix:[[decDe10P('1,5 < 1,8 < 1,25'),MQ('A')-q1,mq('un',4)-q1],[decDe10P('1,25 < 1,5 < 1,8'),MQ('B')-q1,mq('un',7)-q1],[decDe10P('1,8 < 1,5 < 1,25'),MQ('C')-q1,mq('un',10)-q1]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[ph('deux, puis cinq,',tDe,mr('puis'),tCi),ph('puis huit dixièmes',mr('puis',2),tHu)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[ph('De la plus longue',mk('de'),mk('la'),mk('plus'),tLon),ph(`à la plus courte${NBSP}?`,mk('la',2)-.1,mk('la',2),mk('plus',2),tCok)],pause:pause2,
      choix:[[decDe10P('2,7 > 2,17 > 2,07'),MK('A')-q2,mk('deux',4)-q2],[decDe10P('2,07 < 2,17 < 2,7'),MK('B')-q2,mk('deux',7)-q2],[decDe10P('2,17 > 2,7 > 2,07'),MK('C')-q2,mk('deux',10)-q2]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[ph("l'ordre décroissant",ms("l'ordre"),tDec2)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,tR5+1,"Ranger<br>des décimaux");
  return { clips,FIN,titre:"Les cordes de la cordière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,...clips.slice(1).map(x=>x[1])],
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
