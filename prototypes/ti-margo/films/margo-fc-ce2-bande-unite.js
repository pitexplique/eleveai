/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 35 : « La chenille » (micro ce2_fraction_bande_unite), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-bande-unite-short.json.
   Sur une feuille de chou, je mesure une chenille avec ma bande unité pliée en 5 parts égales. La chenille couvre 2 parts.
   A 3/5 u, B 2/3 u, C 2/5 u → C. Réponse : « 5 parts égales, 2 couvertes » ; « 2/5 u » ; « 3/5 » = ce qui dépasse.
   Commentaire : une brindille couvre 5 parts d'une bande pliée en 8 ; « ? ».
   Fractions toujours EMPILÉES. Dessins propres à l'épisode (suffixe Fc35). Ceinture blanche.
   ============================================================ */

/* Une fraction empilée pour la carte (HTML), suivie de « u » */
function fracFc35(n,d){ return `<span class="frFc"><span>${n}</span><span>${d}</span></span>&nbsp;u`; }
/* Un panneau sombre OPAQUE */
function panneauFc35E(c,x,y,w,h,r=30){ c.fillStyle='#212529'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r); c.fill(); }
/* La feuille de chou : fond vert tendre, grosses nervures */
function chouFc35E(c){ c.fillStyle='#b2f2bb'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(528,420,700,420,0,0,7); c.fill();
  c.strokeStyle='#e6fcf5'; c.lineWidth=18; c.lineCap='round'; c.beginPath(); c.moveTo(-100,720); c.quadraticCurveTo(500,450,1150,120); c.stroke();
  c.lineWidth=8; for(const [a,b,d,e] of [[150,600,250,300],[400,500,560,250],[650,380,900,520],[300,560,160,800],[750,320,700,60]]){ c.beginPath(); c.moveTo(a,b); c.quadraticCurveTo((a+d)/2+40,(b+e)/2-30,d,e); c.stroke(); } }
/* La BANDE UNITÉ en carton : de x0 à x1, centre y, hauteur h ; n parts égales (plis en pointillés) ; lueur(i) ; numeros (0..n) */
function bandeFc35E(c,x0,x1,y,h,n,{lueur=()=>0,numeros=0,plis=1}={}){ const l=(x1-x0)/n;
  for(let i=0;i<n;i++){ const lu=lueur(i); if(lu>0){ c.fillStyle=`rgba(255,212,59,${.75*lu})`; c.fillRect(x0+i*l-4,y-h/2-14,l+8,h+28); } }
  c.fillStyle='#e8c07d'; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,8); c.fill();
  c.strokeStyle='#7a4a1d'; c.lineWidth=6; c.stroke();
  if(plis>0){ c.lineWidth=5; c.setLineDash([14,10]); for(let i=1;i<n;i++){ c.beginPath(); c.moveTo(x0+i*l,y-h/2); c.lineTo(x0+i*l,y-h/2+h*Math.min(1,plis)); c.stroke(); } c.setLineDash([]); }
  for(let i=0;i<Math.min(n,numeros);i++) ecrire(c,String(i+1),x0+(i+.5)*l,y+2,Math.min(64,h*.6),'#5c3a1a'); }
