/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 13 : « Les lanières du sellier », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-comparer-fractions-paysage.json.
   Kenji, sellier, note la longueur de ses lanières en fractions de mètre : 7/10 > 4/10 ; 3/10 = 30/100 > 25/100 ; le piège : 25 > 3 mais 25/100 < 3/10.
   Q1 : 6/10 m et 58/100 m, la plus longue ? A 58/100, B 6/10, C égales → B (lanières ROULÉES : on ne voit pas la réponse). Q2 : 47/100 entre quels dixièmes ? → C, 4/10 et 5/10.
   Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De13P).
   ============================================================ */

/* Une fraction empilée, pour la carte (HTML) */
function fracDe13P(n,d){ return `<span class="frDe13P"><span>${n}</span><span>${d}</span></span>`; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe13P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe13P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe13P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe13P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe13P(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=x<400?490:x===645?930:1150}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe13P(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe13P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe13P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection ; apres(c, d) : ce qu'on ajoute par-dessus (gants, gilet, casque) */
function persoDe13P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null,apres=null}={}){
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
/* Une LANIÈRE de cuir couchée, de x0 à x1, centrée en y, hauteur h, partagée en n parts égales (traits clairs) ; u = la part déjà posée (0 → 1) */
function laniereDe13P(c,x0,x1,y,h,{n=0,coul='#b5713a',lueur=0,u=1}={}){ const X=x0+(x1-x0)*Math.min(1,u); if(X<=x0+6) return;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x0-12,y-h/2-12,X-x0+24,h+24,18); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='#4a2a0f'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y-h/2,X-x0,h,8); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.roundRect(x0,y-h/2,X-x0,h,8); c.clip(); c.strokeStyle='#ffe8cc'; c.lineWidth=3; c.setLineDash([12,9]); for(const s of [-1,1]){ c.beginPath(); c.moveTo(x0+8,y+s*(h/2-11)); c.lineTo(X-8,y+s*(h/2-11)); c.stroke(); } c.setLineDash([]);
  c.strokeStyle='#fff4e6'; c.lineWidth=n>12?3:6; for(let i=1;i<n;i++){ const x=x0+(x1-x0)*i/n; c.beginPath(); c.moveTo(x,y-h/2); c.lineTo(x,y+h/2); c.stroke(); } c.restore(); }
/* Une lanière ROULÉE, vue de côté : (x, y) = le centre, r (on ne voit pas sa longueur) */
function rouleauDe13P(c,x,y,r,coul='#b5713a'){ const tr=(w,k)=>{ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); for(let a=0;a<=Math.PI*6;a+=.12){ const R=r*(.2+.72*a/(Math.PI*6)); c.lineTo(x+R*Math.cos(a+Math.PI/2),y+R*Math.sin(a+Math.PI/2)); } c.lineTo(x+r*.95,y+r*.94); c.stroke(); };
  c.lineCap='round'; c.lineJoin='round'; tr(r*.2,'#4a2a0f'); tr(r*.13,coul); }
