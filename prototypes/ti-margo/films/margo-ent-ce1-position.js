/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 06 : « Le code de mon vélo » (micro ce1_entier_valeur_position), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-position-short.json.
   Mon vélo est attaché à un arceau ; le cadenas à code « 7 3 9 ». Que vaut le 3 ? Bonne réponse A (30).
   Réponse : c d u au-dessus des molettes, le 3 dans la case d ; 3 barres de dix ; « 3 dizaines = 30 » ; clic, le cadenas s'ouvre.
   Commentaire : un cadenas « 4 8 1 », le 8 entouré : que vaut le 8 ? Ceinture blanche.
   ============================================================ */

/* Un cadenas à code : (x, y) = le centre du corps ; w = largeur ; chiffres = '739' ; zc[i] = zoom de chaque chiffre (0 → rien) ;
   lu[i] = lueur d'une molette ; rond[i] = 1 → le chiffre est entouré ; ouvert 0 → 1 lève l'anse ; cdu = écrire c d u au-dessus (lumières cduLu) */
function cadenasPos6E(c,x,y,w,chiffres,{zc=[1,1,1],lu=[0,0,0],rond=[0,0,0],ouvert=0,cdu=false,cduLu=[0,0,0],coulCh=[]}={}){
  const h=w*.66, pas=w*.27, ha=w*.42+ouvert*w*.16;
  c.strokeStyle='#adb5bd'; c.lineWidth=w*.075; c.beginPath(); c.moveTo(x-w*.3,y-h/2); c.lineTo(x-w*.3,y-h/2-ha+w*.3); c.arc(x,y-h/2-ha+w*.3,w*.3,Math.PI,0); c.lineTo(x+w*.3,y-h/2-(ouvert>0?ouvert*w*.16:0)); c.stroke();
  c.fillStyle='#fab005'; c.strokeStyle='#e67700'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,w*.1); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(x-w*.44,y-h*.42,w*.88,h*.08);
  for(let i=0;i<3;i++){ const cx=x+(i-1)*pas, mw=w*.22, mh=h*.62;
    if(lu[i]>0){ c.fillStyle=`rgba(255,255,255,${.7*lu[i]})`; c.beginPath(); c.roundRect(cx-mw/2-10,y-mh/2-10,mw+20,mh+20,14); c.fill(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(cx-mw/2,y-mh/2,mw,mh,10); c.fill(); c.stroke();
    c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=2; for(const dy of [-mh*.36,mh*.36]){ c.beginPath(); c.moveTo(cx-mw/2+6,y+dy); c.lineTo(cx+mw/2-6,y+dy); c.stroke(); }
    if((zc[i]??1)>0) ecrire(c,chiffres[i],cx,y+3,mh*.62*Math.min(1.12,zc[i]??1),coulCh[i]||'#212529');
    if(rond[i]>0){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.ellipse(cx,y,mw*.75*Math.min(1,rond[i]),mh*.62*Math.min(1,rond[i]),0,0,7); c.stroke(); }
    if(cdu){ const l=cduLu[i]||0, yy=y+h/2+w*.13; if(l>0){ c.fillStyle=`rgba(255,212,59,${.45*l})`; c.beginPath(); c.arc(cx,yy,w*.1,0,7); c.fill(); }
      ecrire(c,'cdu'[i],cx,yy,w*.15,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]); } } }
/* Mon vélo (bleu) : (x, yBas) = le milieu, au sol ; s */
function veloPos6E(c,x,yBas,s){ const R=70*s, y=yBas-R; c.strokeStyle='#343a40'; c.lineWidth=10*s;
  for(const dx of [-110*s,110*s]){ c.beginPath(); c.arc(x+dx,y,R,0,7); c.stroke(); c.strokeStyle='#adb5bd'; c.lineWidth=3*s; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.moveTo(x+dx,y); c.lineTo(x+dx+Math.cos(a)*R,y+Math.sin(a)*R); c.stroke(); } c.strokeStyle='#343a40'; c.lineWidth=10*s; }
  c.strokeStyle='#1c7ed6'; c.lineWidth=12*s; c.lineJoin='round'; c.beginPath(); c.moveTo(x-110*s,y); c.lineTo(x-20*s,y); c.lineTo(x+60*s,y-80*s); c.lineTo(x-60*s,y-80*s); c.lineTo(x-110*s,y); c.moveTo(x-20*s,y); c.lineTo(x-60*s,y-80*s); c.moveTo(x+60*s,y-80*s); c.lineTo(x+110*s,y); c.stroke();
  c.lineWidth=8*s; c.strokeStyle='#343a40'; c.beginPath(); c.moveTo(x+60*s,y-80*s); c.lineTo(x+70*s,y-115*s); c.lineTo(x+100*s,y-115*s); c.moveTo(x-60*s,y-80*s); c.lineTo(x-65*s,y-100*s); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(x-65*s,y-104*s,26*s,9*s,0,0,7); c.fill(); }