/* La CHENILLE verte : de x0 (queue) à x1 (tête), centre y */
function chenilleFc35E(c,x0,x1,y,{z=1,t=0}={}){ if(z<=0) return; const r=30, n=Math.max(3,Math.round((x1-x0-2*r)/(r*1.25)))+1, pas=(x1-x0-2*r)/(n-1);
  for(let i=0;i<n;i++){ const x=x0+r+i*pas, yy=y+Math.sin(t*4+i*.9)*4;
    c.fillStyle=i%2?'#40c057':'#2f9e44'; c.beginPath(); c.arc(x,yy,r,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x,yy-r*.45,5,0,7); c.fill(); }
  const hx=x1-r, hy=y-6; c.fillStyle='#51cf66'; c.beginPath(); c.arc(hx,hy,r*1.08,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(hx+8,hy-8,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(hx+11,hy-8,5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(hx+10,hy+8,8,.1*Math.PI,.8*Math.PI); c.stroke();
  c.lineWidth=4; c.beginPath(); c.moveTo(hx-4,hy-r); c.lineTo(hx-12,hy-r-24); c.moveTo(hx+10,hy-r); c.lineTo(hx+18,hy-r-24); c.stroke(); }
/* Une brindille brune : de x0 à x1, centre y */
function brindilleFc35E(c,x0,x1,y){ c.lineCap='round'; c.strokeStyle='#5c3a17'; c.lineWidth=36; c.beginPath(); c.moveTo(x0+16,y); c.lineTo(x1-16,y); c.stroke();
  c.strokeStyle='#a0692e'; c.lineWidth=26; c.beginPath(); c.moveTo(x0+16,y); c.lineTo(x1-16,y); c.stroke();
  c.strokeStyle='#5c3a17'; c.lineWidth=12; c.beginPath(); c.moveTo(x0+120,y); c.lineTo(x0+160,y-34); c.moveTo(x0+330,y); c.lineTo(x0+370,y+30); c.stroke(); }

FILMS['bande-unite']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.71,'01-question':14.245,'01b-reponse':10.23,'02-commentaire':9.275,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}
    .frFc{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.02;font-size:1.2em;padding:4px 0;}
    .frFc span:first-child{border-bottom:5px solid currentColor;padding:0 10px 2px;} .frFc span:last-child{padding-top:2px;}`; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tMesure0=m0('mesure'), tChenille0=m0('chenille'), tBande0=m0('bande'), tUnite0=m0('unité'), tPliee0=m0('pliée'), tCinq0=m0('cinq'), tEgales0=m0('égales');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tCinqR=mr('Cinq'), tEgalesR=mr('égales'), tDeuxR=mr('deux'), tCouvertesR=mr('couvertes'), tDeux2R=mr('deux',2),
    tCinquiemesR=mr('cinquièmes'), tTroisR=mr('Trois'), tCinquiemes2R=mr('cinquièmes',2), tDepasseR=mr('dépasse');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tBrindilleC=mc('brindille'), tCinqC=mc('cinq'), tHuitC=mc('huit'), tCombienC=mc('Combien'), tReponds=mc('Réponds');
  const finTitre=tMesure0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d';
  const X0=130, X1=930, YB=230, HB=110, YC=372;

  /* une fraction « a/b u » dans un panneau sombre */
  function fracU(c,T,a,b,x,y,t0,coulNum){ if(T<t0) return; panneauFc35E(c,x,y,210,150,28); fractionE(c,a,b,x-30,y,48,{coulNum,coulDen:JA,z:zoom(T,t0,.4)}); ecrire(c,'u',x+52,y+4,58,BL); }

  function dessiner(T){ const c=tab.c; tab.effacer(); chouFc35E(c);
    if(T>=com){ /* à toi : une brindille sur une bande pliée en 8 */
      panneauFc35E(c,528,70,330,96,30); ecrire(c,`À toi${NBSP}!`,528,72,58,OR);
      if(T>=tHuitC) bandeFc35E(c,X0,X1,YB,HB,8);
      if(T>=tBrindilleC) brindilleFc35E(c,X0,X0+5*(X1-X0)/8,YC);
      if(T>=tCombienC){ panneauFc35E(c,528,560,220,170,36); ecrire(c,'?',488,562,110*Math.min(1.05,zoom(T,tCombienC,.4)),'#ffd43b'); ecrire(c,'u',580,570,64,BL); }
      tab.maj(); return; }

    const enR=T>=r, l=(X1-X0)/5;
    if(T>=tBande0){ bandeFc35E(c,X0,X1,YB,HB,5,{plis:T>=tCinq0?Math.min(1,(T-tCinq0)/.6):0,numeros:enR&&T>=tCinqR?Math.min(5,Math.floor((T-tCinqR)/.1)+1):0,
      lueur:(i)=>enR&&T>=tDeuxR&&T<tTroisR&&i<2?.9:(enR&&T>=tTroisR&&i>=2?.8:0)}); }
    if(T>=tUnite0&&T<q){ panneauFc35E(c,528,70,420,96,30); ecrire(c,'bande unité',528,72,58,JA); }
    if(T>=tEgales0&&T<q){ panneauFc35E(c,528,520,560,96,30); ecrire(c,`5${NBSP}parts égales`,528,522,56,BL); }
    if(T>=tChenille0){ chenilleFc35E(c,X0,X0+2*l,YC,{z:zoom(T,tChenille0,.4),t:T});
      if(T>=q){ c.strokeStyle='rgba(33,37,41,.55)'; c.lineWidth=4; c.setLineDash([10,10]); for(const x of [X0,X0+2*l]){ c.beginPath(); c.moveTo(x,YB+HB/2); c.lineTo(x,YC+30); c.stroke(); } c.setLineDash([]); } }
    if(enR){
      fracU(c,T,2,5,X0+l,520,tCinquiemesR,OK);
      fracU(c,T,3,5,X0+3.5*l,520,tCinquiemes2R,RG);
      if(T>=tCinqR){ panneauFc35E(c,528,660,880,92,40);
        c.font='800 52px "Segoe UI"'; const s1=`5${NBSP}parts égales,`, s2=`2${NBSP}couvertes`, w1=c.measureText(s1).width, w2=c.measureText(s2).width, x0=528-(w1+w2+18)/2;
        ecrire(c,s1,x0,662,52,BL,'left'); if(T>=tDeuxR) ecrire(c,s2,x0+w1+18,662,52,OK,'left'); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien mesure'),qd(`la chenille${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('deux cinquièmes',[tDeux2R,tCinquiemesR])];

  poserMiniature(outils,tCombienQ+1.2,'Combien mesure<br>la chenille&nbsp;?',ardoiseMini([['2 parts sur 5','#8ce99a'],['bande unité']]));
  return { clips,FIN,titre:'La chenille',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[fracFc35(3,5),tq('A'),tq('trois')],[fracFc35(2,3),tq('B'),tq('deux')],[fracFc35(2,5),tq('C'),tq('deux',2)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=tDepasseR?g.montre():g.fier(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
