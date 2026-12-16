/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 16 : « Les valises de la bagagiste », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-decimaux-defi-paysage.json.
   Rose, bagagiste : au plus 23 kg par valise. 22,8 et 22,95 sont en dessous ; 23,05 dépasse de 5 centièmes, même si son arrondi est 23.
   Q1 : 23,4 kg, combien retirer au minimum ? A 4, B 0,4, C 1 → B. Q2 : 22,1 kg + des livres de 0,4 kg, dès combien de livres > 23 kg ? A 3, B 2, C 4 → A. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De16P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe16P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe16P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe16P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe16P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe16P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe16P(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=x<400?490:x===645?930:1150}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe16P(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe16P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe16P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe16P(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d='']=l.n.split(',');
    const K=r=>l.coul?l.coul:vert?CRAIE.ok:coulRangND(r); [...e].forEach((ch,j)=>{ const p=e.length-1-j; ecrire(c,ch,X.u-p*.62*taille,Y[i],taille*z,K(p?'d':'u')); }); if(!d) return; ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection ; apres(c, d) : ce qu'on ajoute par-dessus (gants, gilet, casque) */
function persoDe16P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null,apres=null}={}){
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
  if(apres) apres(c,d); c.restore(); }
/* Une BALANCE à écran : (x, yBas) = le bas, au milieu ; s ; txt = ce qu'elle affiche ; le plateau est à yBas − 150·s (valeur renvoyée) */
function balanceDe16P(c,x,yBas,s,txt,{coul='#8ce99a',bord='#495057'}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round';
  c.fillStyle='#ced4da'; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.roundRect(-200,-150,400,24,8); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.fillRect(-60,-126,120,16);
  c.fillStyle='#f1f3f5'; c.beginPath(); c.moveTo(-160,-112); c.lineTo(160,-112); c.lineTo(190,0); c.lineTo(-190,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-136,-98,272,82,10); c.fill(); ecrire(c,txt,0,-55,txt.length>7?54:66,coul); c.restore(); return yBas-150*s; }
/* Une VALISE : (x, yBas) = le bas, au milieu ; w × h ; roulettes, poignée, deux sangles ; lueur */
function valiseDe16P(c,x,yBas,w,h,coul,{lueur=0,bord='#212529'}={}){ const y=yBas-h-w*.05; if(lueur>0){ c.fillStyle=`rgba(255,107,107,${.6*lueur})`; c.beginPath(); c.roundRect(x-w/2-16,y-16,w+32,h+32,28); c.fill(); } c.lineJoin='round';
  c.strokeStyle=bord; c.lineWidth=w*.05; c.beginPath(); c.roundRect(x-w*.17,y-w*.13,w*.34,w*.2,w*.06); c.stroke(); c.fillStyle=bord; for(const s of [-1,1]){ c.beginPath(); c.arc(x+s*w*.33,yBas-w*.05,w*.055,0,7); c.fill(); }
  c.fillStyle=coul; c.lineWidth=Math.max(4,w*.022); c.beginPath(); c.roundRect(x-w/2,y,w,h,w*.09); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.28)'; c.fillRect(x-w*.33,y+3,w*.08,h-6); c.fillRect(x+w*.25,y+3,w*.08,h-6); c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.roundRect(x-w*.1,y+h*.14,w*.2,h*.12,5); c.fill(); }
/* Un AVION de ligne, le nez à gauche : (x, y) = le milieu du fuselage, s */
function avionDe16P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#495057'; c.lineWidth=6; c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(250,-50); c.lineTo(350,-210); c.lineTo(420,-210); c.lineTo(400,-30); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.moveTo(-390,10); c.quadraticCurveTo(-370,-66,-260,-70); c.lineTo(300,-70); c.quadraticCurveTo(420,-60,440,-30); c.quadraticCurveTo(330,66,200,70); c.lineTo(-270,70); c.quadraticCurveTo(-380,62,-390,10); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-372,18,700,12);
  c.fillStyle='#74c0fc'; for(let k=0;k<12;k++){ c.beginPath(); c.roundRect(-250+k*44,-38,22,30,9); c.fill(); } c.beginPath(); c.moveTo(-352,-30); c.lineTo(-300,-44); c.lineTo(-300,-12); c.lineTo(-368,-8); c.closePath(); c.fill();
  c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(-40,30); c.lineTo(110,30); c.lineTo(250,130); c.lineTo(180,134); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(20,84,96,48,22); c.fill(); c.stroke(); c.fillStyle='#343a40'; for(const a of [-270,60,110]){ c.beginPath(); c.arc(a,a<0?104:158,20,0,7); c.fill(); } c.restore(); }
