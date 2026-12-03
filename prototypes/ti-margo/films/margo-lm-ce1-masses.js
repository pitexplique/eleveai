/* ============================================================
   Série Ti Margo, longueurs + masses CE1 — SHORT 11 : « Les courses de la semaine » (micro ce1_masse_comparer), 03/12/2026.
   Voix (validée le 02/12) : manim/voix/margo-lm-ce1-masses-short.json.
   Je range les courses : un paquet de riz de 1 kg et une boîte de biscuits de 800 g (la boîte est plus GROSSE, mais plus légère).
   Bonne réponse C (le riz) : 1 kg = 1 000 g, et 1 000 g > 800 g ; sur la balance (balanceCal), le plateau du riz descend franchement.
   Commentaire : 2 kg ou 1 500 g ? Ceinture blanche.
   ============================================================ */

/* La cuisine : le mur carrelé, le plan de travail en bois, les placards */
function cuisineLm11E(c,{plan=true}={}){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720);
  c.strokeStyle='rgba(116,192,252,.35)'; c.lineWidth=2; for(let x=0;x<1056;x+=88){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,560); c.stroke(); }
  for(let y=0;y<560;y+=88){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  if(!plan) return;
  c.fillStyle='#c08552'; c.fillRect(0,560,1056,34); c.fillStyle='#8a5a2b'; c.fillRect(0,594,1056,8);
  c.fillStyle='#f1f3f5'; c.fillRect(0,602,1056,118); c.strokeStyle='#ced4da'; c.lineWidth=4;
  for(const x of [10,360,710]){ c.strokeRect(x,614,336,106); c.fillStyle='#adb5bd'; c.fillRect(x+148,630,40,10); c.fillStyle='#f1f3f5'; } }
/* Le paquet de riz : une boîte blanche, bandeau bleu « RIZ », un bol de riz dessiné ; (x, yBas) = le milieu du bas */
function paquetRizLm11E(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-22,yBas-h-22,w+44,h+36,30); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x-w/2+8,yBas-h+8,w,h,12); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.24,[12,12,0,0]); c.fill();
  c.fillStyle='#ffffff'; c.font=`900 ${Math.round(h*.17)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('RIZ',x,yBas-h*.875);
  /* le bol de riz */
  const yb=yBas-h*.5, r=w*.3;
  c.fillStyle='#ffffff'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.ellipse(x,yb,r*.95,r*.55,0,Math.PI,2*Math.PI); c.fill(); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-r,yb); c.quadraticCurveTo(x,yb+r*1.3,x+r,yb); c.closePath(); c.fill();
  c.fillStyle='#adb5bd'; for(let k=0;k<7;k++){ c.beginPath(); c.ellipse(x-r*.7+k*r*.23,yb-r*.18-(k%2)*r*.12,5,2.5,.4,0,7); c.fill(); } }
/* La boîte de biscuits : plus GROSSE que le riz ; bandeau marron « BISCUITS », trois biscuits ronds dessinés */
function boiteBiscuitsLm11E(c,x,yBas,w,h,{lueur=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-22,yBas-h-22,w+44,h+36,30); c.fill(); }
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x-w/2+8,yBas-h+8,w,h,12); c.fill();
  c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,12); c.fill(); c.stroke();
  c.fillStyle='#7c4a12'; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h*.28,[12,12,0,0]); c.fill();
  c.fillStyle='#ffffff'; c.font=`900 ${Math.round(h*.18)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('BISCUITS',x,yBas-h*.855);
  const rb=h*.16; for(const k of [-1,0,1]){ const bx=x+k*w*.3, by=yBas-h*.55;
    c.fillStyle='#d9a066'; c.strokeStyle='#7c4a12'; c.lineWidth=3; c.beginPath(); c.arc(bx,by,rb,0,7); c.fill(); c.stroke();
    c.fillStyle='#5c3d1e'; for(const [dx,dy] of [[-.4,-.3],[.35,-.25],[0,.1],[-.25,.45],[.4,.4]]){ c.beginPath(); c.arc(bx+dx*rb,by+dy*rb,rb*.12,0,7); c.fill(); } } }
