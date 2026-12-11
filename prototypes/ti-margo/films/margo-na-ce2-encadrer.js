/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 05 : « Ma course »
   (micro ce2_entier_encadrer), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-encadrer-short.json.
   Ma montre : 2 730 m. Entre quels milliers ? A 2 700 et 2 800, B 1 000 et 2 000, C 2 000 et 3 000 → C.
   Réponse : la frise de 2 000 à 3 000, Ti Margo (dessin) s'arrête sur 2 730 ; le choix A, ce sont des centaines.
   Commentaire : 5 604 est entre quelles centaines ? Ceinture blanche. Dessins propres à l'épisode (suffixe Na05).
   ============================================================ */

/* Une montre de sport : (x, y), w ; txt */
function montreNa05(c,x,y,w,txt,{z=1,tz=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#e8590c'; c.fillRect(-w*.22,-w*.75,w*.44,w*1.5);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w/2,-w*.38,w,w*.76,w*.16); c.fill();
  c.fillStyle='#000'; c.beginPath(); c.roundRect(-w*.42,-w*.28,w*.84,w*.56,w*.1); c.fill();
  if(txt&&tz>0){ ecrire(c,txt,-w*.09,-w*.02,w*.19*tz,'#8ce99a'); ecrire(c,'m',w*.31,w*.0,w*.13,'#ced4da'); }
  c.restore(); }
/* TI MARGO qui court (dessin 2D, de profil vers la droite) : (x, yBas), s (≈ 210 px de haut à s = 1) ; court = jambes et bras qui bougent */
function tiMargoCourtNa05(c,x,yBas,s,T,court=1){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=court*Math.sin(T*12)*.7;
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066';
  c.lineCap='round'; c.lineJoin='round';
  /* la queue, enroulée derrière */
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  /* les jambes */
  for(const [sg,coul] of [[-1,VF],[1,V]]){ const b=sg*a; c.strokeStyle=coul; c.lineWidth=17;
    c.beginPath(); c.moveTo(0,-62); c.lineTo(Math.sin(b)*34,-32); c.lineTo(Math.sin(b)*34+10,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(Math.sin(b)*34+18,-4,16,7,0,0,7); c.fill(); }
  /* le bras de derrière */
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(8,-118); c.lineTo(8-28*Math.cos(a),-92); c.stroke();
  /* le sac à dos bleu */
  c.fillStyle='#1c5fb8'; c.strokeStyle='#0b3d7a'; c.lineWidth=4; c.beginPath(); c.roundRect(-46,-140,30,64,10); c.fill(); c.stroke();
  /* le corps et le ventre jaune */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  c.strokeStyle='#0b3d7a'; c.lineWidth=7; c.beginPath(); c.moveTo(-18,-138); c.lineTo(8,-82); c.stroke();
  c.fillStyle=VF; for(const [px,py] of [[-14,-108],[-4,-70],[-20,-80]]){ c.beginPath(); c.arc(px,py,4,0,7); c.fill(); }
  /* le bras de devant */
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-118); c.lineTo(10+30*Math.cos(a),-94); c.stroke();
  /* la tête, les gros yeux, le sourire */
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  c.restore(); }
function parcNa05(c){ c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720); c.fillStyle='#8ce99a'; c.fillRect(0,400,1056,320);
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(528,560,560,110,0,0,7); c.fill(); c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(528,560,420,60,0,0,7); c.fill();
  for(const [x,y] of [[90,300],[980,280],[800,330]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-12,y,24,120); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,y,70,0,7); c.fill(); } }