FILMS['position']=function(outils){
  const DUR={'00-accroche':5.805,'01-question':11.09,'01b-reponse':9.03,'02-commentaire':7.715,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tLe0=m0('Le'), tCadenas0=m0('cadenas'), tSept0=m0('sept'), tTN0=m0('trente-neuf');
  const mq=(w,n=1)=>mot('01-question',w,n), tTroisQ=mq('trois');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tPlace=mr('place'), tDiz=mr('dizaines'), tTroisR2=mr('trois',2), tDizR2=mr('dizaines',2), tTrente=mr('trente'), tClic=mr('Clic'), tOuvre=mr("s'ouvre");
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuatreC=mc('quatre'), tQVU=mc('quatre-vingt-un'), tHuit=mc('huit'), tDis=mc('Dis-le');
  const finTitre=tLe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* un autre cadenas « 4 8 1 », le 8 entouré */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      cadenasPos6E(c,600,400,500,'481',{zc:[zz(T,tQuatreC),zz(T,tQVU),zz(T,tQVU)],rond:[0,T>=tHuit?zoom(T,tHuit,.5):0,0]});
      if(T>=tHuit) ecrire(c,'le 8 vaut ?',600,660,70*zoom(T,tHuit,.4),'#ffa94d');
      tab.maj(); return; }

    if(T>=r){ /* c d u au-dessus des molettes ; le 3 dans la case d ; 3 barres de dix ; 3 dizaines = 30 ; clic */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      const ouv=T>=tClic?douxE(Math.min(1,(T-tClic)/.5)):0;
      cadenasPos6E(c,680,340,400,'739',{cdu:T>=tPlace-.3,cduLu:[0,T>=tDiz?1:0,0],lu:[0,T>=tDiz?1:0,0],rond:[0,1,0],ouvert:ouv,coulCh:['#212529','#e8590c','#212529']});
      for(let k=0;k<3;k++){ const t=tTroisR2+k*.15; if(T>=t) barreDixE(c,130+k*56,560,34,zoom(T,t,.35),T>=tTrente?.6:0); }
      if(T>=tTroisR2){ bandeauE(c,700,600,620,100,entreE(T,tTroisR2-.2,tTroisR2+.1));
        ecrire(c,'3 dizaines',600,600,68,CRAIE.r1);
        if(T>=tTrente){ ecrire(c,'=',800,600,68,CRAIE.blanc); ecrire(c,'30',900,600,80*zoom(T,tTrente,.4),CRAIE.ok); } }
      if(T>=tClic) ecrire(c,'Clic !',220,130,80*zoom(T,tClic,.4),CRAIE.jaune);
      tab.maj(); return; }

    /* le vélo attaché à l'arceau, le cadenas à code */
    c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#ced4da'; c.fillRect(0,560,1056,160);
    c.strokeStyle='#868e96'; c.lineWidth=3; for(let x=0;x<1056;x+=120){ c.beginPath(); c.moveTo(x,560); c.lineTo(x-60,720); c.stroke(); }
    c.strokeStyle='#495057'; c.lineWidth=16; c.beginPath(); c.moveTo(250,600); c.lineTo(250,420); c.arc(320,420,70,Math.PI,0); c.lineTo(390,600); c.stroke();
    veloPos6E(c,330,620,1.05);
    if(T>=tCadenas0){ c.strokeStyle='#212529'; c.lineWidth=8; c.beginPath(); c.moveTo(390,470); c.quadraticCurveTo(520,520,640,430); c.stroke(); }
    if(T>=tCadenas0) cadenasPos6E(c,780,330,400,'739',{zc:[zz(T,tSept0),zz(T,tTN0),zz(T,tTN0)],rond:[0,T>=q&&T>=tTroisQ?zoom(T,tTroisQ,.5):0,0]});
    if(T>=q&&T>=tTroisQ) ecrire(c,'le 3 vaut ?',780,640,64*zoom(T,tTroisQ,.4),'#e8590c');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[phraseE('Que vaut le 3 ?',[mq('Que'),mq('vaut'),mq('le'),tTroisQ,tTroisQ])];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('3 dizaines = 30',[tTroisR2,tDizR2,tTrente,tTrente]);

  poserMiniature(outils,q-.3,'Que vaut<br>le 3 ?',ardoiseMini([['7 3 9','#ffd43b'],['le 3 vaut ?']]));
  return { clips,FIN,titre:'Le code de mon vélo',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['30',tq('A'),tq('trente')],['3',tq('B'),tq('trois',2)],['300',tq('C'),tq('cents')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tTrente?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
