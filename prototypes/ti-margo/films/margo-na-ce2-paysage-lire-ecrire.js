/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 01 : « Les plaques de la graveuse »
   (micro ce2_entier_lire_ecrire), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-lire-ecrire-paysage.json.
   Inès, graveuse (lunettes de protection, tablier), grave des numéros sur des plaques en métal. 4 places : milliers, centaines, dizaines, unités (4 527) ;
   une place vide prend un zéro (4 007) ; pour lire, je sépare les milliers du reste (3 250).
   Q1 : « six mille quarante » : A 6 400, B 640, C 6 040 → C. Q2 : la vieille plaque 2 090 : A deux mille quatre-vingt-dix, B deux mille neuf cents,
   C deux cent quatre-vingt-dix → A. Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na01P).
   ============================================================ */

/* Des chiffres qui se gravent l'un après l'autre : items = [[car, t], …] (' ' = l'espace des milliers, sans instant) ; centre (x, y) ;
   renvoie les abscisses des caractères */
function graverNa01P(c,T,x,y,taille,items,{coul='#343a40',lueur=0}={}){ const pas=taille*.6, esp=taille*.3;
  const L=items.reduce((s,[ch])=>s+(ch===' '?esp:pas),0); let xx=x-L/2; const xs=[];
  for(const [ch,t] of items){ const w=ch===' '?esp:pas, cx=xx+w/2; xs.push(cx); xx+=w; if(ch===' '||T<t) continue;
    const u=Math.min(1,(T-t)/.3); c.save(); c.beginPath(); c.rect(cx-pas*.6,y-taille*.7,pas*1.2*u,taille*1.4); c.clip();
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.fillRect(cx-pas*.5,y-taille*.6,pas,taille*1.2); }
    ecrire(c,ch,cx,y+taille*.04,taille,coul); c.restore(); }
  return xs; }
/* Une plaque en métal vissée : centre (x, y), w × h ; raye = la vieille plaque rayée ; lueur (0 → 1) */
function plaqueNa01P(c,x,y,w,h,{z=1,lueur=0,raye=false}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-16,-h/2-16,w+32,h+32,24); c.fill(); }
  const g=c.createLinearGradient(0,-h/2,0,h/2); g.addColorStop(0,raye?'#d9c9a3':'#f1f3f5'); g.addColorStop(1,raye?'#b8a378':'#ced4da');
  c.fillStyle=g; c.strokeStyle=raye?'#7a6a45':'#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,14); c.fill(); c.stroke();
  c.fillStyle=raye?'#7a6a45':'#868e96'; for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(sx*(w/2-18),sy*(h/2-16),6,0,7); c.fill(); }
  if(raye){ c.strokeStyle='rgba(90,70,30,.45)'; c.lineWidth=3; for(const [a,b,d,e] of [[-.42,-.3,-.1,.25],[.05,-.38,.4,-.05],[.15,.2,.45,.38],[-.45,.15,-.25,.4]]){ c.beginPath(); c.moveTo(a*w,b*h); c.lineTo(d*w,e*h); c.stroke(); } }
  c.restore(); }
