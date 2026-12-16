/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 10 : « La course d'escargots », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-ranger-decimaux-short.json.
   Trois escargots en une minute : rouge 0,12 m, bleu 0,2 m, vert 0,09 m. Du plus lent au plus rapide ? A vert, bleu, rouge, B bleu, rouge, vert, C vert, rouge, bleu → C (0,09 < 0,12 < 0,20).
   À toi : un jaune, 0,15 m. Pendant la question, les escargots restent sur la ligne de départ (leur place ne donne pas la réponse).
   Ceinture blanche. Dessins propres à l'épisode (suffixe De10).
   ============================================================ */

/* Un trait rouge qui barre, u de 0 à 1 */
function barreDe10(c,x0,y0,x1,y1,u=1){ if(u<=0) return; u=Math.min(1,u); c.strokeStyle='#ff6b6b'; c.lineWidth=8; c.lineCap='round';
  c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+(x1-x0)*u,y0+(y1-y0)*u); c.stroke(); }
/* Une lettre de choix dans un rond orange, barrée si barre > 0 */
function lettreDe10(c,L,x,y,{r=28,barre=0,z=1}={}){ if(z<=0) return; const R=r*Math.min(1.1,z);
  c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); ecrire(c,L,x,y+2,R*1.35,'#212529');
  barreDe10(c,x-R-6,y+R+6,x+R+6,y-R-6,barre); }
/* Un texte qui paraît à l'instant t */
function texteDe10(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe10(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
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
function piegeDe10(c,T,L,x,y,lignes,t,tTxt,tBar,{taille=42,r=28,pas=1.22}={}){ if(T<t) return;
  lettreDe10(c,L,x,y,{r,barre:(T-tBar)/.4,z:zoom(T,t,.4)}); if(T<tTxt) return;
  const z=Math.min(1.04,zoom(T,tTxt,.4)), n=lignes.length;
  lignes.forEach((s,i)=>ecrire(c,s,x+r+16,y+(i-(n-1)/2)*taille*pas+2,taille*z,'#ff8787','left')); }
/* Un ESCARGOT qui va vers la droite : (x, yBas) = sous le pied, au bout du nez ; s (≈ 190 px de long à s = 1) ; coul = la coquille */
function escargotDe10(c,x,yBas,s,coul,T=0){ c.save(); c.translate(x,yBas); c.scale(s,s); const o=Math.sin(T*3)*4, F='#7a4a1d'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=F; c.lineWidth=6; for(const [a,b] of [[-26,-104],[-4,-100]]){ c.beginPath(); c.moveTo(a+2,-58); c.lineTo(a+12+o,b); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.arc(a+12+o,b,8,0,7); c.fill(); }
  c.fillStyle='#f3d9b1'; c.strokeStyle=F; c.lineWidth=5; c.beginPath(); c.moveTo(-195,0); c.quadraticCurveTo(-150,-30,-70,-28); c.quadraticCurveTo(-56,-72,-16,-70); c.quadraticCurveTo(16,-62,4,-30); c.quadraticCurveTo(0,-4,-16,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#5c1f0e'; c.lineWidth=4; c.beginPath(); c.arc(-14,-44,9,.1*Math.PI,.8*Math.PI); c.stroke();
  c.fillStyle=coul; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(-108,-74,54,0,7); c.fill(); c.stroke(); c.strokeStyle='rgba(33,37,41,.75)'; c.lineWidth=6; c.beginPath(); for(let a=0;a<15;a+=.25){ const R=3+a*2.9; c.lineTo(-108+R*Math.cos(a),-74+R*Math.sin(a)); } c.stroke(); c.restore(); }
/* Le JARDIN après la pluie : ciel, buissons, herbe, flaque, gouttes */
function jardinDe10(c,T){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,200); c.fillStyle='#69b34c'; for(let k=0;k<8;k++){ c.beginPath(); c.arc(60+k*140,170,86+(k%3)*16,0,7); c.fill(); } c.fillStyle='#8fd16a'; c.fillRect(0,165,1056,560);
  c.strokeStyle='#5c940d'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<26;k++){ const x=(k*83)%1056, y=200+(k*131)%500; c.beginPath(); c.moveTo(x,y); c.lineTo(x-7,y-18); c.moveTo(x,y); c.lineTo(x+7,y-18); c.stroke(); } }
/* La PLANCHE de course : de (x0, y) sur w × h, n couloirs, la ligne de départ à xD ; graduée en bas */
function plancheDe10(c,x0,y,w,h,n,xD){ c.fillStyle='#e3b778'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(x0,y,w,h,14); c.fill(); c.stroke(); c.lineWidth=3; c.strokeStyle='rgba(138,90,43,.6)'; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x0,y+k*h/n); c.lineTo(x0+w,y+k*h/n); c.stroke(); }
  c.strokeStyle='#5c3d0a'; c.lineWidth=3; for(let x=xD;x<x0+w-8;x+=21){ c.beginPath(); c.moveTo(x,y+h); c.lineTo(x,y+h-12); c.stroke(); } c.strokeStyle='#fff'; c.lineWidth=8; c.beginPath(); c.moveTo(xD,y+4); c.lineTo(xD,y+h-4); c.stroke(); }
