/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 09 : « Le relais » (micro ce1_multiplication_defi), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-mult-defi-short.json.
   Au relais, 4 équipes de 5 coureurs (un témoin par coureur) ; 2 coureurs blessés (bras en écharpe, assis au repos).
   Combien vont courir ? Bonne réponse B (18) : 4 × 5 = 20 ; 20 − 2 = 18.
   Commentaire : 3 boîtes de 10 œufs, 6 œufs cassés, combien d'œufs entiers ? « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleM09(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Un œuf (entier, ou cassé : coquille fendue en zigzag, jaune qui coule) : (x, y) = le centre ; r */
function oeufE09(c,x,y,r,{casse=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.15,z);
  if(casse>0){ c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(x+r*.1,y+r*.55,r*1.05*casse,r*.45*casse,0,0,7); c.fill(); }
  c.fillStyle='#fff4e6'; c.strokeStyle='#c9a77c'; c.lineWidth=Math.max(2,r*.08); c.beginPath(); c.ellipse(x,y,r*.78,r,0,0,7); c.fill(); c.stroke();
  if(casse>0){ c.strokeStyle='#5c3d1e'; c.lineWidth=Math.max(3,r*.12); c.beginPath(); c.moveTo(x-r*.78,y-r*.05);
    for(let i=1;i<=6;i++) c.lineTo(x-r*.78+i*r*.26,y-r*.05+(i%2?-r*.28:r*.18)); c.stroke(); } }

