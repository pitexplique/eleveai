/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 06 : « Les fleurs du balcon » (micro ce1_probleme_mixte), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-mixte-short.json.
   4 pots, 3 fleurs dans chaque pot ; j'en cueille 2 pour maman.
   Bonne réponse C (10) : 4 × 3 = 12, puis 12 − 2 = 10 ; A (12) = seulement la première étape.
   Commentaire : 3 paquets de 10 gâteaux et 5 gâteaux seuls. Ceinture blanche.
   ============================================================ */

/* Un pot de fleurs en terre (x, yBas, w) */
function potFleursOp6E(c,x,yBas,w,{lueur=0}={}){ const h=w*.62;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(x,yBas-h,w*.75,h*.6,0,0,7); c.fill(); }
  c.fillStyle='#d9480f'; c.strokeStyle='#862e1c'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,yBas-h); c.lineTo(x+w/2,yBas-h); c.lineTo(x+w*.36,yBas); c.lineTo(x-w*.36,yBas); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e8590c'; c.beginPath(); c.roundRect(x-w*.55,yBas-h-18,w*1.1,26,8); c.fill(); c.stroke();
  c.fillStyle='#5c3a1e'; c.beginPath(); c.ellipse(x,yBas-h-18,w*.48,8,0,0,7); c.fill(); }
/* Un paquet de 10 gâteaux (on voit les gâteaux par la fenêtre) : (x, y) = le centre */
function paquetGateauxOp6E(c,x,y,{z=1}={}){ if(z<=0) return; const S=1.35, k=Math.min(1.1,z)*S, W=230, H=140; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#1c7ed6'; c.strokeStyle='#0b4a7a'; c.lineWidth=5; c.beginPath(); c.roundRect(-W/2,-H/2,W,H,16); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(-W/2+12,-H/2+12,W-24,H-46,10); c.fill();
  for(let i=0;i<10;i++) biscuitE(c,-80+(i%5)*40,-H/2+33+Math.floor(i/5)*34,15);
  c.restore(); ecrire(c,'10',x,y+48*S,36*S,'#fff'); }

