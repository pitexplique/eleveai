/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 56 : « Les dauphins du large » (micro ce2_donnees_lire_graphique), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-lire-diagramme-short.json.
   Diagramme « dauphins vus », 1 carreau = 2 dauphins : lundi 2 carreaux, mardi 5, mercredi 3.
   Combien de dauphins mercredi ? A 3, B 8, C 6 → C (2, 4, 6 ; 3 × 2 = 6 ; 3 = l'échelle oubliée). À toi : quel jour le plus ?
   Dessins propres à l'épisode (suffixe Dd56) : diagramme, dauphin, mer, voilier. Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres sur quadrillage : x0 = bord gauche, yb = la ligne du bas, u = un carreau ; barres = [[étiquette, n, colonne, couleur]] (2 carreaux de large) */
function diagrammeDd56E(c,o){ const {x0,yb,u,nc,nl,barres,lueur={},z=1,tEt=56,pointille=null}=o; const W=nc*u, H=nl*u;
  const bx=i=>x0+barres[i][2]*u, top=n=>yb-n*u, R={bx,top,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-26+8,yb-H-26+8,W+52,H+26+tEt*1.6,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-26,yb-H-26,W+52,H+26+tEt*1.6,16); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*u,yb-H); c.lineTo(x0+k*u,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*u); c.lineTo(x0+W,yb-k*u); c.stroke(); }
  barres.forEach(([lab,n,col,coul],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(x-10,top(n)-10,2*u+20,n*u+10); }
    c.fillStyle=coul; c.fillRect(x,top(n),2*u,n*u); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*u,top(k)); c.stroke(); }
    c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*u,n*u);
    c.font=`800 ${tEt}px "Segoe UI"`; c.fillStyle=l>0?'#d9480f':'#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab,x+u,yb+tEt*.8); });
  if(pointille!=null){ const [i,u2]=pointille, y=top(barres[i][1]); c.strokeStyle='#e8590c'; c.lineWidth=4; c.setLineDash([12,10]); c.beginPath(); c.moveTo(bx(i),y); c.lineTo(bx(i)+(x0-bx(i))*Math.min(1,u2),y); c.stroke(); c.setLineDash([]); }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,yb-H-10); c.lineTo(x0,yb); c.lineTo(x0+W+10,yb); c.stroke();
  c.restore(); return R; }
function encreDd56(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Un dauphin qui saute (centre x, y ; s ; a = l'angle) */
function dauphinDd56E(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.rotate(a); c.scale(s,s);
  c.fillStyle='#5c7cfa'; c.beginPath(); c.moveTo(-90,0); c.quadraticCurveTo(-20,-46,70,-14); c.quadraticCurveTo(96,-8,110,0); c.quadraticCurveTo(90,4,70,8); c.quadraticCurveTo(-10,30,-90,0); c.fill();
  c.fillStyle='#dbe4ff'; c.beginPath(); c.moveTo(-60,6); c.quadraticCurveTo(0,26,66,8); c.quadraticCurveTo(0,12,-60,6); c.fill();
  c.fillStyle='#4c6ef5'; c.beginPath(); c.moveTo(-6,-28); c.lineTo(14,-58); c.lineTo(26,-24); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-86,0); c.lineTo(-122,-24); c.lineTo(-108,2); c.lineTo(-122,26); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(10,12); c.lineTo(-6,34); c.lineTo(26,12); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(70,-10,4.5,0,7); c.fill(); c.restore(); }
function merDd56E(c,T){ const g=c.createLinearGradient(0,-200,0,330); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-200,-200,1456,530);
  c.fillStyle='#1971c2'; c.fillRect(-200,330,1456,600); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4;
  for(let r=0;r<6;r++) for(let i=0;i<9;i++){ const x=-160+i*160+(r%2)*80+20*Math.sin(T*1.5+r), y=370+r*60; c.beginPath(); c.arc(x,y,24,Math.PI*1.1,Math.PI*1.9); c.stroke(); } }
function voilierDd56E(c,x,y){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(x,y-20); c.lineTo(x,y-260); c.lineTo(x+150,y-30); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x-10,y-40); c.lineTo(x-10,y-220); c.lineTo(x-110,y-40); c.closePath(); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(x-4,y-10); c.lineTo(x-4,y-270); c.stroke();
  c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(x-170,y-14); c.lineTo(x+190,y-14); c.lineTo(x+140,y+40); c.lineTo(x-130,y+40); c.closePath(); c.fill(); }

