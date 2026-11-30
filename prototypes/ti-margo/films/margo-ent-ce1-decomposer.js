/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 07 : « Les tickets de la fête » (micro ce1_entier_decomposer), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-decomposer-short.json.
   À la fête de l'école, j'ai gagné trois liasses de tickets : « 200 », « 30 », « 8 ». Bonne réponse C (238).
   Réponse : c d u : 2, 3, 8 ; « 200 + 30 + 8 = 238 » ; le piège « 2 + 3 + 8 » barré.
   Commentaire : « 514 » : ? centaines, ? dizaines, ? unités. Ceinture blanche.
   ============================================================ */

/* Un nombre à trois chiffres sous ses colonnes « c d u » (recopié de cduE_dc) ; zc = zoom par chiffre */
function cduDe7E(c,x,y,n,{taille=110,lu={},zc={},coul={}}={}){ const s=String(n).padStart(3,' '), K=['c','d','u'], col=taille*.82;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(cx-col*.45,y-taille*1.2,col*.9,taille*1.8,16); c.fill(); }
    ecrire(c,k,cx,y-taille*.85,taille*.4,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]);
    const z=zc[k]??1; if(s[i]!==' '&&z>0) ecrire(c,s[i],cx,y,taille*Math.min(1.1,z),coul[k]||CRAIE.blanc); }); }
/* Un ticket (coin haut gauche ; w, h ; couleur) */
function ticketDe7E(c,x,y,w,h,coul){ c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=2; c.beginPath(); c.roundRect(x,y,w,h,6); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; for(const yy of [y+h*.3,y+h*.7]){ c.beginPath(); c.arc(x,yy,h*.09,0,7); c.arc(x+w,yy,h*.09,0,7); c.fill(); }
  c.strokeStyle='rgba(255,255,255,.7)'; c.setLineDash([5,4]); c.beginPath(); c.moveTo(x+w*.72,y+4); c.lineTo(x+w*.72,y+h-4); c.stroke(); c.setLineDash([]); }
/* Une liasse de tickets (n tickets empilés, un élastique) : (x, yBas) = le milieu du bas ; étiquette lbl (z : zoom de l'étiquette) */
function liasseDe7E(c,x,yBas,w,n,coul,{z=1,lbl='',zl=0,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.5, ep=Math.max(3,w*.03); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-w/2-12,-h-n*ep-12,w+24,h+n*ep+24,16); c.fill(); }
  for(let i=0;i<n;i++) ticketDe7E(c,-w/2+(i%2)*2,-h-i*ep,w,h,coul);
  if(n>1){ c.fillStyle='#ae3ec9'; c.fillRect(-w*.12,-h-(n-1)*ep-4,w*.1,h+(n-1)*ep+8); }
  if(lbl&&zl>0){ c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; const lw=w*.74, lh=w*.4; c.beginPath(); c.roundRect(-lw/2,-h-n*ep-lh-14,lw,lh,12); c.fill(); c.stroke();
    ecrire(c,lbl,0,-h-n*ep-lh/2-14,lh*.72*Math.min(1.1,zl),'#c2255c'); }
  c.restore(); }

