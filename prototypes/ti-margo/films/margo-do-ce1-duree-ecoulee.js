/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 05 : « La récréation » (micro ce1_duree_calculer_simple), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-duree-ecoulee-short.json.
   Ding ! La récréation commence à 10 h et finit à 10 h 15 : de 10 h à 10 h 15, il passe 15 min (un quart d'heure).
   Bonne réponse B. Commentaire : la sieste, de 13 h 30 à 14 h, combien de minutes ? Ceinture blanche.
   ⚠ « Elle finit à dix heures » : le « à » compte pour « A » → tq('A', 2).
   ============================================================ */

/* La cour de l'école : le mur, le préau, le sol, une marelle */
function courDo5E(c,{marelle=false}={}){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#fff4e6'; c.fillRect(0,40,1056,430); c.strokeStyle='#e8590c'; c.lineWidth=5; c.strokeRect(-5,40,1066,430);
  c.fillStyle='#ffc078'; c.fillRect(0,40,1056,26);
  c.fillStyle='#74c0fc'; for(const x of [60,840]){ c.beginPath(); c.roundRect(x,130,150,130,10); c.fill(); }
  c.fillStyle='#ced4da'; c.fillRect(0,470,1056,250);
  if(marelle){ c.strokeStyle='#fff'; c.lineWidth=5; for(const [x,y,w] of [[445,640,90],[445,580,90],[400,520,90],[490,520,90]]) c.strokeRect(x,y,w,60); } }
/* La cloche de l'école, accrochée au mur ; a = angle de balancement */
function clocheDo5E(c,x,y,s=1,a=0){ c.save(); c.translate(x,y); c.fillStyle='#495057'; c.fillRect(-60*s,-14*s,120*s,14*s); c.rotate(a); c.scale(s,s);
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5;
  c.beginPath(); c.moveTo(-14,0); c.quadraticCurveTo(-26,30,-30,80); c.quadraticCurveTo(-60,110,-64,124); c.lineTo(64,124); c.quadraticCurveTo(60,110,30,80); c.quadraticCurveTo(26,30,14,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e67700'; c.beginPath(); c.arc(0,132,14,0,7); c.fill(); c.restore(); }
/* Un ballon rouge et blanc */
function ballonDo5E(c,x,y,r){ c.fillStyle='#e03131'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,-.6,.9); c.lineTo(x,y); c.fill(); c.strokeStyle='#862e2e'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); }
/* Le petit lit de la sieste : oreiller, couverture, et des « Z » */
function litDo5E(c,x,y,T,s=1){ c.save(); c.translate(x,y); c.scale(s,s); x=0; y=0; c.fillStyle='#a0703f'; c.fillRect(x-200,y-40,30,120); c.fillRect(x+170,y-10,30,90);
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-170,y-10,340,50,14); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=4; c.beginPath(); c.ellipse(x-120,y-24,52,28,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.beginPath(); c.roundRect(x-70,y-40,240,70,20); c.fill();
  c.fillStyle='#1c7ed6'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(x-30+k*60,y-5,10,0,7); c.fill(); }
  c.font='800 52px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle';
  for(let k=0;k<3;k++){ const u=((T*.5+k/3)%1); c.globalAlpha=1-u; c.fillStyle='#5f3dc4'; c.fillText('Z',x-110+u*70+k*8,y-80-u*120); } c.globalAlpha=1; c.restore(); }
/* Une ligne écrite en morceaux : chaque morceau paraît (avec un petit zoom) à son instant ; [texte, instant, couleur] */
function ligneDo5E(c,parts,x,y,taille,T,coul='#212529'){ c.font=`800 ${taille}px "Segoe UI"`;
  const ws=parts.map(p=>c.measureText(p[0]).width), tot=ws.reduce((a,b)=>a+b,0); let xx=x-tot/2;
  parts.forEach(([s,t,co],i)=>{ if(T>=t){ const z=zoom(T,t,.35); c.save(); c.translate(xx+ws[i]/2,y); c.scale(z,z); ecrire(c,s,0,0,taille,co||coul); c.restore(); } xx+=ws[i]; }); }