/* INÈS, la graveuse : tablier gris, chemise verte, chignon, lunettes de protection ; (x, yBas) = les pieds ; ≈ 440 px à s = 1 */
function inesNa01P(c,x,yBas,s=1,{T=0,grave=0,salut=0,dir=1}={}){ c.save(); c.translate(x,yBas); c.scale(s*dir,s); const PEAU='#c68642';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-200,36,186,10); c.roundRect(4,-200,36,186,10); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-50,-22,48,22,8); c.roundRect(2,-22,48,22,8); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-58,-380,116,200,28); c.fill();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(-46,-300,92,190,[8,8,14,14]); c.fill(); c.fillRect(-30,-340,60,46);
  c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-340); c.lineTo(-22,-380); c.moveTo(30,-340); c.lineTo(22,-380); c.stroke();
  const d=grave*5*Math.sin(T*10), a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#2f9e44'; c.lineWidth=24; c.lineCap='round';
  c.beginPath(); c.moveTo(-54,-362); c.lineTo(-74,-280); c.stroke();
  const mx=salut>0?54+20*Math.cos(1.2-1.9*a):92, my=salut>0?-362+90*Math.sin(1.2-1.9*a):-280+d;
  c.beginPath(); c.moveTo(54,-362); c.lineTo(mx,my); c.stroke(); c.lineCap='butt';
  c.fillStyle=PEAU; c.beginPath(); c.arc(-76,-270,13,0,7); c.arc(mx,my,13,0,7); c.fill();
  c.fillRect(-14,-410,28,34); c.beginPath(); c.arc(0,-446,44,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-458,45,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.arc(0,-500,22,0,7); c.fill();
  /* les lunettes de protection */
  c.fillStyle='rgba(165,216,255,.55)'; c.strokeStyle='#1971c2'; c.lineWidth=5; c.beginPath(); c.roundRect(-40,-466,80,30,12); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-16,-451,5,0,7); c.arc(16,-451,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-424,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La machine à graver : un bâti, un bras, une pointe au-dessus d'une plaque ; des étincelles quand actif */
function machineNa01P(c,x,yBas,T,actif=0){ c.save(); c.translate(x,yBas);
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-150,-210,300,210,14); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-140,-250,280,48,10); c.fill();
  c.fillStyle='#343a40'; c.fillRect(90,-420,40,180); c.fillRect(-30,-430,160,40);
  c.fillStyle='#adb5bd'; c.fillRect(-26,-392,30,60); c.beginPath(); c.moveTo(-26,-332); c.lineTo(4,-332); c.lineTo(-11,-300); c.closePath(); c.fill();
  plaqueNa01P(c,-11,-270,170,40);
  if(actif>0) for(let k=0;k<6;k++){ const a=k*1.05+T*9, r=14+10*((T*5+k)%1); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-11+Math.cos(a)*r,-298+Math.sin(a)*r*.5-6,3.5,0,7); c.fill(); }
  c.fillStyle='#e9ecef'; c.beginPath(); c.arc(100,-120,18,0,7); c.fill(); c.fillStyle='#40c057'; c.beginPath(); c.arc(40,-120,12,0,7); c.fill();
  c.restore(); }
/* Une cliente : manteau rouge, sac ; (x, yBas) = les pieds ; ≈ 400 px à s = 1 ; renvoie le haut de la tête */
function clienteNa01P(c,x,yBas,s=1,{z=1}={}){ if(z<=0) return {tx:x,ty:yBas-420*s}; const k=Math.min(1.08,z); c.save(); c.translate(x,yBas); c.scale(s*k,s*k); const PEAU='#f1c27d';
  c.fillStyle='#343a40'; c.fillRect(-30,-150,24,150); c.fillRect(6,-150,24,150);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-50,-340); c.lineTo(50,-340); c.lineTo(66,-120); c.lineTo(-66,-120); c.closePath(); c.fill();
  c.fillStyle='#c92a2a'; for(const yy of [-300,-250,-200]){ c.beginPath(); c.arc(0,yy,5,0,7); c.fill(); }
  c.fillStyle='#845ef7'; c.beginPath(); c.roundRect(48,-220,50,46,8); c.fill(); c.strokeStyle='#845ef7'; c.lineWidth=5; c.beginPath(); c.arc(73,-220,18,Math.PI,0); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-12,-368,24,30); c.beginPath(); c.arc(0,-398,38,0,7); c.fill();
  c.fillStyle='#e8a33d'; c.beginPath(); c.arc(0,-408,40,Math.PI*.95,Math.PI*2.05); c.fill(); c.fillRect(-40,-408,14,60); c.fillRect(26,-408,14,60);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-400,4.5,0,7); c.arc(13,-400,4.5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-384,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); return {tx:x,ty:yBas-440*s}; }
