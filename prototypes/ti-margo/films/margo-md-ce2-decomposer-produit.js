/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 29 : « Les gradins du gymnase » (micro ce2_calcul_distributivite), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-decomposer-produit-short.json.
   Ti Margo au gymnase, pour le match de volley : 3 rangées de gradins de 34 places. Combien de places ? A 94, B 37, C 102 → C.
   Réponse : 34 = 30 + 4 ; 30 × 3 = 90 ; 4 × 3 = 12 ; 90 + 12 = 102. Commentaire : 21 × 5 = ?
   Dessins propres à l'épisode (suffixe Md29). Ceinture blanche.
   ============================================================ */

/* Une ligne de morceaux écrits chacun à son instant : parts = [[texte, t, couleur]] ; centrée en cx, réduite si plus large que maxW */
function ligneMd29E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push(x+w/2); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Le gymnase : mur clair, filet de volley au fond, parquet */
function gymnaseMd29E(c){ c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#ffe8cc'; for(let x=-200;x<1260;x+=160) c.fillRect(x,-200,80,860);
  c.fillStyle='#d9a066'; c.fillRect(-200,640,1456,480); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3;
  for(let x=-200;x<1260;x+=90){ c.beginPath(); c.moveTo(x,640); c.lineTo(x,1120); c.stroke(); } }
/* Une rangée de gradins : (x0, y) le haut du banc, w la longueur ; lueur ; des places marquées */
function rangeeMd29E(c,x0,y,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; c.save(); c.translate(x0+w/2,y); c.scale(Math.min(1.08,z),Math.min(1.08,z));
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.roundRect(-w/2-14,-16,w+28,140,16); c.fill(); }
  c.fillStyle='#868e96'; c.fillRect(-w/2,58,w,52);
  c.fillStyle=coul; c.beginPath(); c.roundRect(-w/2,0,w,62,10); c.fill();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; for(let i=1;i<12;i++){ const x=-w/2+i*w/12; c.beginPath(); c.moveTo(x,8); c.lineTo(x,54); c.stroke(); }
  c.restore(); }

FILMS['decomposer-produit']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.39,'01-question':11.875,'01b-reponse':9.37,'02-commentaire':5.905,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPour0=m0('Pour'), tVolley0=m0('volley'), tGradins0=m0('gradins'), tTrois0=m0('trois'), tRangees0=m0('rangées'), t34_0=m0('trente-quatre'), tPlaces0=m0('places');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tToutQ=mq('tout');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), t30R=mr('Trente'), tF1=mr('fois'), t3R=mr('trois'), t90R=mr('quatre-vingt-dix'), t4R=mr('Quatre'), tF2=mr('fois',2), t3R2=mr('trois',2), t12R=mr('douze'),
    t102R=mr('Cent'), tPlacesR=mr('places');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t21C=mc('vingt'), tFoisC=mc('fois'), t5C=mc('cinq'), tReponds=mc('Réponds');
  const finTitre=tPour0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok, BLEU='#74c0fc', ORA='#ffa94d';
  const COULS=['#1c7ed6','#e03131','#2b8a3e'];

  /* le bandeau du haut, OPAQUE */
  function bandeau(c,txt,taille=64){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(98,25,860,120,60); c.fill(); ecrire(c,txt,528,85,taille,BL); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 21 × 5 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneMd29E(c,T,528,380,[['21',t21C,BL],['×',tFoisC,JA],['5',t5C,BL],['=',t5C+.3,BL],['?',t5C+.3,JA]],130);
      tab.maj(); return; }

    gymnaseMd29E(c);
    const enR=T>=r;
    if(!enR){ /* les gradins : 3 rangées de 34 places */
      if(T>=tRangees0) bandeau(c,T>=tCombienQ?`3 rangées${NBSP}: ? places`:(T>=t34_0?`3 rangées de 34 places`:'3 rangées'));
      for(let i=0;i<3;i++){ const t=tGradins0+i*.15; if(T<t) continue;
        const y=215+i*145, x0=130-i*30;
        rangeeMd29E(c,x0,y,600+i*60,COULS[i],{z:zoom(T,t,.4),lueur:T>=tTrois0+i*.15&&T<tRangees0+.6?1:0});
        if(T>=t34_0+i*.12) etiquetteME(c,'34',x0+600+i*60+80,y+52,62,{z:zoom(T,t34_0+i*.12,.45),coul:COULS[i]}); }
      tab.maj(); return; }
    /* la réponse : tableau OPAQUE, je coupe 34 = 30 + 4 */
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(88,160,880,560,28); c.fill();
    if(T>=tPour0) bandeau(c,T>=tPlacesR?'102 places en tout':`3 rangées de 34 places`);
    ligneMd29E(c,T,528,255,[['34',r+.3,BL],['=',r+.3,BL],['30',r+.3,BLEU],['+',r+.3,JA],['4',r+.3,ORA]],88,800);
    ligneMd29E(c,T,528,375,[['30',t30R,BLEU],['×',tF1,JA],['3',t3R,BL],['=',t90R,BL],['90',t90R,BLEU]],88,800);
    ligneMd29E(c,T,528,495,[['4',t4R,ORA],['×',tF2,JA],['3',t3R2,BL],['=',t12R,BL],['12',t12R,ORA]],88,800);
    ligneMd29E(c,T,528,625,[['90',t102R,BLEU],['+',t102R,JA],['12',t102R,ORA],['=',t102R,BL],['102',t102R,OK]],96,800);
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('Combien de places',[tCombienQ,mq('de'),mq('places')]),phraseE(`en tout${NBSP}?`,[mq('en'),tToutQ])];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`102${NBSP}places`,[t102R])];

  poserMiniature(outils,q-.3,'3 rangées<br>de 34&nbsp;places&nbsp;?',ardoiseMini([['3 rangées','#ffd43b'],['de 34 places'],['= ? places']]));
  return { clips,FIN,titre:'Les gradins du gymnase',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['94',tq('A'),tq('quatre-vingt-quatorze')],['37',tq('B'),tq('trente-sept')],['102',tq('C'),tq('deux')]],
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
      else if(T<com){ T>=t102R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