FILMS['duree-ecoulee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.88,'01-question':15.075,'01b-reponse':7.445,'02-commentaire':10.09,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDing0=m0('Ding'), tRecre0=m0('récréation'), tDix0=m0('dix');
  const mq=(w,n=1)=>mot('01-question',w,n), tFinitQ=mq('finit'), tQuinzeQ=mq('quinze'), tCombQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tDixR=mr('dix'), tDixBR=mr('dix',2), tQuinzeR=mr('quinze'), tQuinzeBR=mr('quinze',2), tQuartR=mr('quart'), tJouer=mr('jouer');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tSiesteC=mc('sieste'), tTreizeC=mc('treize'), tQuatC=mc('quatorze'), tMinC=mc('minutes'), tDis=mc('Dis-le');
  const finTitre=tDing0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  const H=(h,m)=>m?`${h}${NBSP}h${NBSP}${m}`:`${h}${NBSP}h`;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la sieste, de 13 h 30 à 14 h */
      c.fillStyle='#e5dbff'; c.fillRect(0,0,1056,720); c.fillStyle='#b197fc'; c.fillRect(0,560,1056,160);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,75,76*zoom(T,tToiC,.4),ROSE);
      if(T>=tSiesteC-.2) litDo5E(c,290,520,T,1.35);
      if(T>=tSiesteC) etiquetteME(c,'la sieste',290,650,64,{z:zoom(T,tSiesteC,.45),coul:'#5f3dc4'});
      ligneDo5E(c,[[H(13,30),tTreizeC,ROSE],[' → ',tQuatC],[H(14),tQuatC,ROSE]],528,200,96,T,FONCE);
      if(T>=tMinC){ rondNombreE(c,'?',680,460,70,{z:zoom(T,tMinC,.5),coul:ORANGE}); ecrire(c,'min',900,460,100*zoom(T,tMinC,.4),BLEU); }
      tab.maj(); return; }

    if(T>=r){ /* la réponse : la grande aiguille va du 12 au 3, la frise 10 h → 10 h 15 */
      courDo5E(c);
      const u=douxE(entreE(T,tQuinzeBR-.2,tQuinzeBR+.8));
      horlogeDO(c,250,230,160,{h:10,m:15*u,nombres:'tous',secteur:{de:0,a:15,u}});
      if(T>=tQuartR) etiquetteME(c,'un quart d\'heure',740,150,60,{z:zoom(T,tQuartR,.45),coul:ROSE,lueur:1});
      if(T>=tJouer) ballonDo5E(c,960,360,50);
      c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.roundRect(60,430,940,270,26); c.fill();
      friseDO(c,110,960,600,{taille:62,marques:[{x:230,txt:H(10),z:T>=tDixR?zoom(T,tDixR,.45):0},{x:820,txt:H(10,15),z:T>=tQuinzeR?zoom(T,tQuinzeR,.45):0}],
        bonds:[{a:230,b:820,txt:`15${NBSP}min`,u:entreE(T,tQuinzeBR-.2,tQuinzeBR+.8)}]});
      tab.maj(); return; }

    if(T>=q){ /* la question : l'horloge du début, l'horloge de la fin */
      courDo5E(c);
      horlogeDO(c,250,300,170,{h:10,m:0,nombres:'tous'});
      etiquetteME(c,`début${NBSP}: ${H(10)}`,250,590,60,{coul:BLEU});
      if(T>=tFinitQ-.2){ horlogeDO(c,800,300,170,{h:10,m:15,nombres:'tous',z:zoom(T,tFinitQ-.2,.45)}); }
      if(T>=tQuinzeQ) etiquetteME(c,`fin${NBSP}: ${H(10,15)}`,800,590,60,{z:zoom(T,tQuinzeQ,.45),coul:ROSE});
      if(T>=tCombQ) rondNombreE(c,'?',528,120,56,{z:zoom(T,tCombQ,.5),coul:ORANGE});
      tab.maj(); return; }

    /* la cour : la cloche sonne, l'horloge de l'école marque 10 h */
    courDo5E(c,{marelle:true});
    const sonne=T>=tDing0&&T<tDing0+1.6?Math.sin((T-tDing0)*14)*.35*(1-(T-tDing0)/1.6):0;
    clocheDo5E(c,190,90,1.3,sonne);
    if(sonne){ c.strokeStyle='#e67700'; c.lineWidth=6; for(const sx of [-1,1]) for(const k of [0,1]){ c.beginPath(); c.arc(190,230,120+k*30,sx>0?-.5:Math.PI-.4,sx>0?.4:Math.PI+.5); c.stroke(); } }
    horlogeDO(c,700,280,190,{h:10,m:0,nombres:'tous'});
    if(T>=tDix0) etiquetteME(c,H(10),700,600,90,{z:zoom(T,tDix0,.45),coul:ROSE});
    if(T>=tRecre0-.2) ballonDo5E(c,200,560,60);
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Elle finit'),qd('à dix heures quinze.'),qd('Combien de temps'),qd(`dure-t-elle${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('De dix heures'),rd('à dix heures quinze :'),rd('quinze minutes.'),rd('Un quart d\'heure'),rd(`pour jouer${NBSP}!`)];

  const miniC=`<svg width="300" height="300" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="#8d5524"/><circle cx="150" cy="150" r="126" fill="#fffdf5" stroke="#495057" stroke-width="5"/>`+
    `<path d="M150 150 L150 28 A122 122 0 0 1 272 150 Z" fill="#ffd43b" opacity=".7"/>`+
    `<line x1="150" y1="150" x2="245" y2="150" stroke="#e03131" stroke-width="7" stroke-linecap="round"/><line x1="150" y1="150" x2="102" y2="122" stroke="#1c7ed6" stroke-width="13" stroke-linecap="round"/><circle cx="150" cy="150" r="9" fill="#343a40"/></svg>`;
  poserMiniature(outils,q-.3,`10${NBSP}h → 10${NBSP}h${NBSP}15<br>combien<br>de temps${NBSP}?`,miniC);
  return { clips,FIN,titre:'La récréation',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`1${NBSP}h`,tq('A',2),tq('une')],[`15${NBSP}min`,tq('B'),tq('quinze',2)],[`10${NBSP}min`,tq('C'),tq('dix',2)]],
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
      else if(T<com){ T>=tQuartR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
