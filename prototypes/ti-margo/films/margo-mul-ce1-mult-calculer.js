/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 08 : « Le petit train » (micro ce1_multiplication_calculer), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-calculer-short.json.
   Un petit train de 4 wagons, 3 voyageurs à chaque fenêtre. Combien de voyageurs ? Bonne réponse A (12) : 3, 6, 9, 12 ; 4 × 3 = 12.
   Commentaire : 5 × 4 (5 wagons de 4 voyageurs). « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM08(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Une tête de voyageur à la fenêtre : (x, y) = le centre ; r = le rayon ; k = l'allure (peau, cheveux) */
function voyageurE08(c,x,y,r,k,{z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  const PEAU=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e'][k%5], CHEV=['#212529','#7a4a2a','#343a40','#a0522d','#fcc419'][k%5];
  c.fillStyle=['#ff6b6b','#4dabf7','#51cf66','#fcc419','#cc5de8'][(k+2)%5]; c.beginPath(); c.ellipse(x,y+r*1.35,r*1.05,r*.6,0,Math.PI,0); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.fillStyle=CHEV; c.beginPath(); c.arc(x,y-r*.25,r*1.02,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(x-r*.35,y+r*.05,r*.12,0,7); c.arc(x+r*.35,y+r*.05,r*.12,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=Math.max(2,r*.1); c.beginPath(); c.arc(x,y+r*.3,r*.32,.3,Math.PI-.3); c.stroke(); }
/* Un wagon à grande fenêtre et ses n voyageurs : (x, yBas) = le coin bas gauche ; w × h */
function wagonVoyE08(c,x,yBas,w,h,n,coul,{z=1,zv=1,lueur=0,k0=0}={}){ if(z<=0) return; const k=Math.min(1.12,z);
  c.save(); c.translate(x+w/2,yBas); c.scale(k,k); c.translate(-w/2,0);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(-12,-h-16,w+24,h+36,18); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.roundRect(0,-h,w,h*.86,[10,10,12,12]); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.strokeStyle='rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(w*.07,-h*.88,w*.86,h*.5,10); c.fill(); c.stroke();
  if(zv>0){ if(n===4){ const pas=w*.86/2; for(let i=0;i<4;i++) voyageurE08(c,w*.07+pas*(i%2+.5),i<2?-h*.76:-h*.52,Math.min(pas*.32,h*.1),k0+i,{z:zv}); }
    else { const pas=w*.86/n; for(let i=0;i<n;i++) voyageurE08(c,w*.07+pas*(i+.5),-h*.6,Math.min(pas*.44,h*.15),k0+i,{z:zv}); } }
  c.fillStyle=coul; c.fillRect(w*.07,-h*.42,w*.86,h*.06);
  c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.moveTo(-10,-h*.3); c.lineTo(0,-h*.3); c.stroke();
  for(const q of [.24,.76]){ c.fillStyle='#212529'; c.beginPath(); c.arc(w*q,0,h*.12,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(w*q,0,h*.05,0,7); c.fill(); }
  c.restore(); }

FILMS['mult-calculer']=function(outils){
  const DUR={'00-accroche':7.1,'01-question':11.085,'01b-reponse':8.025,'02-commentaire':6.26,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tTrain0=m0('train'), tQuatre0=m0('quatre'), tWagons0=m0('wagons'), tTrois0=m0('trois'), tVoy0=m0('voyageurs');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tN=[mr('Trois'),mr('six'),mr('neuf'),mr('douze')], tQuatre=mr('Quatre'), tFois=mr('fois'), tTrois=mr('trois',2), t12=mr('douze',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCinqC=mc('cinq'), tFoisC=mc('fois'), tQuatreC=mc('quatre'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* la campagne : ciel, collines, rails ; la locomotive à droite, 4 wagons derrière */
  const RAIL=540, WX=k=>22+k*212, WW=205, WH=270, COUL=['#f08c00','#1c7ed6','#2f9e44','#ae3ec9','#e64980'];
  function decor(c){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720);
    c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,330); c.quadraticCurveTo(260,230,520,320); c.quadraticCurveTo(800,240,1056,310); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
    c.fillStyle='#69db7c'; c.fillRect(0,420,1056,300); railsE(c,RAIL+18); }

  /* commentaire : 5 wagons de 4 voyageurs */
  function commentaire(c,T){ decor(c);
    for(let k=0;k<5;k++){ const t=tCinqC+k*.14; if(T<t) continue; wagonVoyE08(c,40+k*198,RAIL,184,260,4,COUL[k],{z:zoom(T,t,.4),zv:T>=tQuatreC?zoom(T,tQuatreC+k*.1,.4):0,k0:k}); }
    if(T>=tQuatreC) for(let k=0;k<5;k++) rondNombreE(c,'4',40+k*198+92,RAIL+96,38,{z:zoom(T,tQuatreC+k*.1,.5)});
    bandeauE(c,528,80,600,120,entreE(T,tCinqC-.2,tCinqC+.1));
    formuleM08(c,T,528,80,['5','×','4','=','?'],[tCinqC,tFoisC,tQuatreC,tQuatreC+.3,tQuatreC+.3],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    decor(c); const enRep=T>=r;
    if(T>=tTrain0){ const z=zoom(T,tTrain0,.4); if(z>0){ c.save(); c.translate(878,RAIL); c.scale(Math.min(1.1,z),Math.min(1.1,z)); locoE(c,0,0,165,T); c.restore(); } }
    for(let k=0;k<4;k++){ const t=tQuatre0+k*.18; if(T<t) continue;
      const lu=enRep?(T>=tN[k]&&T<t12+.8?.8:0):(T>=tTrois0&&T<tVoy0+.9&&k===0?.8:0);
      wagonVoyE08(c,WX(k),RAIL,WW,WH,3,COUL[k],{z:T>=tWagons0+.8?1:zoom(T,t,.4),zv:T>=tTrois0?zoom(T,tTrois0+k*.12,.4):0,lueur:lu,k0:k*3});
      if(enRep&&T>=tN[k]) rondNombreE(c,['3','6','9','12'][k],WX(k)+WW/2,RAIL+96,42,{z:zoom(T,tN[k],.5),coul:CRAIE.ok});
      else if(!enRep&&T>=tTrois0) rondNombreE(c,'3',WX(k)+WW/2,RAIL+96,38,{z:zoom(T,tTrois0+k*.12,.5)}); }
    if(!enRep){
      if(T>=tQuatre0){ bandeauE(c,250,80,400,110,entreE(T,tQuatre0-.2,tQuatre0+.1)); ecrire(c,'4 wagons',250,80,76*zoom(T,tQuatre0,.4),CRAIE.blanc); }
      if(T>=tTrois0){ bandeauE(c,690,80,440,110,entreE(T,tTrois0-.2,tTrois0+.1)); ecrire(c,'3 voyageurs',690,80,70*zoom(T,tTrois0,.4),CRAIE.jaune); }
      if(T>=tQCombien) ecrire(c,'?',975,80,110*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else if(T>=tQuatre){ bandeauE(c,528,80,560,110,entreE(T,tQuatre-.2,tQuatre+.1));
      formuleM08(c,T,528,80,['4','×','3','=','12'],[tQuatre,tFois,tTrois,t12,t12],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de'),qd('voyageurs ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 × 3 = 12',[tQuatre,tFois,tTrois,t12,t12]);

  poserMiniature(outils,q+1.2,'4 wagons<br>de 3 :<br>combien ?',ardoiseMini([['4 × 3','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Le petit train',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['12',tq('A'),tq('douze')],['7',tq('B'),tq('sept')],['43',tq('C'),tq('quarante-trois')]],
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
      else if(T<com){ T>=t12?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