/* Ti Margo à plat ventre, la tête dans les mains : (x, yBas) = sous le ventre */
function margoVentreDe10(c,x,yBas,s,T){ c.save(); c.translate(x,yBas); c.scale(s,s); const V='#7cc242', VF='#2b8a3e', b=Math.sin(T*2)*8; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=VF; c.lineWidth=22; c.beginPath(); c.moveTo(-110,-30); c.quadraticCurveTo(-220,-20,-222,-84); c.quadraticCurveTo(-210,-124,-176,-96); c.stroke(); c.strokeStyle=V; c.lineWidth=15; c.stroke();
  for(const d of [0,26]){ c.strokeStyle=d?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(-90+d,-24); c.lineTo(-130+d,-70); c.lineTo(-112+d+b*(d?1:-1),-118); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(-20,-36,108,36,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(-6,-16,86,14,0,0,7); c.fill();
  c.fillStyle=V; c.beginPath(); c.ellipse(112,-104,56,43,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[92,-142],[134,-140]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,21,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,15,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+4,ey+3,8,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+6,ey,3,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=6; c.beginPath(); c.arc(130,-98,22,.1*Math.PI,.75*Math.PI); c.stroke();
  for(const d of [0,52]){ c.strokeStyle=VF; c.lineWidth=20; c.beginPath(); c.moveTo(62+d*.6,-26); c.lineTo(90+d,-8); c.lineTo(88+d,-66); c.stroke(); c.strokeStyle=V; c.lineWidth=14; c.stroke(); } c.restore(); }

FILMS['ranger-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':12.6, '01-question':16.26, '01b-reponse':16.91, '02-commentaire':9.87, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['ranger-decimaux'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const mq=(w,k=1)=>mot('01-question',w,k), MQ=(l,k=1)=>lettreT('01-question',l,k);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), MR=(l,k=1)=>lettreT('01b-reponse',l,k);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), MC=(l,k=1)=>lettreT('02-commentaire',l,k);
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const tReponds=mc('Réponds');
  const finTitre=m0('En')-.08, tR0=m0('rouge'), tR1=m0('zéro'), tB0=m0('bleu'), tB1=m0('zéro',2), tV0=m0('vert'), tV1=m0('zéro',3);
  const tDu=mq('Du');
  const tC=MR('C'), tA=MR('A'), tBr=MR('B'), tN1=mr('Zéro'), tP1=mr('plus'), tN2=mr('zéro',3), tP2=mr('plus',2), tN3=mr('zéro',4), tLe=mr('Le'), tGag=mr('gagne'), tDc=mr('douze',2), tDd=mr('deux'), tRa=mr('range');
  const tUn=mc('un'), tZ=mc('zéro'), tOu=mc('Où'), rep=tN1-.12;
  const ROU='#fa5252', BLE='#339af0', VER='#51cf66', JAU='#ffd43b', cR='#ff8787', cB='#74c0fc', cV='#8ce99a', tR='#c92a2a', tB='#1864ab', tV='#2b8a3e';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : les trois escargots sur la ligne de départ */
      jardinDe10(c,T); margoVentreDe10(c,270,205,1.02,T); plancheDe10(c,24,232,1008,470,3,250);
      escargotDe10(c,244,372,1,ROU,T); escargotDe10(c,244,528,1,BLE,T+1); escargotDe10(c,244,684,1,VER,T+2);
      et(c,T,tR0,T>=tR1?`rouge : 0,12${NBSP}m`:'rouge',640,310,72,tR); et(c,T,tB0,T>=tB1?`bleu : 0,2${NBSP}m`:'bleu',640,466,72,tB); et(c,T,tV0,T>=tV1?`vert : 0,09${NBSP}m`:'vert',640,622,72,tV); }
    else if(T>=com){ /* à toi : l'escargot jaune */
      jardinDe10(c,T); plancheDe10(c,24,215,1008,170,1,250); escargotDe10(c,244,372,1.05,JAU,T); et(c,T,com+.2,`À toi${NBSP}!`,528,80,58,ORANGE); et(c,T,tUn,T>=tZ?`jaune : 0,15${NBSP}m`:'jaune',650,300,76,'#a86a00');
      panneau(410,292); ligneDe10(c,T,528,500,96,[{n:'0,09',t:com,c:cV},{w:'<',t:com},{n:'0,12',t:com,c:cR},{w:'<',t:com},{n:'0,20',t:com,c:cB}]);
      texteDe10(c,T,tOu,`où se place le jaune${NBSP}?`,528,640,60,J); }
    else if(T<rep){ /* la question : toujours au départ */
      jardinDe10(c,T); plancheDe10(c,24,190,1008,510,3,250);
      escargotDe10(c,244,344,1,ROU,T); escargotDe10(c,244,514,1,BLE,T+1); escargotDe10(c,244,684,1,VER,T+2);
      et(c,T,q,`rouge : 0,12${NBSP}m`,640,278,72,tR); et(c,T,q,`bleu : 0,2${NBSP}m`,640,448,72,tB); et(c,T,q,`vert : 0,09${NBSP}m`,640,618,72,tV);
      et(c,T,tDu,`du plus lent au plus rapide${NBSP}?`,528,90,60,ROSE,1); }
    else { /* la réponse : le classement, puis la course */
      ligneDe10(c,T,528,80,100,[{n:'0,09',t:tN1,c:cV},{w:'<',t:tP1},{n:'0,12',t:tN2,c:cR},{w:'<',t:tP2},{n:'0,20',t:tN3,c:cB,zo:tN3}]);
      texteDe10(c,T,tN1,'vert',187,165,50,cV); texteDe10(c,T,tN2,'rouge',528,165,50,cR); texteDe10(c,T,tN3,'bleu',869,165,50,cB);
      plancheDe10(c,24,212,1008,250,3,160); const u=Math.max(0,Math.min(1,(T-rep)/(tGag-rep+.3))), X=d=>160+d*3850*u;
      c.save(); c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.moveTo(930,218); c.lineTo(930,456); c.stroke(); c.restore();
      escargotDe10(c,X(.12),291,.58,ROU,T); escargotDe10(c,X(.2),373,.58,BLE,T+1); escargotDe10(c,X(.09),455,.58,VER,T+2);
      if(T>=tGag) etoileBleue(c,T);
      piegeDe10(c,T,'A',80,545,[`0,2 = 0,20 : plus que 0,12`],tA,tDc,tDd+.7,{taille:56,r:32}); piegeDe10(c,T,'B',80,650,['du plus rapide au plus lent'],tBr,tRa,tRa+1,{taille:56,r:32}); }
    tab.maj(); }
  function etoileBleue(c,T){ et(c,T,tGag,`le bleu gagne${NBSP}!`,480,338,42,tB,1); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
    phrase:[ph('Du plus lent',tDu,mq('plus'),mq('lent')),ph(`au plus rapide${NBSP}?`,mq('au'),mq('plus',2),mq('rapide'))],pause:pauseQ,
    choix:[['vert, bleu, rouge',MQ('A')-q,mq('vert')-q],['bleu, rouge, vert',MQ('B')-q,mq('bleu',2)-q],['vert, rouge, bleu',MQ('C')-q,mq('vert',3)-q]],
    tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[ph('Le bleu gagne !',tLe,mr('bleu'),tGag,tGag)],suite:[] };
  poserMiniature(outils,tDu+1,`Qui est<br>le plus rapide${NBSP}?`,ardoiseMini([['0,12 m','#f8f9fa'],['0,2 m','#f8f9fa'],['0,09 m','#f8f9fa']],360,320));
  return { clips,FIN,titre:"La course d'escargots",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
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
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