FILMS['mixte']=function(outils){
  const DUR={'00-accroche':9.085,'01-question':12.26,'01b-reponse':10.445,'02-commentaire':10.245,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tSur=m0('Sur'), tQuatre0=m0('quatre'), tTrois0=m0('trois'), tCueille0=m0('cueille'), tDeux0=m0('deux'), tMaman0=m0('maman');
  const mq=w=>mot('01-question',w), tQRestent=mq('restent');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tQuatre=mr('Quatre'), tFois=mr('fois'), tTrois=mr('trois'), tDouze=mr('douze'), tDouze2=mr('douze',2), tMoins=mr('moins'), tDeux=mr('deux'), tDix=mr('dix'), tA=mr('A');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tDixC=mc('dix'), tCinqC=mc('cinq'), tSeuls=mc('seuls'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  const PX=[150,393,636,879], PYB=630, PW=190;
  const COULF=['#fcc419','#f783ac','#74c0fc'];
  /* les fleurs : 3 par pot ; je cueille la 3e fleur du pot 4 et la 3e du pot 3 */
  const fleurXY=(p,j)=>[PX[p]+(j-1)*52,PYB-PW*.62-22];
  function fleurs(c,T){
    for(let p=0;p<4;p++){ potFleursOp6E(c,PX[p],PYB,PW,{lueur:T>=r&&T>=tQuatre+p*.15&&T<tDouze?.8:0});
      for(let j=0;j<3;j++){ const t=tTrois0+p*.15+j*.05; if(T<t&&T<q) continue; let [x,y]=fleurXY(p,j), h=210-Math.abs(j-1)*30, a=(j-1)*.22, al=1;
        const cueillie=(j===2&&(p===3||p===2)); if(cueillie){ const tc=tCueille0+(3-p)*.3, u=entreE(T,tc,tc+1.2); if(u>0){ if(u>=1) continue; x=x+(-80-x)*u; y=y-160*u; al=1-u*u; } }
        c.globalAlpha=al; fleurChampE(c,x,y,h,{z:T>=q?1:zoom(T,t,.4),coul:'#fab005',petale:COULF[(p+j)%3],a,lueur:T>=r&&T>=tDix&&!cueillie?.8:0}); c.globalAlpha=1; } } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 3 paquets de 10 gâteaux, 5 gâteaux seuls */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      [[180,300],[528,300],[876,300]].forEach(([x,y],i)=>{ const t=tTroisC+i*.15; if(T>=t) paquetGateauxOp6E(c,x,y,{z:zoom(T,t,.4)}); });
      for(let i=0;i<5;i++){ const t=tCinqC+i*.08; if(T>=t) biscuitE(c,290+i*118,530,46,{z:zoom(T,t,.35)}); }
      if(T>=tDixC) ecrire(c,'3 paquets de 10',528,120,62*zoom(T,tDixC,.4),CRAIE.jaune);
      if(T>=tSeuls) ecrire(c,'5 tout seuls',528,615,56*zoom(T,tSeuls,.4),'#ffa94d');
      if(T>=tCombienC) ecrire(c,'?',955,540,130*zoom(T,tCombienC,.5),CRAIE.jaune);
      tab.maj(); return; }

    /* un balcon au soleil */
    c.fillStyle='#fff3bf'; c.fillRect(0,0,1056,720); c.fillStyle='#ffe066'; c.beginPath(); c.arc(980,60,46,0,7); c.fill();
    c.fillStyle='#ced4da'; c.fillRect(0,630,1056,90);
    c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(0,470); c.lineTo(1056,470); c.stroke();
    c.lineWidth=5; for(let x=24;x<1056;x+=48){ c.beginPath(); c.moveTo(x,470); c.lineTo(x,630); c.stroke(); }
    fleurs(c,T);
    if(T<r){
      if(T>=tQuatre0) rondNombreE(c,'4',150,80,48,{z:zoom(T,tQuatre0,.5)});
      if(T>=tTrois0) ecrire(c,'3 fleurs par pot',500,80,58*zoom(T,tTrois0,.4),'#e8590c');
      if(T>=tDeux0){ const zd=zoom(T,tDeux0,.5); rondNombreE(c,'',840,80,48,{z:zd,coul:'#ff8787'}); ecrire(c,'−2',840,84,50*Math.min(1.15,zd),'#ff8787'); }
      if(T>=q&&T>=tQRestent) ecrire(c,'?',528,210,110*zoom(T,tQRestent,.5),'#e67700'); }
    else {
      if(T>=tQuatre){ bandeauE(c,528,70,600,110,entreE(T,tQuatre-.2,tQuatre+.1));
        formuleE(c,T,528,70,['4','×','3','=','12'],[tQuatre,tFois,tTrois,tDouze,tDouze],80,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.jaune]); ecrire(c,'1',190,70,48,CRAIE.gris); }
      if(T>=tDouze2){ bandeauE(c,600,190,600,110,entreE(T,tDouze2-.2,tDouze2+.1));
        formuleE(c,T,600,190,['12','−','2','=','10'],[tDouze2,tMoins,tDeux,tDix,tDix],80,[CRAIE.jaune,CRAIE.blanc,'#ff8787',CRAIE.blanc,CRAIE.ok]); ecrire(c,'2',262,190,48,CRAIE.gris); }
      if(T>=tA){ bandeauE(c,528,676,640,76,1); ecrire(c,'A : la 1re étape seulement',528,676,46*zoom(T,tA,.4),'#ced4da'); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de fleurs restent dans les pots ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 × 3 = 12',[tQuatre,tFois,tTrois,tDouze,tDouze]), rep2=phraseE('12 − 2 = 10',[tDouze2,tMoins,tDeux,tDix,tDix]);

  poserMiniature(outils,q-.3,'×, puis +<br>ou −',ardoiseMini([['4 pots','#ffd43b'],['3 fleurs par pot'],['− 2']]));
  return { clips,FIN,titre:'Les fleurs du balcon',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['12',tq('A'),tq('douze')],['5',tq('B'),tq('cinq')],['10',tq('C'),tq('dix')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tDix?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
