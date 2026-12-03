/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 10 : « Les livres de l'étagère » (micro ce1_ordinal_utiliser), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-rang-short.json.
   Six livres debout sur une étagère (de gauche à droite : jaune, bleu, rouge, vert, orange, violet) ; une flèche « gauche » montre d'où l'on compte.
   Bonne réponse A (le rouge) : depuis la gauche, les livres s'éclairent au mot, « 1ᵉʳ », « 2ᵉ », « 3ᵉ » dessous (rangDO), le rouge sort de l'étagère.
   Commentaire : la flèche part de la droite, « 3ᵉ ? » (réponse non montrée : le vert). Ceinture blanche.
   ============================================================ */

const LIVRES_DO10=[['#fcc419',362],['#1c7ed6',330],['#e03131',382],['#2f9e44',346],['#fd7e14',370],['#7048e8',336]];
const XL_DO10=[178,318,458,598,738,878];
/* Un livre debout : (x, yBas) = le milieu du bas ; w × h ; dy = le livre qui sort vers le haut ; lueur = un halo doré */
function livreDo10E(c,x,yBas,w,h,coul,{lueur=0,dy=0}={}){ const y0=yBas-h-dy;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(x-w/2-16,y0-16,w+32,h+32,18); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y0,w,h,8); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x-w/2+6,y0+h*.14,w-12,9); c.fillRect(x-w/2+6,y0+h*.8,w-12,9);
  c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.roundRect(x-w*.28,y0+h*.36,w*.56,h*.2,6); c.fill();
  c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(x+w/2-12,y0+4,6,h-8); }
/* Une flèche horizontale épaisse de x1 vers x2, avec son mot au départ */
function flecheDo10E(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1}={}){ if(z<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*30,y-30); c.lineTo(xe-d*30,y+30); c.closePath(); c.fill();
  etiquetteME(c,mot,x1+d*100,y-72,46,{z,coul,fond:'#fff4e6',bord:coul}); }

FILMS['rang']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.595,'01-question':12.065,'01b-reponse':7.92,'02-commentaire':7.985,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMaman0=m0('Maman'), tTrois0=m0('troisième'), tGauche0=m0('gauche');
  const mq=(w,n=1)=>mot('01-question',w,n), tLivreQ=mq('livre'), tPrendreQ=mq('prendre');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tGaucheR=mr('gauche'), tPremR=mr('premier'), tDeuxR=mr('deuxième'), tTroisR=mr('troisième'), tRougeR=mr('rouge');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tDroiteC=mc('droite'), tTroisC=mc('troisième'), tDis=mc('Dis-le');
  const finTitre=tMaman0-.45;
  const ORANGE='#e67700', ROSE='#c2255c', YB=605;

  function decor(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#fff4e6'); g.addColorStop(1,'#ffe8cc'); c.fillStyle=g; c.fillRect(0,0,1056,720);
    c.fillStyle='#d9a066'; c.fillRect(0,YB+48,1056,720-YB-48); c.fillStyle='rgba(0,0,0,.08)'; for(let x=0;x<1056;x+=132) c.fillRect(x,YB+48,4,720-YB-48);
    c.fillStyle='#e9c9a0'; c.fillRect(70,200,916,YB-200); c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.strokeRect(70,200,916,YB-200);
    etagereE(c,60,YB,936); }
  /* les six livres ; lu(i) = la lueur du livre i, sort = le rouge qui sort (0 → 1) */
  function livres(c,lu=()=>0,sort=0){ LIVRES_DO10.forEach(([coul,h],i)=>livreDo10E(c,XL_DO10[i],YB,126,h,coul,{lueur:lu(i),dy:i===2?70*sort:0})); }

  function dessiner(T){ const c=tab.c; tab.effacer(); decor(c);
    if(T>=com){ /* à toi : depuis la droite */
      livres(c);
      flecheDo10E(c,1030,760,170,'droite',{z:zoom(T,tDroiteC,.45),u:entreE(T,tDroiteC,tDroiteC+.6)});
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,200,80,66*zoom(T,tToiC,.4),ROSE);
      if(T>=tTroisC) rangDO(c,3,528,672,64,{suite:'?',carton:true,z:zoom(T,tTroisC,.45)});
      tab.maj(); return; }

    if(T>=r){ /* la réponse : premier, deuxième, troisième depuis la gauche */
      const ts=[tPremR,tDeuxR,tTroisR];
      const sort=douxE(entreE(T,tTroisR+.3,tTroisR+1.1));
      livres(c,i=>i<3&&T>=ts[i]?(i===2?1:.8):0,sort);
      flecheDo10E(c,26,300,170,'gauche',{z:T>=tGaucheR?1.15-.15*Math.min(1,(T-tGaucheR)/.5):1});
      ts.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,XL_DO10[i],672,60,{carton:true,z:zoom(T,t,.45),lueur:i===2&&T>=tRougeR?1:0}); });
      if(T>=tRougeR) etiquetteME(c,'le rouge',760,90,52,{z:zoom(T,tRougeR,.45),coul:'#e03131',lueur:1});
      tab.maj(); return; }

    /* l'accroche et la question : l'étagère, la flèche « gauche », « 3ᵉ livre » */
    livres(c);
    if(T>=tTrois0) rangDO(c,3,760,90,66,{suite:'livre',carton:true,z:zoom(T,tTrois0,.45)});
    if(T>=tGauche0) flecheDo10E(c,26,300,170,'gauche',{z:zoom(T,tGauche0,.45),u:entreE(T,tGauche0,tGauche0+.6)});
    if(T>=q&&T>=tPrendreQ) rondNombreE(c,'?',980,90,46,{z:zoom(T,tPrendreQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel livre'),qd(`dois-je prendre${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd(`Depuis la gauche${NBSP}:`),rd('premier, deuxième,'),rd('troisième.'),rd(`C'est le rouge${NBSP}!`)];

  const lv=(x,h,co)=>`<rect x="${x}" y="${200-h}" width="40" height="${h}" rx="4" fill="${co}" stroke="#495057" stroke-width="2"/>`;
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#fff4e6" stroke="#8a5a2b" stroke-width="10"/>`+
    lv(30,110,'#fcc419')+lv(76,96,'#1c7ed6')+lv(122,122,'#e03131')+lv(168,104,'#2f9e44')+lv(214,116,'#fd7e14')+lv(260,100,'#7048e8')+
    `<rect x="20" y="200" width="290" height="12" fill="#8a5a2b"/><text x="142" y="70" font-family="Segoe UI" font-weight="800" font-size="56" fill="#e67700" text-anchor="middle">?</text>`+
    `<path d="M24 236 H120" stroke="#e67700" stroke-width="8"/><path d="M132 236 L112 224 L112 248 Z" fill="#e67700"/></svg>`;
  poserMiniature(outils,q-.3,'Le 3<sup>e</sup> livre<br>en partant de la gauche&nbsp;?',miniC);
  return { clips,FIN,titre:'Les livres de l\'étagère',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['le rouge',tq('A'),tq('rouge')],['le vert',tq('B'),tq('vert')],['le bleu',tq('C'),tq('bleu')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tRougeR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
