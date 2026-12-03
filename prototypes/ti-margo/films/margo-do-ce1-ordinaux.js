/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 09 : « Le cross de l'école » (micro ce1_ordinal_jusqu_cent), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-ordinaux-short.json.
   Une fille franchit la ligne d'arrivée en tête ; j'arrive juste derrière elle (dossards).
   Bonne réponse C (deuxième) : le podium, « 1ʳᵉ » pour la fille, « 2ᵉ » pour moi (rangDO, exposant dessiné).
   Commentaire : un dossard « 30ᵉ » — comment se lit ce rang ? Ceinture blanche.
   ============================================================ */

/* Le terrain du cross : le ciel, l'herbe, la piste ; la ligne d'arrivée (deux poteaux, une banderole à damier, la ligne au sol) en xL */
function crossDo9E(c,xL){ const g=c.createLinearGradient(0,0,0,420); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#8ce99a'; c.fillRect(0,380,1056,340); c.fillStyle='#e8b98a'; c.fillRect(0,520,1056,140);
  c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(0,518,1056,4); c.fillRect(0,658,1056,4);
  if(xL===null) return;
  c.fillStyle='#fff'; c.fillRect(xL-8,520,16,140);
  for(const y of [530,560,590,620,650]) { c.fillStyle='#212529'; c.fillRect(xL-8,y,8,15); c.fillRect(xL,y+15,8,15); }
  c.fillStyle='#495057'; c.fillRect(xL-6,120,12,410);
  c.fillStyle='#495057'; c.fillRect(xL+260-6,110,12,380);
  for(let i=0;i<12;i++) for(let j=0;j<2;j++){ c.fillStyle=(i+j)%2?'#212529':'#fff'; c.fillRect(xL+i*21.7,120+j*22,21.7,22); } }