/* Un sac en toile fermé par une ficelle (pour le commentaire) ; (x, yBas) = le milieu du bas */
function sacLm11E(c,x,yBas,w,h,{coul='#ecd9b0',bord='#9c7a3c'}={}){
  c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=5; c.beginPath(); c.moveTo(x-w*.42,yBas-h*.8);
  c.quadraticCurveTo(x-w*.58,yBas-h*.4,x-w*.5,yBas-14); c.quadraticCurveTo(x-w*.5,yBas,x-w*.38,yBas); c.lineTo(x+w*.38,yBas);
  c.quadraticCurveTo(x+w*.5,yBas,x+w*.5,yBas-14); c.quadraticCurveTo(x+w*.58,yBas-h*.4,x+w*.42,yBas-h*.8);
  c.quadraticCurveTo(x+w*.12,yBas-h*.84,x+w*.09,yBas-h*.9); c.lineTo(x-w*.09,yBas-h*.9); c.quadraticCurveTo(x-w*.12,yBas-h*.84,x-w*.42,yBas-h*.8); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-w*.09,yBas-h*.9); c.lineTo(x-w*.22,yBas-h); c.lineTo(x-w*.07,yBas-h*.96); c.lineTo(x,yBas-h*1.01); c.lineTo(x+w*.07,yBas-h*.96); c.lineTo(x+w*.22,yBas-h); c.lineTo(x+w*.09,yBas-h*.9); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.13,yBas-h*.92,w*.26,h*.04,4); c.fill(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneLm11E(c,parts,x,y,taille,T,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['masses']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.36,'01-question':11.76,'01b-reponse':8.915,'02-commentaire':8.955,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tRange0=m0('range'), tPaquet0=m0('paquet'), tKilo0=m0('kilogramme'), tBisc0=m0('biscuits'), tHuit0=m0('huit');
  const mq=(w,n=1)=>mot('01-question',w,n), tLourdQ=mq('lourd');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tKgR=mr('kilogramme'), tMilleR=mr('mille'), tMille2R=mr('mille',2), tPlusR=mr('plus'), tHuitR=mr('huit'), tRizR=mr('riz'), tLourdR=mr('lourd');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tDeuxC=mc('deux'), tOuC=mc('ou'), tMilleC=mc('mille'), tQuelC=mc('quel'), tDis=mc('Dis-le');
  const finTitre=tRange0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  const KG1=`1${NBSP}kg`, G800=`800${NBSP}g`, G1000=`1${NBSP}000${NBSP}g`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 2 kg ou 1 500 g ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,62,72*zoom(T,tToiC,.4),ROSE);
      if(T>=tDeuxC-.2){ sacLm11E(c,240,705,350,470); etiquetteME(c,`2${NBSP}kg`,240,530,84,{z:zoom(T,tDeuxC,.45),coul:'#1c7ed6'}); }
      if(T>=tMilleC-.2){ sacLm11E(c,816,705,350,470,{coul:'#d3f9d8',bord:'#2b8a3e'}); etiquetteME(c,`1${NBSP}500${NBSP}g`,816,530,70,{z:zoom(T,tMilleC,.45),coul:'#2b8a3e'}); }
      if(T>=tOuC) ecrire(c,'ou',528,560,70*zoom(T,tOuC,.4),'#495057');
      if(T>=tQuelC) rondNombreE(c,'?',528,330,62,{z:zoom(T,tQuelC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=r){ /* la réponse : 1 kg = 1 000 g ; 1 000 g > 800 g ; sur la balance, le plateau du riz descend */
      cuisineLm11E(c,{plan:false}); c.fillStyle='#c08552'; c.fillRect(0,690,1056,30);
      ligneLm11E(c,[[KG1,tKgR],[` = ${G1000}`,tMilleR]],528,66,74,T);
      ligneLm11E(c,[[G1000,tMille2R,ROSE],[' > ',tPlusR],[G800,tHuitR]],528,160,74,T);
      const lu=T>=tRizR?1:0;
      const riz=(c,x,y)=>{ paquetRizLm11E(c,x,y,180,245,{lueur:lu}); etiquetteME(c,KG1,x,y-42,48,{coul:'#1c7ed6'}); };
      const bisc=(c,x,y)=>{ boiteBiscuitsLm11E(c,x,y,260,155); etiquetteME(c,G800,x,y-192,46,{coul:'#d9480f'}); };
      if(T>=tMille2R-.2){ const p=douxE(entreE(T,tMille2R-.2,tMille2R+.9));
        balanceCal(c,528,712,1.1,{penche:p,gauche:riz,droite:bisc}); }
      else { riz(c,210,690); bisc(c,846,690); }
      if(T>=tLourdR) etiquetteME(c,'le plus lourd',210,640,50,{z:zoom(T,tLourdR,.45),coul:ROSE});
      tab.maj(); return; }

    /* la cuisine : je range les courses */
    cuisineLm11E(c);
    if(T>=tPaquet0-.2){ paquetRizLm11E(c,280,560,270,380); if(T>=tKilo0) etiquetteME(c,KG1,280,488,70,{z:zoom(T,tKilo0,.45),coul:'#1c7ed6'}); }
    if(T>=tBisc0-.2){ boiteBiscuitsLm11E(c,750,560,440,290); if(T>=tHuit0) etiquetteME(c,G800,750,508,64,{z:zoom(T,tHuit0,.45),coul:'#d9480f'}); }
    if(T>=q&&T>=tLourdQ) rondNombreE(c,'?',528,110,60,{z:zoom(T,tLourdQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question\u00a0!'); const phraseQ=[qd('Qui est le plus lourd\u00a0?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis\u00a0!')];
  const rd=dit('01b-reponse'); rd('Réponse C\u00a0!');
  const rep=[rd('Un kilogramme,'),rd('c\'est mille grammes.'),rd('Mille, c\'est plus'),rd('que huit cents\u00a0:'),rd('le riz est'),rd('le plus lourd\u00a0!')];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#e7f5ff" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="12" y="196" width="306" height="42" fill="#c08552"/>`+
    `<rect x="38" y="70" width="90" height="126" rx="8" fill="#f8f9fa" stroke="#868e96" stroke-width="3"/><rect x="38" y="70" width="90" height="30" rx="8" fill="#1c7ed6"/>`+
    `<text x="83" y="93" font-family="Segoe UI" font-weight="900" font-size="22" fill="#fff" text-anchor="middle">RIZ</text>`+
    `<text x="83" y="160" font-family="Segoe UI" font-weight="800" font-size="34" fill="#1c7ed6" text-anchor="middle">1&#160;kg</text>`+
    `<rect x="150" y="110" width="150" height="86" rx="8" fill="#ffa94d" stroke="#d9480f" stroke-width="3"/>`+
    `<text x="225" y="168" font-family="Segoe UI" font-weight="800" font-size="34" fill="#7c4a12" text-anchor="middle">800&#160;g</text></svg>`;
  poserMiniature(outils,q-.3,'Qui est<br>le plus lourd&nbsp;?',miniC);
  return { clips,FIN,titre:'Les courses de la semaine',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['les biscuits',tq('A'),tq('biscuits')],['pareil',tq('B'),tq('pareil')],['le riz',tq('C'),tq('riz')]],
      tete:[[r+.1,'Réponse '],[tC,'C\u00a0!']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tRizR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
