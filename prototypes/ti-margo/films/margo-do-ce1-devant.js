/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 12 : « La queue du toboggan » (micro ce1_ordinal_rang_precedents), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-devant-short.json.
   Le parc : cinq enfants en file au pied de l'échelle du toboggan (à gauche), Ti Margo est le 6ᵉ ; une flèche « devant » montre le sens.
   Bonne réponse B (cinq) : je ne me compte pas, 6 − 1 = 5 ; les cinq enfants devant moi s'éclairent un à un.
   Commentaire : une file de dix, « 10ᵉ », « combien devant ? » (réponse non montrée : 9). Ceinture blanche.
   ============================================================ */

/* Le parc : le ciel, l'herbe */
function parcDo12E(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,255,255,.9)'; for(const [x,y,r] of [[620,70,34],[662,58,44],[708,74,32]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(0,560,1056,160); c.fillStyle='#69db7c'; for(let x=10;x<1056;x+=46){ c.beginPath(); c.moveTo(x,600); c.lineTo(x+8,584); c.lineTo(x+16,600); c.fill(); } }
/* Le toboggan : l'échelle en xE (du sol yS jusqu'à la plateforme yP), la glissière qui descend vers la gauche */
function tobogganDo12E(c,xE,yS,yP){ c.strokeStyle='#e03131'; c.lineWidth=12; c.lineCap='round';
  for(const dx of [0,60]){ c.beginPath(); c.moveTo(xE+dx,yS); c.lineTo(xE+dx,yP-40); c.stroke(); }
  c.strokeStyle='#495057'; c.lineWidth=8; for(let y=yS-40;y>yP;y-=48){ c.beginPath(); c.moveTo(xE,y); c.lineTo(xE+60,y); c.stroke(); }
  c.fillStyle='#fab005'; c.fillRect(xE-60,yP-12,126,22);
  c.strokeStyle='#1c7ed6'; c.lineWidth=34; c.lineCap='butt'; c.beginPath(); c.moveTo(xE-50,yP); c.quadraticCurveTo(xE-120,yS-60,-20,yS-20); c.stroke();
  c.strokeStyle='#74c0fc'; c.lineWidth=8; c.beginPath(); c.moveTo(xE-50,yP-12); c.quadraticCurveTo(xE-128,yS-74,-20,yS-34); c.stroke(); c.lineCap='round'; }
/* Une flèche horizontale épaisse de x1 vers x2 (u = son avancée), son mot au-dessus de la POINTE */
function flecheDo12E(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1,taille=46}={}){ if(z<=0||u<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*30,y-30); c.lineTo(xe-d*30,y+30); c.closePath(); c.fill();
  if(mot&&u>=1) etiquetteME(c,mot,x2-d*Math.max(60,taille*2),y-66,taille,{z,coul,fond:'#fff4e6',bord:coul}); }
/* Un calcul écrit morceau par morceau : parts = [[texte, instant], …], centré en x */
function calculDo12E(c,parts,x,y,taille,coul,T){ c.save(); c.font=`800 ${taille}px "Segoe UI"`; c.textBaseline='middle';
  const w=parts.map(([s])=>c.measureText(s+' ').width), W=w.reduce((a,b)=>a+b,0)-c.measureText(' ').width; let xx=x-W/2;
  parts.forEach(([s,t],i)=>{ if(T>=t){ const k=Math.min(1.15,zoom(T,t,.4)); c.save(); c.translate(xx+w[i]/2,y); c.scale(k,k); c.fillStyle=coul; c.textAlign='center'; c.fillText(s,0,0); c.restore(); } xx+=w[i]; });
  c.restore(); }

