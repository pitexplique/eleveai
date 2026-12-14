/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 72 : « Les ronds dans la mare » (micro ce2_figure_cercle), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-cercle-short.json.
   Une goutte de pluie tombe dans la mare ; des cercles apparaissent tout autour.
   Où est le centre ? A là où la goutte est tombée, B sur le bord du plus grand cercle, C n'importe où → A.
   À toi : un rayon de 3 cm, combien mesure le diamètre ? Dessins propres à l'épisode (suffixe Gp72). Ceinture blanche.
   ============================================================ */

/* La mare vue d'en haut : herbe, eau, quelques roseaux */
function mareGp72E(c){ c.fillStyle='#8ce99a'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(40,40,976,660,180); c.fill();
  c.fillStyle='#74c0fc'; for(let k=0;k<6;k++){ c.beginPath(); c.ellipse(140+k*150,90+(k%2)*560,46,7,0,0,7); c.fill(); }
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round'; for(const [x,y] of [[1010,120],[1030,160],[990,600],[1020,640]]){ c.beginPath(); c.moveTo(x,y+60); c.lineTo(x-6,y); c.stroke(); } }
/* Une feuille de nénuphar (et sa fleur) */
function nenupharGp72E(c,x,y,r){ c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,.25,Math.PI*2-.05); c.closePath(); c.fill();
  c.strokeStyle='#237032'; c.lineWidth=3; for(let k=0;k<6;k++){ const a=.6+k*.9; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85); c.stroke(); }
  c.fillStyle='#faa2c1'; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.ellipse(x-r*.35+Math.cos(a)*14,y-r*.2+Math.sin(a)*14,14,8,a,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x-r*.35,y-r*.2,9,0,7); c.fill(); }
/* Une goutte qui tombe (vue de biais) */
function goutteGp72E(c,x,y,s=1){ c.fillStyle='#d0ebff'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y-34*s); c.quadraticCurveTo(x+22*s,y,x,y+18*s); c.quadraticCurveTo(x-22*s,y,x,y-34*s); c.fill(); c.stroke(); }
/* Un rond dans l'eau, de centre (x, y), rayon r */
function rondGp72E(c,x,y,r,{a=1,lw=9}={}){ if(!(r>2)) return; c.save(); c.globalAlpha=a; c.strokeStyle='#e7f5ff'; c.lineWidth=lw; c.beginPath(); c.arc(x,y,r,0,7); c.stroke();
  c.strokeStyle='rgba(24,100,171,.45)'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r+lw*.7,0,7); c.stroke(); c.restore(); }