FILMS['mult-defi']=function(outils){
  const DUR={'00-accroche':7.02,'01-question':12.155,'01b-reponse':7.13,'02-commentaire':10.05,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAu=m0('Au'), tQuatre0=m0('quatre'), tEquipes0=m0('équipes'), tCinq0=m0('cinq'), tDeux0=m0('Deux'), tBlesses0=m0('blessés');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tQuatre=mr('Quatre'), tFois=mr('fois'), tCinq=mr('cinq'), t20=mr('vingt'), t20b=mr('Vingt',2), tMoins=mr('moins'), tDeux=mr('deux'), t18=mr('dix-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tBoitesC=mc('boîtes'), tDeC=mc('de'), tDixC=mc('dix'), tOeufsC=mc('œufs'), tSixC=mc('six'), tCassesC=mc('cassés'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tAu-.08;

  /* la piste : 4 couloirs, 5 coureurs par équipe, chacun son témoin ; 2 blessés (équipes 2 et 4, le dernier) */
  const LY=[288,430,572,714], LX=i=>150+i*150, COUL=['#e03131','#1c7ed6','#f08c00','#2f9e44'], BLESSE=[[1,4],[3,4]];
  const estBlesse=(k,i)=>BLESSE.some(([a,b])=>a===k&&b===i);
  function piste(c){ c.fillStyle='#74c0fc'; c.fillRect(0,0,1056,720);
    c.fillStyle='#37944a'; c.fillRect(0,118,1056,34);
    c.fillStyle='#c0583a'; c.fillRect(0,150,1056,570);
    c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=4; for(let k=0;k<=4;k++){ const y=150+k*142; c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); } }
  function coureur(c,x,yBas,k,i,{z=1,lueur=0,luB=0}={}){ const b=estBlesse(k,i);
    eleveE(c,x,yBas,1.15,COUL[k],{z,k:i+2*k,lueur:b?luB:lueur});
    if(z<1) return;
    if(!b){ /* le témoin, tenu à droite */ c.save(); c.translate(x+33,yBas-64); c.rotate(-.5); c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(-6,-30,12,60,5); c.fill(); c.stroke(); c.restore(); }
    else { /* bras en écharpe : un triangle blanc sur la poitrine, noué au cou */
      c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.moveTo(x-27,yBas-77); c.lineTo(x+27,yBas-77); c.lineTo(x,yBas-48); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x-22,yBas-79); c.lineTo(x-7,yBas-110); c.moveTo(x+22,yBas-79); c.lineTo(x+7,yBas-110); c.stroke();
      c.fillStyle='#e03131'; c.fillRect(x-5,yBas-75,10,22); c.fillRect(x-11,yBas-69,22,10); } }

  /* commentaire : 3 boîtes de 10 œufs (2 rangées de 5), 6 œufs cassés */
  const CASSE=[[1,3],[1,8],[2,1],[2,4],[2,6],[2,9]];
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    for(let b=0;b<3;b++){ const t=tTroisC+b*.14; if(T<t) continue; const z=Math.min(1,zoom(T,t,.4)), y=300+b*162, x0=70;
      c.save(); c.translate(x0+350,y); c.scale(z,z); c.translate(-(x0+350),-y);
      c.fillStyle='#ced4da'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y-80,700,160,16); c.fill(); c.stroke();
      for(let i=0;i<10;i++){ const ex=x0+74+(i%5)*138, ey=y-38+Math.floor(i/5)*76, cs=CASSE.some(([bb,ii])=>bb===b&&ii===i);
        c.fillStyle='#adb5bd'; c.beginPath(); c.arc(ex,ey,36,0,7); c.fill();
        oeufE09(c,ex,ey,35,{casse:cs&&T>=tSixC?Math.min(1,(T-tSixC-CASSE.findIndex(([bb,ii])=>bb===b&&ii===i)*.12)/.4):0}); }
      c.restore();
      if(T>=tDixC) rondNombreE(c,'10',x0+770,y,46,{z:zoom(T,tDixC+b*.12,.5)}); }
    bandeauE(c,528,74,760,112,entreE(T,tTroisC-.2,tTroisC+.1));
    formuleM09(c,T,528,74,['3','boîtes','de','10','œufs'],[tTroisC,tBoitesC,tDeC,tDixC,tOeufsC],70,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    if(T>=tSixC){ bandeauE(c,400,172,380,88,entreE(T,tSixC-.2,tSixC+.1)); formuleM09(c,T,400,172,['6','cassés'],[tSixC,tCassesC],64,[CRAIE.faux,CRAIE.faux]); }
    if(T>=tCombienC) ecrire(c,'?',680,172,100*zoom(T,tCombienC,.5),CRAIE.jaune); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    piste(c); const enRep=T>=r;
    for(let k=0;k<4;k++){ const t=tQuatre0+k*.16; if(T<t) continue;
      const lu=enRep?(T>=tQuatre+k*.18&&T<t20+.9?.8:0):0;
      const luB=enRep?(T>=tMoins&&T<t18+1?.9:0):(T>=tDeux0&&T<tBlesses0+1?.9:0);
      for(let i=0;i<5;i++) coureur(c,LX(i),LY[k]-6,k,i,{z:T>=tCinq0+.6?1:zoom(T,t+i*.04,.4),lueur:lu,luB});
      if(T>=tCinq0) rondNombreE(c,'5',960,LY[k]-66,44,{z:zoom(T,tCinq0+k*.12,.5)}); }
    if(!enRep){
      bandeauE(c,300,62,530,104,entreE(T,tQuatre0-.2,tQuatre0+.1));
      formuleM09(c,T,300,62,['4','équipes','de','5'],[tQuatre0,tEquipes0,tCinq0,tCinq0],64,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tDeux0){ bandeauE(c,770,62,360,104,entreE(T,tDeux0-.2,tDeux0+.1)); formuleM09(c,T,770,62,['2','blessés'],[tDeux0,tBlesses0],64,[CRAIE.faux,CRAIE.faux]); }
      if(T>=tQCombien) ecrire(c,'?',1000,62,100*zoom(T,tQCombien,.5),CRAIE.jaune);
    } else {
      if(T>=tQuatre){ bandeauE(c,270,62,440,104,entreE(T,tQuatre-.2,tQuatre+.1));
        formuleM09(c,T,270,62,['4','×','5','=','20'],[tQuatre,tFois,tCinq,t20,t20],76,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      if(T>=t20b){ bandeauE(c,790,62,460,104,entreE(T,t20b-.2,t20b+.1));
        formuleM09(c,T,790,62,['20','−','2','=','18'],[t20b,tMoins,tDeux,t18,t18],76,[CRAIE.blanc,CRAIE.faux,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de coureurs vont courir ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('4 × 5 = 20',[tQuatre,tFois,tCinq,t20,t20]), rep2=phraseE('20 − 2 = 18',[t20b,tMoins,tDeux,t18,t18]);

  poserMiniature(outils,q+1.2,'4 équipes<br>de 5, 2 blessés :<br>combien ?',ardoiseMini([['4 × 5','#ffd43b'],['− 2 = ?']]));
  return { clips,FIN,titre:'Le relais',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['22',tq('A'),tq('vingt-deux')],['18',tq('B'),tq('dix-huit')],['20',tq('C'),tq('vingt')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=t18?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