FILMS['devant']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.015,'01-question':11.455,'01b-reponse':6.225,'02-commentaire':8.505,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTob0=m0('toboggan'), tSix0=m0('sixième'), tFile0=m0('file');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien'), tMoiQ=mq('moi');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCompteR=mr('compte'), tSixR=mr('six'), tMoinsR=mr('moins'), tUnR=mr('un'), tCinqR=mr('cinq'), tEnfR=mr('enfants');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tDixC=mc('dixième'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tTob0-.5;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e';
  const GX=i=>300+i*121, GY=665;

  function dessiner(T){ const c=tab.c; tab.effacer(); parcDo12E(c);
    if(T>=com){ /* à toi : une file de dix */
      tobogganDo12E(c,150,640,330);
      const X=i=>272+i*72;
      for(let i=0;i<9;i++) enfantE(c,X(i),670,.8,{k:i,T});
      copainE(c,'margo',X(9),670,1.3,T>=tDixC?1:0);
      flecheDo12E(c,960,290,370,'devant');
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,640,80,66,ROSE);
      if(T>=tDixC) rangDO(c,10,X(9)-24,425,58,{carton:true,z:zoom(T,tDixC,.45)});
      if(T>=tCombienC) etiquetteME(c,`combien devant${NBSP}?`,640,200,56,{z:zoom(T,tCombienC,.45),coul:ORANGE});
      tab.maj(); return; }

    tobogganDo12E(c,190,640,300);
    const enR=T>=r;
    for(let i=0;i<5;i++) enfantE(c,GX(i),GY,1.25,{k:i,T,lueur:enR&&T>=tCinqR+i*.15?1:0});
    copainE(c,'margo',GX(5)-6,GY,2,!enR&&T>=tSix0?.8:0);
    if(T>=tFile0||T>=q) flecheDo12E(c,960,300,250,'devant',{z:T<q?zoom(T,tFile0+.6,.45):1,u:T<q?entreE(T,tFile0,tFile0+.6):1});
    if(T>=tSix0) rangDO(c,6,GX(5)-6,694,54,{carton:true,z:zoom(T,tSix0,.45)});
    if(T>=q&&!enR&&T>=tMoiQ) rondNombreE(c,'?',880,110,46,{z:zoom(T,tMoiQ,.5),coul:ORANGE});
    if(enR){ if(T>=tCompteR) etiquetteME(c,'pas moi',GX(5)-30,318,48,{z:zoom(T,tCompteR,.45),coul:ORANGE});
      calculDo12E(c,[['6',tSixR],['−',tMoinsR],['1',tUnR],['=',tCinqR],['5',tCinqR]],760,90,92,VERT,T); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'enfants"),qd(`vont glisser avant moi${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const chiffre=(p,t)=>phraseE(t,p[3]);
  const rep=[rd(`Je ne me compte pas${NBSP}:`),chiffre(rd('six moins un,'),'6 − 1,'),chiffre(rd('cinq enfants'),'5 enfants'),rd(`avant moi${NBSP}!`)];

  const ke=(x,co)=>`<circle cx="${x}" cy="150" r="16" fill="#e0ac69"/><rect x="${x-16}" y="166" width="32" height="40" rx="8" fill="${co}"/>`;
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#e7f5ff" stroke="#8a5a2b" stroke-width="10"/>`+
    `<rect x="40" y="90" width="8" height="120" fill="#e03131"/><rect x="64" y="90" width="8" height="120" fill="#e03131"/><path d="M40 92 Q20 180 14 206" stroke="#1c7ed6" stroke-width="12" fill="none"/>`+
    ke(110,'#ff6b6b')+ke(160,'#4dabf7')+ke(210,'#51cf66')+`<ellipse cx="270" cy="185" rx="22" ry="26" fill="#69db7c"/><circle cx="270" cy="148" r="18" fill="#69db7c"/>`+
    `<rect x="10" y="208" width="310" height="30" fill="#8ce99a"/><text x="200" y="80" font-family="Segoe UI" font-weight="800" font-size="60" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'6<sup>e</sup> de la file&nbsp;:<br>combien devant&nbsp;?',miniC);
  return { clips,FIN,titre:'La queue du toboggan',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['5',tq('B'),tq('cinq')],['6',tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tCinqR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