/* Une pastille lettre (A, B, C) */
function pastilleGp72E(c,s,x,y,coul){ c.fillStyle='#fff'; c.strokeStyle=coul; c.lineWidth=6; c.beginPath(); c.arc(x,y,34,0,7); c.fill(); c.stroke();
  c.fillStyle=coul; c.font='900 46px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(s,x,y+2); }

FILMS['cercle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.25,'01-question':14.5,'01b-reponse':7.41,'02-commentaire':9.045,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tGoutte0=m0('goutte'), tTombe0=m0('tombe'), tMare0=m0('mare'), tCercles0=m0('cercles');
  const mq=(w,k=1)=>mot('01-question',w,k), tCentreQ=mq('centre');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tCerclesR=mr('cercles'), tTousR=mr('tous'), tGoutteR=mr('goutte'), tCentreR=mr('centre');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tCercleC=mc('cercle'), tRayonC=mc('rayon'), tTroisC=mc('trois'), tDiamC=mc('diamètre'), tReponds=mc('Réponds');
  const finTitre=tGoutte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le point de chute et les trois ronds */
  const G=[600,355], RR=[100,175,250];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un cercle, un rayon de 3 cm, le diamètre ? */
      c.fillStyle='#fff4e6'; c.fillRect(-200,-200,1456,1120);
      const O=[560,368], R=200, a=-90*Math.PI/180, M=[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)];
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,560,70,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tCercleC) cercleFA(c,...O,R,{trait:'#1864ab',lw:10,u:entreE(T,tCercleC,tCercleC+.8),centre:true});
      if(T>=tRayonC){ c.strokeStyle=ROUGE; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(...O); c.lineTo(...M); c.stroke(); }
      if(T>=tTroisC) coteFA(c,...O,...M,`3${NBSP}cm`,{dec:92,taille:50,coul:ROUGE,vis:zoom(T,tTroisC,.45)});
      if(T>=tDiamC){ c.strokeStyle=BLEU; c.lineWidth=8; c.setLineDash([22,14]); c.beginPath(); c.moveTo(O[0]-R,O[1]); c.lineTo(O[0]+R,O[1]); c.stroke(); c.setLineDash([]);
        etiquetteME(c,`diamètre${NBSP}?`,560,650,56, /* HD : cercle et étiquette plus haut, halo loin du cadre */{z:zoom(T,tDiamC,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    mareGp72E(c); nenupharGp72E(c,190,600,80);
    if(T>=q){ /* les trois ronds, le point de chute ; puis le centre et des rayons pareils */
      const enR=T>=r;
      RR.forEach(rr=>rondGp72E(c,...G,rr));
      c.fillStyle='#1864ab'; c.beginPath(); c.arc(...G,11,0,7); c.fill();
      if(!enR){ const B=[G[0]+RR[2]*Math.cos(Math.PI/6),G[1]+RR[2]*Math.sin(Math.PI/6)], C=[290,170];
        c.fillStyle='#1864ab'; c.beginPath(); c.arc(...B,11,0,7); c.arc(...C,11,0,7); c.fill();
        pastilleGp72E(c,'A',G[0],G[1]+50,BLEU); pastilleGp72E(c,'B',B[0]+52,B[1]+46,BLEU); pastilleGp72E(c,'C',C[0],C[1]-56,BLEU);
        if(T>=tCentreQ) etiquetteME(c,`le centre${NBSP}?`,560,662,46,{z:zoom(T,tCentreQ,.45),coul:ROSE}); }
      else { const u=T>=tTousR?entreE(T,tTousR,tTousR+.9):0;
        if(u>0) for(let k=0;k<6;k++){ const a=(k*60+15)*Math.PI/180; c.strokeStyle=ROUGE; c.lineWidth=8; c.lineCap='round';
          c.beginPath(); c.moveTo(...G); c.lineTo(G[0]+Math.cos(a)*RR[2]*u,G[1]+Math.sin(a)*RR[2]*u); c.stroke(); }
        if(T>=tGoutteR-.3) halo_FA(c,...G,40,1);
        c.fillStyle=T>=tGoutteR-.3?ROUGE:'#1864ab'; c.beginPath(); c.arc(...G,13,0,7); c.fill();
        if(T>=tCentreR) etiquetteME(c,'le centre',840,315,44, /* HD : tout près du point rouge, entre deux rayons */{z:zoom(T,tCentreR,.45),coul:VERT,lueur:1}); }
      tab.maj(); return; }

    /* l'accroche : une goutte tombe, puis les ronds s'agrandissent */
    if(T>=tGoutte0&&T<tMare0) goutteGp72E(c,G[0],60+(G[1]-60)*douxE(entreE(T,tGoutte0,tMare0)),1.2);
    if(T>=tMare0){ RR.forEach((rr,k)=>{ const t0=tMare0+k*.45; if(T>=t0) rondGp72E(c,...G,rr*douxE(entreE(T,t0,t0+1.4))); }); c.fillStyle='#1864ab'; c.beginPath(); c.arc(...G,9,0,7); c.fill(); }
    if(T>=tGoutte0&&T<tCercles0) etiquetteME(c,'une goutte de pluie',560,70,54,{z:zoom(T,tGoutte0,.45),coul:BLEU});
    if(T>=tCercles0) etiquetteME(c,'des cercles',560,70,58,{z:zoom(T,tCercles0,.45),coul:ORANGE,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Où est le centre'),qd(`de ces cercles${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rep=[phraseE("c'est leur centre",[mr("c'est"),mr('leur'),tCentreR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#4dabf7"/>`+
    `<circle cx="165" cy="150" r="45" fill="none" stroke="#e7f5ff" stroke-width="8"/><circle cx="165" cy="150" r="85" fill="none" stroke="#e7f5ff" stroke-width="8"/><circle cx="165" cy="150" r="125" fill="none" stroke="#e7f5ff" stroke-width="8"/>`+
    `<text x="165" y="172" font-family="Segoe UI" font-weight="800" font-size="64" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`Où est<br>le centre${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les ronds dans la mare',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['là où la goutte<br>est tombée',tq('A'),tq('tombée')],['sur le bord du<br>plus grand cercle',tq('B'),tq('cercle')],["n'importe où",tq('C'),tq('où',3)]],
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
      else if(T<com){ T>=tCentreR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
