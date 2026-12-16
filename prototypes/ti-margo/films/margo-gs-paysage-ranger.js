/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 09 : « Les paniers de l'agricultrice » (notion « Comparer des quantités »,
   micro gs_quantite_ranger), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-ranger-paysage.json.
   Claire, agricultrice, trois paniers de tomates (4, 2, 5) : je compte chaque panier (une bulle au-dessus de chacun),
   je les range 2, 4, 5 ; les tomates en rangées l'une sous l'autre font un escalier.
   Q1 : quel panier en premier ? rouge 6, bleu 1, vert 3 → B. Q2 : 2 courgettes, place vide, 7 courgettes ; quelle cagette
   au milieu ? jaune 5, violette 9, orange 1 → A. Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   Pendant une question, la carte est à droite : on dessine à GAUCHE (x < 470).
   ============================================================ */

FILMS['ranger']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':14.425,'01-compter':33.63,'02-ranger':18.465,'03-escalier':9.305,'04-question':20.485,'04b-reponse':36.27,
    '05-question':22.135,'05b-reponse':27.87,'06-appris':10.6,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-compter':1.2,'02-ranger':1.2,'03-escalier':1.4,
    '04-question':10.4,'04b-reponse':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,cpt,ran,esc,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#titre{font-size:52px;} #carte .choix{font-size:60px!important;min-height:100px;line-height:1.08;} #carte .q{font-size:72px!important;line-height:1.12;} #carte #pause{font-size:64px;}'; document.head.append(css);

  const compte=(mf,mots,rangs,e0)=>{ const d=mots.map((w,k)=>mf(w,rangs[k])); return [d,d.map((t,k)=>k===0?t-.55:mf('encore',e0+k-1))]; };
  const NF=['une','deux','trois','quatre','cinq','six'];
  const m0=(w,k=1)=>mot('00-accroche',w,k), tChamp0=m0('champ'), tClaire0=m0('Claire'), tAgri0=m0('agricultrice'), tTomates0=m0('tomates'), tPaniers0=m0('paniers');
  const m1=(w,k=1)=>mot('01-compter',w,k), tPaniers1=m1('paniers');
  /* panier 1 (4 tomates), panier 2 (2), panier 3 (5) ; « Claire a trois paniers » prend le premier « trois » */
  const [d1,t1]=compte(m1,NF.slice(0,4),[1,1,2,1],1), [d2,t2]=compte(m1,NF.slice(0,2),[5,2],4), [d3,t3]=compte(m1,NF.slice(0,5),[7,3,3,2,1],5);
  const m2=(w,k=1)=>mot('02-ranger',w,k), tDeux2=m2('deux'), tQuatre2=m2('quatre'), tCinq2=m2('cinq'), tDeuxB2=m2('deux',2), tQuatreB2=m2('quatre',2), tCinqB2=m2('cinq',2), tRanges2=m2('rangés');
  const m3=(w,k=1)=>mot('03-escalier',w,k), tMets3=m3('mets'), tGrandit3=m3('grandit'), tEscalier3=m3('escalier');
  const mq1=(w,k=1)=>mot('04-question',w,k), tQuelQ1=mq1('Quel'), tPremierQ1=mq1('premier'), tMontreQ1=mq1('Montre-le');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), tUneF1=mr1('Une',11), tPremier1=mr1('premier'), tMoins1=mr1('moins');
  const [dB,tB]=[[mr1('une',1)],[mr1('une',1)-.55]], [dV,tV]=compte(mr1,NF.slice(0,3),[2,1,1],1), [dR,tR]=compte(mr1,NF,[5,2,2,1,1,1],3);
  const mq2=(w,k=1)=>mot('05-question',w,k), tDeuxQ2=mq2('deux'), tVideQ2=mq2('vide'), tSeptQ2=mq2('sept'), tQuelleQ2=mq2('Quelle'), tMilieuQ2=mq2('milieu'), tCompteQ2=mq2('Compte');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tA2=mr2('A'), tDeuxR2=mr2('deux',2), tCinqR2=mr2('cinq',2), tSeptR2=mr2('sept'), tMilieu2=mr2('milieu'), tViolette2=mr2('violette'), tNeuf2=mr2('neuf'), tOrange2=mr2('Lorange'), tUneSeule2=mr2('une',6);
  const [dJ,tJ]=compte(mr2,NF.slice(0,5),[1,1,1,1,1],1);
  const mA=(w,k=1)=>mot('06-appris',w,k), tRangerA=mA('ranger'), tMoinsA=mA('moins'), tPlusA=mA('plus');
  const finTitre=tChamp0-.1;

  /* ---------- dessins locaux (suffixe RA) ---------- */
  const halo=(c,x,y,rx,ry,l)=>{ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); };
  function champRA(c,{sol=560,plants=true}={}){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,80,50,0,7); c.fill();
    c.fillStyle='#d8f5a2'; c.fillRect(-200,sol-120,1456,140); c.fillStyle='#c08552'; c.fillRect(-200,sol,1456,600);
    c.strokeStyle='rgba(92,51,23,.35)'; c.lineWidth=5; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-200,sol+30+k*50); c.lineTo(1256,sol+30+k*50); c.stroke(); }
    if(plants) for(let x=40;x<1080;x+=120){ c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(x,sol); c.lineTo(x,sol-110); c.stroke();
      c.fillStyle='#40c057'; for(const [dx,dy] of [[-18,-60],[18,-80],[-14,-100]]){ c.beginPath(); c.ellipse(x+dx,sol+dy,16,8,dx>0?.5:-.5,0,7); c.fill(); }
      c.fillStyle='#fa5252'; c.beginPath(); c.arc(x+10,sol-50,10,0,7); c.arc(x-12,sol-74,9,0,7); c.fill(); } }
  function tomateRA(c,x,y,r=20,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r*1.55,0,7); c.fill(); }
    const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#ffa8a8'); g.addColorStop(1,'#e03131');
    c.fillStyle=g; c.strokeStyle='#a61e1e'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.fillStyle='#2f9e44'; for(let k=0;k<5;k++){ const a=k*1.2566-Math.PI/2; c.beginPath(); c.ellipse(x+Math.cos(a)*r*.3,y-r*.85+Math.sin(a)*r*.18,r*.26,r*.1,a,0,7); c.fill(); } }
  /* les places des tomates sur un panier : (x, yH) = le milieu du bord ; rangées de 3 au plus, de bas en haut */
  const placesRA=(x,yH,n,r=20)=>{ const P=[]; const R=n<=3?[n]:n<=5?[3,n-3]:[3,2,1]; let k=0;
    R.forEach((m,rang)=>{ for(let i=0;i<m&&k<n;i++,k++) P.push([x+(i-(m-1)/2)*r*2.1,yH-r*.6-rang*r*1.65]); }); return P; };
  function panierRA(c,x,yBas,w,coul,n,{lueur=0,lueurT=()=>0}={}){ const h=w*.45, yH=yBas-h;
    halo(c,x,yH,w*.75,h+30,lueur);
    c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.arc(x,yH,w*.42,Math.PI,0); c.stroke();
    placesRA(x,yH+6,n).forEach(([px,py],i)=>tomateRA(c,px,py,20,{lueur:lueurT(i)}));
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yH); c.lineTo(x+w/2,yH); c.lineTo(x+w*.38,yBas); c.lineTo(x-w*.38,yBas); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(let k=1;k<3;k++){ c.beginPath(); c.moveTo(x-w/2+k*w*.04,yH+k*h/3); c.lineTo(x+w/2-k*w*.04,yH+k*h/3); c.stroke(); } }
  function courgetteRA(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); halo(c,0,0,46,18,lueur);
    c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e20'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,0,36,10,0,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(-26,-5,40,3); c.fillStyle='#8a5a2b'; c.fillRect(34,-3,8,6); c.restore(); }
  /* une cagette de n courgettes : (x, yBas), largeur w ; les courgettes en couches de 3 */
  function cagetteRA(c,x,yBas,w,coul,n,{lueur=0,vide=false,lueurC=()=>0}={}){ const h=w*.42;
    halo(c,x,yBas-h,w*.75,h+40,lueur);
    if(vide){ c.strokeStyle='#868e96'; c.lineWidth=5; c.setLineDash([12,9]); c.strokeRect(x-w/2,yBas-h,w,h); c.setLineDash([]); return; }
    const parC=3, s=w/150; for(let k=0;k<n;k++){ const couche=Math.floor(k/parC), i=k%parC; courgetteRA(c,x+(i-1)*w*.28,yBas-h-8-couche*17*s,s*.9,{lueur:lueurC(k)}); }
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,6); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-w/2,yBas-h/2); c.lineTo(x+w/2,yBas-h/2); c.stroke(); }
  const flecheRA=(c,x0,y0,x1,y1,u=1)=>{ if(u<=0) return; const xe=x0+(x1-x0)*Math.min(1,u), ye=y0+(y1-y0)*Math.min(1,u);
    c.strokeStyle='#e8590c'; c.fillStyle='#e8590c'; c.lineWidth=6; c.setLineDash([12,9]); c.beginPath(); c.moveTo(x0,y0); c.lineTo(xe,ye); c.stroke(); c.setLineDash([]);
    if(u>=1){ const a=Math.atan2(y1-y0,x1-x0); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x1-22*Math.cos(a-.5),y1-22*Math.sin(a-.5)); c.lineTo(x1-22*Math.cos(a+.5),y1-22*Math.sin(a+.5)); c.closePath(); c.fill(); } };
  function chapeauRA(c,x,y,s=1){ c.fillStyle='#ffe066'; c.strokeStyle='#c49a00'; c.lineWidth=3; c.beginPath(); c.ellipse(x,y,80*s,18*s,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(x-40*s,y-44*s,80*s,44*s,[22*s,22*s,4,4]); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.fillRect(x-40*s,y-14*s,80*s,9*s); }

  /* ---------- les scènes ---------- */
  /* trois paniers en vrac (4, 2, 5), puis rangés 2, 4, 5 */
  const PN=[{n:4,coul:'#e8a33d',p:[230,560],fin:[528,600],d:d1,t:t1},{n:2,coul:'#e8a33d',p:[540,620],fin:[210,600],d:d2,t:t2},{n:5,coul:'#e8a33d',p:[850,540],fin:[846,600],d:d3,t:t3}];
  const tGlisse=[tQuatre2,tDeux2,tCinq2];
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : trois paniers rangés ; l'escalier ; une place vide au milieu */
      champRA(c,{plants:false});
      if(T>=tRangerA) [[90,2],[210,4],[340,5]].forEach(([x,n])=>panierRA(c,x,330,110,'#e8a33d',n));
      if(T>=tMoinsA) [2,4,5].forEach((n,j)=>{ for(let i=0;i<n;i++) tomateRA(c,470+i*44,420+j*52,18); });
      if(T>=tPlusA){ cagetteRA(c,520,700,110,'#fab005',2); cagetteRA(c,660,700,110,'#fab005',0,{vide:true}); cagetteRA(c,800,700,110,'#fab005',7); }
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=esc){ /* 03 : les tomates de chaque panier en rangées, l'une sous l'autre : un escalier */
      champRA(c,{plants:false,sol:600});
      [2,4,5].forEach((n,j)=>{ const y=250+j*130, tj=tMets3+j*.5; panierRA(c,130,y+40,110,'#e8a33d',0);
        for(let i=0;i<n;i++){ const u=douxE(entreE(T,tj+i*.12,tj+i*.12+.6)); if(u>0) tomateRA(c,130+(260+i*120-130)*u,y-20*(1-u),40*Math.min(1,u)+0.01,{lueur:T>=tGrandit3&&T<tEscalier3+.5&&j===Math.min(2,Math.floor((T-tGrandit3)/.6))?1:0}); } });
      if(T>=tEscalier3){ const u=entreE(T,tEscalier3,tEscalier3+1); c.strokeStyle='#e8590c'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath();
        const P=[[210,300],[420,300],[420,430],[660,430],[660,560],[780,560],[780,620]]; c.moveTo(...P[0]); for(let k=1;k<P.length&&k<=Math.ceil(u*(P.length-1));k++) c.lineTo(...P[k]); c.stroke(); c.setLineDash([]); }
      tab.maj(); return; }
    if(T>=cpt){ /* 01-02 : je compte chaque panier ; puis je les range : 2, puis 4, puis 5 */
      champRA(c);
      const enR=T>=ran;
      PN.forEach((P,i)=>{ const u=enR?douxE(entreE(T,tGlisse[i]-.3,tGlisse[i]+.8)):0, x=P.p[0]+(P.fin[0]-P.p[0])*u, y=P.p[1]+(P.fin[1]-P.p[1])*u;
        const lb=enR&&((i===1&&T>=tDeuxB2&&T<tQuatreB2)||(i===0&&T>=tQuatreB2&&T<tCinqB2)||(i===2&&T>=tCinqB2&&T<tRanges2))?1:0;
        panierRA(c,x,y,170,P.coul,P.n,{lueur:enR&&T>=tRanges2?.5:0,lueurT:k=>!enR&&T>=P.d[k]?.45:0});
        if(!enR){ const pl=placesRA(x,y-170*.45+6,P.n); P.t.forEach((tt,k)=>{ if(T>=tt-.05&&T<tt+.55) mainToucheGS(c,pl[k][0]+4,pl[k][1]-18,.8); }); }
        const n=enR?P.n:nbDitGS(T,P.d); if(n) bulleNbGS(c,x,y-205,n,{r:52,z:enR?1:zoom(T,P.d[n-1],.45),lueur:lb}); });
      tab.maj(); return; }
    /* l'accroche : le champ de tomates, Claire et ses trois paniers */
    champRA(c);
    if(T>=tClaire0){ personneGS(c,850,660,1.05,{haut:'#f08c00',tablier:false,cheveux:'#a0522d',peau:'#e0a370',bras:T>=tAgri0&&T<tAgri0+1.6?.6:0}); chapeauRA(c,850,660-335*1.05-30,1.05);
      c.fillStyle='#2b8a3e'; c.fillRect(818,640,26,22); c.fillRect(856,640,26,22); }
    if(T>=tPaniers0) [[220,4],[420,2],[620,5]].forEach(([x,n],i)=>panierRA(c,x,650,150,'#e8a33d',n));
    else if(T>=tTomates0) panierRA(c,620,650,150,'#e8a33d',3);
    tab.maj();
  }
  /* Q1 (x < 470) : trois paniers en vrac : rouge (6), bleu (1), vert (3) ; la réponse les range bleu, vert, rouge */
  const P1=[{n:6,coul:'#e03131',p:[120,330],fin:[385,650],d:dR,t:tR},{n:1,coul:'#1c7ed6',p:[360,300],fin:[85,650],d:dB,t:tB},{n:3,coul:'#2f9e44',p:[250,620],fin:[235,650],d:dV,t:tV}];
  function question1(c,T){ const enR=T>=r1; champRA(c,{sol:700,plants:false});
    const u=enR?douxE(entreE(T,tUneF1-.2,tPremier1)):0;
    P1.forEach((P,i)=>{ const x=P.p[0]+(P.fin[0]-P.p[0])*u, y=P.p[1]+(P.fin[1]-P.p[1])*u;
      panierRA(c,x,y,140,P.coul,P.n,{lueur:enR&&i===1&&T>=tB1?(T>=tPremier1?1:.6):0,lueurT:k=>enR&&T>=P.d[k]&&T<tUneF1?.45:0});
      if(!enR) return;
      const pl=placesRA(x,y-140*.45+6,P.n); P.t.forEach((tt,k)=>{ if(T>=tt-.05&&T<tt+.55&&u===0) mainToucheGS(c,pl[k][0]+4,pl[k][1]-18,.75); });
      const n=nbDitGS(T,P.d); if(n) bulleNbGS(c,x,y-205,n,{r:42,z:zoom(T,P.d[n-1],.45),lueur:T>=tUneF1?1:0}); }); }
  /* Q2 (x < 470) : deux cagettes rangées, la place vide au milieu ; trois cagettes en bas : jaune (5), violette (9), orange (1) */
  function question2(c,T){ const enR=T>=r2; champRA(c,{sol:700,plants:false});
    const W=120, yH=350;
    cagetteRA(c,80,yH,W,'#a0663a',2,{lueur:enR&&T>=tDeuxR2&&T<tCinqR2?1:0}); cagetteRA(c,380,yH,W,'#a0663a',7,{lueur:enR&&T>=tSeptR2&&T<tMilieu2?1:0});
    if(T>=tDeuxQ2) bulleNbGS(c,80,180,2,{r:44,z:zoom(T,tDeuxQ2,.45),lueur:enR&&T>=tDeuxR2&&T<tCinqR2?1:0});
    if(T>=tSeptQ2) bulleNbGS(c,380,180,7,{r:44,z:zoom(T,tSeptQ2,.45),lueur:enR&&T>=tSeptR2&&T<tMilieu2?1:0});
    const glisse=enR?douxE(entreE(T,tCinqR2-.3,tCinqR2+.8)):0;
    if(T>=tVideQ2&&glisse<1) cagetteRA(c,230,yH,W,'',0,{vide:true});
    const BAS=[[90,'#fab005',5],[240,'#9775fa',9],[390,'#f76707',1]];
    BAS.forEach(([x,k,n],i)=>{ let px=x, py=660;
      if(i===0){ px=x+(230-x)*glisse; py=660+(yH-660)*glisse; }
      const l=!enR?0:i===0?(T>=tA2&&T<tViolette2?1:0):i===1?(T>=tViolette2&&T<tOrange2?1:0):(T>=tOrange2?1:0);
      cagetteRA(c,px,py,W,k,n,{lueur:l,lueurC:j=>enR&&i===0&&T>=dJ[j]&&T<tCinqR2?.5:0});
      if(enR&&i===0&&glisse===0) tJ.forEach((tt,j)=>{ if(T>=tt-.05&&T<tt+.55){ const couche=Math.floor(j/3), ii=j%3; mainToucheGS(c,px+(ii-1)*W*.28+4,py-W*.42-8-couche*14-18,.7); } });
      if(enR&&i===0){ const n=nbDitGS(T,dJ); if(n) bulleNbGS(c,px,py-130,n,{r:42,z:zoom(T,dJ[n-1],.45),lueur:T>=tCinqR2&&T<tSeptR2+.3?1:0}); } });
    if(enR&&T>=tNeuf2) bulleNbGS(c,240,490,9,{r:40,z:zoom(T,tNeuf2,.45)});
    if(enR&&T>=tViolette2) flecheRA(c,290,600,450,400,entreE(T,tViolette2,tViolette2+.8));
    if(enR&&T>=tUneSeule2) bulleNbGS(c,390,490,1,{r:40,z:zoom(T,tUneSeule2,.45)});
    if(enR&&T>=tOrange2) flecheRA(c,360,610,22,400,entreE(T,tOrange2,tOrange2+.9)); }

  /* les choix en dessins */
  const svgPan=k=>`<svg width="96" height="86" viewBox="0 0 96 86" style="vertical-align:middle"><path d="M16 40 A32 32 0 0 1 80 40" stroke="#8a5a2b" stroke-width="6" fill="none"/><circle cx="36" cy="40" r="11" fill="#e03131"/><circle cx="60" cy="40" r="11" fill="#e03131"/><path d="M6 42 H90 L78 84 H18 Z" fill="${k}" stroke="#343a40" stroke-width="4"/></svg>`;
  const svgCag=k=>`<svg width="104" height="70" viewBox="0 0 104 70" style="vertical-align:middle"><ellipse cx="34" cy="20" rx="24" ry="8" fill="#2b8a3e"/><ellipse cx="70" cy="20" rx="24" ry="8" fill="#2b8a3e"/><rect x="6" y="24" width="92" height="42" rx="6" fill="${k}" stroke="#343a40" stroke-width="4"/><path d="M6 45 H98" stroke="rgba(255,255,255,.45)" stroke-width="3"/></svg>`;
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:10,bonne:1,tBon:tB1-r1,
      phrase:[phraseP(`🧺 ➜ 🧺 ➜ 🧺${NBSP}?`,[tQuelQ1,tPremierQ1])],pause:[phraseP('👉',[tMontreQ1])],
      choix:[[svgPan('#e03131'),tqa('A',4),tqa('rouge')],[svgPan('#1c7ed6'),tqa('B'),tqa('bleu')],[svgPan('#2f9e44'),tqa('C'),tqa('vert')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseP('1 · 3 · 6',[tUneF1,tPremier1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:10,bonne:0,tBon:tA2-r2,
      phrase:[phraseP('2 · ? · 7',[tDeuxQ2,tMilieuQ2])],pause:[phraseP('☝️',[tCompteQ2])],
      choix:[[svgCag('#fab005'),tqb('A'),tqb('jaune')],[svgCag('#9775fa'),tqb('B'),tqb('violette')],[svgCag('#f76707'),tqb('C'),tqb('orange')]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:[phraseP('2 · 5 · 7',[tDeuxR2,tSeptR2])],suite:[] }
  ];

  miniPaysageE(outils,ran+10,`Du moins<br>au plus${NBSP}!<div style="font-size:150px;margin-top:10px">🍅🧺</div>`);
  return { clips,FIN,titre:'Les paniers de l\'agricultrice',ceinture:1,finTitre,groupes:[],finClip:'07-abonne',
    cuts:[finTitre,cpt,ran,esc,q1,r1,q2,r2,ap,f],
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

      if(window.MINI){ scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
