/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — PAYSAGE 14 : « Les tôles de la tôlière », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-fois-10-100-1000-paysage.json.
   Lina, tôlière : une tôle de 0,75 mm ; × 10 = 7,5 ; × 100 = 75 ; 75 ÷ 10 = 7,5. Les CHIFFRES glissent dans le tableau des rangs, la virgule ne bouge pas.
   Q1 : 1,2 × 10 ? A 11,2, B 1,20, C 12 → C. Q2 : 0,75 × 1 000 ? A 750, B 75, C 7 500 → A. Questions et réponses à x < 512.
   Ceinture blanche. Dessins propres à l'épisode (suffixe De14P).
   ============================================================ */

/* Un nombre décimal (virgule rouge), une comparaison, pour la carte (HTML) */
function decDe14P(s){ return s.replace(/ < /g,' &lt; ').replace(/ > /g,' &gt; ').replace(/,/g,'<span style="color:#e03131">,</span>'); }
/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe14P(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe14P(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe14P(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe14P(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot) ; lu = {indice: 0..1} éclaire un chiffre d'un nombre. Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe14P(c,T,x,y,taille,morceaux,{align='center',jour=.34,max=x<400?490:x===645?930:1150}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:ch===' '?.35:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); if(tot>max) return ligneDe14P(c,T,x,y,taille*max/tot,morceaux,{align,jour,max:max+1}); /* trop large : on réduit */ let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z,lueurs:m.lu||{}});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Un PIÈGE : la lettre à t, l'explication (lignes) à tTxt ; à tBar la lettre se barre (l'explication est vraie : elle reste) */
function piegeDe14P(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe14P(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Le métier : une personne debout. (x, yBas) = les pieds, s = l'échelle (≈ 520 px à s = 1) ; t = les mains qui bougent ; coiffe 'long' ou 'chignon' ; lunettes de protection ; apres(c, d) : ce qu'on ajoute par-dessus (gants, gilet, casque) */
function persoDe14P(c,x,yBas,s=1,{t=0,haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coiffe=null,lunettes=false,brasG=null,brasD=null,apres=null}={}){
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
/* Les CHIFFRES qui GLISSENT dans le tableau des rangs (tableauND) ; la virgule ne bouge pas. nb = le nombre de départ (« 0,75 ») ; k rangs vers la gauche (k < 0 : vers la droite),
   à partir de t0 ; une flèche par chiffre sous le tableau ; le 0 des unités, devenu inutile, s'efface ; zeros = rangs vides où un 0 garde la place (orange). Renvoie les X. */
function glisseDe14P(c,T,x,y,w,rangs,nb,k,t0,{longs=true,zeros=[],lueurs={},d=1.3}={}){ const X=tableauND(c,T,x,y,w,rangs.map(()=>''),{rangs,longs,lueurs});
  const xDe=i=>x-rangs.length*w/2+w*(i+.5), v=(T-t0)/d, u=lisse(v), iu=rangs.indexOf('u'), [e,dec='']=nb.split(',');
  const L=[...e].map((ch,j)=>[ch,iu-(e.length-1-j)]).concat([...dec].map((ch,j)=>[ch,iu+1+j])); let n=0;
  for(const [ch,i] of L){ const nul=ch==='0'&&i===iu&&k>0, but=i-k;
    if(nul){ c.globalAlpha=1-u; ecrire(c,ch,xDe(i),y+w*.04,w*.62,coulRangND('u')); c.globalAlpha=1; continue; }
    if(v>0){ const a=xDe(i), b=xDe(but), y0=y+w*.525+14, p=34+n*24, f=Math.min(1,v/.7); c.strokeStyle=c.fillStyle=J_De14P; c.lineWidth=7; c.lineCap='round'; c.beginPath(); for(let s=0;s<=f;s+=.04) c.lineTo(a+(b-a)*s,y0+4*p*s*(1-s)); c.stroke();
      if(f>=1){ const sg=Math.sign(a-b); c.beginPath(); c.moveTo(b-sg*2,y0-12); c.lineTo(b+sg*30,y0+2); c.lineTo(b+sg*6,y0+24); c.closePath(); c.fill(); } }
    ecrire(c,ch,xDe(i)+(xDe(but)-xDe(i))*u,y+w*.04,w*.62,coulRangND(rangs[u<.5?i:but])); n++; }
  if(u>=1) for(const r of zeros) ecrire(c,'0',X[r]||0,y+w*.04,w*.62*Math.min(1.15,zoom(T,t0+d,.4)),'#ffa94d');
  return X; }
const J_De14P='#ffd43b';
/* Une PILE de n tôles d'épaisseur e, vue de face et un peu de dessus : (x, yBas) = le bas, au milieu ; w = la largeur. Renvoie l'y du haut. */
function pileDe14P(c,x,yBas,w,n,e){ const h=n*e, yH=yBas-h, p=26; c.lineJoin='round'; c.fillStyle='#e9ecef'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yH); c.lineTo(x-w/2+p*1.5,yH-p); c.lineTo(x+w/2+p*1.5,yH-p); c.lineTo(x+w/2,yH); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(x+w/2,yH); c.lineTo(x+w/2+p*1.5,yH-p); c.lineTo(x+w/2+p*1.5,yBas-p); c.lineTo(x+w/2,yBas); c.closePath(); c.fill(); c.stroke();
  const g=c.createLinearGradient(x-w/2,0,x+w/2,0); g.addColorStop(0,'#adb5bd'); g.addColorStop(.45,'#dee2e6'); g.addColorStop(1,'#adb5bd'); c.fillStyle=g; c.fillRect(x-w/2,yH,w,h); c.strokeRect(x-w/2,yH,w,h);
  c.lineWidth=e>8?4:2; const m=Math.min(n,60); for(let i=1;i<m;i++){ const y=yH+h*i/m; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.moveTo(x+w/2,y); c.lineTo(x+w/2+p*1.5,y-p); c.stroke(); } return yH-p; }
/* LINA, tôlière : lunettes de protection et gants épais ; (x, yBas), s ; d = les mains qui bougent */
function linaDe14P(c,x,yBas,s,T){ const D=[[100,-330],[170,-306]], G=[[-92,-290],[-48,-246]]; persoDe14P(c,x,yBas,s,{t:T,haut:'#1971c2',bas:'#343a40',tablier:'#8a5a2b',peau:'#8d5524',cheveux:'#212529',coiffe:'chignon',lunettes:true,brasD:D,brasG:G,
  apres:(g,d)=>{ for(const [mx,my] of [[D[1][0]+d,D[1][1]],G[1]]){ g.fillStyle='#f59f00'; g.strokeStyle='#a35200'; g.lineWidth=4; g.beginPath(); g.arc(mx,my,25,0,7); g.fill(); g.stroke(); } }}); }
/* La PRESSE à plier : (x, yBas), la lame descend (u de 0 à 1) et la tôle se plie en V */
function presseDe14P(c,x,yBas,u){ c.lineJoin='round'; c.strokeStyle='#1e3a5f'; c.lineWidth=6; c.fillStyle='#4c7fb0'; for(const s of [-1,1]){ c.beginPath(); c.roundRect(x+s*235-32,yBas-410,64,410,10); c.fill(); c.stroke(); } c.fillStyle='#3b6a97'; c.beginPath(); c.roundRect(x-270,yBas-440,540,96,14); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x-205,yBas-120,410,120,8); c.fill(); c.stroke();
  const yL=yBas-318+u*92; c.fillStyle='#868e96'; c.beginPath(); c.rect(x-26,yBas-344,52,yL-yBas+344); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.beginPath(); c.moveTo(x-120,yL); c.lineTo(x+120,yL); c.lineTo(x+120,yL+36); c.lineTo(x,yL+86); c.lineTo(x-120,yL+36); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=18; c.lineCap='round'; const q=yBas-136, a=u*46; c.beginPath(); c.moveTo(x-192,q-a); c.lineTo(x,q); c.lineTo(x+192,q-a); c.stroke(); c.strokeStyle='#e9ecef'; c.lineWidth=9; c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.arc(x+236,yBas-390,13,0,7); c.fill(); c.fillStyle='#51cf66'; c.beginPath(); c.arc(x+236,yBas-350,13,0,7); c.fill(); }

FILMS['fois-10-100-1000']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.52, '01-fois10':12.04, '02-fois100':6.89, '03-divise':8.76, '04-question':19.12, '04b-reponse':14.53, '05-question':19.75, '05b-reponse':12.04, '06-appris':13.93, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-fois10':1.3,'02-fois100':1.3,'03-divise':1.3,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['fois-10-100-1000'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent=`#carte .choix{font-size:54px!important;min-height:104px;} #carte .q{font-size:48px!important;line-height:1.05;} #carte #pause{font-size:40px!important;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k);
  const m1=(w,k=1)=>mot('01-fois10',w,k);
  const m2=(w,k=1)=>mot('02-fois100',w,k);
  const m3=(w,k=1)=>mot('03-divise',w,k);
  const mq=(w,k=1)=>mot('04-question',w,k), MQ=(l,k=1)=>lettreT('04-question',l,k);
  const mr=(w,k=1)=>mot('04b-reponse',w,k), MR=(l,k=1)=>lettreT('04b-reponse',l,k);
  const mk=(w,k=1)=>mot('05-question',w,k), MK=(l,k=1)=>lettreT('05-question',l,k);
  const ms=(w,k=1)=>mot('05b-reponse',w,k), MS=(l,k=1)=>lettreT('05b-reponse',l,k);
  const ma=(w,k=1)=>mot('06-appris',w,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,-20,1300,760); };
  const finTitre=m0('Lina')-.08, tTo=m0('tôlière'), tDe=m0('découpe'), tPl=m0('plie'), tLe=m0('tôles'), tZe=m0('zéro');
  const t1p=m1('pile'), t1z=m1('zéro'), t1f=m1('fois'), t1x=m1('dix',2), t1s=m1('sept'), t1g=m1('glisse'), t1d=m1('dixièmes'), t1u=m1('unités');
  const t2c=m2('Cent'), t2f=m2('fois'), t2x=m2('cent',2), t2g=m2('glisse'), t2s=m2('Soixante-quinze');
  const t3g=m3('glisse'), t3s=m3('soixante-quinze'), t3d=m3('divisé'), t3x=m3('dix',2), t3v=m3('sept');
  const tUn=mq('un'), tPi=mq('pile');
  const tC1=MR('C'), tFo=mr('Fois'), tFx=mr('dix'), tGl=mr('glisse'), tDz=mr('douze'), tA1=MR('A'), tAj=mr('ajouté'), tLi=mr('lieu'), tB1=MR('B'), tJu=mr('juste'), tRi=mr('rien');
  const tMi=mk('mille'), tKz=mk('zéro'), tHa=mk('Quelle');
  const tA2=MS('A'), tSf=ms('Fois'), tSm=ms('mille'), tSg=ms('glisse'), tS7=ms('sept'), tB2=MS('B'), tB2c=ms('cent',2), tC2=MS('C'), tTr=ms('trop');
  const aX=ma('dix'), aC=ma('cent'), aM=ma('mille'), aG=ma('glisse'), aV=ma('gauche'), aD=ma('Divisé'), aDr=ma('droite'), aN=ma('colle'), aR=ma("d'un"), aR2=ma('deux'), aR3=ma('trois');
  const rep1=tFo-.12, rep2=tSf-.12, R4=['d','u','di','ce'];

  function dessiner(T){ const c=tab.c; tab.effacer(); if(T>=l1) ardoise(c);
    if(T>=ap){ /* ce que tu as appris */
      [['× 10',aX,`1${NBSP}rang`,aR],['× 100',aC,`2${NBSP}rangs`,aR2],[`× 1${NBSP}000`,aM,`3${NBSP}rangs`,aR3]].forEach(([s,t,v,tv],i)=>{ texteDe14P(c,T,t,s,-30,120+i*92,70,J,'left'); texteDe14P(c,T,tv,v,350,120+i*92,64,B,'left'); });
      if(T>=aV-.3){ c.strokeStyle=OK; c.lineWidth=6; c.beginPath(); c.moveTo(640,85); c.quadraticCurveTo(664,85,664,112); c.lineTo(664,190); c.lineTo(684,212); c.lineTo(664,234); c.lineTo(664,310); c.quadraticCurveTo(664,338,640,338); c.stroke(); } texteDe14P(c,T,aV-.3,'vers la gauche',705,212,56,OK,'left');
      texteDe14P(c,T,aD,'÷ 10',-30,440,70,J,'left'); texteDe14P(c,T,ma('rang'),`1${NBSP}rang`,350,440,64,B,'left'); texteDe14P(c,T,aDr-.3,'vers la droite',705,440,56,OR,'left');
      texteDe14P(c,T,aN,"pas de 0 collé au bout d'un nombre décimal",528,600,50,RG); }
    else if(T>=rep2){ /* × 1 000 : trois rangs */
      glisseDe14P(c,T,205,150,112,['c','d','u','di','ce'],'0,75',3,tSg,{longs:false,zeros:['u']});
      ligneDe14P(c,T,205,400,68,[{n:'0,75',t:rep2},{w:'×',t:tSf},{n:'1 000',t:tSm},{w:'=',t:tS7-.2},{n:'750',t:tS7,c:OK}],{jour:.22});
      piegeDe14P(c,T,'B',-40,535,["c'est × 100"],tB2,tB2c-.6,tB2c+.5,{taille:56}); piegeDe14P(c,T,'C',-40,640,['un rang de trop'],tC2,tTr-.7,tTr+.5,{taille:56}); }
    else if(T>=q2){ /* mille tôles */
      linaDe14P(c,10,470,.8,T); pileDe14P(c,330,470,190,T>=tMi-.3?1000:3,T>=tMi-.3?.34:3);
      et(c,T,tMi,`1${NBSP}000 tôles`,315,50,56,ORANGE); et(c,T,tKz,`une tôle : 0,75${NBSP}mm`,205,540,50,BLEU); et(c,T,tHa,`quelle hauteur${NBSP}?`,205,645,54,ROSE,1); }
    else if(T>=rep1){ /* 1,2 × 10 = 12 */
      glisseDe14P(c,T,205,192,190,['d','u','di'],'1,2',1,tGl); 
      ligneDe14P(c,T,205,440,92,[{n:'1,2',t:rep1},{w:'×',t:tFo},{n:'10',t:tFx},{w:'=',t:tDz-.2},{n:'12',t:tDz,c:OK}],{jour:.28});
      piegeDe14P(c,T,'A',-40,535,['+ 10'],tA1,tAj,tLi+.3,{taille:60}); piegeDe14P(c,T,'B',-40,640,['un 0 au bout','ne change rien'],tB1,tJu+.4,tRi+.4,{taille:46}); }
    else if(T>=q1){ /* une tôle plus épaisse */
      pileDe14P(c,185,118,420,1,30); et(c,T,tUn,`1,2${NBSP}mm`,205,205,70,BLEU,1);
      if(T>=tPi-.3){ pileDe14P(c,185,525,420,10,21); et(c,T,tPi,`une pile de 10${NBSP}?`,205,620,56,ROSE,1); } }
    else if(T>=l3){ /* diviser par dix : vers la droite */
      glisseDe14P(c,T,528,246,235,R4,'75',-1,t3g);
      ligneDe14P(c,T,528,590,150,[{n:'75',t:t3s},{w:'÷',t:t3d,c:J},{n:'10',t:t3x},{w:'=',t:t3v-.2},{n:'7,5',t:t3v,c:OK}]); }
    else if(T>=l2){ /* cent tôles : deux rangs */
      pileDe14P(c,-5,690,150,100,2.4); et(c,T,t2c,'100 tôles',15,385,44,ORANGE);
      glisseDe14P(c,T,620,228,220,R4,'0,75',2,t2g); ligneDe14P(c,T,645,590,108,[{n:'0,75',t:l2},{w:'×',t:t2f,c:J},{n:'100',t:t2x},{w:'=',t:t2s-.2},{n:'75',t:t2s,c:OK},{w:'mm',t:t2s+1,k:.7}]); }
    else if(T>=l1){ /* dix tôles : un rang */
      pileDe14P(c,-5,690,150,10,9); et(c,T,t1p,'10 tôles',15,525,48,ORANGE);
      glisseDe14P(c,T,620,228,220,R4,'0,75',1,t1g,{lueurs:{di:lu(T,t1d,t1u),u:lu(T,t1u,1e9)}});
      ligneDe14P(c,T,645,590,108,[{n:'0,75',t:t1z},{w:'×',t:t1f,c:J},{n:'10',t:t1x},{w:'=',t:t1s-.2},{n:'7,5',t:t1s,c:OK},{w:'mm',t:t1s+1,k:.7}]); }
    else { /* l'accroche : l'atelier de tôlerie */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,-20,1300,760); c.fillStyle='#adb5bd'; c.fillRect(-120,610,1300,130); c.strokeStyle='#868e96'; c.lineWidth=4; for(let x=-60;x<1180;x+=170){ c.beginPath(); c.moveTo(x,612); c.lineTo(x-40,740); c.stroke(); }
      pileDe14P(c,20,668,210,12,11); presseDe14P(c,815,690,(1-Math.cos(Math.max(0,T-finTitre)*1.6))/2); linaDe14P(c,320,722,1.12,T);
      et(c,T,finTitre,'Lina',250,78,62,BLEU); et(c,T,tTo,'tôlière',470,78,62,VERT); if(T>=tDe) et(c,T,T<tLe?tDe:T<tZe?tLe:tZe,T<tPl?'elle découpe':T<tLe?'elle découpe et plie':T<tZe?'des tôles':`une tôle : 0,75${NBSP}mm`,815,180,T<tZe?54:60,ORANGE,T>=tZe?1:0); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[ph("Quelle est l'épaisseur",mq('Quelle'),mq('est'),mq("l'épaisseur")),ph(`d'une pile de dix${NBSP}?`,mq("d'une"),tPi,mq('de'),mq('dix'))],pause:pause1,
      choix:[[decDe14P(`11,2${NBSP}mm`),MQ('A')-q1,mq('onze')-q1],[decDe14P(`1,20${NBSP}mm`),MQ('B')-q1,mq('un',2)-q1],[`12${NBSP}mm`,MQ('C')-q1,mq('douze')-q1]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[ph('douze millimètres',tDz,mr('millimètres'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:[ph(`Quelle hauteur${NBSP}?`,tHa,mk('hauteur'))],pause:pause2,
      choix:[[`750${NBSP}mm`,MK('A')-q2,mk('sept')-q2],[`75${NBSP}mm`,MK('B')-q2,mk('soixante-quinze',2)-q2],[`7${NBSP}500${NBSP}mm`,MK('C')-q2,mk('sept',2)-q2]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[ph('sept cent cinquante',tS7,ms('cent'),ms('cinquante')),ph('millimètres',ms('millimètres'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];
  miniPaysageE(outils,t1u+1,"Multiplier<br>un décimal<br>par 10, 100");
  return { clips,FIN,titre:"Les tôles de la tôlière",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
