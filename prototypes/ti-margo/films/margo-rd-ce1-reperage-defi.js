/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 08 : « Le sac de billes caché » (micro ce1_reperage_defi), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-reperage-defi-short.json.
   Ma grande sœur a caché mon sac de billes et m'a écrit le chemin : 3 →, 1 ←, 2 ↑. Je pars de la case verte.
   A (3 →, 2 ↑ : on a oublié le ←) ; B (2 →, 2 ↑) = bonne réponse ; C (2 →, 1 ↑). 3 − 1 = 2. Commentaire : 4 → puis 4 ←. Ceinture blanche.
   ============================================================ */

/* Le sac de billes (tissu violet, cordon, billes qui dépassent) */
function sacBillesRd8E(c,x,y,s,{lueur=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,s*.75,0,7); c.fill(); }
  c.fillStyle='#7048e8'; c.strokeStyle='#5f3dc4'; c.lineWidth=3; c.beginPath(); c.moveTo(x-s*.18,y-s*.22); c.quadraticCurveTo(x-s*.5,y+s*.1,x-s*.3,y+s*.36); c.lineTo(x+s*.3,y+s*.36); c.quadraticCurveTo(x+s*.5,y+s*.1,x+s*.18,y-s*.22); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#fab005'; c.lineWidth=4; c.beginPath(); c.moveTo(x-s*.2,y-s*.18); c.lineTo(x+s*.2,y-s*.18); c.stroke();
  [['#fa5252',-.1],['#4dabf7',.06],['#40c057',.2]].forEach(([co,dx])=>{ c.fillStyle=co; c.beginPath(); c.arc(x+dx*s,y-s*.3,s*.08,0,7); c.fill(); }); }
/* Le pion : moi (vert, avec deux yeux) */
function pionMargoRd8E(c,x,y,s){ c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x,y+s*.36,s*.32,s*.08,0,0,7); c.fill();
  c.fillStyle='#51cf66'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(x,y,s*.32,0,7); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(x-s*.12,y-s*.08,s*.1,0,7); c.arc(x+s*.12,y-s*.08,s*.1,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-s*.1,y-s*.07,s*.05,0,7); c.arc(x+s*.14,y-s*.07,s*.05,0,7); c.fill(); }
function pasRd8E(T,i0,j0,pas){ let i=i0, j=j0; for(const [t,di,dj] of pas){ const u=douxE(entreE(T,t,t+.3)); i+=di*u; j+=dj*u; } return [i,j]; }