/* L'atelier : mur clair, étagère de plaques vierges, établi, sol */
function atelierNa01P(c,etag=true){ c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,40);
  c.fillStyle='#ced4da'; c.fillRect(-120,600,1300,120); c.fillStyle='#adb5bd'; c.fillRect(-120,600,1300,8);
  if(!etag) return;
  c.fillStyle='#a0703c'; c.fillRect(40,250,420,16);
  for(const [px,py] of [[100,190],[250,190],[400,190]]) plaqueNa01P(c,px,py,120,90);
  c.fillStyle='#a0703c'; c.fillRect(40,400,420,16); for(const [px,py] of [[100,340],[250,340],[400,340]]) plaqueNa01P(c,px,py,120,90); }

FILMS['lire-ecrire']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.1,'01-places':12.3,'02-zero':10.185,'03-lire':8.33,'04-question':20.495,'04b-reponse':11.48,
    '05-question':18.565,'05b-reponse':8.665,'06-appris':12.3,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-places':1.2,'02-zero':1.2,'03-lire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pl,ze,li,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tInes0=m0('Inès'), tGraveuse0=m0('graveuse'), tPlaques0=m0('plaques'), tCliente0=m0('cliente'), tDicte0=m0('dicte');
  const m1=(w,n=1)=>mot('01-places',w,n), tDix1=m1('dix'), tPlaces1=m1('places'), tMil1=m1('milliers'), tCen1=m1('centaines'), tDiz1=m1('dizaines'), tUni1=m1('unités'),
    tQ1=m1('Quatre',2), tQ1b=m1('quatre',3), tC1b=m1('cinq',2), tD1=m1('deux'), tS1=m1('sept');
  const m2=(w,n=1)=>mot('02-zero',w,n), tQ2=m2('Quatre'), tCen2=m2('centaine'), tDiz2=m2('dizaine'), tVide2=m2('vide'), tZero2=m2('zéro'),
    tQ2b=m2('Quatre',2), tZ2b=m2('zéro',2), tZ2c=m2('zéro',3), tS2b=m2('sept',2);
  const m3=(w,n=1)=>mot('03-lire',w,n), tLire3=m3('lire'), tSepare3=m3('sépare'), tMil3=m3('milliers'), tReste3=m3('reste'), tTrois3=m3('Trois'), tDeux3=m3('deux'),
    tTrois3b=m3('trois',2), tDeux3b=m3('deux',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tSixQ=mq1('six'), tPlaqueQ=mq1('plaque');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tSixR=mr1('Six'), tZeroR=mr1('zéro'), tQuatreR=mr1('quatre'), tZeroR2=mr1('zéro',2),
    tSixR2=mr1('six',2), tZeroR3=mr1('zéro',3), tQuatreR2=mr1('quatre',2), tZeroR4=mr1('zéro',4), tSixR3=mr1('Six',3);
  const mq2=(w,n=1)=>mot('05-question',w,n), tPlaqueQ2=mq2('plaque'), tDeuxQ2=mq2('deux'), tZeroQ2=mq2('zéro'), tNeufQ2=mq2('neuf'), tZeroQ2b=mq2('zéro',2), tCommentQ2=mq2('Comment');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tDeuxR=mr2('Deux'), tZeroR5=mr2('zéro'), t90R=mr2('quatre-vingt-dix'), tDeuxR2=mr2('Deux',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tQuatreA=mA('quatre'), tMilA=mA('milliers'), tCenA=mA('centaines'), tDizA=mA('dizaines'), tUniA=mA('unités'),
    tVideA=mA('vide'), tZeroA=mA('zéro'), tLireA=mA('lire'), tMilA2=mA('milliers',2), tResteA=mA('reste');
  const finTitre=tInes0-.08;
  const ORANGE='#e67700', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c';
  const lu=(T,a,b)=>T>=a&&T<b?.9:0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris (sur l'ardoise) */
      const L=(t,txt,x,y,coul=CRAIE.blanc,al='left',tt=52)=>{ if(T>=t) ecrire(c,txt,x,y,tt*zoom(T,t,.4),coul,al); };
      L(tQuatreA,`4 places${NBSP}:`,90,160,CRAIE.jaune);
      L(tMilA,'milliers,',150,245,CRAIE.r3); L(tCenA,'centaines,',470,245,CRAIE.r2);
      L(tDizA,'dizaines,',150,325,CRAIE.r1); L(tUniA,'unités',470,325,CRAIE.r0);
      L(tVideA,`une place vide${NBSP}:`,90,435); L(tZeroA,'un 0',560,435,CRAIE.jaune);
      L(tLireA,'je lis les milliers,',90,545); L(tResteA,'puis le reste',190,625,CRAIE.jaune);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : la vieille plaque 2 090 ; réponse : deux mille | quatre-vingt-dix */
      atelierNa01P(c,false); const rep=T>=r2;
      const py=rep?190:300, tl=rep?110:130;
      plaqueNa01P(c,215,py,rep?440:470,rep?150:190,{z:zoom(T,tPlaqueQ2-.2,.4),raye:true,lueur:rep&&T>=tDeuxR2?.8:0});
      const xs=graverNa01P(c,T,215,py,tl,[['2',tDeuxQ2],[' '],['0',tZeroQ2],['9',tNeufQ2],['0',tZeroQ2b]],{coul:'#3b2f14'});
      if(!rep&&T>=tCommentQ2) ecrire(c,'?',215,520,150*zoom(T,tCommentQ2,.5),ORANGE);
      if(rep){
        if(T>=tDeuxR){ c.strokeStyle='#c92a2a'; c.lineWidth=7; c.setLineDash([16,10]); c.beginPath(); c.moveTo(xs[1],py-90); c.lineTo(xs[1],py+90); c.stroke(); c.setLineDash([]); }
        if(T>=tDeuxR) etiquetteME(c,'deux mille',90,345,46,{z:zoom(T,tDeuxR,.45),coul:'#5f3dc4',lueur:T<tZeroR5?1:0});
        if(T>=tZeroR5){ c.fillStyle='rgba(255,212,59,.35)'; c.beginPath(); c.roundRect(xs[2]-tl*.4,py-tl*.62,xs[4]-xs[2]+tl*.8,tl*1.24,16); c.fill(); }
        if(T>=t90R) etiquetteME(c,'quatre-vingt-dix',300,440,46,{z:zoom(T,t90R,.45),coul:ORANGE,lueur:T<tDeuxR2?1:0});
        if(T>=tDeuxR2){ bandeauE(c,215,590,520,150,1); ecrire(c,'deux mille',215,555,52*zoom(T,tDeuxR2,.4),CRAIE.ok); ecrire(c,'quatre-vingt-dix',215,625,52*zoom(T,tDeuxR2,.4),CRAIE.ok); } }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : la cliente dicte « six mille quarante » ; trois plaques ; réponse : M C D U, 6 0 4 0 */
      atelierNa01P(c,false); const rep=T>=r1;
      if(!rep){
        const {tx,ty}=clienteNa01P(c,445,705,.78);
        if(T>=tSixQ) bulleE(c,250,78,420,96,370,ty+30,'six mille quarante',46,zoom(T,tSixQ,.4));
        const P=[['A','6 400'],['B','640'],['C','6 040']], tL=[mq1('A'),mq1('B'),mq1('C')];
        P.forEach(([l,n],i)=>{ const y=240+i*150; if(T<tPlaqueQ-.2) return;
          plaqueNa01P(c,140,y,300,112,{z:zoom(T,tPlaqueQ-.2+i*.15,.4)});
          if(T>=tL[i]){ rondNombreE(c,l,-45,y,34,{z:zoom(T,tL[i],.45)}); ecrire(c,n.replace(' ',NBSP),140,y+4,72*zoom(T,tL[i],.4),'#343a40'); }
          else if(T>=tPlaqueQ) ecrire(c,'?',140,y+4,72,ORANGE); });
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(-60,40,560,640,28); c.fill();
      mcduNA(c,T,220,215,118,['6','0','4','0'],{tCh:[tSixR,tZeroR,tQuatreR,tZeroR2],
        lueurs:{m:lu(T,tSixR,tZeroR),c:T>=tZeroR&&T<tSixR2?.9:0,d:lu(T,tQuatreR,tZeroR2),u:T>=tZeroR2&&T<tSixR2?.9:0}});
      plaqueNa01P(c,220,455,420,130,{lueur:T>=tSixR3?.8:0});
      graverNa01P(c,T,220,459,100,[['6',tSixR2],[' '],['0',tZeroR3],['4',tQuatreR2],['0',tZeroR4]]);
      if(T>=tSixR3) ecrire(c,'six mille quarante',220,600,48*zoom(T,tSixR3,.4),CRAIE.ok);
      tab.maj(); return; }

    if(T>=li){ /* 03 : je sépare les milliers du reste : 3 | 250 */
      const X3=300, X250=600, Y=250;
      if(T>=tTrois3&&T<tDeux3+.1){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X3-80,Y-120,160,240,20); c.fill(); }
      if(T>=tDeux3&&T<tTrois3b){ c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.roundRect(X250-200,Y-120,400,240,20); c.fill(); }
      ecrire(c,'3',X3,Y,210*zoom(T,li,.4),CRAIE.r3); ecrire(c,'250',X250,Y,210*zoom(T,li,.4),CRAIE.blanc);
      if(T>=tSepare3){ const u=entreE(T,tSepare3,tSepare3+.4); c.strokeStyle=CRAIE.jaune; c.lineWidth=8; c.setLineDash([18,12]);
        c.beginPath(); c.moveTo(420,Y-130); c.lineTo(420,Y-130+260*u); c.stroke(); c.setLineDash([]); }
      if(T>=tMil3) ecrire(c,'milliers',X3,410,52*zoom(T,tMil3,.4),CRAIE.r3);
      if(T>=tReste3) ecrire(c,'le reste',X250,410,52*zoom(T,tReste3,.4),CRAIE.blanc);
      if(T>=tTrois3b) ecrire(c,'trois mille',X3,530,62*zoom(T,tTrois3b,.4),CRAIE.jaune);
      if(T>=tDeux3b) ecrire(c,'deux cent cinquante',X250+60,620,62*zoom(T,tDeux3b,.4),CRAIE.jaune);
      tab.maj(); return; }

    if(T>=ze){ /* 02 : quatre mille sept : ni centaine, ni dizaine ; une place vide prend un zéro ; 4 007 */
      const {tx,ty}=clienteNa01P(c,975,705,.85);
      bulleE(c,770,85,460,100,tx-20,ty+40,'quatre mille sept',46,zoom(T,tQ2,.4));
      const vide=r=>T>=(r==='c'?tCen2:tDiz2)&&T<tQ2b?(T>=tZero2?.5+.4*Math.sin(T*6):.9):0;
      mcduNA(c,T,420,390,210,['4','0','0','7'],{longs:true,tCh:[tQ2b,tZ2b,tZ2c,tS2b],z:zoom(T,ze+.5,.4),
        lueurs:{m:lu(T,tQ2b,tZ2b),c:Math.max(vide('c'),lu(T,tZ2b,tS2b+1)),d:Math.max(vide('d'),lu(T,tZ2c,tS2b+1)),u:lu(T,tS2b,tS2b+.8)}});
      if(T>=tVide2&&T<tQ2b) ecrire(c,`une place vide${NBSP}→`,200,95,48*zoom(T,tVide2,.4),CRAIE.blanc);
      if(T>=tZero2&&T<tQ2b) ecrire(c,'0',440,95,70*zoom(T,tZero2,.4),CRAIE.jaune);
      graverNa01P(c,T,420,640,110,[['4',tQ2b],[' '],['0',tZ2b],['0',tZ2c],['7',tS2b]],{coul:CRAIE.blanc});
      tab.maj(); return; }

    if(T>=pl){ /* 01 : jusqu'à 10 000 : 4 places ; 4 527 */
      if(T>=tDix1) ecrire(c,`jusqu'à 10${NBSP}000`,270,80,58*zoom(T,tDix1,.4),CRAIE.blanc);
      if(T>=tPlaces1) ecrire(c,'4 places',740,80,62*zoom(T,tPlaces1,.4),CRAIE.jaune);
      mcduNA(c,T,510,390,245,['4','5','2','7'],{longs:true,tCh:[tQ1b,tC1b,tD1,tS1],z:zoom(T,tPlaces1-.1,.4),
        lueurs:{m:lu(T,tMil1,tCen1)||lu(T,tQ1b,tC1b),c:lu(T,tCen1,tDiz1)||lu(T,tC1b,tD1),d:lu(T,tDiz1,tUni1)||lu(T,tD1,tS1),u:lu(T,tUni1,tQ1)||lu(T,tS1,tS1+.8)}});
      if(T>=tQ1) ecrire(c,'4'+NBSP+'527',510,640,110*zoom(T,tQ1,.4),CRAIE.jaune);
      tab.maj(); return; }

    /* l'accroche : l'atelier ; Inès grave une plaque ; la cliente arrive */
    atelierNa01P(c);
    machineNa01P(c,700,640,T,T<tCliente0?1:0);
    inesNa01P(c,860,690,1,{T,grave:T<tCliente0?1:0,dir:-1});
    if(T>=tInes0) etiquetteME(c,'Inès',230,500,56,{z:zoom(T,tInes0,.45),coul:BLEU});
    if(T>=tGraveuse0) etiquetteME(c,'graveuse',230,590,50,{z:zoom(T,tGraveuse0,.45),coul:VERT});
    if(T>=tPlaques0) etiquetteME(c,'plaques en métal',250,80,48,{z:zoom(T,tPlaques0,.45),coul:ROSE});
    if(T>=tCliente0){ const {tx,ty}=clienteNa01P(c,1030,705,.85,{z:zoom(T,tCliente0-.2,.4)});
      if(T>=tDicte0) bulleE(c,860,90,240,96,tx-30,ty+40,'…',60,zoom(T,tDicte0,.4)); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Quelle'); const phrase1=[qa('Quelle plaque'),qa('Inès doit-elle'),qa(`graver${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Comment'); const phrase2=[qb(`Comment le lire${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const ra=dit('04b-reponse'); ra(`Réponse C${NBSP}!`); const rb=dit('05b-reponse'); rb(`Réponse A${NBSP}!`);
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const rep1=[ra('Six milliers,'),ra('zéro centaine,'),ra('quatre dizaines,'),ra(`zéro unité${NBSP}:`)]; ra.saute(4); rep1.push(ra('Six mille quarante.'));
  const NBH='‑'; const rep2=[rb('Deux mille,'),rb('puis zéro, neuf,'),rb(`zéro${NBSP}:`),rb(`quatre${NBH}vingt${NBH}dix.`)];
  const ch2=(a,b)=>`<span style="font-size:40px;line-height:1.05;display:inline-block">${a}<br>${b.replace(/-/g,'‑')}</span>`;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['6'+NBSP+'400',tqa('A'),tqa('zéro',2)],['640',tqa('B'),tqa('zéro',3)],['6'+NBSP+'040',tqa('C'),tqa('zéro',5)]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[ch2('deux mille','quatre-vingt-dix'),tqb('A'),tqb('quatre-vingt-dix')],[ch2('deux mille','neuf cents'),tqb('B'),tqb('cents')],[ch2('deux cent','quatre-vingt-dix'),tqb('C'),tqb('quatre-vingt-dix',2)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-places')-.2,'Lire et<br>écrire les<br>grands<br>nombres');
  return { clips,FIN,titre:'Les plaques de la graveuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pl,ze,li,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=tQ1&&T<ze)||(T>=tS2b&&T<li)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
