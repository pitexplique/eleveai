/* ============================================================
   Série Suites CM1 — PAYSAGE 03 : « Croissante ou décroissante ? » (micro cm1_suite_croissante_decroissante), 29/11/2026.
   Voix : manim/voix/cm1-suite-croissante-paysage.json (validée). Le gâteau sort du four, le thermomètre : 180, 120, 80, 40 °C
   (décroissante). La taille de Ti Margo chaque année : 1,10 m, 1,16 m, 1,22 m (croissante ; la voix dit « un virgule dix »).
   Questions : 2,5 ; 2,8 ; 3,1 ; 3,4 → A (croissante) ; 12, 12, 12, 12 → C (ni croissante ni décroissante). Ceinture jaune.
   ============================================================ */
FILMS['croissante']=function(outils){
  const DUR={'00-accroche':6.6,'01-decroissante':9.815,'02-croissante':9.82,'03-question':18.435,'03b-reponse':6.46,'04-question':16.79,'04b-reponse':8.135,'05-appris':9.66,'06-abonne':6.1};
  let K=null;
  const temps=S=>{ if(K) return K; const m=S.m;
    K={ tGat:m('00-accroche','gâteau'), tSort:m('00-accroche','sort'), tFour:m('00-accroche','four'), tTemp:m('00-accroche','température'),
      td:[m('01-decroissante','Cent'),m('01-decroissante','cent',2),m('01-decroissante','quatre-vingts',2),m('01-decroissante','quarante')],
      tPetit:m('01-decroissante','petit'), tPrec:m('01-decroissante','précédent'), tDecr:m('01-decroissante','décroissante'),
      tTaille:m('02-croissante','taille'), tc:[m('02-croissante','un'),m('02-croissante','un',2),m('02-croissante','un',3)], tGrand:m('02-croissante','grand'),
      tSuite:m('02-croissante','suite'), tCr:m('02-croissante','croissante'),
      q1:[m('03-question','Deux'),m('03-question','deux',2),m('03-question','trois'),m('03-question','trois',2)], q1C:m('03-question','Cette'), q1S:m('03-question','suite'), q1E:m('03-question','est'),
      r1Ch:m('03b-reponse','Chaque'), r1G:m('03b-reponse','grand'), r1Cr:m('03b-reponse','croissante'),
      q2:[m('04-question','Douze'),m('04-question','douze',2),m('04-question','douze',3),m('04-question','douze',4)], q2C:m('04-question','Cette'), q2S:m('04-question','suite'), q2E:m('04-question','est'),
      r2Mo:m('04b-reponse','montent'), r2De:m('04b-reponse','descendent'), r2Ni:m('04b-reponse','Ni'), r2Ni2:m('04b-reponse','ni',2),
      aCr:m('05-appris','Croissante'), aMo:m('05-appris','monte'), aDe:m('05-appris','Décroissante'), aDs:m('05-appris','descend'), aComp:m('05-appris','compare') };
    return K; };

  /* ---- les dessins ---- */
  /* Une grande flèche droite de (x1, y1) à (x2, y2), tracée de u = 0 à 1 */
  function grandeFlecheC3(c,x1,y1,x2,y2,coul,u){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, y=y1+(y2-y1)*u, a=Math.atan2(y2-y1,x2-x1);
    c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x,y); c.stroke();
    if(u>=1){ c.beginPath(); c.moveTo(x2+Math.cos(a)*14,y2+Math.sin(a)*14); c.lineTo(x2-Math.cos(a-.5)*40,y2-Math.sin(a-.5)*40); c.lineTo(x2-Math.cos(a+.5)*40,y2-Math.sin(a+.5)*40); c.closePath(); c.fill(); } }
  /* Le four : une caisse grise, la vitre orangée (chaude), deux boutons. (x, yBas) = le milieu du pied ; ouvert (0 → 1) abaisse la porte */
  function fourC3(c,x,yBas,ouvert=0){ c.fillStyle='#adb5bd'; c.beginPath(); c.roundRect(x-130,yBas-250,260,250,18); c.fill();
    c.fillStyle='#495057'; c.fillRect(x-130,yBas-250,260,46); for(const dx of [-70,-20,30,80]){ c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x+dx,yBas-227,12,0,7); c.fill(); }
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-110,yBas-190,220,170,12); c.fill();
    c.fillStyle='rgba(255,146,43,.55)'; c.beginPath(); c.roundRect(x-96,yBas-176,192,142,10); c.fill();
    if(ouvert>0){ c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x-110,yBas-20,220,14+40*ouvert,8); c.fill(); } }
  /* Le gâteau au chocolat sur son plat, la vapeur (v de 0 à 1) qui monte doucement */
  function gateauC3(c,x,yBas,T,v=1,z=1){ if(z<=0) return; const k=Math.min(1.45,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    c.fillStyle='#e9ecef'; c.beginPath(); c.ellipse(0,0,120,16,0,0,7); c.fill();
    c.fillStyle='#6f3f1d'; c.beginPath(); c.roundRect(-90,-82,180,78,14); c.fill();
    c.fillStyle='#4a2511'; c.beginPath(); c.ellipse(0,-82,90,18,0,0,7); c.fill();
    c.fillStyle='#fff3bf'; for(const dx of [-50,-10,30,62]){ c.beginPath(); c.arc(dx,-80,6,0,7); c.fill(); }
    if(v>0){ c.strokeStyle=`rgba(248,249,250,${.55*v})`; c.lineWidth=7; c.lineCap='round';
      for(const dx of [-40,0,40]){ c.beginPath(); for(let i=0;i<=20;i++){ const yy=-104-i*5, xx=dx+Math.sin(i*.45+T*2+dx)*9; i?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); } }
    c.restore(); }
  /* Le thermomètre : un tube blanc, la colonne rouge (temp de 0 à 200 °C), le réservoir rond en bas. (x, yBas) = le centre du réservoir */
  function thermoC3(c,x,yBas,temp,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z), H=360, h=H*Math.max(0,Math.min(1,temp/200));
    c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-46,-H-50,92,H+100,40); c.fill(); }
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-20,-H-30,40,H+30,20); c.fill(); c.beginPath(); c.arc(0,0,34,0,7); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(0,0,25,0,7); c.fill(); c.fillRect(-9,-h-10,18,h+10);
    c.strokeStyle='#868e96'; c.lineWidth=3; for(let i=1;i<=10;i++){ const y=-i*H/10-10; c.beginPath(); c.moveTo(20,y); c.lineTo(i%5?30:38,y); c.stroke(); }
    c.restore(); }
  /* Ti Margo en silhouette (un petit lézard vert debout) : (x, yBas) = les pieds, h = la hauteur en px */
  function silhouetteC3(c,x,yBas,h,z=1,lueur=0){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
    const r=h*.16;
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-h/2,r*2.3,h*.6,0,0,7); c.fill(); }
    c.strokeStyle='#5c940d'; c.lineWidth=r*.5; c.lineCap='round'; c.beginPath(); c.moveTo(r*.5,-h*.25); c.quadraticCurveTo(r*2.4,-h*.12,r*1.8,-h*.02); c.stroke();
    c.fillStyle='#82c91e'; c.beginPath(); c.roundRect(-r*.9,-h+2*r,r*1.8,h-2*r,r*.9); c.fill();
    c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(-r*.5,-h+2.4*r,r,h-3.2*r,r*.5); c.fill();
    c.fillStyle='#82c91e'; c.beginPath(); c.arc(0,-h+r,r*1.15,0,7); c.fill();
    for(const s of [-1,1]){ c.fillStyle='#fff'; c.beginPath(); c.arc(s*r*.5,-h+r*.75,r*.42,0,7); c.fill(); c.fillStyle='#1c2a4f'; c.beginPath(); c.arc(s*r*.5,-h+r*.8,r*.2,0,7); c.fill(); }
    c.restore(); }

  const XS=[200,440,680,920], CT=[180,120,80,40];
  function dessiner(c,T,S){ const k=temps(S);
    if(T>=S.ap){ /* ce que tu as appris : croissante (ça monte, <), décroissante (ça descend, >) ; je compare au précédent */
      const xs=[560,790,1020];
      [[k.aCr,'croissante',['1,10','1,16','1,22'],'<',CRAIE.ok,k.aMo,230],[k.aDe,'décroissante',['180','120','80'],'>',CRAIE.r0,k.aDs,480]].forEach(([t,mot,N,sg,coul,tS,y])=>{
        if(T<t) return; ecrire(c,mot,-80,y,58*zoom(T,t,.5),coul,'left');
        N.forEach((s,i)=>carteN(c,s,xs[i],y,150,96,zoom(T,t+.4+i*.12,.5)));
        for(let i=0;i<2;i++) signeN(c,sg,(xs[i]+xs[i+1])/2,y,T,tS+i*.2,CRAIE.jaune,60);
        if(T>=tS) ecrire(c,sg==='<'?'ça monte':'ça descend',790,y+92,40*zoom(T,tS,.5),coul);
        if(T>=k.aComp) for(let i=0;i<2;i++){ const l=pulseS(T,k.aComp+i*.3,k.aComp+i*.3+1.2); if(l>0){ c.strokeStyle=`rgba(255,212,59,${l})`; c.lineWidth=5; c.beginPath(); c.roundRect(xs[i]-85,y-58,xs[i+1]-xs[i]+170,116,20); c.stroke(); } } });
      return; }
    const q=(T>=S.q2)?2:(T>=S.q1?1:0);
    if(q){ /* les questions : 4 cartes, une barre au-dessus de chacune */
      const xs=[-25,125,275,425], y=470, B=330;
      const N=q===1?['2,5','2,8','3,1','3,4']:['12','12','12','12'];
      const H=q===1?[100,130,160,190]:[140,140,140,140], tq=q===1?k.q1:k.q2;
      tq.forEach((t,i)=>{ if(T<t) return; carteN(c,N[i],xs[i],y,124,90,zoom(T,t,.5)); barreN(c,xs[i],B,70,H[i],COUL_CUBE[i],zoom(T,t,.5)); });
      if(q===1){ for(let i=0;i<3;i++) signeN(c,'<',(xs[i]+xs[i+1])/2,560,T,k.r1G+i*.2,CRAIE.jaune,64);
        if(T>=k.r1Cr) grandeFlecheC3(c,-40,190,450,60,CRAIE.ok,entreE(T,k.r1Cr,k.r1Cr+.5)); }
      else { for(let i=0;i<3;i++) signeN(c,'=',(xs[i]+xs[i+1])/2,560,T,k.r2Mo+i*.2,CRAIE.jaune,64);
        if(T>=k.r2Mo) ecrire(c,'ne montent pas',200,630,46*zoom(T,k.r2Mo,.5),CRAIE.blanc);
        if(T>=k.r2De) ecrire(c,'ne descendent pas',200,682,46*zoom(T,k.r2De,.5),CRAIE.blanc);
        if(T>=k.r2Ni) grandeFlecheC3(c,-60,150,460,150,CRAIE.blanc,entreE(T,k.r2Ni,k.r2Ni+.5)); }
      return; }
    if(T>=S.c2){ /* ma taille chaque année : 1,10 m, 1,16 m, 1,22 m (croissante) */
      const xs=[300,560,820], SOL=530, H=[1.10,1.16,1.22].map(m=>(m-.6)*560), ROUGE=80;
      /* la toise : une règle verticale graduée */
      c.fillStyle='#fff3bf'; c.fillRect(ROUGE-22,SOL-400,44,400); c.strokeStyle='#8a5a2b'; c.lineWidth=3;
      for(let i=0;i<=20;i++){ const yy=SOL-i*20; c.beginPath(); c.moveTo(ROUGE-22,yy); c.lineTo(ROUGE-22+(i%5?14:28),yy); c.stroke(); }
      c.fillStyle='#8a5a2b'; c.fillRect(-100,SOL,1260,8);
      xs.forEach((x,i)=>{ const t=k.tc[i], t0=i===0?k.tTaille:t; if(T<t0) return;
        if(T>=t) pointilleS(c,ROUGE+24,x-40,SOL-H[i]);
        silhouetteC3(c,x,SOL,H[i],zoom(T,t0,.5),pulseS(T,t,t+.9));
        if(T>=t) carteN(c,['1,10','1,16','1,22'][i]+NBSP+'m',x,630,200,92,zoom(T,t,.5)); });
      for(let i=0;i<2;i++) signeN(c,'<',(xs[i]+xs[i+1])/2,630,T,k.tGrand+i*.25,CRAIE.jaune,64);
      if(T>=k.tSuite) grandeFlecheC3(c,380,190,900,90,CRAIE.ok,entreE(T,k.tSuite,k.tSuite+.6));
      if(T>=k.tCr) ecrire(c,'croissante',560,60,64*zoom(T,k.tCr,.5),CRAIE.ok);
      return; }
    /* l'accroche et le thermomètre : le gâteau sort du four ; la température baisse (180, 120, 80, 40 °C) */
    let temp=180; k.td.forEach((t,i)=>{ if(T>=t-.3&&i>0) temp=CT[i-1]+(CT[i]-CT[i-1])*douxE(entreE(T,t-.3,t+.4)); });
    fourC3(c,140,540,entreE(T,k.tSort-.3,k.tSort+.2));
    if(T>=k.tGat){ const u=douxE(entreE(T,k.tSort,k.tFour+.7)), x=140+(520-140)*u; gateauC3(c,x,520-60*Math.sin(Math.PI*u)*.3,T,(temp-30)/150,(.8+.5*u)*zoom(T,k.tGat,.4)); }
    if(T>=k.tTemp) thermoC3(c,1010,520,temp,zoom(T,k.tTemp,.5),T>=S.c1?pulseS(T,k.td[0],k.td[3]+.9):0);
    if(T>=S.c1){ k.td.forEach((t,i)=>{ if(T>=t) carteN(c,CT[i]+NBSP+'°C',XS[i],635,180,92,zoom(T,t,.5),{lueur:pulseS(T,t,t+.8)}); });
      for(let i=0;i<3;i++) signeN(c,'>',(XS[i]+XS[i+1])/2,635,T,k.tPetit+i*.25,CRAIE.jaune,60);
      if(T>=k.tPrec) grandeFlecheC3(c,680,110,900,300,CRAIE.r0,entreE(T,k.tPrec,k.tPrec+.5));
      if(T>=k.tDecr) ecrire(c,'décroissante',560,70,64*zoom(T,k.tDecr,.5),CRAIE.r0); }
  }

  return filmSuiteCE2P(outils,{ DUR, titre:'Croissante ou décroissante ?', ceinture:1, dessiner,
    mini:'2,5 ; 2,8 ; 3,1 ; 3,4…<br>ça descend ?<div style="color:#e8590c;font-size:100px;margin-top:10px">TU PARIES ?</div>',
    tMini:S=>temps(S).tc[2]+1,
    questions:[
      { choix:['<span class="moyen">croissante</span>','<span class="moyen">décroissante</span>',`<span class="long">ni l'une<br>ni l'autre</span>`], bonne:0,
        phrase:S=>{ const k=temps(S); return [phraseE(`2,5${NBSP}; 2,8${NBSP}; 3,1${NBSP}; 3,4. Cette suite est…`,[...k.q1,k.q1C,k.q1S,k.q1E])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('Chaque nombre est plus grand',[k.r1Ch,m('03b-reponse','nombre'),m('03b-reponse','est'),m('03b-reponse','plus'),k.r1G]),
          phraseE('croissante',[k.r1Cr])]; } },
      { choix:['<span class="moyen">croissante</span>','<span class="moyen">décroissante</span>','<span class="long">ni croissante<br>ni décroissante</span>'], bonne:2,
        phrase:S=>{ const k=temps(S); return [phraseE('12, 12, 12, 12. Cette suite est…',[...k.q2,k.q2C,k.q2S,k.q2E])]; },
        reponse:S=>{ const k=temps(S), m=S.m; return [phraseE('12 = 12 = 12 = 12',[k.r2Mo,k.r2Mo,k.r2Mo+.2,k.r2Mo+.2,k.r2Mo+.4,k.r2Mo+.4,k.r2Mo+.4]),
          phraseE(`ni croissante, ni${NBSP}décroissante`,[k.r2Ni,m('04b-reponse','croissante'),k.r2Ni2])]; } } ] });
};