FILMS['lire-diagramme']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.335,'01-question':12.22,'01b-reponse':8.525,'02-commentaire':5.64,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCompte0=m0('compte'), tDauphins0=m0('dauphins'), tLarge0=m0('large'), tDiagramme0=m0('diagramme'), tCarreau0=m0('carreau'), tDeux0=m0('deux'), tDauphins0b=m0('dauphins',2);
  const mq=(w,k=1)=>mot('01-question',w,k), tMercrediQ=mq('mercredi');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tTroisR=mr('Trois'), tCarreauxR=mr('carreaux'), tDeuxR=mr('deux'), tDeuxR2=mr('deux',2), tQuatreR=mr('quatre'), tSixR=mr('six'), tDauphinsR=mr('dauphins'),
    tTroisR2=mr('Trois',2), tOublierR=mr('oublier'), tEchelleR=mr("l'échelle");
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tPlusC=mc('plus'), tReponds=mc('Réponds');
  const finTitre=tCompte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', ROUGE='#c92a2a';
  /* le diagramme : 11 carreaux de 80 de large (x 120 → 1000), 6 de haut (y 110 → 590) ; barres en colonnes 1, 4, 7 */
  const DG={x0:153,yb:590,u:74, /* HD : carreaux de 74 (feuille plus basse, ≥ 15 px sous les étiquettes du haut) */nc:11,nl:6,barres:[['lundi',2,1,'#4dabf7'],['mardi',5,4,'#4dabf7'],['mercredi',3,7,'#4dabf7']]};
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };
  function haut(c,T,{titre=true,echelle=true,lE=0}={}){ if(titre) etiquetteME(c,'dauphins vus',190,56,44,{coul:BLEU}); if(echelle) etiquetteME(c,`1 carreau = 2 dauphins`,775,56,42,{coul:ROUGE,lueur:lE}); } /* HD : titre à gauche, échelle à droite, bien séparés, loin du cadre */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : quel jour le plus ? */
      merDd56E(c,T); voile(c);
      diagrammeDd56E(c,DG); haut(c,T,{echelle:false}); /* HD : « À toi » et « le plus ? » à la place de l'échelle, hors de la grille */
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,565,56,44,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tPlusC) etiquetteME(c,`le plus${NBSP}?`,830,56,44,{z:zoom(T,tPlusC,.45),coul:ROSE});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse */
      const enR=T>=r; merDd56E(c,T); voile(c);
      const R=diagrammeDd56E(c,{...DG,lueur:T>=tMercrediQ||enR?{2:1}:{}});
      haut(c,T,{titre:!enR||T<tTroisR,lE:enR&&T>=tCarreauxR&&T<tSixR?1:0});
      if(!enR&&T>=tMercrediQ) rondNombreE(c,'?',R.bx(2)+DG.u,R.top(3)-60,44,{z:zoom(T,tMercrediQ,.5),coul:ORANGE});
      if(enR){ [[tDeuxR2,1,'2'],[tQuatreR,2,'4'],[tSixR,3,'6']].forEach(([t,k,s])=>{ if(T>=t) encreDd56(c,s,R.bx(2)+DG.u,R.top(k)+DG.u/2,Math.min(1.1,zoom(T,t,.4))*58,'#fff'); });
        if(T>=tTroisR&&T<tTroisR2) etiquetteME(c,T>=tSixR?`3 × 2 = 6`:`3 × 2`,200,52,48,{z:zoom(T,tTroisR,.45),coul:'#2b8a3e'});
        if(T>=tTroisR2) etiquetteME(c,`✗ 3${NBSP}: échelle oubliée`,250,52,40, /* HD : à la place du titre, hors de la grille */{z:zoom(T,tTroisR2,.45),coul:ROUGE}); }
      tab.maj(); return; }

    /* l'accroche : la mer, les dauphins qui sautent, le voilier ; puis le diagramme */
    merDd56E(c,T); voilierDd56E(c,820,420);
    [[200,330,0],[420,300,1.3]].forEach(([x,y,d],i)=>{ const ph=(T*.7+d)%2; if(ph<1){ const a=Math.PI*ph; dauphinDd56E(c,x+120*ph,y-150*Math.sin(a),1.1,-.9+1.8*ph); } });
    if(T>=tDauphins0&&T<tDiagramme0) etiquetteME(c,'des dauphins au large',528,100,54,{z:zoom(T,tDauphins0,.45),coul:BLEU});
    if(T>=tDiagramme0){ voile(c,.35*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))); diagrammeDd56E(c,{...DG,z:zoom(T,tDiagramme0,.45)});
      haut(c,T,{echelle:T>=tCarreau0,lE:T>=tCarreau0&&T<tDauphins0b+.8?1:0}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de dauphins'),qd(`ai-je vus mercredi${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('2, 4, 6 dauphins',[tDeuxR2,tQuatreR,tSixR,tDauphinsR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#1971c2"/>`+
    `<rect x="30" y="30" width="270" height="240" rx="14" fill="#fffdf3"/><line x1="55" y1="230" x2="285" y2="230" stroke="#343a40" stroke-width="5"/><line x1="55" y1="50" x2="55" y2="230" stroke="#343a40" stroke-width="5"/>`+
    `<rect x="75" y="170" width="50" height="60" fill="#4dabf7"/><rect x="145" y="80" width="50" height="150" fill="#4dabf7"/><rect x="215" y="140" width="50" height="90" fill="#4dabf7" stroke="#e8590c" stroke-width="5"/>`+
    `<text x="240" y="120" font-family="Segoe UI" font-weight="800" font-size="48" text-anchor="middle" fill="#c92a2a">?</text></svg>`;
  poserMiniature(outils,q-.3,`1 carreau = 2${NBSP}:<br>combien${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les dauphins du large',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['3',tq('A'),tq('trois')],['8',tq('B'),tq('huit')],['6',tq('C'),tq('six')]],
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
      else if(T<com){ T>=tSixR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