FILMS['encadrer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.145,'01-question':15.51,'01b-reponse':8.075,'02-commentaire':6.535,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  /* le pot de plante de la classe, coupé au bord droit derrière la carte : retiré */
  try{ scene3d.children.forEach(o=>{ if(Math.abs(o.position.x-3.1)<.05&&Math.abs(o.position.z+2.2)<.05) o.visible=false; }); }catch(e){}
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:46px!important;min-height:84px;} #carte .q{margin-bottom:36px!important;}'; document.head.append(css);
  const N=s=>s.replace(' ',NBSP);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tCourir0=m0('courir'), tMontre0=m0('montre'), tDeux0=m0('deux');
  const mq=(w,n=1)=>mot('01-question',w,n), tDeuxQ=mq('Deux'), tMilliersQ=mq('milliers');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tPlus=mr('Plus'), tDeux=mr('deux'), tMoins=mr('moins'), tTrois=mr('trois'), tCent=mr('centaines');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tCinqC=mc('cinq'), tCentC=mc('centaines');
  const finTitre=tJe0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 5 604 entre quelles centaines ? */
      parcNa05(c); c.fillStyle='rgba(31,59,44,.95)'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,100,70*zoom(T,tToiC,.4),CRAIE.jaune);
      if(T>=tCinqC) ecrire(c,N('5 604'),528,270,150*zoom(T,tCinqC,.4),CRAIE.blanc);
      if(T>=tCentC){ ecrire(c,'entre quelles',528,450,76*zoom(T,tCentC,.4),CRAIE.jaune); ecrire(c,`centaines${NBSP}?`,528,550,76*zoom(T,tCentC,.4),CRAIE.r2); }
      tab.maj(); return; }

    if(T>=q){ /* la question : 2 730 m en grand ; la réponse : la frise de 2 000 à 3 000 */
      const enR=T>=r; parcNa05(c); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(0,0,1056,720);
      if(!enR){ montreNa05(c,528,300,460,N('2 730'),{tz:zoom(T,tDeuxQ,.4)});
        if(T>=tMilliersQ) etiquetteME(c,`entre quels milliers${NBSP}?`,528,620,56,{z:zoom(T,tMilliersQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      const x1=180, x2=880, y=380, pos=.73*entreE(T,r+.2,tPlus), xc=x1+(x2-x1)*pos;
      c.strokeStyle='#343a40'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x1-30,y); c.lineTo(x2+30,y); c.stroke();
      [[x1,N('2 000'),tDeux,T>=tPlus&&T<tMoins],[x2,N('3 000'),tTrois,T>=tMoins&&T<tCent]].forEach(([x,txt,t,l])=>{ c.lineWidth=8; c.beginPath(); c.moveTo(x,y-30); c.lineTo(x,y+30); c.stroke();
        if(T>=t) etiquetteME(c,txt,x,y+95,76,{z:zoom(T,t,.45),coul:'#212529',lueur:l?1:0}); });
      tiMargoCourtNa05(c,xc,y-8,1.25,T,T<tPlus?1:0);
      if(T>=tPlus){ c.strokeStyle=ORANGE; c.lineWidth=6; c.beginPath(); c.moveTo(xc,y-6); c.lineTo(xc,y+24); c.stroke(); etiquetteME(c,N('2 730'),xc,y-320,62,{coul:ORANGE}); }
      if(T>=tCent) etiquetteME(c,`A${NBSP}: des centaines`,528,640,58,{z:zoom(T,tCent,.45),coul:'#868e96'});
      tab.maj(); return; }

    /* l'accroche : le parc ; je viens de courir ; ma montre : 2 730 m */
    parcNa05(c); tiMargoCourtNa05(c,300,600,1.9,T,T<tMontre0?1:0);
    if(T>=tCourir0) etiquetteME(c,'je viens de courir',300,120,50,{z:zoom(T,tCourir0,.45),coul:'#2b8a3e'});
    if(T>=tMontre0) montreNa05(c,760,280,360,T>=tDeux0?N('2 730'):'',{z:zoom(T,tMontre0,.4),tz:zoom(T,tDeux0,.4)});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(N('2 730')+NBSP+':',[tDeuxQ])]; qd.jusque('entre'); phraseQ.push(qd(`entre quels milliers${NBSP}?`));
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  /* deux morceaux sur UNE ligne de la carte (pas de nombre seul sur sa ligne) */
  const lie05=(a,b)=>[a[0],b[1],a[2]+' '+b[2],a[3].concat(b[3])];
  const rep=[lie05(rd('Plus que'),phraseE(N('2 000,'),[tDeux])),lie05(rd.saute(2)&&rd('moins que'),phraseE(N('3 000.'),[tTrois])),rd.saute(2)&&rd('Le choix A,'),rd('ce sont des centaines.')];

  poserMiniature(outils,q-.3,'Entre quels<br>milliers&nbsp;?',ardoiseMini([['2 730 m','#ffd43b'],['entre … ?']]));
  return { clips,FIN,titre:'Ma course',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[N('2 700')+' et '+N('2 800'),tq('A'),tq('cents',2)],[N('1 000')+' et '+N('2 000'),tq('B'),tq('mille',5)],[N('2 000')+' et '+N('3 000'),tq('C'),tq('mille',7)]],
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
      else if(T<com){ T>=tTrois?g.fier():g.montre(); }
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