FILMS['decomposer']=function(outils){
  const DUR={'00-accroche':7.655,'01-question':12.98,'01b-reponse':8.705,'02-commentaire':9.1,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tA0=m0('À'), tFete0=m0('fête'), tTickets0=m0('tickets'), tDeux0=m0('deux'), tPlus0=m0('plus'), tTrente0=m0('trente'), tPlus0b=m0('plus',2), tHuit0=m0('huit');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tDeuxR=mr('Deux'), tTrenteR=mr('trente'), tHuitR=mr('huit'), tDeuxR2=mr('deux',2), tTHR=mr('trente-huit'), tPas=mr('Pas'), tDeuxR3=mr('deux',3), tPlusR=mr('plus'), tTroisR=mr('trois'), tPlusR2=mr('plus',2), tHuitR2=mr('huit',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatorze=mc('quatorze'), tCentainesC=mc('centaines'), tDizainesC=mc('dizaines'), tUnitesC=mc('unités'), tDis=mc('Dis-le');
  const finTitre=tA0-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* 514 : ? centaines, ? dizaines, ? unités */
      if(T>=tQuatorze){ c.fillStyle='#fff'; c.beginPath(); c.roundRect(430,40,340,170,24); c.fill(); ecrire(c,'514',600,128,130*zoom(T,tQuatorze,.4),'#c2255c'); }
      if(T>=tCentainesC) ecrire(c,'? centaines',600,330,74*zoom(T,tCentainesC,.4),CRAIE.r2);
      if(T>=tDizainesC) ecrire(c,'? dizaines',600,460,74*zoom(T,tDizainesC,.4),CRAIE.r1);
      if(T>=tUnitesC) ecrire(c,'? unités',600,590,74*zoom(T,tUnitesC,.4),CRAIE.r0);
      tab.maj(); return; }

    if(T>=r){ /* c d u : 2, 3, 8 ; 200 + 30 + 8 = 238 ; pas 2 + 3 + 8 */
      liasseDe7E(c,170,280,200,10,'#ff8787',{lbl:'200',zl:1,lueur:T>=tDeuxR&&T<tTrenteR?1:0});
      liasseDe7E(c,420,280,170,6,'#74c0fc',{lbl:'30',zl:1,lueur:T>=tTrenteR&&T<tHuitR?1:0});
      liasseDe7E(c,640,280,140,1,'#ffd43b',{lbl:'8',zl:1,lueur:T>=tHuitR&&T<tDeuxR2?1:0});
      cduDe7E(c,885,250,238,{taille:120,zc:{c:T>=tDeuxR?zoom(T,tDeuxR,.4):0,d:T>=tTrenteR?zoom(T,tTrenteR,.4):0,u:T>=tHuitR?zoom(T,tHuitR,.4):0}});
      if(T>=tDeuxR){ bandeauE(c,600,430,820,110,entreE(T,tDeuxR-.2,tDeuxR+.1));
        formuleE(c,T,600,430,['200','+','30','+','8','=','238'],[tDeuxR,tTrenteR,tTrenteR,tHuitR,tHuitR,tDeuxR2,tTHR],70,[CRAIE.r2,CRAIE.blanc,CRAIE.r1,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tPas){ ecrire(c,'pas',395,600,64*zoom(T,tPas,.4),CRAIE.faux);
        formuleE(c,T,640,600,['2','+','3','+','8'],[tDeuxR3,tPlusR,tTroisR,tPlusR2,tHuitR2],70,[CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux,CRAIE.faux]);
        if(T>=tHuitR2+.3){ c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.beginPath(); c.moveTo(440,640); c.lineTo(840,560); c.stroke(); } }
      tab.maj(); return; }

    /* la fête de l'école : fanions, les trois liasses */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#b2f2bb'; c.fillRect(0,560,1056,160);
    c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(0,40); c.quadraticCurveTo(528,130,1056,40); c.stroke();
    const FC=['#ff6b6b','#ffd43b','#4dabf7','#69db7c','#da77f2'];
    for(let i=0;i<14;i++){ const x=30+i*76, y=40+90*(1-((x-528)/528)**2)*.9; c.fillStyle=FC[i%5]; c.beginPath(); c.moveTo(x-24,y); c.lineTo(x+24,y); c.lineTo(x,y+50); c.closePath(); c.fill(); }
    if(T>=tTickets0){
      liasseDe7E(c,200,580,250,10,'#ff8787',{z:zoom(T,tTickets0,.4),lbl:'200',zl:T>=tDeux0?zoom(T,tDeux0,.4):0});
      liasseDe7E(c,510,580,210,6,'#74c0fc',{z:zoom(T,tTickets0+.15,.4),lbl:'30',zl:T>=tTrente0?zoom(T,tTrente0,.4):0});
      liasseDe7E(c,820,580,170,1,'#ffd43b',{z:zoom(T,tTickets0+.3,.4),lbl:'8',zl:T>=tHuit0?zoom(T,tHuit0,.4):0}); }
    if(T>=tPlus0) ecrire(c,'+',360,450,90*zoom(T,tPlus0,.4),'#e8590c');
    if(T>=tPlus0b) ecrire(c,'+',670,450,90*zoom(T,tPlus0b,.4),'#e8590c');
    if(T>=q&&T>=tCombienQ) ecrire(c,'= ? tickets',528,660,70*zoom(T,tCombienQ,.4),'#e8590c');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de tickets ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('200 + 30 + 8 = 238',[tDeuxR,tTrenteR,tTrenteR,tHuitR,tHuitR,tDeuxR2,tTHR]);

  poserMiniature(outils,q-.3,'Combien<br>de tickets ?',ardoiseMini([['200 + 30 + 8','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les tickets de la fête',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['283',tq('A'),tq('quatre-vingt-trois')],['13',tq('B'),tq('treize')],['238',tq('C'),tq('trente-huit')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tTHR&&T<tPas?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
