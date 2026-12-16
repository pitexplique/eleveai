/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 12 : « Les cadres de la doreuse », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-somme-fractions-paysage.json.
   Elsa, doreuse, mesure ses cadres au centimètre près : 1,36 m = 1 m, 3 dm et 6 cm = 1 + 3/10 + 6/100.
   Q1 : 2,45 ? A 2 + 4/10 + 5/100, B 2 + 45/10, C 2 + 4/100 + 5/10 → A. Q2 : 3 + 7/100 ? A 3,7, B 7,03, C 3,07 → C. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De12P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe12P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Une fraction empilée, pour la carte (HTML) */
function fracDe12P(n,d){ return `<span class="frDe12P"><span>${n}</span><span>${d}</span></span>`; }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe12P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe12P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe12P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe12P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe12P(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeDe12P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe12P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection */
function persoDe12P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null}={}){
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
/* Un CADRE en bois mouluré, doré sur la part u (0 → 1, de gauche à droite) : (x, y) = le coin haut gauche, w × h, e = la largeur de la baguette */
function cadreDe12P(c,x,y,w,h,e,u=1){ const dess=(a,b)=>{ c.fillStyle=a; c.strokeStyle=b; c.lineWidth=5; c.beginPath(); c.rect(x,y,w,h); c.rect(x+e,y+h-e,w-2*e,-(h-2*e)); c.fill('evenodd'); c.strokeRect(x,y,w,h); c.strokeRect(x+e,y+e,w-2*e,h-2*e); c.lineWidth=3; c.strokeRect(x+e*.45,y+e*.45,w-e*.9,h-e*.9); for(const [p,q2,r2,s2] of [[x,y,x+e,y+e],[x+w,y,x+w-e,y+e],[x,y+h,x+e,y+h-e],[x+w,y+h,x+w-e,y+h-e]]){ c.beginPath(); c.moveTo(p,q2); c.lineTo(r2,s2); c.stroke(); } };
  dess('#b08968','#7f5539'); if(u>0){ c.save(); c.beginPath(); c.rect(x-6,y-6,(w+12)*Math.min(1,u),h+12); c.clip(); dess('#ffd43b','#b7791f'); c.restore(); } }
/* Le RUBAN du mètre : 1 m (bleu), puis dm (turquoise), puis cm (mauve), à la suite ; px = un mètre ; tm, td, tc = les instants */
function rubanDe12P(c,T,x,y,px,h,m,d,ce,tm,td,tc){ let a=x; const bloc=(w,coul,t)=>{ if(T<t) return; const z=Math.min(1,(T-t)/.25); c.globalAlpha=z; c.fillStyle=coul; c.strokeStyle='#212529'; c.lineWidth=w<20?2.5:4; c.fillRect(a,y-h/2,w,h); c.strokeRect(a,y-h/2,w,h); c.globalAlpha=1; };
  for(let k=0;k<m;k++){ bloc(px,'#74c0fc',tm+k*.2); a+=px; } const xd=a; for(let k=0;k<d;k++){ bloc(px/10,'#63e6be',td+k*.18); a+=px/10; } const xc=a; for(let k=0;k<ce;k++){ bloc(px/100,'#e599f7',tc+k*.08); a+=px/100; } return {xm:x+m*px/2,xd:(xd+xc)/2,xc:(xc+a)/2,fin:a}; }
/* Une FLÈCHE droite, de (x0, y0) à (x1, y1) */
function flecheDe12P(c,x0,y0,x1,y1,coul,u=1){ if(u<=0) return; u=Math.min(1,u); const a=Math.atan2(y1-y0,x1-x0), X=x0+(x1-x0)*u, Y=y0+(y1-y0)*u; c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(X-16*Math.cos(a),Y-16*Math.sin(a)); c.stroke(); c.beginPath(); c.moveTo(X,Y); c.lineTo(X-28*Math.cos(a-.5),Y-28*Math.sin(a-.5)); c.lineTo(X-28*Math.cos(a+.5),Y-28*Math.sin(a+.5)); c.closePath(); c.fill(); }

FILMS['somme-fractions']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':9.21, '01-mesure':7.07, '02-fractions':12.88, '03-tableau':6.78, '04-question':23.14, '04b-reponse':13.14, '05-question':19.645, '05b-reponse':12.94, '06-appris':11.49, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-mesure':1.3,'02-fractions':1.4,'03-tableau':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['somme-fractions'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}
    .frDe12P{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:.86em;}
    .frDe12P span:first-child{border-bottom:5px solid currentColor;padding:0 8px 2px;} .frDe12P span:last-child{padding-top:2px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const m1=(w,k=1)=>mot('01-mesure',w,k), M1=(l,k=1)=>lettreT('01-mesure',l,k);
  const m2=(w,k=1)=>mot('02-fractions',w,k), M2=(l,k=1)=>lettreT('02-fractions',l,k);
  const m3=(w,k=1)=>mot('03-tableau',w,k), M3=(l,k=1)=>lettreT('03-tableau',l,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k), MA=(l,k=1)=>lettreT('06-appris',l,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Elsa')-.08, tDo=m0('doreuse'), tFe=m0('feuilles'), tMe0=m0('mesure'), tCe0=m0('centimètre');
  const t1u=m1('un'), t1m=m1('un',2), t1d=m1('trois'), t1c=m1('six');
  const t2d=m2('décimètre'), t2di=m2('dixième'), t2c=m2('centimètre'), t2ce=m2('centième'), t2n=m2('un',4), t2e=m2("c'est",2), t2a=m2('un',5), t2b=m2('trois'), t2g=m2('plus',2), t2h=m2('six');
  const t3p=m3('premier'), t3d=m3('dix'), t3s=m3('deuxième'), t3c=m3('cent');
  const tDeux=mq('deux'), tQe=mq('Quelle');
  const tA1=MR('A'), tLe=mr('Le'), tCi=mr('cinq'), tDe=mr('dixièmes'), tCt=mr('centièmes'), tB1=MR('B'), tQc=mr('quarante-cinq'), tCe=mr("c'est"), tTro=mr('trop'), tC1=MR('C'), tInv=mr('inversé'), tRan=mr('rangs');
  const tBag=mk('baguette'), tK3=mk('trois'), tKp=mk('plus'), tK7=mk('sept'), tQk=mk('Quel');
  const tC2=MS('C'), tSe=ms('Sept'), tSe2=ms('sept'), tRg=ms('rang'), tZe=ms('zéro'), tPl=ms('place'), tA2=MS('A'), tSx=ms('sept',3), tDx=ms('dixièmes',2), tB2=MS('B'), tTo=ms('tout');
  const aPa=ma('partie'), aP1=ma('plus'), aDi=ma('dixièmes'), aP2=ma('plus',2), aCe=ma('centièmes'), aPr=ma('premier'), aDx=ma('dix'), aDe=ma('deuxième'), aCt=ma('cent');
  const rep1=tLe-.12, rep2=tSe-.12;

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      ligneDe12P(c,T,528,170,112,[{n:'1,36',t:ap+.1,rangs:true},{w:'=',t:aPa-.2},{w:'1',t:aPa,c:U},{w:'+',t:aP1},{f:['3','10'],t:aDi,c:DI,cb:DI},{w:'+',t:aP2},{f:['6','100'],t:aCe,c:CE,cb:CE}]);
      ligneDe12P(c,T,528,400,110,[{w:'1er chiffre après la virgule :',t:aPr,k:.55,c:DI},{f:['…','10'],t:aDx,c:DI,cb:DI}]);
      ligneDe12P(c,T,528,585,110,[{w:'2e chiffre après la virgule :',t:aDe,k:.55,c:CE},{f:['…','100'],t:aCt,c:CE,cb:CE}]); }
    else if(T>=rep2){ /* 3 + 7/100 = 3,07 */
      tableauND(c,T,200,188,190,['3','0','7'],{tCh:[rep2,tZe,tSe2],lueurs:{ce:lu(T,tSe,tZe),di:lu(T,tZe,tA2)}});
      ligneDe12P(c,T,205,385,80,[{w:'3',t:tSe,c:U},{w:'+',t:tSe},{f:['7','100'],t:tSe,c:CE,cb:CE},{w:'=',t:tPl},{n:'3,07',t:tPl,c:OK}],{jour:.24});
      piegeDe12P(c,T,'A',-50,530,[`3,7 : 7${NBSP}dixièmes`],tA2,tSx,tDx+.5,{taille:52}); piegeDe12P(c,T,'B',-50,640,['tout est inversé'],tB2,tTo-.2,tTo+1,{taille:52}); }
    else if(T>=q2){ /* la longue baguette dorée */
      et(c,T,tBag,'une baguette dorée',205,80,48,ORANGE); if(T>=tBag-.3){ const u=Math.min(1,(T-tBag+.3)/.8), x1=-70+550*u; c.fillStyle='#ffd43b'; c.strokeStyle='#b7791f'; c.lineWidth=5; c.beginPath(); c.roundRect(-70,170,x1+70,64,8); c.fill(); c.stroke(); c.lineWidth=3; c.beginPath(); c.moveTo(-66,190); c.lineTo(x1-4,190); c.moveTo(-66,214); c.lineTo(x1-4,214); c.stroke(); }
      ligneDe12P(c,T,205,390,106,[{w:'3',t:tK3,c:U},{w:'+',t:tKp},{f:['7','100'],t:tK7,c:CE,cb:CE},{w:'m',t:tK7,k:.7}]);
      et(c,T,tQk,`quel nombre décimal${NBSP}?`,205,610,45,ROSE,1); }
    else if(T>=rep1){ /* 2,45 : le 4 aux dixièmes, le 5 aux centièmes */
      tableauND(c,T,200,188,190,['2','4','5'],{tCh:[rep1,rep1,rep1],lueurs:{di:lu(T,tLe,tCi-.1),ce:lu(T,tCi-.1,tB1)}});
      ligneDe12P(c,T,205,385,84,[{w:'2',t:rep1,c:U},{w:'+',t:tDe},{f:['4','10'],t:tDe,c:DI,cb:DI},{w:'+',t:tCt},{f:['5','100'],t:tCt,c:CE,cb:CE}],{jour:.3});
      if(T>=tB1) lettreDe12P(c,'B',-50,525,{barre:(T-tTro-.3)/.4,z:zoom(T,tB1,.4)}); ligneDe12P(c,T,-2,525,74,[{f:['45','10'],t:tQc,c:RG,cb:RG},{w:'=',t:tCe,c:RG},{n:'4,5',t:tCe+.2,c:RG}],{align:'left',jour:.28}); texteDe12P(c,T,tTro-.4,'beaucoup',318,504,38,RG,'left'); texteDe12P(c,T,tTro,'trop',318,550,38,RG,'left');
      piegeDe12P(c,T,'C',-50,655,['les rangs sont inversés'],tC1,tInv,tRan+.5,{taille:45}); }
    else if(T>=q1){ /* un autre cadre : 2,45 m */
      cadreDe12P(c,-45,130,500,330,54,1); et(c,T,tDeux,`2,45${NBSP}m`,205,295,72,BLEU,1); et(c,T,tQe,`quelle écriture${NBSP}?`,205,600,56,ROSE,1); }
    else if(T>=l3){ /* le tableau, puis chaque chiffre devient une fraction */
      const X=tableauND(c,T,528,248,235,['1','3','6'],{lueurs:{di:lu(T,t3p,t3s),ce:lu(T,t3s,1e9)}});
      flecheDe12P(c,X.di||0,388,X.di||0,462,DI,(T-t3p)/.5); flecheDe12P(c,X.ce||0,388,X.ce||0,462,CE,(T-t3s)/.5);
      if(T>=t3p+.3) fractionE(c,'3',T>=t3d?'10':null,X.di||0,576,84,{coulNum:DI,coulDen:DI,z:zoom(T,t3p+.3,.4)}); if(T>=t3s+.3) fractionE(c,'6',T>=t3c?'100':null,X.ce||0,576,84,{coulNum:CE,coulDen:CE,z:zoom(T,t3s+.3,.4)}); }
    else if(T>=l2){ /* dm, cm : des fractions du mètre */
      ligneDe12P(c,T,528,105,98,[{w:`1${NBSP}dm`,t:t2d,c:DI,k:.85},{w:'=',t:t2di-.3},{f:['1','10'],t:t2di,c:DI,cb:DI},{w:'m',t:t2di,k:.8}]);
      ligneDe12P(c,T,528,305,98,[{w:`1${NBSP}cm`,t:t2c,c:CE,k:.85},{w:'=',t:t2ce-.3},{f:['1','100'],t:t2ce,c:CE,cb:CE},{w:'m',t:t2ce,k:.8}]);
      ligneDe12P(c,T,528,580,112,[{n:'1,36',t:t2n,rangs:true},{w:'=',t:t2e},{w:'1',t:t2a,c:U},{w:'+',t:t2b-.3},{f:['3','10'],t:t2b,c:DI,cb:DI},{w:'+',t:t2g},{f:['6','100'],t:t2h,c:CE,cb:CE}]); }
    else if(T>=l1){ /* la mesure du cadre : 1 m, 3 dm, 6 cm */
      cadreDe12P(c,40,30,952,290,48,1); et(c,T,t1u,`1,36${NBSP}m`,516,175,110,BLEU,1);
      const R=rubanDe12P(c,T,40,430,700,80,1,3,6,t1m,t1d,t1c); texteDe12P(c,T,t1m,`1${NBSP}m`,390,540,84,U); texteDe12P(c,T,t1d,`3${NBSP}dm`,825,540,84,DI); texteDe12P(c,T,t1c,`6${NBSP}cm`,1010,640,84,CE);
      if(T>=t1c+.4) flecheDe12P(c,1000,590,(R.xc||971)+2,486,CE,(T-t1c-.4)/.4); }
    else { /* l'accroche : l'atelier de dorure */
      c.fillStyle='#fff4e6'; c.fillRect(-120,-20,1300,760); c.fillStyle='#e8c9a0'; c.fillRect(-120,600,1300,140); cadreDe12P(c,-75,130,200,150,26,1); cadreDe12P(c,-75,330,200,230,30,0);
      c.fillStyle='#8a5a2b'; c.fillRect(470,622,640,30); for(const x of [510,1040]) c.fillRect(x,650,32,90);
      const u=Math.max(0,Math.min(1,(T-finTitre)/7)); cadreDe12P(c,500,290,560,326,62,.1+.8*u);
      const px=440; persoDe12P(c,300,725,1.12,{t:T,haut:'#7048e8',tablier:'#f8f9fa',peau:'#e0a370',cheveux:'#5c3b1e',coiffe:'long',brasD:[[110,-330],[178,-318]],brasG:[[-92,-290],[-52,-242]]});
      c.save(); c.translate(505,367+Math.sin(T*3)*6); c.rotate(.35); c.fillStyle='#c92a2a'; c.fillRect(-14,-6,92,11); c.fillStyle='#adb5bd'; c.fillRect(74,-8,18,15); c.fillStyle='#5c3b1e'; c.beginPath(); c.moveTo(92,-9); c.quadraticCurveTo(122,-6,130,0); c.quadraticCurveTo(122,7,92,8); c.fill(); c.restore();
      if(T>=tFe) for(let k=0;k<6;k++){ c.fillStyle=`rgba(255,212,59,${.5+.5*Math.sin(T*5+k)})`; c.beginPath(); c.arc(600+k*78,262+Math.sin(T*2+k*2)*10,8,0,7); c.fill(); }
      et(c,T,finTitre,'Elsa',300,80,62,BLEU); et(c,T,tDo,'doreuse',560,80,62,VERT); if(T>=tFe) et(c,T,T<tMe0?tFe:T<tCe0?tMe0:tCe0,T<tMe0?"des feuilles d'or":T<tCe0?'elle mesure':'au centimètre près',790,195,54,ORANGE);
      if(T>=tMe0){ c.fillStyle='#ffe8a3'; c.strokeStyle='#5c3d0a'; c.lineWidth=4; c.fillRect(500,640,560,56); c.strokeRect(500,640,560,56); for(let k=0;k<=100;k++){ c.lineWidth=k%10?2:4; c.beginPath(); c.moveTo(500+k*5.6,640); c.lineTo(500+k*5.6,640+(k%10?14:30)); c.stroke(); } } }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:[ph(`Quelle écriture est juste${NBSP}?`,tQe,mq('écriture'),mq('est'),mq('juste'))],pause:pause1,
      choix:[[`2 + ${fracDe12P('4','10')} + ${fracDe12P('5','100')}`,MQ('A')-q1,mq('deux',2)-q1],[`2 + ${fracDe12P('45','10')}`,MQ('B')-q1,mq('deux',3)-q1],[`2 + ${fracDe12P('4','100')} + ${fracDe12P('5','10')}`,MQ('C')-q1,mq('deux',4)-q1]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[ph('quatre dixièmes,',mr('quatre'),tDe),ph('cinq centièmes',tCi,tCt)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:[ph('Quel nombre',tQk,mk('nombre')),ph(`décimal${NBSP}?`,mk('décimal'))],pause:pause2,
      choix:[[decDe12P('3,7'),MK('A')-q2,mk('trois',2)-q2],[decDe12P('7,03'),MK('B')-q2,mk('sept',3)-q2],[decDe12P('3,07'),MK('C')-q2,mk('trois',4)-q2]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[ph('le zéro garde la place',ms('le',2),tZe,ms('garde'),ms('la',2),tPl)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t2h+1,"Un décimal<br>en fractions");
  return { clips,FIN,titre:"Les cadres de la doreuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