/* ROSE, bagagiste : gilet fluo à bandes grises, casque anti-bruit */
function roseDe16P(c,x,yBas,s,T){ persoDe16P(c,x,yBas,s,{t:T*1.2,haut:'#1864ab',bas:'#343a40',peau:'#8d5524',cheveux:'#212529',coiffe:'chignon',brasD:[[100,-330],[170,-296]],
  apres:g=>{ g.fillStyle='#d4f53a'; g.strokeStyle='#7c9a00'; g.lineWidth=4; g.beginPath(); g.roundRect(-58,-402,116,186,22); g.fill(); g.stroke(); g.fillStyle='#ced4da'; g.fillRect(-56,-300,112,16); g.fillRect(-56,-256,112,16); g.strokeStyle='#7c9a00'; g.beginPath(); g.moveTo(0,-398); g.lineTo(0,-218); g.stroke();
    g.strokeStyle='#e8590c'; g.lineWidth=11; g.beginPath(); g.arc(0,-470,51,Math.PI*1.04,Math.PI*1.96); g.stroke(); g.fillStyle='#e8590c'; g.strokeStyle='#7d2c00'; g.lineWidth=4; for(const e of [-1,1]){ g.beginPath(); g.roundRect(e*46-13,-488,26,46,11); g.fill(); g.stroke(); } }}); }
/* Le PANNEAU de la limite : « au plus 23 kg », bord rouge vif */
function limiteDe16P(c,T,t,x,y,taille){ if(T>=t) etiquetteME(c,'au plus 23\u00a0kg',x,y,taille,{z:zoom(T,t,.45),coul:'#e03131',bord:'#e03131'}); }
/* Un LIVRE : (x, y) = le centre, s */
function livreDe16P(c,x,y,s=1,coul='#2f9e44'){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(-62,-22,124,44,7); c.fill(); c.stroke(); c.fillStyle='#fff9db'; c.beginPath(); c.rect(-44,-13,104,26); c.fill(); c.lineWidth=3; c.stroke(); c.beginPath(); c.moveTo(-44,-4); c.lineTo(58,-4); c.moveTo(-44,5); c.lineTo(58,5); c.stroke(); c.restore(); }