FILMS['reperage-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.9,'01-question':13.04,'01b-reponse':8.195,'02-commentaire':9.945,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSoeur0=m0('sœur'), tCache0=m0('caché'), tSac0=m0('sac'), tEcrit0=m0('écrit'), tChemin0=m0('chemin');
  const mq=(w,n=1)=>mot('01-question',w,n), tTroisQ=mq('Trois'), tUneQ=mq('une'), tDeuxQ=mq('deux'), tOuQ=mq('Où'), tAQ=mq('A'), tBQ=mq('B'), tCQ=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tTroisR=mr('Trois'), tMoinsR=mr('moins'), tUnR=mr('un'), tDeuxR=mr('deux'), tDeux2R=mr('deux',2), tTrouveR=mr('Trouvé');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tQuatreC=mc('quatre'), tQuatre2C=mc('quatre',2), tOuC=mc('Où'), tDis=mc('Dis-le');
  const finTitre=tSoeur0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', VERT='#2b8a3e';
  const G={x:60,y:150,s:118,cols:5,rows:4};
  const PL={A:[3,3],B:[2,3],C:[2,2]};

  function grille(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
    const R=quadrillageRD(c,G,{fond:'#fff',trait:'#adb5bd',lettres:false,nombres:false,cases:{A1:{coul:'#b2f2bb',u:1}}});
    ecrire(c,'départ',R.caseXY(0,1)[0],G.y+G.rows*G.s+36,34,VERT); return R; }
  const programme=(c,liste,x,y0,dy,s,T)=>liste.forEach(([t,d,nb,lu],k)=>{ if(T>=t) carteFlecheRD(c,x,y0+k*dy,s,d,{z:zoom(T,t,.4),nb,lueur:lu||0}); });

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 4 → puis 4 ← */
      const R=grille(c);
      const pas=[...[0,1,2,3].map(k=>[tQuatreC+.3+k*.3,1,0]),...[0,1,2,3].map(k=>[tQuatre2C+.3+k*.3,-1,0])];
      const [i,j]=pasRd8E(T,0,1,pas), [x,y]=R.caseXY(i,j); pionMargoRd8E(c,x,y,G.s*1.25);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,370,80,64*zoom(T,tToiC,.4),ROSE);
      programme(c,[[tQuatreC,'d',4],[tQuatre2C,'g',4]],820,260,170,120,T);
      if(T>=tOuC) rondNombreE(c,'?',860,600,58,{z:zoom(T,tOuC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T<q){ /* l'accroche : le mot de ma sœur */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=finTitre) sacBillesRd8E(c,220,330,260*Math.min(1.1,zoom(T,finTitre,.4)));
      if(T>=tSac0+.5){ c.fillStyle='#ffd8a8'; c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.roundRect(70,160,300,330,24); c.fill(); c.stroke(); ecrire(c,'?',220,340,160*zoom(T,tSac0+.5,.4),ORANGE); }
      if(T>=tEcrit0-.2){ const z=Math.min(1.05,zoom(T,tEcrit0-.2,.4)); c.save(); c.translate(700,360); c.rotate(.04); c.scale(z,z);
        c.fillStyle='#fff9db'; c.strokeStyle='#e9c46a'; c.lineWidth=4; c.beginPath(); c.roundRect(-230,-280,460,560,16); c.fill(); c.stroke();
        c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=-200;y<260;y+=56){ c.beginPath(); c.moveTo(-200,y); c.lineTo(200,y); c.stroke(); }
        ecrire(c,'Le chemin :',0,-226,46,'#5f3dc4'); c.restore();
        if(T>=tChemin0) programme(c,[[tChemin0,'d',3],[tChemin0+.3,'g',1],[tChemin0+.6,'h',2]],640,260,140,105,T); }
      tab.maj(); return; }

    const enR=T>=r, R=grille(c);
    programme(c,[[tTroisQ,'d',3,enR&&T>=tTroisR&&T<tDeuxR?1:0],[tUneQ,'g',1,enR&&T>=tMoinsR&&T<tDeuxR?1:0],[tDeuxQ,'h',2,enR&&T>=tDeux2R&&T<tTrouveR?1:0]],790,210,165,115,T);
    const pas=enR?[[tDeuxR,1,0],[tDeuxR+.35,1,0],[tDeux2R,0,1],[tDeux2R+.35,0,1]]:[];
    /* 05/12 (2e relecture HD) : le pion s'efface quand le sac paraît, le sac DANS la case B (3 →, 1 ←, 2 ↑), les lettres au CENTRE de leur case,
       sur fond clair, dessinées en dernier (jamais cachées) ; B devient l'étiquette du sac */
    const kPion=enR?1-douxE(entreE(T,tTrouveR-.1,tTrouveR+.35)):1;
    const [i,j]=pasRd8E(T,0,1,pas), [x,y]=R.caseXY(i,j); if(kPion>0) pionMargoRd8E(c,x,y,G.s*1.25*kPion);
    if(enR&&T>=tTrouveR){ const [bx,by]=R.caseXY(2,3); sacBillesRd8E(c,bx+10,by+6,G.s*.88*Math.min(1.05,zoom(T,tTrouveR,.4)),{lueur:1}); } /* 05/12 : 8 px plus bas, un peu plus petit (les billes ne touchent plus le trait du haut) */
    Object.entries(PL).forEach(([l,[i,j]])=>{ const [x,y]=R.caseXY(i,j), t={A:tAQ,B:tBQ,C:tCQ}[l];
            /* 05/12 (HD 3e passe) : quand le sac paraît, B glisse dans le coin haut gauche de sa case et rapetisse (le sac, décalé de 10 px à droite et 6 px en bas, reste visible) */
            let x0=x, y0=y, r0=30; if(l==='B'&&enR&&T>=tTrouveR){ const u=douxE(entreE(T,tTrouveR-.1,tTrouveR+.3)); x0=x-G.s*.3*u; y0=y-G.s*.3*u; r0=30-12*u; }
            if(T>=t) rondNombreE(c,l,x0,y0,r0,{z:zoom(T,t,.5),coul:enR&&l==='B'&&T>=tB?VERT:'#e8590c',fond:'#fff9db'}); });
    if(enR){ c.font='800 64px "Segoe UI"'; [[tTroisR,'3',BLEU],[tMoinsR,'−'],[tUnR,'1',BLEU],[tDeuxR,'='],[tDeuxR,'2',ROSE]].reduce((xx,[t,s,co])=>{ const w=c.measureText(s).width;
      if(T>=t) ecrire(c,s,xx+w/2,80,64*zoom(T,t,.4),co||'#212529'); return xx+w+22; },150);
      if(T>=tDeuxR) carteFlecheRD(c,500,80,64,'d',{z:zoom(T,tDeuxR,.4)});
      if(T>=tTrouveR) ecrire(c,`Trouvé${NBSP}!`,860,640,58*zoom(T,tTrouveR,.4),ROSE); }
    else if(T>=tOuQ) rondNombreE(c,'?',370,80,52,{z:zoom(T,tOuQ,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Trois cases'),qd('vers la droite,'),qd('une vers la gauche,'),qd('puis deux vers le haut.'),qd('Où est mon sac'),qd('de billes ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Trois moins un,'),rd('deux cases'),rd('vers la droite.'),rd('Puis deux vers le haut.'),rd('Trouvé !')];

  const miniC=`<svg width="330" height="330" viewBox="0 0 330 330"><rect width="330" height="330" rx="20" fill="#fff"/>`+
    [0,1,2,3,4].map(k=>`<line x1="${15+k*75}" y1="15" x2="${15+k*75}" y2="315" stroke="#adb5bd" stroke-width="4"/><line x1="15" y1="${15+k*75}" x2="315" y2="${15+k*75}" stroke="#adb5bd" stroke-width="4"/>`).join('')+
    `<path d="M140 120 Q100 170 120 205 L200 205 Q220 170 180 120 Z" fill="#7048e8"/><circle cx="150" cy="110" r="10" fill="#fa5252"/><circle cx="170" cy="108" r="10" fill="#40c057"/>`+
    `<text x="250" y="300" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où sont<br>mes billes&nbsp;?',miniC);
  return { clips,FIN,titre:'Le sac de billes caché',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tTrouveR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
