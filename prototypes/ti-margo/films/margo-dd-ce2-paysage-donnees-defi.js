/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — PAYSAGE 60 : « Les filets de la ramendeuse » (micro ce2_donnees_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-donnees-defi-paysage.json.
   Jade, ramendeuse : trous réparés, lignes matin / après-midi, colonnes lundi, mardi, mercredi ; matin 7, 5, 9 ; après-midi 4, 8, 3.
   Lundi : 7 + 4 = 11. Défi : la plus grande case n'est pas forcément le plus grand jour.
   Q1 : quel jour le plus de trous ? A lundi, B mercredi, C mardi → C (11 ; 5 + 8 = 13 ; 9 + 3 = 12 ; le 9 = la plus grande case, mais 12).
   Q2 : combien de plus le matin ? A 6, B 36, C 21 → A (7 + 5 + 9 = 21 ; 4 + 8 + 3 = 15 ; 21 − 15 = 6 ; 21 = le matin seul).
   Questions et réponses à x < 512. Ceinture blanche. Suffixe Dd60P.
   ============================================================ */

/* Un tableau à double entrée (blanc, opaque) : lueurL (orange) / lueurC (bleu) / lueurK (jaune, la case) ; tot = la dernière ligne est un total (fond jaune pâle) */
function tableauDd60PE(c,o){ const {x,y,lc,lh,cell=()=>{},lueurL={},lueurC={},lueurK={},z=1,tot=false}=o;
  const X=k=>x+lc.slice(0,k).reduce((s,v)=>s+v,0), Y=r=>y+lh.slice(0,r).reduce((s,v)=>s+v,0);
  const cx=k=>X(k)+lc[k]/2, cy=r=>Y(r)+lh[r]/2, W=X(lc.length)-x, H=Y(lh.length)-y, R={cx,cy,X,Y,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x+W/2,y+H/2); c.scale(k,k); c.translate(-x-W/2,-y-H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.roundRect(x+9,y+9,W,H,14); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x,y,W,H,14); c.fill();
  c.fillStyle='#d0ebff'; c.fillRect(x,y,W,lh[0]); c.fillRect(x,y,lc[0],H); if(tot){ c.fillStyle='#fff3bf'; c.fillRect(x,Y(lh.length-1),W,lh[lh.length-1]); }
  for(const r in lueurL){ const l=lueurL[r]; if(l>0){ c.fillStyle=`rgba(255,146,43,${.4*Math.min(1,l)})`; c.fillRect(x,Y(+r),W,lh[r]); } }
  for(const k in lueurC){ const l=lueurC[k]; if(l>0){ c.fillStyle=`rgba(77,171,247,${.4*Math.min(1,l)})`; c.fillRect(X(+k),y,lc[k],H); } }
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.fillStyle=`rgba(255,212,59,${.95*Math.min(1,l)})`; c.fillRect(X(k),Y(r),lc[k],lh[r]); } }
  c.strokeStyle='#343a40'; c.lineWidth=4; for(let k=1;k<lc.length;k++){ c.beginPath(); c.moveTo(X(k),y); c.lineTo(X(k),y+H); c.stroke(); }
  for(let r=1;r<lh.length;r++){ c.lineWidth=tot&&r===lh.length-1?8:4; c.beginPath(); c.moveTo(x,Y(r)); c.lineTo(x+W,Y(r)); c.stroke(); }
  c.lineWidth=6; c.beginPath(); c.roundRect(x,y,W,H,14); c.stroke();
  for(let r=0;r<lh.length;r++) for(let k=0;k<lc.length;k++) cell(c,r,k,cx(k),cy(r),lc[k],lh[r]);
  for(const key in lueurK){ const l=lueurK[key]; if(l>0){ const [r,k]=key.split(',').map(Number); c.strokeStyle='#e8590c'; c.lineWidth=8; c.strokeRect(X(k)+5,Y(r)+5,lc[k]-10,lh[r]-10); } }
  c.restore(); return R; }
