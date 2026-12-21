/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 24 : « Les boutons de la couturière » (notion « Résoudre des problèmes »,
   micro gs_pb_reunion), 20/12/2026. Voix (« Go » du 16/12) : manim/voix/margo-gs-reunion-paysage.json.
   Hélène est couturière. Boîte : trois rouges, un bleu, deux jaunes (une case par couleur) ; on compte une couleur et on CONTINUE.
   Q1 : deux verts, trois rouges, deux blancs ? A 5, B 8, C 7 → C. Q2 : la robe, quatre devant, un sur chaque manche ? A 6, B 4, C 5 → A.
   Ceinture blanche. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, dessins à gauche de la carte (x < 730).
   ============================================================ */
FILMS['reunion']=function(outils){
  const zoomB=(T,t,d)=>Math.min(1.08,zoom(T,t,d)); /* une bulle grossit à peine : sa lueur ne mord ni sur le bord ni sur un objet */
  const NBSP=' ';
  /* ---------- couleurs et places (avant le kit : les décors les lisent) ---------- */
  const COUL={rouge:'#e03131',bleu:'#1c7ed6',jaune:'#fcc419',vert:'#2f9e44',blanc:'#f8f9fa'}, BORD={rouge:'#7d1414',bleu:'#0b3d73',jaune:'#8f6a00',vert:'#14502a',blanc:'#6c757d'};
  const GRIS='#868e96';
  /* la boîte de la scène : une case par couleur */
  const BOX={x:28,y:390,w:1000,h:240}, YB=510, RB=56, POS1=[[127,'rouge'],[275,'rouge'],[423,'rouge'],[602,'bleu'],[775,'jaune'],[925,'jaune']], CLOIS=[514,690], BUL=[528,122,78];
  /* les boutons de la question 1, posés sur le tissu : deux verts, trois rouges, deux blancs */
  const POSQ=[[-38,'vert'],[70,'vert'],[214,'rouge'],[322,'rouge'],[430,'rouge'],[574,'blanc'],[682,'blanc']], YQ=396, RQ=38, BQ=[322,150,80];
  /* la robe de la question 2 */
  const RX=270, DYR=-22, FRONT=[[RX,234],[RX,324],[RX,414],[RX,504]], MANCHES=[[RX-148,215],[RX+148,215]], RR=30, BR=[612,150,72];

  const DUR={'00-accroche':11.9,'01-couleurs':29.01,'02-piege':8.66,'03-question':19.26,'03b-reponse':29.02,'04-question':21.335,'04b-reponse':19.08,'05-appris':9.41,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-couleurs':1.2,'02-piege':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tHel2=m0('Hélène',2), tCout=m0('couturière'), tRobes=m0('robes'), tBout0=m0('boutons');
  const m1=m('01-couleurs'), tTroisD=m1('trois'), tUnD=m1('un'), tDeuxD=m1('deux'), tComb1=m1('Combien'), tRouges2=m1('rouges',2),
    D1=[m1('Un',2),m1('deux',2),m1('trois',2),m1('quatre'),m1('cinq'),m1('six')], tBleu2=m1('bleu',2), tJaunes2=m1('jaunes',2), tSix=m1('Six',2);
  const m2=m('02-piege'), tOub=m2("j'oublie"), tQ4=m2('quatre'), tToutes=m2('toutes');
  const mq1=m('03-question'), tV1=mq1('deux'), tR1q=mq1('trois'), tEt1=mq1('et'), tB1=mq1('deux',2), tCombQ1=mq1('Combien'), tDoigts1=mq1('Montre-le');
  const mr1=m('03b-reponse'), tDeuxR=mr1('Deux'), tRougesR=mr1('rouges'), R1=[mr1('trois'),mr1('quatre'),mr1('cinq'),mr1('six'),mr1('sept')], tBlancsR=mr1('blancs'),
    tSeptF=mr1('Sept',2), tCinqF=mr1('Cinq',2), tHuitF=mr1('huit'), tDeuxF=mr1('deux',2);
  const mq2=m('04-question'), tQ2_4=mq2('quatre'), tQ2_u1=mq2('un'), tQ2_et=mq2('et'), tCombQ2=mq2('Combien'), tDoigts2=mq2('Montre-le');
  const mr2=m('04b-reponse'), tQuatreR=mr2('Quatre'), tCette=mr2('cette'), R2=[mr2('cinq'),mr2('six')], tAutre=mr2("l'autre"), tSixF=mr2('Six',2),
    tQuatreF=mr2('Quatre',2), tCinqF2=mr2('cinq',2), tOublie2=mr2('oublié');
  const mA=m('05-appris'), tAc=mA('compte'), tAco=mA('continue'), tAo=mA('sans');
  const finTitre=tHel2-.2;

  /* ---------- dessins locaux (suffixe RE) ---------- */
  /* un bouton : quatre trous, un rebord ; ombre = dans l'ombre (oublié) */
  function boutonRE(c,x,y,r,k,{l=0,ombre=0,h=10}={}){ haloCT(c,x,y,r+h,r+h,l); /* h = la largeur de la lueur : deux lueurs voisines ne se touchent jamais */
    c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.arc(x+r*.08,y+r*.14,r,0,7); c.fill();
    c.fillStyle=COUL[k]; c.strokeStyle=BORD[k]; c.lineWidth=Math.max(3,r*.09); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.lineWidth=Math.max(2,r*.06); c.beginPath(); c.arc(x,y,r*.7,0,7); c.stroke();
    c.fillStyle=BORD[k]; for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){ c.beginPath(); c.arc(x+a*r*.2,y+b*r*.2,r*.1,0,7); c.fill(); }
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(x-r*.45,y-r*.45,r*.2,r*.1,-.75,0,7); c.fill();
    if(ombre>0){ c.fillStyle=`rgba(70,72,90,${.3*Math.min(1,ombre)})`; c.beginPath(); c.arc(x,y,r+3,0,7); c.fill(); } }
  /* une lueur aux coins ronds, autour d'une boîte, sans toucher le bord */
  function lueurRE(c,x,y,w,h,r,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); }
  /* un cercle rouge en pointillés : « oublié » */
  function oublieRE(c,x,y,r,z,ry=r){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=5; c.setLineDash([13,9]); c.beginPath(); c.ellipse(x,y,r,ry,0,0,7); c.stroke(); c.restore(); }
  const croixRE=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* l'atelier : le mur, une étagère de tissus (de x0 à x1, à la hauteur yE), la table (yT = le dessus) */
  function atelierRE(c,yT,{x0=-200,x1=1256,yE=170}={}){ c.fillStyle='#fff0f6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe3ee'; for(let x=-180;x<1256;x+=110) c.fillRect(x,-200,50,1120);
    if(x1>x0){ c.fillStyle='#b07040'; c.strokeStyle='#6b4420'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,yE,x1-x0,18,4); c.fill(); c.stroke();
      const T=['#4dabf7','#f06595','#94d82d','#ffa94d','#9775fa','#20c997','#ff8787','#ffd43b']; let k=0; for(let x=x0+14;x+104<x1;x+=118){ const h=62; c.fillStyle=T[k%8]; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(x,yE-h,104,h,10); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x+12,yE-h/2,9,h/2-5,0,0,7); c.fill(); c.stroke(); k++; } }
    c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,yT,1456,900,8); c.fill(); c.stroke(); c.fillStyle='#c4925f'; c.fillRect(-200,yT+22,1456,8); }
  /* la machine à coudre, posée sur la table : (x, yBas) = le milieu du socle */
  function machineRE(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineWidth=5; c.strokeStyle='#495057';
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0,2,170,14,0,0,7); c.fill();
    c.fillStyle='#dee2e6'; c.beginPath(); c.roundRect(-160,-42,320,42,10); c.fill(); c.stroke();
    c.fillStyle='#f06595'; c.beginPath(); c.moveTo(120,-42); c.lineTo(120,-206); c.quadraticCurveTo(120,-236,90,-236); c.lineTo(-128,-236); c.quadraticCurveTo(-152,-236,-152,-210); c.lineTo(-152,-150); c.lineTo(-98,-150); c.lineTo(-98,-184); c.lineTo(66,-184); c.lineTo(66,-42); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-136,-150); c.lineTo(-136,-92); c.stroke(); c.fillStyle='#868e96'; c.fillRect(-146,-96,22,8);
    c.fillStyle='#adb5bd'; c.beginPath(); c.arc(128,-150,30,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(128,-150,8,0,7); c.stroke();
    c.fillStyle='#fff'; c.fillRect(-10,-272,10,36); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-24,-266,38,26,6); c.fill(); c.stroke(); c.restore(); }
  /* Hélène, la couturière : un mètre ruban jaune autour du cou */
  function heleneRE(c,x,yBas,s,bras=.2){ personneGS(c,x,yBas,s,{haut:'#9c36b5',tablier:false,cheveux:'#5c2e0e',peau:'#e0a370',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#ffd43b'; c.strokeStyle='#a07800'; c.lineWidth=3; c.beginPath(); c.moveTo(-34,-292); c.quadraticCurveTo(0,-276,34,-292); c.lineTo(34,-280); c.quadraticCurveTo(0,-264,-34,-280); c.closePath(); c.fill(); c.stroke();
    for(const [a,L] of [[-30,108],[18,86]]){ c.beginPath(); c.roundRect(a,-288,13,L,3); c.fill(); c.stroke(); c.strokeStyle='#495057'; c.lineWidth=2; for(let y=-276;y<-288+L-6;y+=12){ c.beginPath(); c.moveTo(a+1,y); c.lineTo(a+7,y); c.stroke(); } c.strokeStyle='#a07800'; c.lineWidth=3; }
    c.restore(); }
  /* la boîte à boutons de la scène (une case par couleur) ; lum(i), ombre(i) pour chaque bouton */
  function boiteRE(c,{lum=()=>0,ombre=()=>0,halo=0}={}){ const {x,y,w,h}=BOX; lueurRE(c,x-16,y-18,w+32,h+30,30,halo);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x+w/2,y+h+6,w*.52,16,0,0,7); c.fill();
    c.fillStyle='#b07040'; c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,18); c.fill(); c.stroke();
    c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(x+16,y+16,w-32,h-32,10); c.fill(); c.stroke();
    c.fillStyle='#b07040'; for(const k of CLOIS){ c.beginPath(); c.roundRect(k-7,y+10,14,h-20,5); c.fill(); c.stroke(); }
    POS1.forEach(([bx,k],i)=>boutonRE(c,bx,YB,RB,k,{l:lum(i),ombre:ombre(i),h:13})); }
  /* la petite boîte des « ce que tu as appris » : une rangée par couleur (rouges, bleu, jaunes) */
  function boitePetiteRE(c,cx,cy,{lum=()=>0,ombre=()=>0,halo=0}={}){ lueurRE(c,cx-161,cy-167,322,334,26,halo);
    c.fillStyle='#b07040'; c.strokeStyle='#6b4420'; c.lineWidth=6; c.beginPath(); c.roundRect(cx-150,cy-156,300,312,18); c.fill(); c.stroke();
    c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(cx-136,cy-142,272,284,10); c.fill(); c.stroke(); c.fillStyle='#b07040'; for(const dy of [-50,50]){ c.beginPath(); c.roundRect(cx-140,cy+dy-6,280,12,5); c.fill(); c.stroke(); }
    const P=[[-82,-98,'rouge'],[0,-98,'rouge'],[82,-98,'rouge'],[0,0,'bleu'],[-44,98,'jaune'],[44,98,'jaune']];
    P.forEach(([dx,dy,k],i)=>boutonRE(c,cx+dx,cy+dy,30,k,{l:lum(i),ombre:ombre(i),h:7})); }
  /* la robe sur son mannequin : f(i) = lueur des boutons de devant, g(j) = des manches ; o(j) = manche dans l'ombre */
  function robeRE(c,{lf=()=>0,lm=()=>0,om=()=>0}={}){ const x=RX; c.save(); c.translate(0,DYR);
    c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(x-7,560,14,140,4); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,702,96,14,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#e9d8c4'; c.strokeStyle='#8a6a4a'; c.beginPath(); c.roundRect(x-26,70,52,60,14); c.fill(); c.stroke(); c.beginPath(); c.ellipse(x,70,30,14,0,0,7); c.fill(); c.stroke();
    const R='#f783ac', RB2='#a61e4d'; c.fillStyle=R; c.strokeStyle=RB2; c.lineWidth=6;
    for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*70,150); c.quadraticCurveTo(x+s*150,140,x+s*214,178); c.lineTo(x+s*196,272); c.quadraticCurveTo(x+s*140,262,x+s*82,272); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(x-34,126); c.quadraticCurveTo(x,150,x+34,126); c.lineTo(x+92,160); c.lineTo(x+80,380); c.quadraticCurveTo(x+150,470,x+196,580); c.quadraticCurveTo(x,610,x-196,580); c.quadraticCurveTo(x-150,470,x-80,380); c.lineTo(x-92,160); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#d6336c'; c.lineWidth=8; c.beginPath(); c.moveTo(x-80,382); c.quadraticCurveTo(x,398,x+80,382); c.stroke();
    FRONT.forEach(([bx,by],i)=>boutonRE(c,bx,by,RR,'bleu',{l:lf(i)})); MANCHES.forEach(([bx,by],j)=>boutonRE(c,bx,by,RR,'bleu',{l:lm(j),ombre:om(j)})); c.restore(); }
  /* la bulle de points (aucun nombre dit) : les six couleurs de la boîte */
  function pointsRE(c,x,y,r,z=1){ if(z<=0) return; c.save(); c.translate(x,y); c.scale(z,z); c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=7; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
    [[-.42,-.3,'rouge'],[0,-.3,'rouge'],[.42,-.3,'rouge'],[-.42,.32,'bleu'],[0,.32,'jaune'],[.42,.32,'jaune']].forEach(([a,b,k])=>{ c.fillStyle=COUL[k]; c.strokeStyle=BORD[k]; c.lineWidth=3; c.beginPath(); c.arc(a*r,b*r,r*.17,0,7); c.fill(); c.stroke(); }); c.restore(); }
  const doigtRE=(c,x,y,s=1.1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const carteRE=(c,x,y,w,h,z)=>{ c.fillStyle='rgba(255,255,255,.75)'; c.strokeStyle='#e6a6c0'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,26); c.fill(); c.stroke(); };

  /* le comptoir seul, redessiné devant Hélène : elle se tient derrière la table */
  function comptoirRE(c,yT){ c.fillStyle='#d4a373'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,yT,1456,900,8); c.fill(); c.stroke(); c.fillStyle='#c4925f'; c.fillRect(-200,yT+22,1456,8); }
  /* sur la carte, un vrai petit bouton à quatre trous à la place du repère ⊙ (rouge) ou ⊚ (bleu) */
  const btnSvgRE=k=>`<svg width="0.95em" height="0.95em" viewBox="-60 -60 120 120" style="vertical-align:-0.12em"><circle r="54" fill="${COUL[k]}" stroke="${BORD[k]}" stroke-width="8"/><circle r="37" fill="none" stroke="${BORD[k]}" stroke-width="5"/>${[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>`<circle cx="${a*12}" cy="${b*12}" r="6.5" fill="${BORD[k]}"/>`).join('')}</svg>`;
  /* Q1 : on compte toutes les couleurs, donc trois petits boutons vert, rouge, blanc, bien séparés */
  const troisBtnRE=()=>`<svg width="3em" height="0.9em" viewBox="-26 -26 172 52" style="vertical-align:-0.1em">${['vert','rouge','blanc'].map((k,i)=>`<g transform="translate(${i*60} 0) scale(.4)"><circle r="54" fill="${COUL[k]}" stroke="${BORD[k]}" stroke-width="10"/>${[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>`<circle cx="${a*15}" cy="${b*15}" r="8" fill="${BORD[k]}"/>`).join('')}</g>`).join('')}</svg>`;
  function boutonCarteRE(){ if(typeof document==='undefined') return; document.querySelectorAll('#cq .mot').forEach(sp=>{ const t=sp.textContent, k=t[0]==='⊙'?'multi':t[0]==='⊚'?'bleu':null; if(k) sp.innerHTML=(k==='multi'?troisBtnRE():btnSvgRE(k))+t.slice(1).replace(/ /g,'&nbsp;'); }); }
  function dessiner(T){ const c=tab.c; tab.effacer(); boutonCarteRE();
    /* ---- ce que tu as appris : trois dessins, sans texte ---- */
    if(T>=ap){ atelierRE(c,640,{x1:-300}); const X=[178,528,878], Y=370, YC=456, z=i=>douxE(entreE(T,ap-.25+i*.15,ap+.15+i*.15));
      X.forEach((x,i)=>{ const u=z(i); if(u<=0) return; c.save(); c.translate(x,Y); c.scale(u,u); c.translate(-x,-Y); carteRE(c,x,Y,336,520);
        if(i===0){ const on=T>=tAc-.2&&T<tAco-.2; boitePetiteRE(c,x,YC,{lum:j=>j<3&&on?1:0}); if(on) doigtRE(c,x+82,YC-98-36,.78); }
        if(i===1){ const on=T>=tAco-.2&&T<tAo-.2; boitePetiteRE(c,x,YC,{lum:()=>on?.9:0,halo:on?.8:0}); pointsRE(c,x,204,62); }
        if(i===2){ const on=T>=tAo-.2; boitePetiteRE(c,x,YC,{lum:j=>on&&j<4?.7:0,ombre:j=>j>=4?1:0}); oublieRE(c,x,YC+98,92,1,40); }
        c.restore(); });
      tab.maj(); return; }
    /* ---- question 2 et sa réponse : la robe ---- */
    if(T>=q2){ const enR=T>=r2; atelierRE(c,676,{x1:-300});
      let lf=()=>0, lm=()=>0, om=()=>0, val=0, gris=false;
      if(!enR){ lf=()=>T>=tQ2_4-.1&&T<tQ2_u1-.1?.9:0; lm=j=>j===0?(T>=tQ2_u1-.1&&T<tQ2_et-.1?.9:0):(T>=tQ2_et-.1&&T<tCombQ2-.2?.9:0); }
      else if(T<tSixF){ val=T<tQuatreR?0:4+nbDitGS(T,R2); lf=()=>T>=tQuatreR-.1?(T<tCette-.2?1:.35):0; lm=j=>j===0?(T>=tCette-.1?(T<tAutre-.2?1:.35):0):(T>=tAutre-.1?1:0); }
      else if(T<tQuatreF){ val=6; lf=()=>.9; lm=()=>.9; }
      else if(T<tCinqF2){ val=4; gris=true; lf=()=>.9; om=()=>.6; }
      else { val=5; gris=true; lf=()=>.9; lm=j=>j===0?.9:0; om=j=>j===1?.7:0; }
      robeRE(c,{lf,lm,om}); if(enR&&T>=tCinqF2) oublieRE(c,MANCHES[1][0],MANCHES[1][1]+DYR,RR+13,1);
      
      if(!enR&&T>=tCombQ2) demandeCT(c,...BR,zoomB(T,tCombQ2,.4));
      if(val){ const t0=gris?(val===4?tQuatreF:tCinqF2):(val===4?tQuatreR:val===6&&T>=tSixF?tSixF:R2[val-5]); bulleNbGS(c,BR[0],BR[1],val,{r:BR[2],z:zoomB(T,t0,.4),lueur:val===6?1:0,coul:gris?GRIS:'#1c7ed6'}); if(gris&&val===4) croixRE(c,BR[0],BR[1],52,zoom(T,tQuatreF+.5,.4)); if(gris&&val===5) croixRE(c,BR[0],BR[1],52,zoom(T,tCinqF2+.5,.4)); }
      if(enR&&val) mainsCT(c,BR[0],624,val,.95,gris?GRIS:'#1c7ed6'); else if(!enR&&T>=tDoigts2-.2) mainsCT(c,BR[0],624,0,.95);
      tab.maj(); return; }
    /* ---- question 1 et sa réponse : les boutons sur le tissu ---- */
    if(T>=q1){ const enR=T>=r1; atelierRE(c,275,{x1:-300}); c.fillStyle='#1f2a44'; c.strokeStyle='#0f1626'; c.lineWidth=5; c.beginPath(); c.roundRect(-150,290,920,212,20); c.fill(); c.stroke(); c.strokeStyle='rgba(255,255,255,.25)'; c.setLineDash([10,9]); c.beginPath(); c.roundRect(-134,304,888,184,14); c.stroke(); c.setLineDash([]);
      let lum=()=>0, omb=()=>0, val=0, gris=false;
      if(!enR) lum=i=>i<2?(T>=tV1-.1&&T<tR1q-.1?.9:0):i<5?(T>=tR1q-.1&&T<tEt1-.1?.9:0):(T>=tB1-.1&&T<tCombQ1-.2?.9:0);
      else if(T<tSeptF){ const n=nbDitGS(T,R1); val=T<tDeuxR?0:2+n;
        lum=i=>i<2?(T>=tDeuxR-.1?(T<tRougesR-.4?1:.35):0):(i-2===n-1?1:i-2<n-1?.35:(i<5&&T>=tRougesR-.2&&n===0?.6:i>=5&&T>=tBlancsR-.2&&n===3?.6:0)); }
      else if(T<tCinqF){ val=7; lum=()=>.9; }
      else if(T<tHuitF){ val=5; gris=true; lum=i=>i<5?.8:0; omb=i=>i>=5?.75:0; }
      else { val=8; gris=true; const p=T>=tDeuxF-.9&&T<tDeuxF+.9?(Math.sin((T-tDeuxF+.9)*Math.PI*2/0.9)>0?1:.2):0; lum=i=>i===3?p:0; }
      POSQ.forEach(([x,k],i)=>boutonRE(c,x,YQ,RQ,k,{l:lum(i),ombre:omb(i)}));
      if(enR&&T>=tCinqF&&T<tHuitF){ oublieRE(c,POSQ[5][0],YQ,RQ+8,1); oublieRE(c,POSQ[6][0],YQ,RQ+8,1); }
      if(!enR&&T>=tCombQ1) demandeCT(c,...BQ,zoomB(T,tCombQ1,.4));
      if(val){ const t0=gris?(val===5?tCinqF:tHuitF):(val===7&&T>=tSeptF?tSeptF:val===2?tDeuxR:R1[val-3]); bulleNbGS(c,BQ[0],BQ[1],val,{r:BQ[2],z:zoomB(T,t0,.4),lueur:val===7&&!gris?1:0,coul:gris?GRIS:'#1c7ed6'}); if(gris) croixRE(c,BQ[0],BQ[1],52,zoom(T,t0+.5,.4)); }
      if(enR&&val) mainsCT(c,BQ[0],644,val,1,gris?GRIS:'#1c7ed6'); else if(!enR&&T>=tDoigts1-.2) mainsCT(c,BQ[0],644,0,1);
      tab.maj(); return; }
    /* ---- 02 : le piège (les jaunes oubliés) ---- */
    if(T>=s2){ atelierRE(c,640,{x1:-300});
      const o=T<tToutes-.1?douxE(entreE(T,tOub,tOub+.6)):1-douxE(entreE(T,tToutes-.1,tToutes+.4)), tout=T>=tToutes-.1;
      boiteRE(c,{lum:i=>tout?.9:(T>=tQ4-.1&&i<4?.6:0),ombre:i=>i>=4?o:0,halo:tout?.7:0});
      if(T<tOub) bulleNbGS(c,...BUL.slice(0,2),6,{r:BUL[2]});
      else if(T>=tQ4&&!tout){ bulleNbGS(c,...BUL.slice(0,2),4,{r:BUL[2],z:zoomB(T,tQ4,.4),coul:GRIS}); croixRE(c,BUL[0],BUL[1],58,zoom(T,tQ4+.45,.4)); }
      else if(tout) bulleNbGS(c,...BUL.slice(0,2),6,{r:BUL[2],z:zoomB(T,tToutes-.1,.4),lueur:1});
      tab.maj(); return; }
    /* ---- 01 : les trois couleurs de la boîte ; je compte les rouges et je continue ---- */
    if(T>=s1){ atelierRE(c,640,{x1:-300}); const n=nbDitGS(T,D1), fini=T>=tSix-.1;
      const lum=i=>{ if(fini) return .9; if(n) return i===n-1?1:i<n-1?.35:0;
        if(T>=tRouges2-.3) return i<3?.7:0;
        if(T<tComb1-.2){ if(i<3) return T>=tTroisD-.1&&T<tUnD-.1?.9:0; if(i===3) return T>=tUnD-.1&&T<tDeuxD-.1?.9:0; return T>=tDeuxD-.1?.9:0; } return 0; };
      boiteRE(c,{lum,halo:fini?.75:0});
      for(let k=0;k<6;k++){ const a=D1[k]-.75, b=k<5?D1[k+1]-.75:tSix-.2; if(T>=a&&T<b) doigtRE(c,POS1[k][0]+4,YB-RB-18,1.1); }
      if(n) bulleNbGS(c,...BUL.slice(0,2),n,{r:BUL[2],z:zoomB(T,fini?tSix-.1:D1[n-1],.4),lueur:fini||n===6?1:0});
      tab.maj(); return; }
    /* ---- l'accroche : l'atelier, la machine, Hélène et sa boîte à boutons ---- */
    atelierRE(c,560,{x0:30,x1:560}); machineRE(c,170,560,1.05); heleneRE(c,925,729,1.4,T>=tCout&&T<tRobes+1?.6:.2); comptoirRE(c,560);
    { const l=T>=tBout0-.1?.9:0; c.save(); c.translate(680,531); c.scale(.23,.23); c.translate(-528,-510); boiteRE(c,{lum:()=>l}); c.restore(); }
    if(T>=tRobes-.1){ c.save(); c.translate(455,425); c.scale(.42,.42); c.translate(-RX,-380+22); robeRE(c); c.restore(); }
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:2,phrase:phraseCT(`⊙ ${E}`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('✋',[tDoigts1]),
      choix:[[mainsSvgGS(5),mq1('cinq')],[mainsSvgGS(8),mq1('huit')],[mainsSvgGS(7),mq1('sept')]],reponse:phraseCT(`⊙${NBSP}${NBSP}7`,[R1[4]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:0,phrase:phraseCT(`⊚ ${E}`,[tCombQ2,tCombQ2+.6]),pause:phraseCT('✋',[tDoigts2]),
      choix:[[mainsSvgGS(6),mq2('six')],[mainsSvgGS(4),mq2('quatre',2)],[mainsSvgGS(5),mq2('cinq')]],reponse:phraseCT(`⊚${NBSP}${NBSP}6`,[R2[1]])})];
  /* la miniature : la boîte à boutons de trois couleurs, sans bulle ni réponse */
  const bt=(x,y,k)=>`<g transform="translate(${x} ${y})"><circle r="54" fill="${COUL[k]}" stroke="${BORD[k]}" stroke-width="7"/><circle r="37" fill="none" stroke="${BORD[k]}" stroke-width="4"/>${[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>`<circle cx="${a*11}" cy="${b*11}" r="6" fill="${BORD[k]}"/>`).join('')}</g>`;
  miniPaysageGS(outils,s1+3,`<span style="font-size:.88em">Combien${NBSP}en tout${NBSP}?</span><div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#fff0f6"/><rect x="30" y="110" width="940" height="300" rx="26" fill="#b07040" stroke="#6b4420" stroke-width="8"/><rect x="52" y="132" width="896" height="256" rx="14" fill="#fff4e6" stroke="#6b4420" stroke-width="6"/><rect x="478" y="122" width="18" height="276" rx="6" fill="#b07040" stroke="#6b4420" stroke-width="5"/><rect x="646" y="122" width="18" height="276" rx="6" fill="#b07040" stroke="#6b4420" stroke-width="5"/>${bt(127,260,'rouge')+bt(262,260,'rouge')+bt(397,260,'rouge')+bt(571,260,'bleu')+bt(738,260,'jaune')+bt(875,260,'jaune')}</svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  /* Pendant une question et sa réponse, la caméra s'approche : Ti Margo est hors champ ; visible à gauche de la carte : x de -95 à 730 */
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les boutons de la couturière',ceinture:0,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