FILMS['decimaux-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.55, '01-defi':10.64, '02-comparer':13.38, '03-arrondi':9.24, '04-question':19.55, '04b-reponse':14.12, '05-question':23.22, '05b-reponse':16.46, '06-appris':11.99, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-defi':1.3,'02-comparer':1.3,'03-arrondi':1.3,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['decimaux-defi'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k);
  const m1=(w,k=1)=>mot('01-defi',w,k);
  const m2=(w,k=1)=>mot('02-comparer',w,k);
  const m3=(w,k=1)=>mot('03-arrondi',w,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Rose')-.08, tBa=m0('bagagiste'), tVa=m0('valises'), tAv=m0('avions'), tV3=m0('vingt-trois');
  const t1b=m1('balance'), t1a=m1('Vingt-deux'), t1c=m1('vingt-trois'), t1d=m1('vingt-deux',2);
  const t2v=m2('vingt-trois'), t2a=m2('Vingt-deux'), t2b=m2('vingt-deux',2), t2u=m2('vingt-deux',3), t2d=m2('dessous'), t2c=m2('Vingt-trois',2), t2x=m2('dépasse'), t2e=m2('cinq',2);
  const t3a=m3('arrondie'), t3v=m3('vingt-trois'), t3m=m3('Mais'), t3l=m3('limite'), t3r=m3('vrai'), t3d=m3('dépasse');
  const tPe=mq('vingt-trois'), tCo=mq('Combien'), tMi=mq('minimum');
  const tB1=MR('B'), tEl=mr('Elle'), tQd=mr('quatre'), tV=mr('vingt-trois'), tMo=mr('moins'), tZ=mr('zéro'), tR=mr('vingt-trois',2), tA1=MR('A'), tUn=mr('unités'), tC1=MR('C'), tPl=mr('plus'), tFa=mr('faut');
  const tP2=mk('vingt-deux'), tLi=mk('livres'), tZl=mk('zéro'), tCb=mk('combien'), tDp=mk('dépasse-t-elle');
  const tA2=MS('A'), tS1=ms('Un'), tN1=ms('vingt-deux'), tS2=ms('Deux'), tN2=ms('vingt-deux',2), tS3=ms('Trois'), tN3=ms('vingt-trois'), tCa=ms('ça'), tB2=MS('B'), tTo=ms('tôt'), tC2=MS('C'), tTa=ms('tard');
  const aVr=ma('vrai'), aPa=ma('pas'), aAl=ma("J'aligne"), aU=ma('unités'), aD=ma('dixièmes'), aC=ma('centièmes'), aAv=ma("j'avance");
  const rep1=tEl-.12, rep2=tS1-.12, VA='#1c7ed6', VB='#f08c00', VC='#9c36b5', RO='#e03131';

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteDe16P(c,T,ap+.4,'pour une limite :',528,105,60,J); texteDe16P(c,T,aVr-.2,'le vrai nombre',300,200,66,OK); texteDe16P(c,T,aPa,"pas l'arrondi",800,200,66,RG);
      colonneDe16P(c,T,840,385,150,[{n:'23,05',t:aAl},{n:'22,95',t:aAl}],{lueurs:{u:lu(T,aU,aD),di:lu(T,aD,aC),ce:lu(T,aC,aAv)}});
      texteDe16P(c,T,aAl,"j'aligne les virgules",-50,385,58,B,'left'); texteDe16P(c,T,aAv,"j'avance pas à pas",-50,545,58,B,'left'); }
    else if(T>=rep2){ /* livre par livre, jusqu'à dépasser 23 */
      const X=v=>-25+(v-22.1)*370, y=215, N=[[22.1,rep2,'22,1'],[22.5,tN1,'22,5'],[22.9,tN2,'22,9'],[23.3,tN3,'23,3']];
      c.strokeStyle=B; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(-70,y); c.lineTo(485,y); c.stroke();
      c.strokeStyle=RO; c.lineWidth=8; c.beginPath(); c.moveTo(X(23),62); c.lineTo(X(23),y+16); c.stroke(); ecrire(c,`23${NBSP}kg`,X(23),32,44,'#ff6b6b');
      N.forEach(([v,t,s],i)=>{ if(T<t) return; c.strokeStyle=i===3?RG:J; c.lineWidth=7; c.beginPath(); c.moveTo(X(v),y-18); c.lineTo(X(v),y+18); c.stroke(); decimalND(c,s,X(v)+(i===3?6:i===2?-6:0),y+60,52,{coul:i===3?RG:B,z:zoom(T,t,.4)}); });
      [tS1,tS2,tS3].forEach((t,i)=>{ if(T<t) return; const a=X(22.1+i*.4), b=X(22.5+i*.4), u=Math.min(1,(T-t)/.6); c.strokeStyle=c.fillStyle=OR; c.lineWidth=7; c.beginPath(); for(let s=0;s<=u+.001;s+=.05) c.lineTo(a+6+(b-a-12)*s,y-26-4*46*s*(1-s)); c.stroke(); if(u>=1){ c.beginPath(); c.moveTo(b-4,y-22); c.lineTo(b-30,y-34); c.lineTo(b-8,y-52); c.closePath(); c.fill(); } livreDe16P(c,a+(b-a)/2,y-98,.5,['#2f9e44','#1c7ed6','#c2255c'][i]); });
      ligneDe16P(c,T,205,395,100,[{w:`3${NBSP}livres :`,t:tS3,k:.6},{n:'23,3',t:tCa,c:RG},{w:'>',t:tCa,c:J},{n:'23',t:tCa}],{jour:.3});
      piegeDe16P(c,T,'B',-45,525,['22,9 : encore','en dessous'],tB2,tB2+.3,tTo+.5,{taille:50}); piegeDe16P(c,T,'C',-45,648,['un livre de trop'],tC2,tC2+.3,tTa+.5,{taille:50}); }
    else if(T>=q2){ /* 22,1 kg, et des livres */
      const y=balanceDe16P(c,150,400,1.05,T>=tP2?`22,1${NBSP}kg`:'0'); valiseDe16P(c,150,y,250,165,'#d6336c');
      if(T>=tLi-.2) for(let k=0;k<3;k++) livreDe16P(c,400,y-22-k*50,.86,['#2f9e44','#1c7ed6','#c2255c'][k]); et(c,T,tZl,`0,4${NBSP}kg`,438,y+68,36,VERT);
      et(c,T,tCb,'combien de livres',205,505,52,ROSE,1); et(c,T,tDp,`pour dépasser 23${NBSP}kg${NBSP}?`,205,625,44,ROSE,1); }
    else if(T>=rep1){ /* 23,4 − 0,4 = 23 */
      colonneDe16P(c,T,140,95,130,[{n:'23,4',t:rep1},{n:'23',t:tR}],{lueurs:{di:lu(T,tQd,tMo)}}); c.strokeStyle=RO; c.lineWidth=7; if(T>=tR){ c.beginPath(); c.moveTo(-60,330); c.lineTo(255,330); c.stroke(); }
      texteDe16P(c,T,tQd,'4 dixièmes',392,75,40,DI); texteDe16P(c,T,tQd+.2,'de trop',392,127,40,DI); if(T>=tR) texteDe16P(c,T,tR+.5,`23 pile${NBSP}!`,390,242,48,OK);
      ligneDe16P(c,T,205,420,94,[{n:'23,4',t:tV},{w:'−',t:tMo,c:J},{n:'0,4',t:tZ,c:DI},{w:'=',t:tR-.2},{n:'23',t:tR,c:OK}],{jour:.28});
      piegeDe16P(c,T,'A',-45,530,['4 unités : bien trop'],tA1,tUn-.5,tUn+.5,{taille:48}); piegeDe16P(c,T,'C',-45,637,['ça passe, mais ce',"n'est pas le minimum"],tC1,tPl-.3,tFa+.4,{taille:44}); }
    else if(T>=q1){ /* une valise trop lourde */
      const y=balanceDe16P(c,205,410,1.1,T>=tPe?`23,4${NBSP}kg`:'0',{coul:'#ff8787'}); valiseDe16P(c,205,y,250,130,'#0ca678'); limiteDe16P(c,T,q1,205,42,42);
      et(c,T,tCo,'combien retirer,',205,515,56,ROSE,1); et(c,T,tMi,`au minimum${NBSP}?`,205,628,56,ROSE,1); }
    else if(T>=l3){ /* l'arrondi trompe : le vrai nombre */
      const R=ligneDe16P(c,T,400,110,122,[{n:'23,05',t:l3},{w:'→',t:t3a,c:J},{n:'23',t:t3v}]); texteDe16P(c,T,t3a+.4,"à l'unité près",R[1]+36,114,44,OR,'left'); barreDe16P(c,R[0]-10,160,R[1]+10,62,(T-t3m)/.5);
      ligneDe16P(c,T,528,330,170,[{n:'23,05',t:t3r,rangs:true,c:OK},{w:'>',t:t3d,c:J},{n:'23',t:t3d,c:'#ff6b6b'}]);
      texteDe16P(c,T,t3l,'pour une limite : le vrai nombre',528,510,62,J); valiseDe16P(c,1080,700,120,80,VB); texteDe16P(c,T,t3d,`elle dépasse${NBSP}!`,528,630,66,RG); }
    else if(T>=l2){ /* chacune comparée à 23 */
      const Y=[115,315,515], t=[t2a,t2b,t2c], K=[VA,VC,VB]; Y.forEach((y,i)=>valiseDe16P(c,-10,y+64,120,96,K[i],{lueur:i===2?lu(T,t2x,1e9):0}));
      colonneDe16P(c,T,355,115,150,[{n:'22,8',t:l2},{n:'22,95',t:l2},{n:'23,05',t:l2,coul:T>=t2x?RG:null}],{pas:200/150,lueurs:{u:lu(T,t2u,t2d)}});
      Y.forEach((y,i)=>{ texteDe16P(c,T,t2v,'23',850,y,150,'#ff6b6b'); texteDe16P(c,T,i<2?t2d-.3+i*.3:t2x,i<2?'<':'>',665,y,130,J); if(i<2&&T>=t2d+i*.3) coche(c,985,y,.75); });
      texteDe16P(c,T,t2x,'dépasse',1055,495,46,RG); texteDe16P(c,T,t2e,'de 5 centièmes',960,655,50,RG); }
    else if(T>=l1){ /* le défi : trois valises sur la balance */
      limiteDe16P(c,T,l1,528,55,56);
      [[110,t1a,`22,8${NBSP}kg`,VA],[528,t1c,`23,05${NBSP}kg`,VB],[946,t1d,`22,95${NBSP}kg`,VC]].forEach(([x,t,s,k],i)=>{ const b=T>=t1b, y=balanceDe16P(c,x,480,.98,T>=t?s:''); const u=lisse((T-t1b+.6-i*.25)/.8); valiseDe16P(c,x,y-(1-u)*70,290,160,k); et(c,T,t,s,x,600,72,BLEU,T<t+1.4?1:0); }); }
    else { /* l'accroche : au pied de l'avion */
      c.fillStyle='#d0ebff'; c.fillRect(-120,-20,1300,760); c.fillStyle='#fff'; for(const [x,y] of [[90,200],[1010,120]]){ c.beginPath(); c.ellipse(x,y,70,22,0,0,7); c.ellipse(x+40,y-15,44,24,0,0,7); c.fill(); } c.fillStyle='#8ce99a'; c.fillRect(-120,440,1300,40); c.fillStyle='#adb5bd'; c.fillRect(-120,470,1300,270); c.fillStyle='#ffd43b'; c.fillRect(-120,640,1300,9);
      avionDe16P(c,700,330,1.02); c.strokeStyle='#343a40'; c.lineWidth=12; c.lineCap='round'; for(const x of [560,920]){ c.beginPath(); c.moveTo(x,590); c.lineTo(x,690); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(x,694,20,0,7); c.fill(); }
      const P=u=>[470+640*u,622-190*u]; c.lineWidth=30; c.strokeStyle='#212529'; c.beginPath(); c.moveTo(...P(0)); c.lineTo(...P(1)); c.stroke(); c.lineWidth=20; c.strokeStyle='#495057'; c.stroke(); c.fillStyle='#ced4da'; for(let k=0;k<14;k++){ const p=P(((k/14)+T*.05)%1); c.beginPath(); c.arc(p[0],p[1],4,0,7); c.fill(); }
      for(let k=0;k<3;k++){ const u=(T*.05+k/3)%1, p=P(u); if(u>.04&&u<.96){ c.save(); c.translate(p[0],p[1]-12); c.rotate(-.29); valiseDe16P(c,0,0,118,84,[VA,VB,VC][k]); c.restore(); } }
      roseDe16P(c,270,722,1.1,T); valiseDe16P(c,50,705,170,140,VC);
      et(c,T,finTitre,'Rose',190,72,56,BLEU); et(c,T,tBa,'bagagiste',430,72,56,VERT); if(T>=tV3) limiteDe16P(c,T,tV3,880,72,56); else if(T>=tVa) et(c,T,T<tAv?tVa:tAv,T<tAv?'elle charge les valises':'dans les avions',905,72,38,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[ph('Combien faut-il',tCo,mq('faut-il')),ph('en retirer,',mq('en'),mq('retirer')),ph(`au minimum${NBSP}?`,mq('au'),tMi)],pause:pause1,
      choix:[[`4${NBSP}kg`,MQ('A')-q1,mq('quatre',2)-q1],[decDe16P(`0,4${NBSP}kg`),MQ('B')-q1,mq('zéro')-q1],[`1${NBSP}kg`,MQ('C')-q1,mq('un')-q1]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[ph('vingt-trois pile',tR,mr('pile'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[ph('À partir de combien',mk('À'),mk('partir'),mk('de',2),tCb),ph('de livres',mk('de',3),mk('livres',2)),ph('dépasse-t-elle',tDp),ph(`23${NBSP}kilos${NBSP}?`,mk('vingt-trois'))],pause:pause2,
      choix:[[`3${NBSP}livres`,MK('A')-q2,mk('trois')-q2],[`2${NBSP}livres`,MK('B')-q2,mk('deux')-q2],[`4${NBSP}livres`,MK('C')-q2,mk('quatre',2)-q2]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[ph('vingt-trois virgule trois',tN3,ms('virgule',3),ms('trois',2)),ph(`ça dépasse${NBSP}!`,tCa,ms('dépasse'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t2e+1,"Dépasse ou<br>pas 23 kg ?");
  return { clips,FIN,titre:"Les valises de la bagagiste",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
