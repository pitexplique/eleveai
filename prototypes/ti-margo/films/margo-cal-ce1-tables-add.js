/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 06 : « Les paniers de basket » (micro ce1_calcul_tables_addition), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-tables-add-short.json.
   Au basket, j'ai marqué 7 points, puis encore 6. Bonne réponse C (13) : 7 + 3 = 10, il reste 3 : 10 + 3 = 13.
   Commentaire : 8 + ? = 14. Ceinture blanche.
   ============================================================ */
FILMS['tables-add']=function(outils){
  const DUR={'00-accroche':5.86,'01-question':11.535,'01b-reponse':8.075,'02-commentaire':7.235,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n);
  const tAu=m0('Au'), tBasket=m0('basket'), t7=m0('sept'), tEncore=m0('encore'), t6=m0('six');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tR7=mr('Sept'), tPlus=mr('plus'), tTrois=mr('trois'), tDix=mr('dix'), tReste=mr('reste'), tTrois2=mr('trois',2), tDix2=mr('dix',2), tPlus2=mr('plus',2), tTrois3=mr('trois',3), tR13=mr('treize');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tC8=mc('huit'), tCPlus=mc('plus'), tCComb=mc('combien'), tCEg=mc('égale'), tC14=mc('quatorze'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;
  const ROUGE='#e03131', BLEU='#1c7ed6';

  function boite(c,x,y,u){ if(u<=0) return; c.fillStyle=`rgba(33,37,41,${.8*Math.min(1,u)})`; c.beginPath(); c.roundRect(x-165,y-95,330,190,26); c.fill(); }
  function ballon(c,x,y,r,z=1){ if(z<=0) return; const k=r*Math.min(1.1,z); c.fillStyle='#f76707'; c.beginPath(); c.arc(x,y,k,0,7); c.fill();
    c.strokeStyle='#5c2b0a'; c.lineWidth=Math.max(2,k*.07); c.beginPath(); c.arc(x,y,k,0,7); c.moveTo(x-k,y); c.lineTo(x+k,y); c.moveTo(x,y-k); c.lineTo(x,y+k); c.stroke();
    c.beginPath(); c.ellipse(x-k*.95,y,k*.5,k*.95,0,-1.2,1.2); c.stroke(); c.beginPath(); c.ellipse(x+k*.95,y,k*.5,k*.95,0,Math.PI-1.2,Math.PI+1.2); c.stroke(); }
  /* le panier : un poteau, un panneau, un cercle et son filet ; (x, yBas) = le pied du poteau */
  function panier(c,x,yBas,h){ c.fillStyle='#868e96'; c.fillRect(x+h*.18,yBas-h,h*.06,h);
    c.fillStyle='#fff'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(x-h*.12,yBas-h*1.12,h*.42,h*.3,8); c.fill(); c.stroke();
    c.strokeStyle='#e03131'; c.strokeRect(x-h*.02,yBas-h*1.02,h*.16,h*.12);
    const yc=yBas-h*.86, xc=x-h*.06; c.strokeStyle='#f8f9fa'; c.lineWidth=3; c.beginPath();
    for(let i=0;i<=6;i++){ const a=xc-h*.16+i*h*.053; c.moveTo(a,yc); c.lineTo(xc-h*.1+i*h*.033,yc+h*.2); } c.stroke();
    c.strokeStyle='#e8590c'; c.lineWidth=7; c.beginPath(); c.ellipse(xc,yc,h*.16,h*.035,0,0,7); c.stroke(); }
  function jeton(c,x,y,r,coul,lueur=0){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(x,y,r*1.5,0,7); c.fill(); }
    c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(x-r*.3,y-r*.3,r*.28,0,7); c.fill(); }
  /* le cadre de dix : na jetons rouges ; nb jetons bleus dessous, dont « entrent » vont dans le cadre à tIn ; tRes : les restants s'allument */
  function cadre(c,T,x0,y0,s,na,nb,entrent,tIn,tRes){
    c.fillStyle='#f8f9fa'; c.strokeStyle='#343a40'; c.lineWidth=4; c.fillRect(x0,y0,5*s,2*s); c.beginPath();
    for(let i=0;i<=5;i++){ c.moveTo(x0+i*s,y0); c.lineTo(x0+i*s,y0+2*s); } for(let j=0;j<=2;j++){ c.moveTo(x0,y0+j*s); c.lineTo(x0+5*s,y0+j*s); } c.stroke();
    const cell=i=>[x0+(i%5+.5)*s, y0+(Math.floor(i/5)+.5)*s], rr=s*.36;
    for(let i=0;i<na;i++){ const [x,y]=cell(i); jeton(c,x,y,rr,ROUGE); }
    for(let j=0;j<nb;j++){ let x=x0+2.5*s+(j-(nb-1)/2)*s*1.05, y=y0+2*s+s*.85;
      if(j<entrent&&T>=tIn){ const u=entreE(T,tIn+j*.15,tIn+j*.15+.5), [cx,cy]=cell(na+j); x+=(cx-x)*u; y+=(cy-y)*u; }
      jeton(c,x,y,rr,BLEU,j>=entrent&&T>=tRes?.8:0); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 8 + ? = 14 */
      formuleE(c,T,528,300,['8','+','?','=','14'],[tC8,tCPlus,tCComb,tCEg,tC14],150,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      tab.maj(); return; }

    c.fillStyle='#ffe8cc'; c.fillRect(0,0,1056,720); c.fillStyle='#d9480f'; c.fillRect(0,600,1056,120);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=6; c.beginPath(); c.moveTo(0,640); c.lineTo(1056,640); c.stroke();
    const enQ=T>=q, enRep=T>=r;
    if(T>=t7){ ballon(c,140,250,62,zoom(T,t7,.4)); boite(c,445,250,zoom(T,t7,.4)); ecrire(c,'7 points',445,250,58*zoom(T,t7,.4),CRAIE.jaune); }
    if(T>=t6){ ballon(c,140,500,62,zoom(T,t6,.4)); boite(c,445,500,zoom(T,t6,.4)); ecrire(c,'+ 6 points',445,500,56*zoom(T,t6,.4),CRAIE.ok); }
    if(!enQ){ if(T>=tBasket){ panier(c,800,600,470); const u=T>=tEncore?entreE(T,tEncore,tEncore+.8):0; ballon(c,630+u*100,330-u*120,62,zoom(T,tBasket,.4)); } }
    else { c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(640,20,410,690,26); c.fill();
      formuleE(c,T,845,100,['7','+','6','=','?'],[q,q,q,q,q],64,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok,CRAIE.blanc,CRAIE.jaune]);
      if(!enRep){ if(T>=tQCombien) ecrire(c,'?',845,400,180*(.92+.08*Math.sin(T*4))*zoom(T,tQCombien,.5),CRAIE.jaune); }
      else { cadre(c,T,690,170,62,7,6,3,tTrois-.2,tReste);
        if(T>=tR7&&T<tDix2) formuleE(c,T,845,480,['7','+','3','=','10'],[tR7,tPlus,tTrois,tDix,tDix],54,[CRAIE.blanc,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.jaune]);
        if(T>=tTrois2&&T<tDix2) ecrire(c,'il reste 3',845,570,50*zoom(T,tTrois2,.4),CRAIE.r0);
        if(T>=tDix2) formuleE(c,T,845,480,['10','+','3','=','13'],[tDix2,tPlus2,tTrois3,tR13,tR13],54,[CRAIE.jaune,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]);
        if(T>=tR13){ bandeauE(c,845,620,340,96,zoom(T,tR13,.4)); ecrire(c,'13 points',845,620,58*zoom(T,tR13,.4),CRAIE.ok); } } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de points ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('13 points',[tR13,tR13]);

  poserMiniature(outils,q-.3,'Combien<br>de points ?',ardoiseMini([['7 + 6','#f8f9fa'],['= ?','#ffd43b']]));
  return { clips,FIN,titre:'Les paniers de basket',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['12',tq('A'),tq('douze')],['14',tq('B'),tq('quatorze')],['13',tq('C'),tq('treize')]],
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
      else if(T<com){ T>=tR13?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