/* Une SELLE de cheval, vue de côté : (x, y) = le milieu du siège, s */
function selleDe13P(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#4a2a0f'; c.lineWidth=5;
  c.strokeStyle='#4a2a0f'; c.lineWidth=14; c.beginPath(); c.moveTo(14,60); c.lineTo(14,205); c.stroke(); c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.stroke(); c.strokeStyle='#868e96'; c.lineWidth=9; c.beginPath(); c.moveTo(14,205); c.quadraticCurveTo(-28,225,-24,262); c.lineTo(52,262); c.quadraticCurveTo(56,225,14,205); c.stroke();
  c.strokeStyle='#4a2a0f'; c.lineWidth=5; c.fillStyle='#8a4b20'; c.beginPath(); c.moveTo(-70,12); c.quadraticCurveTo(-100,120,-30,168); c.quadraticCurveTo(60,186,74,110); c.quadraticCurveTo(80,60,62,8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#b5713a'; c.beginPath(); c.moveTo(-130,-52); c.quadraticCurveTo(-70,2,0,0); c.quadraticCurveTo(70,-4,104,-62); c.quadraticCurveTo(136,-58,124,-14); c.quadraticCurveTo(100,44,0,50); c.quadraticCurveTo(-110,48,-146,-16); c.quadraticCurveTo(-150,-48,-130,-52); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ffe8cc'; c.lineWidth=4; c.setLineDash([11,9]); c.beginPath(); c.moveTo(-128,-12); c.quadraticCurveTo(-90,34,0,36); c.quadraticCurveTo(90,32,110,-12); c.stroke(); c.beginPath(); c.moveTo(-60,60); c.quadraticCurveTo(-74,118,-22,150); c.quadraticCurveTo(48,164,60,100); c.stroke(); c.restore(); }

FILMS['comparer-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':10.9, '01-meme':9.66, '02-convertir':12.38, '03-piege':7.39, '04-question':18.87, '04b-reponse':12.36, '05-question':21.48, '05b-reponse':13.91, '06-appris':10.51, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-meme':1.3,'02-convertir':1.3,'03-piege':1.3,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['comparer-fractions'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frDe13P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.86em;}
    .frDe13P span:first-child{border-bottom:5px solid currentColor;padding:0 8px 2px;} .frDe13P span:last-child{padding-top:2px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k);
  const m1=(w,k=1)=>mot('01-meme',w,k);
  const m2=(w,k=1)=>mot('02-convertir',w,k);
  const m3=(w,k=1)=>mot('03-piege',w,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Kenji')-.08, tSel=m0('sellier'), tFab=m0('selles'), tLa=m0('lanières'), tFr=m0('fractions');
  const t17=m1('Sept'), t14=m1('quatre'), t1m=m1('même'), t1s=m1('Sept',2), t1q=m1('quatre',2), t1p=m1('première');
  const t23=m2('Trois'), t225=m2('vingt-cinq'), t2j=m2("j'écris"), t2t=m2('trois',2), t230=m2('trente'), t2T=m2('Trente',2), t2p=m2('plus'), t2v=m2('vingt-cinq',2);
  const t3v=m3('vingt-cinq'), t3g=m3('plus'), t3t=m3('trois'), t3m=m3('mais'), t3w=m3('vingt-cinq',2), t3p=m3('plus',2), t3d=m3('trois',2);
  const tSix=mq('six'), tC58=mq('cinquante-huit'), tLaq=mq('Laquelle');
  const tB1=MR('B'), tR6=mr('Six'), tR60=mr('soixante'), tRp=mr('plus'), tR58=mr('cinquante-huit'), tA1=MR('A'), tA58=mr('cinquante-huit',2), tPet=mr('petites');
  const tUne=mk('lanière'), t47=mk('quarante-sept'), tEnt=mk('Entre');
  const tC2=MS('C'), tS4=ms('Quatre'), tS40=ms('quarante'), tS5=ms('cinq'), tS50=ms('cinquante'), tS47=ms('Quarante-sept'), tSe=ms('entre'), tA2=MS('A'), tPe=ms('petit'), tB2=MS('B'), tGr=ms('grand');
  const aMe=ma('même'), aTo=ma('tout'), aTr=ma('Trois'), aTe=ma('trente');
  const rep1=tR6-.12, rep2=tS4-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      texteDe13P(c,T,aMe,'même dénominateur :',528,110,62,J); texteDe13P(c,T,aMe+.5,'je compare les numérateurs',528,200,62,B);
      texteDe13P(c,T,aTo,"j'écris tout en centièmes",528,330,62,CE);
      ligneDe13P(c,T,528,540,150,[{f:['3','10'],t:aTr,c:DI,cb:DI},{w:'=',t:aTe-.3},{f:['30','100'],t:aTe,c:CE,cb:CE}]); }
    else if(T>=rep2){ /* 47/100 entre 4/10 et 5/10 */
      const b=T>=tS47-.15, yD=b?345:545;
      if(!b){ ligneDe13P(c,T,205,105,92,[{f:['4','10'],t:tS4,c:DI,cb:DI},{w:'=',t:tS40-.3},{f:['40','100'],t:tS40,c:CE,cb:CE}]); ligneDe13P(c,T,205,315,92,[{f:['5','10'],t:tS5,c:DI,cb:DI},{w:'=',t:tS50-.3},{f:['50','100'],t:tS50,c:CE,cb:CE}]); }
      else ligneDe13P(c,T,205,86,74,[{f:['40','100'],t:rep2,c:CE,cb:CE},{w:'<',t:tSe,c:J},{f:['47','100'],t:tS47,c:OK,cb:OK},{w:'<',t:tSe,c:J},{f:['50','100'],t:rep2,c:CE,cb:CE}],{jour:.26});
      const X=droiteNA(c,T,-60,470,yD,10,{ecrits:{0:'0',10:'1'},taille:46,lueurs:{4:T>=tS4?1:0,5:T>=tS5?1:0},pasLueur:i=>i===4&&T>=tSe?1:0});
      if(T>=tS4) fractionE(c,'4','10',X(4)-24,yD+92,40,{coulNum:DI,coulDen:DI,z:zoom(T,tS4,.4)}); if(T>=tS5) fractionE(c,'5','10',X(5)+24,yD+92,40,{coulNum:DI,coulDen:DI,z:zoom(T,tS5,.4)});
      if(b){ const x=X(4.7); c.fillStyle='#ff922b'; c.strokeStyle='#fff'; c.lineWidth=4; c.beginPath(); c.arc(x,yD,13*zoom(T,tS47,.5),0,7); c.fill(); c.stroke(); fractionE(c,'47','100',x,yD-84,40,{coulNum:OK,coulDen:OK,z:zoom(T,tS47,.4)}); }
      piegeDe13P(c,T,'A',-40,555,['bien trop petit'],tA2,tPe-.5,tPe+.4,{taille:54}); piegeDe13P(c,T,'B',-40,650,['bien trop grand'],tB2,tGr-.5,tGr+.4,{taille:54}); }
    else if(T>=q2){ /* une lanière de 47/100 m, sans graduation */
      laniereDe13P(c,-65,470,130,96,{u:(T-tUne+.3)/.8});
      ligneDe13P(c,T,205,350,140,[{f:['47','100'],t:t47,c:CE,cb:CE},{w:'m',t:t47+.6,k:.7}]);
      et(c,T,tEnt,`entre quels dixièmes${NBSP}?`,205,600,42,ROSE,1); }
    else if(T>=rep1){ /* 6/10 = 60/100 > 58/100 */
      ligneDe13P(c,T,205,112,98,[{f:['6','10'],t:tR6,c:DI,cb:DI},{w:'=',t:tR60-.3},{f:['60','100'],t:tR60,c:CE,cb:CE}]);
      ligneDe13P(c,T,205,340,98,[{f:['60','100'],t:tRp-.2,c:OK,cb:OK},{w:'>',t:tRp,c:J},{f:['58','100'],t:tR58,c:CE,cb:CE}]);
      piegeDe13P(c,T,'A',-50,560,['58 est grand, mais','ce sont des centièmes'],tA1,tA58,tPet+.5,{taille:48}); }
    else if(T>=q1){ /* deux lanières roulées */
      rouleauDe13P(c,45,150,118); rouleauDe13P(c,355,150,118);
      ligneDe13P(c,T,45,410,104,[{f:['6','10'],t:tSix,c:DI,cb:DI},{w:'m',t:tSix+.5,k:.7}],{jour:.2}); ligneDe13P(c,T,355,410,104,[{f:['58','100'],t:tC58,c:CE,cb:CE},{w:'m',t:tC58+.8,k:.7}],{jour:.2});
      et(c,T,tLaq,`la plus longue${NBSP}?`,205,620,58,ROSE,1); }
    else if(T>=l3){ /* le piège : 25 petites parts, plus court que 3 grandes */
      laniereDe13P(c,-65,695,100,104,{n:3,lueur:lu(T,t3d,1e9)}); laniereDe13P(c,-65,568,270,104,{n:25});
      c.save(); c.strokeStyle=J; c.lineWidth=5; c.setLineDash([12,9]); if(T>=t3p){ c.beginPath(); c.moveTo(568,30); c.lineTo(568,340); c.stroke(); } c.restore();
      ligneDe13P(c,T,850,100,84,[{f:['3','10'],t:l3,c:DI,cb:DI},{w:'m',t:l3,k:.7}]); ligneDe13P(c,T,740,270,84,[{f:['25','100'],t:l3,c:CE,cb:CE},{w:'m',t:l3,k:.7}]);
      ligneDe13P(c,T,528,545,116,[{n:'25',t:t3v},{w:'>',t:t3g,c:J},{n:'3',t:t3t},{w:'mais',t:t3m,k:.6,c:OR},{f:['25','100'],t:t3w,c:CE,cb:CE},{w:'<',t:t3p,c:J},{f:['3','10'],t:t3d,c:DI,cb:DI}]); }
    else if(T>=l2){ /* tout en centièmes */
      ligneDe13P(c,T,528,112,106,[{f:['3','10'],t:t23,c:DI,cb:DI},{w:'m',t:t23+.4,k:.7},{w:'et',t:t225-.2,k:.6,c:J},{f:['25','100'],t:t225,c:CE,cb:CE},{w:'m',t:t225+.6,k:.7}]);
      ligneDe13P(c,T,528,352,118,[{f:['3','10'],t:t2t,c:DI,cb:DI},{w:'=',t:t230-.3},{f:['30','100'],t:t230,c:CE,cb:CE}]);
      ligneDe13P(c,T,528,595,118,[{f:['30','100'],t:t2T,c:OK,cb:OK},{w:'>',t:t2p,c:J},{f:['25','100'],t:t2v,c:CE,cb:CE}]); }
    else if(T>=l1){ /* même dénominateur : 7 parts, 4 parts */
      laniereDe13P(c,-65,705,130,116,{n:7,u:(T-t17+.1)/.6,lueur:lu(T,t1p,1e9)}); laniereDe13P(c,-65,375,350,116,{n:4,u:(T-t14+.1)/.6});
      ligneDe13P(c,T,860,130,104,[{f:['7','10'],t:t17+.4,c:DI,cb:DI},{w:'m',t:t17+.4,k:.7}]); ligneDe13P(c,T,530,350,104,[{f:['4','10'],t:t14+.4,c:DI,cb:DI},{w:'m',t:t14+.4,k:.7}]);
      ligneDe13P(c,T,528,590,130,[{w:'même dénominateur :',t:t1m,k:.5,c:J},{n:'7',t:t1s,c:OK},{w:'>',t:t1q-.4,c:J},{n:'4',t:t1q}]); }
    else { /* l'accroche : la sellerie */
      c.fillStyle='#ffecd2'; c.fillRect(-120,-20,1300,760); c.fillStyle='#d9a55b'; c.fillRect(-120,590,1300,150); c.strokeStyle='#b98645'; c.lineWidth=4; for(let x=-60;x<1180;x+=160){ c.beginPath(); c.moveTo(x,592); c.lineTo(x-30,740); c.stroke(); }
      c.strokeStyle='#8a5a2b'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(800,160); c.lineTo(1150,160); c.stroke();
      for(const [x,L,n] of [[870,266,7],[1060,152,4]]){ c.save(); c.translate(x,160); c.rotate(Math.PI/2); laniereDe13P(c,0,T>=tLa?L:L,0,52,{lueur:lu(T,tLa,tFr)}); c.restore(); if(T>=tFr){ const y=160+L+88, z=zoom(T,tFr,.4); c.fillStyle='#fff9db'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-84,y-70,168,140,14); c.fill(); c.stroke(); fractionE(c,String(n),'10',x-26,y,46,{coul:'#212529',coulNum:'#087f5b',coulDen:'#087f5b',z}); ecrire(c,'m',x+42,y+4,44,'#212529'); } }
      c.strokeStyle='#6f4518'; c.lineWidth=18; for(const [a,b] of [[500,455],[640,690]]){ c.beginPath(); c.moveTo(a,430); c.lineTo(b,690); c.stroke(); } c.fillStyle='#8a5a2b'; c.strokeStyle='#4a2a0f'; c.lineWidth=5; c.beginPath(); c.roundRect(450,418,240,34,10); c.fill(); c.stroke();
      const k=Math.sin(T*3)*8; persoDe13P(c,290,722,1.12,{t:0,haut:'#e9ecef',bas:'#343a40',tablier:'#8a4b20',peau:'#f0c9a0',cheveux:'#212529',brasD:[[104,-336],[166+k,-318-k]],brasG:[[-92,-290],[-48,-246]]}); selleDe13P(c,580,388,1.06);
      c.strokeStyle='#f8f9fa'; c.lineWidth=4; c.beginPath(); c.moveTo(290+1.12*(166+k),722-1.12*(318+k)); c.quadraticCurveTo(500,330,520,400); c.stroke();
      et(c,T,finTitre,'Kenji',270,78,62,BLEU); et(c,T,tSel,'sellier',500,78,62,VERT); if(T>=tFab) et(c,T,T<tLa?tFab:T<tFr?tLa:tFr,T<tLa?'des selles de cheval':T<tFr?'des lanières de cuir':'en fractions de mètre',830,656,50,ORANGE); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:[ph('Laquelle est',tLaq,mq('est')),ph(`la plus longue${NBSP}?`,mq('la'),mq('plus'),mq('longue'))],pause:pause1,
      choix:[[`${fracDe13P('58','100')} m`,MQ('A')-q1,mq('cinquante-huit',2)-q1],[`${fracDe13P('6','10')} m`,MQ('B')-q1,mq('six',2)-q1],['elles sont<br>égales',MQ('C')-q1,mq('elles')-q1]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[ph('soixante centièmes',tR60,mr('centièmes'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[ph('Entre quels',tEnt,mk('quels')),ph(`dixièmes est-elle${NBSP}?`,mk('dixièmes'),mk('est-elle'))],pause:pause2,
      choix:[[`${fracDe13P('4','100')} et ${fracDe13P('5','100')}`,MK('A')-q2,mk('quatre')-q2],[`${fracDe13P('47','10')} et ${fracDe13P('48','10')}`,MK('B')-q2,mk('quarante-sept',2)-q2],[`${fracDe13P('4','10')} et ${fracDe13P('5','10')}`,MK('C')-q2,mk('quatre',2)-q2]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[ph('entre les deux',tSe,ms('les'),ms('deux'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t2v+1,"Comparer<br>des fractions<br>décimales");
  return { clips,FIN,titre:"Les lanières du sellier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
