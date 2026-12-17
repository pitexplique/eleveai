/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 06 : « Les noisettes des écureuils » (notion « Comparer des quantités »,
   micro gs_quantite_plus_moins : comparer SANS compter), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-plus-short.json.
   Trois écureuils au pied de leur arbre : roux (3 noisettes), gris (9, un gros tas), noir (4). Q : lequel a le plus de noisettes ?
   Ne compte pas : regarde ! → B (le gris), qui saute de joie sur son tas. Aucun nombre n'est dit dans la question ni la réponse :
   aucun chiffre. Parents : deux grains de raisin dans une main, huit dans l'autre. Ceinture blanche. Compte à rebours 10 s.
   GRANDS DESSINS (16/12 au soir) : grands écureuils, noisettes séparées, au pied de chacun.
   ============================================================ */

FILMS['plus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.895,'01-question':17.48,'01b-reponse':12.2,'02-commentaire':12.52,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  /* chaque mot de la phrase a son instant ; un mot sans instant prend le dernier donné */
  const phraseP=(txt,ts)=>{ const t=[...ts]; while(t.length<txt.split(' ').length) t.push(t[t.length-1]); return phraseE(txt,t); };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tForet0=m0('forêt'), tEcureuils0=m0('écureuils'), tNoisettes0=m0('noisettes');
  const mq=(w,k=1)=>mot('01-question',w,k), tQuelQ=mq('Quel'), tNoisettesQ=mq('noisettes'), tRegardeQ=mq('regarde'), tMontreQ=mq('Montre-le');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tTas=mr('tas'), tPlusR=mr('plus'), tAutres=mr('autres'), tPeu=mr('peu'), tVoit=mr('voit');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tMettez=mc('mettez'), tDeuxC=mc('deux'), tHuitC=mc('huit'), tDemandez=mc('Demandez-lui'), tEcrivez=mc('Écrivez');
  const finTitre=tForet0-.3;

  /* ---------- dessins locaux (suffixe PL) ---------- */
  function foretPL(c,T){ c.fillStyle='#ffe8cc'; c.fillRect(-200,-200,1456,1120);
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,70,44,0,7); c.fill();
    for(const [x,r,k] of [[-10,150,'#f76707'],[300,120,'#fd7e14'],[760,130,'#e8590c'],[1080,150,'#f08c00']]){ c.fillStyle='#8a5a2b'; c.fillRect(x-22,170,44,260); c.fillStyle=k; c.beginPath(); c.arc(x,150,r,0,7); c.fill(); }
    c.fillStyle='#d9a066'; c.fillRect(-200,400,1456,700); c.fillStyle='#e8c08a'; c.fillRect(-200,462,1456,600);
    const F=['#f76707','#fab005','#e8590c','#d9480f'];
    for(let k=0;k<6;k++){ const ph=(T*.25+k*.17)%1, x=(k*190+80+40*Math.sin(T+k))%1080, y=-20+ph*420; c.fillStyle=F[k%4]; c.beginPath(); c.ellipse(x,y,12,6,T+k,0,7); c.fill(); } }
  /* un tas de noisettes : (x, yBas) = le milieu du bas ; rangées de 4, 3, 2… */
  function tasPL(c,x,yBas,n,{r=34,lueur=0,z=1}={}){ if(z<=0) return; const P=[]; let reste=n, rang=0, large=n>=7?4:n>=4?3:Math.min(n,2);
    while(reste>0){ const m=Math.min(reste,Math.max(1,large-rang)); for(let i=0;i<m;i++) P.push([x+(i-(m-1)/2)*r*2.32,yBas-r-rang*r*2.26]); reste-=m; rang++; }
    if(lueur>0) P.forEach(([px,py])=>{ c.fillStyle=`rgba(255,212,59,${.8*lueur})`; c.beginPath(); c.arc(px,py,r*1.3,0,7); c.fill(); });
    P.forEach(([px,py])=>noisettePL(c,px,py,r*Math.min(1.15,z))); }
  /* une noisette : la pointe en haut, la base claire en bas */
  function noisettePL(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r,r); c.lineWidth=.09; c.lineJoin='round';
    const corps=()=>{ c.beginPath(); c.moveTo(0,-1.12); c.bezierCurveTo(.3,-.82,1.02,-.62,1,.12); c.bezierCurveTo(.98,.7,.55,.98,0,.98); c.bezierCurveTo(-.55,.98,-.98,.7,-1,.12); c.bezierCurveTo(-1.02,-.62,-.3,-.82,0,-1.12); c.closePath(); };
    c.fillStyle='#b5651d'; corps(); c.fill(); c.save(); corps(); c.clip();
    c.fillStyle='#e9c98f'; c.beginPath(); c.ellipse(0,1.02,.95,.5,0,0,7); c.fill(); c.strokeStyle='#8a4b14'; c.lineWidth=.06; c.stroke();
    c.strokeStyle='rgba(107,62,18,.45)'; c.beginPath(); for(const d of [-.5,0,.5]){ c.moveTo(0,-1.05); c.quadraticCurveTo(d*1.5,-.4,d,.5); } c.stroke();
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-.5,-.15,.13,.3,.35,0,7); c.fill(); c.restore();
    c.strokeStyle='#6b3e12'; c.lineWidth=.09; corps(); c.stroke(); c.restore(); }
  function lueurPL(c,x,y,rx,ry,l){ if(l<=0) return; c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,l)})`; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.fill(); }
  /* une main d'adulte ouverte, paume vers nous : (x, y) = le milieu de la paume ; le pouce vers l'extérieur */
  function paumePL(c,x,y,s=1,{manche='#e64980',gauche=false}={}){ c.save(); c.translate(x,y); c.scale(gauche?-s:s,s); c.lineJoin='round'; c.lineCap='round';
    c.fillStyle=manche; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=4; c.beginPath(); c.roundRect(-92,132,184,220,18); c.fill(); c.stroke();
    c.fillStyle='#f1c27d'; c.strokeStyle='#a0612b';
    c.save(); c.translate(-118,52); c.rotate(-.62); c.beginPath(); c.roundRect(-30,-150,60,190,30); c.fill(); c.stroke(); c.restore();
    [[-105,-222],[-36,-250],[34,-240],[104,-200]].forEach(([dx,h])=>{ c.beginPath(); c.roundRect(dx-32,h,64,-h,32); c.fill(); c.stroke(); });
    c.beginPath(); c.roundRect(-140,-112,280,256,[34,34,80,80]); c.fill(); c.stroke();
    c.fillRect(-134,-80,20,110); c.strokeStyle='rgba(160,97,43,.35)'; c.beginPath(); c.moveTo(-84,104); c.quadraticCurveTo(0,66,96,88); c.stroke(); c.restore(); }
  function raisinPL(c,x,y,r=20){ const g=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r); g.addColorStop(0,'#d8f5a2'); g.addColorStop(1,'#66a80f');
    c.fillStyle=g; c.strokeStyle='#5c940d'; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }

  /* les trois écureuils, au pied de leur arbre, et leurs tas */
  const EC=[[178,'#e8590c',3],[528,'#adb5bd',9],[878,'#343a40',4]], yEc=448;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : deux raisins dans une main, huit dans l'autre ; « ? » */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120); c.fillStyle='#ffe3e3'; c.fillRect(-200,520,1456,400);
      paumePL(c,262,456,1); paumePL(c,794,456,1,{gauche:true});
      if(T>=tDeuxC){ [[229,430],[295,430]].forEach(([x,y])=>raisinPL(c,x,y,29)); bulleNbGS(c,262,104,2,{r:72,z:zoom(T,tDeuxC,.45)}); }
      if(T>=tHuitC){ [0,1,2,3,4,5,6,7].forEach(k=>raisinPL(c,794+(k%4-1.5)*65,k<4?465:398,29)); bulleNbGS(c,794,104,8,{r:72,z:zoom(T,tHuitC,.45)}); }
      if(T>=tDemandez) etiquetteME(c,'?',528,300,120,{z:zoom(T,tDemandez,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    foretPL(c,T);
    const enR=T>=r;
    EC.forEach(([x,k,n],i)=>{ const gris=i===1;
      const saute=enR&&gris&&T>=tTas?Math.abs(Math.sin((T-tTas)*5))*50*(T<tAutres?1:.35):0;
      if(T<q&&T<tEcureuils0) return;
      const ze=T<q?zoom(T,tEcureuils0+i*.2,.4):1;
      if(enR) lueurPL(c,x,yEc-150,172,168,gris&&T>=tB?1:(!gris&&T>=tAutres&&T<tPeu+1.2?.6:0));
      tasPL(c,x,704,n,{z:T<q?zoom(T,tNoisettes0+i*.2,.4):1,lueur:enR&&gris&&T>=tPlusR?1:0});
      ecureuilE(c,x+54,yEc-saute,1.42*ze,k,1,T); });
    tab.maj();
  }

  /* les choix en dessins : les trois écureuils, roux, gris, noir */
  const svgEc=(k,b)=>`<svg width="96" height="90" viewBox="0 0 96 90" style="vertical-align:middle"><g fill="${k}" stroke="${b}" stroke-width="3"><path d="M30 80 C-6 76 -8 22 18 8 C34 0 40 20 28 28 C16 40 22 64 38 70 Z"/><ellipse cx="52" cy="62" rx="20" ry="24"/><circle cx="62" cy="30" r="16"/><path d="M55 18 L58 2 L66 16 Z"/></g><ellipse cx="57" cy="66" rx="10" ry="15" fill="#fff4e6"/><circle cx="68" cy="28" r="3" fill="#212529"/><circle cx="77" cy="34" r="2.6" fill="#212529"/></svg>`;
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#ffe8cc"/><rect y="220" width="330" height="80" fill="#d9a066"/>`+
    `<g>${['#e8590c','#adb5bd','#343a40'].map((k,i)=>`<g transform="translate(${20+i*104} 112) scale(1.15)" fill="${k}" stroke="#495057" stroke-width="3"><path d="M30 80 C-6 76 -8 22 18 8 C34 0 40 20 28 28 C16 40 22 64 38 70 Z"/><ellipse cx="52" cy="62" rx="20" ry="24"/><circle cx="62" cy="30" r="16"/></g>`).join('')}</g>`+
    [[114,262],[148,262],[182,262],[216,262]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="14" fill="#a0612b" stroke="#6b3e12" stroke-width="2"/>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Qui en a${NBSP}le${NBSP}plus${NBSP}?`,miniD);
  return { clips,FIN,titre:'Les noisettes des écureuils',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:1,tBon:tB-r,
      phrase:[phraseP('🐿️ 🌰 ?',[tQuelQ,tNoisettesQ])],pause:[phraseP('👀 👉',[tRegardeQ,tMontreQ])],
      choix:[[svgEc('#e8590c','#a33a06'),tq('A',2),tq('roux')],[svgEc('#adb5bd','#495057'),tq('B'),tq('gris')],[svgEc('#343a40','#212529'),tq('C'),tq('noir')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseP('🐿️ 🌰🌰🌰',[tTas,tTas])],suite:[] },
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
      else if(T<com){ T>=tVoit?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