/* Un enfant qui court (style des copains) : (x, y) = les pieds ; dossard ; coul = maillot ; fille = queue de cheval ; k = phase de la course */
function coureurDo9E(c,x,y,s,{coul='#e64980',peau='#c68642',fille=true,dossard='',k=0,lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(0,-80,85,110,0,0,7); c.fill(); }
  const a=Math.sin(k)*.5; c.strokeStyle=peau; c.lineWidth=12; c.lineCap='round';
  c.beginPath(); c.moveTo(-8,-40); c.lineTo(-8+Math.sin(a)*30,0); c.moveTo(8,-40); c.lineTo(8-Math.sin(a)*30,0); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(-8+Math.sin(a)*30,0,12,6,0,0,7); c.ellipse(8-Math.sin(a)*30,0,12,6,0,0,7); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-24,-58,48,24,6); c.fill();
  c.fillStyle=coul; c.beginPath(); c.roundRect(-28,-118,56,66,14); c.fill();
  if(dossard){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(-18,-106,36,30,4); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.font='800 20px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(dossard,0,-90); }
  c.strokeStyle=peau; c.lineWidth=10; c.beginPath(); c.moveTo(-26,-108); c.lineTo(-40,-80+Math.sin(a)*14); c.moveTo(26,-108); c.lineTo(40,-80-Math.sin(a)*14); c.stroke();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-150,30,0,7); c.fill();
  c.fillStyle='#3b2314'; c.beginPath(); c.arc(0,-158,31,Math.PI*1.05,Math.PI*1.95); c.fill();
  if(fille){ c.beginPath(); c.ellipse(-36,-150,12,26,.6,0,7); c.fill(); c.fillStyle='#e64980'; c.beginPath(); c.arc(-28,-162,6,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-10,-150,4,0,7); c.arc(10,-150,4,0,7); c.fill();
  c.strokeStyle='#7f3b1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-140,9,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le dossard blanc de Ti Margo (dessiné sur le ventre de copainE 'margo') : (x, y) = les pieds ; s = l'échelle de copainE */
function dossardDo9E(c,x,y,s){ c.save(); c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=2; c.beginPath(); c.roundRect(x-17*s,y-92*s,34*s,26*s,4); c.fill(); c.stroke(); c.restore(); }
/* Le podium : marche du milieu (1), de gauche (2), de droite (3) ; renvoie le haut de chaque marche */
function podiumDo9E(c,x,yBas,w){ const m=[[0,w*.5],[-1,w*.34],[1,w*.22]], dw=w/3;
  const res={}; m.forEach(([p,h],i)=>{ const xx=x+p*dw-dw/2; c.fillStyle=['#ffd43b','#dee2e6','#e8b98a'][i]; c.strokeStyle='#868e96'; c.lineWidth=4;
    c.beginPath(); c.roundRect(xx,yBas-h,dw,h,[10,10,0,0]); c.fill(); c.stroke(); res[i+1]=[x+p*dw,yBas-h]; }); return res; }

FILMS['ordinaux']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.61,'01-question':11.96,'01b-reponse':7.755,'02-commentaire':6.39,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCross0=m0('cross'), tArr0=m0('J\'arrive'), tPrem0=m0('première');
  const mq=(w,n=1)=>mot('01-question',w,n), tPlaceQ=mq('place');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPremR=mr('première'), tDeuxR=mr('deuxième'), tSuisR=mr('suis'), tDeux2R=mr('deuxième',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tRangC=mc('rang'), tDis=mc('Dis-le');
  const finTitre=tCross0-.5;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : un dossard « 30ᵉ » */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,62,68*zoom(T,tToiC,.4),ROSE);
      const z=zoom(T,com+.1,.4); c.save(); c.translate(528,380); c.scale(Math.min(1.1,z),Math.min(1.1,z));
      c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(-232,-152,480,320,24); c.fill();
      c.fillStyle='#fff'; c.strokeStyle='#1c7ed6'; c.lineWidth=10; c.beginPath(); c.roundRect(-240,-160,480,320,24); c.fill(); c.stroke();
      c.fillStyle='#adb5bd'; for(const [px,py] of [[-205,-125],[205,-125],[-205,125],[205,125]]){ c.beginPath(); c.arc(px,py,10,0,7); c.fill(); }
      c.restore(); if(z>0) rangDO(c,30,528,380,170,{z});
      if(T>=tRangC) rondNombreE(c,'?',870,210,60,{z:zoom(T,tRangC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=r){ /* le podium */
      crossDo9E(c,null);
      const p=podiumDo9E(c,528,690,660);
      coureurDo9E(c,p[1][0],p[1][1],1.55,{dossard:' ',lueur:T>=tPremR&&T<tDeuxR?1:0});
      copainE(c,'margo',p[2][0],p[2][1],1.35,T>=tDeuxR?1:0); dossardDo9E(c,p[2][0],p[2][1],1.35);
      if(T>=tPremR) rangDO(c,1,p[1][0],p[1][1]+100,80,{fem:true,z:zoom(T,tPremR,.45),carton:true});
      if(T>=tDeuxR) rangDO(c,2,p[2][0],p[2][1]+100,80,{z:zoom(T,tDeuxR,.45),carton:true,lueur:T>=tDeux2R?1:0});
      tab.maj(); return; }

    /* l'arrivée : la fille passe la ligne, je suis juste derrière */
    const xL=600; crossDo9E(c,xL);
    const u=douxE(entreE(T,finTitre,tPrem0+.4)), k=T*9;
    coureurDo9E(c,340+420*u,645,2.1,{dossard:' ',k:u<1?k:0});
    copainE(c,'margo',110+360*u,645,2,0); dossardDo9E(c,110+360*u,645,2);
    if(T>=tArr0) etiquetteME(c,'moi',110+360*u,268,46,{z:zoom(T,tArr0,.45),coul:'#2b8a3e'});
    if(T>=tPrem0) etiquetteME(c,'la première',340+420*u,212,46,{z:zoom(T,tPrem0,.45),coul:ROSE});
    if(T>=q&&T>=tPlaceQ) rondNombreE(c,'?',510-380*0+0,90,56,{z:zoom(T,tPlaceQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle est ma place ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep=[rd('Juste après la première,'),rd('c\'est la deuxième place.'),rd('Je suis deuxième !')];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#e7f5ff" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="115" y="110" width="100" height="128" fill="#ffd43b" stroke="#868e96" stroke-width="3"/><rect x="18" y="160" width="97" height="78" fill="#dee2e6" stroke="#868e96" stroke-width="3"/><rect x="215" y="190" width="97" height="48" fill="#e8b98a" stroke="#868e96" stroke-width="3"/>`+
    `<text x="165" y="195" font-family="Segoe UI" font-weight="800" font-size="56" fill="#212529" text-anchor="middle">1</text><text x="66" y="225" font-family="Segoe UI" font-weight="800" font-size="56" fill="#212529" text-anchor="middle">2</text>`+
    `<text x="165" y="80" font-family="Segoe UI" font-weight="800" font-size="70" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Quelle est<br>ma place&nbsp;?',miniC);
  return { clips,FIN,titre:'Le cross de l\'école',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['premier',tq('A'),tq('premier')],['troisième',tq('B'),tq('troisième')],['deuxième',tq('C'),tq('deuxième')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSuisR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
