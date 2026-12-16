/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 20 : « Les wagons de la cheminote » (notion « Le rang », micro gs_rang_compter),
   16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-rang-paysage.json.
   Yasmine est cheminote ; on part de la locomotive (toujours à gauche), sans la compter. Train 1 : sable, planches, voitures, pommes.
   Q1 : le cinquième wagon ? (planches, voitures, citrons, sable, vaches, tonneaux, charbon) A sable, B vaches, C tonneaux → B.
   Q2 : la place du wagon rouge, parmi dix ? A 7, B 9, C 8 → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : dessins à GAUCHE (x < 510).
   ============================================================ */
FILMS['rang']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.795,'01-rang':17.87,'02-un-seul':8.855,'03-question':18.285,'03b-reponse':18.335,'04-question':18.3,'04b-reponse':16.835,'05-appris':12.115,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-rang':1.2,'02-un-seul':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const ORDI=['premier','deuxième','troisième','quatrième','cinquième','sixième','septième','huitième'];
  const m0=m('00-accroche'), tYas=m0('Yasmine'), tCharge=m0('charge'), tTrouver=m0('trouver');
  const m1=m('01-rang'), tLoco1=m1('locomotive'), tPars1=m1('pars'), P1=ORDI.slice(0,4).map(w=>m1(w));
  const m2=m('02-un-seul'), tQ2=m2('Quatre'), tMais2=m2('Mais'), tQe=m2('quatrième'), tSeul=m2('seul');
  const mq1=m('03-question'), tCinq=mq1('cinquième'), tDed=mq1('dedans'), tLoQ1=mq1('locomotive');
  const mr1=m('03b-reponse'), P2=ORDI.slice(0,5).map(w=>mr1(w)), tVach=mr1('vaches'), tSi=mr1('Si'), tSab=mr1('sable'), tComp=mr1('compté'), tMais=mr1('Mais'), tPasW=mr1("n'est"), tTon=mr1('tonneaux');
  const mq2=m('04-question'), tRouQ=mq2('rouge'), tPlace=mq2('place'), tLoQ2=mq2('locomotive');
  const mr2=m('04b-reponse'), P3=ORDI.map(w=>mr2(w)), tRouR=mr2('rouge'), t8f=mr2('huitième',2), t7r=mr2('septième',2), t9r=mr2('neuvième');
  const mA=m('05-appris'), tA1=mA('pars'), PA=ORDI.slice(0,3).map(w=>mA(w)), tA5=mA('cinquième'), tASeul=mA('seul');
  const finTitre=m0('gare')-.1;

  /* ---------- dessins locaux (suffixe RG) ---------- */
  function gareRG(c,{sol=600,quai=true}={}){ c.fillStyle='#dbe4ff'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#fff'; for(const [x,y,r] of [[180,80,30],[222,64,40],[268,80,28],[860,110,26],[898,98,34],[936,112,24]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    c.fillStyle='#bac8ff'; for(const [x,w,h] of [[-110,150,150],[330,190,120],[640,130,170],[980,200,140]]){ c.fillRect(x,sol-60-h,w,h+60); c.beginPath(); c.moveTo(x-10,sol-60-h); c.lineTo(x+w/2,sol-105-h); c.lineTo(x+w+10,sol-60-h); c.closePath(); c.fill(); }
    c.fillStyle='#ced4da'; c.fillRect(-200,sol-8,1456,600); c.fillStyle='#adb5bd'; for(let k=0;k<46;k++){ c.beginPath(); c.arc(-100+(k*97)%1260,sol+26+(k*41)%90,5,0,7); c.fill(); }
    c.fillStyle='#8a5a2b'; for(let x=-110;x<1170;x+=48) c.fillRect(x,sol+8,30,12); c.fillStyle='#495057'; c.fillRect(-200,sol,1456,9);
    if(quai){ c.fillStyle='#e9ecef'; c.fillRect(-200,sol+110,1456,300); c.fillStyle='#ffd43b'; c.fillRect(-200,sol+110,1456,9); } }
  /* la locomotive : bien différente des wagons (verte, cheminée, phare, cabine) ; le nez à gauche */
  function locoRG(c,x,yBas,w,h,T,{lueur=0}={}){ if(lueur>0) haloCT(c,x+w/2,yBas-h*.55,w*.72,h*.85,lueur); c.lineWidth=Math.max(3,w*.02); c.strokeStyle='#1b4332';
    for(let k=0;k<3;k++){ const u=((T*.7+k/3)%1); c.fillStyle=`rgba(134,142,150,${.55*(1-u)})`; c.beginPath(); c.arc(x+w*.23+u*w*.2,yBas-h*1.12-u*h*.5,w*(.05+u*.09),0,7); c.fill(); }
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x+w*.15,yBas-h*1.1); c.lineTo(x+w*.31,yBas-h*1.1); c.lineTo(x+w*.28,yBas-h*.6); c.lineTo(x+w*.18,yBas-h*.6); c.closePath(); c.fill();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.roundRect(x+w*.04,yBas-h*.72,w*.62,h*.56,[w*.14,4,4,w*.06]); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+w*.56,yBas-h,w*.4,h*.84,6); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.fillRect(x+w*.52,yBas-h*1.06,w*.48,h*.09); c.fillRect(x+w*.06,yBas-h*.34,w*.9,h*.07); c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(x+w*.64,yBas-h*.86,w*.24,h*.28,4); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(x+w*.06,yBas-h*.5,w*.06,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.moveTo(x+w*.1,yBas-h*.18); c.lineTo(x-w*.02,yBas); c.lineTo(x+w*.16,yBas); c.closePath(); c.fill();
    for(const u of [.26,.5,.8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x+w*u,yBas-h*.1,h*.12,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+w*u,yBas-h*.1,h*.045,0,7); c.fill(); } }
  /* le chargement d'un wagon : (x, y) = le milieu du bord du haut, w = la largeur utile */
  function chargeRG(c,type,x,y,w){ const r=w*.5, gros=w<90; /* petit wagon : moins d'objets, plus gros */ c.save(); c.translate(x,y); c.lineWidth=Math.max(2,w*.022); c.strokeStyle='rgba(0,0,0,.5)';
    if(type==='sable'||type==='charbon'){ c.fillStyle=type==='sable'?'#f5c462':'#343a40'; c.beginPath(); if(type==='sable'){ c.moveTo(-r,4); c.quadraticCurveTo(-r*.35,-r*.95,0,-r*.95); c.quadraticCurveTo(r*.35,-r*.95,r,4); } else { c.moveTo(-r,4); for(const [a,b] of [[-.85,-.4],[-.55,-.45],[-.4,-.8],[-.05,-.72],[.15,-.95],[.4,-.6],[.7,-.5],[.85,-.15],[1,.03]]) c.lineTo(a*r,b*r); } c.closePath(); c.fill(); c.stroke();
      c.fillStyle=type==='sable'?'#d9962e':'#868e96'; for(const [a,b] of [[-.4,-.25],[-.1,-.55],[.2,-.3],[.45,-.15],[0,-.15]]){ c.beginPath(); c.arc(a*r,b*r,w*.022,0,7); c.fill(); } }
    else if(type==='planches'){ for(let j=0;j<4;j++){ c.fillStyle=j%2?'#e0a96d':'#c98a4b'; c.beginPath(); c.rect(-r*.95,-r*.24*(j+1),r*1.9,r*.24); c.fill(); c.stroke(); c.beginPath(); c.arc(-r*.82,-r*.24*(j+.5),r*.05,0,7); c.stroke(); } }
    else if(type==='voitures'&&gros){ [['#f783ac',0],['#22b8cf',-r*1.02]].forEach(([k,dy])=>{ c.fillStyle=k; c.beginPath(); c.roundRect(-r*.95,dy-r*.58,r*1.9,r*.42,r*.12); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-r*.6,dy-r*.58); c.lineTo(-r*.4,dy-r*.98); c.lineTo(r*.4,dy-r*.98); c.lineTo(r*.6,dy-r*.58); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.fillRect(-r*.3,dy-r*.9,r*.6,r*.28); c.fillStyle='#212529'; for(const e of [-.55,.55]){ c.beginPath(); c.arc(e*r,dy-r*.15,r*.17,0,7); c.fill(); } }); }
    else if(type==='voitures'){ for(const [dx,k] of gros?[]:[[-.5,'#22b8cf'],[.5,'#f783ac']]){ c.fillStyle=k; c.beginPath(); c.roundRect(dx*r-r*.45,-r*.44,r*.9,r*.28,r*.08); c.fill(); c.stroke(); c.beginPath(); c.moveTo(dx*r-r*.28,-r*.44); c.lineTo(dx*r-r*.18,-r*.74); c.lineTo(dx*r+r*.18,-r*.74); c.lineTo(dx*r+r*.28,-r*.44); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#e7f5ff'; c.fillRect(dx*r-r*.13,-r*.67,r*.26,r*.19); c.fillStyle='#212529'; for(const e of [-.25,.25]){ c.beginPath(); c.arc(dx*r+e*r,-r*.13,r*.12,0,7); c.fill(); } } }
    else if(type==='pommes'||type==='citrons'){ for(const [a,b] of gros?[[-.5,-.3],[.5,-.3],[0,-.85]]:[[-.72,-.1],[-.24,-.12],[.24,-.12],[.72,-.1],[-.48,-.46],[0,-.5],[.48,-.46],[-.22,-.82],[.24,-.82]]){ c.fillStyle=type==='pommes'?'#e03131':'#ffe03b'; c.beginPath(); if(type==='pommes') c.arc(a*r,b*r,r*.23,0,7); else c.ellipse(a*r,b*r,gros?r*.5:r*.27,gros?r*.36:r*.18,-.3,0,7); c.fill(); c.stroke(); if(type==='pommes'){ c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(a*r+r*.08,b*r-r*.22,r*.1,r*.05,-.6,0,7); c.fill(); } } }
    else if(type==='tonneaux'){ if(gros) c.scale(1.45,1.45); for(const d of gros?[-.34,.34]:[-.64,0,.64]){ c.fillStyle='#a85b1b'; c.beginPath(); c.moveTo(d*r-r*.22,-r*.92); c.lineTo(d*r+r*.22,-r*.92); c.quadraticCurveTo(d*r+r*.36,-r*.44,d*r+r*.22,2); c.lineTo(d*r-r*.22,2); c.quadraticCurveTo(d*r-r*.36,-r*.44,d*r-r*.22,-r*.92); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ced4da'; c.fillRect(d*r-r*.27,-r*.76,r*.54,r*.09); c.fillRect(d*r-r*.27,-r*.24,r*.54,r*.09); } }
    else if(type==='vaches'){ for(const d of gros?[-.46,.46]:[-.5,.5]) vacheRG(c,d*r,gros?-r*.62:-r*.36,r*(gros?.62:.44)); }
    c.restore(); }
  function vacheRG(c,x,y,r){ c.save(); c.translate(x,y); c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,r*.09); c.fillStyle='#fff'; for(const g of [-1,1]){ c.beginPath(); c.ellipse(g*r*.95,-r*.35,r*.36,r*.19,g*.35,0,7); c.fill(); c.stroke(); c.strokeStyle='#e0a96d'; c.lineWidth=r*.2; c.beginPath(); c.moveTo(g*r*.4,-r*.8); c.lineTo(g*r*.6,-r*1.15); c.stroke(); c.strokeStyle='#343a40'; c.lineWidth=Math.max(2,r*.09); }
    c.beginPath(); c.ellipse(0,0,r*.74,r*.95,0,0,7); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.ellipse(r*.36,-r*.35,r*.3,r*.4,.2,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(0,r*.55,r*.62,r*.42,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-r*.28,-r*.22,r*.11,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(r*.32,-r*.22,r*.14,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(r*.32,-r*.22,r*.09,0,7); c.fill(); for(const g of [-1,1]){ c.beginPath(); c.arc(g*r*.22,r*.5,r*.08,0,7); c.fill(); } c.restore(); }
  /* un wagon : une caisse basse sur deux roues ; w = la largeur de la caisse */
  function wagonRG(c,x,yBas,w,hc,{type=null,coul='#868e96',lueur=0,z=1}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.75*Math.min(1,lueur)})`; const hh=hc+(type?(w<100?w*.95:w*.56):0); c.beginPath(); c.roundRect(x-w*.06-3,yBas-hh-16,w*1.12+6,hh+24,14); c.fill(); if(lueur>.6&&w<100){ c.strokeStyle='#e8590c'; c.lineWidth=4; c.stroke(); } }
    c.save(); c.translate(x+w/2,yBas); c.scale(z,z); c.strokeStyle='#343a40'; c.lineWidth=Math.max(3,w*.03); c.beginPath(); c.moveTo(-w*.62,-hc*.34); c.lineTo(-w*.5,-hc*.34); c.stroke();
    if(type) chargeRG(c,type,0,-hc,w*.9); c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2,-hc,w,hc*.78,5); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.45)'; c.beginPath(); c.moveTo(-w*.42,-hc*.82); c.lineTo(w*.42,-hc*.82); c.stroke();
    for(const u of [-.28,.28]){ c.fillStyle='#212529'; c.beginPath(); c.arc(w*u,-hc*.13,hc*.2,0,7); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(w*u,-hc*.13,hc*.07,0,7); c.fill(); } c.restore(); }
  /* Yasmine : casque blanc, gilet orange à bandes claires, gros gants */
  function yasmineRG(c,x,yBas,s,bras=.2){ personneGS(c,x,yBas,s,{haut:'#1864ab',tablier:false,cheveux:'#2b1a10',peau:'#b5793f',bras}); c.save(); c.translate(x,yBas); c.scale(s,s); c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3;
    c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-42,-290); c.lineTo(-14,-290); c.lineTo(0,-250); c.lineTo(14,-290); c.lineTo(42,-290); c.lineTo(52,-140); c.lineTo(-52,-140); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff3bf'; c.fillRect(-47,-222,94,14); c.fillRect(-50,-180,100,14);
    c.fillStyle='#fff'; c.beginPath(); c.arc(0,-356,48,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-362,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-408,18,44,6); c.fill(); c.stroke();
    c.fillStyle='#fab005'; for(const g of [-1,1]){ c.beginPath(); c.arc(g*(62+30*bras),-186-70*bras,18,0,7); c.fill(); c.stroke(); } c.restore(); }
  const doigtRG=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const suitRG=(T,P,X)=>{ let k=nbDitGS(T,P)-1; if(k<0) return X(0); const n=k+1; if(n>=P.length) return X(k); const u=douxE(entreE(T,P[n]-.4,P[n])); return X(k)+(X(n)-X(k))*u; };

  const L1=['sable','planches','voitures','pommes'], L2=['planches','voitures','citrons','sable','vaches','tonneaux','charbon'];
  const X1=i=>170+i*222, W1=196;
  function train1RG(c,T,lum,zz=()=>1,y=560,lo=0){ locoRG(c,-84,y,226,170,T,{lueur:lo}); L1.forEach((t,i)=>wagonRG(c,X1(i),y,W1,96,{type:t,lueur:lum(i),z:zz(i)})); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ gareRG(c,{sol:330,quai:false}); /* en haut : on part du début */
      locoRG(c,-60,330,190,140,T,{lueur:T>=tA1&&T<PA[0]-.2?.9:0}); for(let i=0;i<4;i++) wagonRG(c,160+i*190,330,168,110,{coul:'#4dabf7',lueur:T>=(PA[i]??1e9)&&T<tA5-.4?(T<(PA[i+1]??1e9)?1:.3):0});
      if(T>=tA1&&T<tA5-.4) doigtRG(c,T<PA[0]-.4?35:suitRG(T,PA,i=>244+i*190),T<PA[0]-.4?168:206,.9);
      /* en bas : le cinquième, un seul wagon */
      if(T>=tA5-.6){ c.fillStyle='#ced4da'; c.fillRect(-200,420,1456,600); c.fillStyle='#8a5a2b'; for(let x=-110;x<1170;x+=48) c.fillRect(x,668,30,12); c.fillStyle='#495057'; c.fillRect(-200,660,1456,9);
        locoRG(c,-60,660,190,140,T); croixE(c,35,590,90,entreE(T,tA5-.2,tA5+.5)); for(let i=0;i<5;i++) wagonRG(c,160+i*190,660,168,110,{coul:'#4dabf7',lueur:i===4&&T>=tA5?1:0,z:i===4?zoom(T,tASeul,.12)||1:1}); }
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, y=560, X=i=>-18+i*53, n=enR?nbDitGS(T,P3):0; gareRG(c,{sol:y}); const fin=T>=P3[7];
      locoRG(c,-104,y,84,104,T,{lueur:!enR&&T>=tLoQ2&&T<tLoQ2+1.4?.9:0});
      for(let i=0;i<10;i++){ const rg=i===7, l=!enR?(rg&&T>=tRouQ&&T<tPlace+.6?.8:0):i===n-1&&!(T>=t7r)?1:T>=t7r?(i===6&&T<t9r-.4?1:i===8&&T>=t9r?1:rg?.45:0):i<n?.22:0; wagonRG(c,X(i),y,46,88,{coul:rg?'#e03131':'#4dabf7',lueur:l,z:rg&&enR&&T>=tRouR-.1&&T<t7r-.3?1.14:1}); }
      const XC=i=>X(i)+23;
      if(!enR&&T>=tPlace) demandeCT(c,XC(7),360,54,zoom(T,tPlace,.4));
      if(enR){ if(n&&T<t7r-.3) doigtRG(c,suitRG(T,P3,XC),y-108,.75); if(n) bulleNbGS(c,fin?XC(7):210,fin&&T>=t7r-.3?335:180,n,{r:fin?70:60,z:zoom(T,P3[n-1],.3),lueur:fin?1:0});
        if(T>=t7r) bulleNbGS(c,XC(6)-38,448-24,7,{r:30,z:zoom(T,t7r,.4),coul:'#868e96'}); if(T>=t9r) bulleNbGS(c,XC(8)+34,448-24,9,{r:30,z:zoom(T,t9r,.4),coul:'#868e96'}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, y=560, X=i=>-12+i*76, XC=i=>X(i)+35, n=enR?nbDitGS(T,P2):0, trouve=T>=P2[4]; gareRG(c,{sol:y}); if(!enR) yasmineRG(c,-34,575,1,.2);
      locoRG(c,-106,y,88,112,T,{lueur:!enR?(T>=tLoQ1&&T<tLoQ1+1.4?.9:0):T>=tComp&&T<tTon-.4?.8:0});
      L2.forEach((t,i)=>{ const l=!enR?0:T>=tTon-.2?(i===5?1:i===4?.45:0):T>=tSab-.2&&T<tTon-.2?(i===3&&T<tMais-.2?1:i===4?.45:0):i===n-1?1:i<n?.22:0; wagonRG(c,X(i),y,70,66,{type:t,lueur:l,z:i===4&&T>=tVach&&T<tSi?1.14:1}); });
      if(enR){ if(n&&T<tSi-.2) doigtRG(c,suitRG(T,P2,XC),y-146,.8); if(T>=tPasW) croixE(c,-62,y-50,74,entreE(T,tPasW,tPasW+.6)); }
      tab.maj(); return; }
    if(T>=s2){ gareRG(c,{sol:560}); const tous=T>=tQ2&&T<tMais2; train1RG(c,T,i=>tous?1:i===3&&T>=tQe?1:0,i=>i===3&&T>=tSeul&&T<tSeul+3?1+.08*Math.abs(Math.sin((T-tSeul)*3)):1); if(T>=tQe) doigtRG(c,X1(3)+98,560-200); tab.maj(); return; }
    if(T>=s1){ gareRG(c,{sol:560}); const n=nbDitGS(T,P1); train1RG(c,T,i=>i===n-1?1:i<n?.3:0,()=>1,560,T>=tLoco1&&n===0?.8:0); if(n) doigtRG(c,suitRG(T,P1,i=>X1(i)+98),560-200); else if(T>=tPars1) doigtRG(c,30,560-205); tab.maj(); return; }
    /* l'accroche : le long train, Yasmine sur le quai */
    const u=douxE(entreE(T,finTitre,finTitre+1.6)); gareRG(c,{sol:480}); c.save(); c.translate(500*(1-u),0); locoRG(c,-84,480,226,170,T); ['tonneaux','citrons','planches','charbon','voitures'].forEach((t,i)=>wagonRG(c,X1(i),480,W1,96,{type:t})); c.restore();
    if(T>=tYas-.4) yasmineRG(c,500,706,.98,T>=tCharge?.7:.2); if(T>=tCharge-.2&&T<tTrouver-.6){ c.fillStyle='#e9c46a'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.roundRect(438,392+60*(1-Math.min(1,zoom(T,tCharge-.2,.4))),124,60,8); c.fill(); c.stroke(); }
    if(T>=tTrouver) demandeCT(c,760,170,76,zoom(T,tTrouver,.4));
    tab.maj(); }

  /* les choix : le chargement dans sa caisse ; une plaque avec un chiffre */
  const svgW=(d,coul='#868e96')=>`<svg width="112" height="92" viewBox="0 0 112 92" style="vertical-align:middle">${d}<rect x="6" y="52" width="100" height="26" rx="5" fill="${coul}" stroke="#343a40" stroke-width="4"/><circle cx="30" cy="80" r="10" fill="#212529"/><circle cx="82" cy="80" r="10" fill="#212529"/></svg>`;
  const svgSable=svgW('<path d="M10 54 Q38 8 56 8 Q74 8 102 54 Z" fill="#f5c462" stroke="#343a40" stroke-width="4"/><circle cx="46" cy="38" r="3" fill="#d9962e"/><circle cx="64" cy="30" r="3" fill="#d9962e"/><circle cx="72" cy="44" r="3" fill="#d9962e"/>');
  const svgVache=svgW([32,80].map(x=>`<g stroke="#343a40" stroke-width="3"><ellipse cx="${x-19}" cy="22" rx="8" ry="4" fill="#fff"/><ellipse cx="${x+19}" cy="22" rx="8" ry="4" fill="#fff"/><ellipse cx="${x}" cy="30" rx="16" ry="22" fill="#fff"/><ellipse cx="${x+8}" cy="22" rx="6" ry="9" fill="#343a40"/><ellipse cx="${x}" cy="42" rx="14" ry="9" fill="#ffc9c9"/></g><circle cx="${x-6}" cy="25" r="2.6" fill="#212529"/><circle cx="${x+7}" cy="25" r="3" fill="#fff"/><circle cx="${x-5}" cy="42" r="2" fill="#212529"/><circle cx="${x+5}" cy="42" r="2" fill="#212529"/>`).join(''));
  const svgTon=svgW([24,56,88].map(x=>`<path d="M${x-10} 8 H${x+10} Q${x+17} 30 ${x+10} 54 H${x-10} Q${x-17} 30 ${x-10} 8 Z" fill="#a85b1b" stroke="#343a40" stroke-width="3"/><path d="M${x-13} 18 H${x+13} M${x-13} 42 H${x+13}" stroke="#ced4da" stroke-width="5"/>`).join(''));
  const plaqueSvg=n=>nbSvgCT('<rect x="5" y="6" width="106" height="80" rx="14" fill="#fff9db" stroke="#343a40" stroke-width="5"/><circle cx="16" cy="17" r="4" fill="#868e96"/><circle cx="100" cy="17" r="4" fill="#868e96"/>',n,58,66,116,92,'#17452a');
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:1,phrase:phraseCT(`🚂 5 …${NBSP}?`,[mq1('ouvrir'),tCinq,tDed]),pause:phraseCT('👉',[mq1('doigt')]),
      choix:[[svgSable,mq1('sable')],[svgVache,mq1('vaches')],[svgTon,mq1('tonneaux')]],reponse:phraseCT('5 → 🐮',[P2[4],tVach,tVach])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`🚂 🟥 …${NBSP}?`,[mq2('train'),tRouQ,tPlace]),pause:phraseCT('👉',[mq2('doigt')]),
      choix:[[plaqueSvg(7),mq2('septième')],[plaqueSvg(9),mq2('neuvième')],[plaqueSvg(8),mq2('huitième')]],reponse:phraseCT('🟥 → 8',[tRouR,t8f,t8f])})];
  miniPaysageE(outils,s1-.4,`Trouve le${NBSP}bon wagon${NBSP}!<div style="font-size:140px;margin-top:10px">🚂</div>`);
  return { clips,FIN,titre:'Les wagons de la cheminote',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer:jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f}) };
};