function encreDd60P(c,txt,x,y,t=46,coul='#212529',maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(txt).width; if(w>maxW){ t*=maxW/w; c.font=`800 ${t}px "Segoe UI"`; }
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
function ecrireDd60P(c,s,x,y,t,coul,maxW=2000){ c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(s).width; if(w>maxW) t*=maxW/w; ecrire(c,s,x,y,t,coul); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd60PE(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un morceau de filet bleu (x, y, w, h ; m = la maille) avec un trou (tx, ty, r) en partie ramendé (k = 0 → 1) */
function filetDd60PE(c,x,y,w,h,m=34,trou=null,k=0){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
  c.fillStyle='rgba(28,126,214,.12)'; c.fillRect(x,y,w,h); c.strokeStyle='#1c7ed6'; c.lineWidth=4;
  const dans=(px,py)=>trou&&Math.hypot(px-trou[0],py-trou[1])<trou[2]*(1-k);
  for(let i=-1;i*m<w+h;i++) for(let j=0;j*m<h+m;j++){ const px=x+i*m+(j%2)*m/2, py=y+j*m*.6;
    if(dans(px,py)) continue; c.beginPath(); c.moveTo(px,py); c.lineTo(px+m/2,py+m*.6); c.lineTo(px+m,py); c.stroke(); }
  if(trou&&k<1){ c.strokeStyle='rgba(201,42,42,.85)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.arc(trou[0],trou[1],trou[2]*(1-k)+6,0,7); c.stroke(); c.setLineDash([]); }
  c.restore(); }
/* L'aiguille à ramender, en bois (pointe en x, y ; s ≈ 1 → 200 px ; a = l'angle) avec son fil bleu */
function aiguilleDd60PE(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-30,-22,-60,-22); c.lineTo(-200,-22); c.lineTo(-200,22); c.lineTo(-60,22); c.quadraticCurveTo(-30,22,0,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(-110,-8,60,16,8); c.fill(); c.beginPath(); c.moveTo(-200,-22); c.lineTo(-180,0); c.lineTo(-200,22); c.closePath(); c.fill();
  c.fillStyle='#4dabf7'; for(let i=0;i<5;i++){ c.beginPath(); c.roundRect(-176+i*14,-18,10,36,4); c.fill(); } c.restore(); }
/* Le quai : la mer au fond, les pavés, des filets bleus étalés, une bouée */
function quaiDd60PE(c,T){ const g=c.createLinearGradient(0,0,0,260); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-100,0,1220,200);
  c.fillStyle='#1971c2'; c.fillRect(-100,200,1220,120); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3; for(let i=0;i<10;i++){ const x=-80+i*130+14*Math.sin(T*1.4+i); c.beginPath(); c.arc(x,250+(i%2)*30,18,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  c.fillStyle='#adb5bd'; c.fillRect(-100,320,1220,400); c.strokeStyle='#868e96'; c.lineWidth=3; for(let r=0;r<8;r++) for(let i=0;i<14;i++){ c.strokeRect(-100+i*90+(r%2)*45,320+r*50,90,50); }
  c.fillStyle='#495057'; c.fillRect(-100,312,1220,14);
  filetDd60PE(c,-60,420,640,260,40,[300,540,60],0);
  c.strokeStyle='#e03131'; c.lineWidth=22; c.beginPath(); c.arc(640,380,46,0,7); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=22; c.setLineDash([36,36]); c.beginPath(); c.arc(640,380,46,0,7); c.stroke(); c.setLineDash([]); }
/* JADE, la ramendeuse : ciré jaune, chapeau de pluie, bottes, l'aiguille de bois à la main */
function jadeDd60PE(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#8d5524';
  c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(-46,-120,40,120,8); c.roundRect(6,-120,40,120,8); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-40,-240,34,124,8); c.roundRect(6,-240,34,124,8); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(-58,-430); c.lineTo(58,-430); c.lineTo(72,-200); c.lineTo(-72,-200); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.moveTo(0,-430); c.lineTo(0,-200); c.stroke(); c.fillStyle='#e67700'; for(let i=0;i<4;i++){ c.beginPath(); c.arc(8,-400+i*50,5,0,7); c.fill(); }
  c.strokeStyle='#fcc419'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(-46,-405); c.lineTo(-84,-300); c.moveTo(46,-405); c.lineTo(80,-310); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(-86,-296,16,0,7); c.arc(84,-304,16,0,7); c.fill();
  aiguilleDd60PE(c,150,-360,.62,-.5);
  c.fillStyle=PEAU; c.fillRect(-12,-462,24,36); c.beginPath(); c.arc(0,-494,42,0,7); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.ellipse(0,-520,72,16,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-522,40,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-490,5,0,7); c.arc(14,-490,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-476,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }

FILMS['donnees-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.525,'01-tableau':5.38,'02-jour':7.985,'03-defi':7.58,'04-question':12.96,'04b-reponse':17.505,
    '05-question':14.845,'05b-reponse':15.895,'06-appris':7.9,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tableau':1.2,'02-jour':1.2,'03-defi':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ta,jo,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:92px;} #carte .q{font-size:40px!important;line-height:1.12;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJade0=m0('Jade'), tRamend0=m0('ramendeuse'), tFilets0=m0('filets'), tTrous0=m0('trous'), tMatin0=m0('matin');
  const m1=(w,k=1)=>mot('01-tableau',w,k), tTableau1=m1('tableau'), tMatin1=m1('matin'), tAprem1=m1("l'après-midi"), tJours1=m1('jours');
  const m2=(w,k=1)=>mot('02-jour',w,k), tJournee2=m2('journée'), tAdd2=m2("j'additionne"), tMatin2=m2('matin'), tAprem2=m2("l'après-midi"), tLundi2=m2('Lundi'), tSept2=m2('sept'), tPlus2=m2('plus'), tQuatre2=m2('quatre'), tOnze2=m2('onze');
  const m3=(w,k=1)=>mot('03-defi',w,k), tAttention3=m3('Attention'), tCase3=m3('case'), tAdd3=m3('additionner');
  const mq1=(w,k=1)=>mot('04-question',w,k), tPlusQ1=mq1('plus');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), tLundiR=mr1('Lundi'), tOnzeR=mr1('onze'), tMardiR=mr1('Mardi'), tCinqR=mr1('cinq'), tPlusR=mr1('plus'), tHuitR=mr1('huit'), tTreizeR=mr1('treize'),
    tMercrediR=mr1('Mercredi'), tNeufR=mr1('neuf'), tPlusR2=mr1('plus',2), tTroisR=mr1('trois'), tDouzeR=mr1('douze'), tMardiR2=mr1('Mardi',2), tGagneR=mr1('gagne'), tMercrediR2=mr1('Mercredi',2), tCaseR=mr1('case'), tMaisR=mr1('mais'), tTotalR=mr1('total');
  const mq2=(w,k=1)=>mot('05-question',w,k), tPlusQ2=mq2('plus'), tMatinQ2=mq2('matin'), tApremQ2=mq2("l'après-midi");
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tMatinR=mr2('matin'), tSeptR=mr2('sept'), tPlusS1=mr2('plus'), tCinqS=mr2('cinq'), tPlusS2=mr2('plus',2), tNeufS=mr2('neuf'), t21R=mr2('vingt'),
    tApremR=mr2("l'après-midi"), tQuatreS=mr2('quatre'), tPlusS3=mr2('plus',3), tHuitS=mr2('huit'), tPlusS4=mr2('plus',4), tTroisS=mr2('trois'), t15R=mr2('quinze'),
    t21R2=mr2('vingt',2), tMoinsS=mr2('moins'), t15R2=mr2('quinze',2), tSixS=mr2('six'), t21R3=mr2('vingt',3), tSeulR=mr2('seul');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRelisA=mA('relis'), tAddA=mA("j'additionne"), tCompareA=mA('compare');
  const finTitre=tJade0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', BLEU='#1c7ed6', ROUGE='#c92a2a';
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc';
  const JOURS=['lundi','mardi','mercredi'], MAT=[7,5,9], APM=[4,8,3];
  /* le tableau de la leçon (x −40 → 710, y 110 → 530, avec la ligne « total ») ; celui des questions (x −70 → 430) */
  const TL={x:-70,y:110,lc:[240,200,200,245],lh:[96,116,116,116]}, TQ={x:-90,y:50,lc:[150,126,140,198],lh:[91,113,113,113],fJ:41}; /* HD p60 (mère n° 9, 2e passe) : libellés ×1,4 (41), « après-midi » sur 2 lignes, colonnes au plus juste (≥ 12 px de marge) */ /* HD p60 (mère n° 9) : tableau des questions agrandi ×1,2 en hauteur (la largeur est déjà celle du tableau noir libre) */ /* colonne « mercredi » plus large, ≥ 25 px du panneau */ /* HD : colonnes égales, tableau des questions agrandi */
  /* HD : une seule taille pour les 3 jours, une seule pour les lignes, ≥ 12 px de marge */
  function tailleDd60P(c,mots,t,w){ c.font=`800 ${t}px "Segoe UI"`; const m=Math.max(...mots.map(s=>c.measureText(s).width)); return m>w?t*w/m:t; }
  /* tots = les totaux du jour déjà écrits [[colonne, texte, couleur]] ; quand la ligne total n'est pas là, 3 lignes seulement */
  function tableau(c,T,G,{z=1,lL={},lC={},lK={},tot=false,tots=[]}={}){ const k0=G.lh[1]/110, lh=tot?G.lh:G.lh.slice(0,3);
    const tJ=G.fJ?Math.min(...JOURS.map((j,i)=>tailleDd60P(c,[j],G.fJ,G.lc[i+1]-26))):Math.min(...JOURS.map((j,i)=>tailleDd60P(c,[j],52*k0,G.lc[i+1]-40))), tN=G.fJ?tailleDd60P(c,['matin','après-','total'],G.fJ,G.lc[0]-28):tailleDd60P(c,['matin','après-midi','total'],52*k0,G.lc[0]-28);
    return tableauDd60PE(c,{...G,lh,z,tot,lueurL:lL,lueurC:lC,lueurK:lK,cell:(c,ri,k,x,y,w)=>{
      if(ri===0){ if(k) encreDd60P(c,JOURS[k-1],x,y,tJ,'#1864ab'); return; }
      if(k===0){ if(G.fJ&&ri===2){ encreDd60P(c,'après-',x,y-tN*.56,tN); encreDd60P(c,'midi',x,y+tN*.56,tN); return; } encreDd60P(c,['matin','après-midi','total'][ri-1],x,y,tN,ri===3?'#5f3dc4':'#212529'); return; }
      if(ri<3){ encreDd60P(c,String((ri===1?MAT:APM)[k-1]),x,y,78*k0,'#212529'); return; }
      const t=tots.find(([kk])=>kk===k); if(t) encreDd60P(c,t[1],x,y,74*k0,t[2]); }}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tRelisA) ecrireDd60P(c,'① je relis la question',500,230,60,J,1080); /* HD : les 3 lignes à la même taille */
      if(T>=tAddA) ecrireDd60P(c,"② j'additionne ce qui va ensemble",500,390,60,B,1080);
      if(T>=tCompareA) ecrireDd60P(c,'③ je compare les totaux',500,550,60,OK,1080);
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=ta){ /* 01 à 03 : le tableau ; lundi 7 + 4 = 11 ; le défi */
      const lL={}, lC={}, lK={};
      if(T<jo){ if(T>=tMatin1&&T<tJours1) { lL[1]=1; if(T>=tAprem1) lL[2]=1; } if(T>=tJours1) lL[0]=1; }
      else if(T<de){ if(T>=tMatin2&&T<tLundi2) lL[1]=1; if(T>=tAprem2&&T<tLundi2) lL[2]=1; if(T>=tLundi2) lC[1]=1; if(T>=tSept2) lK['1,1']=1; if(T>=tQuatre2) lK['2,1']=1; }
      else { if(T>=tCase3) lK['1,3']=.6+.4*Math.sin(T*7); }
      const enJ=T>=jo;
      tableau(c,T,TL,{z:T<jo?zoom(T,tTableau1,.45):1,lL,lC,lK,tot:enJ,tots:enJ&&T>=tOnze2?[[1,'11','#5f3dc4']]:[]});
      if(T<jo&&T>=tMatin1&&T<tJours1) etiquetteME(c,'sur le côté',982,280,46,{z:zoom(T,tMatin1,.45),coul:ORANGE});
      if(T<jo&&T>=tJours1) etiquetteME(c,'en haut',965,165,46,{z:zoom(T,tJours1,.45),coul:BLEU});
      if(enJ&&T<de){ if(T<tLundi2&&T>=tAdd2) etiquetteME(c,'matin + après-midi',400,635,54,{z:zoom(T,tAdd2,.45),coul:VERT});
        if(T>=tLundi2) ligneDd60PE(c,T,400,635,[['lundi :',tLundi2,J],['7',tSept2,B],['+',tPlus2,B],['4',tQuatre2,B],['=',tOnze2,B],['11',tOnze2,OK]],76,900); }
      if(T>=de){ etiquetteME(c,`Défi${NBSP}!`,965,200,56,{z:zoom(T,tAttention3,.45),coul:ROUGE,lueur:1});
        if(T>=tCase3){ ecrireDd60P(c,"la plus grande case n'est pas",400,615,52,OR,920); ecrireDd60P(c,'forcément le plus grand jour',400,680,52,OR,920); }
        if(T>=tAdd3) etiquetteME(c,'additionner',970,345,42, /* HD p60 : sous « Défi ! », écartée du bord */{z:zoom(T,tAdd3,.45),coul:VERT}); }
      tab.maj(); return; }
    /* l'accroche : le quai, les filets, Jade */
    quaiDd60PE(c,T);
    jadeDd60PE(c,880,700,.92);
    if(T>=tJade0) etiquetteME(c,'Jade',880,86,62,{z:zoom(T,tJade0,.45),coul:BLEU});
    if(T>=tRamend0) etiquetteME(c,'ramendeuse',300,110,58,{z:zoom(T,tRamend0,.45),coul:ORANGE});
    if(T>=tFilets0&&T<tTrous0) etiquetteME(c,'elle répare les filets',300,370,50,{z:zoom(T,tFilets0,.45),coul:VERT});
    if(T>=tTrous0) etiquetteME(c,'les trous réparés',300,370,52,{z:zoom(T,tTrous0,.45),coul:ROUGE});
    if(T>=tMatin0) etiquetteME(c,'matin et après-midi',505,230,50, /* HD p60 : au-dessus du filet, hors de Jade */{z:zoom(T,tMatin0,.45),coul:BLEU});
    tab.maj();
  }
  /* Q1 : quel jour le plus ? lundi 11, mardi 5 + 8 = 13, mercredi 9 + 3 = 12 → mardi ; le 9 = la plus grande case, mais 12 */
  function question1(c,T){ const enR=T>=r1, lC={}, lK={}; const tots=[];
    if(enR){ if(T>=tLundiR&&T<tMardiR) lC[1]=1; if(T>=tMardiR&&T<tMercrediR) lC[2]=1; if(T>=tMercrediR&&T<tMardiR2) lC[3]=1; if(T>=tMardiR2&&T<tMercrediR2) { lC[2]=1; lK['3,2']=1; }
      if(T>=tMercrediR2) lK['1,3']=1;
      if(T>=tOnzeR) tots.push([1,'11','#5f3dc4']); if(T>=tTreizeR) tots.push([2,'13',T>=tMardiR2?VERT:'#5f3dc4']); if(T>=tDouzeR) tots.push([3,'12','#5f3dc4']); }
    tableau(c,T,TQ,{lC,lK,tot:true,tots});
    if(!enR){ filetDd60PE(c,-60,612,330,88,34,[105,656,32],.35+.25*Math.sin(T)); aiguilleDd60PE(c,455,618,.68,-.6);
      if(T>=tPlusQ1) etiquetteME(c,`le plus de trous${NBSP}?`,205,548,40, /* -ql p60c-d : centrée entre tableau et filet */{z:zoom(T,tPlusQ1,.45),coul:ROSE,lueur:1}); return; }
    ligneDd60PE(c,T,205,535,[['mardi :',tMardiR,BL],['5',tCinqR,B],['+',tPlusR,B],['8',tHuitR,B],['=',tTreizeR,B],['13',tTreizeR,OK]],50,540);
    /* HD p60 : calculs sous la ligne « total » (ils la chevauchaient depuis l'agrandissement ×1,2) ; le ✗ remplace la ligne de mercredi */
    if(T>=tMercrediR&&T<tMercrediR2) ligneDd60PE(c,T,205,598,[['mercredi :',tMercrediR,BL],['9',tNeufR,B],['+',tPlusR2,B],['3',tTroisR,B],['=',tDouzeR,B],['12',tDouzeR,OK]],50,540);
    if(T>=tMercrediR2){ ecrireDd60P(c,'✗ 9 : la plus grande case,',205,600,44,RG,540); if(T>=tMaisR) ecrireDd60P(c,'mais 12 seulement',205,656,44,RG,540); }
    else if(T>=tGagneR) ecrireDd60P(c,'mardi gagne ✓',205,661,50,OK,540);
  }
  /* Q2 : 7 + 5 + 9 = 21 ; 4 + 8 + 3 = 15 ; 21 − 15 = 6 ; 21 = le matin seul */
  function question2(c,T){ const enR=T>=r2, lL={};
    if(!enR){ if(T>=tMatinQ2) lL[1]=1; if(T>=tApremQ2) lL[2]=1; }
    else { if(T>=tMatinR&&T<tApremR) lL[1]=1; if(T>=tApremR&&T<t21R2) lL[2]=1; if(T>=t21R3) lL[1]=1; }
    tableau(c,T,TQ,{lL});
    if(!enR){ filetDd60PE(c,-60,502,330,198,34,[105,600,50],.2); aiguilleDd60PE(c,470,580,.85,-.6);
      if(T>=tPlusQ2) etiquetteME(c,`de plus le matin${NBSP}?`,205,440,46, /* -ql p60c-d : centrée entre tableau et filet */{z:zoom(T,tPlusQ2,.45),coul:ROSE,lueur:1}); return; }
    ligneDd60PE(c,T,205,420, /* HD p60 : sous le tableau (le touchait) */[['matin :',tMatinR,OR],['7',tSeptR,B],['+',tPlusS1,B],['5',tCinqS,B],['+',tPlusS2,B],['9',tNeufS,B],['=',t21R,B],['21',t21R,OK]],58,540);
    if(T>=tApremR) ligneDd60PE(c,T,205,494,[['après-midi :',tApremR,BL],['4',tQuatreS,B],['+',tPlusS3,B],['8',tHuitS,B],['+',tPlusS4,B],['3',tTroisS,B],['=',t15R,B],['15',t15R,OK]],58,540);
    if(T>=t21R2) ligneDd60PE(c,T,205,580,[['21',t21R2,OK],['−',tMoinsS,B],['15',t15R2,OK],['=',tSixS,B],['6',tSixS,J]],76,540);
    if(T>=t21R3) ecrireDd60P(c,'✗ 21 : le matin seul',205,664,48,RG,540);
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); const phrase1=[qa('Quel jour Jade'),qa('a-t-elle réparé'),qa(`le plus de trous${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); const phrase2=[qb('Sur les trois jours,'),qb('combien de trous'),qb('de plus le matin'),qb(`que l'après-midi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['lundi',tqa('A'),tqa('lundi')],['mercredi',tqa('B'),tqa('mercredi')],['mardi',tqa('C'),tqa('mardi')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('5 + 8 = 13',[tCinqR,tPlusR,tHuitR,tTreizeR,tTreizeR])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['6',tqb('A'),tqb('six')],['36',tqb('B'),tqb('trente-six')],['21',tqb('C'),tqb('vingt')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseE('21 − 15 = 6',[t21R2,tMoinsS,t15R2,tSixS,tSixS])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tOnze2+.8,`Défi avec<br>un tableau`);
  return { clips,FIN,titre:'Les filets de la ramendeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ta,jo,de,q1,r1,q2,r2,ap,f],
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
