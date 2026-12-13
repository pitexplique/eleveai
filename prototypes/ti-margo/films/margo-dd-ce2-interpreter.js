/* ============================================================
   Série Ti Margo, durées et données CE2 (lot 4 de la fin du CE2) — SHORT 58 : « Les nids de la falaise » (micro ce2_donnees_interpreter), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-dd-ce2-interpreter-short.json.
   Diagramme des nids : mouettes 9, goélands 6, cormorans 3 (1 carreau = 1 nid).
   Combien de nids de mouettes de plus que de cormorans ? A 12, B 3, C 6 → C (9 − 3 = 6, l'écart surligné ; 12 = une addition). À toi : en tout ?
   Dessins propres à l'épisode (suffixe Dd58) : diagramme, oiseaux, falaise. Ceinture blanche.
   ============================================================ */

/* Un diagramme en barres : x0 = bord gauche, yb = la ligne du bas, ux × uy = un carreau ; barres = [[étiquette, n, colonne, couleur]] (2 carreaux de large)
   labs = instants d'apparition des étiquettes ; ecart = [i, a, b, v] : la part de la barre i entre a et b surlignée (v = 0 → 1), pointillé depuis la hauteur a */
function diagrammeDd58E(c,o){ const {x0,yb,ux,uy,nc,nl,barres,lueur={},z=1,tEt=50,ecart=null,T=0,labs=null}=o; const W=nc*ux, H=nl*uy;
  const bx=i=>x0+barres[i][2]*ux, top=n=>yb-n*uy, R={bx,top,W,H};
  if(z<=0) return R; c.save(); if(z<1){ const k=Math.min(1.06,z); c.translate(x0+W/2,yb-H/2); c.scale(k,k); c.translate(-x0-W/2,-yb+H/2); c.globalAlpha=Math.min(1,z); }
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.roundRect(x0-26+8,yb-H-26+8,W+52,H+26+tEt*1.6,16); c.fill();
  c.fillStyle='#fffdf3'; c.beginPath(); c.roundRect(x0-26,yb-H-26,W+52,H+26+tEt*1.6,16); c.fill();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=0;k<=nc;k++){ c.beginPath(); c.moveTo(x0+k*ux,yb-H); c.lineTo(x0+k*ux,yb); c.stroke(); } for(let k=0;k<=nl;k++){ c.beginPath(); c.moveTo(x0,yb-k*uy); c.lineTo(x0+W,yb-k*uy); c.stroke(); }
  barres.forEach(([lab,n,col,coul],i)=>{ const x=bx(i), l=lueur[i]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.7*Math.min(1,l)})`; c.fillRect(x-10,top(n)-10,2*ux+20,n*uy+10); }
    c.fillStyle=coul; c.fillRect(x,top(n),2*ux,n*uy); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=3; for(let k=1;k<n;k++){ c.beginPath(); c.moveTo(x,top(k)); c.lineTo(x+2*ux,top(k)); c.stroke(); }
    c.strokeStyle=l>0?'#e8590c':'rgba(0,0,0,.5)'; c.lineWidth=l>0?6:3; c.strokeRect(x,top(n),2*ux,n*uy);
    if(!labs||T>=labs[i]){ c.font=`800 ${tEt}px "Segoe UI"`; const w=c.measureText(lab).width, t=w>3*ux-8?tEt*(3*ux-8)/w:tEt; c.font=`800 ${t}px "Segoe UI"`;
      c.fillStyle=l>0?'#d9480f':'#212529'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(lab,x+ux,yb+tEt*.8); } });
  if(ecart){ const [i,a,b,v,j]=ecart; if(v>0){ const x=bx(i); c.fillStyle=`rgba(255,146,43,${.6*Math.min(1,v)})`; c.fillRect(x,top(b),2*ux,(b-a)*uy); c.strokeStyle='#d9480f'; c.lineWidth=6; c.strokeRect(x,top(b),2*ux,(b-a)*uy);
    c.setLineDash([12,10]); c.lineWidth=4; c.beginPath(); c.moveTo(bx(j),top(a)); c.lineTo(x+2*ux,top(a)); c.stroke(); c.setLineDash([]); } }
  c.strokeStyle='#343a40'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,yb-H-10); c.lineTo(x0,yb); c.lineTo(x0+W+10,yb); c.stroke();
  c.restore(); return R; }
function encreDd58(c,txt,x,y,t=46,coul='#212529'){ c.font=`800 ${t}px "Segoe UI"`; c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+2); }
/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneDd58E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2;
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; if(T>=t) encreDd58(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); }
/* Un oiseau de mer en vol (centre x, y ; s ≈ 1 → 120 px d'envergure ; sorte = mouette | goeland | cormoran ; b = battement) */
function oiseauDd58E(c,x,y,s=1,sorte='mouette',b=0){ const C={mouette:['#fff','#adb5bd','#fab005'],goeland:['#ced4da','#495057','#fab005'],cormoran:['#343a40','#212529','#868e96']}[sorte];
  c.save(); c.translate(x,y); c.scale(s,s); const h=18*Math.sin(b);
  c.fillStyle=C[0]; c.strokeStyle=C[1]; c.lineWidth=4; c.lineJoin='round';
  c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-30,-26-h,-62,-6-h*1.6); c.quadraticCurveTo(-34,-6,0,8); c.quadraticCurveTo(34,-6,62,-6-h*1.6); c.quadraticCurveTo(30,-26-h,0,0); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(0,6,13,20,0,0,7); c.fill(); c.stroke();
  c.fillStyle=C[2]; c.beginPath(); c.moveTo(-4,-8); c.lineTo(4,-8); c.lineTo(0,-22); c.closePath(); c.fill(); c.restore(); }
/* Un nid sur la corniche (x, y = le bas) */
function nidDd58E(c,x,y,s=1){ c.fillStyle='#a0703c'; c.beginPath(); c.ellipse(x,y-8*s,30*s,12*s,0,0,7); c.fill(); c.strokeStyle='#6b4423'; c.lineWidth=3; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x-28*s,y-8*s+k*3); c.lineTo(x+28*s,y-10*s-k*3); c.stroke(); }
  c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x-8*s,y-16*s,7*s,0,7); c.arc(x+8*s,y-17*s,7*s,0,7); c.fill(); }
/* La falaise au-dessus de la mer */
function falaiseDd58E(c,T){ const g=c.createLinearGradient(0,-200,0,500); g.addColorStop(0,'#74c0fc'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#1971c2'; c.fillRect(-200,600,1456,320); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=4; for(let i=0;i<12;i++){ const x=-160+i*130+20*Math.sin(T*1.4+i); c.beginPath(); c.arc(x,650+(i%3)*40,22,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  c.fillStyle='#d9c4a0'; c.beginPath(); c.moveTo(-200,-200); c.lineTo(520,-200); c.lineTo(560,40); c.lineTo(500,200); c.lineTo(580,360); c.lineTo(520,520); c.lineTo(600,640); c.lineTo(-200,640); c.closePath(); c.fill();
  c.strokeStyle='#b39b72'; c.lineWidth=5; for(const y of [130,290,450]){ c.beginPath(); c.moveTo(-200,y); c.lineTo(520,y); c.stroke(); }
  for(const [x,y] of [[60,130],[240,130],[400,130],[120,290],[320,290],[60,450],[260,450],[440,450]]) nidDd58E(c,x,y,1.1); }

FILMS['interpreter']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.785,'01-question':12.84,'01b-reponse':7.305,'02-commentaire':5.955,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCompte0=m0('compte'), tNids0=m0('nids'), tFalaise0=m0('falaise'), tDiagramme0=m0('diagramme'), tMouettes0=m0('mouettes'), tGoelands0=m0('goélands'), tCormorans0=m0('cormorans');
  const mq=(w,k=1)=>mot('01-question',w,k), tMouettesQ=mq('mouettes'), tPlusQ=mq('plus'), tCormoransQ=mq('cormorans');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tNeufR=mr('Neuf'), tMoinsR=mr('moins'), tTroisR=mr('trois'), tSixR=mr('six'), tNidsR=mr('nids'), tDouzeR=mr('Douze'), tAdditionR=mr('addition');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tToutC=mc('tout'), tReponds=mc('Réponds');
  const finTitre=tCompte0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e', ROUGE='#c92a2a';
  /* le diagramme : x 120 → 1000 (ux 88), y 160 → 560 (uy 40) ; barres en colonnes 0,5, 3,5, 6,5 */
  const DG={x0:120,yb:560,ux:88,uy:40,nc:10,nl:10,tEt:50,barres:[['mouettes',9,.5,'#74c0fc'],['goélands',6,3.75,'#74c0fc'],['cormorans',3,7,'#74c0fc']]};
  const SORTES=['mouette','goeland','cormoran'];
  const voile=(c,a=.35)=>{ c.fillStyle=`rgba(33,37,41,${a})`; c.fillRect(-200,-200,1456,1120); };
  function haut(c){ etiquetteME(c,'nids sur la falaise',290,40,48,{coul:BLEU}); etiquetteME(c,'1 carreau = 1 nid',790,40,46,{coul:ROUGE}); }
  /* un oiseau au-dessus de chaque barre */
  function oiseaux(c,T,R,quand=[-1,-1,-1]){ DG.barres.forEach(([l,n],i)=>{ if(T>=quand[i]) oiseauDd58E(c,R.bx(i)+DG.ux,R.top(n)-46,.75,SORTES[i],T*5+i); }); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : en tout ? */
      falaiseDd58E(c,T); voile(c);
      const R=diagrammeDd58E(c,{...DG,lueur:{0:.5,1:.5,2:.5}}); haut(c); oiseaux(c,T,R);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,850,210,56,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tToutC) etiquetteME(c,`en tout${NBSP}?`,850,330,60,{z:zoom(T,tToutC,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* la question, puis la réponse : l'écart entre 3 et 9 */
      const enR=T>=r; falaiseDd58E(c,T); voile(c);
      const lueur={}; if(T>=tMouettesQ||enR) lueur[0]=1; if(T>=tCormoransQ||enR) lueur[2]=1;
      const R=diagrammeDd58E(c,{...DG,lueur,ecart:enR&&T>=tMoinsR?[0,3,9,entreE(T,tMoinsR,tMoinsR+.5),2]:null}); haut(c); oiseaux(c,T,R);
      if(!enR){ if(T>=tPlusQ) etiquetteME(c,`de plus${NBSP}?`,850,230,58,{z:zoom(T,tPlusQ,.45),coul:ROSE,lueur:1}); }
      else { if(T>=tSixR) encreDd58(c,'6',R.bx(0)+DG.ux,R.top(6),Math.min(1.1,zoom(T,tSixR,.4))*80,'#fff');
        c.fillStyle='rgba(255,253,243,.97)'; c.beginPath(); c.roundRect(665,160,365,190,20); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=4; c.stroke();
        ligneDd58E(c,T,852,215,[['9',tNeufR,BLEU],['−',tMoinsR,'#212529'],['3',tTroisR,BLEU],['=',tSixR,'#212529'],['6',tSixR,VERT]],76,320);
        if(T>=tDouzeR) encreDd58(c,`✗ 12${NBSP}: une addition`,848,300,34,ROUGE); }
      tab.maj(); return; }

    /* l'accroche : la falaise, les nids, les oiseaux en vol ; puis le diagramme */
    falaiseDd58E(c,T);
    [[700,180,'mouette',0],[880,300,'goeland',1.3],[760,420,'cormoran',2.1],[960,140,'mouette',.7]].forEach(([x,y,s,d])=>oiseauDd58E(c,x+40*Math.sin(T*.6+d),y+20*Math.sin(T*.9+d),1.1,s,T*5+d));
    if(T>=tNids0&&T<tDiagramme0) etiquetteME(c,'des nids sur la falaise',528,600,52,{z:zoom(T,tNids0,.45),coul:BLEU});
    if(T>=tDiagramme0){ voile(c,.35*Math.min(1,entreE(T,tDiagramme0,tDiagramme0+.3))); const R=diagrammeDd58E(c,{...DG,z:zoom(T,tDiagramme0,.45),T,labs:[tMouettes0,tGoelands0,tCormorans0],
        lueur:{0:T>=tMouettes0&&T<tGoelands0?1:0,1:T>=tGoelands0&&T<tCormorans0?1:0,2:T>=tCormorans0&&T<tCormorans0+1?1:0}});
      if(zoom(T,tDiagramme0,.45)>=1){ haut(c); oiseaux(c,T,R,[tMouettes0,tGoelands0,tCormorans0]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de nids'),qd('de mouettes de plus'),qd(`que de cormorans${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE('9 − 3 = 6',[tNeufR,tMoinsR,tTroisR,tSixR,tSixR])];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#1971c2"/>`+
    `<rect x="30" y="30" width="270" height="240" rx="14" fill="#fffdf3"/><line x1="55" y1="230" x2="285" y2="230" stroke="#343a40" stroke-width="5"/><line x1="55" y1="50" x2="55" y2="230" stroke="#343a40" stroke-width="5"/>`+
    `<rect x="70" y="68" width="55" height="162" fill="#74c0fc"/><rect x="70" y="68" width="55" height="108" fill="#ff922b" stroke="#d9480f" stroke-width="4"/><rect x="145" y="122" width="55" height="108" fill="#74c0fc"/><rect x="220" y="176" width="55" height="54" fill="#74c0fc"/>`+
    `<line x1="125" y1="176" x2="220" y2="176" stroke="#d9480f" stroke-width="4" stroke-dasharray="8 6"/><text x="98" y="140" font-family="Segoe UI" font-weight="800" font-size="46" text-anchor="middle" fill="#fff">?</text></svg>`;
  poserMiniature(outils,q-.3,`Combien de<br>plus${NBSP}?`,miniC);
  return { clips,FIN,titre:'Les nids de la falaise',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['12',tq('A'),tq('douze')],['3',tq('B'),tq('trois')],['6',tq('C'),tq('six')]],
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
